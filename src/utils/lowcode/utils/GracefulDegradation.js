/**
 * GracefulDegradation - 优雅降级策略系统
 *
 * 为Oak低代码平台v1.5提供企业级降级保护：
 * - 多级降级策略
 * - 功能模块隔离
 * - 自动恢复机制
 * - 降级状态监控
 *
 * @author AI工程总监v5.0
 * @created 2025-01-15
 * @version 1.5.0
 */

import { getErrorBoundaryManager } from './ErrorBoundary.js'
import { getErrorLogger } from './ErrorLogger.js'

/**
 * 降级策略管理器
 */
export class GracefulDegradationManager {
  constructor(options = {}) {
    this.options = {
      // 降级配置
      maxDegradationLevel: 3,
      degradationThreshold: 5, // 错误阈值
      recoveryInterval: 30000, // 恢复检测间隔 30秒
      autoRecovery: true,

      // 功能配置
      features: new Map([
        ['lowcode-preview', { priority: 1, essential: true }],
        ['slot-renderer', { priority: 1, essential: true }],
        ['config-validation', { priority: 2, essential: false }],
        ['performance-monitoring', { priority: 3, essential: false }],
        ['debug-panel', { priority: 3, essential: false }]
      ]),

      // 降级策略
      strategies: new Map([
        ['disable-feature', this.disableFeatureStrategy],
        ['simplified-rendering', this.simplifiedRenderingStrategy],
        ['cached-fallback', this.cachedFallbackStrategy],
        ['minimal-mode', this.minimalModeStrategy]
      ]),

      ...options
    }

    // 状态管理
    this.degradationState = {
      currentLevel: 0,
      degradedFeatures: new Set(),
      disabledFeatures: new Set(),
      lastDegradation: null,
      recoveryAttempts: 0
    }

    // 错误计数器
    this.errorCounters = new Map()

    // 降级历史
    this.degradationHistory = []

    // 功能状态监控
    this.featureHealthChecks = new Map()

    // 初始化
    this.initialize()
  }

  /**
   * 初始化降级管理器
   */
  initialize() {
    // 监听错误边界事件
    this.attachErrorBoundaryListeners()

    // 启动健康检查
    this.startHealthChecks()

    // 启动恢复检测
    if (this.options.autoRecovery) {
      this.startRecoveryMonitoring()
    }

    console.log('[GracefulDegradation] 优雅降级系统已初始化')
  }

  /**
   * 监听错误边界事件
   */
  attachErrorBoundaryListeners() {
    const errorBoundaryManager = getErrorBoundaryManager()

    errorBoundaryManager.on('error', (errorInfo) => {
      this.handleComponentError(errorInfo)
    })

    errorBoundaryManager.on('fallback', (fallbackInfo) => {
      this.handleComponentFallback(fallbackInfo)
    })
  }

  /**
   * 处理组件错误
   */
  handleComponentError(errorInfo) {
    const component = errorInfo.component
    const feature = this.mapComponentToFeature(component)

    if (feature) {
      // 增加错误计数
      this.incrementErrorCounter(feature)

      // 检查是否需要降级
      if (this.shouldDegrade(feature)) {
        this.degradeFeature(feature, errorInfo)
      }
    }
  }

  /**
   * 处理组件降级
   */
  handleComponentFallback(fallbackInfo) {
    const feature = this.mapComponentToFeature(fallbackInfo.error.component)

    if (feature) {
      this.recordDegradation({
        type: 'component-fallback',
        feature,
        level: 1,
        reason: fallbackInfo.error.message,
        timestamp: Date.now()
      })
    }
  }

  /**
   * 将组件映射到功能模块
   */
  mapComponentToFeature(component) {
    const componentFeatureMap = {
      'LowCodePreview': 'lowcode-preview',
      'SlotRenderer': 'slot-renderer',
      'ConfigSlotRenderer': 'slot-renderer',
      'BuiltInSlotRenderer': 'slot-renderer',
      'ConfigValidator': 'config-validation',
      'PerformanceMonitor': 'performance-monitoring',
      'LowCodeDebugPanel': 'debug-panel'
    }

    return componentFeatureMap[component] || null
  }

  /**
   * 增加错误计数
   */
  incrementErrorCounter(feature) {
    const current = this.errorCounters.get(feature) || { count: 0, lastReset: Date.now() }

    // 重置计数器（每5分钟）
    if (Date.now() - current.lastReset > 5 * 60 * 1000) {
      current.count = 0
      current.lastReset = Date.now()
    }

    current.count++
    this.errorCounters.set(feature, current)
  }

  /**
   * 检查是否应该降级
   */
  shouldDegrade(feature) {
    const counter = this.errorCounters.get(feature)
    const errorCount = (counter && counter.count) || 0
    return errorCount >= this.options.degradationThreshold
  }

  /**
   * 降级功能
   */
  async degradeFeature(feature, errorInfo) {
    const featureConfig = this.options.features.get(feature)
    if (!featureConfig) return

    // 确定降级级别
    const degradationLevel = this.calculateDegradationLevel(feature, errorInfo)

    // 执行降级策略
    const strategy = this.selectDegradationStrategy(feature, degradationLevel)
    await this.executeDegradationStrategy(strategy, feature, degradationLevel, errorInfo)

    // 记录降级
    this.recordDegradation({
      type: 'feature-degradation',
      feature,
      level: degradationLevel,
      strategy,
      reason: errorInfo.error.message,
      timestamp: Date.now()
    })

    // 更新状态
    this.updateDegradationState(feature, degradationLevel)

    // 通知相关组件
    this.notifyDegradation(feature, degradationLevel)
  }

  /**
   * 计算降级级别
   */
  calculateDegradationLevel(feature, errorInfo) {
    const counter = this.errorCounters.get(feature)
    const errorCount = (counter && counter.count) || 0
    const featureConfig = this.options.features.get(feature)

    // 基于错误数量和优先级计算降级级别
    let level = Math.min(
      Math.floor(errorCount / this.options.degradationThreshold),
      this.options.maxDegradationLevel
    )

    // 关键功能降级更保守
    if (featureConfig.essential) {
      level = Math.min(level, 2)
    }

    return level
  }

  /**
   * 选择降级策略
   */
  selectDegradationStrategy(feature, level) {
    const strategies = {
      1: 'disable-feature',
      2: 'simplified-rendering',
      3: 'cached-fallback',
      4: 'minimal-mode'
    }

    return strategies[level] || 'disable-feature'
  }

  /**
   * 执行降级策略
   */
  async executeDegradationStrategy(strategyName, feature, level, errorInfo) {
    const strategy = this.options.strategies.get(strategyName)

    if (strategy) {
      try {
        await strategy.call(this, feature, level, errorInfo)
      } catch (strategyError) {
        console.error(`[GracefulDegradation] 降级策略执行失败 ${strategyName}:`, strategyError)

        // 降级策略失败，尝试更简单的策略
        if (strategyName !== 'disable-feature') {
          await this.executeDegradationStrategy('disable-feature', feature, level, errorInfo)
        }
      }
    }
  }

  /**
   * 禁用功能策略
   */
  async disableFeatureStrategy(feature, level, errorInfo) {
    this.degradationState.disabledFeatures.add(feature)

    // 通知相关组件禁用功能
    this.broadcastFeatureDisabled(feature)

    const logger = getErrorLogger()
    logger.log('warn', {
      message: `功能已禁用: ${feature}`,
      type: 'feature-disabled',
      level,
      originalError: errorInfo.error.message
    }, {
      source: 'graceful-degradation',
      feature
    })
  }

  /**
   * 简化渲染策略
   */
  async simplifiedRenderingStrategy(feature, level, errorInfo) {
    this.degradationState.degradedFeatures.add(feature)

    // 启用简化渲染模式
    if (feature === 'slot-renderer') {
      this.enableSimplifiedSlotRendering()
    } else if (feature === 'lowcode-preview') {
      this.enableSimplifiedPreview()
    }

    const logger = getErrorLogger()
    logger.log('info', {
      message: `启用简化渲染: ${feature}`,
      type: 'simplified-rendering',
      level
    }, {
      source: 'graceful-degradation',
      feature
    })
  }

  /**
   * 缓存回退策略
   */
  async cachedFallbackStrategy(feature, level, errorInfo) {
    this.degradationState.degradedFeatures.add(feature)

    // 使用缓存数据
    if (feature === 'config-validation') {
      this.enableCachedValidation()
    }

    const logger = getErrorLogger()
    logger.log('info', {
      message: `启用缓存回退: ${feature}`,
      type: 'cached-fallback',
      level
    }, {
      source: 'graceful-degradation',
      feature
    })
  }

  /**
   * 最小模式策略
   */
  async minimalModeStrategy(feature, level, errorInfo) {
    // 只保留最基础的功能
    this.degradationState.currentLevel = Math.max(this.degradationState.currentLevel, 3)

    // 禁用所有非关键功能
    const nonEssentialFeatures = Array.from(this.options.features.entries())
      .filter(([name, config]) => !config.essential)
      .map(([name]) => name)

    for (const nonEssential of nonEssentialFeatures) {
      this.degradationState.disabledFeatures.add(nonEssential)
      this.broadcastFeatureDisabled(nonEssential)
    }

    const logger = getErrorLogger()
    logger.log('warn', {
      message: '系统进入最小模式',
      type: 'minimal-mode',
      level,
      disabledFeatures: nonEssentialFeatures
    }, {
      source: 'graceful-degradation'
    })
  }

  /**
   * 启用简化插槽渲染
   */
  enableSimplifiedSlotRendering() {
    // 通知插槽渲染器使用简化模式
    window.dispatchEvent(new CustomEvent('oak:simplified-rendering', {
      detail: { feature: 'slot-renderer', enabled: true }
    }))
  }

  /**
   * 启用简化预览
   */
  enableSimplifiedPreview() {
    // 通知预览组件使用简化模式
    window.dispatchEvent(new CustomEvent('oak:simplified-preview', {
      detail: { feature: 'lowcode-preview', enabled: true }
    }))
  }

  /**
   * 启用缓存验证
   */
  enableCachedValidation() {
    // 通知验证组件使用缓存模式
    window.dispatchEvent(new CustomEvent('oak:cached-validation', {
      detail: { feature: 'config-validation', enabled: true }
    }))
  }

  /**
   * 广播功能禁用
   */
  broadcastFeatureDisabled(feature) {
    window.dispatchEvent(new CustomEvent('oak:feature-disabled', {
      detail: { feature, timestamp: Date.now() }
    }))
  }

  /**
   * 更新降级状态
   */
  updateDegradationState(feature, level) {
    this.degradationState.currentLevel = Math.max(this.degradationState.currentLevel, level)
    this.degradationState.lastDegradation = Date.now()

    if (level > 0) {
      this.degradationState.degradedFeatures.add(feature)
    }
  }

  /**
   * 通知降级
   */
  notifyDegradation(feature, level) {
    window.dispatchEvent(new CustomEvent('oak:degradation', {
      detail: {
        feature,
        level,
        currentState: this.degradationState,
        timestamp: Date.now()
      }
    }))

    // 显示用户通知
    if (level >= 2) {
      this.showUserNotification(feature, level)
    }
  }

  /**
   * 显示用户通知
   */
  showUserNotification(feature, level) {
    const messages = {
      1: '某些功能可能受限',
      2: '系统运行在简化模式',
      3: '系统运行在最小功能模式'
    }

    // 如果有Element UI，显示通知
    if (window.Vue && window.Vue.prototype.$message) {
      window.Vue.prototype.$message({
        type: 'warning',
        message: messages[level] || '系统功能受限',
        duration: 5000
      })
    }
  }

  /**
   * 记录降级历史
   */
  recordDegradation(degradationRecord) {
    this.degradationHistory.push(degradationRecord)

    // 限制历史记录数量
    if (this.degradationHistory.length > 100) {
      this.degradationHistory = this.degradationHistory.slice(-100)
    }
  }

  /**
   * 启动健康检查
   */
  startHealthChecks() {
    // 为每个功能启动健康检查
    for (const [feature, config] of this.options.features) {
      this.startFeatureHealthCheck(feature, config)
    }
  }

  /**
   * 启动功能健康检查
   */
  startFeatureHealthCheck(feature, config) {
    const checkInterval = config.essential ? 30000 : 60000 // 关键功能更频繁检查

    const healthCheck = setInterval(() => {
      this.performFeatureHealthCheck(feature)
    }, checkInterval)

    this.featureHealthChecks.set(feature, healthCheck)
  }

  /**
   * 执行功能健康检查
   */
  async performFeatureHealthCheck(feature) {
    try {
      const isHealthy = await this.checkFeatureHealth(feature)

      if (isHealthy && this.degradationState.degradedFeatures.has(feature)) {
        // 功能恢复健康，尝试恢复
        await this.attemptFeatureRecovery(feature)
      }
    } catch (error) {
      console.warn(`[GracefulDegradation] 健康检查失败 ${feature}:`, error)
    }
  }

  /**
   * 检查功能健康状态
   */
  async checkFeatureHealth(feature) {
    const counter = this.errorCounters.get(feature)
    const errorCount = (counter && counter.count) || 0
    const isDisabled = this.degradationState.disabledFeatures.has(feature)

    // 如果功能被禁用，检查错误率是否下降
    if (isDisabled) {
      return errorCount < this.options.degradationThreshold / 2
    }

    // 检查功能特定的健康指标
    switch (feature) {
    case 'lowcode-preview':
      return await this.checkPreviewHealth()
    case 'slot-renderer':
      return await this.checkSlotRendererHealth()
    case 'config-validation':
      return await this.checkValidationHealth()
    default:
      return errorCount < this.options.degradationThreshold / 2
    }
  }

  /**
   * 检查预览组件健康状态
   */
  async checkPreviewHealth() {
    // 检查预览组件的渲染性能和错误率
    try {
      const previewElements = document.querySelectorAll('[data-component="LowCodePreview"]')
      return previewElements.length > 0 && !document.querySelector('.error-boundary-container')
    } catch (error) {
      return false
    }
  }

  /**
   * 检查插槽渲染器健康状态
   */
  async checkSlotRendererHealth() {
    // 检查插槽渲染器的功能状态
    try {
      return !document.querySelector('.slot-error')
    } catch (error) {
      return false
    }
  }

  /**
   * 检查验证功能健康状态
   */
  async checkValidationHealth() {
    // 模拟配置验证测试
    try {
      return true // 简化实现
    } catch (error) {
      return false
    }
  }

  /**
   * 尝试功能恢复
   */
  async attemptFeatureRecovery(feature) {
    try {
      this.degradationState.recoveryAttempts++

      // 恢复功能
      await this.recoverFeature(feature)

      // 重置错误计数
      this.errorCounters.set(feature, { count: 0, lastReset: Date.now() })

      // 更新状态
      this.degradationState.degradedFeatures.delete(feature)
      this.degradationState.disabledFeatures.delete(feature)

      // 重新计算整体降级级别
      this.recalculateCurrentLevel()

      // 通知恢复
      this.notifyRecovery(feature)

      const logger = getErrorLogger()
      logger.log('info', {
        message: `功能恢复成功: ${feature}`,
        type: 'feature-recovery'
      }, {
        source: 'graceful-degradation',
        feature
      })
    } catch (error) {
      console.error(`[GracefulDegradation] 功能恢复失败 ${feature}:`, error)
    }
  }

  /**
   * 恢复功能
   */
  async recoverFeature(feature) {
    // 通知相关组件恢复功能
    window.dispatchEvent(new CustomEvent('oak:feature-recovery', {
      detail: { feature, timestamp: Date.now() }
    }))

    // 禁用简化模式
    if (feature === 'slot-renderer') {
      window.dispatchEvent(new CustomEvent('oak:simplified-rendering', {
        detail: { feature, enabled: false }
      }))
    } else if (feature === 'lowcode-preview') {
      window.dispatchEvent(new CustomEvent('oak:simplified-preview', {
        detail: { feature, enabled: false }
      }))
    } else if (feature === 'config-validation') {
      window.dispatchEvent(new CustomEvent('oak:cached-validation', {
        detail: { feature, enabled: false }
      }))
    }
  }

  /**
   * 重新计算当前降级级别
   */
  recalculateCurrentLevel() {
    let maxLevel = 0

    for (const feature of this.degradationState.degradedFeatures) {
      const counter = this.errorCounters.get(feature)
      const errorCount = (counter && counter.count) || 0
      const level = this.calculateDegradationLevel(feature, { error: { message: '' }})
      maxLevel = Math.max(maxLevel, level)
    }

    this.degradationState.currentLevel = maxLevel
  }

  /**
   * 通知恢复
   */
  notifyRecovery(feature) {
    window.dispatchEvent(new CustomEvent('oak:recovery', {
      detail: {
        feature,
        currentState: this.degradationState,
        timestamp: Date.now()
      }
    }))

    // 显示恢复通知
    if (window.Vue && window.Vue.prototype.$message) {
      window.Vue.prototype.$message({
        type: 'success',
        message: '系统功能已恢复正常',
        duration: 3000
      })
    }
  }

  /**
   * 启动恢复监控
   */
  startRecoveryMonitoring() {
    setInterval(() => {
      this.performRecoveryCheck()
    }, this.options.recoveryInterval)
  }

  /**
   * 执行恢复检查
   */
  async performRecoveryCheck() {
    // 检查是否有功能可以恢复
    for (const feature of this.degradationState.degradedFeatures) {
      if (await this.checkFeatureHealth(feature)) {
        await this.attemptFeatureRecovery(feature)
      }
    }

    for (const feature of this.degradationState.disabledFeatures) {
      if (await this.checkFeatureHealth(feature)) {
        await this.attemptFeatureRecovery(feature)
      }
    }
  }

  /**
   * 获取当前状态
   */
  getCurrentState() {
    return {
      ...this.degradationState,
      errorCounters: Object.fromEntries(this.errorCounters),
      degradationHistory: this.degradationHistory.slice(-20)
    }
  }

  /**
   * 强制降级功能
   */
  async forceDegradeFeature(feature, level = 1, reason = 'Manual degradation') {
    const errorInfo = {
      error: { message: reason },
      component: feature
    }

    await this.degradeFeature(feature, errorInfo)
  }

  /**
   * 强制恢复功能
   */
  async forceRecoverFeature(feature) {
    if (this.degradationState.degradedFeatures.has(feature) ||
        this.degradationState.disabledFeatures.has(feature)) {
      await this.attemptFeatureRecovery(feature)
    }
  }

  /**
   * 重置所有降级状态
   */
  async resetAllDegradations() {
    for (const feature of this.degradationState.degradedFeatures) {
      await this.forceRecoverFeature(feature)
    }

    for (const feature of this.degradationState.disabledFeatures) {
      await this.forceRecoverFeature(feature)
    }

    this.errorCounters.clear()
    this.degradationState = {
      currentLevel: 0,
      degradedFeatures: new Set(),
      disabledFeatures: new Set(),
      lastDegradation: null,
      recoveryAttempts: 0
    }
  }

  /**
   * 销毁管理器
   */
  destroy() {
    // 清理健康检查定时器
    for (const [feature, healthCheck] of this.featureHealthChecks) {
      clearInterval(healthCheck)
    }

    this.featureHealthChecks.clear()
  }
}

/**
 * 创建全局优雅降级管理器实例
 */
let globalDegradationManager = null

export function getDegradationManager(options = {}) {
  if (!globalDegradationManager) {
    globalDegradationManager = new GracefulDegradationManager(options)
  }
  return globalDegradationManager
}

/**
 * Vue插件注册
 */
export default {
  install(Vue, options = {}) {
    const manager = getDegradationManager(options)

    // 注册全局方法
    Vue.prototype.$degradationManager = manager

    // 注册全局混入
    Vue.mixin({
      created() {
        // 监听降级事件
        const handleDegradation = (event) => {
          this.$emit('oak:degradation', event.detail)
        }

        const handleRecovery = (event) => {
          this.$emit('oak:recovery', event.detail)
        }

        window.addEventListener('oak:degradation', handleDegradation)
        window.addEventListener('oak:recovery', handleRecovery)

        // 组件销毁时清理
        this.$once('beforeDestroy', () => {
          window.removeEventListener('oak:degradation', handleDegradation)
          window.removeEventListener('oak:recovery', handleRecovery)
        })
      }
    })
  }
}
