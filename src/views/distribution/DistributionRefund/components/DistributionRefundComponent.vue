<!-- 创建分销退款信息 -->
<template>
  <div class="fx-orderlist-wrapper" >
    <el-form ref="ruleForm" :model="formdata" :disabled="orderFlag===3" :rules="rules" class="pd10" label-width="120px">
      <el-row >
        <el-col :span="7">
          <el-form-item label="申请人" prop="proposer">
            <el-select v-model="formdata.proposer" :remote-method="remotePeople" remote clearable placeholder="请输入申请人" filterable style="width:100%" >
              <el-option v-for="item in proposerList" :key="item.user_id" :label="item.user_name" :value="item.user_id"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="7">
          <el-form-item label="钉钉/飞书单号" prop="dingtalk_no">
            <el-input v-trim v-model="formdata.dingtalk_no" placeholder="请输入钉钉/飞书单号" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="7">
          <el-form-item label="状态" prop="status">
            <el-select v-model="formdata.status" clearable disabled placeholder="请输入状态" filterable style="width:100%" >
              <el-option v-for="item in baseInfo.balance_refund_status" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>

      </el-row>
      <el-row >
        <el-col :span="21">
          <el-form-item label="申请事由" prop="proposer_reasons">
            <el-input
              v-trim
              v-model="formdata.proposer_reasons"
              :rows="3"
              placeholder="请输入申请事由"
              clearable
              filterable
              type="textarea"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="orderFlag !== 3" class="import-opr-container row-bg" >
        <el-col :span="17">
          <el-button
            v-waves
            :disabled="!multipleSelection.length"
            class="filter-item"
            round
            type="default"
            icon="el-icon-close"
            @click="handleRemove"
          >删除
            <span
              v-if="multipleSelection.length"
            >( {{ multipleSelection.length }} )</span
            >
          </el-button>
        </el-col>
        <el-col :span="4" >
          <el-button v-waves :disabled="isDisabledAddSubject" class="filter-item hasIcon-btn text-right mg_right_10 " round type="default" icon="el-icon-upload2" @click="handleAddSubject(2)">导入主体</el-button>
          <el-button v-waves :disabled="isDisabledImportSubject" class="filter-item hasIcon-btn text-right " round type="default" icon="el-icon-plus" @click="handleAddSubject(1)">添加主体</el-button>
        </el-col>
      </el-row>
      <el-row class="mg_bom_10">
        <el-col :span="21">
          <el-table
            id="goodDetail"
            ref="table"
            :key="999"
            :data="formdata.detail_list"
            class="tableStyle3 goodDetail"
            border
            max-height="500"
            fit
            stripe
            highlight-current-row
            @selection-change="handleSelectionChange"
          >
            <el-table-column v-if="orderFlag !== 3" label="" align="center" width="40" prop="index" type="selection"/>
            <el-table-column v-else type="index" width="50"/>
            <el-table-column label="所属公司" prop="us_company_name" align="left" width="200"/>
            <el-table-column label="客商主体" prop="name" align="left" />
            <el-table-column label="币种" prop="currency_code" align="left" width="130" />
            <el-table-column label="客商主体余额" prop="amount" align="left" width="120"/>
            <el-table-column :render-header="renderHeader" label="退款金额" prop="refund_amount" align="left" width="120">
              <template slot-scope="scope">
                <span v-if="orderFlag ==3">
                  <span v-if="scope.row.before_base_price !==null" >{{ scope.row.refund_amount }} </span>
                </span>
                <span v-else>
                  <el-input
                    v-trim
                    v-model="scope.row.refund_amount "
                    oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d{4}).*$/, '$1$2.$3').replace(/^\./g, '')"
                    size="mini"
                    @blur="blur(scope.row)"
                    @focus="focus($event)"/>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="调整后余额" prop="after_amount" align="left" width="120">
              <template slot-scope="scope">
                {{ scope.row.after_amount }}
              </template >
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
      <AddSubjects ref="AddSubjects" :filter_query="filter_query" :filter_lists="filter_lists" @getSubjectData="getSubjectData" />
      <UploadTemplate ref="importSubjects" template-code="BalanceRefund" @submitFile="submitFileSubjects"/>

    </el-form>

    <!-- 导入报错弹框 -->
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="导入失败" width="40%" class="errorMessageList">
      <div v-for="(item,index) in failList" :key="index">
        <p>
          <span>{{ item['type_name'] }}</span>
        </p>
        <p>
          <span v-for="( temp, tempIndex ) in item.row_list" :key="tempIndex" class="detail">【第{{ temp }}行】</span>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone, number_format } from '@/utils/index'
import { GetBaseDataInt } from '@/api/common'
import UploadTemplate from '@/components/UploadTemplate'
import {
  GetBalanceRefundDetails,
  GetBaseUserList, // 选择申请人
  ImportBalanceRefund,
  GetBalanceRefundCopyDetails
} from '@/api/distributionRefund/distributionRefundTableList'
import ApiForm from '@/api/commonPage/commonForm.js'
import AddSubjects from './AddSubjects'
import { parseTime, exportBlob } from '@/utils/index'
export default {
  name: 'DistributionRefundComponent',
  components: {
    AddSubjects,
    UploadTemplate
  },
  directives: {
    waves
  },

  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    return {
      formdata: {
        status: 0,
        detail_list: []
      },
      dialogDetailVisible: false,
      failList: [],
      filter_lists: [],
      filter_query: {},
      baseInfo: {},
      multipleSelection: [],
      proposerList: [],
      operationFlag: 0, // 判断是新增还是导入
      rules: {
        proposer: [
          {
            required: true,
            message: '申请人不能为空',
            trigger: 'blur'
          }
        ],
        proposer_reasons: [
          {
            required: true,
            message: '申请事由不能为空',
            trigger: 'blur'
          }
        ]

      }

    }
  },
  computed: {
    // 主体新增和导入互斥禁用
    isDisabledAddSubject() {
      return this.formdata.detail_list.length > 0 && this.operationFlag === 1
    },

    isDisabledImportSubject() {
      return this.formdata.detail_list.length > 0 && this.operationFlag === 2
    }
  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = Object.assign({}, list)
            console.log('this.formdata222', this.formdata)
            // 在详情页面中，远程搜索申请人
            if (+this.orderFlag === 3) this.remotePeople(this.formdata.proposer_name)
          }
        }
      },
      deep: true,
      immediate: true
    }

  },
  created() {
    const {
      id,
      type
    } = this.$route.query
    /**  只有去编辑修改还有复制的时候才会进到这里 */
    id && (+type === 2 || type === 4) && (this.getDetail({ id }))
    // 在新增页面中，申请人等于当前登录人
    if (+type === 1) this.remotePeople(this.$store.getters.userinfo.user_name)
    this.getInfo()
  },
  mounted() {},
  methods: {
    parseTime,
    exportBlob,

    /**
       * @description:表格可编辑图标
       * @param {type}
       * @return {type}
       */
    renderHeader(h) {
      return (
        <div>
          <i class='el-icon-edit' style='font-size: 14px;'></i>
          <span>退款金额</span>
        </div>
      )
    },

    /**
       * @description:表格内容填写
       * @param {type}
       * @return {type}
       */

    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 鼠标失焦事件
     * @param {*} row
     * @return {*}
     */
    blur(row) {
      row.after_amount = Number(row.amount) - Number(row.refund_amount)
      console.log(row.after_amount)
      if (row.after_amount < 0) {
        row.refund_amount = 0
        row.after_amount = row.amount
        this.$message.error('调整的金额不能超过客商余额!')
      } else {
        row.after_amount = number_format(row.after_amount)
      }
    },

    /**
       * @description: 获取详情
       * @param {type}
       * @return {type}
       */
    getDetail(el) {
      const params = {
        id: el.id
      }
      GetBalanceRefundDetails(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.formdata = Object.assign({}, list)
          /** 复制时最新主体明细数据 */
          this.orderFlag === 4 ? this.GetBalanceRefundCopyDetails(el) : ''
          this.orderFlag === 4 ? this.$set(this.formdata, 'status', 0) : ''
          // 进入编辑页面获取申请人的下拉数据
          this.remotePeople(this.formdata.proposer_name)
          this.$emit('updateFormdata', this.formdata) // 向组件抛出数据，用于保存并提交按钮的控制
          this.$emit('closeLoading', false) // 关闭详情loading
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
       * @description: 复制时最新主体明细数据
       * @param {type}
       * @return {type}
       */
    GetBalanceRefundCopyDetails(el) {
      const params = {
        id: el.id
      }
      this.$set(this.formdata, 'detail_list', [])
      GetBalanceRefundCopyDetails(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.$set(this.formdata, 'detail_list', list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
       * @description: 获取下拉数据源
       * @return {*}
       */
    getInfo() {
      GetBaseDataInt({ codetypes: 'balance_refund_status' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 申请人远程搜索
     * @param {*} query
     * @return {*}
     */
    remotePeople(query) {
      if (query) {
        this.GetBaseUserList(query)
      } else {
        this.proposerList = []
      }
    },

    GetBaseUserList(query) {
      GetBaseUserList({ user_name: query }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.proposerList = res.data.res_content
          // 在新增页面中，申请人等于当前登录人
          if (+this.orderFlag === 1) this.$set(this.formdata, 'proposer', this.$store.getters.userinfo.id)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
       * @description: 勾选
       * @param {*} val
       * @return {*}
       */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     * @return {*}
     */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.detail_list
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(element.index) < 0) {
              newList.push(element)
            }
          })
          this.$set(this.formdata, 'detail_list', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
       * @description: 添加主体 导入主体
       * @param {type}
       * @return {type}
       */
    handleAddSubject(type) {
      this.filter_lists = deepClone(this.formdata.detail_list)
      this.$set(this, 'operationFlag', type)
      if (type === 1) {
        this.$refs.AddSubjects && this.$refs.AddSubjects.handleOpen()
      } else if (type === 2) {
        this.$refs.importSubjects.handleOpen()
      }
    },

    /**
       * @description：导入主体
       * @param {type}
       * @return {type}
       */

    submitFileSubjects(path) {
      const params = {
        file_path: path,
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists
      }
      ImportBalanceRefund(params).then(response => {
        this.$refs.importSubjects.handleChangeSubmitLoading()
        const { res_content } = response.data
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.getSubjectData(res_content)
          this.$refs.importSubjects.handleClose()
        } else if (response.data.res_status_code === '99999') {
          if (res_content) {
            if (Object.prototype.toString.call(res_content) === '[object Array]') {
              this.failList = res_content
              if (this.failList.length > 0) {
                this.dialogDetailVisible = true
              }
            } else {
              this.$message({
                type: 'error',
                message: res_content,
                duration: 0,
                showClose: true
              })
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(res => {
      })
    },

    /**
       * @description：获取数据合集
       * @param {type}
       * @return {type}
       */

    getSubjectData(citeList) {
      console.log(citeList)

      if (citeList && citeList.length > 0) {
        this.formdata.detail_list = [...this.formdata.detail_list, ...citeList]
      }
    },

    /**
       * @description：保存
       * @param {type}
       * @return {type}
       */

    submitForm(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          var data = {}
          data = Object.assign({}, this.formdata)
          console.log('data', data)
          /** 复制操作 */
          this.orderFlag === 4 ? (data.id = -1) : ''
          /** 主体数据为空的时候不能提交 */
          if (!data.detail_list.length) {
            return this.$message.error('请先添加主体数据')
          }
          const params = {
            docModel: 'BalanceRefundOrder',
            formData: JSON.stringify({ ...data })
          }
          const paramsObj = {
            module: 'fx',
            params: { ...params }
          }
          console.log('paramsObj', paramsObj)
          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              this.$emit('openSubmitReviewLoading', true)
              ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](paramsObj).then(response => {
                this.$emit('closeSubmitReviewLoading', false)
                if (+response.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.$emit('successCallback')
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    }

  }
}

</script>

<style lang="scss" scoped>
.goodDetail{
  margin-top: 10px;
}
.text-right{
  float:right;
}
.mg_right_10{
  margin-left: 10px;
}
</style>
