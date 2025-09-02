/**
 * 渲染工具函数
 * 
 * @description
 * 提供渲染相关的通用工具函数
 * 
 * @author Claude Assistant
 * @created 2025-07-23
 * @version 1.0.0
 */

/**
 * 深度合并对象
 * @param {Object} target - 目标对象
 * @param {Object} source - 源对象
 * @returns {Object} 合并后的对象
 */
export function deepMerge(target, source) {
  if (!target || typeof target !== 'object') {
    target = {}
  }
  
  if (!source || typeof source !== 'object') {
    return target
  }

  const result = { ...target }

  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      const sourceValue = source[key]
      const targetValue = result[key]

      if (isObject(sourceValue) && isObject(targetValue)) {
        // 递归合并对象
        result[key] = deepMerge(targetValue, sourceValue)
      } else if (Array.isArray(sourceValue) && Array.isArray(targetValue)) {
        // 合并数组
        result[key] = [...targetValue, ...sourceValue]
      } else {
        // 直接覆盖
        result[key] = sourceValue
      }
    }
  }

  return result
}

/**
 * 判断是否为对象
 * @param {*} value - 值
 * @returns {boolean} 是否为对象
 */
export function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * 深度克隆对象
 * @param {*} obj - 要克隆的对象
 * @returns {*} 克隆后的对象
 */
export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime())
  }

  if (obj instanceof Array) {
    return obj.map(item => deepClone(item))
  }

  if (typeof obj === 'object') {
    const cloned = {}
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key])
      }
    }
    return cloned
  }

  return obj
}

/**
 * 安全地获取嵌套对象属性
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径，如 'a.b.c'
 * @param {*} defaultValue - 默认值
 * @returns {*} 属性值
 */
export function safeGet(obj, path, defaultValue = undefined) {
  if (!obj || typeof obj !== 'object' || !path) {
    return defaultValue
  }

  const keys = path.split('.')
  let result = obj

  for (const key of keys) {
    if (result === null || result === undefined || typeof result !== 'object') {
      return defaultValue
    }
    result = result[key]
  }

  return result !== undefined ? result : defaultValue
}

/**
 * 安全地设置嵌套对象属性
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径，如 'a.b.c'
 * @param {*} value - 要设置的值
 * @returns {Object} 修改后的对象
 */
export function safeSet(obj, path, value) {
  if (!obj || typeof obj !== 'object' || !path) {
    return obj
  }

  const keys = path.split('.')
  let current = obj

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    if (!current[key] || typeof current[key] !== 'object') {
      current[key] = {}
    }
    current = current[key]
  }

  current[keys[keys.length - 1]] = value
  return obj
}

/**
 * 生成唯一ID
 * @param {string} prefix - 前缀
 * @returns {string} 唯一ID
 */
export function generateId(prefix = 'id') {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substr(2, 9)
  return `${prefix}_${timestamp}_${random}`
}

/**
 * 防抖函数
 * @param {Function} func - 要防抖的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
export function debounce(func, delay) {
  let timeoutId
  return function (...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(this, args), delay)
  }
}

/**
 * 节流函数
 * @param {Function} func - 要节流的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 节流后的函数
 */
export function throttle(func, delay) {
  let lastCall = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastCall >= delay) {
      lastCall = now
      return func.apply(this, args)
    }
  }
}

/**
 * 格式化错误信息
 * @param {Error|string} error - 错误对象或错误信息
 * @returns {Object} 格式化后的错误信息
 */
export function formatError(error) {
  if (typeof error === 'string') {
    return {
      message: error,
      stack: null,
      type: 'CustomError'
    }
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      stack: error.stack,
      type: error.constructor.name
    }
  }

  return {
    message: '未知错误',
    stack: null,
    type: 'UnknownError'
  }
}

/**
 * 验证配置对象
 * @param {Object} config - 配置对象
 * @param {Object} schema - 验证模式
 * @returns {Object} 验证结果
 */
export function validateConfig(config, schema) {
  const result = {
    isValid: true,
    errors: [],
    warnings: []
  }

  if (!config || typeof config !== 'object') {
    result.isValid = false
    result.errors.push('配置必须是对象')
    return result
  }

  if (!schema || typeof schema !== 'object') {
    result.warnings.push('缺少验证模式')
    return result
  }

  // 验证必需字段
  if (schema.required && Array.isArray(schema.required)) {
    schema.required.forEach(field => {
      if (!(field in config)) {
        result.isValid = false
        result.errors.push(`缺少必需字段: ${field}`)
      }
    })
  }

  // 验证字段类型
  if (schema.properties) {
    Object.keys(schema.properties).forEach(field => {
      if (field in config) {
        const expectedType = schema.properties[field].type
        const actualType = typeof config[field]
        
        if (expectedType && actualType !== expectedType) {
          result.isValid = false
          result.errors.push(`字段 ${field} 类型错误，期望 ${expectedType}，实际 ${actualType}`)
        }
      }
    })
  }

  return result
}

/**
 * 转义HTML字符
 * @param {string} str - 要转义的字符串
 * @returns {string} 转义后的字符串
 */
export function escapeHtml(str) {
  if (typeof str !== 'string') {
    return str
  }

  const htmlEscapes = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }

  return str.replace(/[&<>"']/g, match => htmlEscapes[match])
}

/**
 * 解析模板字符串
 * @param {string} template - 模板字符串
 * @param {Object} data - 数据对象
 * @returns {string} 解析后的字符串
 */
export function parseTemplate(template, data = {}) {
  if (typeof template !== 'string') {
    return template
  }

  return template.replace(/\{\{([^}]+)\}\}/g, (match, expression) => {
    const key = expression.trim()
    return safeGet(data, key, match)
  })
}

// 默认导出所有工具函数
export default {
  deepMerge,
  isObject,
  deepClone,
  safeGet,
  safeSet,
  generateId,
  debounce,
  throttle,
  formatError,
  validateConfig,
  escapeHtml,
  parseTemplate
}