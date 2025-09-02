/**
 * @description: 配置合并工具 - 处理lowcode_json字符串与默认配置的合并
 * @author: domiyoung
 * @created: 2025-07-22
 * @version: 1.5.0
 * @category: LowCode Config Utils
 * @purpose: 在编辑模式下合并自定义配置与默认配置
 */

import DefaultConfigTemplates from './DefaultConfigTemplates.js'

/**
 * 配置合并工具类
 * 处理编辑模式下的配置合并逻辑
 */
export class ConfigMerger {
  
  /**
   * 深度合并两个对象
   * @param {Object} target - 目标对象（默认配置）
   * @param {Object} source - 源对象（自定义配置）
   * @returns {Object} 合并后的对象
   */
  static deepMerge(target, source) {
    if (!source || typeof source !== 'object') {
      return target
    }
    
    if (!target || typeof target !== 'object') {
      return source
    }
    
    const result = { ...target }
    
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
          // 递归合并对象
          result[key] = this.deepMerge(result[key] || {}, source[key])
        } else {
          // 直接覆盖（包括数组和基本类型）
          result[key] = source[key]
        }
      }
    }
    
    return result
  }
  
  /**
   * 解析lowcode_json字符串
   * @param {string} lowcodeJsonStr - lowcode_json字符串
   * @returns {Object|null} 解析后的配置对象
   */
  static parseLowcodeJson(lowcodeJsonStr) {
    if (!lowcodeJsonStr || typeof lowcodeJsonStr !== 'string') {
      return null
    }
    
    try {
      return JSON.parse(lowcodeJsonStr)
    } catch (error) {
      console.warn('[ConfigMerger] 解析lowcode_json失败:', error)
      return null
    }
  }
  
  /**
   * 根据配置类型获取默认配置
   * @param {string} category - 配置类型
   * @param {Object} routeData - 路由数据
   * @returns {Object} 默认配置
   */
  static getDefaultConfigByCategory(category, routeData = {}) {
    let defaultConfig = null
    
    switch (category) {
      case 'multi-tab':
        defaultConfig = DefaultConfigTemplates.getMultiTabConfig()
        break
      case 'oak-list':
        defaultConfig = DefaultConfigTemplates.getOakListConfig()
        break
      case 'oak-detail':
        defaultConfig = DefaultConfigTemplates.getOakDetailConfig()
        break
      default:
        // 默认使用oak-list配置
        defaultConfig = DefaultConfigTemplates.getOakListConfig()
    }
    
    // 合并路由数据
    if (routeData && Object.keys(routeData).length > 0) {
      defaultConfig.routeData = {
        ...defaultConfig.routeData,
        ...routeData
      }
      
      // 更新metadata中的名称
      if (routeData.function_name) {
        defaultConfig.metadata.name = routeData.function_name
      }
    }
    
    return defaultConfig
  }
  
  /**
   * 合并编辑模式配置
   * @param {Object} routeData - 路由数据（包含lowcode_json字符串）
   * @returns {Object} 合并后的配置
   */
  static mergeEditModeConfig(routeData) {
    if (!routeData) {
      return null
    }
    
    // 1. 解析lowcode_json字符串
    let customConfig = null
    if (routeData.lowcode_json) {
      customConfig = this.parseLowcodeJson(routeData.lowcode_json)
    }
    
    // 2. 确定配置类型
    let category = 'oak-list' // 默认类型
    if (customConfig && customConfig.metadata && customConfig.metadata.category) {
      category = customConfig.metadata.category
    } else if (customConfig && customConfig.configVersion === '1.5') {
      // 尝试从config.pageType推断
      if (customConfig.config && customConfig.config.pageType) {
        category = customConfig.config.pageType
      }
    }
    
    // 3. 获取对应的默认配置
    const defaultConfig = this.getDefaultConfigByCategory(category, routeData)
    
    // 4. 如果没有自定义配置，直接返回默认配置
    if (!customConfig) {
      return defaultConfig
    }
    
    // 5. 合并配置（自定义配置优先）
    const mergedConfig = this.deepMerge(defaultConfig, customConfig)
    
    // 6. 确保关键字段正确
    mergedConfig.metadata = {
      ...mergedConfig.metadata,
      updateTime: new Date().toISOString()
    }
    
    // 7. 确保routeData正确
    mergedConfig.routeData = {
      ...mergedConfig.routeData,
      ...routeData
    }
    
    // 8. 移除lowcode_json字段（避免循环引用）
    if (mergedConfig.routeData.lowcode_json) {
      delete mergedConfig.routeData.lowcode_json
    }
    
    console.log('[ConfigMerger] 配置合并完成:', {
      category,
      hasCustomConfig: !!customConfig,
      mergedKeys: Object.keys(mergedConfig)
    })
    
    return mergedConfig
  }
  
  /**
   * 验证配置完整性
   * @param {Object} config - 配置对象
   * @returns {Object} 验证结果
   */
  static validateConfig(config) {
    const errors = []
    const warnings = []
    
    // 检查必需字段
    if (!config) {
      errors.push('配置对象为空')
      return { valid: false, errors, warnings }
    }
    
    if (!config.metadata) {
      errors.push('缺少metadata字段')
    } else {
      if (!config.metadata.id) warnings.push('缺少metadata.id')
      if (!config.metadata.name) warnings.push('缺少metadata.name')
      if (!config.metadata.category) warnings.push('缺少metadata.category')
    }
    
    if (!config.configVersion) {
      warnings.push('缺少configVersion字段')
    }
    
    if (!config.routeData) {
      warnings.push('缺少routeData字段')
    }
    
    return {
      valid: errors.length === 0,
      errors,
      warnings
    }
  }
  
  /**
   * 创建新配置的默认结构
   * @param {Object} routeData - 路由数据
   * @param {string} category - 配置类型
   * @returns {Object} 新配置
   */
  static createNewConfig(routeData = {}, category = 'oak-list') {
    const defaultConfig = this.getDefaultConfigByCategory(category, routeData)
    
    // 生成新的ID
    defaultConfig.metadata.id = 'config_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    defaultConfig.metadata.createTime = new Date().toISOString()
    defaultConfig.metadata.updateTime = new Date().toISOString()
    defaultConfig.metadata.status = 'draft'
    
    return defaultConfig
  }
  
  /**
   * 提取配置差异（用于保存时只保存变更部分）
   * @param {Object} defaultConfig - 默认配置
   * @param {Object} currentConfig - 当前配置
   * @returns {Object} 差异配置
   */
  static extractDifferences(defaultConfig, currentConfig) {
    // 这个方法可以用来优化存储，只保存与默认配置不同的部分
    // 目前先返回完整配置，后续可以优化
    return currentConfig
  }
}

export default ConfigMerger