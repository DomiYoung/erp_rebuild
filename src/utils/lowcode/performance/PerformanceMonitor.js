/**
 * 插槽渲染性能监控器
 * 实时跟踪和分析插槽渲染系统的性能指标
 *
 * @author AI Assistant
 * @version 1.5.0
 */

export class PerformanceMonitor {
  constructor(options = {}) {
    this.options = {
      // 性能采样配置
      sampleRate: options.sampleRate || 1.0, // 采样率 (0.0-1.0)
      bufferSize: options.bufferSize || 1000, // 性能数据缓冲区大小
      reportInterval: options.reportInterval || 30000, // 报告生成间隔(ms)
      alertThresholds: {
        renderTime: (options.alertThresholds && options.alertThresholds.renderTime) || 50, // 渲染时间阈值(ms)
        compilationTime: (options.alertThresholds && options.alertThresholds.compilationTime) || 100, // 编译时间阈值(ms)
        cacheHitRate: (options.alertThresholds && options.alertThresholds.cacheHitRate) || 0.7, // 缓存命中率阈值
        memoryUsage: (options.alertThresholds && options.alertThresholds.memoryUsage) || 1000, // 内存使用阈值(MB)
        ...options.alertThresholds
      },
      enableRealTimeMonitoring: options.enableRealTimeMonitoring !== false,
      enablePerformancePanel: options.enablePerformancePanel || false,
      ...options
    }

    // 性能指标存储
    this.metrics = {
      renderingPerformance: [], // 渲染性能数据
      compilationPerformance: [], // 编译性能数据
      cachePerformance: [], // 缓存性能数据
      memoryUsage: [], // 内存使用数据
      errorTracking: [] // 错误追踪数据
    }

    // 实时统计
    this.realtimeStats = {
      totalRenders: 0,
      totalCompilations: 0,
      avgRenderTime: 0,
      avgCompilationTime: 0,
      cacheHitRate: 0,
      memoryPeak: 0,
      errorRate: 0,
      lastReportTime: Date.now()
    }

    // 性能警报系统
    this.alerts = []
    this.alertCallbacks = []

    // 自动报告定时器
    this.reportTimer = null

    this.initialize()
  }

  /**
   * 初始化性能监控器
   */
  initialize() {
    this.startRealtimeMonitoring()
    this.initializePerformancePanel()
    console.log('🚀 PerformanceMonitor 已启动')
  }

  /**
   * 开始实时监控
   */
  startRealtimeMonitoring() {
    if (!this.options.enableRealTimeMonitoring) return

    // 启动性能报告定时器
    this.reportTimer = setInterval(() => {
      this.generatePerformanceReport()
    }, this.options.reportInterval)

    // 内存监控
    if (typeof window !== 'undefined' && window.performance && window.performance.memory) {
      setInterval(() => {
        this.recordMemoryUsage()
      }, 5000) // 每5秒记录一次内存使用
    }
  }

  /**
   * 记录插槽渲染性能
   */
  recordRenderPerformance(data) {
    if (!this.shouldSample()) return

    const renderData = {
      timestamp: Date.now(),
      slotId: data.slotId,
      slotType: data.slotType,
      renderTime: data.renderTime,
      cacheHit: data.cacheHit,
      complexity: data.complexity || 1,
      componentCount: data.componentCount || 1,
      propsSize: this.calculateObjectSize(data.props || {}),
      ...data
    }

    this.metrics.renderingPerformance.push(renderData)
    this.updateRealtimeStats('render', renderData)
    this.checkThresholds('render', renderData)
    this.trimBuffer('renderingPerformance')
  }

  /**
   * 记录编译性能
   */
  recordCompilationPerformance(data) {
    if (!this.shouldSample()) return

    const compilationData = {
      timestamp: Date.now(),
      slotType: data.slotType,
      compilationTime: data.compilationTime,
      cacheHit: data.cacheHit,
      slotConfigSize: this.calculateObjectSize(data.slotConfig || {}),
      batchSize: data.batchSize || 1,
      success: data.success !== false,
      errorMessage: data.errorMessage,
      ...data
    }

    this.metrics.compilationPerformance.push(compilationData)
    this.updateRealtimeStats('compilation', compilationData)
    this.checkThresholds('compilation', compilationData)
    this.trimBuffer('compilationPerformance')
  }

  /**
   * 记录缓存性能
   */
  recordCachePerformance(data) {
    if (!this.shouldSample()) return

    const cacheData = {
      timestamp: Date.now(),
      operation: data.operation, // 'get', 'set', 'delete', 'clear'
      cacheType: data.cacheType, // 'template', 'component', 'config'
      key: data.key,
      hit: data.hit,
      size: data.size,
      evicted: data.evicted,
      memoryUsage: data.memoryUsage,
      ...data
    }

    this.metrics.cachePerformance.push(cacheData)
    this.updateRealtimeStats('cache', cacheData)
    this.checkThresholds('cache', cacheData)
    this.trimBuffer('cachePerformance')
  }

  /**
   * 记录错误信息
   */
  recordError(error, context = {}) {
    const errorData = {
      timestamp: Date.now(),
      message: error.message || error,
      stack: error.stack,
      type: error.name || 'UnknownError',
      context: {
        slotType: context.slotType,
        operation: context.operation,
        ...context
      }
    }

    this.metrics.errorTracking.push(errorData)
    this.updateRealtimeStats('error', errorData)
    this.trimBuffer('errorTracking')
  }

  /**
   * 记录内存使用情况
   */
  recordMemoryUsage() {
    if (typeof window === 'undefined' || !window.performance || !window.performance.memory) return

    const memory = window.performance.memory
    const memoryData = {
      timestamp: Date.now(),
      usedJSHeapSize: memory.usedJSHeapSize,
      totalJSHeapSize: memory.totalJSHeapSize,
      jsHeapSizeLimit: memory.jsHeapSizeLimit,
      usedMB: Math.round(memory.usedJSHeapSize / 1024 / 1024 * 100) / 100,
      totalMB: Math.round(memory.totalJSHeapSize / 1024 / 1024 * 100) / 100
    }

    this.metrics.memoryUsage.push(memoryData)
    this.updateRealtimeStats('memory', memoryData)
    this.checkThresholds('memory', memoryData)
    this.trimBuffer('memoryUsage')
  }

  /**
   * 更新实时统计
   */
  updateRealtimeStats(type, data) {
    switch (type) {
    case 'render':
      this.realtimeStats.totalRenders++
      this.realtimeStats.avgRenderTime = this.calculateMovingAverage(
        this.metrics.renderingPerformance, 'renderTime', 100
      )
      break

    case 'compilation':
      this.realtimeStats.totalCompilations++
      this.realtimeStats.avgCompilationTime = this.calculateMovingAverage(
        this.metrics.compilationPerformance, 'compilationTime', 100
      )
      break

    case 'cache':
      this.realtimeStats.cacheHitRate = this.calculateCacheHitRate()
      break

    case 'memory':
      this.realtimeStats.memoryPeak = Math.max(
        this.realtimeStats.memoryPeak, data.usedMB
      )
      break

    case 'error':
      this.realtimeStats.errorRate = this.calculateErrorRate()
      break
    }
  }

  /**
   * 检查性能阈值并触发警报
   */
  checkThresholds(type, data) {
    const thresholds = this.options.alertThresholds

    switch (type) {
    case 'render':
      if (data.renderTime > thresholds.renderTime) {
        this.triggerAlert('high_render_time', {
          message: `插槽渲染时间过高: ${data.renderTime}ms (阈值: ${thresholds.renderTime}ms)`,
          data,
          severity: 'warning'
        })
      }
      break

    case 'compilation':
      if (data.compilationTime > thresholds.compilationTime) {
        this.triggerAlert('high_compilation_time', {
          message: `编译时间过高: ${data.compilationTime}ms (阈值: ${thresholds.compilationTime}ms)`,
          data,
          severity: 'warning'
        })
      }
      break

    case 'cache':
      if (this.realtimeStats.cacheHitRate < thresholds.cacheHitRate) {
        this.triggerAlert('low_cache_hit_rate', {
          message: `缓存命中率过低: ${(this.realtimeStats.cacheHitRate * 100).toFixed(1)}% (阈值: ${(thresholds.cacheHitRate * 100)}%)`,
          data: { hitRate: this.realtimeStats.cacheHitRate },
          severity: 'warning'
        })
      }
      break

    case 'memory':
      if (data.usedMB > thresholds.memoryUsage) {
        this.triggerAlert('high_memory_usage', {
          message: `内存使用过高: ${data.usedMB}MB (阈值: ${thresholds.memoryUsage}MB)`,
          data,
          severity: 'error'
        })
      }
      break
    }
  }

  /**
   * 触发性能警报
   */
  triggerAlert(type, alert) {
    const alertData = {
      id: `${type}_${Date.now()}`,
      type,
      timestamp: Date.now(),
      ...alert
    }

    this.alerts.push(alertData)

    // 执行警报回调
    this.alertCallbacks.forEach(callback => {
      try {
        callback(alertData)
      } catch (error) {
        console.error('性能警报回调执行失败:', error)
      }
    })

    console.warn('🚨 性能警报:', alertData.message)
  }

  /**
   * 计算移动平均值
   */
  calculateMovingAverage(dataArray, field, windowSize = 50) {
    if (dataArray.length === 0) return 0

    const recentData = dataArray.slice(-windowSize)
    const sum = recentData.reduce((acc, item) => acc + (item[field] || 0), 0)
    return sum / recentData.length
  }

  /**
   * 计算缓存命中率
   */
  calculateCacheHitRate() {
    const cacheData = this.metrics.cachePerformance.filter(d => d.operation === 'get')
    if (cacheData.length === 0) return 0

    const hits = cacheData.filter(d => d.hit).length
    return hits / cacheData.length
  }

  /**
   * 计算错误率
   */
  calculateErrorRate() {
    const totalOperations = this.realtimeStats.totalRenders + this.realtimeStats.totalCompilations
    if (totalOperations === 0) return 0

    return this.metrics.errorTracking.length / totalOperations
  }

  /**
   * 生成性能报告
   */
  generatePerformanceReport() {
    const now = Date.now()
    const timeSinceLastReport = now - this.realtimeStats.lastReportTime

    const report = {
      timestamp: now,
      timeRange: timeSinceLastReport,
      summary: {
        totalRenders: this.realtimeStats.totalRenders,
        totalCompilations: this.realtimeStats.totalCompilations,
        avgRenderTime: this.realtimeStats.avgRenderTime,
        avgCompilationTime: this.realtimeStats.avgCompilationTime,
        cacheHitRate: this.realtimeStats.cacheHitRate,
        memoryPeak: this.realtimeStats.memoryPeak,
        errorRate: this.realtimeStats.errorRate
      },
      details: {
        renderingStats: this.analyzeRenderingPerformance(),
        compilationStats: this.analyzeCompilationPerformance(),
        cacheStats: this.analyzeCachePerformance(),
        memoryStats: this.analyzeMemoryUsage(),
        errorStats: this.analyzeErrors()
      },
      recommendations: this.generateOptimizationRecommendations(),
      alerts: this.alerts.slice(-10) // 最近10个警报
    }

    this.realtimeStats.lastReportTime = now
    console.log('📊 性能报告生成:', report.summary)

    return report
  }

  /**
   * 分析渲染性能
   */
  analyzeRenderingPerformance() {
    const data = this.metrics.renderingPerformance
    if (data.length === 0) return null

    const renderTimes = data.map(d => d.renderTime)
    const cacheHits = data.filter(d => d.cacheHit).length

    return {
      totalRenders: data.length,
      avgRenderTime: this.calculateAverage(renderTimes),
      medianRenderTime: this.calculateMedian(renderTimes),
      p95RenderTime: this.calculatePercentile(renderTimes, 95),
      cacheHitRate: cacheHits / data.length,
      slowestRenders: data
        .sort((a, b) => b.renderTime - a.renderTime)
        .slice(0, 5)
        .map(d => ({ slotType: d.slotType, renderTime: d.renderTime }))
    }
  }

  /**
   * 分析编译性能
   */
  analyzeCompilationPerformance() {
    const data = this.metrics.compilationPerformance
    if (data.length === 0) return null

    const compilationTimes = data.map(d => d.compilationTime)
    const successfulCompilations = data.filter(d => d.success).length

    return {
      totalCompilations: data.length,
      successRate: successfulCompilations / data.length,
      avgCompilationTime: this.calculateAverage(compilationTimes),
      medianCompilationTime: this.calculateMedian(compilationTimes),
      p95CompilationTime: this.calculatePercentile(compilationTimes, 95),
      compilationsByType: this.groupByField(data, 'slotType'),
      slowestCompilations: data
        .sort((a, b) => b.compilationTime - a.compilationTime)
        .slice(0, 5)
        .map(d => ({ slotType: d.slotType, compilationTime: d.compilationTime }))
    }
  }

  /**
   * 分析缓存性能
   */
  analyzeCachePerformance() {
    const data = this.metrics.cachePerformance
    if (data.length === 0) return null

    const getOperations = data.filter(d => d.operation === 'get')
    const hits = getOperations.filter(d => d.hit).length

    return {
      totalOperations: data.length,
      hitRate: hits / getOperations.length,
      operationsByType: this.groupByField(data, 'operation'),
      cacheTypeStats: this.groupByField(data, 'cacheType'),
      evictionCount: data.filter(d => d.evicted).length
    }
  }

  /**
   * 分析内存使用
   */
  analyzeMemoryUsage() {
    const data = this.metrics.memoryUsage
    if (data.length === 0) return null

    const usedMBValues = data.map(d => d.usedMB)

    return {
      currentUsage: (data[data.length - 1] && data[data.length - 1].usedMB) || 0,
      peakUsage: Math.max(...usedMBValues),
      avgUsage: this.calculateAverage(usedMBValues),
      growthTrend: this.calculateGrowthTrend(usedMBValues)
    }
  }

  /**
   * 分析错误情况
   */
  analyzeErrors() {
    const data = this.metrics.errorTracking
    if (data.length === 0) return null

    return {
      totalErrors: data.length,
      errorsByType: this.groupByField(data, 'type'),
      recentErrors: data.slice(-5).map(d => ({
        type: d.type,
        message: d.message,
        timestamp: d.timestamp
      }))
    }
  }

  /**
   * 生成优化建议
   */
  generateOptimizationRecommendations() {
    const recommendations = []

    // 缓存优化建议
    if (this.realtimeStats.cacheHitRate < 0.8) {
      recommendations.push({
        type: 'cache',
        priority: 'high',
        message: '缓存命中率偏低，建议优化缓存策略或增加缓存容量',
        action: 'optimize_cache'
      })
    }

    // 渲染性能建议
    if (this.realtimeStats.avgRenderTime > 30) {
      recommendations.push({
        type: 'rendering',
        priority: 'medium',
        message: '平均渲染时间较高，建议优化复杂组件或增加预编译',
        action: 'optimize_rendering'
      })
    }

    // 内存使用建议
    if (this.realtimeStats.memoryPeak > 80) {
      recommendations.push({
        type: 'memory',
        priority: 'high',
        message: '内存使用峰值较高，建议优化内存管理或增加缓存清理',
        action: 'optimize_memory'
      })
    }

    return recommendations
  }

  /**
   * 初始化性能面板（开发环境）
   */
  initializePerformancePanel() {
    if (!this.options.enablePerformancePanel || typeof window === 'undefined') return

    // 创建性能面板
    this.createPerformancePanel()
  }

  /**
   * 创建性能监控面板
   */
  createPerformancePanel() {
    // 创建面板容器
    const panel = document.createElement('div')
    panel.id = 'slot-performance-panel'
    panel.style.cssText = `
      position: fixed;
      top: 10px;
      right: 10px;
      width: 300px;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 15px;
      border-radius: 8px;
      font-family: monospace;
      font-size: 12px;
      z-index: 9999;
      max-height: 400px;
      overflow-y: auto;
    `

    // 创建标题
    const title = document.createElement('h3')
    title.textContent = '插槽性能监控'
    title.style.cssText = 'margin: 0 0 10px 0; color: #00ff00;'
    panel.appendChild(title)

    // 创建统计显示区域
    const statsContainer = document.createElement('div')
    statsContainer.id = 'performance-stats'
    panel.appendChild(statsContainer)

    // 添加关闭按钮
    const closeBtn = document.createElement('button')
    closeBtn.textContent = '×'
    closeBtn.style.cssText = `
      position: absolute;
      top: 5px;
      right: 10px;
      background: none;
      border: none;
      color: white;
      font-size: 18px;
      cursor: pointer;
    `
    closeBtn.onclick = () => panel.remove()
    panel.appendChild(closeBtn)

    document.body.appendChild(panel)

    // 定时更新面板数据
    const updatePanel = () => {
      const stats = this.realtimeStats
      statsContainer.innerHTML = `
        <div>渲染次数: ${stats.totalRenders}</div>
        <div>平均渲染时间: ${stats.avgRenderTime.toFixed(2)}ms</div>
        <div>编译次数: ${stats.totalCompilations}</div>
        <div>平均编译时间: ${stats.avgCompilationTime.toFixed(2)}ms</div>
        <div>缓存命中率: ${(stats.cacheHitRate * 100).toFixed(1)}%</div>
        <div>内存峰值: ${stats.memoryPeak.toFixed(2)}MB</div>
        <div>错误率: ${(stats.errorRate * 100).toFixed(2)}%</div>
        <div style="margin-top: 10px; color: #ffa500;">
          活跃警报: ${this.alerts.filter(a => Date.now() - a.timestamp < 60000).length}
        </div>
      `
    }

    updatePanel()
    setInterval(updatePanel, 1000) // 每秒更新
  }

  // ==================== 工具方法 ====================

  shouldSample() {
    return Math.random() < this.options.sampleRate
  }

  trimBuffer(bufferName) {
    if (this.metrics[bufferName].length > this.options.bufferSize) {
      this.metrics[bufferName] = this.metrics[bufferName].slice(-this.options.bufferSize)
    }
  }

  calculateObjectSize(obj) {
    return JSON.stringify(obj).length
  }

  calculateAverage(values) {
    if (values.length === 0) return 0
    return values.reduce((sum, val) => sum + val, 0) / values.length
  }

  calculateMedian(values) {
    if (values.length === 0) return 0
    const sorted = [...values].sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
  }

  calculatePercentile(values, percentile) {
    if (values.length === 0) return 0
    const sorted = [...values].sort((a, b) => a - b)
    const index = Math.ceil((percentile / 100) * sorted.length) - 1
    return sorted[index] || sorted[sorted.length - 1]
  }

  calculateGrowthTrend(values) {
    if (values.length < 2) return 0
    const recent = values.slice(-10)
    const first = recent[0]
    const last = recent[recent.length - 1]
    return ((last - first) / first) * 100
  }

  groupByField(data, field) {
    return data.reduce((groups, item) => {
      const key = item[field] || 'unknown'
      groups[key] = (groups[key] || 0) + 1
      return groups
    }, {})
  }

  /**
   * 注册警报回调
   */
  onAlert(callback) {
    this.alertCallbacks.push(callback)
  }

  /**
   * 获取性能统计
   */
  getRealtimeStats() {
    return { ...this.realtimeStats }
  }

  /**
   * 获取详细指标
   */
  getDetailedMetrics() {
    return {
      rendering: [...this.metrics.renderingPerformance],
      compilation: [...this.metrics.compilationPerformance],
      cache: [...this.metrics.cachePerformance],
      memory: [...this.metrics.memoryUsage],
      errors: [...this.metrics.errorTracking]
    }
  }

  /**
   * 清理和销毁监控器
   */
  destroy() {
    if (this.reportTimer) {
      clearInterval(this.reportTimer)
      this.reportTimer = null
    }

    // 清理性能面板
    const panel = document.getElementById('slot-performance-panel')
    if (panel) {
      panel.remove()
    }

    // 清理数据
    Object.keys(this.metrics).forEach(key => {
      this.metrics[key] = []
    })

    console.log('🔌 PerformanceMonitor 已销毁')
  }
}

// 创建全局性能监控器实例
export const globalPerformanceMonitor = new PerformanceMonitor({
  enablePerformancePanel: process.env.NODE_ENV === 'development',
  sampleRate: process.env.NODE_ENV === 'development' ? 1.0 : 0.1,
  alertThresholds: {
            memoryUsage: 1000 // 调整内存阈值为1000MB，适合低代码配置系统
  }
})

export default PerformanceMonitor
