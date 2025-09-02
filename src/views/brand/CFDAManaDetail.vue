<template>
  <div>
    <el-row style="padding: 20px">
      <el-col :span="24">
        <el-card v-loading="loading" shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>商品cfda对应详情</span>
          </div>
          <span>批准文号</span>
          <el-form
            ref="ruleForm"
            :model="formdata"
            :rules="rules"
            label-width="160px"
            class="demo-ruleForm"
          >
            <el-row>
              <el-col :span="8">
                <el-form-item label="批准文号" prop="approval_no">
                  <el-input
                    v-trim v-model="formdata.approval_no"
                    placeholder="批准文号"
                    style="width: 80%"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="批准日期" prop="approval_date">
                  <el-date-picker
                    v-trim v-model="formdata.approval_date"
                    type="date"
                    placeholder="批准日期"
                    value-format="yyyy-MM-dd"
                    style="width: 80%"
                    @change="dateChange()"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :rules="is_unlimited == false ? rules.approval_expired_date : [{ required: false }]" label="批件有效期" prop="approval_expired_date">
                  <el-date-picker
                    ref="approval_expired_date"
                    :disabled="is_unlimited"
                    v-trim v-model="formdata.approval_expired_date"
                    :picker-options="pickerOptions"
                    type="date"
                    placeholder="批件有效期"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                  />
                </el-form-item>

              </el-col>
              <el-col :span="2">
                <el-form-item label-width="45px" >
                  <el-checkbox v-model="is_unlimited" @change="handleCheck()" >批文无限期</el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-form-item label="批文" prop="file_list">
                <UploadFileV1 id="logo" :files="file_list" :accepted-files="'.jpg,.gif,.png,'" :max-files="1" :version="2" class-name1="ERP" class-name2="CFDA" @changeFileList="changeFileList"/>
              </el-form-item>
            </el-row>
            <span>商品编码</span>
            <el-row class="import-opr-container row-bg" type="flex" justify="center">
              <el-col :span="13">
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
              <el-col :span="9" class="text-right">
                <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddGoods()">添加商品</el-button>
              </el-col>
            </el-row>
            <el-row class="import-opr-container row-bg " type="flex" justify="center">
              <el-col :span="22">
                <CommonTable
                  ref="commonTable"
                  :list="list"
                  :total="total"
                  :field-conf="field_conf"
                  :list-loading="loading"
                  :select-init="selectInit"
                  :selection="true"
                  class="mg-top"
                  @getSelectionData="getSelectionData">
                  <template slot="wdt_spec_no" slot-scope="scope">
                    <el-tooltip :content="scope.row.tag_content" class="item" effect="dark" placement="top-start">
                      <i v-if="scope.row.tag_content" class="el-icon-warning" ></i>
                    </el-tooltip>
                    {{ scope.row.wdt_spec_no }}
                  </template>
                </CommonTable>
              </el-col>
            </el-row>

            <div class="detail_bottom">
              <el-col :span="24" class="pd20_0 flex_center_center">
                <i class="el-icon-arrow-left back" @click="handleBack()">返回</i>
                <el-button
                  style="margin: 0 0 0 30px"
                  type="primary"
                  class="floatright"
                  @click="submitForm('ruleForm')"
                >提交</el-button
                >
              </el-col>
            </div>
          </el-form>
          <CFDAAddGoods ref="CFDAAddGoods" :filter_lists="filter_lists" @getGoodsData="getGoodsData" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import CFDAAddGoods from './components/CFDAAddGoods'
import { deepClone } from '@/utils/index'
import {
  SaveCfdaInfo,
  GetCfdaInfoById
} from '@/api/CFDAManagement'
import waves from '@/directive/waves' // Waves directive
import Back from '@/components/Back'
import UploadFileV1 from '@/components/UploadFileV1'
import Log from '@/components/Log'
import { parseTime } from '@/utils/index'

export default {
  name: 'CFDAManaDetail',
  directives: { waves },
  components: { Back, UploadFileV1, Log, CommonTable, CFDAAddGoods },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      detailId: '',
      formdata: {
        approval_expired_date: null,
        approval_date: null
      },
      file_list: [],
      multipleSelection: [],
      // 表格数据
      list: [],
      total: 0,
      field_conf: {
        function_method: 'Jinjia.ERP.API.Controllers.CFDA.CfdaInfoController GetProductInfoList'
      },
      filter_lists: [],
      parent_t: this.$route.query.parent_t,
      is_unlimited: false,
      pickerOptions: {},
      rules: {
        approval_expired_date: [
          {
            required: true,
            message: '请输入批件有效期',
            trigger: 'blur'
          }
        ],
        approval_date: [
          {
            required: true,
            message: '请输入批准日期',
            trigger: 'blur'
          }
        ],
        approval_no: [
          {
            required: true,
            message: '请输入批准文号',
            trigger: 'blur'
          }
        ]

      }, // 表单规则
      loading: true
    }
  },
  created() {
    // 获取信息
    // this.getInfo()
    if (this.$route.query.id) {
      this.detailId = this.$route.query.id
      this.getDetail()
    }
    this.loading = false
  },
  methods: {
    parseTime,
    // 日期修改
    dateChange() {
      const _this = this
      this.pickerOptions = { // 日期禁用
        disabledDate(date) {
          return date.getTime() < new Date(_this.formdata.approval_date).getTime()
        }
      }
      if (this.formdata.approval_expired_date) {
        const enactDateBeginText = new Date(this.formdata.approval_date).getTime()
        const enactDateEndText = new Date(this.formdata.approval_expired_date).getTime()
        if (enactDateBeginText >= enactDateEndText) {
          this.formdata.approval_expired_date = null
        }
      }
    },

    handleCheck() {
      if (this.is_unlimited) {
        this.formdata.approval_expired_date = '9999-12-31'
        this.$refs.ruleForm.clearValidate('approval_expired_date')
      } else {
        this.formdata.approval_expired_date = null
      }
    },
    // 明细列表
    getSelectionData(data) {
      this.multipleSelection = data
    },
    selectInit(row, index) {
      if (row.is_edit === 0) {
        return true
      } else {
        return false
      }
    },
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    listRowDel(indexList) {
      const _list = deepClone(this.list)
      if (_list.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const newArr = []
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            }
            // else {
            //   if (item.id) {
            //     this.deleteIds.push(item.id)
            //   }
            // }
          })
          this.list = []
          this.list = newArr
          this.$refs.commonTable.tableclearSelection()
        })
        .catch(() => {

        })
    },

    handleAddGoods() {
      const detailList = deepClone(this.list)
      this.filter_lists = detailList.map(item => item.wdt_spec_no)
      this.addSpecNo()
    },
    // 打开商品引入弹框
    addSpecNo() {
      this.$refs.CFDAAddGoods && this.$refs.CFDAAddGoods.handleOpen()
    },

    getGoodsData(citeList) {
      if (citeList && citeList.length > 0) {
        this.list = [...this.list, ...citeList]
      }
    },
    handleBack() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'cfdaList',
        query: {
          t: this.parent_t, // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: 'CFDAManagement'
          // backUrl: 'compensationTrack'
        }
      })
    },

    getDetail() {
      GetCfdaInfoById({
        id: this.detailId
      }).then((response) => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content
            this.list = deepClone(response.data.res_content.productList)
            this.file_list = []
            if (response.data.res_content.uploadFileInfo && response.data.res_content.uploadFileInfo.file_url) {
              this.file_list = [response.data.res_content.uploadFileInfo]
            }
            this.formdata.approval_date = parseTime(this.formdata.approval_date, '{y}-{m}-{d}')
            this.formdata.approval_expired_date = parseTime(this.formdata.approval_expired_date, '{y}-{m}-{d}')
            if (this.formdata.is_unlimited === 1) {
              this.is_unlimited = true
            } else {
              this.is_unlimited = false
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          var data = {}
          data = this.formdata
          if (this.is_unlimited === true) {
            data.is_unlimited = 1
          } else {
            data.is_unlimited = 0
          }
          data.productList = this.list

          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              SaveCfdaInfo(data).then((response) => {
                if (+response.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.$store.dispatch('delView', this.$route)
                  this.$router.push({
                    name: 'cfdaList',
                    query: {
                      t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                      activeName: 'CFDAManagement'

                    }
                  })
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
    },
    // 上传文件
    changeFileList(i) {
      this.formdata.uploadFileInfo = i[0]
    }

  }
}
</script>
<style scoped>
.mg-top{
  margin-top:10px
}
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
.back {
  cursor: pointer;
}
.back-to-ceiling {
  position: fixed;
  display: inline-block;
  text-align: center;
  cursor: pointer;
}

.back-to-ceiling:hover {
  background: #d5dbe7;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.back-to-ceiling .Icon {
  fill: #9aaabf;
  background: none;
}
</style>

