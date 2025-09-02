/**
 * 插槽配置管理器
 * 
 * @description
 * 管理和验证插槽配置，支持多种插槽类型和渲染模式
 * 
 * @author Claude Assistant
 * @created 2025-07-23
 * @version 1.0.0
 */

import { deepMerge } from './utils.js'

/**
 * 插槽配置管理器类
 */
export class SlotConfigManager {
  constructor() {
    // 插槽类型定义
    this.SLOT_TYPES = {
      TEMPLATE: 'template',
      JAVASCRIPT: 'javascript',
      COMPONENT: 'component',
      VUE_COMPONENT: 'vue-component'
    }

    // 插槽位置定义
    this.SLOT_POSITIONS = {
      // 列表页插槽
      LIST_HEADER: 'list-header',
      LIST_FOOTER: 'list-footer',
      LIST_ACTIONS: 'list-actions',
      LIST_BATCH: 'list-batch',
      LIST_TOOLBAR: 'list-toolbar',
      
      // 表单页插槽
      FORM_HEADER: 'form-header',
      FORM_FOOTER: 'form-footer',
      FORM_ACTIONS: 'form-actions',
      FORM_EXTRA: 'form-extra',
      
      // 通用插槽
      CUSTOM: 'custom'
    }

    // 默认配置
    this.defaultConfigs = this.initDefaultConfigs()
  }

  /**
   * 初始化默认配置
   */
  initDefaultConfigs() {
    return {
      [this.SLOT_TYPES.TEMPLATE]: {
        type: this.SLOT_TYPES.TEMPLATE,
        template: '<div>默认模板插槽</div>',
        props: {},
        events: {}
      },
      [this.SLOT_TYPES.JAVASCRIPT]: {
        type: this.SLOT_TYPES.JAVASCRIPT,
        render: 'return h("div", "默认JavaScript插槽")',
        props: {},
        events: {}
      },
      [this.SLOT_TYPES.COMPONENT]: {
        type: this.SLOT_TYPES.COMPONENT,
        components: [],
        props: {},
        events: {}
      },
      [this.SLOT_TYPES.VUE_COMPONENT]: {
        type: this.SLOT_TYPES.VUE_COMPONENT,
        name: 'DefaultSlot',
        template: '<div>默认Vue组件插槽</div>',
        props: {},
        data: {},
        methods: {},
        computed: {},
        watch: {}
      }
    }
  }

  /**
   * 验证插槽配置
   * @param {Object} config - 插槽配置
   * @returns {Object} 验证结果
   */
  validateSlotConfig(config) {
    const result = {
      isValid: true,
      errors: [],
      warnings: []
    }

    // 基础验证
    if (!config || typeof config !== 'object') {
      result.isValid = false
      result.errors.push('插槽配置必须是对象')
      return result
    }

    // 类型验证
    if (!config.type) {
      result.isValid = false
      result.errors.push('插槽配置缺少type字段')
      return result
    }

    if (!Object.values(this.SLOT_TYPES).includes(config.type)) {
      result.isValid = false
      result.errors.push(`无效的插槽类型: ${config.type}`)
      return result
    }

    // 根据类型进行特定验证
    switch (config.type) {
      case this.SLOT_TYPES.TEMPLATE:
        this.validateTemplateSlot(config, result)
        break
      case this.SLOT_TYPES.JAVASCRIPT:
        this.validateJavaScriptSlot(config, result)
        break
      case this.SLOT_TYPES.COMPONENT:
        this.validateComponentSlot(config, result)
        break
      case this.SLOT_TYPES.VUE_COMPONENT:
        this.validateVueComponentSlot(config, result)
        break
    }

    return result
  }

  /**
   * 验证模板插槽
   */
  validateTemplateSlot(config, result) {
    if (!config.template || typeof config.template !== 'string') {
      result.isValid = false
      result.errors.push('模板插槽必须包含template字符串')
    }

    // 检查模板语法
    if (config.template && config.template.includes('<script')) {
      result.warnings.push('模板中包含script标签，可能存在安全风险')
    }
  }

  /**
   * 验证JavaScript插槽
   */
  validateJavaScriptSlot(config, result) {
    if (!config.render || typeof config.render !== 'string') {
      result.isValid = false
      result.errors.push('JavaScript插槽必须包含render函数字符串')
    }

    // 检查危险代码
    const dangerousPatterns = ['eval', 'Function', 'setTimeout', 'setInterval']
    if (config.render) {
      dangerousPatterns.forEach(pattern => {
        if (config.render.includes(pattern)) {
          result.warnings.push(`render函数包含潜在危险代码: ${pattern}`)
        }
      })
    }
  }

  /**
   * 验证组件插槽
   */
  validateComponentSlot(config, result) {
    if (!config.components || !Array.isArray(config.components)) {
      result.isValid = false
      result.errors.push('组件插槽必须包含components数组')
      return
    }

    // 验证每个组件配置
    config.components.forEach((comp, index) => {
      if (!comp.component || typeof comp.component !== 'string') {
        result.errors.push(`组件${index}缺少component字段`)
      }
    })
  }

  /**
   * 验证Vue组件插槽
   */
  validateVueComponentSlot(config, result) {
    if (!config.template && !config.render) {
      result.isValid = false
      result.errors.push('Vue组件插槽必须包含template或render')
    }

    // 验证生命周期钩子
    const lifecycleHooks = [
      'beforeCreate', 'created', 'beforeMount', 'mounted',
      'beforeUpdate', 'updated', 'beforeDestroy', 'destroyed'
    ]

    Object.keys(config).forEach(key => {
      if (lifecycleHooks.includes(key) && typeof config[key] !== 'string' && typeof config[key] !== 'function') {
        result.warnings.push(`生命周期钩子${key}应该是函数或函数字符串`)
      }
    })
  }

  /**
   * 合并插槽配置
   * @param {Array<Object>} configs - 配置数组
   * @returns {Object} 合并后的配置
   */
  mergeSlotConfigs(configs) {
    if (!Array.isArray(configs) || configs.length === 0) {
      return {}
    }

    // 使用深度合并
    return configs.reduce((merged, config) => {
      return deepMerge(merged, config)
    }, {})
  }

  /**
   * 规范化插槽配置
   * @param {Object} config - 原始配置
   * @returns {Object} 规范化后的配置
   */
  normalizeSlotConfig(config) {
    if (!config || !config.type) {
      return null
    }

    // 获取默认配置
    const defaultConfig = this.defaultConfigs[config.type] || {}
    
    // 合并默认配置
    const normalized = deepMerge(defaultConfig, config)

    // 确保必要字段
    normalized.id = normalized.id || `slot_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    normalized.createTime = normalized.createTime || new Date().toISOString()

    // 规范化props
    if (!normalized.props || typeof normalized.props !== 'object') {
      normalized.props = {}
    }

    // 规范化events
    if (!normalized.events || typeof normalized.events !== 'object') {
      normalized.events = {}
    }

    return normalized
  }

  /**
   * 获取插槽的渲染模式
   * @param {Object} config - 插槽配置
   * @returns {string} 渲染模式
   */
  getRenderMode(config) {
    if (!config || !config.type) {
      return 'auto'
    }

    // 映射插槽类型到渲染模式
    const modeMap = {
      [this.SLOT_TYPES.TEMPLATE]: 'template',
      [this.SLOT_TYPES.JAVASCRIPT]: 'javascript',
      [this.SLOT_TYPES.COMPONENT]: 'component',
      [this.SLOT_TYPES.VUE_COMPONENT]: 'vue-component'
    }

    return modeMap[config.type] || 'auto'
  }

  /**
   * 创建空插槽配置
   * @param {string} type - 插槽类型
   * @param {Object} options - 选项
   * @returns {Object} 插槽配置
   */
  createSlotConfig(type, options = {}) {
    const config = {
      ...this.defaultConfigs[type],
      ...options,
      type,
      id: `slot_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createTime: new Date().toISOString()
    }

    return this.normalizeSlotConfig(config)
  }

  /**
   * 检查插槽配置是否需要编译
   * @param {Object} config - 插槽配置
   * @returns {boolean} 是否需要编译
   */
  needsCompilation(config) {
    if (!config || !config.type) {
      return false
    }

    // 模板和Vue组件类型需要编译
    return [this.SLOT_TYPES.TEMPLATE, this.SLOT_TYPES.VUE_COMPONENT].includes(config.type)
  }

  /**
   * 获取插槽配置的缓存键
   * @param {Object} config - 插槽配置
   * @param {Object} props - 属性
   * @returns {string} 缓存键
   */
  getCacheKey(config, props = {}) {
    const configStr = JSON.stringify(config)
    const propsStr = JSON.stringify(props)
    
    // 使用简单的字符串哈希
    let hash = 0
    const str = configStr + propsStr
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32bit integer
    }
    
    return `slot_${config.type}_${hash}`
  }

  /**
   * 分析插槽依赖
   * @param {Object} config - 插槽配置
   * @returns {Object} 依赖信息
   */
  analyzeDependencies(config) {
    const dependencies = {
      props: new Set(),
      methods: new Set(),
      computed: new Set(),
      data: new Set()
    }

    if (!config) {
      return dependencies
    }

    // 分析模板中的依赖
    const analyzeTemplate = (template) => {
      if (!template || typeof template !== 'string') return

      // 查找插值表达式 {{ xxx }}
      const interpolationRegex = /\{\{([^}]+)\}\}/g
      let match
      while ((match = interpolationRegex.exec(template)) !== null) {
        const expression = match[1].trim()
        // 简单判断是否为属性、方法或计算属性
        if (expression.includes('(')) {
          dependencies.methods.add(expression.split('(')[0].trim())
        } else {
          dependencies.data.add(expression)
        }
      }

      // 查找指令中的表达式
      const directiveRegex = /v-[a-z]+(?:\:[a-z]+)?="([^"]+)"/g
      while ((match = directiveRegex.exec(template)) !== null) {
        const expression = match[1].trim()
        if (expression.includes('(')) {
          dependencies.methods.add(expression.split('(')[0].trim())
        }
      }
    }

    // 根据类型分析
    switch (config.type) {
      case this.SLOT_TYPES.TEMPLATE:
        analyzeTemplate(config.template)
        break
        
      case this.SLOT_TYPES.VUE_COMPONENT:
        analyzeTemplate(config.template)
        // 添加显式声明的依赖
        if (config.props) {
          Object.keys(config.props).forEach(prop => dependencies.props.add(prop))
        }
        if (config.computed) {
          Object.keys(config.computed).forEach(computed => dependencies.computed.add(computed))
        }
        if (config.methods) {
          Object.keys(config.methods).forEach(method => dependencies.methods.add(method))
        }
        break
    }

    return dependencies
  }
}

// 创建单例实例
export const slotConfigManager = new SlotConfigManager()

// 默认导出
export default slotConfigManager