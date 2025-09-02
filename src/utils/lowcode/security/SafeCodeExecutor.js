/**
 * @description: 安全代码执行器 - v1.5版本
 * @author: domiyoung
 * @created: 2025-07-16
 * @version: 1.5.0
 * @purpose: 提供安全的JavaScript代码执行环境，防止代码注入和XSS攻击
 */

// import { SecurityValidator } from './SecurityValidator.js' // TODO: File missing, commented out temporarily
// import { PermissionManager } from './PermissionManager.js' // TODO: File missing, commented out temporarily
// import { SecureSandbox } from './SecureSandbox.js' // TODO: File missing, commented out temporarily
// import { getErrorLogger } from './ErrorLogger.js' // TODO: 浏览器依赖，暂时禁用

/**
 * 执行上下文类型定义
 */
export const EXECUTION_CONTEXT_TYPES = {
  SLOT_ACTION: 'slot_action',
  EVENT_HANDLER: 'event_handler',
  VALIDATION: 'validation',
  FORMATTER: 'formatter',
  CONDITION: 'condition',
  TRANSFORMATION: 'transformation'
}

/**
 * 安全级别定义
 */
export const SECURITY_LEVELS = {
  STRICT: 'strict',      // 最严格：只允许基本数据操作
  STANDARD: 'standard',  // 标准：允许常见的业务逻辑
  RELAXED: 'relaxed'     // 宽松：允许更多操作（需要管理员权限）
}

/**
 * 安全代码执行器
 */
export class SafeCodeExecutor {
  constructor(options = {}) {
    this.options = {
      defaultSecurityLevel: SECURITY_LEVELS.STANDARD,
      maxExecutionTime: 5000,
      maxMemoryUsage: 10 * 1024 * 1024, // 10MB
      enableLogging: true,
      enableAudit: true,
      ...options
    }
    
    // 初始化组件
    // TODO: Missing dependencies, commented out temporarily
    // this.securityValidator = new SecurityValidator()
    // this.permissionManager = new PermissionManager()
    // this.secureSandbox = new SecureSandbox()
    // this.errorLogger = getErrorLogger() // TODO: 浏览器依赖，暂时禁用
    this.errorLogger = null
    
    // 执行统计
    this.stats = {
      totalExecutions: 0,
      successfulExecutions: 0,
      blockedExecutions: 0,
      errors: 0,
      averageExecutionTime: 0
    }
    
    // 审计日志
    this.auditLog = []
    
    this.init()
  }
  
  /**
   * 初始化执行器
   */
  init() {
    // 由于依赖缺失，暂时使用简化版本
    // TODO: 预热沙箱环境
    // this.secureSandbox.warmup()
    
    // TODO: 注册默认权限
    // this.registerDefaultPermissions()
    
    console.log('[SafeCodeExecutor] 安全代码执行器初始化完成 (简化版)')
  }

  /**
   * 执行Vue组件内联函数字符串 (简化版)
   * @param {string} code - 要执行的代码
   * @param {Object} vueInstance - Vue组件实例
   * @param {Array} args - 函数参数
   * @returns {any} 执行结果
   */
  executeVueHandler(code, vueInstance, args = []) {
    if (!code || typeof code !== 'string') {
      throw new Error('代码必须是字符串')
    }

    try {
      // 创建安全的Vue上下文
      const safeContext = this.createVueContext(vueInstance)
      
      // 使用Function Constructor + with语句安全执行
      // 注意：arguments需要在函数内部可用
      const wrappedCode = `
        with (context) {
          return (function() {
            // arguments在这里可用
            ${code}
          }).apply(this, args);
        }
      `
      
      const func = new Function('context', 'args', wrappedCode)
      
      // 在Vue实例上下文中执行，传递参数数组
      return func.call(vueInstance, safeContext, args)
      
    } catch (error) {
      console.error('[SafeCodeExecutor] 执行失败:', error)
      throw new Error(`代码执行失败: ${error.message}`)
    }
  }
  
  /**
   * 执行代码
   * @param {string} code - 要执行的代码
   * @param {Object} context - 执行上下文
   * @param {Object} options - 执行选项
   * @returns {Promise<any>} 执行结果
   */
  async execute(code, context = {}, options = {}) {
    const startTime = performance.now()
    const executionId = this.generateExecutionId()
    
    try {
      // 合并选项
      const finalOptions = {
        ...this.options,
        ...options,
        executionId,
        contextType: options.contextType || EXECUTION_CONTEXT_TYPES.EVENT_HANDLER,
        securityLevel: options.securityLevel || this.options.defaultSecurityLevel
      }
      
      // 记录执行开始
      this.logExecution('start', executionId, { code, context, options: finalOptions })
      
      // 第一步：安全验证
      const validationResult = await this.validateCode(code, finalOptions)
      if (!validationResult.isValid) {
        throw new SecurityError('代码安全检查失败', validationResult.errors)
      }
      
      // 第二步：权限检查
      const permissionResult = await this.checkPermissions(code, context, finalOptions)
      if (!permissionResult.hasPermission) {
        throw new SecurityError('权限检查失败', permissionResult.deniedPermissions)
      }
      
      // 第三步：代码预处理
      const processedCode = await this.preprocessCode(code, finalOptions)
      
      // 第四步：安全执行
      const result = await this.executeInSandbox(processedCode, context, finalOptions)
      
      // 记录成功执行
      const executionTime = performance.now() - startTime
      this.recordSuccessExecution(executionId, executionTime)
      
      return result
      
    } catch (error) {
      // 记录执行失败
      this.recordFailedExecution(executionId, error)
      
      // 重新抛出安全异常
      throw error
    }
  }
  
  /**
   * 代码安全验证
   * @param {string} code - 代码
   * @param {Object} options - 选项
   * @returns {Object} 验证结果
   */
  async validateCode(code, options) {
    try {
      // 基础语法检查
      const syntaxResult = this.securityValidator.validateSyntax(code)
      if (!syntaxResult.isValid) {
        return syntaxResult
      }
      
      // 安全模式检查
      const securityResult = this.securityValidator.validateSecurity(code, options.securityLevel)
      if (!securityResult.isValid) {
        return securityResult
      }
      
      // 上下文相关检查
      const contextResult = this.securityValidator.validateContext(code, options.contextType)
      if (!contextResult.isValid) {
        return contextResult
      }
      
      return { isValid: true, errors: [] }
      
    } catch (error) {
      return {
        isValid: false,
        errors: [`代码验证过程出错: ${error.message}`]
      }
    }
  }
  
  /**
   * 权限检查
   * @param {string} code - 代码
   * @param {Object} context - 上下文
   * @param {Object} options - 选项
   * @returns {Object} 权限检查结果
   */
  async checkPermissions(code, context, options) {
    try {
      const requiredPermissions = this.extractRequiredPermissions(code, options.contextType)
      const userPermissions = this.getUserPermissions(context)
      
      return this.permissionManager.checkPermissions(requiredPermissions, userPermissions)
      
    } catch (error) {
      return {
        hasPermission: false,
        deniedPermissions: ['权限检查失败']
      }
    }
  }
  
  /**
   * 代码预处理
   * @param {string} code - 原始代码
   * @param {Object} options - 选项
   * @returns {string} 预处理后的代码
   */
  async preprocessCode(code, options) {
    let processedCode = code
    
    // 添加执行时间限制
    if (options.maxExecutionTime) {
      processedCode = this.addTimeoutWrapper(processedCode, options.maxExecutionTime)
    }
    
    // 添加内存限制检查
    if (options.maxMemoryUsage) {
      processedCode = this.addMemoryLimitCheck(processedCode)
    }
    
    // 添加异常处理
    processedCode = this.addExceptionHandler(processedCode)
    
    return processedCode
  }
  
  /**
   * 在沙箱中执行代码
   * @param {string} code - 预处理后的代码
   * @param {Object} context - 上下文
   * @param {Object} options - 选项
   * @returns {any} 执行结果
   */
  async executeInSandbox(code, context, options) {
    // 创建安全的执行环境
    const safeContext = this.createSafeContext(context, options)
    
    // 在沙箱中执行
    return this.secureSandbox.execute(code, safeContext, {
      timeout: options.maxExecutionTime,
      memoryLimit: options.maxMemoryUsage
    })
  }
  
  /**
   * 创建Vue组件的安全上下文
   * @param {Object} vueInstance - Vue组件实例
   * @returns {Object} 安全上下文
   */
  createVueContext(vueInstance) {
    return {
      // Vue实例的关键属性和方法
      $message: vueInstance.$message,
      $confirm: vueInstance.$confirm,
      $router: vueInstance.$router,
      $route: vueInstance.$route,
      $emit: vueInstance.$emit,
      $refs: vueInstance.$refs,
      
      // 基础JavaScript对象
      Math: Math,
      Date: Date,
      JSON: JSON,
      
      // 工具函数
      console: {
        log: console.log,
        warn: console.warn,
        error: console.error,
        info: console.info
      },
      
      // 屏蔽危险对象
      eval: undefined,
      Function: undefined,
      window: undefined,
      document: undefined,
      localStorage: undefined,
      sessionStorage: undefined,
      location: undefined,
      history: undefined,
      
      // 其他arguments会传递给函数
      arguments: undefined
    }
  }

  /**
   * 创建安全的执行上下文
   * @param {Object} context - 原始上下文
   * @param {Object} options - 选项
   * @returns {Object} 安全上下文
   */
  createSafeContext(context, options) {
    const securityLevel = options.securityLevel
    
    // 基础安全上下文
    const safeContext = {
      // 基本数据类型
      payload: this.sanitizePayload(context.payload || {}),
      
      // 安全的工具函数
      utils: this.getSafeUtils(securityLevel),
      
      // 受限的控制台输出
      console: this.getSafeConsole(securityLevel),
      
      // 基础JavaScript对象
      Math: Math,
      Date: Date,
      JSON: JSON,
      
      // 执行元信息
      $meta: {
        executionId: options.executionId,
        securityLevel: securityLevel,
        contextType: options.contextType,
        timestamp: Date.now()
      }
    }
    
    // 根据安全级别添加更多功能
    if (securityLevel === SECURITY_LEVELS.STANDARD || securityLevel === SECURITY_LEVELS.RELAXED) {
      // 添加Vue相关的安全接口
      if (context.$emit) {
        safeContext.$emit = this.createSafeEmitter(context.$emit)
      }
      
      if (context.$message) {
        safeContext.$message = this.createSafeMessage(context.$message)
      }
      
      if (context.$router && securityLevel === SECURITY_LEVELS.RELAXED) {
        safeContext.$router = this.createSafeRouter(context.$router)
      }
    }
    
    return safeContext
  }
  
  /**
   * 数据净化
   * @param {Object} payload - 原始数据
   * @returns {Object} 净化后的数据
   */
  sanitizePayload(payload) {
    if (!payload || typeof payload !== 'object') {
      return {}
    }
    
    const sanitized = {}
    
    for (const key in payload) {
      if (payload.hasOwnProperty(key)) {
        const value = payload[key]
        
        // 过滤危险属性
        if (this.isDangerousProperty(key)) {
          continue
        }
        
        // 递归净化对象
        if (typeof value === 'object' && value !== null) {
          if (Array.isArray(value)) {
            sanitized[key] = value.map(item => this.sanitizeValue(item))
          } else {
            sanitized[key] = this.sanitizePayload(value)
          }
        } else {
          sanitized[key] = this.sanitizeValue(value)
        }
      }
    }
    
    return sanitized
  }
  
  /**
   * 净化单个值
   * @param {any} value - 原始值
   * @returns {any} 净化后的值
   */
  sanitizeValue(value) {
    if (typeof value === 'string') {
      // 移除潜在的脚本内容
      return value.replace(/<script[\s\S]*?<\/script>/gi, '')
                  .replace(/javascript:/gi, '')
                  .replace(/on\w+\s*=/gi, '')
    }
    
    if (typeof value === 'function') {
      // 不允许传递函数
      return undefined
    }
    
    return value
  }
  
  /**
   * 检查是否为危险属性
   * @param {string} key - 属性名
   * @returns {boolean} 是否危险
   */
  isDangerousProperty(key) {
    const dangerousProps = [
      '__proto__',
      'constructor',
      'prototype',
      'eval',
      'Function',
      'window',
      'document',
      'localStorage',
      'sessionStorage',
      'location',
      'history'
    ]
    
    return dangerousProps.includes(key)
  }
  
  /**
   * 获取安全工具函数
   * @param {string} securityLevel - 安全级别
   * @returns {Object} 工具函数集合
   */
  getSafeUtils(securityLevel) {
    const utils = {
      // 基础工具函数
      isString: (value) => typeof value === 'string',
      isNumber: (value) => typeof value === 'number',
      isBoolean: (value) => typeof value === 'boolean',
      isArray: Array.isArray,
      isObject: (value) => value && typeof value === 'object' && !Array.isArray(value),
      
      // 字符串处理
      trim: (str) => String(str).trim(),
      toLowerCase: (str) => String(str).toLowerCase(),
      toUpperCase: (str) => String(str).toUpperCase(),
      
      // 数组处理
      arrayMap: (arr, fn) => Array.isArray(arr) ? arr.map(fn) : [],
      arrayFilter: (arr, fn) => Array.isArray(arr) ? arr.filter(fn) : [],
      arrayFind: (arr, fn) => Array.isArray(arr) ? arr.find(fn) : undefined,
      
      // 对象处理
      objectKeys: Object.keys,
      objectValues: Object.values,
      objectEntries: Object.entries,
      
      // 数据转换
      parseInt: (value) => parseInt(value, 10),
      parseFloat: parseFloat,
      toString: (value) => String(value),
      
      // 日期处理
      formatDate: (date, format = 'YYYY-MM-DD') => {
        if (!date) return ''
        const d = new Date(date)
        if (isNaN(d.getTime())) return ''
        
        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        
        return format.replace('YYYY', year)
                    .replace('MM', month)
                    .replace('DD', day)
      }
    }
    
    // 根据安全级别添加更多工具
    if (securityLevel === SECURITY_LEVELS.STANDARD || securityLevel === SECURITY_LEVELS.RELAXED) {
      Object.assign(utils, {
        // 正则表达式（受限）
        regexTest: (pattern, str) => {
          try {
            return new RegExp(pattern).test(str)
          } catch (e) {
            return false
          }
        },
        
        // 数值计算
        sum: (arr) => Array.isArray(arr) ? arr.reduce((a, b) => a + b, 0) : 0,
        average: (arr) => Array.isArray(arr) && arr.length > 0 ? arr.reduce((a, b) => a + b, 0) / arr.length : 0,
        max: (arr) => Array.isArray(arr) ? Math.max(...arr) : 0,
        min: (arr) => Array.isArray(arr) ? Math.min(...arr) : 0
      })
    }
    
    return utils
  }
  
  /**
   * 获取安全的控制台对象
   * @param {string} securityLevel - 安全级别
   * @returns {Object} 安全控制台
   */
  getSafeConsole(securityLevel) {
    const safeConsole = {
      log: (...args) => {
        if (this.options.enableLogging) {
          console.log('[SafeCode]', ...args)
        }
      },
      
      info: (...args) => {
        if (this.options.enableLogging) {
          console.info('[SafeCode]', ...args)
        }
      },
      
      warn: (...args) => {
        if (this.options.enableLogging) {
          console.warn('[SafeCode]', ...args)
        }
      }
    }
    
    // 错误日志需要更高权限
    if (securityLevel === SECURITY_LEVELS.STANDARD || securityLevel === SECURITY_LEVELS.RELAXED) {
      safeConsole.error = (...args) => {
        if (this.options.enableLogging) {
          console.error('[SafeCode]', ...args)
        }
      }
    }
    
    return safeConsole
  }
  
  /**
   * 创建安全的事件发射器
   * @param {Function} originalEmit - 原始$emit函数
   * @returns {Function} 安全的发射器
   */
  createSafeEmitter(originalEmit) {
    return (eventName, payload) => {
      // 检查事件名称是否安全
      if (!eventName || typeof eventName !== 'string') {
        throw new Error('事件名称必须是字符串')
      }
      
      // 过滤危险事件
      const dangerousEvents = ['eval', 'script', 'iframe', 'object']
      if (dangerousEvents.some(dangerous => eventName.includes(dangerous))) {
        throw new Error('不允许的事件名称')
      }
      
      // 净化载荷
      const safePayload = this.sanitizePayload(payload)
      
      return originalEmit.call(this, eventName, safePayload)
    }
  }
  
  /**
   * 创建安全的消息提示
   * @param {Object} originalMessage - 原始$message对象
   * @returns {Object} 安全的消息对象
   */
  createSafeMessage(originalMessage) {
    const createSafeMessageMethod = (type) => {
      return (message) => {
        if (typeof message !== 'string') {
          message = String(message)
        }
        
        // 净化消息内容
        const safeMessage = this.sanitizeValue(message)
        
        // 限制消息长度
        const maxLength = 200
        const truncatedMessage = safeMessage.length > maxLength 
          ? safeMessage.substring(0, maxLength) + '...'
          : safeMessage
        
        return originalMessage[type](truncatedMessage)
      }
    }
    
    return {
      success: createSafeMessageMethod('success'),
      info: createSafeMessageMethod('info'),
      warning: createSafeMessageMethod('warning'),
      error: createSafeMessageMethod('error')
    }
  }
  
  /**
   * 创建安全的路由器
   * @param {Object} originalRouter - 原始$router对象
   * @returns {Object} 安全的路由器
   */
  createSafeRouter(originalRouter) {
    return {
      push: (route) => {
        // 验证路由参数
        if (!route || typeof route !== 'object') {
          throw new Error('路由参数必须是对象')
        }
        
        // 只允许内部路由
        if (route.path && route.path.startsWith('http')) {
          throw new Error('不允许外部链接')
        }
        
        // 净化路由参数
        const safeRoute = {
          path: route.path,
          query: this.sanitizePayload(route.query || {}),
          params: this.sanitizePayload(route.params || {})
        }
        
        return originalRouter.push(safeRoute)
      },
      
      replace: (route) => {
        // 同样的安全检查
        if (!route || typeof route !== 'object') {
          throw new Error('路由参数必须是对象')
        }
        
        if (route.path && route.path.startsWith('http')) {
          throw new Error('不允许外部链接')
        }
        
        const safeRoute = {
          path: route.path,
          query: this.sanitizePayload(route.query || {}),
          params: this.sanitizePayload(route.params || {})
        }
        
        return originalRouter.replace(safeRoute)
      }
    }
  }
  
  /**
   * 添加超时包装器
   * @param {string} code - 代码
   * @param {number} timeout - 超时时间
   * @returns {string} 包装后的代码
   */
  addTimeoutWrapper(code, timeout) {
    return `
      (function() {
        const startTime = Date.now();
        const checkTimeout = () => {
          if (Date.now() - startTime > ${timeout}) {
            throw new Error('代码执行超时');
          }
        };
        
        // 在代码中注入超时检查
        const originalSetTimeout = setTimeout;
        const originalSetInterval = setInterval;
        
        // 禁用定时器
        setTimeout = () => { throw new Error('不允许使用setTimeout'); };
        setInterval = () => { throw new Error('不允许使用setInterval'); };
        
        try {
          checkTimeout();
          return (function() {
            ${code}
          })();
        } finally {
          setTimeout = originalSetTimeout;
          setInterval = originalSetInterval;
        }
      })()
    `
  }
  
  /**
   * 添加内存限制检查
   * @param {string} code - 代码
   * @returns {string} 包装后的代码
   */
  addMemoryLimitCheck(code) {
    return `
      (function() {
        const checkMemory = () => {
          if (typeof performance !== 'undefined' && performance.memory) {
            const memoryUsage = performance.memory.usedJSHeapSize;
            if (memoryUsage > ${this.options.maxMemoryUsage}) {
              throw new Error('内存使用超限');
            }
          }
        };
        
        checkMemory();
        const result = (function() {
          ${code}
        })();
        checkMemory();
        
        return result;
      })()
    `
  }
  
  /**
   * 添加异常处理
   * @param {string} code - 代码
   * @returns {string} 包装后的代码
   */
  addExceptionHandler(code) {
    return `
      (function() {
        try {
          return (function() {
            ${code}
          })();
        } catch (error) {
          // 重新抛出经过处理的错误
          if (error.name === 'SecurityError') {
            throw error;
          }
          
          throw new Error('代码执行异常: ' + error.message);
        }
      })()
    `
  }
  
  /**
   * 提取所需权限
   * @param {string} code - 代码
   * @param {string} contextType - 上下文类型
   * @returns {Array} 权限列表
   */
  extractRequiredPermissions(code, contextType) {
    const permissions = []
    
    // 基于代码内容分析权限需求
    if (code.includes('$emit')) {
      permissions.push('event.emit')
    }
    
    if (code.includes('$message')) {
      permissions.push('ui.message')
    }
    
    if (code.includes('$router')) {
      permissions.push('navigation.router')
    }
    
    if (code.includes('localStorage') || code.includes('sessionStorage')) {
      permissions.push('storage.access')
    }
    
    if (code.includes('fetch') || code.includes('XMLHttpRequest')) {
      permissions.push('network.request')
    }
    
    // 基于上下文类型的权限
    switch (contextType) {
      case EXECUTION_CONTEXT_TYPES.SLOT_ACTION:
        permissions.push('ui.slot')
        break
      case EXECUTION_CONTEXT_TYPES.EVENT_HANDLER:
        permissions.push('event.handle')
        break
      case EXECUTION_CONTEXT_TYPES.VALIDATION:
        permissions.push('data.validate')
        break
    }
    
    return permissions
  }
  
  /**
   * 获取用户权限
   * @param {Object} context - 上下文
   * @returns {Array} 用户权限列表
   */
  getUserPermissions(context) {
    // 从上下文中提取用户权限
    const userRole = context.userRole || 'guest'
    const userPermissions = context.userPermissions || []
    
    // 基于角色的默认权限
    const rolePermissions = this.permissionManager.getRolePermissions(userRole)
    
    return [...rolePermissions, ...userPermissions]
  }
  
  /**
   * 注册默认权限
   */
  registerDefaultPermissions() {
    // 注册角色权限
    this.permissionManager.registerRolePermissions('guest', [
      'data.validate',
      'ui.message'
    ])
    
    this.permissionManager.registerRolePermissions('user', [
      'data.validate',
      'ui.message',
      'ui.slot',
      'event.handle'
    ])
    
    this.permissionManager.registerRolePermissions('developer', [
      'data.validate',
      'ui.message',
      'ui.slot',
      'event.handle',
      'event.emit',
      'navigation.router'
    ])
    
    this.permissionManager.registerRolePermissions('admin', [
      'data.validate',
      'ui.message',
      'ui.slot',
      'event.handle',
      'event.emit',
      'navigation.router',
      'storage.access',
      'network.request'
    ])
  }
  
  /**
   * 生成执行ID
   * @returns {string} 执行ID
   */
  generateExecutionId() {
    return 'exec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  }
  
  /**
   * 记录执行日志
   * @param {string} type - 日志类型
   * @param {string} executionId - 执行ID
   * @param {Object} data - 日志数据
   */
  logExecution(type, executionId, data) {
    const logEntry = {
      type,
      executionId,
      timestamp: new Date().toISOString(),
      data
    }
    
    if (this.options.enableAudit) {
      this.auditLog.push(logEntry)
      
      // 限制审计日志大小
      if (this.auditLog.length > 1000) {
        this.auditLog.shift()
      }
    }
    
    if (this.options.enableLogging) {
      console.log(`[SafeCodeExecutor] ${type}:`, logEntry)
    }
  }
  
  /**
   * 记录成功执行
   * @param {string} executionId - 执行ID
   * @param {number} executionTime - 执行时间
   */
  recordSuccessExecution(executionId, executionTime) {
    this.stats.totalExecutions++
    this.stats.successfulExecutions++
    
    // 更新平均执行时间
    this.stats.averageExecutionTime = 
      (this.stats.averageExecutionTime * (this.stats.successfulExecutions - 1) + executionTime) 
      / this.stats.successfulExecutions
    
    this.logExecution('success', executionId, {
      executionTime,
      stats: this.stats
    })
  }
  
  /**
   * 记录失败执行
   * @param {string} executionId - 执行ID
   * @param {Error} error - 错误对象
   */
  recordFailedExecution(executionId, error) {
    this.stats.totalExecutions++
    this.stats.errors++
    
    if (error.name === 'SecurityError') {
      this.stats.blockedExecutions++
    }
    
    this.logExecution('error', executionId, {
      error: error.message,
      errorType: error.name,
      stats: this.stats
    })
    
    // 记录到错误日志
    if (this.errorLogger) {
      this.errorLogger.logError({
        message: `代码执行失败: ${error.message}`,
        error: error,
        executionId: executionId,
        component: 'SafeCodeExecutor'
      })
    }
  }
  
  /**
   * 获取执行统计
   * @returns {Object} 统计信息
   */
  getStats() {
    return {
      ...this.stats,
      successRate: this.stats.totalExecutions > 0 
        ? (this.stats.successfulExecutions / this.stats.totalExecutions * 100).toFixed(2) + '%'
        : '0%',
      blockRate: this.stats.totalExecutions > 0 
        ? (this.stats.blockedExecutions / this.stats.totalExecutions * 100).toFixed(2) + '%'
        : '0%'
    }
  }
  
  /**
   * 获取审计日志
   * @param {Object} filter - 过滤条件
   * @returns {Array} 审计日志
   */
  getAuditLog(filter = {}) {
    let logs = this.auditLog
    
    if (filter.type) {
      logs = logs.filter(log => log.type === filter.type)
    }
    
    if (filter.startTime) {
      logs = logs.filter(log => new Date(log.timestamp) >= new Date(filter.startTime))
    }
    
    if (filter.endTime) {
      logs = logs.filter(log => new Date(log.timestamp) <= new Date(filter.endTime))
    }
    
    return logs
  }
  
  /**
   * 清理审计日志
   */
  clearAuditLog() {
    this.auditLog = []
    console.log('[SafeCodeExecutor] 审计日志已清理')
  }
  
  /**
   * 销毁执行器
   */
  destroy() {
    this.secureSandbox.destroy()
    this.auditLog = []
    this.stats = {
      totalExecutions: 0,
      successfulExecutions: 0,
      blockedExecutions: 0,
      errors: 0,
      averageExecutionTime: 0
    }
    
    console.log('[SafeCodeExecutor] 执行器已销毁')
  }
}

/**
 * 安全错误类
 */
export class SecurityError extends Error {
  constructor(message, details = []) {
    super(message)
    this.name = 'SecurityError'
    this.details = details
  }
}

/**
 * 创建安全代码执行器实例
 * @param {Object} options - 配置选项
 * @returns {SafeCodeExecutor} 执行器实例
 */
export const createSafeCodeExecutor = (options) => {
  return new SafeCodeExecutor(options)
}

// 单例实例
export const safeCodeExecutor = new SafeCodeExecutor()

// 默认导出
export default SafeCodeExecutor