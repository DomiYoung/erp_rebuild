/**
 * 低代码工具函数库 v1.5
 * @description 提供低代码系统常用的工具函数
 * @version 1.5.0
 * @author domiyoung
 * @date 2025-07-07
 */

/**
 * 深度合并对象
 * @param {Object} target - 目标对象
 * @param {...Object} sources - 源对象
 * @returns {Object} 合并后的对象
 */
export function deepMerge(target, ...sources) {
  if (!sources.length) return target
  const source = sources.shift()

  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!target[key]) Object.assign(target, { [key]: {} })
        deepMerge(target[key], source[key])
      } else {
        Object.assign(target, { [key]: source[key] })
      }
    }
  }

  return deepMerge(target, ...sources)
}

/**
 * 检查值是否为对象
 * @param {*} item - 要检查的值
 * @returns {boolean} 是否为对象
 */
export function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item)
}

/**
 * 检查对象是否为空
 * @param {Object} obj - 要检查的对象
 * @returns {boolean} 是否为空对象
 */
export function isEmptyObject(obj) {
  return obj === null || obj === undefined || 
         (typeof obj === 'object' && Object.keys(obj).length === 0)
}

/**
 * 深度克隆对象
 * @param {*} obj - 要克隆的对象
 * @returns {*} 克隆后的对象
 */
export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime())
  if (obj instanceof Array) return obj.map(item => deepClone(item))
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
 * 防抖函数
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间（毫秒）
 * @param {boolean} immediate - 是否立即执行
 * @returns {Function} 防抖后的函数
 */
export function debounce(func, wait, immediate) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      timeout = null
      if (!immediate) func(...args)
    }
    const callNow = immediate && !timeout
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
    if (callNow) func(...args)
  }
}

/**
 * 节流函数
 * @param {Function} func - 要节流的函数
 * @param {number} limit - 限制时间（毫秒）
 * @returns {Function} 节流后的函数
 */
export function throttle(func, limit) {
  let inThrottle
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * 生成唯一ID
 * @param {string} prefix - 前缀
 * @returns {string} 唯一ID
 */
export function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @param {number} decimals - 小数位数
 * @returns {string} 格式化后的大小
 */
export function formatFileSize(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
}

/**
 * 格式化日期
 * @param {Date|string|number} date - 日期
 * @param {string} format - 格式字符串
 * @returns {string} 格式化后的日期
 */
export function formatDate(date, format = 'yyyy-MM-dd HH:mm:ss') {
  if (!date) return ''
  
  const d = new Date(date)
  if (isNaN(d.getTime())) return ''
  
  const map = {
    'yyyy': d.getFullYear(),
    'MM': String(d.getMonth() + 1).padStart(2, '0'),
    'dd': String(d.getDate()).padStart(2, '0'),
    'HH': String(d.getHours()).padStart(2, '0'),
    'mm': String(d.getMinutes()).padStart(2, '0'),
    'ss': String(d.getSeconds()).padStart(2, '0')
  }
  
  return format.replace(/yyyy|MM|dd|HH|mm|ss/g, matched => map[matched])
}

/**
 * 格式化数字
 * @param {number} num - 数字
 * @param {number} decimals - 小数位数
 * @param {string} thousandsSeparator - 千分位分隔符
 * @param {string} decimalSeparator - 小数点分隔符
 * @returns {string} 格式化后的数字
 */
export function formatNumber(num, decimals = 0, thousandsSeparator = ',', decimalSeparator = '.') {
  if (isNaN(num)) return ''
  
  const fixed = Number(num).toFixed(decimals)
  const parts = fixed.split('.')
  
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSeparator)
  
  return parts.join(decimalSeparator)
}

/**
 * 格式化货币
 * @param {number} amount - 金额
 * @param {string} currency - 货币符号
 * @param {number} decimals - 小数位数
 * @returns {string} 格式化后的货币
 */
export function formatCurrency(amount, currency = '¥', decimals = 2) {
  if (isNaN(amount)) return ''
  return `${currency}${formatNumber(amount, decimals)}`
}

/**
 * 格式化百分比
 * @param {number} num - 数字
 * @param {number} decimals - 小数位数
 * @returns {string} 格式化后的百分比
 */
export function formatPercent(num, decimals = 2) {
  if (isNaN(num)) return ''
  return `${(num * 100).toFixed(decimals)}%`
}

/**
 * 获取对象深层属性值
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径，如 'a.b.c'
 * @param {*} defaultValue - 默认值
 * @returns {*} 属性值
 */
export function getNestedValue(obj, path, defaultValue = undefined) {
  if (!obj || typeof obj !== 'object') return defaultValue
  
  const keys = path.split('.')
  let result = obj
  
  for (const key of keys) {
    if (result === null || result === undefined || !result.hasOwnProperty(key)) {
      return defaultValue
    }
    result = result[key]
  }
  
  return result
}

/**
 * 设置对象深层属性值
 * @param {Object} obj - 对象
 * @param {string} path - 属性路径，如 'a.b.c'
 * @param {*} value - 要设置的值
 * @returns {Object} 对象
 */
export function setNestedValue(obj, path, value) {
  if (!obj || typeof obj !== 'object') return obj
  
  const keys = path.split('.')
  let current = obj
  
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    if (!(key in current) || !isObject(current[key])) {
      current[key] = {}
    }
    current = current[key]
  }
  
  current[keys[keys.length - 1]] = value
  return obj
}

/**
 * 数组去重
 * @param {Array} arr - 数组
 * @param {string} key - 去重键（对象数组）
 * @returns {Array} 去重后的数组
 */
export function unique(arr, key) {
  if (!Array.isArray(arr)) return []
  
  if (!key) {
    return [...new Set(arr)]
  }
  
  const seen = new Set()
  return arr.filter(item => {
    const val = getNestedValue(item, key)
    if (seen.has(val)) {
      return false
    }
    seen.add(val)
    return true
  })
}

/**
 * 数组分组
 * @param {Array} arr - 数组
 * @param {string|Function} key - 分组键或分组函数
 * @returns {Object} 分组后的对象
 */
export function groupBy(arr, key) {
  if (!Array.isArray(arr)) return {}
  
  const getKey = typeof key === 'function' ? key : item => getNestedValue(item, key)
  
  return arr.reduce((groups, item) => {
    const group = getKey(item)
    groups[group] = groups[group] || []
    groups[group].push(item)
    return groups
  }, {})
}

/**
 * 检查是否为有效的URL
 * @param {string} url - URL字符串
 * @returns {boolean} 是否为有效URL
 */
export function isValidUrl(url) {
  try {
    new URL(url)
    return true
  } catch (error) {
    return false
  }
}

/**
 * 检查是否为有效的邮箱
 * @param {string} email - 邮箱字符串
 * @returns {boolean} 是否为有效邮箱
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 检查是否为有效的手机号
 * @param {string} phone - 手机号字符串
 * @returns {boolean} 是否为有效手机号
 */
export function isValidPhone(phone) {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

/**
 * 获取浏览器信息
 * @returns {Object} 浏览器信息
 */
export function getBrowserInfo() {
  const ua = navigator.userAgent
  const browser = {
    name: '',
    version: '',
    isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
  }
  
  if (ua.indexOf('Chrome') > -1) {
    browser.name = 'Chrome'
    browser.version = ua.match(/Chrome\/(\d+)/)[1]
  } else if (ua.indexOf('Firefox') > -1) {
    browser.name = 'Firefox'
    browser.version = ua.match(/Firefox\/(\d+)/)[1]
  } else if (ua.indexOf('Safari') > -1) {
    browser.name = 'Safari'
    browser.version = ua.match(/Version\/(\d+)/)[1]
  } else if (ua.indexOf('Edge') > -1) {
    browser.name = 'Edge'
    browser.version = ua.match(/Edge\/(\d+)/)[1]
  }
  
  return browser
}

/**
 * 下载文件
 * @param {string} url - 文件URL
 * @param {string} filename - 文件名
 */
export function downloadFile(url, filename) {
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @returns {Promise<boolean>} 是否成功
 */
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    } else {
      // 降级方案
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      const successful = document.execCommand('copy')
      document.body.removeChild(textArea)
      return successful
    }
  } catch (error) {
    console.error('复制失败:', error)
    return false
  }
}

/**
 * 获取URL参数
 * @param {string} url - URL字符串
 * @returns {Object} 参数对象
 */
export function getUrlParams(url = window.location.href) {
  const urlObj = new URL(url)
  const params = {}
  
  for (const [key, value] of urlObj.searchParams) {
    params[key] = value
  }
  
  return params
}

/**
 * 构建URL参数
 * @param {Object} params - 参数对象
 * @returns {string} 参数字符串
 */
export function buildUrlParams(params) {
  if (!params || typeof params !== 'object') return ''
  
  const searchParams = new URLSearchParams()
  
  for (const [key, value] of Object.entries(params)) {
    if (value !== null && value !== undefined) {
      searchParams.append(key, String(value))
    }
  }
  
  return searchParams.toString()
}

/**
 * 存储到localStorage
 * @param {string} key - 键
 * @param {*} value - 值
 * @param {number} expiry - 过期时间（毫秒）
 */
export function setLocalStorage(key, value, expiry = null) {
  const item = {
    value: value,
    timestamp: Date.now(),
    expiry: expiry
  }
  
  try {
    localStorage.setItem(key, JSON.stringify(item))
  } catch (error) {
    console.error('localStorage存储失败:', error)
  }
}

/**
 * 从localStorage获取
 * @param {string} key - 键
 * @returns {*} 值
 */
export function getLocalStorage(key) {
  try {
    const itemStr = localStorage.getItem(key)
    if (!itemStr) return null
    
    const item = JSON.parse(itemStr)
    
    // 检查是否过期
    if (item.expiry && Date.now() > item.timestamp + item.expiry) {
      localStorage.removeItem(key)
      return null
    }
    
    return item.value
  } catch (error) {
    console.error('localStorage获取失败:', error)
    return null
  }
}

/**
 * 移除localStorage项
 * @param {string} key - 键
 */
export function removeLocalStorage(key) {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('localStorage移除失败:', error)
  }
}

/**
 * 清空localStorage
 */
export function clearLocalStorage() {
  try {
    localStorage.clear()
  } catch (error) {
    console.error('localStorage清空失败:', error)
  }
}

/**
 * 请求权限
 * @param {string} permission - 权限名称
 * @returns {Promise<boolean>} 是否授权
 */
export async function requestPermission(permission) {
  try {
    if ('permissions' in navigator) {
      const result = await navigator.permissions.query({ name: permission })
      return result.state === 'granted'
    }
    return false
  } catch (error) {
    console.error('权限请求失败:', error)
    return false
  }
}

/**
 * 检查设备类型
 * @returns {string} 设备类型
 */
export function getDeviceType() {
  const ua = navigator.userAgent
  
  if (/tablet|ipad|playbook|silk/i.test(ua)) {
    return 'tablet'
  } else if (/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i.test(ua)) {
    return 'mobile'
  } else {
    return 'desktop'
  }
}

/**
 * 获取网络状态
 * @returns {Object} 网络状态信息
 */
export function getNetworkInfo() {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  
  return {
    online: navigator.onLine,
    type: (connection && connection.effectiveType) || 'unknown',
    downlink: (connection && connection.downlink) || 0,
    rtt: (connection && connection.rtt) || 0,
    saveData: (connection && connection.saveData) || false
  }
}

/**
 * 颜色转换工具
 */
export const colorUtils = {
  /**
   * HEX转RGB
   * @param {string} hex - HEX颜色值
   * @returns {Object} RGB值
   */
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null
  },

  /**
   * RGB转HEX
   * @param {number} r - 红色值
   * @param {number} g - 绿色值
   * @param {number} b - 蓝色值
   * @returns {string} HEX颜色值
   */
  rgbToHex(r, g, b) {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
  },

  /**
   * 获取随机颜色
   * @returns {string} 随机HEX颜色值
   */
  randomColor() {
    return `#${Math.floor(Math.random() * 16777215).toString(16)}`
  }
}

/**
 * 默认导出
 */
export default {
  deepMerge,
  isObject,
  isEmptyObject,
  deepClone,
  debounce,
  throttle,
  generateId,
  formatFileSize,
  formatDate,
  formatNumber,
  formatCurrency,
  formatPercent,
  getNestedValue,
  setNestedValue,
  unique,
  groupBy,
  isValidUrl,
  isValidEmail,
  isValidPhone,
  getBrowserInfo,
  downloadFile,
  copyToClipboard,
  getUrlParams,
  buildUrlParams,
  setLocalStorage,
  getLocalStorage,
  removeLocalStorage,
  clearLocalStorage,
  requestPermission,
  getDeviceType,
  getNetworkInfo,
  colorUtils
}