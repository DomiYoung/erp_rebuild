/**
 * ModeEventBus - 模式事件总线
 * 
 * 负责处理模式变更事件的分发和监听，支持事件的注册、发送和移除
 * 为低代码系统的模式管理提供统一的事件通信机制
 */
class ModeEventBus {
  constructor() {
    // 使用 Map 存储事件监听器，key 为事件名，value 为监听器数组
    this.listeners = new Map()
    
    // 用于调试和监控的事件计数器
    this.eventCounts = new Map()
    
    // 最大监听器数量限制，防止内存泄漏
    this.maxListeners = 100
  }

  /**
   * 注册事件监听器
   * @param {string} event - 事件名称
   * @param {function} callback - 回调函数
   * @param {object} options - 选项配置
   * @param {boolean} options.once - 是否只执行一次
   * @returns {function} 取消监听的函数
   */
  on(event, callback, options = {}) {
    if (typeof event !== 'string' || !event.trim()) {
      throw new Error('Event name must be a non-empty string')
    }
    
    if (typeof callback !== 'function') {
      throw new Error('Callback must be a function')
    }

    // 初始化事件监听器数组
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
      this.eventCounts.set(event, 0)
    }

    const eventListeners = this.listeners.get(event)
    
    // 检查监听器数量限制
    if (eventListeners.length >= this.maxListeners) {
      console.warn(`Event "${event}" has reached maximum listeners limit (${this.maxListeners})`)
    }

    // 创建监听器对象
    const listener = {
      callback,
      once: options.once || false,
      id: this._generateListenerId()
    }

    eventListeners.push(listener)

    // 返回取消监听的函数
    return () => this.off(event, callback)
  }

  /**
   * 注册一次性事件监听器
   * @param {string} event - 事件名称
   * @param {function} callback - 回调函数
   * @returns {function} 取消监听的函数
   */
  once(event, callback) {
    return this.on(event, callback, { once: true })
  }

  /**
   * 移除事件监听器
   * @param {string} event - 事件名称
   * @param {function} callback - 要移除的回调函数，如果不提供则移除所有监听器
   */
  off(event, callback) {
    if (!this.listeners.has(event)) {
      return
    }

    const eventListeners = this.listeners.get(event)

    if (!callback) {
      // 如果没有指定回调函数，移除所有监听器
      eventListeners.length = 0
      return
    }

    // 移除指定的回调函数
    const index = eventListeners.findIndex(listener => listener.callback === callback)
    if (index !== -1) {
      eventListeners.splice(index, 1)
    }

    // 如果没有监听器了，清理事件
    if (eventListeners.length === 0) {
      this.listeners.delete(event)
      this.eventCounts.delete(event)
    }
  }

  /**
   * 发送事件
   * @param {string} event - 事件名称
   * @param {*} data - 事件数据
   * @returns {boolean} 是否有监听器处理了该事件
   */
  emit(event, data) {
    if (!this.listeners.has(event)) {
      return false
    }

    const eventListeners = this.listeners.get(event)
    const listenersToRemove = []

    // 更新事件计数
    const currentCount = this.eventCounts.get(event) || 0
    this.eventCounts.set(event, currentCount + 1)

    // 创建事件对象
    const eventObject = {
      type: event,
      data,
      timestamp: Date.now(),
      preventDefault: false
    }

    // 执行所有监听器
    let hasListeners = false
    for (let i = 0; i < eventListeners.length; i++) {
      const listener = eventListeners[i]
      hasListeners = true

      try {
        // 执行回调函数
        listener.callback(eventObject)
        
        // 如果是一次性监听器，标记为需要移除
        if (listener.once) {
          listenersToRemove.push(i)
        }
      } catch (error) {
        console.error(`Error in event listener for "${event}":`, error)
        // 继续执行其他监听器，不因为一个监听器出错而中断
      }
    }

    // 移除一次性监听器（从后往前移除，避免索引问题）
    for (let i = listenersToRemove.length - 1; i >= 0; i--) {
      eventListeners.splice(listenersToRemove[i], 1)
    }

    // 如果没有监听器了，清理事件
    if (eventListeners.length === 0) {
      this.listeners.delete(event)
      this.eventCounts.delete(event)
    }

    return hasListeners
  }

  /**
   * 获取指定事件的监听器数量
   * @param {string} event - 事件名称
   * @returns {number} 监听器数量
   */
  listenerCount(event) {
    if (!this.listeners.has(event)) {
      return 0
    }
    return this.listeners.get(event).length
  }

  /**
   * 获取所有事件名称
   * @returns {string[]} 事件名称数组
   */
  eventNames() {
    return Array.from(this.listeners.keys())
  }

  /**
   * 获取事件统计信息
   * @returns {object} 包含事件计数和监听器信息的对象
   */
  getStats() {
    const stats = {
      totalEvents: this.listeners.size,
      totalListeners: 0,
      eventDetails: {}
    }

    for (const [event, listeners] of this.listeners) {
      stats.totalListeners += listeners.length
      stats.eventDetails[event] = {
        listenerCount: listeners.length,
        emitCount: this.eventCounts.get(event) || 0
      }
    }

    return stats
  }

  /**
   * 清除所有事件监听器
   */
  removeAllListeners() {
    this.listeners.clear()
    this.eventCounts.clear()
  }

  /**
   * 设置最大监听器数量
   * @param {number} max - 最大监听器数量
   */
  setMaxListeners(max) {
    if (typeof max !== 'number' || max < 0) {
      throw new Error('Max listeners must be a non-negative number')
    }
    this.maxListeners = max
  }

  /**
   * 生成监听器唯一ID
   * @private
   * @returns {string} 唯一ID
   */
  _generateListenerId() {
    return `listener_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
}

/**
 * 内置事件类型常量定义
 * 定义了低代码系统中常用的事件类型
 */
ModeEventBus.EVENTS = {
  // 模式相关事件
  MODE_CHANGED: 'mode:changed',           // 模式已改变
  MODE_DETECTING: 'mode:detecting',       // 正在检测模式
  MODE_DETECTED: 'mode:detected',         // 模式检测完成
  MODE_SWITCH_REQUESTED: 'mode:switch:requested', // 请求切换模式
  MODE_SWITCH_COMPLETED: 'mode:switch:completed', // 模式切换完成
  MODE_SWITCH_FAILED: 'mode:switch:failed',       // 模式切换失败

  // 配置相关事件
  CONFIG_LOADED: 'config:loaded',         // 配置已加载
  CONFIG_LOADING: 'config:loading',       // 正在加载配置
  CONFIG_SAVED: 'config:saved',           // 配置已保存
  CONFIG_SAVING: 'config:saving',         // 正在保存配置
  CONFIG_CLEARED: 'config:cleared',       // 配置已清空
  CONFIG_CHANGED: 'config:changed',       // 配置已改变

  // 错误相关事件
  ERROR_OCCURRED: 'error:occurred',       // 发生错误
  ERROR_RECOVERED: 'error:recovered',     // 错误已恢复
  
  // 系统相关事件
  SYSTEM_READY: 'system:ready',           // 系统就绪
  SYSTEM_DESTROYED: 'system:destroyed'    // 系统销毁
}

/**
 * 事件数据结构模板
 * 提供标准的事件数据格式
 */
ModeEventBus.EVENT_TEMPLATES = {
  MODE_CHANGED: {
    previousMode: null,
    currentMode: null,
    routeUrl: null,
    timestamp: null,
    trigger: null // 'auto' | 'manual' | 'api'
  },
  
  CONFIG_LOADED: {
    configId: null,
    routeUrl: null,
    hasData: false,
    loadTime: null,
    dataSize: null
  },
  
  ERROR_OCCURRED: {
    errorType: null,
    errorCode: null,
    message: null,
    details: null,
    context: null
  }
}

export default ModeEventBus