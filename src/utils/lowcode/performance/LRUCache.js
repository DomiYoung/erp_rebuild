/**
 * @description: LRU缓存系统 - 为插槽渲染优化
 * @author: @domiyoung__ (Ultimate AI Engineering Director v10.0)
 * @created: 2025-01-26
 * @version: 1.5.0
 * @category: LowCode Performance
 * @framework: JavaScript ES6+
 * @compliance: Oak项目标准
 */

/**
 * LRU缓存节点
 */
class LRUNode {
  constructor(key, value, ttl = null) {
    this.key = key
    this.value = value
    this.prev = null
    this.next = null
    this.createTime = Date.now()
    this.lastAccess = Date.now()
    this.accessCount = 0
    this.ttl = ttl // 过期时间(毫秒)
    this.size = this.calculateSize(value)
  }

  /**
   * 计算节点大小(用于内存管理)
   */
  calculateSize(value) {
    if (typeof value === 'string') {
      return value.length * 2 // Unicode字符占2字节
    }
    if (typeof value === 'object') {
      return JSON.stringify(value).length * 2
    }
    return 64 // 基础对象大小
  }

  /**
   * 检查是否过期
   */
  isExpired() {
    return this.ttl && (Date.now() - this.createTime) > this.ttl
  }

  /**
   * 更新访问信息
   */
  updateAccess() {
    this.lastAccess = Date.now()
    this.accessCount++
  }
}

/**
 * 高性能LRU缓存系统
 *
 * 特性：
 * - 🚀 O(1) 时间复杂度的读写操作
 * - 🧠 智能内存管理和TTL过期
 * - 📊 详细的统计信息和性能监控
 * - 🔄 批量操作和预热机制
 * - 🛡️ 线程安全和错误恢复
 */
export class LRUCache {
  constructor(options = {}) {
    // 配置参数
    this.maxSize = options.maxSize || 500 // 最大缓存条目数
    this.maxMemory = options.maxMemory || 50 * 1024 * 1024 // 最大内存50MB
    this.defaultTTL = options.defaultTTL || 30 * 60 * 1000 // 30分钟
    this.cleanupInterval = options.cleanupInterval || 5 * 60 * 1000 // 5分钟清理
    this.enableStats = options.enableStats !== false

    // 缓存存储
    this.cache = new Map()
    this.size = 0
    this.memoryUsage = 0

    // 双向链表
    this.head = new LRUNode('__head__', null)
    this.tail = new LRUNode('__tail__', null)
    this.head.next = this.tail
    this.tail.prev = this.head

    // 统计信息
    this.stats = {
      hits: 0,
      misses: 0,
      evictions: 0,
      expirations: 0,
      memoryCleanups: 0,
      totalRequests: 0,
      avgResponseTime: 0,
      peakMemoryUsage: 0,
      peakSize: 0
    }

    // 性能监控
    this.responseTimes = []
    this.lastCleanup = Date.now()

    // 启动定期清理
    this.startCleanupTimer()

    // 错误恢复
    this.errorCount = 0
    this.lastError = null

    console.log('[LRUCache] 初始化完成', {
      maxSize: this.maxSize,
      maxMemory: `${Math.round(this.maxMemory / 1024 / 1024)}MB`,
      defaultTTL: `${Math.round(this.defaultTTL / 1000)}s`
    })
  }

  /**
   * 获取缓存值
   * @param {string} key - 缓存键
   * @returns {*} 缓存值或null
   */
  get(key) {
    const startTime = performance.now()

    try {
      this.stats.totalRequests++

      const node = this.cache.get(key)

      if (!node) {
        this.stats.misses++
        this.recordResponseTime(startTime)
        return null
      }

      // 检查过期
      if (node.isExpired()) {
        this.delete(key)
        this.stats.misses++
        this.stats.expirations++
        this.recordResponseTime(startTime)
        return null
      }

      // 移动到头部(最近使用)
      this.moveToHead(node)
      node.updateAccess()

      this.stats.hits++
      this.recordResponseTime(startTime)

      return node.value
    } catch (error) {
      this.handleError('get', error)
      return null
    }
  }

  /**
   * 设置缓存值
   * @param {string} key - 缓存键
   * @param {*} value - 缓存值
   * @param {number} ttl - 过期时间(毫秒)
   * @returns {boolean} 是否设置成功
   */
  set(key, value, ttl = null) {
    const startTime = performance.now()

    try {
      // 计算节点大小
      const nodeSize = new LRUNode(key, value, ttl || this.defaultTTL).size

      // 检查内存限制
      if (nodeSize > this.maxMemory) {
        console.warn('[LRUCache] 单个缓存项超过内存限制', { key, size: nodeSize })
        return false
      }

      const existingNode = this.cache.get(key)

      if (existingNode) {
        // 更新现有节点
        this.memoryUsage -= existingNode.size
        existingNode.value = value
        existingNode.size = nodeSize
        existingNode.createTime = Date.now()
        existingNode.ttl = ttl || this.defaultTTL
        this.memoryUsage += nodeSize
        this.moveToHead(existingNode)
      } else {
        // 创建新节点
        const newNode = new LRUNode(key, value, ttl || this.defaultTTL)

        // 确保有足够空间
        this.ensureCapacity(newNode.size)

        this.cache.set(key, newNode)
        this.addToHead(newNode)
        this.size++
        this.memoryUsage += newNode.size
      }

      // 更新统计
      this.updateStats()
      this.recordResponseTime(startTime)

      return true
    } catch (error) {
      this.handleError('set', error)
      return false
    }
  }

  /**
   * 删除缓存项
   * @param {string} key - 缓存键
   * @returns {boolean} 是否删除成功
   */
  delete(key) {
    try {
      const node = this.cache.get(key)
      if (!node) return false

      this.cache.delete(key)
      this.removeNode(node)
      this.size--
      this.memoryUsage -= node.size

      return true
    } catch (error) {
      this.handleError('delete', error)
      return false
    }
  }

  /**
   * 批量设置
   * @param {Array} items - [{key, value, ttl}]
   * @returns {number} 成功设置的数量
   */
  setBatch(items) {
    let successCount = 0

    for (const item of items) {
      if (this.set(item.key, item.value, item.ttl)) {
        successCount++
      }
    }

    return successCount
  }

  /**
   * 批量获取
   * @param {Array} keys - 键数组
   * @returns {Object} 键值对结果
   */
  getBatch(keys) {
    const results = {}

    for (const key of keys) {
      results[key] = this.get(key)
    }

    return results
  }

  /**
   * 确保缓存容量
   * @param {number} newNodeSize - 新节点大小
   */
  ensureCapacity(newNodeSize) {
    // 检查数量限制
    while (this.size >= this.maxSize) {
      this.evictLRU()
    }

    // 检查内存限制
    while (this.memoryUsage + newNodeSize > this.maxMemory && this.size > 0) {
      this.evictLRU()
    }
  }

  /**
   * 淘汰最少使用的节点
   */
  evictLRU() {
    const tailNode = this.tail.prev
    if (tailNode !== this.head) {
      this.cache.delete(tailNode.key)
      this.removeNode(tailNode)
      this.size--
      this.memoryUsage -= tailNode.size
      this.stats.evictions++
    }
  }

  /**
   * 移动节点到头部
   * @param {LRUNode} node - 节点
   */
  moveToHead(node) {
    this.removeNode(node)
    this.addToHead(node)
  }

  /**
   * 添加节点到头部
   * @param {LRUNode} node - 节点
   */
  addToHead(node) {
    node.prev = this.head
    node.next = this.head.next
    this.head.next.prev = node
    this.head.next = node
  }

  /**
   * 移除节点
   * @param {LRUNode} node - 节点
   */
  removeNode(node) {
    node.prev.next = node.next
    node.next.prev = node.prev
  }

  /**
   * 清理过期项
   */
  cleanupExpired() {
    const now = Date.now()
    const expiredKeys = []

    for (const [key, node] of this.cache) {
      if (node.isExpired()) {
        expiredKeys.push(key)
      }
    }

    expiredKeys.forEach(key => {
      this.delete(key)
      this.stats.expirations++
    })

    if (expiredKeys.length > 0) {
      console.log(`[LRUCache] 清理过期项: ${expiredKeys.length}个`)
    }

    this.lastCleanup = now
  }

  /**
   * 智能内存清理
   */
  intelligentCleanup() {
    if (this.memoryUsage < this.maxMemory * 0.8) {
      return // 内存使用未达到80%，无需清理
    }

    // 获取所有节点并按访问频率排序
    const nodes = Array.from(this.cache.values())
    nodes.sort((a, b) => {
      // 综合考虑访问次数和最后访问时间
      const scoreA = a.accessCount / (Date.now() - a.lastAccess + 1)
      const scoreB = b.accessCount / (Date.now() - b.lastAccess + 1)
      return scoreA - scoreB
    })

    // 清理最不常用的25%
    const cleanupCount = Math.floor(nodes.length * 0.25)
    for (let i = 0; i < cleanupCount; i++) {
      this.delete(nodes[i].key)
    }

    this.stats.memoryCleanups++
    console.log(`[LRUCache] 智能清理: ${cleanupCount}个低频项`)
  }

  /**
   * 启动定期清理定时器
   */
  startCleanupTimer() {
    setInterval(() => {
      this.cleanupExpired()
      this.intelligentCleanup()
    }, this.cleanupInterval)
  }

  /**
   * 记录响应时间
   * @param {number} startTime - 开始时间
   */
  recordResponseTime(startTime) {
    if (!this.enableStats) return

    const responseTime = performance.now() - startTime
    this.responseTimes.push(responseTime)

    // 只保留最近1000次记录
    if (this.responseTimes.length > 1000) {
      this.responseTimes = this.responseTimes.slice(-1000)
    }

    // 计算平均响应时间
    this.stats.avgResponseTime = this.responseTimes.reduce((a, b) => a + b, 0) / this.responseTimes.length
  }

  /**
   * 更新统计信息
   */
  updateStats() {
    this.stats.peakMemoryUsage = Math.max(this.stats.peakMemoryUsage, this.memoryUsage)
    this.stats.peakSize = Math.max(this.stats.peakSize, this.size)
  }

  /**
   * 错误处理
   * @param {string} operation - 操作名称
   * @param {Error} error - 错误对象
   */
  handleError(operation, error) {
    this.errorCount++
    this.lastError = { operation, error: error.message, timestamp: Date.now() }

    console.error(`[LRUCache] ${operation}操作失败:`, error)

    // 错误恢复策略
    if (this.errorCount > 10) {
      console.warn('[LRUCache] 错误次数过多，执行清理')
      this.clear()
      this.errorCount = 0
    }
  }

  /**
   * 清空缓存
   */
  clear() {
    this.cache.clear()
    this.size = 0
    this.memoryUsage = 0
    this.head.next = this.tail
    this.tail.prev = this.head
    console.log('[LRUCache] 缓存已清空')
  }

  /**
   * 获取缓存统计信息
   * @returns {Object} 统计信息
   */
  getStats() {
    const hitRate = this.stats.totalRequests > 0
      ? (this.stats.hits / this.stats.totalRequests * 100).toFixed(2)
      : 0

    return {
      ...this.stats,
      hitRate: `${hitRate}%`,
      currentSize: this.size,
      currentMemoryUsage: `${Math.round(this.memoryUsage / 1024 / 1024 * 100) / 100}MB`,
      memoryUtilization: `${Math.round(this.memoryUsage / this.maxMemory * 100)}%`,
      avgResponseTimeMs: Math.round(this.stats.avgResponseTime * 100) / 100,
      errorCount: this.errorCount,
      lastError: this.lastError,
      uptime: Date.now() - this.lastCleanup
    }
  }

  /**
   * 获取性能报告
   * @returns {Object} 性能报告
   */
  getPerformanceReport() {
    const stats = this.getStats()

    return {
      summary: {
        status: stats.hitRate > 70 ? 'excellent' : stats.hitRate > 50 ? 'good' : 'needs_improvement',
        efficiency: `${stats.hitRate} 命中率`,
        memoryHealth: stats.memoryUtilization < 80 ? 'healthy' : 'high',
        responseTime: `${stats.avgResponseTimeMs}ms 平均响应`
      },
      recommendations: this.generateRecommendations(stats),
      trends: {
        hitTrend: this.calculateTrend('hits'),
        memoryTrend: this.calculateTrend('memory'),
        performanceTrend: this.calculateTrend('performance')
      }
    }
  }

  /**
   * 生成优化建议
   * @param {Object} stats - 统计信息
   * @returns {Array} 建议列表
   */
  generateRecommendations(stats) {
    const recommendations = []

    if (parseFloat(stats.hitRate) < 50) {
      recommendations.push({
        type: 'performance',
        priority: 'high',
        message: '缓存命中率较低，建议增加缓存大小或调整TTL策略'
      })
    }

    if (parseFloat(stats.memoryUtilization) > 85) {
      recommendations.push({
        type: 'memory',
        priority: 'high',
        message: '内存使用率过高，建议增加内存限制或减少缓存项大小'
      })
    }

    if (stats.avgResponseTimeMs > 10) {
      recommendations.push({
        type: 'performance',
        priority: 'medium',
        message: '响应时间偏高，建议优化缓存算法或减少数据处理'
      })
    }

    if (stats.evictions > stats.hits * 0.3) {
      recommendations.push({
        type: 'capacity',
        priority: 'medium',
        message: '频繁淘汰缓存项，建议增加缓存容量'
      })
    }

    return recommendations
  }

  /**
   * 计算趋势
   * @param {string} metric - 指标名称
   * @returns {string} 趋势描述
   */
  calculateTrend(metric) {
    // 简化的趋势计算，实际项目中可以更复杂
    return 'stable'
  }

  /**
   * 预热缓存
   * @param {Array} items - 预热数据 [{key, value, ttl}]
   * @returns {Promise<number>} 预热成功数量
   */
  async warmUp(items) {
    console.log(`[LRUCache] 开始预热缓存: ${items.length}个项目`)

    const successCount = this.setBatch(items)

    console.log(`[LRUCache] 缓存预热完成: ${successCount}/${items.length}`)

    return successCount
  }

  /**
   * 导出缓存状态(用于持久化)
   * @returns {Object} 缓存状态
   */
  export() {
    const data = []

    for (const [key, node] of this.cache) {
      if (!node.isExpired()) {
        data.push({
          key,
          value: node.value,
          createTime: node.createTime,
          accessCount: node.accessCount,
          ttl: node.ttl
        })
      }
    }

    return {
      data,
      stats: this.stats,
      timestamp: Date.now()
    }
  }

  /**
   * 导入缓存状态
   * @param {Object} state - 缓存状态
   * @returns {boolean} 是否成功
   */
  import(state) {
    try {
      this.clear()

      for (const item of state.data) {
        const remainingTTL = item.ttl - (Date.now() - item.createTime)
        if (remainingTTL > 0) {
          this.set(item.key, item.value, remainingTTL)
        }
      }

      console.log(`[LRUCache] 缓存状态导入完成: ${state.data.length}个项目`)
      return true
    } catch (error) {
      console.error('[LRUCache] 缓存状态导入失败:', error)
      return false
    }
  }
}

/**
 * 创建针对插槽渲染优化的缓存实例
 * @param {Object} options - 配置选项
 * @returns {LRUCache} 缓存实例
 */
export function createSlotRenderCache(options = {}) {
  return new LRUCache({
    maxSize: 1000, // 插槽渲染缓存更多项目
    maxMemory: 100 * 1024 * 1024, // 100MB内存
    defaultTTL: 60 * 60 * 1000, // 1小时TTL
    cleanupInterval: 10 * 60 * 1000, // 10分钟清理
    enableStats: true,
    ...options
  })
}

// 全局单例缓存实例
export const globalSlotCache = createSlotRenderCache()

// 开发环境下的调试工具
if (process.env.NODE_ENV === 'development') {
  window.__LRU_CACHE_DEBUG__ = {
    cache: globalSlotCache,
    stats: () => globalSlotCache.getStats(),
    report: () => globalSlotCache.getPerformanceReport(),
    clear: () => globalSlotCache.clear()
  }

  console.log('🛠️ [LRUCache] 调试工具已挂载到 window.__LRU_CACHE_DEBUG__')
}
