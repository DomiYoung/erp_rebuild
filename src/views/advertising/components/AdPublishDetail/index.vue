<!--
 * @Descripttion: 广告发布详情
 * @Author: etong
 * @Date: 2022-04-28 10:46:59
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-16 16:04:31
-->
<template>
  <div v-loading="detailLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="closeCurrentPage">返回</el-button>
                  <el-button v-if="+flagType == 3&&formdata.is_edit==1" icon="el-icon-edit" size="mini" class="hasIcon-btn primary-btn" type="primary" @click="handleEdit(2)">去编辑</el-button>
                  <el-button v-waves v-if="+flagType<3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave()">保存</el-button>
                </el-col>
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card class="pd10">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
                <el-row :gutter="20">
                  <el-col :span="6">
                    <el-form-item label="红人昵称" prop="celebrity_name">
                      <el-input v-model.trim="formdata.celebrity_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="投放平台" prop="cele_plateform_code_name">
                      <el-input v-model.trim="formdata.cele_plateform_code_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="合作形式" prop="cele_work_type_name">
                      <el-input v-model.trim="formdata.cele_work_type_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="实际投放时间" prop="actual_publish_time">
                      <el-date-picker :disabled="+flagType!==1" v-model.trim="formdata.actual_publish_time" type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="20">
                  <el-col :span="6">
                    <el-form-item label="广告链接" prop="ad_link">
                      <el-input v-model.trim="formdata.ad_link" :disabled="+flagType!==1" clearable style="width:67%" />
                      <span style="cursor:pointer;color:blue" @click="handleClickLinkTo(formdata.ad_link)">点击跳转</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="18">
                    <el-form-item label="备注" prop="remark">
                      <el-input v-model.trim="formdata.remark" :disabled="+flagType!==1" class="w100" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col>
                    <el-form-item label="截图" prop="pictures">
                      <UploadFile
                        :files="formdata.pictures"
                        :is-allow="+flagType===1"
                        :disabled="+flagType!==1"
                        :max-files="999"
                        :accepted-files="'.jpg,.png,'"
                        @changeFile="uploadFile"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
              <el-row v-if="flagType!=3" class="mg_bom_10 flex_between_center">
                <el-col :span="14">
                  <el-button v-waves :disabled="!multipleSelection.length" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel()">删除
                    <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                  </el-button>
                </el-col>
                <el-col :span="10" class="text-right">
                  <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceDocuments()">引用单据</el-button>
                </el-col>
              </el-row>
              <CommonTable
                ref="commonTable"
                :list="detail_list"
                :total="0"
                :field-conf-method="function_method"
                :list-loading="detailsListLoading"
                :select-init="selectInit"
                :selection="+flagType != 3"
                table-class-name="tableStyle2"
                @getSelectionData="getSelectionData"
                @handleSelectionChangeAll="handleSelectionChangeAll"
              />
            </el-col>
            <el-col v-if="+flagType === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :need-show-tab-name="needShowTabName"
                parent-component-name="AdPublishDetail"
              />
            </el-col>
          </el-row>
        </el-card>
      </div>
      <AddOrder ref="addOrder" :filter_query="filter_query" :order-type="'AdPublishDetail'" @getOrderData="getOrderData" />
    </div>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import AddOrder from '../AddOrder'
import waves from '@/directive/waves' // Waves directive
import { number_format, deepClone, parseTime } from '@/utils/index'
import { validateURL } from '@/utils/validate'
import UploadFile from '@/components/UploadFile'
import FormApis from '@/api/commonPage/commonForm.js'
import SearchApis from '@/api/commonPage/commonList.js'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'

export default {
  name: 'AdPublishDetail',
  components: {
    CommonTable,
    AddOrder,
    UploadFile,
    DetailMultiTabsContainer
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    var validateLink = (rule, value, callback) => {
      if (!this.validateURL(value)) {
        callback(new Error('请确认正确的广告链接'))
      } else {
        callback()
      }
    }
    return {
      flagType: this.$route.query.type,
      detailId: this.$route.query.id,
      module: 'hr',
      formdata: {

      },
      detail_list: [],
      del_list: [],
      function_method: 'Jinjia.HR.API.Publish.GetAdPublicPromoteListById',
      saveLoading: false,
      detailLoading: false,
      detailsListLoading: false,
      multipleSelection: [],
      filter_query: {},
      docModel: 'AdPublishModule',
      logData: {},
      needShowTabName: ['operationLog'],
      rules: {
        actual_publish_time: [{ required: true, message: '请选择实际投放时间', trigger: 'change' }],
        ad_link: [{ required: true, validator: validateLink, trigger: 'blur' }],
        pictures: [{ required: true, message: '请上传截图', trigger: 'change' }]
      }
    }
  },
  created() {
    if (this.flagType > 1) {
      this.detailId && this.getDetail()
      this.detailId && this.getDetailList()
    } else {
      this.initOrder()
    }
  },
  methods: {
    number_format,
    parseTime,
    validateURL,
    initOrder() {
      const { relationId, businessId } = this.$route.query
      const params = {
        module: this.module,
        params: { relationId, businessId }
      }
      this.detailLoading = true
      SearchApis.InitDownstreamDocument({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.detailLoading = false
          const data = res.data.res_content
          this.detail_list = [...data.detail_list]
          delete data.detail_list
          data.actual_publish_time = parseTime(data.actual_publish_time, '{y}-{m}-{d}')
          this.$set(this, 'formdata', data)
          this.$nextTick(() => {
            this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getDetail() {
      const queryData = {
        DocModel: this.docModel,
        id: this.detailId,
        queryName: 'GetAdPublishById'
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailLoading = true
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.detailLoading = false
          this.formdata = res.data.res_content.info
          this.logData = {
            listQuery: {
              key: this.formdata.id,
              table: 'ad_publish_tbl',
              serviceCode: this.module
            }
          }
          this.$nextTick(() => {
            this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getDetailList() {
      const queryData = {
        DocModel: this.docModel,
        Query: {
          id: this.detailId
        },
        queryName: 'GetAdPublicPromoteListById',
        page_size: 99999,
        page_no: 1
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailsListLoading = true
      SearchApis.GetDocumentPageList({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.detailsListLoading = false
          const { data_list, field_conf } = res.data.res_content
          this.detail_list = data_list
          this.field_conf = field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    referenceDocuments() {
      const filter_list = this.detail_list && this.detail_list.map(item => item.ad_promote_id)
      this.filter_query = {
        celebrity_id: this.formdata.celebrity_id,
        celebrity_name: this.formdata.celebrity_name, // 红人昵称
        cele_plateform_code_value: this.formdata.cele_plateform_code_value,
        cele_plateform_code_name: this.formdata.cele_plateform_code_name, // 投放平台
        cele_work_type_value: this.formdata.cele_work_type_value,
        cele_work_type_name: this.formdata.cele_work_type_name, // 合作形式
        ad_status: 'Execting',
        checked_ids: filter_list.join(',') || ''
      }
      this.$refs.addOrder && this.$refs.addOrder.handleOpen()
    },
    // 引用单据回调事件
    getOrderData(citeList) {
      if (citeList && citeList.length > 0) {
        this.detail_list = [...this.detail_list, ...citeList]
      }
    },
    // 明细列表勾选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    handleSelectionChangeAll() {
      if (this.flagType == 2 && row.ad_status != 'NotAccepted') {
        return this.$message({
          type: 'warning',
          message: '推广状态为待验收才可删除'
        })
      }
    },
    // 删除明细行数据
    handleBatchDel() {
      if (this.multipleSelection.length <= 0) {
        return
      }
      const list = [...this.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.ad_promote_id === item.ad_promote_id) {
                list.splice(index, 1)
                if (+this.flagType === 2) {
                  this.del_list.push(el.id)
                }
              }
            })
          })
          this.$set(this, 'detail_list', list)
        }).catch(() => {})
    },
    handleSave() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          const detail_list = []
          if (this.detail_list.length < 1) {
            return this.$message({
              type: 'warning',
              message: '请至少引用一条明细数据'
            })
          } else {
            this.detail_list.forEach(element => {
              detail_list.push({
                id: element.id || 0,
                ad_promote_id: element.ad_promote_id
              })
            })
          }
          const delete_ids = this.del_list.length > 0 ? this.del_list.join(',') : ''
          const formData = {
            docModel: this.docModel,
            'formData': JSON.stringify({ ...this.formdata, ...{ detail_list: detail_list, delete_ids }})
          }
          const params = {
            module: this.module,
            params: { ...formData }
          }
          this.saveLoading = true
          FormApis.SaveDocument(params).then(res => {
            this.saveLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.handleEdit(3, res.data.res_content)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    uploadFile(i) {
      this.$set(this.formdata, 'pictures', i)
    },
    // 点击跳转
    handleClickLinkTo(url) {
      if (this.validateURL(url)) { window.open(url) }
    },
    selectInit(row) {
      return this.flagType == 2 && (row.ad_status == 'NotAccepted' || row.ad_status == 'Execting') || this.flagType == 1
    },
    // 关闭页面
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.$route.query.backPath,
        query: {
          t: +new Date()
        }
      })
    },
    // 编辑/查看
    handleEdit(type, Id) {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id: id || Id,
          type: type,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    }

  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
</style>

