<!-- 创建降本审批-->
<template>
  <div class="fx-orderlist-wrapper" >
    <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="100px">
      <el-row >
        <el-col :span="12">
          <el-form-item label="策略编码" prop="approval_code">
            <el-input v-trim v-model="formdata.approval_code" disabled placeholder="请输入策略编码" clearable filterable style="width:40%" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="审批标题" prop="approval_title">
            <el-input v-trim v-model="formdata.approval_title" :disabled="orderFlag==3" placeholder="请输入审批标题" clearable filterable style="width:40%" />
          </el-form-item>
        </el-col>

      </el-row>
      <el-row >
        <el-col :span="12">
          <el-form-item label="币种" prop="currency">
            <el-input v-trim v-model="formdata.currency" disabled placeholder="请输入币种" clearable filterable style="width:40%" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="年度" prop="year">
            <el-date-picker
              v-model="formdata.year"
              :disabled="orderFlag==3"
              :picker-options="pickerOptions"
              type="year"
              value-format="yyyy"
              format="yyyy"
              style="width:40%"
              placeholder="选择年"
              @change="changeYear"
            />
          </el-form-item>
        </el-col>

      </el-row>
      <el-row class="mg_bom_10">
        <el-row >
          <el-col v-if="orderFlag !== 3" :span="10" class="text-right" >
            <el-button v-waves :disabled="!formdata.year" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(1)">添加商品</el-button>
            <el-button v-waves :disabled="!formdata.year" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(2)">添加代工费</el-button>
            <el-button v-waves :disabled="!formdata.year" class="filter-item hasIcon-btn" round type="default" icon="el-icon-upload2" @click="handleAddSpecNo(3)">导入商品</el-button>
            <el-button v-waves :disabled="!formdata.year" class="filter-item hasIcon-btn" round type="default" icon="el-icon-upload2" @click="handleAddSpecNo(4)">导入代工费</el-button>
          </el-col>
        </el-row>
        <AddGoods ref="addGoods" :filter_query="filter_query" :filter_lists="filter_lists" @getGoodsData="getGoodsData" />
        <AddOEMCost ref="AddOEMCost" :filter_query="filter_query" :filter_lists="filter_lists" @getGoodsData="getGoodsData" />
        <!-- 导入商品组件 -->
        <UploadTemplate ref="importGoods" template-code="cost_down_import" @submitFile="submitFileGoods"/>
        <!-- 导入代工费组件 -->
        <UploadTemplate ref="importProcess" template-code="cost_down_process_import" @submitFile="submitFileProcess"/>
        <!-- 提交审批选择部门 -->
        <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc"/>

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

        <el-table
          id="goodDetail"
          ref="table1"
          :key="999"
          :data="formdata.detail_list"
          class="tableStyle3 goodDetail"
          border
          max-height="500"
          fit
          stripe
          highlight-current-row
        >
          <el-table-column v-if="orderFlag !== 3" label="操作" width="70" align="center">
            <template slot-scope="scope">
              <el-button type="text" style="color: #f56c6c" icon="el-icon-delete" @click="handleBatchDel(scope.$index, scope.row)"/>
            </template>
          </el-table-column>
          <el-table-column v-else type="index" width="50"/>
          <el-table-column label="商品编码" prop="wdt_spec_no" align="left" width="120"/>
          <el-table-column label="商品名称" prop="goods_name" align="left" />
          <el-table-column label="委外商" prop="provider_name" align="left" width="130" />
          <el-table-column label="商品类别" prop="goods_type_name" align="left" width="120"/>
          <el-table-column label="前基准价" prop="before_base_price" align="left" width="120">
            <template slot-scope="scope">
              {{ scope.row.before_base_price |numberFormat }}
            </template >
          </el-table-column>
          <el-table-column :render-header="renderHeader" label="后基准价" prop="after_base_price" align="left" width="120">
            <template slot-scope="scope">
              <span v-if="orderFlag ==3">
                <span v-if="scope.row.before_base_price !==null&&scope.row.after_base_price>scope.row.before_base_price" style="color:red">{{ scope.row.after_base_price |numberFormat }} </span>
                <span v-if="scope.row.before_base_price!==null&&scope.row.after_base_price<scope.row.before_base_price" style="color:green">{{ scope.row.after_base_price |numberFormat }} </span>
                <span v-if="(scope.row.before_base_price!==null&&scope.row.after_base_price==scope.row.before_base_price)||scope.row.before_base_price==null">{{ scope.row.after_base_price |numberFormat }} </span>
              </span>
              <span v-else>
                <el-input
                  v-trim
                  v-model="scope.row.after_base_price "
                  oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d{4}).*$/, '$1$2.$3').replace(/^\./g, '')"
                  size="mini"
                  @focus="focus($event)"/>
              </span>

            </template>
          </el-table-column>

        </el-table>
      </el-row>

    </el-form>

  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'
import {
  ImportGoodsBasePriceList,
  ImportProcessGoodsBasePriceList,
  GetBeforePurchaseBasePriceById
} from '@/api/costReduction/costReductionTableList'
import ApiForm from '@/api/commonPage/commonForm.js'
import {
  GetPurchaseBasePriceById
} from '@/api/costReduction/costReductionTableList'
import AddGoods from './AddGoods'
import AddOEMCost from './AddOEMCost'
import UploadTemplate from '@/components/UploadTemplate'
import Approvedepartment from '@/components/Approvedepartment'

export default {
  name: 'CreateCostReductionInfo',
  components: {
    AddGoods,
    AddOEMCost,
    UploadTemplate,
    Approvedepartment
  },
  directives: {
    waves
  },
  filters: {
    numberFormat(val) {
      /** 格式化数据，保留两位4数，末尾有0不展示 */
      var newVal = val
      if (val) {
        newVal = parseFloat(parseFloat(val).toFixed(4))
      }
      return newVal
    }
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
        detail_list: [],
        currency: 'CNY'
      },
      filter_lists: [],
      filter_query: {},
      dialogDetailVisible: false,
      failList: [],
      FlowForm: {},
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7
        }
      },
      rules: {
        approval_title: [
          {
            required: true,
            message: '审批标题不能为空',
            trigger: 'change'
          }
        ],
        currency: [
          {
            required: true,
            message: '币种不能为空',
            trigger: 'change'
          }
        ],
        year: [
          {
            required: true,
            message: '时间不能为空',
            trigger: 'change'
          }
        ]

      }

    }
  },
  computed: {

  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = Object.assign({}, list)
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
    id && (type === 2 || type === 4) && (this.getDetail({ id }))
  },
  mounted() {},
  methods: {

    /**
       * @description: 获取详情
       * @param {type}
       * @return {type}
       */
    getDetail(el) {
      const params = {
        id: el.id
      }
      GetPurchaseBasePriceById(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.formdata = Object.assign({}, list)
          /** 复制时最新前基准价明细 */
          this.orderFlag === 4 ? this.GetBeforePurchaseBasePriceById(el) : ''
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
       * @description: 复制时最新前基准价明细
       * @param {type}
       * @return {type}
       */
    GetBeforePurchaseBasePriceById(el) {
      const params = {
        id: el.id
      }
      this.$set(this.formdata, 'detail_list', [])
      GetBeforePurchaseBasePriceById(params).then(async response => {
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
       * @description: 改变年份
       * @param {type}
       * @return {type}
       */

    changeYear() {
      this.$set(this.formdata, 'detail_list', [])
    },

    /**
       * @description: 添加商品 导入商品
       * @param {type}
       * @return {type}
       */
    handleAddSpecNo(type) {
      this.filter_query = {
        year: this.formdata.year
      }
      var detailList = deepClone(this.formdata.detail_list)

      if (type === 1) {
        /** is_process_cost 为0 不是代工费的商品 */
        this.filter_lists = detailList && detailList.filter(item => !item.is_process_cost).map(item => item.wdt_spec_no)
        this.$refs.addGoods && this.$refs.addGoods.handleOpen()
      } else if (type === 2) {
        /** 添加代工费的时候不需要过滤，前端对拿到的数据根据 wdt_spec_no 和 provider_id 进行去重 */
        this.filter_lists = []
        this.$refs.AddOEMCost && this.$refs.AddOEMCost.handleOpen()
      } else if (type === 3) {
        this.filter_lists = detailList && detailList.filter(item => !item.is_process_cost).map(item => item.wdt_spec_no)
        this.$refs.importGoods.handleOpen()
      } else if (type === 4) {
        /** 导入代工费的时候需要把前端列表中代工费的数据全部返给后端，包含 wdt_spec_no 和 provider_id */
        /** is_process_cost 为1 为代工费商品 */
        this.filter_lists = detailList && detailList.filter(item => item.is_process_cost)
        this.$refs.importProcess.handleOpen()
      }
    },

    /**
       * @description:删除明细行数据
       * @param {type}
       * @return {type}
       */
    handleBatchDel(index) {
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          list.splice(index, 1)
          this.$set(this.formdata, 'detail_list', list)
        })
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
       * @description:表格可编辑图标
       * @param {type}
       * @return {type}
       */
    renderHeader(h) {
      return (
        <div>
          <i class='el-icon-edit' style='font-size: 14px;'></i>
          <span>后基准价</span>
        </div>
      )
    },

    /**
       * @description：获取数据合集
       * @param {type}
       * @return {type}
       */
    getGoodsData(citeList) {
      if (citeList && citeList.length > 0) {
        this.formdata.detail_list = [...this.formdata.detail_list, ...citeList]
        this.formdata.detail_list = this.uniqueArr(this.formdata.detail_list)
      }
    },

    /**
       * @description：根据 wdt_spec_no 和 provider_id 去重
       * @param {type}
       * @return {type}
       */

    uniqueArr(arr) {
    // 需要一个字典，可以用 Set/WeakSet 或者就简单的 JS 对象
      const dict = {}

      // 过滤的过程中完善 dict
      return arr.filter(item => {
        // 根据 max 和 min 来生成唯一识别的关键字
        // 这里采用的办法是使用一个不会出现在两个数据中的字符 `|` 来连接
        const key = [item.wdt_spec_no, item.provider_id].join('|')

        // 检查如果字典中已经存在，那这个数据就过滤掉，不需要了
        if (dict[key]) {
          return false
        }

        // 如果字典不不存在，加入字典，同时把数据保留下来（返回 true）
        dict[key] = true
        return true
      })
    },

    /**
       * @description：导入商品
       * @param {type}
       * @return {type}
       */

    submitFileGoods(path) {
      const params = {
        file_path: path,
        year: this.formdata.year,
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists,
        wdt_sepc_no_list: [],
        goods_type: '',
        goods_name: '',
        order_by: '',
        wdt_spec_no: '',
        brand_code: ''
      }
      ImportGoodsBasePriceList(params).then(response => {
        const { res_content } = response.data
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.getGoodsData(res_content)
          this.$refs.importGoods.handleClose()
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
        this.$refs.importGoods.handleChangeSubmitLoading()
      }).catch(res => {
        this.$refs.importGoods.handleChangeSubmitLoading()
      })
    },

    /**
       * @description：导入代工费
       * @param {type}
       * @return {type}
       */

    submitFileProcess(path) {
      const params = {
        file_path: path,
        year: this.formdata.year,
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists,
        wdt_sepc_no_list: [],
        goods_type: '',
        goods_name: '',
        order_by: '',
        wdt_spec_no: '',
        brand_code: ''
      }
      ImportProcessGoodsBasePriceList(params).then(response => {
        const { res_content } = response.data
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.getGoodsData(res_content)
          this.$refs.importProcess.handleClose()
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
        this.$refs.importProcess.handleChangeSubmitLoading()
      }).catch(res => {
        this.$refs.importProcess.handleChangeSubmitLoading()
      })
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
          /** 复制操作 */
          this.orderFlag === 4 ? (data.id = -1) : ''
          /** 商品为空的时候不能提交 */
          if (!data.detail_list.length) {
            return this.$message.error('请先添加商品')
          }
          /** 循环为后基准价为空或者null 的赋值为0 */
          data.detail_list.forEach(item => {
            if (item.after_base_price === null || item.after_base_price === '') {
              item.after_base_price = 0
            }
          })
          data.save_type = 1

          const params = {
            docModel: 'CostDownBasePrice',
            formData: JSON.stringify({ ...data })
          }
          Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
          const paramsObj = {
            module: 'erp',
            params: { ...params }
          }
          type === 1 && this.$emit('openSubmitSaveLoading', true)
          type === 2 && this.$emit('openSubmitReviewLoading', true)
          ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](paramsObj).then(response => {
            type === 1 && this.$emit('closeSubmitSaveLoading', false)
            type === 2 && this.$emit('closeSubmitReviewLoading', false)
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('successCallback')
              this.$set(this, 'FlowForm', {}) // 成功了之后清掉 FlowForm
            } else if (+response.data.res_status_code === 99099) {
              // 找不到上级审批人，调用选择部门组件
              this.$refs.approvedepartment.getDepartmentList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    /**
     * @description: 获取部门id后，再次调用提交审批或保存并提交接口
     * @param {*}
     * @return {*}
     */
    DepIdFunc(data) {
      console.log('dataDepIdFunc', data)
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      this.submitForm(2) // 保存并提交审批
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
</style>
