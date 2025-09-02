<template>
  <div v-loading="loading" element-loading-text="数据正在加载中..." class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <span v-if="+orderFlag !==3" class="statusColor">编辑中</span>
                  <tag
                    v-if="activeTableRow && activeTableRow.hasOwnProperty(statusKey) && +orderFlag===3"
                    :scene="activeTableRow[statusKey + '_style']"
                  >{{ activeTableRow[statusKey + '_name'] }}</tag>
                  <!-- 使用来自 commonMixin 混入的 closeCurrentPage 方法 -->
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <!-- canEdit 外部传入的编辑按钮权限 -->
                  <el-button
                    v-if="canEdit && +orderFlag===3 && checkPermissionByMeta('allowEdit', $route.meta.page_functions) === '9'"
                    icon="el-icon-edit"
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="goToEditDetail"
                  >去编辑</el-button>
                  <el-button
                    v-if="+orderFlag !==3 && modular_key"
                    :loading="submitSaveLoading"
                    icon="el-icon-edit"
                    size="mini"
                    type="primary"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    @click="submitForm(2)"
                  >保存并提交审核</el-button>
                  <el-button
                    v-if="+orderFlag !==3"
                    :loading="submitSaveLoading"
                    icon="el-icon-edit"
                    size="mini"
                    type="primary"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    @click="submitForm(1)"
                  >保存</el-button>
                  <el-button
                    v-if="canSubmitReview && +orderFlag===3 && checkPermissionByMeta('submitReviewPower', $route.meta.page_functions) === '9'"
                    :loading="submitCheckLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleSubmitReview"
                  >提交审核</el-button>
                  <el-button
                    v-if="modular_key && approvePermissionData.is_revoke"
                    v-waves
                    :loading="isRevokeLoading"
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    @click="handleRevoke"
                  ><svg-icon class-name="unredo" icon-class="unredo" /> <span>撤回审批</span> </el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center">
                    <el-dropdown v-if="+orderFlag===3 && isShowDropdown" trigger="click" placement="bottom-start">
                      <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                      <el-dropdown-menu>
                        <el-dropdown-item v-if="+orderFlag===3 && canCopyData && checkPermissionByMeta('canCopyData', $route.meta.page_functions) === '9'" @click.native="handleCopyOpr()">复制</el-dropdown-item>
                        <el-dropdown-item v-if="+orderFlag===3 && canDeleteData && checkPermissionByMeta('canDeleteData', $route.meta.page_functions) === '9'" @click.native="handleDeleteOpr()">删除</el-dropdown-item>
                        <el-dropdown-item v-if="+orderFlag===3 && canExportData && checkPermissionByMeta('canExportData', $route.meta.page_functions) === '9'" :loading="exportExcelFlag" @click.native="handleExport()">明细导出</el-dropdown-item>
                        <!-- 命名 dropDownItemSlots 插槽 -->
                        <slot :slotDropData="activeTableRow" name="dropDownItemSlots"></slot>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <span v-if="Boolean(modular_key && approvePermissionData.is_reciew)" class="fz-13">待您审批：</span>
                    <ApproveBtnGroup
                      v-if="detailId && modular_key"
                      :id="detailId"
                      ref="ApproveBtnGroup"
                      :modular_key="modular_key"
                      :is-show-btn="Boolean(modular_key && approvePermissionData.is_reciew)"
                      parent-component-name="CommonDetailHeader"
                      @spBtnOprFunc="spBtnOprFunc"
                    />
                    <DetailPreNextBtn
                      v-if="+orderFlag===3"
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="loading"
                      @handleArrowDown="handlePageTurn('down')"
                      @handleArrowUp="handlePageTurn('up')"
                    />
                  </div>
                </el-col>
              </el-row>
            </el-col>
            <el-col v-if="orderFlag>1" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center" />
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="border-right-container">
              <!-- 定义名为 'contentInfoSlot' 的插槽 -->
              <slot name="contentInfoSlot"></slot>
            </el-col>
            <el-col v-if="+orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :modular_key="modular_key"
                :doc-model="pageDataParams.docModel"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :is-show-tabs="true"
                :active-name="activeName"
                :is-show-sp-btn="modular_key && approvePermissionData.is_reciew"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="false"
                parent-component-name="CommonDetailHeader"
                @spBtnOprFunc="spBtnOprFunc"
              >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>

            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import commonMixin from '@/utils/mixins/commonMixin.js'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { mapGetters } from 'vuex'

export default {
  name: 'CommonDetailHeader',
  directives: { waves },
  components: {
    DetailMultiTabsContainer,
    DetailPreNextBtn,
    ApproveBtnGroup,
    Approvedepartment
  },
  mixins: [commonMixin],
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow
    }
  },
  props: {
    // 详情查询参数
    pageDataParams: {
      type: Object,
      default: () => {}
    },
    // 日志表名
    logTable: {
      type: String,
      default: ''
    },
    // 状态tag用到的key
    statusKey: {
      type: String,
      default: ''
    },
    // 编辑按钮是否显示
    canEdit: {
      type: Boolean,
      default: false
    },
    // 导出明细是否显示
    canExportData: {
      type: Boolean,
      default: false
    },
    // 是否使用默认复制操作
    canCopyData: {
      type: Boolean,
      default: false
    },
    // 删除是否显示
    canDeleteData: {
      type: Boolean,
      default: false
    },
    needShowTabName: {
      type: Array,
      default: () => []
    },
    // 去编辑页面的路径Path
    goToEditPath: {
      type: String,
      default: ''
    },

    // 是否显示更多操作
    isShowDropdown: {
      type: Boolean,
      default: false
    },

    // 是否用公共详情查询接口
    isCommonDetailFetch: {
      type: Boolean,
      default: true
    },

    // 传入的的查询详情函数
    getDetailPageDataMethod: {
      type: Function,
      default: null
    },

    // 是否需要提交审核按钮
    canSubmitReview: {
      type: Boolean,
      default: false
    },

    // 审批流 modular_key
    modular_key: {
      type: String,
      default: ''
    }

  },
  data() {
    return {
      activeTableRow: {},
      backPath: this.$route.query.backPath,
      orderFlag: this.$route.query.type, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      loading: false,
      submitCheckLoading: false, // 提交审核按钮 loading
      isRevokeLoading: false, // 撤回按钮 loading
      activeName: 'reviewProcess', // 右侧选项卡 默认审批流
      detailId: this.$route.query.id, // 编辑时混入调用
      isRefreshJJflow: false, // 是否刷新审批流程
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      flowOperationData: {}, // 审批流组件数据 用于撤回 同意 驳回操作
      logData: {},
      btnPrev: false,
      btnNext: false,
      approvePermissionData: {},
      submitSaveLoading: false,
      operateType: 1, // 1提交审批，2保存并提交审批
      FlowForm: {}, // 审批相关的其他参数
      submitType: 1
    }
  },
  computed: {
    ...mapGetters(['jjflowModalIsShow'])
  },
  watch: {

  },

  created() {
    if (+this.orderFlag !== 1) this.loadPageData()
    if (+this.orderFlag === 3 && this.$route.query.id) this.GetPageTurningId(this.detailId, 0)
  },
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
      }
    })
  },
  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     *
     * commonMixin:
     * - closeCurrentPage() 返回方法
     * - onExportExcel() 导出excel事件
     * - onPageData()  用于更新页面数据
     * - onPageTurningId() 上下翻页
     * - onSubmitCheck() 提交审核
     * - onRevokeCheck() 撤回审批
     * - onSuccessCheck() 同意
     * - onRejectCheck() 驳回操作
     * - onViewLog()  继续查阅日志
     * - onCheckUserPermission() 获取审批权限
     *
     * 混入数据:
     *
     * - detailId -  详情 id
     * - exportExcelFlag 导出标识
     *
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */

    checkPermissionByMeta,

    /**
     * @description: 在组件中调用 onPageData 方法,并处理各自的数据
     * @return {*}
     */
    async loadPageData() {
      const { fetchSingle, fetchList, module, docModel, queryName, queryDetailName } = this.pageDataParams
      const singleParams = {
        module: module,
        docModel: docModel,
        id: +this.detailId,
        queryName: queryName,
        isInit: +this.orderFlag === 4 // 复制操作
      }
      const listParams = {
        module: module,
        docModel: docModel,
        Query: { id: +this.detailId },
        queryName: queryDetailName
      }
      if (!this.detailId) {
        return false
      }
      this.loading = true // 详情的 loading
      const combinedData = !this.isCommonDetailFetch
        ? await this.getDetailPageDataMethod(this.detailId) // 使用外部传入的查询详情方法
        : await this.onPageData({ fetchSingle, fetchList, singleParams, listParams }) // 使用来自 commonMixin 混入的 onPageData 方法
      this.loading = false // await 回调函数结束 详情的 loading 设为 false
      // 向父组件抛出数据
      this.$emit('updateFormdata', combinedData)
      this.$set(this, 'activeTableRow', combinedData)

      this.detailId = combinedData.id

      // 获取审批权限 使用来自 commonMixin 混入的 onCheckUserPermission 方法
      const permissionData = await this.onCheckUserPermission(this.detailId, this.modular_key)
      this.$set(this, 'approvePermissionData', permissionData)

      // 使用来自 commonMixin 混入的 onViewLog 方法
      this.onViewLog(docModel, this.detailId)

      this.logData = {
        listQuery: {
          key: this.detailId,
          table: this.logTable,
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 上下翻
     * @param {*} direction
     * @return {*}
     */

    handlePageTurn(direction) {
      // 使用来自 commonMixin 混入的 onPageTurn 方法
      this.onPageTurn(direction, this.GetPageTurningId)
    },

    /**
     * @description: 上下翻页
     * @param {type}
     * @return {type}
     */

    GetPageTurningId(id, offset) {
      const { module, docModel, queryName } = this.pageDataParams
      // 使用来自 commonMixin 混入的 onPageTurningId 方法
      this.onPageTurningId({
        id: id,
        offset: offset,
        module: module,
        docModel: docModel,
        queryName: queryName,
        loadPageDataCallback: this.loadPageData
      })
    },

    /**
     * @description: 去编辑
     * @param {*}
     * @return {*}
     */
    goToEditDetail() {
      this.$router.push({
        path: this.goToEditPath,
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2 // 1 新增 2 修改 3 查看
          // backPath:  // 不需要 backPath 默认返回上一层
        }
      })
    },

    /**
     * @description: 执行submit逻辑
     * @return {*}
     */
    submitForm(submitType) {
      this.operateType = 2
      this.submitType = submitType
      // ... 执行submit逻辑
      this.$emit('submitForm', submitType) // 派发事件
    },

    handleSubmitForm(originalFormData) {
      const { docModel, module } = this.pageDataParams
      const { submitType, FlowForm } = this
      const submitParams = {
        module,
        docModel,
        submitType,
        FlowForm
      }
      const formData = JSON.parse(JSON.stringify(originalFormData))
      this.onSubmitForm(formData, submitParams)
    },

    /**
     * @description: 提交审核按钮
     * @return {*}
     */
    handleSubmitReview() {
      this.operateType = 1
      const { module, docModel } = this.pageDataParams
      // 置为false 让查询的时候可以主动刷新审批流
      this.isRefreshJJflow = false

      // 使用来自 commonMixin 混入的 onSubmitCheck 提交审核
      this.onSubmitCheck(module, docModel, this.detailId, this.spCallBack)
    },

    /**
     * @description: 多部门选择后的回调事件
     * @return {*} data 部门id
     */
    DepIdFunc(department_id) {
      if (department_id) {
        this.$set(this.FlowForm, 'department_id', department_id)
      }
      this.operateType === 1 ? this.handleSubmitReview() : this.submitForm()
    },

    /**
     * @description: 撤回操作
     * @return {*}
     */
    handleRevoke() {
      const { module, docModel } = this.pageDataParams

      // 置为false 让查询的时候可以主动刷新审批流
      this.isRefreshJJflow = false

      // 使用来自 commonMixin 混入的 onRevokeCheck 撤回
      this.onRevokeCheck(module, docModel, this.detailId, this.spCallBack)
    },

    /**
     * @description: 退回到某一节点
     * @param {*}
     * @return {*}
     */
    sendBack() {
      console.log('产品沟通这一步不需要，留个口子考虑后续迭代')
    },

    /**
     * @description: 操作：同意/驳回/退回
     * @param {*}
     * @return {*}
     */
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = { remark, id: this.detailId }
      spType === '100' ? this.sendBack(node_id) : spType === '99' ? this.successCheck() : this.rejectCheck()
    },

    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    //
    successCheck() {
      const { module, docModel } = this.pageDataParams
      this.isRefreshJJflow = false // 置为false 让查询的时候可以主动刷新审批流
      //  触发改变审批流弹框标识，审核驳回可正常关闭弹框
      this.isShowSpModal = false

      // 使用来自 commonMixin 混入的 onSuccessCheck 同意按钮
      this.onSuccessCheck(module, docModel, this.flowOperationData, this.spCallBack)
    },

    /**
     * @description: 驳回操作
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      const { module, docModel } = this.pageDataParams
      this.isRefreshJJflow = false // 置为false 让查询的时候可以主动刷新审批流
      //  触发改变审批流弹框标识，审核驳回可正常关闭弹框
      this.isShowSpModal = false

      // 使用来自 commonMixin 混入的 onRejectCheck 驳回按钮
      this.onRejectCheck(module, docModel, this.flowOperationData, this.spCallBack)
    },

    /**
     * @description: 审批按钮的执行完成的回调事件
     * @return {*}
     */
    spCallBack() {
      this.isShowSpModal = true // 为 true 关闭审批流按钮打开的弹框
      this.flowOperationData = null
      this.FlowForm = {}
      // 刷新审批流
      this.isRefreshJJflow = true
      this.loadPageData()
      this.$refs['ApproveBtnGroup'].closeModal() // 右侧不展示【审批流程】的时候，弹框关不掉
    },

    /**
     * @description: 复制操作
     * @return {*}
     */
    handleCopyOpr() {
      this.$router.push({
        path: this.goToEditPath,
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 4, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.backPath // 不需要 backPath 默认返回上一层
        }
      })
    },

    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      const { module, docModel, exportQueryName } = this.pageDataParams
      const exportParams = {
        module,
        docModel,
        queryName: exportQueryName,
        Query: { id: this.detailId }
      }

      // 使用来自 commonMixin 混入的 onExportExcel 方法
      this.onExportExcel(exportParams)
    },

    /**
     * @description: 删除单据
     * @param {*}
     * @return {*}
     */
    handleDeleteOpr() {
      const { module, docModel } = this.pageDataParams
      const deleteParams = {
        module,
        docModel,
        id: this.detailId
      }
      // 使用来自 commonMixin 混入的 DeleteSingleById 方法
      this.DeleteSingleById(deleteParams)
    }

  }
}
</script>
<style lang="scss" scoped>
.border-right-container{
  padding: 20px;
}

.statusColor{
  color: #ff9501 !important
}
</style>
