/**
 * CommonList 通用混入
 * 提供列表页面的通用功能和数据
 */

import { slotHelpers, eventHelpers } from '../utils/formHelpers'
import { tableHelpers, searchHelpers, paginationHelpers } from '../utils/listHelpers'

export default {
  data() {
    return {
      // 加载状态
      listLoading: false,
      searchLoading: false,
      exportLoading: false,
      deleteLoading: false,

      // 表格数据
      tableData: [],
      tableTotal: 0,
      tableSummary: {},

      // 选中数据
      selectedRows: [],
      selectedIds: [],

      // 分页配置
      pagination: paginationHelpers.initPagination(),

      // 搜索表单
      searchForm: {},
      showAdvancedSearch: false,

      // 错误信息
      errorInfo: null,

      // 表格高度
      tableHeight: 500
    }
  },

  computed: {
    // 是否有选中数据
    hasSelection() {
      return this.selectedRows.length > 0
    },

    // 选中数量
    selectionCount() {
      return this.selectedRows.length
    },

    // 是否正在加载
    isLoading() {
      return this.listLoading || this.searchLoading || this.exportLoading || this.deleteLoading
    },

    // 表格列配置（可被子组件覆盖）
    tableColumns() {
      return []
    },

    // 分页参数
    pageParams() {
      return paginationHelpers.buildPaginationParams(this.pagination)
    }
  },

  mounted() {
    // 计算表格高度
    this.calculateTableHeight()

    // 监听窗口大小变化
    window.addEventListener('resize', this.handleResize)

    // 初始化加载数据
    this.loadData()
  },

  beforeDestroy() {
    // 移除事件监听
    window.removeEventListener('resize', this.handleResize)
  },

  methods: {
    // 插槽相关方法
    hasSlot(slotName) {
      return slotHelpers.hasSlot(this, slotName)
    },

    hasJsonSlot(slotName) {
      return slotHelpers.hasJsonSlot(this.configData, slotName)
    },

    getJsonSlotConfig(slotName) {
      return slotHelpers.getJsonSlotConfig(this.configData, slotName)
    },

    shouldRenderSlot(slotName) {
      return slotHelpers.shouldRenderSlot(this, this.configData, slotName)
    },

    handleSlotEvent(eventData) {
      eventHelpers.handleSlotEvent(this, eventData)
    },

    // 加载数据（需要被子组件实现）
    async loadData() {
      console.warn('loadData 方法需要在子组件中实现')
    },

    // 搜索
    handleSearch() {
      this.pagination.current = 1
      this.loadData()
    },

    // 重置搜索
    handleReset() {
      this.searchForm = searchHelpers.resetSearchForm(this.searchForm)
      this.handleSearch()
    },

    // 切换高级搜索
    toggleAdvancedSearch() {
      this.showAdvancedSearch = searchHelpers.toggleAdvancedSearch(this.showAdvancedSearch)
    },

    // 处理表格选择变化
    handleSelectionChange(selection) {
      const result = tableHelpers.handleTableSelection(selection, this.tableData)
      this.selectedRows = result.selectedRows
      this.selectedIds = result.selectedIds
    },

    // 处理分页变化
    handlePageChange(page) {
      this.pagination = paginationHelpers.handlePageChange(this.pagination, page)
      this.loadData()
    },

    // 处理每页条数变化
    handlePageSizeChange(pageSize) {
      this.pagination = paginationHelpers.handlePageSizeChange(this.pagination, pageSize)
      this.loadData()
    },

    // 处理表格排序
    handleSortChange(sortConfig) {
      const sortParams = tableHelpers.handleTableSort(sortConfig)
      if (sortParams) {
        this.sortField = sortParams.sortField
        this.sortOrder = sortParams.sortOrder
        this.loadData()
      }
    },

    // 计算表格高度
    calculateTableHeight() {
      this.$nextTick(() => {
        const containerHeight = window.innerHeight
        this.tableHeight = tableHelpers.calculateTableHeight(containerHeight)
      })
    },

    // 处理窗口大小变化
    handleResize() {
      this.calculateTableHeight()
    },

    // 通用错误处理
    handleError(error, defaultMessage = '操作失败') {
      console.error('List Error:', error)
      this.errorInfo = error
      const message = (error.response && error.response.data && error.response.data.res_message) || error.message || defaultMessage
      this.$message.error(message)
    },

    // 通用成功提示
    showSuccess(message = '操作成功') {
      this.$message.success(message)
    },

    // 防止重复请求的包装函数
    wrapWithLoading(loadingKey, asyncFn) {
      return async(...args) => {
        if (this[loadingKey]) return

        this[loadingKey] = true
        try {
          const result = await asyncFn.apply(this, args)
          return result
        } catch (error) {
          this.handleError(error)
          throw error
        } finally {
          this[loadingKey] = false
        }
      }
    },

    // 确认对话框
    async confirmAction(message, title = '提示', options = {}) {
      try {
        await this.$confirm(message, title, {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          ...options
        })
        return true
      } catch (e) {
        return false
      }
    },

    // 跳转到详情页
    toDetail(row) {
      const { id } = row
      this.$router.push({
        path: this.$route.path.replace('List', 'Form'),
        query: {
          id,
          flagType: 3 // 查看模式
        }
      })
    },

    // 跳转到编辑页
    toEdit(row) {
      const { id } = row
      this.$router.push({
        path: this.$route.path.replace('List', 'Form'),
        query: {
          id,
          flagType: 2 // 编辑模式
        }
      })
    },

    // 跳转到新增页
    toAdd() {
      this.$router.push({
        path: this.$route.path.replace('List', 'Form'),
        query: {
          flagType: 1 // 新增模式
        }
      })
    }
  }
}
