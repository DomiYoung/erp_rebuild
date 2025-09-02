/**
 * CommonList 工具函数集合
 * 将列表页面的通用功能抽取到此处
 */

/**
 * 表格操作辅助函数
 */
export const tableHelpers = {
  // 处理表格选择
  handleTableSelection(selection, allData) {
    const selectedIds = selection.map(item => item.id)
    const selectedRows = selection
    return {
      selectedIds,
      selectedRows,
      selectedCount: selection.length,
      isAllSelected: selection.length === allData.length
    }
  },

  // 构建表格列配置
  buildTableColumns(columns, permissions = {}) {
    return columns.filter(col => {
      // 权限过滤
      if (col.permission && !permissions[col.permission]) {
        return false
      }
      return true
    }).map(col => ({
      ...col,
      // 设置默认值
      align: col.align || 'center',
      showOverflow: col.showOverflow !== false,
      minWidth: col.minWidth || 100
    }))
  },

  // 处理表格排序
  handleTableSort(sortConfig) {
    const { property, order } = sortConfig
    if (!property) return null

    return {
      sortField: property,
      sortOrder: order === 'ascending' ? 'asc' : 'desc'
    }
  },

  // 计算表格高度
  calculateTableHeight(containerHeight, otherElementsHeight = 200) {
    const minHeight = 300
    const calculatedHeight = containerHeight - otherElementsHeight
    return Math.max(calculatedHeight, minHeight)
  }
}

/**
 * 搜索辅助函数
 */
export const searchHelpers = {
  // 构建搜索参数
  buildSearchParams(searchForm, defaultParams = {}) {
    const params = { ...defaultParams }

    // 过滤空值
    Object.keys(searchForm).forEach(key => {
      const value = searchForm[key]
      if (value !== null && value !== undefined && value !== '') {
        params[key] = value
      }
    })

    return params
  },

  // 重置搜索表单
  resetSearchForm(searchForm) {
    const resetForm = {}
    Object.keys(searchForm).forEach(key => {
      resetForm[key] = Array.isArray(searchForm[key]) ? [] : ''
    })
    return resetForm
  },

  // 处理高级搜索
  toggleAdvancedSearch(isShow) {
    return !isShow
  },

  // 保存搜索条件
  saveSearchCondition(key, condition) {
    try {
      localStorage.setItem(`search_${key}`, JSON.stringify(condition))
      return true
    } catch (e) {
      console.error('保存搜索条件失败', e)
      return false
    }
  },

  // 加载搜索条件
  loadSearchCondition(key) {
    try {
      const saved = localStorage.getItem(`search_${key}`)
      return saved ? JSON.parse(saved) : null
    } catch (e) {
      console.error('加载搜索条件失败', e)
      return null
    }
  }
}

/**
 * 批量操作辅助函数
 */
export const batchHelpers = {
  // 验证批量操作
  validateBatchOperation(selectedRows, operation) {
    if (!selectedRows || selectedRows.length === 0) {
      return {
        valid: false,
        message: '请先选择要操作的数据'
      }
    }

    // 根据操作类型进行特定验证
    const validators = {
      delete: () => {
        const hasProtected = selectedRows.some(row => row.protected)
        if (hasProtected) {
          return {
            valid: false,
            message: '选中的数据包含受保护项，无法删除'
          }
        }
        return { valid: true }
      },
      export: () => {
        if (selectedRows.length > 1000) {
          return {
            valid: false,
            message: '导出数据不能超过1000条'
          }
        }
        return { valid: true }
      }
    }

    const validator = validators[operation]
    if (validator) {
      return validator()
    }

    return { valid: true }
  },

  // 执行批量操作
  async executeBatchOperation(operation, selectedIds, apiMethod, options = {}) {
    const { confirmMessage, successMessage, errorMessage } = options

    try {
      // 确认操作
      if (confirmMessage) {
        const confirmed = await this.$confirm(confirmMessage, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        if (!confirmed) return false
      }

      // 执行操作
      const response = await apiMethod({ ids: selectedIds })

      if (response.data.res_status_code === '0') {
        this.$message.success(successMessage || '批量操作成功')
        return true
      } else {
        this.$message.error(response.data.res_message || errorMessage || '批量操作失败')
        return false
      }
    } catch (error) {
      console.error('批量操作失败', error)
      this.$message.error(errorMessage || '批量操作失败')
      return false
    }
  }
}

/**
 * 导出辅助函数
 */
export const exportHelpers = {
  // 构建导出参数
  buildExportParams(searchParams, selectedIds = [], exportType = 'current') {
    const params = { ...searchParams }

    if (exportType === 'selected' && selectedIds.length > 0) {
      params.ids = selectedIds.join(',')
    } else if (exportType === 'all') {
      // 导出全部时不需要分页参数
      delete params.page
      delete params.page_size
    }

    params.export_type = exportType
    params.export_time = new Date().getTime()

    return params
  },

  // 处理导出响应
  handleExportResponse(response, filename = 'export.xlsx') {
    if (response.data.type === 'application/json') {
      // 如果返回的是JSON，说明有错误
      const reader = new FileReader()
      reader.onload = (e) => {
        const error = JSON.parse(e.target.result)
        this.$message.error(error.res_message || '导出失败')
      }
      reader.readAsText(response.data)
      return false
    }

    // 创建下载链接
    const blob = new Blob([response.data])
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)

    return true
  },

  // 获取导出文件名
  generateExportFilename(prefix = 'export', extension = 'xlsx') {
    const date = new Date()
    const dateStr = `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}`
    const timeStr = `${date.getHours().toString().padStart(2, '0')}${date.getMinutes().toString().padStart(2, '0')}${date.getSeconds().toString().padStart(2, '0')}`
    return `${prefix}_${dateStr}_${timeStr}.${extension}`
  }
}

/**
 * 分页辅助函数
 */
export const paginationHelpers = {
  // 初始化分页配置
  initPagination(pageSize = 20) {
    return {
      current: 1,
      pageSize: pageSize,
      total: 0,
      pageSizes: [10, 20, 50, 100],
      layout: 'total, sizes, prev, pager, next, jumper'
    }
  },

  // 处理分页变化
  handlePageChange(pagination, page) {
    return {
      ...pagination,
      current: page
    }
  },

  // 处理每页条数变化
  handlePageSizeChange(pagination, pageSize) {
    return {
      ...pagination,
      current: 1, // 改变每页条数时重置到第一页
      pageSize: pageSize
    }
  },

  // 构建分页参数
  buildPaginationParams(pagination) {
    return {
      page: pagination.current,
      page_size: pagination.pageSize
    }
  }
}

/**
 * 列表页面通用函数
 */
export const listCommonHelpers = {
  // 处理列表数据响应
  handleListResponse(response) {
    if (response.data.res_status_code === '0') {
      const content = response.data.res_content || {}
      return {
        success: true,
        data: content.list || [],
        total: content.total || 0,
        summary: content.summary || {}
      }
    } else {
      return {
        success: false,
        data: [],
        total: 0,
        message: response.data.res_message || '获取数据失败'
      }
    }
  },

  // 刷新列表
  async refreshList(loadDataMethod, resetPagination = false) {
    if (resetPagination) {
      this.pagination.current = 1
    }
    await loadDataMethod()
  },

  // 处理行操作
  handleRowAction(action, row, handlers = {}) {
    const handler = handlers[action]
    if (handler) {
      return handler(row)
    } else {
      console.warn(`未找到操作 ${action} 的处理函数`)
    }
  }
}

/**
 * 导出所有辅助函数
 */
export default {
  tableHelpers,
  searchHelpers,
  batchHelpers,
  exportHelpers,
  paginationHelpers,
  listCommonHelpers
}
