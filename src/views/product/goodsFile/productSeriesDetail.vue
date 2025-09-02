<template>
  <!-- =产品系列详情 -->
  <div
    v-loading="detailLoading"
   class="padding-10-container app-container hlDetail-card-class common-detail"
  >
    <sticky
      :sticky-top="104"
      :z-index="10"
      :position="'fixed'"
      style="height: 36px; width: 100%"
    >
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <tag
                  v-if="operation_type === 'view' && type === '2'"
                  :scene="changeType()[1]"
                >{{ changeType()[0] }}</tag
                >
                <span
                  v-if="operation_type != 'view' || type !== '2'"
                  class="statusColor"
                >编辑中</span
                >
                <el-button
                  v-if="
                    type === '2' &&
                      operation_type === 'view' &&
                      (+psFormData.status === 20 || +psFormData.status === 40)
                  "
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="editForm"
                >编辑</el-button
                >
                <!-- 草稿状态才有提交审批 -->
                <el-button
                  v-if="+psFormData.status === 20 && operation_type === 'view'"
                  :loading="onSubmitCheckLoading"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  size="mini"
                  @click="onSubmitCheck"
                >提交审批</el-button
                >
                <el-button
                  v-if="operation_type != 'view' || type !== '2'"
                  :loading="submitLoading"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm()"
                >保存</el-button
                >
                <el-button
                  v-if="operation_type != 'view' || type !== '2'"
                  :loading="submitReviewLoading"
                  class="filter-item saveBtn hasIcon-btn primary-btn"
                  type="primary"
                  size="mini"
                  @click="submitForm(1)"
                >保存并提交审批</el-button
                >
                <el-button
                  class="filter-item ml_10 hasIcon-btn color333"
                  size="mini"
                  type="default"
                  @click="returnPage"
                >返回</el-button
                >
              </el-col>
              <el-col
                v-if="
                  operation_type === 'view' &&
                    type === '2' &&
                    +psFormData.status !== 30
                "
                :span="10"
                class="el-dropdown-container"
              >
                <el-dropdown trigger="click" style="" placement="bottom-start">
                  <span class="el-dropdown-link">
                    操作
                    <i class="el-icon-arrow-down el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item
                      v-if="
                        operation_type === 'view' &&
                          type === '2' &&
                          +psFormData.status === 20
                      "
                      @click.native="openCnDialog('cancel')"
                    >
                      <span>删除</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="+psFormData.status === 40"
                      :disabled="detailsList.length>0"
                      @click.native="openCnDialog('disable')"
                    >
                      <span>禁用</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="+psFormData.status === 10"
                      @click.native="openCnDialog('recovery')"
                    >
                      <span>恢复</span>
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
            </el-row>
          </el-col>
        </div>
      </el-row>
    </sticky>
    <el-card
      v-if="
        psFormData.status &&
          (psFormData.status === 40 || psFormData.status === 10) &&
          operation_type === 'view'
      "
      class="btn-card"
    >
      <el-button-group>
        <el-button
          :class="activeName === 'detail' ? 'grey' : ''"
          class="coloraaa special-button"
          @click="activeName = 'detail'"
        >
          详情
        </el-button>
        <el-button
          :class="activeName === 'content' ? 'grey' : ''"
          class=" coloraaa special-button"
          @click="activeName = 'changeContent'"
        >
          变更记录
        </el-button>
      </el-button-group>
    </el-card>
    <el-card>
      <el-row class="flex_between_stretch fw">
        <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
          <CmtChangeLog
            v-show="activeName === 'changeContent'"
            :id="psFormData.id"
            business_type_text="产品系列"
            business_type="2"
          />
          <div v-show="activeName !== 'changeContent'" class="detail-area">
            <CmtProductRangeDetail
              ref="CmtProductRangeDetail"
              :operation_type="operation_type"
              :type="type"
              :total="total"
              :origin="true"
              @saveCmtPdSeries="isSaveAndapproval"
            />
            <el-tabs v-if="+psFormData.status===40&&detailsList.length>0" v-model="activeTabName">
              <el-tab-pane label="sku" name="sku">
                <CommonTable
                  ref="commonTable"
                  :list="detailsList"
                  :total="total"
                  :table-key="2"
                  :field-conf="detailsFieldConf"
                  :list-loading="detailsListLoading"
                  :selection="false"
                >
                  <!-- sku编号 -->
                  <template slot="goods_no" slot-scope="scope">
                    <div class="flex_between_center">
                      <span>{{ scope.row.goods_no }}</span>
                      <i v-if="scope.row.approval_result==1" class="el-icon-success minuscolor" title="已审核并推送nc"></i>
                    </div>
                  </template>

                </CommonTable>
              </el-tab-pane>

            </el-tabs>

          </div>
        </el-col>
        <el-col
          v-if="operation_type === 'view'"
          :xs="24"
          :sm="24"
          :md="24"
          :lg="5"
          :xl="5"
          class="border-left"
        >
          <DetailMultiTabsContainer
            v-if="id"
            :id="id"
            :is-low-code-type="true"
            :is-custom="true"
            :log-data="logData"
            :is-show-sp-btn="false"
            :need-show-tab-name="needShowTabName"
            parent-component-name="ViewFreightApproval"
          >
            <template slot="tab_body"></template>
          </DetailMultiTabsContainer>
      </el-col> </el-row
    ></el-card>

    <ChooseOrderDialog ref="chooseOrderDialog" :id="id" :type="2" :status="psFormData.status"/>
    <TopActionDialog ref="topActionDialog" @getDepartmentList="getDepartmentList" @returnPage="returnPage" />
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import Sticky from '@/components/Sticky'
import FormApis from '@/api/commonPage/commonForm.js'
import commonApi from '@/api/commonPage/commonList'
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import lowCodeApis from '@/api/commonPage/commonForm'
import CmtProductRangeDetail from './components/CmtProductRangeDetail'
import CmtChangeLog from './components/CmtChangeLog'
import ChooseOrderDialog from './components/chooseOrderDialog'
import TopActionDialog from './components/TopActionDialog'
import { GetCurrentUserDraftChangeApplyCount, IsExistNotFinalDisableChangeApply } from '@/api/product'
import Approvedepartment from '@/components/Approvedepartment'
export default {
  name: 'ProductRangeDetail',
  components: {
    CmtProductRangeDetail,
    ChooseOrderDialog,
    CommonPage,
    Sticky,
    CmtChangeLog,
    DetailMultiTabsContainer,
    CommonTable,
    Approvedepartment,
    TopActionDialog
  },
  data() {
    return {
      brandList: [],
      submitLoading: false,
      submitReviewLoading: false,
      psFormData: {},
      activeName: 'detail',
      cnDialogVisible: false,
      detailLoading: false,
      relationSku: false,
      backPath: '/product/productSeriesList',
      btnOperationType: '', // 操作按钮
      operation_type: 'view',
      docModel: 'ProductSeries',
      queryName: 'GetProductSeries',
      module: 'erp',
      onSubmitCheckLoading: false,
      btnLoading: false,
      submitType: '',
      logData: {},
      needShowTabName: ['operationLog'],
      detailsList: Object.freeze([]),
      detailsFieldConf: {},
      detailsListLoading: false,
      total: 0,
      activeTabName: 'sku',
      businessType: 2,
      FlowForm: {}, // 审批相关参数
      saveFormData: {} // 保存参数
    }
  },
  created() {
    const { type, id } = this.$route.query
    this.id = id
    this.type = type
    if (String(type) !== '1') {
      this.getDetail()
    }
  },
  mounted() {
    if (+this.type === 2) {
      this.getCurrentUserDraftChangeApplyCount()
    }
  },
  methods: {
    async editForm() {
      // 有禁用变更单不可编辑
      const params = { businessId: this.id, businessType: this.businessType }
      await IsExistNotFinalDisableChangeApply(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.canEdit = !res.data.res_content
          if (!this.canEdit) {
            this.$message.error('此主数据存在禁用申请，不能执行变更申请')
            return
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      if (!this.canEdit) {
        return
      }
      this.getCurrentUserDraftChangeApplyCount('edit')
    },
    // 获取对应sku
    getDetailList(id) {
      const data = {
        module: this.module,
        params: { DocModel: 'SKU', queryname: 'GetSKUDetail', Query: { series_id: id }}
      }
      commonApi.GetDocumentPageList(data).then(res => {
        this.detailsListLoading = false
        if (res.data.res_status_code === '0') {
          this.detailsFieldConf = res.data.res_content.field_conf
          this.detailsList = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取对应草稿变更单
    getCurrentUserDraftChangeApplyCount(type) {
      const params = {
        businessId: this.id,
        businessType: 2
      }
      GetCurrentUserDraftChangeApplyCount(params).then(res => {
        this.draftChangeApplyCount = res.data.res_content
        if (this.draftChangeApplyCount > 0) {
          this.$refs.chooseOrderDialog.initDialog()
        } else {
          if (type === 'edit') {
            this.operation_type = 'edit'
            this.activeName = 'detail'
          }
        }
      })
    },

    changeType() {
      const returnVal = []
      const status_name = this.psFormData.status_name || '草稿'
      const status_style = this.psFormData.status_style || 'start'
      returnVal.push(status_name)
      returnVal.push(status_style)
      return returnVal
    },

    /**
     * @description:  提交审批
     * @param {*}
     * @return {*}
     */

    onSubmitCheck() {
      let params = {}
      params = Object.assign(
        {},
        {
          docModel: this.docModel,
          id: this.psFormData.ChangeApplyId
        }
      )
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.onSubmitCheckLoading = true
      lowCodeApis
        .CreateJJFlow({
          ...paramsData
        })
        .then(res => {
          this.onSubmitCheckLoading = false
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.getDetail()
          } else if (+res.data.res_status_code === 99099) {
            // 找不到上级审批人，调用选择部门组件
            this.getDepartmentList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
    },

    DepIdFunc(data) {
      this.$set(this.FlowForm, 'department_id', data)
      this.submitType === 'action' ? this.$refs.topActionDialog.handleSubmit(this.FlowForm) : (this.submitType === 1 ? this.saveCmtPdSeries(this.saveFormData) : this.onSubmitCheck())
    },

    // 校验通过后判断是否是保存并提交审批，保存并提交审批前先获取部门id，避免调保存并提交审批报错（用户存在多部门）
    isSaveAndapproval(formData) {
      this.$set(this, 'saveFormData', formData)
      this.submitType === 1 ? this.getDepartmentList() : this.saveCmtPdSeries(formData)
    },

    // 获取部门id
    getDepartmentList() {
      this.$refs.approvedepartment.getDepartmentList()
    },

    // 保存产品系列
    saveCmtPdSeries(formData) {
      let api = 'SaveDocument'
      if (this.submitType === 1) {
        api = 'SaveDocumentAndSubmitApproval'
        this.submitReviewLoading = true
      } else {
        this.submitLoading = true
      }
      const {
        id,
        series_no,
        series_name,
        brand_code,
        brand_name,
        data_source,
        source_no,
        remark
      } = formData
      const formDataFinal = {
        series_no,
        series_name,
        brand_code,
        brand_name,
        data_source,
        source_no,
        remark
      }
      if (id) {
        formDataFinal.id = id
      }
      formData = {
        DocModel: this.docModel,
        FormData: JSON.stringify({ ...formDataFinal })
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
      const params = {
        module: 'erp',
        params: { ...formData }
      }

      lowCodeApis[api]({ ...params }).then(res => {
        if (this.submitType === 1) {
          this.submitReviewLoading = false
        } else {
          this.submitLoading = false
        }
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })

          this.$router.push({
            name: 'productSeriesList',
            query: {
              t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
            }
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
      this.getDetailList(this.id)
      const queryData = {
        docModel: this.docModel,
        Id: this.id,
        queryName: this.queryName
      }
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      this.detailLoading = true
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.psFormData = res.data.res_content.info
          this.$refs.CmtProductRangeDetail.initFormData(
            this.psFormData,
            this.type
          )
          this.detailLoading = false
          this.logData = {
            listQuery: {
              key: this.id,
              table: 'product_series_tbl',
              serviceCode: this.module
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    submitForm(submitType) {
      this.submitType = submitType
      this.$refs.CmtProductRangeDetail.submitForm()
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    returnPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'productSeriesList',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },

    // 打开操作dialog
    openCnDialog(btnOperationType) {
      this.submitType = 'action'
      const params = {
        id: this.id,
        docModel: this.docModel,
        btnOperationType,
        operateTitle: '产品系列'
      }
      this.$refs.topActionDialog.openDialog(params)
    }
  }
}
</script>
<style lang="scss" scoped>
.btn-card {
  ::v-deep .el-card__body {
    padding: 10px;
  }
  .btn-area {
    ::v-deep .el-button {
      width: 100px;
      height: 30px;
    }

    .active {
      background: grey;
      color: black;
    }

    :nth-child(2) {
      margin-left: -10px;
    }
  }
}
.common-detail {
  overflow-y: auto;
}
.warn-icon {
  color: #e6a23c;
  font-size: 18px;
}
.special-button {
  width: 80px;
}
.grey {
  background: #f5f7fa;
}
</style>
