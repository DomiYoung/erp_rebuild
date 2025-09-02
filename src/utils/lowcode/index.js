// ========== 核心配置管理 ==========
export { UNIFIED_LOWCODE_CONFIG, ConfigValidator, ConfigConverter, ConfigMerger } from './core/UnifiedConfig.js'
// export { ConfigParser } from './ConfigParser.js' // TODO: File missing, commented out temporarily
export { routeConfigManager } from './core/routeConfigManager.js'
// export { storage, StorageManager } from './storage.js' // Removed: merged into UnifiedDataManager
export { default as DefaultConfigTemplates } from './core/DefaultConfigTemplates.js'
export { unifiedDataManager, UnifiedDataManager } from './core/UnifiedDataManager.js'

// ========== JSON配置工具 (v1.5新增) ==========
// export { default as JSONConfigAssistant } from './JSONConfigAssistant.js' // TODO: File missing, commented out temporarily
// export { default as JSONSchemaGenerator } from './JSONSchemaGenerator.js' // TODO: File missing, commented out temporarily

// ========== 事件和插槽系统 ==========
export { EventHandler } from './utils/EventHandler.js'
export { default as ModeEventBus } from './utils/ModeEventBus.js'
// export { SlotRenderer } from './SlotRenderer.js' // TODO: File missing, commented out temporarily
export { SlotConfigManager, slotConfigManager } from './rendering/SlotConfigManager.js'
// export { SlotActionManager } from './SlotActionManager.js' // TODO: File missing, commented out temporarily

// ========== 状态管理 ==========
// export { TabStateManager } from './TabStateManager.js' // TODO: File missing, commented out temporarily
// export { ConfigSyncManager } from './ConfigSyncManager.js' // TODO: File missing, commented out temporarily

// ========== API处理 ==========
// export { ApiResolver } from './ApiResolver.js' // TODO: File missing, commented out temporarily
// export { ApiResolverMixin } from './ApiResolverMixin.js' // TODO: File missing, commented out temporarily
// export { ApiConfigParser } from './ApiConfigParser.js' // TODO: File missing, commented out temporarily
// export { ApiTransformEngine } from './ApiTransformEngine.js' // TODO: File missing, commented out temporarily

// ========== 缓存系统 ==========
export { LRUCache } from './performance/LRUCache.js'
// export { default as ComponentCacheManager, getCacheManager, resetCacheManager } from './ComponentCacheManager.js' // TODO: File missing, commented out temporarily

// ========== 模板和脚本引擎 ==========
export { TemplateEngine } from './rendering/TemplateEngine.js'
// export { TemplatePrecompiler } from './TemplatePrecompiler.js' // TODO: File missing, commented out temporarily
// export { SecureScriptExecutor } from './SecureScriptExecutor.js' // TODO: File deleted, replaced by SafeCodeExecutor
// export { EnhancedScriptEngine } from './EnhancedScriptEngine.js' // TODO: File deleted, replaced by SafeCodeExecutor
// export { JSEngineIntegration } from './JSEngineIntegration.js' // TODO: File deleted, replaced by SafeCodeExecutor
export { SafeCodeExecutor } from './security/SafeCodeExecutor.js' // 新的安全代码执行器

// ========== 错误处理和监控 ==========
export { getErrorBoundaryManager } from './utils/ErrorBoundary.js'
export { getErrorLogger, logError, logWarning, logInfo } from './utils/ErrorLogger.js'
export { getDegradationManager } from './utils/GracefulDegradation.js'
export { PerformanceMonitor } from './performance/PerformanceMonitor.js'

// ========== 工具函数 ==========
export { deepMerge, isEmptyObject } from './utils/utils.js'
// export { generateHash, validateConfig } from './utils.js' // TODO: Functions missing, commented out temporarily

// ========== 其他管理器 ==========
// export { ConfigManagerEnhancer } from './ConfigManagerEnhancer.js' // TODO: File missing, commented out temporarily
// export { ConfigFormatAdapter } from './ConfigFormatAdapter.js' // TODO: File missing, commented out temporarily
// export { RouteConfigLoader } from './RouteConfigLoader.js' // TODO: File missing, commented out temporarily
// export { MultiTabConfigParser } from './MultiTabConfigParser.js' // TODO: File missing, commented out temporarily

// ========== 导出的其他功能 ==========
export { resolveApiConfig, createApiContext } from './utils/ApiConfigResolver.js'
export { ComponentFactory, componentFactory, ComponentSandboxFactory } from './core/ComponentFactory.js'

// ========== 上下文数据管理 (v1.5新增) ==========
export { createEnhancedContextData, createSimpleContextData, validateContextData } from './core/EnhancedContextData.js'

/**
 * v1.5统一的低代码管理器
 * 整合所有功能模块，提供统一接口
 */
export class LowCodeManager {
  constructor(options = {}) {
    this.options = {
      // 缓存配置
      enableCache: true,
      cacheSize: 100,
      
      // 性能监控
      enablePerformanceMonitor: true,
      
      // 错误处理
      enableErrorBoundary: true,
      
      // 调试模式
      debug: process.env.NODE_ENV === 'development',
      
      ...options
    }

    // 初始化核心系统
    this.initializeCore()
  }

  /**
   * 初始化核心系统
   */
  initializeCore() {
    // 缓存管理器
    if (this.options.enableCache) {
      // TODO: getCacheManager is missing, using LRUCache directly
      this.cacheManager = new LRUCache({
        maxSize: this.options.cacheSize || 100,
        namespace: 'oak_lowcode_v15'
      })
    }

    // 性能监控器
    if (this.options.enablePerformanceMonitor) {
      this.performanceMonitor = new PerformanceMonitor({
        enableReporting: this.options.debug
      })
    }

    // 错误边界管理器
    if (this.options.enableErrorBoundary) {
      this.errorBoundary = getErrorBoundaryManager()
    }

    if (this.options.debug) {
      console.log('[LowCodeManager] v1.5 初始化完成', {
        cache: !!this.cacheManager,
        performance: !!this.performanceMonitor,
        errorBoundary: !!this.errorBoundary
      })
    }
  }

  /**
   * 保存配置
   * @param {string} routerUrl - 路由URL
   * @param {Object} config - 配置对象
   * @param {Object} options - 选项
   */
  async saveConfig(routerUrl, config, options = {}) {
    try {
      // 性能监控开始
      const perfId = this.performanceMonitor && this.performanceMonitor.startMeasure('saveConfig')

      // 配置验证
      const validation = ConfigValidator.validate(config)
      if (!validation.isValid) {
        throw new Error('配置验证失败: ' + validation.errors.join(', '))
      }

      // TODO: routeConfigManager is missing, need to implement
      throw new Error('routeConfigManager not implemented yet')

      // 更新缓存
      if (this.cacheManager) {
        const cacheKey = this.cacheManager.generateKey('config', routerUrl)
        await this.cacheManager.set(cacheKey, config, { 
          ttl: 10 * 60 * 1000 // 配置缓存10分钟
        })
      }

      // 性能监控结束
      this.performanceMonitor && this.performanceMonitor.endMeasure(perfId)

      if (this.options.debug) {
        console.log('[LowCodeManager] 配置保存成功:', routerUrl)
      }

      return result
    } catch (error) {
      this.errorBoundary && this.errorBoundary.handleError(error, { operation: 'saveConfig', routerUrl })
      throw error
    }
  }

  /**
   * 加载配置
   * @param {string} routerUrl - 路由URL
   * @param {Object} options - 选项
   */
  async loadConfig(routerUrl, options = {}) {
    try {
      // 性能监控开始
      const perfId = this.performanceMonitor && this.performanceMonitor.startMeasure('loadConfig')

      // 检查缓存
      if (this.cacheManager) {
        const cacheKey = this.cacheManager.generateKey('config', routerUrl)
        const cached = await this.cacheManager.get(cacheKey)
        if (cached) {
          this.performanceMonitor && this.performanceMonitor.endMeasure(perfId)
          return cached
        }
      }

      // 从路由配置管理器加载
      const config = await routeConfigManager.getConfigByRoute(routerUrl, options)

      // 更新缓存
      if (config && this.cacheManager) {
        const cacheKey = this.cacheManager.generateKey('config', routerUrl)
        await this.cacheManager.set(cacheKey, config, {
          ttl: 10 * 60 * 1000
        })
      }

      // 性能监控结束
      this.performanceMonitor && this.performanceMonitor.endMeasure(perfId)

      return config
    } catch (error) {
      this.errorBoundary && this.errorBoundary.handleError(error, { operation: 'loadConfig', routerUrl })
      throw error
    }
  }

  /**
   * 清理缓存
   */
  clearCache() {
    if (this.cacheManager) {
      this.cacheManager.clear()
    }
  }

  /**
   * 获取统计信息
   */
  getStats() {
    return {
      cache: this.cacheManager && this.cacheManager.getStats(),
      performance: this.performanceMonitor && this.performanceMonitor.getStats(),
      version: '1.5.0'
    }
  }

  /**
   * 销毁管理器
   */
  destroy() {
    if (this.cacheManager) {
      // TODO: resetCacheManager is missing
      // resetCacheManager()
    }
    
    if (this.performanceMonitor) {
      this.performanceMonitor.cleanup()
    }
  }
}

// 创建默认实例
let defaultManager = null

/**
 * 获取默认低代码管理器实例
 * @param {Object} options - 配置选项
 */
export function getDefaultLowCodeManager(options = {}) {
  if (!defaultManager) {
    defaultManager = new LowCodeManager(options)
  }
  return defaultManager
}

/**
 * 重置默认管理器
 */
export function resetDefaultLowCodeManager() {
  if (defaultManager) {
    defaultManager.destroy()
    defaultManager = null
  }
}

/**
 * Vue插件安装
 * @param {Object} Vue - Vue构造函数
 * @param {Object} options - 插件选项
 */
export function install(Vue, options = {}) {
  const manager = new LowCodeManager(options)

  // 注入到Vue原型
  Vue.prototype.$lowcode = manager

  // 全局混入
  Vue.mixin({
    beforeCreate() {
      this.$lowcodeManager = manager
    },
    
    beforeDestroy() {
      // 组件销毁时清理相关缓存
      if (this.$route && manager.cacheManager) {
        const cacheKey = manager.cacheManager.generateKey('component', this.$route.path)
        manager.cacheManager.get(cacheKey).then(cached => {
          if (cached) {
            // 可以在这里添加组件缓存清理逻辑
          }
        })
      }
    }
  })

  if (options.debug) {
    console.log('[LowCodeManager] Vue插件安装完成', { options })
  }
}

// 默认导出
export default {
  LowCodeManager,
  getDefaultLowCodeManager,
  resetDefaultLowCodeManager,
  install,
  version: '1.5.0'
}