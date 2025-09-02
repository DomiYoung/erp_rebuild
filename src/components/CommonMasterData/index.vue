<template>
  <!-- 公用详情组件 -->
  <div
    v-loading="detailLoading"
    class="padding-10-container app-container hlDetail-card-class common-detail basic-detail"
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
                >{{ changeType()[0] }}</tag>
                <span
                  v-if="operation_type != 'view' "
                  class="statusColor"
                >编辑中</span>
                <el-button
                  v-if="
                    operation_type === 'view' &&
                      isCanEdit&&(+FormData.status === 20 || +FormData.status === 40) "
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  type="primary"
                  @click="editForm"
                >编辑</el-button>
                <el-button
                  v-if="
                    operation_type === 'view' &&isCanApply&&
                      +FormData.status === 20
                  "
                  :loading="checkLoading"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  type="primary"
                  @click="submitForm(2)"
                >提交审批</el-button>
                <el-button
                  v-if="operation_type != 'view'&& intBusinessType !== 4"
                  :loading="
                    submitLoading"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm()"
                >保存</el-button>
                <el-button
                  v-if="operation_type != 'view' && isShowSubmitReviewBtn"
                  :loading="submitLoading"
                  class="filter-item save-btn has-icon-btn primary-btn"
                  type="primary"
                  size="mini"
                  @click="submitForm(1)"
                >保存并提交审批</el-button>
                <el-button
                  class="filter-item ml_10 hasIcon-btn color333"
                  size="mini"
                  type="default"
                  @click="returnPage"
                >返回</el-button>
              </el-col>
              <el-col
                v-if="isShowDropdown"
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
                      v-if="isShowDeleteBtn"
                      @click.native="openCnDialog('cancel')"
                    >
                      <span>删除</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="isShowDisableBtn"
                      :disabled="relationSku"
                      @click.native="openCnDialog('disable')"
                    >
                      <span>禁用</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="isShowCopyBtn"
                      @click.native="editForm('copy')"
                    >
                      <span>复制</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="isShowRecoverBtn"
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
        <el-col
          :xs="24"
          :sm="24"
          :md="24"
          :lg="19"
          :xl="19"
          class="padding-10-detail"
        >
          <!-- 变更记录(注意：)主数据详情：需要搜索才可以获取到表格数据，刚进入点击变更记录是没有数据显示的 ---需求如此！！！！ -->
          <CmtChangeLog
            v-show="activeName === 'changeContent'"
            :id="FormData.id"
            :business_type="strBusinessType"
          />
          <!-- 自定义组件 -->
          <component
            :is="isComponent"
            v-show="activeName === 'detail'"
            :ref="isComponent"
            :operation_type="operation_type"
            :type="type"
            @saveCmtDetail="isSaveAndapproval"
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
        </el-col> </el-row>
    </el-card>

    <ChooseOrderDialog
      :id="id"
      ref="chooseOrderDialog"
      :type="intBusinessType"
      :status="FormData.status"
    />
    <TopActionDialog ref="topActionDialog" @getDepartmentList="getDepartmentList" @returnPage="returnPage" />
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import '@/styles/baseData/index.scss'
import Sticky from '@/components/Sticky'
import '@/styles/baseData/index.scss'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import FormApis from '@/api/commonPage/commonForm.js'
// 客商一览
import Customer from '@/views/customersManagement/components/Customer'
import CmtChangeLog from '@/views/product/goodsFile/components/CmtChangeLog'
import CmtMaterialDetail from '@/views/product/goodsFile/components/CmtMaterialDetail'
import ChooseOrderDialog from '@/views/product/goodsFile/components/chooseOrderDialog'
import { GetCurrentUserDraftChangeApplyCount, IsExistNotFinalDisableChangeApply } from '@/api/product'
import Approvedepartment from '@/components/Approvedepartment'
import TopActionDialog from '@/views/product/goodsFile/components/TopActionDialog'
import CmtCostCenterDetail from '@/views/basicData/components/CmtCostCenterDetail'
import CmtDepartmentDetail from '@/views/basicData/components/CmtDepartmentDetail'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
// 客商银行账户
import KsBankAccountOverview from '@/views/finance/MerchantBankAccount/components/KsBankAccountOverview'
import WarehouseMasterDataComponent from '@/views/system/WarehouseMasterData/components/WarehouseMasterDataComponent' // 仓库管理主数据
import ShopManagementMasterDataComponent from '@/views/system/ShopManagementMasterData/components/ShopManagementMasterDataComponent' // 店铺管理主数据
import SkuFactoryRelationshipMasterDataComponent from '@/views/system/SkuFactoryRelationshipMasterData/components/SkuFactoryRelationshipMasterDataComponent' // SKU工厂关系主数据

// 客户列表
import FxSellerModule from '@/views/priceSystem/FxSellerModule/components/FxSellerModuleDetail'
export default {
  name: 'CommonMasterDetail',
  components: {
    Sticky,
    CmtChangeLog,
    DetailMultiTabsContainer,
    CmtMaterialDetail,
    ChooseOrderDialog,
    Approvedepartment,
    TopActionDialog,
    Customer,
    CmtDepartmentDetail,
    CmtCostCenterDetail,
    KsBankAccountOverview,
    WarehouseMasterDataComponent,
    ShopManagementMasterDataComponent,
    SkuFactoryRelationshipMasterDataComponent,
    FxSellerModule
  },
  props: {
    // 组件名称
    isComponent: {
      type: String,
      default: ''
    },
    //
    docModel: {
      type: String,
      default: ''
    },
    queryName: {
      type: String,
      default: ''
    },
    logTable: {
      type: String,
      default: ''
    },
    backPathMap: {
      type: String,
      default: ''
    },
    objName: {
      type: String,
      default: ''
    },
    modularKey: {
      type: String,
      default: ''
    },
    // 恢复
    isCanRestore: {
      type: Boolean,
      default: true
    },
    // 禁用
    isCanDisable: {
      type: Boolean,
      default: true
    },
    // 是否可以复制，默认是否
    isCanCopy: {
      type: Boolean,
      default: false
    },

    // 业务类型type
    businessType: {
      type: [String, Number],
      default: ''
    },

    // 是否展示保存并提交审批按钮
    isShowSubmitReviewBtn: {
      type: Boolean,
      default: true
    }

  },
  data() {
    return {
      brandList: [],
      detailLoading: false,
      submitLoading: false,
      checkLoading: false,
      // 详情数据存储
      FormData: { status_name: '', status: '' },
      logData: {},
      needShowTabName: ['operationLog'],
      activeName: 'detail',
      cnDialogVisible: false,
      type: '',
      relationSku: false,
      detailId: '',
      id: '',
      applyId: '', // 变更单id
      btnOperationType: '', // 操作按钮
      operation_type: 'view',
      submitType: '',
      module: 'erp',
      btnLoading: false,
      intBusinessType: null,
      strBusinessType: '',
      FlowForm: {}, // 审批相关参数
      saveFormData: {} // 保存参数
    }
  },
  computed: {
    // 子系统禁用编辑按钮的处理逻辑
    isCanEdit() {
      // 客商一览
      if (this.isComponent === 'Customer') {
        return Boolean(this.FormData.is_can_edit) && this.checkPermissionByMeta('edit', this.$route.meta.page_functions) === '9'
      }
      return true
    },
    // 子系统禁用提交审批按钮
    isCanApply() {
      if (this.isComponent === 'Customer' && this.FormData.status === 20 && this.FormData.source_code === 1) {
        return false
      }
      return true
    },

    isShowDropdown() {
      return this.operation_type === 'view' && (this.isShowDeleteBtn || this.isShowDisableBtn || this.isShowCopyBtn || this.isShowRecoverBtn)
    },

    isShowDeleteBtn() {
      return this.operation_type === 'view' && +this.FormData.status === 20
    },

    isShowDisableBtn() {
      return +this.FormData.status === 40 && this.isCanDisable
    },

    isShowCopyBtn() {
      return +this.FormData.status !== 10 && this.isCanCopy
    },

    isShowRecoverBtn() {
      return +this.FormData.status === 10 && this.isCanRestore
    }
  },
  created() {
    // businessType : 组件标识
    const { type, id, businessType } = this.$route.query
    this.id = id
    this.type = type
    this.intBusinessType = (businessType && Number(businessType)) || this.businessType
    this.strBusinessType = (businessType && businessType.toString()) || this.businessType.toString()
    this.logData = {
      listQuery: {
        key: this.id,
        table: this.logTable,
        serviceCode: this.module
      }
    }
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
    checkPermissionByMeta,
    // 获取对应草稿变更单
    getCurrentUserDraftChangeApplyCount(type) {
      const params = {
        businessId: this.id,
        businessType: this.intBusinessType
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

    // editForm() {
    //   // 有禁用变更单不可编辑
    //   const params = { businessId: this.id, businessType: this.strBusinessType }
    //   // 品牌是否关联sku
    //   // 申请单禁用后，禁用流程未完成，禁止编辑
    //   IsExistNotFinalDisableChangeApply(params).then(res => {
    //     if (res.data.res_status_code === '0') {
    //       this.canEdit = !res.data.res_content
    //       if (!this.canEdit) {
    //         this.$message.error('此主数据存在禁用申请，不能执行变更申请')
    //         return
    //       } else {
    //         this.getCurrentUserDraftChangeApplyCount('edit')
    //       }
    //     } else {
    //       this.$message({
    //         type: 'error',
    //         message: res.data.res_message
    //       })
    //     }
    //   })
    // },

    async editForm(editType) {
      // 有禁用变更单不可编辑
      const params = { businessId: this.id, businessType: this.strBusinessType }
      await IsExistNotFinalDisableChangeApply(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.canEdit = !res.data.res_content
          if (!this.canEdit && editType !== 'copy') {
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
      if (!this.canEdit && editType !== 'copy') {
        return
      }
      this.editType = editType
      if (editType === 'copy') {
        this.operation_type = 'edit'
        this.activeName = 'detail'
        // this.$refs.CmtSkuDetail.copyDoc()
        this.$refs[this.isComponent].copyDoc()
      } else {
        this.getCurrentUserDraftChangeApplyCount('edit')
      }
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
          // 详情数据
          const { info, field_permissions } = res.data.res_content
          this.FormData = info
          this.$refs[this.isComponent].initFormData(this.FormData, field_permissions)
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
          this.getDetail(this.id, 0) // 刷新当前也
          this.isRefreshJJflow = true // 是否刷新审批流程
        } else if (+res.data.res_status_code === 99099) {
          // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //  多部门审批
    DepIdFunc(data) {
      this.$set(this.FlowForm, 'department_id', data)
      this.submitType === 'action' ? this.$refs.topActionDialog.handleSubmit(this.FlowForm)
        : this.submitType === 1
          ? this.saveCmtDetail(this.saveFormData)
          : this.submitCheck()
    },

    submitForm(submitType) {
      // null：保存 1：保存并提交审批   2：提交审批
      this.submitType = submitType
      if (this.submitType === 2) {
        this.submitCheck()
        return
      } else {
        // 校验
        this.$refs[this.isComponent].submitForm(this.submitType)
      }
    },

    // 校验通过后判断是否是保存并提交审批，保存并提交审批前先获取部门id，避免调保存并提交审批报错（用户存在多部门）
    isSaveAndapproval(formData) {
      this.$set(this, 'saveFormData', formData)
      this.submitType === 1 ? this.getDepartmentList() : this.saveCmtDetail(formData)
    },

    // 获取部门id
    getDepartmentList() {
      this.$refs.approvedepartment.getDepartmentList()
    },

    /**
    * @description: 关闭当前页
    * @param {*}
    * @return {*}
    */
    returnPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.backPathMap,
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
        operateTitle: this.objName
      }
      this.$refs.topActionDialog.openDialog(params)
    },
    saveCmtDetail(formData) {
      let api = 'SaveDocument'
      if (this.submitLoading) return
      this.submitLoading = true
      if (this.submitType === 1 && this.businessType !== 18) {
        api = 'SaveDocumentAndSubmitApproval'
      }

      const formDataFinal = { ...formData }
      delete formDataFinal['ChangeApplyId']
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
      }).finally(() => {
        this.submitLoading = false
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.padding-10-detail{
    padding-right: 10px;
}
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
