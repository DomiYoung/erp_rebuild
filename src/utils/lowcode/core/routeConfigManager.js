/**
 * 路由配置管理器
 * 
 * @description
 * 统一管理低代码系统的路由配置，包括配置的存储、加载、更新和缓存
 * 
 * @author Claude Assistant
 * @created 2025-07-23
 * @version 1.0.0
 */

import { unifiedDataManager } from './UnifiedDataManager.js'
import DefaultConfigTemplates from './DefaultConfigTemplates.js'
import ConfigMerger from './ConfigMerger.js'

/**
 * 路由配置管理器类
 */
export class RouteConfigManager {
  constructor() {
    // 配置缓存
    this.configCache = new Map()

    // 路由映射表
    this.routeMap = new Map()

    // 初始化
    this.init()
  }

  /**
   * 初始化管理器
   */
  init() {
    console.log('[RouteConfigManager] 初始化路由配置管理器')
  }

  /**
   * 根据路由获取配置
   * @param {string} route - 路由路径
   * @param {Object} options - 选项
   * @returns {Promise<Object>} 配置对象
   */
  async getConfigByRoute(route, options = {}) {
    try {
      // 检查缓存
      if (this.configCache.has(route) && !options.forceReload) {
        return this.configCache.get(route)
      }

      // 从数据管理器获取配置
      const config = await unifiedDataManager.getConfigByRoute(route, options.routeData)

      if (config) {
        // 缓存配置
        this.configCache.set(route, config)
        return config
      }

      // 如果没有配置，返回默认配置
      return this.getDefaultConfigForRoute(route, options)
    } catch (error) {
      console.error('[RouteConfigManager] 获取路由配置失败:', error)
      throw error
    }
  }

  /**
   * 保存路由配置
   * @param {string} route - 路由路径
   * @param {Object} config - 配置对象
   * @param {Object} options - 选项
   * @returns {Promise<boolean>} 是否成功
   */
  async saveConfigForRoute(route, config, options = {}) {
    try {
      // 验证配置
      if (!this.validateConfig(config)) {
        throw new Error('配置验证失败')
      }

      // 保存到数据管理器
      const result = await unifiedDataManager.saveConfigForRoute(route, config, options.routeData)

      if (result) {
        // 更新缓存
        this.configCache.set(route, config)

        // 更新路由映射
        if (config.metadata && config.metadata.id) {
          this.routeMap.set(config.metadata.id, route)
        }
      }

      return result
    } catch (error) {
      console.error('[RouteConfigManager] 保存路由配置失败:', error)
      throw error
    }
  }

  /**
   * 更新路由配置
   * @param {string} route - 路由路径
   * @param {Object} updates - 更新内容
   * @returns {Promise<Object>} 更新后的配置
   */
  async updateConfigForRoute(route, updates) {
    try {
      // 获取现有配置
      const existingConfig = await this.getConfigByRoute(route)

      if (!existingConfig) {
        throw new Error('配置不存在')
      }

      // 合并更新
      const updatedConfig = ConfigMerger.deepMerge(existingConfig, updates)

      // 更新时间戳
      if (updatedConfig.metadata) {
        updatedConfig.metadata.updateTime = new Date().toISOString()
      }

      // 保存更新
      await this.saveConfigForRoute(route, updatedConfig)

      return updatedConfig
    } catch (error) {
      console.error('[RouteConfigManager] 更新路由配置失败:', error)
      throw error
    }
  }

  /**
   * 删除路由配置
   * @param {string} route - 路由路径
   * @returns {Promise<boolean>} 是否成功
   */
  async deleteConfigForRoute(route) {
    try {
      // 从缓存中删除
      this.configCache.delete(route)

      // 调用数据管理器删除
      // 注意：实际实现可能需要添加到UnifiedDataManager
      console.warn('[RouteConfigManager] 删除功能待实现')

      return true
    } catch (error) {
      console.error('[RouteConfigManager] 删除路由配置失败:', error)
      throw error
    }
  }

  /**
   * 获取路由的默认配置
   * @param {string} route - 路由路径
   * @param {Object} options - 选项
   * @returns {Object} 默认配置
   */
  getDefaultConfigForRoute(route, options = {}) {
    // 根据路由特征判断配置类型
    let configType = 'oak-list' // 默认类型

    if (route.includes('detail') || route.includes('form')) {
      configType = 'oak-detail'
    } else if (route.includes('tab')) {
      configType = 'multi-tab'
    }

    // 获取默认配置模板
    let defaultConfig
    switch (configType) {
      case 'multi-tab':
        defaultConfig = DefaultConfigTemplates.getMultiTabConfig()
        break
      case 'oak-detail':
        defaultConfig = DefaultConfigTemplates.getOakDetailConfig()
        break
      default:
        defaultConfig = DefaultConfigTemplates.getOakListConfig()
    }

    // 设置路由信息
    if (defaultConfig.metadata) {
      defaultConfig.metadata.route = route
      defaultConfig.metadata.createTime = new Date().toISOString()
    }

    // 如果有路由数据，合并进去
    if (options.routeData) {
      defaultConfig.routeData = options.routeData
    }

    return defaultConfig
  }

  /**
   * 验证配置
   * @param {Object} config - 配置对象
   * @returns {boolean} 是否有效
   */
  validateConfig(config) {
    if (!config || typeof config !== 'object') {
      return false
    }

    // 必需字段检查
    if (!config.metadata) {
      console.error('[RouteConfigManager] 配置缺少metadata字段')
      return false
    }

    // 配置类型检查
    const validTypes = ['multi-tab', 'oak-list', 'oak-detail']
    if (config.metadata.category && !validTypes.includes(config.metadata.category)) {
      console.error('[RouteConfigManager] 无效的配置类型:', config.metadata.category)
      return false
    }

    return true
  }

  /**
   * 清理缓存
   * @param {string} route - 可选，指定路由
   */
  clearCache(route) {
    if (route) {
      this.configCache.delete(route)
    } else {
      this.configCache.clear()
    }
  }

  /**
   * 获取所有缓存的路由
   * @returns {Array<string>} 路由列表
   */
  getCachedRoutes() {
    return Array.from(this.configCache.keys())
  }

  /**
   * 根据配置ID获取路由
   * @param {string} configId - 配置ID
   * @returns {string|null} 路由路径
   */
  getRouteByConfigId(configId) {
    return this.routeMap.get(configId) || null
  }
}

// 创建单例实例
export const routeConfigManager = new RouteConfigManager()

// 默认导出
export default routeConfigManager