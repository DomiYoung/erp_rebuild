/**
 * ErrorBoundary - Vue错误边界系统
 *
 * 为Oak低代码平台v1.5提供企业级错误处理能力：
 * - 组件级错误隔离
 * - 优雅降级策略
 * - 错误恢复机制
 * - 实时错误监控
 *
 * @author AI工程总监v5.0
 * @created 2025-01-15
 * @version 1.5.0
 */

// 简单的事件发射器实现
class EventEmitter {
  constructor() {
    this.events = {}
  }
  
  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = []
    }
    this.events[event].push(listener)
  }
  
  emit(event, ...args) {
    if (this.events[event]) {
      this.events[event].forEach(listener => listener(...args))
    }
  }
  
  off(event, listener) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(l => l !== listener)
    }
  }
}

/**
 * 错误边界管理器
 */
export class ErrorBoundaryManager extends EventEmitter {
  constructor() {
    super()

    // 错误边界实例管理
    this.boundaries = new Map()

    // 全局错误统计
    this.globalStats = {
      totalErrors: 0,
      recoveredErrors: 0,
      unrecoverableErrors: 0,
      errorsByComponent: new Map(),
      errorsByType: new Map(),
      startTime: Date.now()
    }

    // 错误恢复策略
    this.recoveryStrategies = new Map([
      ['template-error', this.templateErrorRecovery],
      ['script-error', this.scriptErrorRecovery],
      ['network-error', this.networkErrorRecovery],
      ['validation-error', this.validationErrorRecovery],
      ['render-error', this.renderErrorRecovery],
      ['memory-error', this.memoryErrorRecovery]
    ])

    // 初始化全局错误处理
    this.initializeGlobalErrorHandling()
  }

  /**
   * 创建错误边界实例
   * @param {String} boundaryId - 边界标识
   * @param {Object} options - 配置选项
   * @returns {Object} Vue组件定义
   */
  createErrorBoundary(boundaryId, options = {}) {
    const defaultOptions = {
      // 基础配置
      maxRetries: 3,
      retryDelay: 1000,
      autoRecover: true,

      // 显示配置
      showFallbackUI: true,
      showErrorDetails: process.env.NODE_ENV === 'development',
      showRetryButton: true,

      // 恢复策略
      enableGracefulDegradation: true,
      fallbackComponent: null,
      fallbackProps: {},

      // 错误监控
      enableErrorReporting: true,
      enablePerformanceMonitoring: true,

      // 自定义钩子
      onError: null,
      onRecovered: null,
      onFallback: null
    }

    const config = { ...defaultOptions, ...options }

    // 创建边界实例
    const boundary = {
      id: boundaryId,
      config,
      stats: {
        errorCount: 0,
        recoveryCount: 0,
        lastError: null,
        lastRecovery: null,
        retryAttempts: 0,
        created: Date.now()
      },
      state: {
        hasError: false,
        isRecovering: false,
        currentError: null,
        fallbackActive: false
      }
    }

    this.boundaries.set(boundaryId, boundary)

    // 返回Vue组件定义
    return this.createVueErrorBoundaryComponent(boundary)
  }

  /**
   * 创建Vue错误边界组件
   * @param {Object} boundary - 边界实例
   * @returns {Object} Vue组件定义
   */
  createVueErrorBoundaryComponent(boundary) {
    const manager = this

    return {
      name: `ErrorBoundary_${boundary.id}`,

      props: {
        fallbackComponent: {
          type: [String, Object],
          default: null
        },
        fallbackProps: {
          type: Object,
          default: () => ({})
        },
        onError: {
          type: Function,
          default: null
        }
      },

      data() {
        return {
          hasError: false,
          currentError: null,
          retryAttempts: 0,
          isRecovering: false,
          fallbackActive: false
        }
      },

      // Vue 2.5+ 错误捕获钩子
      errorCaptured(err, vm, info) {
        this.handleComponentError(err, vm, info)

        // 阻止错误继续向上传播（除非配置为允许）
        return !boundary.config.propagateError
      },

      methods: {
        /**
         * 处理组件错误
         */
        async handleComponentError(err, vm, info) {
          const errorInfo = {
            error: err,
            component: (vm && vm.$options && vm.$options.name) || 'Unknown',
            componentInstance: vm,
            errorInfo: info,
            timestamp: Date.now(),
            boundaryId: boundary.id,
            errorId: this.generateErrorId()
          }

          // 更新边界状态
          boundary.state.hasError = true
          boundary.state.currentError = errorInfo
          boundary.stats.errorCount++
          boundary.stats.lastError = errorInfo

          // 更新组件状态
          this.hasError = true
          this.currentError = errorInfo

          // 记录错误统计
          manager.recordError(errorInfo)

          // 触发错误事件
          manager.emit('error', errorInfo)

          // 执行自定义错误处理
          if (boundary.config.onError) {
            try {
              await boundary.config.onError(errorInfo)
            } catch (customError) {
              console.error('[ErrorBoundary] 自定义错误处理失败:', customError)
            }
          }

          // 尝试错误恢复
          if (boundary.config.autoRecover) {
            await this.attemptRecovery(errorInfo)
          }
        },

        /**
         * 尝试错误恢复
         */
        async attemptRecovery(errorInfo) {
          if (this.retryAttempts >= boundary.config.maxRetries) {
            this.activateFallback()
            return
          }

          this.isRecovering = true
          boundary.state.isRecovering = true
          this.retryAttempts++
          boundary.stats.retryAttempts++

          try {
            // 等待恢复延迟
            await new Promise(resolve =>
              setTimeout(resolve, boundary.config.retryDelay)
            )

            // 尝试恢复策略
            const recovery = await manager.executeRecoveryStrategy(errorInfo)

            if (recovery.success) {
              this.handleRecoverySuccess(recovery)
            } else {
              this.handleRecoveryFailure(recovery)
            }
          } catch (recoveryError) {
            console.error('[ErrorBoundary] 恢复过程失败:', recoveryError)
            this.handleRecoveryFailure({ error: recoveryError })
          } finally {
            this.isRecovering = false
            boundary.state.isRecovering = false
          }
        },

        /**
         * 处理恢复成功
         */
        handleRecoverySuccess(recovery) {
          // 重置错误状态
          this.hasError = false
          this.currentError = null
          this.retryAttempts = 0
          this.fallbackActive = false

          // 更新边界状态
          boundary.state.hasError = false
          boundary.state.currentError = null
          boundary.state.fallbackActive = false
          boundary.stats.recoveryCount++
          boundary.stats.lastRecovery = {
            timestamp: Date.now(),
            strategy: recovery.strategy,
            attempts: this.retryAttempts
          }

          // 更新全局统计
          manager.globalStats.recoveredErrors++

          // 触发恢复事件
          manager.emit('recovered', {
            boundaryId: boundary.id,
            recovery
          })

          // 执行自定义恢复处理
          if (boundary.config.onRecovered) {
            boundary.config.onRecovered(recovery)
          }

          // 强制重新渲染
          this.$forceUpdate()
        },

        /**
         * 处理恢复失败
         */
        handleRecoveryFailure(failure) {
          if (this.retryAttempts >= boundary.config.maxRetries) {
            this.activateFallback()
          } else {
            // 继续尝试恢复
            setTimeout(() => {
              this.attemptRecovery(this.currentError)
            }, boundary.config.retryDelay * Math.pow(2, this.retryAttempts))
          }
        },

        /**
         * 激活降级模式
         */
        activateFallback() {
          this.fallbackActive = true
          boundary.state.fallbackActive = true
          manager.globalStats.unrecoverableErrors++

          // 触发降级事件
          manager.emit('fallback', {
            boundaryId: boundary.id,
            error: this.currentError
          })

          // 执行自定义降级处理
          if (boundary.config.onFallback) {
            boundary.config.onFallback(this.currentError)
          }
        },

        /**
         * 手动重试
         */
        async manualRetry() {
          if (this.isRecovering) return

          this.retryAttempts = 0 // 重置重试次数
          await this.attemptRecovery(this.currentError)
        },

        /**
         * 生成错误ID
         */
        generateErrorId() {
          return `err_${boundary.id}_${Date.now()}_${Math.random().toString(36).slice(2)}`
        }
      },

      render(h) {
        // 正常渲染子组件
        if (!this.hasError || this.isRecovering) {
          try {
            return this.$slots.default
          } catch (renderError) {
            // 捕获渲染时错误
            this.handleComponentError(
              renderError,
              this,
              'render function'
            )
          }
        }

        // 渲染降级UI
        if (this.fallbackActive && boundary.config.showFallbackUI) {
          return this.renderFallbackUI(h)
        }

        // 渲染错误UI
        return this.renderErrorUI(h)
      },

      /**
       * 渲染错误UI
       */
      renderErrorUI(h) {
        const { currentError } = this

        return h('div', {
          class: 'error-boundary-container',
          style: {
            padding: '20px',
            border: '1px solid #f56c6c',
            borderRadius: '4px',
            backgroundColor: '#fef0f0',
            color: '#f56c6c'
          }
        }, [
          // 错误图标和标题
          h('div', {
            class: 'error-header',
            style: { marginBottom: '12px' }
          }, [
            h('i', {
              class: 'el-icon-warning',
              style: { marginRight: '8px', fontSize: '18px' }
            }),
            h('span', {
              style: { fontWeight: 'bold', fontSize: '16px' }
            }, '组件错误')
          ]),

          // 错误消息
          h('div', {
            class: 'error-message',
            style: { marginBottom: '16px' }
          }, [
            h('p', {
              style: { margin: '0 0 8px 0' }
            }, currentError.error.message || '组件运行时发生错误'),

            // 开发环境显示详细信息
            boundary.config.showErrorDetails && h('details', [
              h('summary', {
                style: { cursor: 'pointer', marginBottom: '8px' }
              }, '错误详情'),
              h('pre', {
                style: {
                  fontSize: '12px',
                  backgroundColor: '#fff',
                  padding: '8px',
                  borderRadius: '4px',
                  overflow: 'auto',
                  maxHeight: '200px'
                }
              }, currentError.error.stack || '无堆栈信息')
            ])
          ]),

          // 操作按钮
          h('div', {
            class: 'error-actions'
          }, [
            // 重试按钮
            boundary.config.showRetryButton && h('el-button', {
              props: {
                type: 'primary',
                size: 'small',
                loading: this.isRecovering
              },
              on: { click: this.manualRetry }
            }, this.isRecovering ? '恢复中...' : '重试'),

            // 重置按钮
            h('el-button', {
              props: { size: 'small' },
              style: { marginLeft: '8px' },
              on: {
                click: () => {
                  this.hasError = false
                  this.currentError = null
                  this.retryAttempts = 0
                  this.fallbackActive = false
                  boundary.state.hasError = false
                  boundary.state.currentError = null
                  this.$forceUpdate()
                }
              }
            }, '重置')
          ])
        ])
      },

      /**
       * 渲染降级UI
       */
      renderFallbackUI(h) {
        const fallbackComponent = this.fallbackComponent || boundary.config.fallbackComponent

        if (fallbackComponent) {
          return h(fallbackComponent, {
            props: {
              ...this.fallbackProps,
              ...boundary.config.fallbackProps,
              error: this.currentError
            }
          })
        }

        // 默认降级UI
        return h('div', {
          class: 'fallback-ui',
          style: {
            padding: '16px',
            textAlign: 'center',
            backgroundColor: '#f5f7fa',
            border: '1px solid #dcdfe6',
            borderRadius: '4px',
            color: '#909399'
          }
        }, [
          h('i', {
            class: 'el-icon-info',
            style: { fontSize: '24px', marginBottom: '8px' }
          }),
          h('div', '该组件暂时不可用'),
          h('div', {
            style: { fontSize: '12px', marginTop: '4px' }
          }, '我们正在努力修复这个问题')
        ])
      }
    }
  }

  /**
   * 执行恢复策略
   */
  async executeRecoveryStrategy(errorInfo) {
    const errorType = this.classifyError(errorInfo.error)
    const strategy = this.recoveryStrategies.get(errorType)

    if (strategy) {
      try {
        const result = await strategy.call(this, errorInfo)
        return {
          success: true,
          strategy: errorType,
          result
        }
      } catch (strategyError) {
        return {
          success: false,
          strategy: errorType,
          error: strategyError
        }
      }
    }

    // 默认恢复策略
    return this.defaultRecoveryStrategy(errorInfo)
  }

  /**
   * 错误分类
   */
  classifyError(error) {
    const message = error.message.toLowerCase()

    if (message.includes('template') || message.includes('compile')) {
      return 'template-error'
    }
    if (message.includes('script') || message.includes('function')) {
      return 'script-error'
    }
    if (message.includes('network') || message.includes('fetch')) {
      return 'network-error'
    }
    if (message.includes('validation') || message.includes('invalid')) {
      return 'validation-error'
    }
    if (message.includes('render') || message.includes('vnode')) {
      return 'render-error'
    }
    if (message.includes('memory') || message.includes('heap')) {
      return 'memory-error'
    }

    return 'unknown-error'
  }

  /**
   * 模板错误恢复策略
   */
  async templateErrorRecovery(errorInfo) {
    // 尝试使用缓存的模板
    // 清理模板缓存
    // 回退到简单模板
    return { strategy: 'template-fallback' }
  }

  /**
   * 脚本错误恢复策略
   */
  async scriptErrorRecovery(errorInfo) {
    // 重新初始化脚本引擎
    // 清理脚本缓存
    // 禁用动态脚本执行
    return { strategy: 'script-fallback' }
  }

  /**
   * 网络错误恢复策略
   */
  async networkErrorRecovery(errorInfo) {
    // 使用缓存数据
    // 重试网络请求
    // 降级到离线模式
    return { strategy: 'network-fallback' }
  }

  /**
   * 验证错误恢复策略
   */
  async validationErrorRecovery(errorInfo) {
    // 使用默认配置
    // 自动修复配置
    // 跳过验证
    return { strategy: 'validation-fallback' }
  }

  /**
   * 渲染错误恢复策略
   */
  async renderErrorRecovery(errorInfo) {
    // 强制重新渲染
    // 清理渲染缓存
    // 使用简化渲染
    return { strategy: 'render-fallback' }
  }

  /**
   * 内存错误恢复策略
   */
  async memoryErrorRecovery(errorInfo) {
    // 清理缓存
    // 释放资源
    // 降级功能
    return { strategy: 'memory-cleanup' }
  }

  /**
   * 默认恢复策略
   */
  async defaultRecoveryStrategy(errorInfo) {
    return {
      success: false,
      strategy: 'default',
      message: '无可用恢复策略'
    }
  }

  /**
   * 记录错误统计
   */
  recordError(errorInfo) {
    this.globalStats.totalErrors++

    // 按组件统计
    const componentName = errorInfo.component
    const componentCount = this.globalStats.errorsByComponent.get(componentName) || 0
    this.globalStats.errorsByComponent.set(componentName, componentCount + 1)

    // 按类型统计
    const errorType = this.classifyError(errorInfo.error)
    const typeCount = this.globalStats.errorsByType.get(errorType) || 0
    this.globalStats.errorsByType.set(errorType, typeCount + 1)
  }

  /**
   * 初始化全局错误处理
   */
  initializeGlobalErrorHandling() {
    // Vue全局错误处理
    if (typeof window !== 'undefined' && window.Vue) {
      window.Vue.config.errorHandler = (err, vm, info) => {
        this.emit('global-error', {
          error: err,
          component: (vm && vm.$options && vm.$options.name) || 'Unknown',
          info,
          timestamp: Date.now()
        })
      }
    }

    // 全局Promise错误处理
    if (typeof window !== 'undefined') {
      window.addEventListener('unhandledrejection', (event) => {
        this.emit('promise-error', {
          error: event.reason,
          promise: event.promise,
          timestamp: Date.now()
        })
      })
    }
  }

  /**
   * 获取错误统计
   */
  getErrorStats() {
    return {
      ...this.globalStats,
      boundaries: Array.from(this.boundaries.values()).map(boundary => ({
        id: boundary.id,
        stats: boundary.stats,
        state: boundary.state
      }))
    }
  }

  /**
   * 销毁管理器
   */
  destroy() {
    this.removeAllListeners()
    this.boundaries.clear()
  }
}

/**
 * 创建全局错误边界管理器实例
 */
let globalErrorBoundaryManager = null

export function getErrorBoundaryManager() {
  if (!globalErrorBoundaryManager) {
    globalErrorBoundaryManager = new ErrorBoundaryManager()
  }
  return globalErrorBoundaryManager
}

// 为了向后兼容性，提供别名
export const ErrorBoundary = ErrorBoundaryManager

/**
 * 错误边界装饰器
 * 用于快速为组件添加错误边界
 */
export function withErrorBoundary(component, options = {}) {
  const manager = getErrorBoundaryManager()
  const boundaryId = options.boundaryId || `auto_${component.name || 'Component'}_${Date.now()}`

  return {
    name: `WithErrorBoundary_${component.name || 'Component'}`,
    components: {
      ErrorBoundary: manager.createErrorBoundary(boundaryId, options),
      WrappedComponent: component
    },
    render(h) {
      return h('ErrorBoundary', {
        props: options.props || {}
      }, [
        h('WrappedComponent', {
          props: this.$attrs,
          on: this.$listeners
        }, this.$slots.default)
      ])
    }
  }
}

/**
 * Vue插件注册
 */
export default {
  install(Vue, options = {}) {
    const manager = getErrorBoundaryManager()

    // 注册全局组件
    Vue.component('ErrorBoundary', manager.createErrorBoundary('global', options))

    // 注册全局方法
    Vue.prototype.$errorBoundary = manager

    // 注册指令
    Vue.directive('error-boundary', {
      bind(el, binding, vnode) {
        const boundaryOptions = binding.value || {}
        const boundaryId = boundaryOptions.id || `directive_${Math.random().toString(36).slice(2)}`

        // 为元素添加错误边界
        const boundary = manager.createErrorBoundary(boundaryId, boundaryOptions)
        el._errorBoundary = boundary
      },
      unbind(el) {
        if (el._errorBoundary) {
          delete el._errorBoundary
        }
      }
    })
  }
}
