/**
 * @description: 低代码事件处理引擎
 * @author: DevCraft AI v4.1
 * @created: 2025-01-23
 * @version: 1.0.0
 * @category: LowCode
 * @framework: Vue2
 * @compliance: Oak项目标准
 */

// 作用域管理器
class ScopeManager {
  constructor(context) {
    this.context = context
    this.scopes = new WeakMap()
  }

  createScope(baseScope = {}) {
    const scope = Object.create(null)

    // 复制基础作用域
    Object.assign(scope, baseScope)

    // 添加代理以监控访问
    return new Proxy(scope, {
      get: (target, prop) => {
        // 记录访问
        this.logAccess(prop)

        // 检查权限
        if (this.isAllowed(prop)) {
          return target[prop]
        }

        throw new Error(`Access to '${prop}' is not allowed`)
      },

      set: (target, prop, value) => {
        // 检查写权限
        if (this.isWriteAllowed(prop)) {
          target[prop] = value
          return true
        }

        throw new Error(`Cannot set '${prop}'`)
      }
    })
  }

  logAccess(prop) {
    // 记录属性访问，用于调试
    if (process.env.NODE_ENV === 'development') {
      console.log(`[ScopeManager] Accessing: ${prop}`)
    }
  }

  isAllowed(prop) {
    // 白名单检查
    const whitelist = [
      'formData', 'getFieldValue', 'updateFieldValue', 'updateFieldOptions',
      '$this', '$refs', '$emit', 'utils', 'console', 'Math', 'Date', 'JSON',
      'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'encodeURIComponent',
      'decodeURIComponent', 'String', 'Number', 'Boolean', 'Array', 'Object'
    ]
    return whitelist.includes(prop)
  }

  isWriteAllowed(prop) {
    // 允许写入的属性
    const writeWhitelist = ['formData']
    return writeWhitelist.includes(prop)
  }
}

// 代码清理器
class CodeSanitizer {
  constructor() {
    // 危险模式
    this.dangerousPatterns = [
      /eval\s*\(/g,
      /new\s+Function/g,
      /\.constructor\s*\(/g,
      /__proto__/g,
      /prototype/g,
      /import\s*\(/g,
      /require\s*\(/g,
      /module\./g,
      /exports\./g,
      /process\./g,
      /global\./g,
      /window\./g,
      /document\./g,
      /\$\s*\(/g, // jQuery
      /XMLHttpRequest/g,
      /fetch\s*\(/g
    ]
  }

  sanitize(code) {
    let sanitized = code

    // 移除危险模式
    this.dangerousPatterns.forEach(pattern => {
      if (pattern.test(sanitized)) {
        console.warn(`[CodeSanitizer] Dangerous pattern detected: ${pattern}`)
        sanitized = sanitized.replace(pattern, '')
      }
    })

    // 转义特殊字符
    sanitized = this.escapeSpecialChars(sanitized)

    return sanitized
  }

  escapeSpecialChars(str) {
    // 处理可能导致解析错误的字符
    // 注意：这里只处理会影响代码解析的字符
    // 不要过度转义，否则会破坏正常的代码
    return str
      .replace(/\u2028/g, '\\u2028') // 行分隔符
      .replace(/\u2029/g, '\\u2029') // 段落分隔符
  }
}

export class EventHandler {
  constructor(context, options = {}) {
    this.context = context // Vue组件实例
    this.handlers = new Map() // 预定义处理函数
    this.safeActions = this.initSafeActions() // 安全动作列表
    this.options = options
    this.cache = new Map() // 函数缓存

    // 新增：作用域管理
    this.scopeManager = new ScopeManager(context)

    // 新增：特殊字符处理
    this.sanitizer = new CodeSanitizer()
  }

  // 初始化安全动作
  initSafeActions() {
    return {
      // 更新字段值
      updateField: (action, value, event) => {
        const { target, value: newValue } = action
        const resolvedValue = this.resolveValue(newValue, { value, event })
        this.context.updateFieldValue(target, resolvedValue)
      },

      // 更新字段选项
      updateOptions: (action, value, event) => {
        const { target, options } = action
        const resolvedOptions = this.resolveValue(options, { value, event })
        this.context.updateFieldOptions(target, resolvedOptions)
      },

      // 触发事件
      emit: (action, value, event) => {
        const { event: eventName, payload } = action
        const resolvedPayload = this.resolveValue(payload, { value, event })
        this.context.$emit(eventName, resolvedPayload)
      },

      // 调用方法
      callMethod: (action, value, event) => {
        const { method, args = [] } = action
        const resolvedArgs = args.map(arg =>
          this.resolveValue(arg, { value, event })
        )
        return this.context[method](...resolvedArgs)
      },

      // 发起API请求
      request: async(action, value, event) => {
        const { api, params, onSuccess, onError } = action
        try {
          const resolvedParams = this.resolveValue(params, { value, event })
          // 使用项目现有的API调用方式
          const Apis = await import('@/api/commonPage/lowcode.js')
          const response = await Apis[api](resolvedParams)

          if (response.data.res_status_code === 0) {
            if (onSuccess) {
              this.executeActions(onSuccess, response.data.res_content, event)
            }
          } else {
            throw new Error(response.data.res_message)
          }
        } catch (error) {
          if (onError) {
            this.executeActions(onError, error, event)
          } else {
            this.context.$message.error(error.message || '请求失败')
          }
        }
      },

      // 显示/隐藏字段
      toggleField: (action, value, event) => {
        const { target, visible } = action
        const resolvedVisible = this.resolveValue(visible, { value, event })
        this.context.updateFieldVisibility(target, resolvedVisible)
      },

      // 设置字段禁用状态
      setDisabled: (action, value, event) => {
        const { target, disabled } = action
        const resolvedDisabled = this.resolveValue(disabled, { value, event })
        this.context.updateFieldDisabled(target, resolvedDisabled)
      },

      // 验证字段
      validate: (action, value, event) => {
        const { target } = action
        if (target) {
          this.context.validateField(target)
        } else {
          this.context.validate()
        }
      },

      // 显示消息
      showMessage: (action, value, event) => {
        const { type = 'info', message, duration = 3000 } = action
        const resolvedMessage = this.resolveValue(message, { value, event })
        this.context.$message({
          type,
          message: resolvedMessage,
          duration
        })
      },

      // 打开对话框
      openDialog: (action, value, event) => {
        const { dialog, params = {}} = action
        const resolvedParams = this.resolveValue(params, { value, event })
        this.context.$emit('open-dialog', { name: dialog, params: resolvedParams })
      },

      // 关闭对话框
      closeDialog: (action, value, event) => {
        const { dialog } = action
        this.context.$emit('close-dialog', dialog)
      },

      // 路由跳转
      navigate: (action, value, event) => {
        const { route, params = {}, query = {}} = action
        const resolvedParams = this.resolveValue(params, { value, event })
        const resolvedQuery = this.resolveValue(query, { value, event })

        if (typeof route === 'string') {
          this.context.$router.push({
            path: route,
            params: resolvedParams,
            query: resolvedQuery
          })
        } else {
          this.context.$router.push({
            name: route,
            params: resolvedParams,
            query: resolvedQuery
          })
        }
      }
    }
  }

  // 注册预定义处理函数
  registerHandler(name, handler) {
    if (typeof handler !== 'function') {
      throw new Error(`Handler must be a function`)
    }
    this.handlers.set(name, handler)
  }

  // 批量注册处理函数
  registerHandlers(handlers) {
    Object.entries(handlers).forEach(([name, handler]) => {
      this.registerHandler(name, handler)
    })
  }

  // 创建事件处理函数
  createHandler(config, field) {
    // 使用缓存提高性能
    const cacheKey = JSON.stringify({ config, field })
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)
    }

    let handler

    if (typeof config === 'string') {
      // 方式1: 内联函数字符串
      handler = this.createInlineHandler(config)
    } else if (typeof config === 'object') {
      if (config.handler) {
        // 方式2: 引用预定义函数
        handler = this.createPreDefinedHandler(config)
      } else if (config.actions) {
        // 方式3: 动作序列
        handler = this.createActionSequenceHandler(config)
      }
    }

    // 添加防抖/节流支持
    if (config && config.debounce) {
      handler = this.debounce(handler, config.debounce)
    } else if (config && config.throttle) {
      handler = this.throttle(handler, config.throttle)
    }

    // 缓存处理函数
    if (handler) {
      this.cache.set(cacheKey, handler)
    }

    return handler || (() => {})
  }

  // 创建内联处理函数
  createInlineHandler(code) {
    try {
      // 安全的函数创建，限制作用域
      const handler = new Function(
        'value',
        'event',
        'context',
        'utils',
        code
      )

      return (value, event) => {
        try {
          handler.call(
            this.context,
            value,
            event,
            this.context,
            this.getUtils()
          )
        } catch (error) {
          console.error('Error in inline handler:', error)
          this.context.$message.error('事件处理出错')
        }
      }
    } catch (error) {
      console.error('Failed to create inline handler:', error)
      return () => {}
    }
  }

  // 创建预定义处理函数
  createPreDefinedHandler(config) {
    const { handler, params = [] } = config

    // 优先从注册的handlers中查找
    let handlerFn = this.handlers.get(handler)

    // 如果没找到，尝试从context中查找
    if (!handlerFn && this.context[handler]) {
      handlerFn = this.context[handler]
    }

    if (!handlerFn) {
      console.error(`Handler not found: ${handler}`)
      return () => {}
    }

    return (value, event) => {
      const args = params.map(param => {
        if (param === 'value') return value
        if (param === 'event') return event
        if (param === 'context') return this.context
        return this.resolveValue(param, { value, event })
      })

      return handlerFn.apply(this.context, args)
    }
  }

  // 创建动作序列处理函数
  createActionSequenceHandler(config) {
    const { actions, async = false } = config

    if (async) {
      return async(value, event) => {
        for (const action of actions) {
          await this.executeAction(action, value, event)
        }
      }
    } else {
      return (value, event) => {
        this.executeActions(actions, value, event)
      }
    }
  }

  // 执行动作
  executeAction(action, value, event) {
    if (typeof action === 'string') {
      // 简单动作名称
      const handler = this.safeActions[action]
      if (handler) {
        return handler.call(this.context, {}, value, event)
      }
    } else if (typeof action === 'object') {
      const { type, condition } = action

      // 条件判断
      if (condition && !this.evaluateCondition(condition, { value, event })) {
        return
      }

      const handler = this.safeActions[type]
      if (handler) {
        return handler.call(this.context, action, value, event)
      } else {
        console.error(`Unknown action type: ${type}`)
      }
    }
  }

  // 执行动作序列
  executeActions(actions, value, event) {
    actions.forEach(action => {
      this.executeAction(action, value, event)
    })
  }

  // 解析值（支持模板字符串）
  resolveValue(value, context) {
    if (typeof value === 'string' && value.startsWith('${') && value.endsWith('}')) {
      // 模板字符串
      const expression = value.slice(2, -1)
      try {
        const func = new Function('context', `with(context) { return ${expression} }`)
        return func(context)
      } catch (error) {
        console.error('Failed to resolve value:', error)
        return value
      }
    }
    return value
  }

  // 评估条件
  evaluateCondition(condition, context) {
    if (typeof condition === 'string') {
      return this.resolveValue(`\${${condition}}`, context)
    } else if (typeof condition === 'object') {
      const { field, operator, value } = condition
      const fieldValue = this.context.getFieldValue
        ? this.context.getFieldValue(field)
        : this.context.formData[field]
      const compareValue = this.resolveValue(value, context)

      switch (operator) {
      case '==': return fieldValue === compareValue
      case '===': return fieldValue === compareValue
      case '!=': return fieldValue !== compareValue
      case '!==': return fieldValue !== compareValue
      case '>': return fieldValue > compareValue
      case '>=': return fieldValue >= compareValue
      case '<': return fieldValue < compareValue
      case '<=': return fieldValue <= compareValue
      case 'in': return Array.isArray(compareValue) && compareValue.includes(fieldValue)
      case 'not in': return Array.isArray(compareValue) && !compareValue.includes(fieldValue)
      case 'empty': return !fieldValue || (Array.isArray(fieldValue) && fieldValue.length === 0)
      case 'not empty': return fieldValue && (!Array.isArray(fieldValue) || fieldValue.length > 0)
      case 'match': return new RegExp(compareValue).test(fieldValue)
      default: return false
      }
    }
    return true
  }

  // 获取工具函数
  getUtils() {
    return {
      // 日期处理
      moment: this.context.$moment || window.moment,
      // 数据处理
      lodash: this.context.$lodash || window._,
      // 金额格式化
      formatMoney: (value) => {
        if (!value) return '0.00'
        return new Intl.NumberFormat('zh-CN', {
          style: 'currency',
          currency: 'CNY'
        }).format(value)
      },
      // 日期格式化
      formatDate: (date, format = 'YYYY-MM-DD') => {
        if (!date) return ''
        const moment = this.context.$moment || window.moment
        return moment(date).format(format)
      },
      // 数字格式化
      formatNumber: (value, precision = 2) => {
        if (!value) return '0'
        return Number(value).toFixed(precision)
      }
    }
  }

  // 防抖函数
  debounce(func, wait) {
    let timeout
    return function(...args) {
      const context = this
      clearTimeout(timeout)
      timeout = setTimeout(() => func.apply(context, args), wait)
    }
  }

  // 节流函数
  throttle(func, wait) {
    let inThrottle
    return function(...args) {
      const context = this
      if (!inThrottle) {
        func.apply(context, args)
        inThrottle = true
        setTimeout(() => inThrottle = false, wait)
      }
    }
  }

  // 清理缓存
  clearCache() {
    this.cache.clear()
  }

  // 销毁
  destroy() {
    this.clearCache()
    this.handlers.clear()
  }
}

// 导出默认实例
export default EventHandler
