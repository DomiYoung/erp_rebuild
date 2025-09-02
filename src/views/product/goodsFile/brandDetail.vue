<template>
  <!-- 品牌详情 -->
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
                  v-if="operation_type === 'view' "
                  :scene="changeType()[1]"
                >{{ changeType()[0] }}</tag
                >
                <span
                  v-if="operation_type != 'view' "
                  class="statusColor"
                >编辑中</span
                >
                <el-button
                  v-if="
                    operation_type === 'view' &&
                      (+FormData.status === 20 || +FormData.status === 40)
                  "
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  type="primary"
                  @click="editForm"
                >编辑</el-button
                >
                <el-button
                  v-if="
                    operation_type === 'view' &&
                      +FormData.status === 20
                  "
                  :loading="checkLoading"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  type="primary"
                  @click="submitForm(2)"
                >提交审批</el-button
                >
                <el-button
                  v-if="operation_type != 'view'"
                  :loading="
                  submitLoading"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm()"
                >保存</el-button
                >
                <el-button
                  v-if="operation_type != 'view'"
                  :loading="submitReviewLoading"
                  class="
                  filter-item
                  save-btn
                  has-icon-btn
                  primary-btn"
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
                    +FormData.status !== 30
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
                          +FormData.status === 20
                      "
                      @click.native="openCnDialog('cancel')"
                    >
                      <span>删除</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="+FormData.status === 40"
                      :disabled="relationSku"
                      @click.native="openCnDialog('disable')"
                    >
                      <span>禁用</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="+FormData.status === 10"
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
        (+FormData.status === 40 ||
          +FormData.status=== 10) &&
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
            :id="FormData.id"
            business_type="3"
          />
          <CmtBrandDetail
            v-show="activeName === 'detail'"
            ref="CmtBrandDetail"
            :operation_type="operation_type"
            :type="type"
            @saveCmtBrand="isSaveAndapproval"
          />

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
            :log-detail-type="'bcst_yearly_draft_plan_detail_tbl'"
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
      >
    </el-card>

    <ChooseOrderDialog ref="chooseOrderDialog" :id="id" :type="3" :status="FormData.status"/>
    <TopActionDialog ref="topActionDialog" @getDepartmentList="getDepartmentList" @returnPage="returnPage" />
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import Sticky from '@/components/Sticky'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import FormApis from '@/api/commonPage/commonForm.js'
import lowCodeApisPage from '@/api/commonPage/common.js'
import { Enable, Disable } from '@/api/goodsFile/detail.js'
import CmtBrandDetail from './components/CmtBrandDetail'
import CmtChangeLog from './components/CmtChangeLog'
import ChooseOrderDialog from './components/chooseOrderDialog'
import TopActionDialog from './components/TopActionDialog'
import { GetCurrentUserDraftChangeApplyCount, IsRelatedSku, IsExistNotFinalDisableChangeApply } from '@/api/product'
import Approvedepartment from '@/components/Approvedepartment'

export default {
  name: 'ProductBrandDetail',
  components: {
    Sticky,
    CmtBrandDetail,
    CmtChangeLog,
    DetailMultiTabsContainer,
    ChooseOrderDialog,
    TopActionDialog,
    Approvedepartment
  },
  data() {
    return {
      brandList: [],
      detailLoading: false,
      submitLoading: false,
      submitReviewLoading: false,
      checkLoading: false,
      FormData: { status_name: '', status: '' },
      logData: {},
      needShowTabName: ['operationLog'],
      activeName: 'detail',
      cnDialogVisible: false,
      type: '',
      relationSku: false,
      docModel: 'Brand',
      queryName: 'GetBrand',
      detailId: '',
      id: '',
      applyId: '', // 变更单id
      operation_type: 'view',
      submitType: '',
      module: 'erp',
      btnLoading: false,
      businessType: 3,
      FlowForm: {}, // 审批相关参数
      saveFormData: {} // 保存参数
    }
  },
  created() {
    this.logData = {
      listQuery: {
        key: this.id,
        table: 'brand_tbl',
        serviceCode: this.module
      }
    }
    const { type, id } = this.$route.query
    this.id = id
    this.type = type
    if (String(type) === '1') {
      this.operation_type = 'edit'
    }
    if (this.id) {
      this.getDetail()
    }
  },
  mounted() {
    if (+this.type === 2) {
      this.getCurrentUserDraftChangeApplyCount()
    }
  },
  methods: {
    // 获取对应草稿变更单
    getCurrentUserDraftChangeApplyCount(type) {
      const params = {
        businessId: this.id,
        businessType: 3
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
    getRelationSku() {
      IsRelatedSku({
        brandCode: this.FormData.brand_code
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.relationSku = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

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
    changeType() {
      const returnVal = []
      const status_name = this.FormData.status_name || '草稿'
      const status_style = this.FormData.status_style || 'start'
      returnVal.push(status_name)
      returnVal.push(status_style)
      return returnVal
    },

    getDetail() {
      const queryData = {
        docModel: this.docModel,
        id: this.id,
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
          this.FormData = res.data.res_content.info
          this.$refs.CmtBrandDetail.initFormData(this.FormData, this.type)
          this.logData = {
            listQuery: {
              key: this.id,
              table: 'brand_tbl',
              serviceCode: this.module
            }
          }
          this.getRelationSku()
          this.detailLoading = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 提交审批
    submitCheck() {
      this.checkLoading = true
      const params = {
        docModel: this.docModel,
        Id: this.FormData.ChangeApplyId
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      FormApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.checkLoading = false
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getDetail(this.id, 0)
          this.isRefreshJJflow = true // 是否刷新审批流程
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
      this.submitType === 'action' ? this.$refs.topActionDialog.handleSubmit(this.FlowForm)
        : this.submitType === 1 ? this.saveCmtBrand(this.saveFormData) : this.submitCheck()
    },

    submitForm(submitType) {
      this.submitType = submitType
      if (this.submitType === 2) {
        this.submitCheck()
        return
      } else {
        this.$refs.CmtBrandDetail.submitForm()
      }
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'productRangeDetail',
        query: {
          t: +new Date()
        }
      })
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    returnPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'brandList',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },

    openCnDialog(btnOperationType) {
      this.submitType = 'action'
      const params = {
        id: this.id,
        docModel: this.docModel,
        btnOperationType,
        operateTitle: '品牌'
      }
      this.$refs.topActionDialog.openDialog(params)
    },

    // 校验通过后判断是否是保存并提交审批，保存并提交审批前先获取部门id，避免调保存并提交审批报错（用户存在多部门）
    isSaveAndapproval(formData) {
      this.$set(this, 'saveFormData', formData)
      this.submitType === 1 ? this.getDepartmentList() : this.saveCmtBrand(formData)
    },

    // 获取部门id
    getDepartmentList() {
      this.$refs.approvedepartment.getDepartmentList()
    },

    saveCmtBrand(formData) {
      let api = 'SaveDocument'
      if (this.submitType === 1) {
        api = 'SaveDocumentAndSubmitApproval'
        this.submitReviewLoading = true
      } else {
        this.submitLoading = true
      }
      const {
        id,
        brand_name,
        wdt_brand_no,
        is_internal,
        is_private,
        goods_brand_no,
        is_exclusive_agency,
        country,
        finance_brand_no,
        nc_brand_no,
        currency_code,
        is_instalments,
        brand_type,
        payment_days,
        first_pay_rate,
        last_pay_rate,
        status,
        brand_short_name

      } = formData
      const formDataFinal = {
        id,
        brand_name,
        wdt_brand_no,
        is_internal,
        is_private,
        goods_brand_no,
        is_exclusive_agency,
        country,
        finance_brand_no,
        nc_brand_no,
        currency_code,
        is_instalments,
        brand_type,
        payment_days,
        first_pay_rate,
        last_pay_rate,
        status,
        brand_short_name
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
      FormApis[api]({ ...params }).then(res => {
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
          this.returnPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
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
::v-deep .el-dropdown-menu--mini {
  width: 60px;
  text-align: center;
}
.warn-icon {
  color: #e6a23c;
  font-size: 18px;
}
.common-detail {
  overflow-y: auto;
}
.special-button {
  width: 80px;
}
.grey {
  background: #f5f7fa;
}
</style>
