<template>
  <div class="kol_home">
    <div class="app-container padding-10-container">
      <!-- 搜索 -->
      <Search
        ref="Search"
        action-type="PromotionDetailsList"
        :multiple-selection="multipleSelection"
        @search="searchHandle"
        @export="handleExport"
        @import="handleImport"
        @batchSettlementConfirmation="batchSettlementConfirmation"
      />
      <div
        v-loading="!showTable"
        :style="{ height: (tableHeight+10) + 'px' }"
        class="w100"
      >
        <!-- 表格 -->
        <ag-grid-vue
          ref="table"
          :column-defs="headerData"
          :row-data="tableData"
          :grid-options="gridOptions"
          :enable-cell-text-selection="true"
          :get-context-menu-items="getContextMenuItems"
          :get-row-id="getRowId"
          :tooltip-mouse-track="true"
          :suppress-row-transform="true"
          :get-row-class="getRowClass"
          :locale-text="localeText"
          :style="{ height: (tableHeight+10) + 'px' }"
          enable_enterprise_modules="flase"
          class="ag-theme-alpine table_ag"
          @grid-ready="onGridReady"
        />
      </div>
      <pagination
        v-if="total > 0 && showTable"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList()"
      />
    </div>
    <!-- 结算确认 -->
    <SettlementConfirmDialog ref="SettlementConfirmDialog" @settlementSuccessCb="getList()" />

    <!-- 发布 -->
    <PromotionPublishDrawer ref="PromotionPublish" :is-virtual-publish-btn="is_virtual_publish_btn" @handleEmitList="getList()" />

    <!-- 验收 -->
    <PromotionAcceptanceDrawer ref="PromotionAcceptanceDrawer" @handleEmitList="getList()" />

    <!-- 弹框展示发布/验收列表 -->
    <AllPublishOrAcceptanceListDialog
      ref="AllPublishOrAcceptanceListDialog"
      @handleOpenPublishDrawer="handleOpenPublishDrawer"
      @handleCancellation="handleCancellation"
      @handleOpenAcceptanceDrawer="handleOpenAcceptanceDrawer"
    />

    <!-- 更换方案 -->
    <ReplacementPlan ref="ReplacementPlan" @refresh="getList()" />

    <CloseModule ref="CloseModule" @submit="submitHandle" />

    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode"
      @submitFile="submitFile"
    />
  </div>
</template>

<script>
import Pagination from '@/components/Pagination'
import Search from '@/views/kolPurchase/components/Search'
// eslint-disable-next-line
import CustomCellRenderer from '@/views/kolPurchase/components/CustomCellRenderer'
// eslint-disable-next-line
import CustomHeaderComponent from '@/views/kolPurchase/components/CustomHeaderComponent'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
import { AgGridVue } from 'ag-grid-vue'
import { ModuleRegistry } from 'ag-grid-community'
import { RangeSelectionModule } from 'ag-grid-enterprise'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import commonMixin from '@/utils/mixins/commonMixin.js'
import ReplacementPlan from '@/views/kolPurchase/components/ReplacementPlan'
import SettlementConfirmDialog from './components/SettlementConfirmDialog'
import { CancelCelebWork, CancelCelebLaunch, GetWorkAllLaunchList, GetWorkAllResultList, ForceCancelCelebWork, ImportBatchLaunch, PromoteWorkSendBrief } from '@/api/kolPurchase/PromotionDetails'
import PromotionPublishDrawer from '@/views/kolPurchase/components/PromotionPublishDrawer'
import PromotionAcceptanceDrawer from './components/PromotionAcceptanceDrawer'
import AllPublishOrAcceptanceListDialog from './components/AllPublishOrAcceptanceListDialog'
import resizableTableMixin from '@/utils/resizableTableMixin'
import agGridScrollTopTable from '@/utils/mixins/agGridScrollTopTable.js'
import CloseModule from '@/views/kolPurchase/components/CloseModule'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'PromotionDetailsList',
  components: {
    Search,
    AgGridVue,
    // eslint-disable-next-line
    CustomCellRenderer,
    Pagination,
    SettlementConfirmDialog,
    PromotionPublishDrawer,
    PromotionAcceptanceDrawer,
    AllPublishOrAcceptanceListDialog,
    ReplacementPlan,
    // eslint-disable-next-line
    CustomHeaderComponent,
    CloseModule,
    UploadTemplate
  },
  mixins: [commonMixin, resizableTableMixin, agGridScrollTopTable],
  data() {
    return {
      formData: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        status: 31,
        router_type: 'PromotionExecutionDetails'
      },
      total: 10,
      headerData: [],
      tableData: [],
      gridOptions: {},
      showTable: true,
      getRowId: null,
      tableHeight: 0, // 初始高度
      isLoading: false,
      loadingName: '',
      localeText: {
        // 自定义本地化文本
        noRowsToShow: '暂无数据'
      },
      templateCode: 'CelebKolImportBatchLaunch',
      gridApi: null,
      gridColumnApi: null,
      horizontalScrollPosition: 0,
      verticalScrollPosition: 0,
      multipleSelection: [], // 多选数组
      canclePromotion: {}, // 取消合作数据
      is_virtual_publish_btn: false // 是否虚拟发布
    }
  },
  created() {
    // 获取表头信息
    this.getFieldList()

    ModuleRegistry.register(RangeSelectionModule)
    this.getRowId = (params) => {
      return params.data.id
    }
  },
  beforeMount() {
    /**
     * @description: 表格配置项
     * @param {*} row
     * @return {*}
     */
    this.gridOptions = {
      rowHeight: 140,
      headerHeight: 31,
      getRowHeight: (params) => {
        return 140
      },
      context: {
        componentParent: this,
        loadingName: this.loadingName,
        isLoading: this.isLoading
      },
      defaultColDef: {
        suppressMenu: true, // 禁用表头菜单功能
        suppressMovable: true, // 禁止拖动列的位置
        lockPosition: false,
        resizable: false // 是否开启调整列大小，就是拖动改变列大小
      }
    }
  },
  methods: {
    exportBlob,
    checkPermissionByMeta,

    async getList() {
      this.showTable = false
      const { page_size, page_no, ...Query } = this.listQuery
      const listQueryData = {
        DocModel: 'CelebPromoteRecordModule',
        queryName: 'CelebPromoteRecordPageList',
        Query,
        page_size,
        page_no
      }
      const params = {
        module: 'celeb',
        ...listQueryData
      }
      const res_content = await this.GetPageTurnList(params) || {}
      this.handleData(res_content.data_list)
      this.total = res_content.total_count
      // 确保在DOM更新后再重新绘制行
      this.$nextTick(() => {
        this.gridOptions.api.redrawRows()
        // 刷新表头，针对多选框的问题
        this.gridOptions.api.refreshHeader()
      })
      this.multipleSelection = []
      this.showTable = true
    },

    // 处理数据
    handleData(data) {
      // is_show_check = true,is_show_check=false通过字段is_show_check判断多选框是否展示，通过is_check标识选中
      const list = data.map((item) => {
        return {
          ...item,
          is_show_check: true,
          is_check: false
        }
      })
      this.tableData = list
    },

    // 全选
    handleSelectAll(data) {
      this.tableData.forEach(item => {
        // is_agree_btn,is_reject_btn 为true时，可以选中
        if (item.is_settlement_btn) {
          item.is_check = data
        }
      })
      this.handleMultipleSelection()
    },

    // 单选
    selectHandle(row, type) {
      // 根据package_id判断是否选中
      this.tableData.forEach(item => {
        if (item.package_id === row.package_id) {
          item.is_check = type
        }
      })
      this.handleMultipleSelection()
    },

    // 处理多选数组
    handleMultipleSelection() {
      // 保存选中的数据中的package_id,并且 去重
      const list = this.tableData.filter(item => item.is_check).map(item => item.id)
      // 去重
      this.multipleSelection = Array.from(new Set(list))
    },

    /**
     * @description: 获取表头信息
     * @return {*}
     */
    async getFieldList() {
      const field_list = await this.getUserFieldList('Jinjia.CELEB.API.CelebPromoteRecordAll.HeadTitle')
      const list = this.generateColumnDefs(field_list)
      this.$set(this, 'headerData', list)
    },

    /**
      * @description: 匹配ag-grid_vue表格
      */
    generateColumnDefs(list) {
      return list.map((item, index) => ({
        field: item.field_code,
        headerName: item.field_name,
        cellRenderer: 'CustomCellRenderer',
        headerComponent: 'CustomHeaderComponent',
        width: [1, 2].includes(index) ? 350 : undefined,
        minWidth: [3].includes(index) ? 100 : 250,
        flex: [1, 2].includes(index) ? 0 : 1,
        cellClass: () => { return this.getCellClass(index) },
        headerClass: () => { return this.getHeaderClass(index) }
      }))
    },

    /**
      * @description: 设置单元格类名
      * @params {Number} index - 列的下标
      * @return {*}
      */
    getCellClass(index) {
      let cellClassName = 'bg'
      if (index >= 2) {
        cellClassName += ' borderR'
      }

      // 执行人、状态&操作：居中
      if ([3, 4].includes(index)) {
        cellClassName += ' custom-center-class  flex_center_center' // 注意前面加空格
      }

      return cellClassName
    },

    /**
      * @description: 设置表头单元格类名
      * @params {Number} index - 列的下标
      * @return {*}
      */
    getHeaderClass(index) {
      const headerClass = index > 2 ? 'header-center' : ''
      return headerClass
    },

    /**
      * @description: 设置行类名
      * @params {Object} params - Api数据
      * @return {*}
      */
    getRowClass(params) {
      if (params.node.rowIndex % 2 === 1) {
        return 'ag-grid-striped-row'
      }
    },

    /**
     * @description: 右键信息
     * @param {*} row
     * @return {*}
     */
    getContextMenuItems(params) {
      const list = []
      const operations = [
        // 查看审批流程，当审批流程存在时，显示查看审批流程
        {
          condition: params.node.data.is_change_project_btn,
          name: '快速变更',
          action: () => this.handleReplacementPlan(params.node.data)
        },
        {
          condition: checkPermissionByMeta('forcedCancellation', this.$route.meta.page_functions) === '9' && params.node.data.is_force_cancel_btn,
          name: '强制取消',
          action: () => this.forcedCancellation(params.node.data)
        }
      ]

      operations.forEach((op) => {
        if (op.condition) {
          list.push({ name: op.name, action: op.action })
        }
      })
      return list
    },

    // 修改方案
    handleReplacementPlan(data) {
      this.$refs.ReplacementPlan.openHandle(data)
    },

    // 强制取消
    forcedCancellation(currentRowData) {
      this.canclePromotion = this.formatCurrentRowData(currentRowData)
      this.canclePromotion.actionType = '强制取消'
      this.$refs.CloseModule.openHandle('强制取消确认')
    },

    // 搜索
    searchHandle(listQuery) {
      this.listQuery = { ...this.listQuery, ...listQuery }
      this.listQuery.page_no = 1
      this.multipleSelection = []
      this.getList()
    },

    // 结算确认
    settlementConfirm(currentRowData) {
      this.$refs.SettlementConfirmDialog.openDialog({ ...currentRowData, actionType: 'settlementConfirm' })
    },

    // 批量结算确认
    batchSettlementConfirmation() {
      this.$refs.SettlementConfirmDialog.openDialog({ actionType: 'batchSettlementConfirmation', multipleSelection: this.multipleSelection })
    },

    // 取消合作
    canclePromotionWork(currentRowData) {
      this.canclePromotion = this.formatCurrentRowData(currentRowData)
      this.canclePromotion.actionType = '合作'
      this.$refs.CloseModule.openHandle('取消合作确认')
    },

    // 取消合作确认
    submitHandle(data) {
      // 强制取消 文本格式处理
      if (this.canclePromotion.actionType === '强制取消') {
        data = `【强制取消】${data}`
      }
      this.handleCancellation(this.canclePromotion, data)
    },

    // 去发布
    createPublish(currentRowData) {
      this.is_virtual_publish_btn = false
      const paramsData = this.formatCurrentRowData(currentRowData)
      this.handleOpenPublishDrawer(paramsData, currentRowData)
    },

    // 虚拟发布
    virtualPublish(currentRowData) {
      this.is_virtual_publish_btn = true
      const paramsData = this.formatCurrentRowData(currentRowData)
      this.handleOpenPublishDrawer(paramsData, currentRowData)
    },

    // 重新发布
    refreshPublish(currentRowData) {
      const paramsData = this.formatCurrentRowData(currentRowData)
      this.$refs.PromotionPublish.handleOpen({ ...paramsData, launchType: 0 })
    },

    // 补充发布
    addPublish(currentRowData) {
      const paramsData = this.formatCurrentRowData(currentRowData)
      this.isVirtualPublishBtn(currentRowData)
      this.$refs.PromotionPublish.handleOpen({ ...paramsData, launchType: 1 })
    },

    // 取消发布
    canclePromotionPublish(currentRowData) {
      this.isVirtualPublishBtn(currentRowData)
      this.getPromotionPublishOrAcceptList(currentRowData, 'canclePublish')
    },

    // 发布详情
    promotionPublishDetail(currentRowData) {
      this.isVirtualPublishBtn(currentRowData)
      this.getPromotionPublishOrAcceptList(currentRowData, 'publishDetail')
    },

    // 是否海外虚拟发布
    isVirtualPublishBtn(currentRowData) {
      this.is_virtual_publish_btn = currentRowData.standard_currency === 'USD'
    },

    // 打开发布侧边栏
    handleOpenPublishDrawer(paramsData, currentRowData) {
      this.$refs.PromotionPublish.handleOpen(paramsData, currentRowData)
    },

    // 去验收
    createAcceptance(currentRowData) {
      const paramsData = this.formatCurrentRowData(currentRowData)
      this.handleOpenAcceptanceDrawer({ ...paramsData, resultType: 0 })
    },

    // 验收详情
    promotionAcceptanceDetail(currentRowData) {
      this.getPromotionPublishOrAcceptList(currentRowData, 'acceptanceDetail')
    },

    // 反向验收
    unAcceptance(currentRowData) {
      const paramsData = this.formatCurrentRowData(currentRowData)
      this.handleOpenAcceptanceDrawer({ ...paramsData, resultType: 2 })
    },

    // 打开验收侧边栏
    handleOpenAcceptanceDrawer(paramsData) {
      this.$refs.PromotionAcceptanceDrawer.handleOpen(paramsData)
    },

    // 结算明细详情
    settlementDetail(currentRowData) {
      this.$refs.SettlementConfirmDialog.openDialog({ ...currentRowData, actionType: 'settlementDetail' })
    },

    // 获取推广记录发布列表
    getPromotionPublishOrAcceptList(promotionData, type) {
      const actionData = {
        'publishDetail': {
          api: GetWorkAllLaunchList,
          title: '发布',
          fnName: 'handleOpenPublishDrawer'
        },
        'canclePublish': {
          api: GetWorkAllLaunchList,
          title: '发布',
          fnName: 'confirmDialog',
          multiFnName: 'handleCancellation'
        },
        'acceptanceDetail': {
          api: GetWorkAllResultList,
          title: '验收',
          fnName: 'handleOpenAcceptanceDrawer'
        }
      }
      actionData[type]['api']({
        workId: promotionData.id
      }).then((res) => {
        const { res_status_code, res_content, res_message } = res.data
        if (res_status_code === '0') {
          if (res_content && res_content.length > 0) {
            if (res_content.length === 1) {
              const resData = res_content[0]
              const paramsData = {
                workId: promotionData.id, // 推广记录id
                launchId: resData.id, // 推广发布id
                resultId: resData.id, // 推广验收id
                actionType: actionData[type]['title']
              }
              this[actionData[type]['fnName']](paramsData, promotionData)
            } else {
              // 关联多个发布/验收单，打开发布/验收列表弹框
              const paramsData = {
                workId: promotionData.id,
                list: [...res_content],
                type,
                actionType: actionData[type]['title'],
                fnName: actionData[type]['multiFnName'] || actionData[type]['fnName']
              }
              this.$refs.AllPublishOrAcceptanceListDialog.openDialog(paramsData)
            }
          }
        } else {
          this.$message.error(res_message)
        }
      })
    },

    // 取消合作/发布，二次确认弹框
    confirmDialog(paramData) {
      this.$confirm(
        `确认取消${paramData.actionType}吗?`,
        `取消${paramData.actionType}确认`,
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          beforeClose: async(action, instance, done) => {
            if (action === 'confirm') {
              instance.confirmButtonLoading = true
              await this.handleCancellation(paramData)
              done()
              instance.confirmButtonLoading = false
            } else {
              done()
            }
          }
        }
      )
    },

    // 取消合作/发布的主逻辑
    async handleCancellation(paramData, remark) {
      const { actionType, workId, launchId } = paramData
      const actionMap = {
        '发布': CancelCelebLaunch,
        '合作': CancelCelebWork,
        '强制取消': ForceCancelCelebWork
      }
      // 合作取消需要传remark
      try {
        const res = await actionMap[actionType]({ workId, launchId, remark })
        if (res.data.res_status_code === '0') {
          this.$message.success(`取消${actionType}成功`)
          this.getList()
          this.$refs.CloseModule && this.$refs.CloseModule.closeHandle()
        } else {
          this.$message.error(res.data.res_message)
          this.$refs.CloseModule && this.$refs.CloseModule.closeBtnLoading()
        }
      } catch (error) {
        this.$refs.CloseModule && this.$refs.CloseModule.closeHandle()
        this.$message.error(`取消${actionType}失败，请重试`)
      }
    },

    formatCurrentRowData(currentRowData) {
      const paramData = {
        workId: currentRowData.id
      }
      return paramData
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport(listQuery) {
      this.listQuery = { ...this.listQuery, ...listQuery }
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'CelebPromoteRecordModule',
        queryName: 'CelebPromoteRecordExport',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'celeb',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
          this.$refs.Search.exportFlag = false
        }
      })
    },

    // 导入
    handleImport() {
      this.$refs.uploadTemplate.handleOpen()
    },

    /* @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_path) {
      ImportBatchLaunch({ file_path }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message.success('导入成功')
          this.$refs.uploadTemplate.handleClose()
          this.getList()
        } else {
          const { res_message } = res.data
          // 将res_message中的\n替换为<br/>
          const escapedMessage = res_message.replace(/\n/g, '<br>')
          // 处理成html格式
          const htmlMessage = '<sapn>' + escapedMessage + '</span>'
          this.$message({
            type: 'error',
            message: htmlMessage,
            dangerouslyUseHTMLString: true // 允许使用html格式
          })
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      })
    },

    // 发生brief事件
    sendBrief(data) {
      PromoteWorkSendBrief({ package_id: data.package_id }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message.success('发送brief成功')
        } else {
          this.$message.error(res.data.res_message)
        }
      }).catch(() => {
        this.$message.error('发送brief失败，请重试')
      })
    }
  }
}
</script>

<style lang='scss' scoped>
/deep/.zbWorkClass{
  .liveCommission{
    width: 350px;
  }
}
</style>
