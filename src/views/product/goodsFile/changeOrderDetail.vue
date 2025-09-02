<template>
  <!-- =产品系列详情  -->
  <div
    v-loading="detailLoading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail basic-detail"
  >
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col
            :xs="24"
            :sm="24"
            :md="24"
            :lg="19"
            :xl="19"
          >
            <el-row type="flex" align="middle">
              <el-col
                :span="+orderFormData.status === 20 ? 16 : 16"
                class="left-area"
              >
                <el-button-group
                  v-if="
                    +orderFormData.status !== 20 && operation_type === 'view'
                  "
                >
                  <el-button
                    :class="activeName === 'content' ? 'grey' : ''"
                    class="coloraaa special-button"
                    @click="activeName = 'changeContent'"
                  >
                    变更内容
                  </el-button>
                  <el-button
                    :class="activeName === 'detail' ? 'grey' : ''"
                    class="coloraaa special-button"
                    @click="activeName = 'detail'"
                  >
                    详情
                  </el-button>
                </el-button-group>
                <tag
                  v-show="
                    operation_type === 'view' && type === '2' && orderFormData
                  "
                  :scene="changeType()[1]"
                >{{ changeType()[0] }}</tag>
                <span
                  v-if="operation_type != 'view' || type !== '2'"
                  class="statusColor"
                >编辑中</span>
                <el-button
                  v-if="
                    operation_type === 'view' &&
                      +orderFormData.status === 20 &&
                      $store.getters.userinfo.id ===
                      orderFormData.current_user_id
                  "
                  :disabled="+orderFormData.change_type !== 1"
                  type="primary"
                  @click="toEdit"
                >编辑</el-button>
                <el-button
                  v-if="
                    String(orderFormData.status) === '20' &&
                      operation_type === 'view' &&
                      $store.getters.userinfo.id ===
                      orderFormData.current_user_id
                  "
                  :disabled="draftChangeApplyCount > 1"
                  type="primary"
                  @click="submitCheck"
                >提交审批</el-button>
                <el-button
                  v-if="
                    approvePermissionData.is_revoke &&
                      orderFormData.status == '30'
                  "
                  class="hasIcon-btn color333"
                  size="mini"
                  type="default"
                  @click="revokeCheck"
                >撤销审批</el-button>

                <el-button
                  v-if="operation_type != 'view' || type !== '2'"
                  :loading="submitLoading"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm()"
                >保存</el-button>
                <el-button
                  v-if="operation_type != 'view' || type !== '2'"
                  :loading="submitReviewLoading"
                  class="filter-item saveBtn hasIcon-btn primary-btn"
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
                v-if="
                  operation_type === 'view' &&
                    type === '2' &&
                    +orderFormData.status === 20 &&
                    $store.getters.userinfo.id ===
                    orderFormData.current_user_id
                "
                :span="8"
                class="el-dropdown-container left-area"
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
                          +orderFormData.status === 20
                      "
                      @click.native="openCnDialog('cancel')"
                    >
                      <span>作废</span>
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
              <el-col :span="8">
                <div class="flex_end_center pd0_5">
                  <span
                    v-if="
                      approvePermissionData.is_reciew &&
                        operation_type === 'view' &&
                        orderFormData.status === 30
                    "
                    class="fz-13"
                  >待您审批：</span>
                  <ApproveBtnGroup
                    v-if="
                      approvePermissionData.is_reciew &&
                        operation_type === 'view' &&
                        orderFormData.status === 30
                    "
                    :id="order_id"
                    ref="ApproveBtnGroup"
                    :is-show-btn="approvePermissionData.is_reciew"
                    :modular_key="modular_key"
                    :back-btn-disable="true"
                    @spBtnOprFunc="spBtnOprFunc"
                  />
                  <DetailPreNextBtn
                    v-if="!fromType"
                    :btn-prev="btnPrev"
                    :btn-next="btnNext"
                    :cannot-tab-change="detailLoading || jjflowModalIsShow"
                    @handleArrowDown="handleArrowDown"
                    @handleArrowUp="handleArrowUp"
                  />
                </div>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </div>
      <div class="body">
        <el-card class="cc">
          <el-row class="flex_between_stretch fw">
            <el-col
              :xs="24"
              :sm="24"
              :md="24"
              :lg="19"
              :xl="19"
              class="form-area"
            >
              <CmtCommonList
                v-show="activeName === 'changeContent'"
                ref="CmtCommonList"
                :apply-id="order_id"
              />
              <CmtProductRangeDetail
                v-show="business_type === '产品系列' && activeName === 'detail'"
                ref="CmtProductRangeDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtPdSeries="isSaveAndapproval"
              />
              <CmtSpuDetail
                v-show="business_type === 'SPU' && activeName === 'detail'"
                ref="CmtSpuDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finishAll="finishPg"
                @saveCmtSpu="isSaveAndapproval"
              />
              <CmtBrandDetail
                v-show="business_type === '商品品牌' && activeName === 'detail'"
                ref="CmtBrandDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtBrand="isSaveAndapproval"
              />
              <CmtSkuDetail
                v-show="business_type_new === 0 &&activeName === 'detail'"
                ref="CmtSkuDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @getForm="getForm"
                @finish="finishPg"
                @saveCmtSku="isSaveAndapproval"
              />
              <CmtMaterialDetail
                v-show="business_type_new === 4 && activeName === 'detail'"
                ref="CmtMaterialDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />
              <!-- 客商 -->
              <Customer
                v-show="business_type_new === 5 && activeName === 'detail'"
                ref="Customer"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />
              <!-- 部门列表 -->
              <CmtDepartmentDetail
                v-show="business_type_new === 6 && activeName === 'detail'"
                ref="CmtDepartmentDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />
              <!-- 成本中心 -->
              <CmtCostCenterDetail
                v-show="business_type_new === 7 && activeName === 'detail'"
                ref="CmtCostCenterDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />
              <!-- 客商银行账户 -->
              <KsBankAccountOverview
                v-show="business_type_new === 8 && activeName === 'detail'"
                ref="KsBankAccountOverview"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />

              <!-- 仓库主数据 -->
              <WarehouseMasterDataComponent
                v-show="business_type_new === 9 && activeName === 'detail'"
                ref="WarehouseMasterDataComponent"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />

              <!-- 店铺主数据 -->
              <ShopManagementMasterDataComponent
                v-show="business_type_new === 11 && activeName === 'detail'"
                ref="ShopManagementMasterDataComponent"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />
              <!-- sku权限处理 -->
              <CmtAuthoritySkuDetail
                v-show=" business_type_new === 13 && activeName === 'detail'"
                ref="CmtAuthoritySkuDetail"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @getForm="getForm"
                @finish="finishPg"
                @saveCmtSku="isSaveAndapproval"
              />

              <!-- SKU工厂关系主数据 -->
              <SkuFactoryRelationshipMasterDataComponent
                v-show="business_type_new === 17 && activeName === 'detail'"
                ref="SkuFactoryRelationshipMasterDataComponent"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
                @saveCmtDetail="isSaveAndapproval"
              />

              <!-- 分析客户账户 -->
              <FxSellerModule
                v-show="business_type_new === 18 && activeName === 'detail'"
                ref="FxSellerModule"
                :operation_type="operation_type"
                :type="type"
                :apply-id="order_id"
                @finish="finishPg"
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
                v-if="order_id && orderFormData.status"
                :id="order_id"
                :modular_key="modular_key"
                :doc-model="docModel"
                :active_status="orderFormData.status"
                :is-custom="true"
                :is-low-code-type="true"
                :log-data="logData"
                :is-show-tabs="true"
                :is-show-sp-btn="
                  +orderFormData.status === 30 &&
                    approvePermissionData.is_reciew
                "
                :active-name="MultiTabsActiveName"
                :need-show-tab-name="
                  +orderFormData.status === 20
                    ? needShowTabNameCg
                    : needShowTabName
                "
                parent-component-name="changeOrderList"
                @spBtnOprFunc="spBtnOprFunc"
              >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <el-dialog
      :visible.sync="cnDialogVisible"
      title="提示"
      width="30%"
      append-to-body
    >
      <span>
        <i class="el-icon-warning warn-icon"></i>
        <span
          v-if="btnOperationType === 'cancel'"
        >确定是否作废此变更草稿！作废后将不再发起变更审批！</span>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cnDialogVisible = false">取 消</el-button>
        <el-button
          :loading="btnLoading"
          type="primary"
          @click="changeDoc"
        >确 定</el-button>
      </span>
    </el-dialog>
    <!-- 多个变更单草稿提示 -->
    <el-dialog
      :visible.sync="tipsDialogVisible"
      title="提示"
      width="30%"
      close="sc-dialog"
      append-to-body
    >
      <div class="normal-margin">
        <span>
          <i class="el-icon-warning warn-icon"></i>
          <span>
            现存在{{ draftChangeApplyCount }}个变更草稿！ 请先作废其中{{
              draftChangeApplyCount - 1
            }}个草稿，再进行编辑！</span>
        </span>
      </div>
    </el-dialog>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
// import Sticky from '@/components/Sticky'
import lowCodeApis from '@/api/commonPage/commonForm'
import CmtProductRangeDetail from './components/CmtProductRangeDetail'
import CmtSpuDetail from './components/CmtSpuDetail'
import CmtBrandDetail from './components/CmtBrandDetail'
import CmtSkuDetail from './components/CmtSkuDetail'
import CmtAuthoritySkuDetail from './components/CmtAuthoritySkuDetail'
import CmtMaterialDetail from './components/CmtMaterialDetail'
import Customer from '@/views/customersManagement/components/Customer'
import CmtDepartmentDetail from '@/views/basicData/components/CmtDepartmentDetail'
import CmtCostCenterDetail from '@/views/basicData/components/CmtCostCenterDetail'
import KsBankAccountOverview from '@/views/finance/MerchantBankAccount/components/KsBankAccountOverview'
import WarehouseMasterDataComponent from '@/views/system/WarehouseMasterData/components/WarehouseMasterDataComponent' // 仓库管理主数据
import ShopManagementMasterDataComponent from '@/views/system/ShopManagementMasterData/components/ShopManagementMasterDataComponent' // 店铺管理主数据
import SkuFactoryRelationshipMasterDataComponent from '@/views/system/SkuFactoryRelationshipMasterData/components/SkuFactoryRelationshipMasterDataComponent' // SKU工厂关系主数据
// 客户列表
import FxSellerModule from '@/views/priceSystem/FxSellerModule/components/FxSellerModuleDetail'
import CmtCommonList from './components/CmtChangeOrderLog'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import {
  GetCurrentUserDraftChangeApplyCount,
  ValidateSku
} from '@/api/product'
import commonForm from '@/api/commonPage/commonForm'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import { CheckUserPower, ViewLog, SendBack } from '@/api/common'
import { mapGetters } from 'vuex'
import { Nullify } from '@/api/goodsFile/detail.js'
import { objChangeOrderMap } from '@/utils/goodsFile/goodsFile.js'
export default {
  name: 'ChangeOrderDetail',
  components: {
    CmtProductRangeDetail,
    CmtSpuDetail,
    CmtCommonList,
    CmtBrandDetail,
    // Sticky,
    ApproveBtnGroup,
    Approvedepartment,
    DetailMultiTabsContainer,
    DetailPreNextBtn,
    CmtSkuDetail,
    CmtAuthoritySkuDetail,
    CmtMaterialDetail,
    CmtCostCenterDetail,
    CmtDepartmentDetail,
    Customer,
    KsBankAccountOverview,
    WarehouseMasterDataComponent,
    ShopManagementMasterDataComponent,
    SkuFactoryRelationshipMasterDataComponent,
    FxSellerModule
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsSubmitAgainConfirm: () => this.isSubmitAgainConfirm
    }
  },
  data() {
    return {
      brandList: [],
      logData: {},
      submitType: '',
      submitLoading: false,
      submitReviewLoading: false,
      psFormData: {},
      activeName: 'detail',
      cnDialogVisible: false,
      detailLoading: false,
      relationSku: false,
      backPath: '',
      btnOperationType: '', // 操作按钮
      operation_type: 'view',
      docModel: 'ProductSeries',
      queryName: 'GetProductSeries',
      module: 'erp',
      cmtType: '',
      status: null,
      business_id: '',
      business_type: '',
      modular_key: '',
      MultiTabsActiveName: 'approveAndComment',
      needShowTabName: [
        'approveAndComment',
        'reviewProcess',
        'checkLog',
        'operationLog'
      ],
      needShowTabNameCg: ['operationLog'],
      isShowContinueBtn: true,
      isSaveAndAduit: false,
      approvePermissionData: {},
      orderFormData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流程
      isSubmitAgainConfirm: false, // 是否需要二次确认
      flowOperationData: {
        docModel: '',
        id: ''
      }, // 审批回调数据
      btnLoading: false,
      btnPrev: false,
      btnNext: false,
      tipsDialogVisible: false, // 唯一草稿提示框
      draftChangeApplyCount: 0,
      business_type_new: null,
      ...objChangeOrderMap,
      FlowForm: {}, // 审批相关参数
      saveFormData: {}, // 保存参数
      saveFn: '', // 保存的Fn名称
      field_permissions: []
    }
  },
  computed: {
    ...mapGetters(['jjflowModalIsShow'])
  },

  async created() {
    const { type, backPath, order_id, fromType } = this.$route.query
    this.order_id = order_id
    this.backPath = backPath
    this.fromType = fromType // 草稿变更单列表跳转
    this.getChangeOrderDetail()
    this.type = type
  },
  mounted() {
    this.$refs.CmtCommonList.getList()
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
      }
    })
    this.GetPageTurningId(this.order_id, 0)
  },

  methods: {
    // 编辑
    toEdit() {
      this.getCurrentUserDraftChangeApplyCount('edit')
    },

    // 通用部分抽出
    commonSave(api, formDataFinal) {
      const formData = {
        DocModel: this.docModel,
        FormData: JSON.stringify({ ...formDataFinal })
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 &&
        this.$set(formData, 'FlowForm', this.FlowForm)
      const params = {
        module: 'erp',
        params: { ...formData }
      }
      lowCodeApis[api]({ ...params }).then((res) => {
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
    },

    // 获取原单对应草稿态变更单数量
    getCurrentUserDraftChangeApplyCount(type) {
      const params = {
        businessId: this.business_id,
        businessType: this.business_type_new
      }
      GetCurrentUserDraftChangeApplyCount(params).then((res) => {
        this.draftChangeApplyCount = res.data.res_content
        if (this.draftChangeApplyCount > 1) {
          if (type === 'edit') {
            this.tipsDialogVisible = true
          }
        } else {
          if (type === 'edit') {
            this.operation_type = 'edit'
          }
        }
      })
    },

    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.GetPageTurningId(this.order_id, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }
      this.GetPageTurningId(this.order_id, 1)
    },
    // 翻页
    GetPageTurningId(Id, offset) {
      let params = {}
      params = Object.assign(
        {},
        {
          docModel: 'ChangeApply',
          queryName: 'GetChangeApplyBillDetail',
          query: {},
          id: +Id,
          offset
        }
      )
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis
        .GetPageTurningId({
          ...paramsData
        })
        .then((response) => {
          this.loading = false
          if (response.data.res_status_code === '0') {
            // 不为0时更新detailId和路由
            const res_content = response.data.res_content
            this.btnNext = res_content.enable_forward
            this.btnPrev = res_content.enable_backforward
            if (offset !== 0) {
              this.detailId = res_content.info
              this.editRoute()
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
    },
    // 获取变更单详情
    getChangeOrderDetail() {
      this.detailLoading = true
      const queryData = {
        query: {},
        id: this.order_id,
        docModel: 'ChangeApply',
        queryName: 'GetChangeApply'
      }
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      commonForm
        .GetDocumentById({
          ...params
        })
        .then((response) => {
          if (response.data.res_status_code === '0') {
            if (response.data.res_content) {
              this.orderFormData = response.data.res_content.info
              this.business_type_new = this.orderFormData.business_type
              this.business_type = this.orderFormData.business_type_text
              this.business_id = this.orderFormData.business_id
              // 更新docModel以及modular_key
              this.docModel = this.objDocModel[this.business_type_new]
              this.modular_key = this.objModuleKey[this.business_type_new]
              this.checkUserPermission()
              this.getCurrentUserDraftChangeApplyCount()
              this.getDetail()
              if (this.fromType === 'edit') {
                this.toEdit()
              }
            }
            // 刷新审批流
            this.isRefreshJJflow = true
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
    },
    changeType() {
      const returnVal = []
      const status_name = this.orderFormData.status_name || '草稿'
      const status_style = this.orderFormData.status_style || 'wait'
      returnVal.push(status_name)
      returnVal.push(status_style)
      return returnVal
    },

    /**
     * @description: 添加查阅记录
     * @param {*}
     * @return {*}
     */
    addViewLog() {
      ViewLog({
        biz_order_id: this.order_id,
        doc_model: this.docModel
      }).then((response) => {
        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 获取审批权限
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.order_id,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'approvePermissionData', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    DepIdFunc(data) {
      this.$set(this.FlowForm, 'department_id', data)
      this.submitType === 1
        ? this.business_type_new < 4
          ? this['save' + this.objCmtName[this.business_type_new]](
            this.saveFormData
          )
          : this.saveAndSubmit(this.saveFormData)
        : this.submitCheck()
    },

    // 校验通过后判断是否是保存并提交审批，保存并提交审批前先获取部门id，避免调保存并提交审批报错（用户存在多部门）
    isSaveAndapproval(formData) {
      this.$set(this, 'saveFormData', formData)
      this.submitType === 1
        ? this.getDepartmentList()
        : this.business_type_new < 4
          ? this['save' + this.objCmtName[this.business_type_new]](
            this.saveFormData
          )
          : this.saveAndSubmit(this.saveFormData)
    },

    // 获取部门id
    getDepartmentList() {
      this.$refs.approvedepartment.getDepartmentList()
    },

    saveCmtSpuDetail(formData) {
      let api = 'SaveDocument'
      if (this.submitType === 1) {
        api = 'SaveDocumentAndSubmitApproval'
        this.submitReviewLoading = true
      } else {
        this.submitLoading = true
      }
      const {
        id,
        spu_no,
        before_spu_no,
        spu_name,
        spu_short_name,
        brand_code,
        brand_name,
        data_source,
        source_no,
        remark,
        spu_type,
        property_id,
        status
      } = formData
      const formDataFinal = {
        id,
        spu_no,
        before_spu_no,
        spu_name,
        spu_short_name,
        brand_code,
        brand_name,
        data_source,
        source_no,
        remark,
        spu_type,
        property_id,
        ChangeApplyId: this.order_id,
        status
      }
      if (id) {
        formDataFinal.id = id
      }
      this.commonSave(api, formDataFinal)
    },

    saveCmtBrandDetail(formData) {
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
        last_pay_rate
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
        ChangeApplyId: this.order_id
      }
      this.commonSave(api, formDataFinal)
    },

    // 保存产品系列
    saveCmtProductRangeDetail(formData) {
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
        remark,
        ChangeApplyId: this.order_id
      }
      if (id) {
        formDataFinal.id = id
      }
      this.commonSave(api, formDataFinal)
    },

    // 主数据通用保存
    saveAndSubmit(formDataOrigin) {
      let api = 'SaveDocument'
      if (this.submitType === 1) {
        api = 'SaveDocumentAndSubmitApproval'
        this.submitReviewLoading = true
      } else {
        this.submitLoading = true
      }
      formDataOrigin.ChangeApplyId = this.order_id
      this.commonSave(api, formDataOrigin)
    },

    saveCmtSkuDetail(formData) {
      let api = 'SaveDocument'
      let IsSubmitApproval = false
      if (this.submitType === 1) {
        api = 'SaveDocumentAndSubmitApproval'
        IsSubmitApproval = true
        this.submitReviewLoading = true
      } else {
        this.submitLoading = true
      }
      const formDataFinal = {
        ...formData,
        ChangeApplyId: this.order_id,
        IsSubmitApproval
      }

      this.commonSave(api, formDataFinal)
    },

    getForm(FormData) {
      const paramsCheck = { info: { IsSubmitApproval: true, ...FormData }}
      ValidateSku(paramsCheck).then((res) => {
        if (+res.data.res_status_code === 0) {
          const params = {
            docModel: this.docModel,
            Id: this.order_id
          }
          this.submitApproval(params)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          this.checkLoading = false
        }
      })
    },

    // 提交审批
    submitCheck() {
      this.checkLoading = true
      const params = {
        docModel: this.docModel,
        Id: this.order_id
      }
      if (this.docModel === 'SKU') {
        this.$refs.CmtSkuDetail.getFormData()
      } else if (this.docModel === 'NewSKU') {
        this.$refs.CmtAuthoritySkuDetail.getFormData()
      } else {
        this.submitApproval(params)
      }
    },

    submitApproval(params) {
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 &&
        this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      commonForm
        .CreateJJFlow({
          ...paramsData
        })
        .then((res) => {
          this.checkLoading = false
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.returnPage()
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

    /**
     * @description: 撤回
     * @param {*}
     * @return {*}
     */
    revokeCheck() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              DocModel: this.docModel,
              Id: this.order_id
            }
            // 若其他参数为空则不传递
            const paramsData = {
              module: this.module,
              params: { ...params }
            }
            lowCodeApis
              .commonReCall({
                ...paramsData
              })
              .then((res) => {
                if (res.data.res_status_code === '0') {
                  this.$message({
                    type: 'success',
                    message: '撤回成功！'
                  })
                  this.isRefreshJJflow = false
                  this.returnPage()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                done()
                instance.confirmButtonLoading = false
              })
          } else {
            done()
          }
        }
      })
        .then(() => {})
        .catch(() => {})
    },

    // 初始化组件数据
    initCmtData() {
      if (this.docModel === 'ProductSPU') {
        this.$refs.CmtSpuDetail.initInfo()
        this.$refs.CmtSpuDetail.initFormData(this.psFormData, this.type)
      }
      if (this.docModel === 'ProductSeries') {
        this.$refs.CmtProductRangeDetail.initFormData(
          this.psFormData,
          this.type
        )
      }
      if (this.docModel === 'Brand') {
        this.$refs.CmtBrandDetail.initFormData(this.psFormData, this.type)
      }
      // 每次权限配置页面需要添加该信息
      const docModelList = ['NewSKU', 'Warehouse']
      if (this.docModel === 'SKU') {
        this.$refs.CmtSkuDetail.initInfo()
        this.$refs.CmtSkuDetail.initFormData(this.psFormData)
      } else if (docModelList.includes(this.docModel)) {
        this.$refs[this.objCmtName[this.business_type_new]].initInfo()
        this.$refs[this.objCmtName[this.business_type_new]].initFormData(this.psFormData, this.field_permissions)
      } else {
        this.$refs[this.objCmtName[this.business_type_new]].initFormData(this.psFormData)
      }
      this.$forceUpdate()
    },

    getDetail() {
      const queryData = {
        docModel: this.docModel,
        Id: this.business_id,
        queryName: this.objQueryName[this.business_type_new]
      }
      this.flowOperationData.docModel = queryData.docModel
      this.flowOperationData.id = this.order_id
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      commonForm
        .GetDocumentById({
          ...params
        })
        .then((res) => {
          if (res.data.res_status_code === '0') {
            this.psFormData = res.data.res_content.info
            this.field_permissions = res.data.res_content.field_permissions
            this.initCmtData()
            this.order_id && this.addViewLog() // 记录查阅日志
            this.logData = {
              listQuery: {
                key: this.order_id,
                table: 'change_apply_order_tbl',
                serviceCode: 'erp'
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

    editRoute() {
      this.$router.push({
        path: '/product/changeOrderDetail',
        query: {
          backPath: 'changeOrderList',
          order_id: this.detailId,
          type: '2'
        }
      })
    },

    // 业务组件加载完成
    finishPg() {
      this.detailLoading = false
    },

    // 通用提交
    submitForm(submitType) {
      this.submitType = submitType
      const cmtName = this.objCmtName[this.business_type_new]
      this.$refs[cmtName].submitForm()
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    returnPage() {
      this.$store.dispatch('delView', this.$route)
      if (this.backPath === 'changeOrderList') {
        this.$router.push({
          name: this.backPath,
          query: {
            t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          }
        })
      } else {
        this.$router.push({
          path: this.backPathMap[this.business_type_new],
          query: {
            t: +new Date(),
            backUrl: '',
            id: this.business_id,
            businessType: this.business_type_new,
            type: '2'
          }
        })
      }
    },

    // 作废
    changeDoc() {
      if (this.btnOperationType === 'cancel') {
        this.delPd()
      }
    },

    // 删除变更单
    delPd() {
      const params = {
        Id: +this.order_id
      }
      this.btnLoading = true
      Nullify({
        ...params
      })
        .then((response) => {
          this.btnLoading = false
          if (response.data.res_status_code === '0') {
            this.cnDialogVisible = false
            this.returnPage()
          } else {
            this.$message.error(response.data.res_message)
          }
        })
        .catch((err) => {
          this.btnLoading = false
          this.$message.error('An error occurred while deleting the change order: ' + err.message)
        })
    },

    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = Object.assign(this.flowOperationData, {
        remark
      })
      spType === '100'
        ? this.sendBack(node_id)
        : spType === '99'
          ? this.successCheck()
          : this.rejectCheck()
    },

    // 审批回调事件
    spCallBack() {
      this.isRefreshJJflow = false
      this.isShowSpModal = true
      this.$refs['ApproveBtnGroup'].closeModal()
      this.getChangeOrderDetail()
    },

    /**
     * @description: 退回到某一节点
     * @param {*}
     * @return {*}
     */
    sendBack(node_id) {
      SendBack({
        biz_order_id: this.detailId.toString(),
        modular_key: this.modular_key,
        node_id: node_id,
        remark: this.flowOperationData.reason
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.spCallBack()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      let params = {}
      params = Object.assign(
        {},
        {
          ...this.flowOperationData
        }
      )
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      commonForm.commonApprove({ ...paramsData }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.spCallBack()
        } else if (+res.data.res_status_code === 50001) {
          this.$alert(
            res.data.res_message + '，确定后将自动驳回',
            '黑名单客户',
            {
              confirmButtonText: '确定',
              callback: (action) => {
                if (action && action === 'confirm') {
                  this.rejectCheck()
                } else if (action && action === 'cancel') {
                  this.spCallBack()
                }
              }
            }
          )
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      let params = {}
      params = Object.assign(
        {},
        {
          ...this.flowOperationData
        }
      )
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      commonForm.commonReject({ ...paramsData }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.isRefreshJJflow = false
          this.isShowSpModal = true
          this.$refs['ApproveBtnGroup'].closeModal()
          this.returnPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 打开操作dialog
    openCnDialog(type) {
      this.cnDialogVisible = true
      this.btnOperationType = type
    }
  }
}
</script>
<style lang="scss" scoped>
.btn-card {
  ::v-deep .el-card__body {
    padding: 10px;
  }
}
.warn-icon {
  color: #e6a23c;
  font-size: 18px;
}
#pane-operationLog {
  max-height: 600px;
  overflow-y: auto;
}

.hlDetail-card-class1.padding-10-container .card-area {
  margin-top: 10px;
  padding: 10px;
}
.hlDetail-card-class1.padding-10-container .headInfo-container .el-col-8 {
  .statusColor {
    color: #ff9501;
  }
}
.form-area {
  padding: 20px 10px;
}
.left-area {
  text-align: left !important;
}
/deep/ .el-button-group {
  margin-right: 25px;
}
.special-button {
  width: 80px;
}
.grey {
  background: #f5f7fa;
}
.sc-dialog {
  /deep/ .el-dialog__body {
    padding: 30px 10px;
    padding-bottom: 40px !important;
  }
}
.normal-margin {
  margin-bottom: 20px;
}
</style>
