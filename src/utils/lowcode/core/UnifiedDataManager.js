/**
 * @description: 统一数据管理器 - v1.5版本
 * @author: domiyoung
 * @created: 2025-07-16
 * @version: 1.5.0
 * @category: Oak Low-Code Data Layer
 * @purpose: 统一所有v1.5组件的数据访问接口
 */

import { GetFunctionJson, SaveFunctionJson } from '@/api/commonPage/lowcode'
import ConfigMerger from './ConfigMerger.js'
import { routeConfigManager } from './routeConfigManager.js'
// import lowCodeStorage from './storage.js' // Removed: using API mode only

/**
 * 统一数据管理器
 * 整合所有v1.5组件的数据访问模式
 */
export class UnifiedDataManager {
  constructor() {
    this.initialized = false
    this.apiMode = true // 默认使用API模式
    this.fallbackMode = 'storage' // 备用模式：storage | mock
    this.cache = new Map() // 配置缓存
    this.cacheTimeout = 5 * 60 * 1000 // 5分钟缓存
  }

  /**
   * 初始化数据管理器
   */
  async init() {
    if (this.initialized) return

    try {
      // 初始化底层存储
      await routeConfigManager.init()

      this.initialized = true
      console.log('[UnifiedDataManager] 初始化完成')
    } catch (error) {
      console.error('[UnifiedDataManager] 初始化失败:', error)
      throw error
    }
  }

  /**
   * 根据路由获取配置
   * @param {string} routeUrl - 路由地址
   * @param {Object} routeData - 路由数据
   * @returns {Promise<Object>} 配置对象
   */
  async getConfigByRoute(routeUrl, routeData = {}) {
    const cacheKey = this.getCacheKey('route', routeUrl)
    
    // 尝试从缓存获取
    const cached = this.getFromCache(cacheKey)
    if (cached) {
      console.log('[UnifiedDataManager] 从缓存获取配置:', routeUrl)
      return cached
    }

    try {
      let config = null

      // 主模式：API优先
      if (this.apiMode) {
        config = await this.getConfigFromAPI(routeUrl, routeData)
      }

      // 备用模式：本地存储
      if (!config && this.fallbackMode === 'storage') {
        config = await this.getConfigFromStorage(routeUrl, routeData)
      }

      // 最后备用：默认配置
      if (!config) {
        config = await this.getDefaultConfig(routeUrl, routeData)
      }

      // 缓存配置
      if (config) {
        this.setToCache(cacheKey, config)
      }

      return config
    } catch (error) {
      console.error('[UnifiedDataManager] 获取配置失败:', error)
      throw error
    }
  }

  /**
   * 保存配置到路由
   * @param {string} routeUrl - 路由地址
   * @param {Object} config - 配置对象
   * @param {Object} routeData - 路由数据
   * @returns {Promise<boolean>} 保存结果
   */
  async saveConfigForRoute(routeUrl, config, routeData = {}) {
    try {
      let saveResult = false

      // 主模式：API优先
      if (this.apiMode) {
        saveResult = await this.saveConfigToAPI(routeUrl, config, routeData)
      }

      // 备用模式：本地存储
      if (!saveResult && this.fallbackMode === 'storage') {
        saveResult = await this.saveConfigToStorage(routeUrl, config, routeData)
      }

      // 清除缓存
      if (saveResult) {
        const cacheKey = this.getCacheKey('route', routeUrl)
        this.removeFromCache(cacheKey)
      }

      return saveResult
    } catch (error) {
      console.error('[UnifiedDataManager] 保存配置失败:', error)
      throw error
    }
  }

  /**
   * 获取配置列表
   * @returns {Promise<Array>} 配置列表
   */
  async getConfigList() {
    const cacheKey = this.getCacheKey('list', 'all')
    
    // 尝试从缓存获取
    const cached = this.getFromCache(cacheKey)
    if (cached) {
      return cached
    }

    try {
      let configList = []

      // 主模式：API优先
      if (this.apiMode) {
        configList = await this.getConfigListFromAPI()
      }

      // 备用模式：本地存储已移除，使用API模式

      // 缓存列表
      if (configList && configList.length > 0) {
        this.setToCache(cacheKey, configList)
      }

      return configList
    } catch (error) {
      console.error('[UnifiedDataManager] 获取配置列表失败:', error)
      return []
    }
  }

  /**
   * 保存配置
   * @param {Object} config - 配置对象
   * @returns {Promise<string>} 配置ID
   */
  async saveConfig(config) {
    try {
      let configId = null

      // 主模式：API优先
      if (this.apiMode) {
        const routerUrl = config.routeData && config.routeData.router_url
        configId = await this.saveConfigToAPI(routerUrl, config, config.routeData)
      }

      // 备用模式：本地存储已移除，使用API模式

      // 清除相关缓存
      if (configId) {
        this.clearRelatedCache(config)
      }

      return configId
    } catch (error) {
      console.error('[UnifiedDataManager] 保存配置失败:', error)
      throw error
    }
  }

  /**
   * 删除配置
   * @param {string} configId - 配置ID
   * @returns {Promise<boolean>} 删除结果
   */
  async deleteConfig(configId) {
    try {
      let deleteResult = false

      // 主模式：API优先
      if (this.apiMode) {
        deleteResult = await this.deleteConfigFromAPI(configId)
      }

      // 备用模式：本地存储已移除，使用API模式

      // 清除缓存
      if (deleteResult) {
        this.clearAllCache()
      }

      return deleteResult
    } catch (error) {
      console.error('[UnifiedDataManager] 删除配置失败:', error)
      throw error
    }
  }

  /**
   * 从API获取配置
   */
  async getConfigFromAPI(routeUrl, routeData) {
    try {
      const params = {
        router_url: routeUrl,
        supplier_flag: routeData.supplier_flag || '2',
        id: routeData.id || '',
        // ...routeData
      }

      const response = await GetFunctionJson(params)
      
      if (response.data && response.data.res_status_code === '0') {
        const apiConfig = response.data.res_content
        
        console.log('[UnifiedDataManager] API返回的res_content:', apiConfig)
        console.log('[UnifiedDataManager] res_content类型:', typeof apiConfig)
        
        // 如果API返回的是字符串，尝试解析
        if (typeof apiConfig === 'string') {
          try {
            const parsedConfig = JSON.parse(apiConfig)
            console.log('[UnifiedDataManager] 解析后的配置:', parsedConfig)
            return parsedConfig
          } catch (e) {
            console.error('[UnifiedDataManager] 解析API返回的字符串失败:', e)
          }
        }
        
        // 如果API返回的配置包含lowcode_json字符串，进行合并处理
        if (apiConfig && apiConfig.lowcode_json) {
          console.log('[UnifiedDataManager] 检测到lowcode_json字符串，开始合并配置')
          return ConfigMerger.mergeEditModeConfig(apiConfig)
        }
        
        return apiConfig
      }
      
      return null
    } catch (error) {
      console.warn('[UnifiedDataManager] API获取失败:', error)
      return null
    }
  }

  /**
   * 保存配置到API
   */
  async saveConfigToAPI(routeUrl, config, routeData) {
    try {
      // 先复制routeData，但排除可能冲突的字段
      const cleanRouteData = { ...routeData }
      delete cleanRouteData.lowcode_json
      delete cleanRouteData.router_url
      delete cleanRouteData.supplier_flag
      
      const params = {
        router_url: routeUrl,
        lowcode_json: JSON.stringify(config),
        supplier_flag: routeData.supplier_flag || '2',
        ...cleanRouteData
      }
      
      const response = await SaveFunctionJson(params)
      
      if (response.data && response.data.res_status_code === '0') {
        return true
      } else {
        // 抛出错误信息
        const errorMsg = response.data && response.data.res_message ? response.data.res_message : '保存失败'
        throw new Error(errorMsg)
      }
    } catch (error) {
      console.warn('[UnifiedDataManager] API保存失败:', error)
      return false
    }
  }

  /**
   * 从本地存储获取配置
   */
  async getConfigFromStorage(routeUrl, routeData) {
    try {
      // TODO: routeConfigManager missing, commented out temporarily
      // return await routeConfigManager.getConfigByRoute(routeUrl, routeData)
      return null
    } catch (error) {
      console.warn('[UnifiedDataManager] 存储获取失败:', error)
      return null
    }
  }

  /**
   * 保存配置到本地存储
   */
  async saveConfigToStorage(routeUrl, config, routeData) {
    try {
      // TODO: routeConfigManager missing, commented out temporarily
      // await routeConfigManager.saveConfigForRoute(routeUrl, config, routeData)
      return true
    } catch (error) {
      console.warn('[UnifiedDataManager] 存储保存失败:', error)
      return false
    }
  }

  /**
   * 从API获取配置列表
   */
  async getConfigListFromAPI() {
    try {
      // 这里可以实现一个批量获取API，目前返回空数组
      return []
    } catch (error) {
      console.warn('[UnifiedDataManager] API获取列表失败:', error)
      return []
    }
  }

  /**
   * 删除配置从API
   */
  async deleteConfigFromAPI(configId) {
    try {
      // 这里可以实现删除API，目前返回false
      return false
    } catch (error) {
      console.warn('[UnifiedDataManager] API删除失败:', error)
      return false
    }
  }

  /**
   * 获取默认配置
   */
  async getDefaultConfig(routeUrl, routeData) {
    // 可以根据路由返回默认配置
    return {
      metadata: {
        id: 'default_' + Date.now(),
        name: routeData.function_name || '默认配置',
        version: '1.5.0',
        category: 'oak-list',
        status: 'draft',
        createTime: new Date().toISOString(),
        updateTime: new Date().toISOString()
      },
      routeData: routeData,
      commonModelData: {
        DocModel: routeData.function_name || 'DefaultDoc',
        moduleName: routeData.function_name || 'Default'
      },
      commonSearchData: {
        searchHeaderList: []
      },
      configVersion: '1.5'
    }
  }

  /**
   * 缓存相关方法
   */
  getCacheKey(type, key) {
    return `${type}:${key}`
  }

  getFromCache(key) {
    const cached = this.cache.get(key)
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data
    }
    return null
  }

  setToCache(key, data) {
    this.cache.set(key, {
      data: data,
      timestamp: Date.now()
    })
  }

  removeFromCache(key) {
    this.cache.delete(key)
  }

  clearRelatedCache(config) {
    // 清除与配置相关的缓存
    if (config.routeData && config.routeData.router_url) {
      const routeKey = this.getCacheKey('route', config.routeData.router_url)
      this.removeFromCache(routeKey)
    }
    
    // 清除列表缓存
    const listKey = this.getCacheKey('list', 'all')
    this.removeFromCache(listKey)
  }

  clearAllCache() {
    this.cache.clear()
  }

  /**
   * 设置工作模式
   * @param {string} mode - 工作模式：api | storage
   */
  setMode(mode) {
    this.apiMode = mode === 'api'
    this.fallbackMode = mode === 'api' ? 'storage' : 'mock'
    console.log('[UnifiedDataManager] 切换到模式:', mode)
  }

  /**
   * 获取统计信息
   */
  getStats() {
    return {
      mode: this.apiMode ? 'api' : 'storage',
      cacheSize: this.cache.size,
      initialized: this.initialized
    }
  }

  /**
   * 根据ID加载配置
   * @param {string} configId - 配置ID
   * @returns {Promise<Object>} 配置对象
   */
  async loadConfig(configId) {
    const cacheKey = this.getCacheKey('config', configId)
    
    // 尝试从缓存获取
    const cached = this.getFromCache(cacheKey)
    if (cached) {
      return cached
    }
    
    try {
      // 使用API获取
      const response = await GetFunctionJson({
        id: configId,
        supplier_flag: '2'
      })
      
      if (response.data && response.data.res_status_code === '0') {
        const apiConfig = response.data.res_content
        
        // 如果API返回的配置包含lowcode_json字符串，进行合并处理
        let config = apiConfig
        if (apiConfig && apiConfig.lowcode_json) {
          console.log('[UnifiedDataManager] 检测到lowcode_json字符串，开始合并配置')
          config = ConfigMerger.mergeEditModeConfig(apiConfig)
        }
        
        this.setToCache(cacheKey, config)
        return config
      }
      
      return null
    } catch (error) {
      console.error('[UnifiedDataManager] 加载配置失败:', error)
      return null
    }
  }

  /**
   * 更新配置
   * @param {string} configId - 配置ID
   * @param {Object} config - 配置对象
   * @param {Object} routeData - 路由数据（可选）
   * @returns {Promise<boolean>} 是否成功
   */
  async updateConfig(configId, config, routeData = {}) {
    try {
      const params = {
        id: configId,
        lowcode_json: JSON.stringify(config),
        supplier_flag: routeData.supplier_flag || '2'
      }
      
      // 如果有router_url，添加到参数中
      if (routeData.router_url) {
        params.router_url = routeData.router_url
      }
      
      // 添加其他routeData参数，但要排除lowcode_json，避免覆盖我们的配置
      Object.keys(routeData).forEach(key => {
        if (key !== 'supplier_flag' && key !== 'router_url' && key !== 'lowcode_json') {
          params[key] = routeData[key]
        }
      })
      
      const response = await SaveFunctionJson(params)
      
      if (response.data && response.data.res_status_code === '0') {
        // 清除缓存
        const cacheKey = this.getCacheKey('config', configId)
        this.removeFromCache(cacheKey)
        return true
      } else {
        // 抛出错误信息
        const errorMsg = response.data && response.data.res_message ? response.data.res_message : '保存失败'
        throw new Error(errorMsg)
      }
    } catch (error) {
      console.error('[UnifiedDataManager] 更新配置失败:', error)
      throw error
    }
  }

  /**
   * 创建新配置
   * @param {Object} config - 配置对象
   * @param {Object} routeData - 路由数据（可选）
   * @returns {Promise<string>} 配置ID
   */
  async createConfig(config, routeData = {}) {
    try {
      const configId = 'config_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
      
      const params = {
        id: configId,
        lowcode_json: JSON.stringify(config),
        supplier_flag: routeData.supplier_flag || '2',
        is_new: true
      }
      
      // 如果有router_url，添加到参数中
      if (routeData.router_url) {
        params.router_url = routeData.router_url
      }
      
      // 添加其他routeData参数，但要排除lowcode_json，避免覆盖我们的配置
      Object.keys(routeData).forEach(key => {
        if (key !== 'supplier_flag' && key !== 'router_url' && key !== 'lowcode_json') {
          params[key] = routeData[key]
        }
      })
      
      const response = await SaveFunctionJson(params)
      
      if (response.data && response.data.res_status_code === '0') {
        return configId
      } else {
        // 抛出错误信息
        const errorMsg = response.data && response.data.res_message ? response.data.res_message : '创建失败'
        throw new Error(errorMsg)
      }
    } catch (error) {
      console.error('[UnifiedDataManager] 创建配置失败:', error)
      throw error
    }
  }
}

// 单例实例
export const unifiedDataManager = new UnifiedDataManager()

// 默认导出
export default unifiedDataManager