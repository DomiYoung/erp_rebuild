/**
 * CommonForm 工具函数集合
 * 将原本在组件中的大量方法抽取到此处，减少主组件体积
 */

/**
 * 插槽相关辅助函数
 */
export const slotHelpers = {
  // 判断插槽是否存在
  hasSlot(vm, slotName) {
    // 检查父组件是否传递了该插槽
    return !!(vm.$slots[slotName] || vm.$scopedSlots[slotName])
  },

  // 判断JSON配置中是否定义了插槽
  hasJsonSlot(configData, slotName) {
    const slotConfigs = (configData && configData.slotConfigs && configData.slotConfigs.form) || {}
    return !!(slotConfigs[slotName] || (slotConfigs.custom && slotConfigs.custom[slotName]))
  },

  // 获取JSON插槽配置
  getJsonSlotConfig(configData, slotName) {
    const slotConfigs = (configData && configData.slotConfigs && configData.slotConfigs.form) || {}
    return slotConfigs[slotName] || (slotConfigs.custom && slotConfigs.custom[slotName]) || null
  },

  // 判断是否应该渲染插槽（父组件插槽或JSON配置插槽）
  shouldRenderSlot(vm, configData, slotName) {
    return slotHelpers.hasSlot(vm, slotName) || slotHelpers.hasJsonSlot(configData, slotName)
  }
}

/**
 * 表单验证辅助函数
 */
export const validationHelpers = {
  // 验证必填字段
  validateRequired(formValue, requiredFields) {
    const errors = []
    requiredFields.forEach(field => {
      if (!formValue[field.key] && formValue[field.key] !== 0) {
        errors.push({
          field: field.key,
          message: field.message || `${field.label}不能为空`
        })
      }
    })
    return errors
  },

  // 验证数字范围
  validateNumberRange(value, min, max, fieldName) {
    if (value < min || value > max) {
      return `${fieldName}必须在${min}到${max}之间`
    }
    return null
  },

  // 验证邮箱格式
  validateEmail(email) {
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailReg.test(email)
  },

  // 验证手机号
  validatePhone(phone) {
    const phoneReg = /^1[3-9]\d{9}$/
    return phoneReg.test(phone)
  }
}

/**
 * 数据处理辅助函数
 */
export const dataHelpers = {
  // 深拷贝对象
  deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj
    if (obj instanceof Date) return new Date(obj.getTime())
    if (obj instanceof Array) {
      return obj.map(item => dataHelpers.deepClone(item))
    }
    if (obj instanceof Object) {
      const clonedObj = {}
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          clonedObj[key] = dataHelpers.deepClone(obj[key])
        }
      }
      return clonedObj
    }
  },

  // 格式化日期
  formatDate(date, format = 'YYYY-MM-DD') {
    if (!date) return ''
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    const seconds = String(d.getSeconds()).padStart(2, '0')

    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds)
  },

  // 格式化金额
  formatMoney(amount, decimals = 2) {
    if (typeof amount !== 'number') {
      amount = parseFloat(amount) || 0
    }
    return amount.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  },

  // 清理空值
  cleanEmptyValues(obj) {
    const cleaned = {}
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const value = obj[key]
        if (value !== null && value !== undefined && value !== '') {
          cleaned[key] = value
        }
      }
    }
    return cleaned
  }
}

/**
 * API请求辅助函数
 */
export const apiHelpers = {
  // 处理API响应
  handleResponse(response, successMessage = '操作成功', errorMessage = '操作失败') {
    if (response.data.res_status_code === '0') {
      return {
        success: true,
        data: response.data.res_content,
        message: successMessage
      }
    } else {
      return {
        success: false,
        data: null,
        message: response.data.res_message || errorMessage
      }
    }
  },

  // 构建请求参数
  buildRequestParams(baseParams, additionalParams = {}) {
    return {
      ...baseParams,
      ...additionalParams,
      timestamp: new Date().getTime()
    }
  },

  // 处理分页参数
  buildPaginationParams(page = 1, pageSize = 20, sortField = null, sortOrder = 'asc') {
    const params = {
      page,
      page_size: pageSize
    }
    if (sortField) {
      params.sort_field = sortField
      params.sort_order = sortOrder
    }
    return params
  }
}

/**
 * 事件处理辅助函数
 */
export const eventHelpers = {
  // 防抖函数
  debounce(func, wait = 300) {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  },

  // 节流函数
  throttle(func, limit = 300) {
    let inThrottle
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args)
        inThrottle = true
        setTimeout(() => {
          inThrottle = false
        }, limit)
      }
    }
  },

  // 处理插槽事件
  handleSlotEvent(vm, eventData) {
    // 转发插槽事件到父组件
    vm.$emit('slot-event', eventData)

    // 根据事件类型执行特定操作
    const eventHandlers = {
      'save': () => vm.onSubmit && vm.onSubmit(),
      'saveAndSubmit': () => vm.onSaveAndSubmitCheck && vm.onSaveAndSubmitCheck(),
      'submit': () => vm.onSubmitCheck && vm.onSubmitCheck(),
      'back': () => vm.closeCurrentPage && vm.closeCurrentPage(),
      'refresh': () => vm.getDetail && vm.getDetail(vm.detailId),
      'print': () => vm.handlePrint && vm.handlePrint(),
      'export': () => vm.handleExport && vm.handleExport()
    }

    const handler = eventHandlers[eventData.eventName]
    if (handler) {
      handler()
    }
  }
}

/**
 * 权限辅助函数
 */
export const permissionHelpers = {
  // 检查权限
  checkPermission(permissions, requiredPermission) {
    if (!permissions || !requiredPermission) return false
    return permissions.includes(requiredPermission)
  },

  // 检查多个权限（任一满足）
  checkAnyPermission(permissions, requiredPermissions) {
    if (!permissions || !requiredPermissions || !requiredPermissions.length) return false
    return requiredPermissions.some(perm => permissions.includes(perm))
  },

  // 检查多个权限（全部满足）
  checkAllPermissions(permissions, requiredPermissions) {
    if (!permissions || !requiredPermissions || !requiredPermissions.length) return false
    return requiredPermissions.every(perm => permissions.includes(perm))
  },

  // 根据权限过滤按钮列表
  filterButtonsByPermission(buttons, permissions) {
    return buttons.filter(button => {
      if (!button.permission) return true
      return permissionHelpers.checkPermission(permissions, button.permission)
    })
  }
}

/**
 * 导出所有辅助函数
 */
export default {
  slotHelpers,
  validationHelpers,
  dataHelpers,
  apiHelpers,
  eventHelpers,
  permissionHelpers
}
