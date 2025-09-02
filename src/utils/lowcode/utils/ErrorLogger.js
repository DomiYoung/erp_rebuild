/**
 * ErrorLogger - 错误日志收集系统
 *
 * 为Oak低代码平台v1.5提供企业级错误追踪能力：
 * - 多层次错误日志收集
 * - 智能错误分析和分类
 * - 错误趋势监控
 * - 自动错误报告
 *
 * @author AI工程总监v5.0
 * @created 2025-01-15
 * @version 1.5.0
 */

import { getErrorBoundaryManager } from './ErrorBoundary.js'

/**
 * 错误日志管理器
 */
export class ErrorLogger {
  constructor(options = {}) {
    this.options = {
      // 存储配置
      maxLogSize: 1000,
      maxStorageSize: 10000,
      enableLocalStorage: true,
      enableSessionStorage: true,
      enableConsoleLog: process.env.NODE_ENV === 'development',

      // 上报配置
      enableRemoteReporting: false,
      reportingEndpoint: null,
      reportingInterval: 30000, // 30秒
      batchSize: 50,

      // 过滤配置
      logLevels: ['error', 'warn', 'info'],
      ignoredErrors: [],
      ignoredComponents: [],

      // 分析配置
      enableTrendAnalysis: true,
      enablePerformanceCorrelation: true,
      enableUserBehaviorTracking: false,

      ...options
    }

    // 日志存储
    this.logs = []
    this.remoteQueue = []

    // 统计信息
    this.stats = {
      totalLogs: 0,
      errorsByLevel: new Map(),
      errorsByComponent: new Map(),
      errorsByType: new Map(),
      errorsByTime: new Map(),
      sessionStats: {
        sessionId: this.generateSessionId(),
        startTime: Date.now(),
        errorCount: 0,
        warningCount: 0,
        infoCount: 0
      }
    }

    // 性能监控
    this.performanceBuffer = []
    this.memoryStats = []

    // 用户行为追踪
    this.userActions = []

    // 初始化
    this.initialize()
  }

  /**
   * 初始化日志系统
   */
  initialize() {
    // 从存储中恢复日志
    this.loadFromStorage()

    // 监听错误边界事件
    this.attachErrorBoundaryListeners()

    // 监听全局错误
    this.attachGlobalErrorListeners()

    // 启动定时任务
    this.startPeriodicTasks()

    // 页面卸载时保存数据
    this.attachUnloadListeners()

    console.log('[ErrorLogger] 错误日志系统已初始化')
  }

  /**
   * 记录错误日志
   * @param {String} level - 日志级别 (error/warn/info)
   * @param {Object} errorInfo - 错误信息
   * @param {Object} context - 上下文信息
   */
  log(level, errorInfo, context = {}) {
    if (!this.options.logLevels.includes(level)) {
      return
    }

    // 检查是否应该忽略此错误
    if (this.shouldIgnoreError(errorInfo, context)) {
      return
    }

    const logEntry = this.createLogEntry(level, errorInfo, context)

    // 添加到内存日志
    this.addToMemoryLog(logEntry)

    // 更新统计信息
    this.updateStats(logEntry)

    // 保存到本地存储
    this.saveToStorage(logEntry)

    // 添加到远程上报队列
    if (this.options.enableRemoteReporting) {
      this.addToRemoteQueue(logEntry)
    }

    // 控制台输出（开发环境）
    if (this.options.enableConsoleLog) {
      this.outputToConsole(logEntry)
    }

    // 触发分析
    if (this.options.enableTrendAnalysis) {
      this.analyzeErrorTrends(logEntry)
    }
  }

  /**
   * 创建日志条目
   */
  createLogEntry(level, errorInfo, context) {
    const timestamp = Date.now()

    return {
      id: this.generateLogId(),
      timestamp,
      level,
      sessionId: this.stats.sessionStats.sessionId,

      // 错误信息
      error: {
        message: errorInfo.message || (errorInfo.error && errorInfo.error.message) || 'Unknown error',
        stack: errorInfo.stack || (errorInfo.error && errorInfo.error.stack) || null,
        type: errorInfo.type || this.classifyError(errorInfo),
        code: errorInfo.code || null
      },

      // 组件信息
      component: {
        name: errorInfo.component || context.component || 'Unknown',
        boundaryId: errorInfo.boundaryId || context.boundaryId || null,
        props: context.props || null,
        state: context.state || null
      },

      // 环境信息
      environment: {
        userAgent: navigator.userAgent,
        url: window.location.href,
        referrer: document.referrer,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        },
        screen: {
          width: screen.width,
          height: screen.height
        }
      },

      // 性能信息
      performance: this.getCurrentPerformanceMetrics(),

      // 用户行为
      userContext: this.getUserContextSnapshot(),

      // 扩展信息
      extra: {
        ...context.extra,
        errorId: errorInfo.errorId,
        retryAttempts: errorInfo.retryAttempts || 0,
        recoveryStrategy: errorInfo.recoveryStrategy || null
      }
    }
  }

  /**
   * 检查是否应该忽略错误
   */
  shouldIgnoreError(errorInfo, context) {
    const errorMessage = errorInfo.message || (errorInfo.error && errorInfo.error.message) || ''
    const componentName = errorInfo.component || context.component || ''

    // 检查忽略的错误消息
    for (const ignored of this.options.ignoredErrors) {
      if (errorMessage.includes(ignored)) {
        return true
      }
    }

    // 检查忽略的组件
    for (const ignored of this.options.ignoredComponents) {
      if (componentName.includes(ignored)) {
        return true
      }
    }

    return false
  }

  /**
   * 添加到内存日志
   */
  addToMemoryLog(logEntry) {
    this.logs.push(logEntry)

    // 限制内存日志大小
    if (this.logs.length > this.options.maxLogSize) {
      this.logs = this.logs.slice(-this.options.maxLogSize)
    }
  }

  /**
   * 更新统计信息
   */
  updateStats(logEntry) {
    this.stats.totalLogs++

    // 按级别统计
    const levelCount = this.stats.errorsByLevel.get(logEntry.level) || 0
    this.stats.errorsByLevel.set(logEntry.level, levelCount + 1)

    // 按组件统计
    const componentCount = this.stats.errorsByComponent.get(logEntry.component.name) || 0
    this.stats.errorsByComponent.set(logEntry.component.name, componentCount + 1)

    // 按类型统计
    const typeCount = this.stats.errorsByType.get(logEntry.error.type) || 0
    this.stats.errorsByType.set(logEntry.error.type, typeCount + 1)

    // 按时间统计（小时粒度）
    const hourKey = new Date(logEntry.timestamp).toISOString().slice(0, 13)
    const timeCount = this.stats.errorsByTime.get(hourKey) || 0
    this.stats.errorsByTime.set(hourKey, timeCount + 1)

    // 会话统计
    switch (logEntry.level) {
    case 'error':
      this.stats.sessionStats.errorCount++
      break
    case 'warn':
      this.stats.sessionStats.warningCount++
      break
    case 'info':
      this.stats.sessionStats.infoCount++
      break
    }
  }

  /**
   * 错误分类
   */
  classifyError(errorInfo) {
    const message = (errorInfo.message || (errorInfo.error && errorInfo.error.message) || '').toLowerCase()

    if (message.includes('network') || message.includes('fetch') || message.includes('ajax')) {
      return 'network-error'
    }
    if (message.includes('syntax') || message.includes('unexpected token')) {
      return 'syntax-error'
    }
    if (message.includes('reference') || message.includes('not defined')) {
      return 'reference-error'
    }
    if (message.includes('type') || message.includes('not a function')) {
      return 'type-error'
    }
    if (message.includes('render') || message.includes('component')) {
      return 'render-error'
    }
    if (message.includes('validation') || message.includes('invalid')) {
      return 'validation-error'
    }

    return 'unknown-error'
  }

  /**
   * 获取当前性能指标
   */
  getCurrentPerformanceMetrics() {
    if (!window.performance) return null

    const now = performance.now()
    const memory = performance.memory || {}

    return {
      timestamp: now,
      memory: {
        used: memory.usedJSHeapSize || 0,
        total: memory.totalJSHeapSize || 0,
        limit: memory.jsHeapSizeLimit || 0
      },
      timing: this.getPerformanceTiming(),
      fps: this.getCurrentFPS(),
      loadTime: now
    }
  }

  /**
   * 获取性能时间
   */
  getPerformanceTiming() {
    if (!window.performance || !window.performance.timing) return null

    const timing = performance.timing
    const navigationStart = timing.navigationStart

    return {
      dns: timing.domainLookupEnd - timing.domainLookupStart,
      tcp: timing.connectEnd - timing.connectStart,
      request: timing.responseEnd - timing.requestStart,
      response: timing.responseEnd - timing.responseStart,
      dom: timing.domContentLoadedEventEnd - timing.domContentLoadedEventStart,
      load: timing.loadEventEnd - timing.loadEventStart,
      total: timing.loadEventEnd - navigationStart
    }
  }

  /**
   * 获取当前FPS
   */
  getCurrentFPS() {
    // 简化的FPS计算
    return this.lastFPS || 60
  }

  /**
   * 获取用户上下文快照
   */
  getUserContextSnapshot() {
    return {
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      cookieEnabled: navigator.cookieEnabled,
      onlineStatus: navigator.onLine,
      timestamp: Date.now(),
      recentActions: this.userActions.slice(-10) // 最近10个用户操作
    }
  }

  /**
   * 监听错误边界事件
   */
  attachErrorBoundaryListeners() {
    const errorBoundaryManager = getErrorBoundaryManager()

    errorBoundaryManager.on('error', (errorInfo) => {
      this.log('error', errorInfo, {
        source: 'error-boundary',
        boundaryId: errorInfo.boundaryId
      })
    })

    errorBoundaryManager.on('recovered', (recoveryInfo) => {
      this.log('info', {
        message: '错误恢复成功',
        type: 'recovery-success',
        recoveryStrategy: recoveryInfo.recovery.strategy
      }, {
        source: 'error-boundary',
        boundaryId: recoveryInfo.boundaryId
      })
    })

    errorBoundaryManager.on('fallback', (fallbackInfo) => {
      this.log('warn', {
        message: '组件降级',
        type: 'component-fallback',
        originalError: fallbackInfo.error
      }, {
        source: 'error-boundary',
        boundaryId: fallbackInfo.boundaryId
      })
    })
  }

  /**
   * 监听全局错误
   */
  attachGlobalErrorListeners() {
    // JavaScript错误
    window.addEventListener('error', (event) => {
      this.log('error', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        error: event.error,
        type: 'javascript-error'
      }, {
        source: 'global-error-handler'
      })
    })

    // Promise拒绝
    window.addEventListener('unhandledrejection', (event) => {
      this.log('error', {
        message: (event.reason && event.reason.message) || 'Unhandled Promise Rejection',
        error: event.reason,
        type: 'promise-rejection'
      }, {
        source: 'unhandled-rejection'
      })
    })

    // 资源加载错误
    window.addEventListener('error', (event) => {
      if (event.target !== window) {
        this.log('error', {
          message: `Resource load failed: ${event.target.src || event.target.href}`,
          type: 'resource-error',
          tagName: event.target.tagName,
          src: event.target.src || event.target.href
        }, {
          source: 'resource-error'
        })
      }
    }, true)
  }

  /**
   * 用户行为追踪
   */
  trackUserAction(action, data = {}) {
    if (!this.options.enableUserBehaviorTracking) return

    const actionEntry = {
      timestamp: Date.now(),
      action,
      data,
      url: window.location.href,
      sessionId: this.stats.sessionStats.sessionId
    }

    this.userActions.push(actionEntry)

    // 限制用户行为记录数量
    if (this.userActions.length > 100) {
      this.userActions = this.userActions.slice(-100)
    }
  }

  /**
   * 错误趋势分析
   */
  analyzeErrorTrends(logEntry) {
    // 计算错误频率
    const recentErrors = this.logs.filter(log =>
      log.timestamp > Date.now() - 5 * 60 * 1000 && // 最近5分钟
      log.level === 'error'
    )

    // 检测错误激增
    if (recentErrors.length > 10) {
      this.log('warn', {
        message: '检测到错误激增',
        type: 'error-spike',
        errorCount: recentErrors.length,
        timeWindow: '5分钟'
      }, {
        source: 'trend-analysis'
      })
    }

    // 检测重复错误
    const duplicateErrors = this.logs.filter(log =>
      log.error.message === logEntry.error.message &&
      log.component.name === logEntry.component.name &&
      log.timestamp > Date.now() - 60 * 1000 // 最近1分钟
    )

    if (duplicateErrors.length > 3) {
      this.log('warn', {
        message: '检测到重复错误',
        type: 'duplicate-error',
        originalError: logEntry.error.message,
        component: logEntry.component.name,
        count: duplicateErrors.length
      }, {
        source: 'trend-analysis'
      })
    }
  }

  /**
   * 保存到本地存储
   */
  saveToStorage(logEntry) {
    try {
      if (this.options.enableLocalStorage) {
        const existingLogs = JSON.parse(localStorage.getItem('oak_error_logs') || '[]')
        existingLogs.push(logEntry)

        // 限制存储大小
        if (existingLogs.length > this.options.maxStorageSize) {
          existingLogs.splice(0, existingLogs.length - this.options.maxStorageSize)
        }

        localStorage.setItem('oak_error_logs', JSON.stringify(existingLogs))
      }

      if (this.options.enableSessionStorage) {
        const sessionLogs = JSON.parse(sessionStorage.getItem('oak_session_logs') || '[]')
        sessionLogs.push(logEntry)
        sessionStorage.setItem('oak_session_logs', JSON.stringify(sessionLogs))
      }
    } catch (error) {
      console.warn('[ErrorLogger] 保存到本地存储失败:', error)
    }
  }

  /**
   * 从存储中加载日志
   */
  loadFromStorage() {
    try {
      if (this.options.enableLocalStorage) {
        const storedLogs = JSON.parse(localStorage.getItem('oak_error_logs') || '[]')
        this.logs = storedLogs.slice(-this.options.maxLogSize)
      }
    } catch (error) {
      console.warn('[ErrorLogger] 从本地存储加载失败:', error)
    }
  }

  /**
   * 输出到控制台
   */
  outputToConsole(logEntry) {
    const { level, error, component, timestamp } = logEntry
    const time = new Date(timestamp).toLocaleTimeString()

    const style = {
      error: 'color: #f56c6c; font-weight: bold;',
      warn: 'color: #e6a23c; font-weight: bold;',
      info: 'color: #409eff; font-weight: bold;'
    }

    console.groupCollapsed(
      `%c[${level.toUpperCase()}] ${component.name} - ${error.message}`,
      style[level] || style.info
    )
    console.log('时间:', time)
    console.log('组件:', component.name)
    console.log('错误:', error)
    console.log('环境:', logEntry.environment)
    if (logEntry.performance) {
      console.log('性能:', logEntry.performance)
    }
    console.groupEnd()
  }

  /**
   * 添加到远程上报队列
   */
  addToRemoteQueue(logEntry) {
    this.remoteQueue.push(logEntry)

    // 达到批量大小时立即上报
    if (this.remoteQueue.length >= this.options.batchSize) {
      this.flushRemoteQueue()
    }
  }

  /**
   * 上报到远程服务器
   */
  async flushRemoteQueue() {
    if (!this.options.enableRemoteReporting || !this.options.reportingEndpoint) {
      return
    }

    if (this.remoteQueue.length === 0) {
      return
    }

    const payload = {
      logs: this.remoteQueue.splice(0),
      sessionInfo: this.stats.sessionStats,
      timestamp: Date.now()
    }

    try {
      await fetch(this.options.reportingEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      console.log('[ErrorLogger] 错误日志上报成功')
    } catch (error) {
      console.warn('[ErrorLogger] 错误日志上报失败:', error)
      // 重新加回队列
      this.remoteQueue.unshift(...payload.logs)
    }
  }

  /**
   * 启动定时任务
   */
  startPeriodicTasks() {
    // 定时上报
    if (this.options.enableRemoteReporting) {
      setInterval(() => {
        this.flushRemoteQueue()
      }, this.options.reportingInterval)
    }

    // 定时清理过期日志
    setInterval(() => {
      this.cleanupOldLogs()
    }, 60 * 60 * 1000) // 每小时清理一次

    // 性能监控
    setInterval(() => {
      this.collectPerformanceMetrics()
    }, 10000) // 每10秒收集一次性能数据
  }

  /**
   * 清理过期日志
   */
  cleanupOldLogs() {
    const cutoffTime = Date.now() - 24 * 60 * 60 * 1000 // 24小时前

    this.logs = this.logs.filter(log => log.timestamp > cutoffTime)

    // 清理本地存储中的过期日志
    try {
      if (this.options.enableLocalStorage) {
        const storedLogs = JSON.parse(localStorage.getItem('oak_error_logs') || '[]')
        const filteredLogs = storedLogs.filter(log => log.timestamp > cutoffTime)
        localStorage.setItem('oak_error_logs', JSON.stringify(filteredLogs))
      }
    } catch (error) {
      console.warn('[ErrorLogger] 清理本地存储失败:', error)
    }
  }

  /**
   * 收集性能指标
   */
  collectPerformanceMetrics() {
    const metrics = this.getCurrentPerformanceMetrics()
    if (metrics) {
      this.performanceBuffer.push(metrics)

      // 限制性能缓冲区大小
      if (this.performanceBuffer.length > 100) {
        this.performanceBuffer = this.performanceBuffer.slice(-100)
      }
    }
  }

  /**
   * 监听页面卸载
   */
  attachUnloadListeners() {
    window.addEventListener('beforeunload', () => {
      // 最后一次上报
      if (this.remoteQueue.length > 0) {
        navigator.sendBeacon(
          this.options.reportingEndpoint,
          JSON.stringify({
            logs: this.remoteQueue,
            sessionInfo: this.stats.sessionStats,
            timestamp: Date.now(),
            type: 'beforeunload'
          })
        )
      }
    })
  }

  /**
   * 生成会话ID
   */
  generateSessionId() {
    return `session_${Date.now()}_${Math.random().toString(36).slice(2)}`
  }

  /**
   * 生成日志ID
   */
  generateLogId() {
    return `log_${Date.now()}_${Math.random().toString(36).slice(2)}`
  }

  /**
   * 获取错误统计
   */
  getStats() {
    return {
      ...this.stats,
      memoryUsage: this.performanceBuffer.slice(-10),
      recentLogs: this.logs.slice(-50)
    }
  }

  /**
   * 导出日志数据
   */
  exportLogs(format = 'json') {
    const data = {
      logs: this.logs,
      stats: this.stats,
      performance: this.performanceBuffer,
      userActions: this.userActions,
      exportTime: new Date().toISOString()
    }

    if (format === 'json') {
      return JSON.stringify(data, null, 2)
    }

    if (format === 'csv') {
      return this.convertToCSV(this.logs)
    }

    return data
  }

  /**
   * 转换为CSV格式
   */
  convertToCSV(logs) {
    if (logs.length === 0) return ''

    const headers = [
      'timestamp', 'level', 'component', 'error_message',
      'error_type', 'user_agent', 'url'
    ]

    const rows = logs.map(log => [
      new Date(log.timestamp).toISOString(),
      log.level,
      log.component.name,
      log.error.message.replace(/,/g, ';'),
      log.error.type,
      log.environment.userAgent,
      log.environment.url
    ])

    return [headers, ...rows]
      .map(row => row.join(','))
      .join('\n')
  }

  /**
   * 清除所有日志
   */
  clearLogs() {
    this.logs = []
    this.remoteQueue = []
    this.performanceBuffer = []
    this.userActions = []

    // 清除本地存储
    try {
      if (this.options.enableLocalStorage) {
        localStorage.removeItem('oak_error_logs')
      }
      if (this.options.enableSessionStorage) {
        sessionStorage.removeItem('oak_session_logs')
      }
    } catch (error) {
      console.warn('[ErrorLogger] 清除本地存储失败:', error)
    }

    // 重置统计
    this.stats = {
      totalLogs: 0,
      errorsByLevel: new Map(),
      errorsByComponent: new Map(),
      errorsByType: new Map(),
      errorsByTime: new Map(),
      sessionStats: {
        sessionId: this.generateSessionId(),
        startTime: Date.now(),
        errorCount: 0,
        warningCount: 0,
        infoCount: 0
      }
    }
  }

  /**
   * 销毁日志管理器
   */
  destroy() {
    // 最后一次上报
    this.flushRemoteQueue()

    // 清理定时器在实际应用中应该保存定时器引用并清理
    // 这里简化处理
  }
}

/**
 * 创建全局错误日志管理器实例
 */
let globalErrorLogger = null

export function getErrorLogger(options = {}) {
  if (!globalErrorLogger) {
    globalErrorLogger = new ErrorLogger(options)
  }
  return globalErrorLogger
}

/**
 * 快捷日志方法
 */
export function logError(errorInfo, context = {}) {
  const logger = getErrorLogger()
  logger.log('error', errorInfo, context)
}

export function logWarning(warningInfo, context = {}) {
  const logger = getErrorLogger()
  logger.log('warn', warningInfo, context)
}

export function logInfo(infoMessage, context = {}) {
  const logger = getErrorLogger()
  logger.log('info', { message: infoMessage }, context)
}

/**
 * Vue插件注册
 */
export default {
  install(Vue, options = {}) {
    const logger = getErrorLogger(options)

    // 注册全局方法
    Vue.prototype.$errorLogger = logger
    Vue.prototype.$logError = logError
    Vue.prototype.$logWarning = logWarning
    Vue.prototype.$logInfo = logInfo

    // 全局错误处理集成
    Vue.config.errorHandler = (err, vm, info) => {
      logger.log('error', {
        error: err,
        component: (vm && vm.$options && vm.$options.name) || 'Unknown',
        errorInfo: info
      }, {
        source: 'vue-error-handler',
        componentInstance: vm
      })
    }
  }
}
