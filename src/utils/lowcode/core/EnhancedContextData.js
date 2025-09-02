/**
 * 增强上下文数据工具
 * 
 * @description
 * 为lowcode组件提供增强的上下文数据管理功能，包括API解析、方法绑定和上下文注入
 * 
 * @author Claude Assistant
 * @created 2025-07-23
 * @version 1.0.0
 */

import { deepMerge, safeGet, generateId } from '../rendering/utils.js'

/**
 * 创建增强的上下文数据
 * @param {Object} vm - Vue实例
 * @param {Object} options - 选项配置
 * @returns {Object} 增强的上下文数据
 */
export function createEnhancedContextData(vm, options = {}) {
  if (!vm) {
    console.warn('createEnhancedContextData: Vue实例不能为空')
    return {}
  }

  const {
    apiConfigs = {},
    methodConfigs = {},
    contextData = {},
    slotProps = {},
    enableCache = true
  } = options

  // 基础上下文
  const baseContext = {
    // Vue实例相关
    $vm: vm,
    $emit: vm.$emit && vm.$emit.bind(vm),
    $router: vm.$router,
    $route: vm.$route,
    $store: vm.$store,
    
    // 组件实例方法
    $refs: vm.$refs,
    $parent: vm.$parent,
    $children: vm.$children,
    $root: vm.$root,
    
    // 响应式数据
    $data: vm.$data,
    $props: vm.$props,
    $attrs: vm.$attrs,
    $listeners: vm.$listeners
  }

  // 增强功能
  const enhancedFeatures = {
    // 解析后的API方法
    apis: {},
    
    // 解析后的方法配置
    methods: {},
    
    // 额外的上下文数据
    contextData: { ...contextData },
    
    // 插槽属性
    slotProps: { ...slotProps },
    
    // 工具函数
    resolveValue: createValueResolver(vm, contextData),
    executeMethod: createMethodExecutor(vm, contextData),
    getApiClient: createApiClientGetter(vm),
    
    // 缓存相关
    _cache: enableCache ? new Map() : null,
    _cacheKeys: enableCache ? new Set() : null
  }

  // 解析API配置
  if (apiConfigs && typeof apiConfigs === 'object') {
    enhancedFeatures.apis = resolveApiConfigs(apiConfigs, vm, enhancedFeatures)
  }

  // 解析方法配置
  if (methodConfigs && typeof methodConfigs === 'object') {
    enhancedFeatures.methods = resolveMethodConfigs(methodConfigs, vm, enhancedFeatures)
  }

  // 合并所有上下文
  const finalContext = deepMerge(baseContext, enhancedFeatures)

  // 添加上下文管理方法
  finalContext.updateContext = (newData) => updateContext(finalContext, newData)
  finalContext.clearCache = () => clearContextCache(finalContext)
  finalContext.getContextInfo = () => getContextInfo(finalContext)

  return finalContext
}

/**
 * 解析API配置
 * @param {Object} apiConfigs - API配置对象
 * @param {Object} vm - Vue实例
 * @param {Object} context - 上下文对象
 * @returns {Object} 解析后的API方法
 */
function resolveApiConfigs(apiConfigs, vm, context) {
  const resolvedApis = {}

  Object.keys(apiConfigs).forEach(apiKey => {
    const apiConfig = apiConfigs[apiKey]
    
    if (typeof apiConfig === 'string') {
      // 简单字符串配置，直接作为URL
      resolvedApis[apiKey] = createApiMethod(apiConfig, {}, vm, context)
    } else if (typeof apiConfig === 'object') {
      // 对象配置
      const {
        url,
        method = 'GET',
        params = {},
        headers = {},
        transform,
        cache = false
      } = apiConfig

      resolvedApis[apiKey] = createApiMethod(url, {
        method,
        params,
        headers,
        transform,
        cache
      }, vm, context)
    }
  })

  return resolvedApis
}

/**
 * 解析方法配置
 * @param {Object} methodConfigs - 方法配置对象
 * @param {Object} vm - Vue实例
 * @param {Object} context - 上下文对象
 * @returns {Object} 解析后的方法
 */
function resolveMethodConfigs(methodConfigs, vm, context) {
  const resolvedMethods = {}

  Object.keys(methodConfigs).forEach(methodKey => {
    const methodConfig = methodConfigs[methodKey]
    
    if (typeof methodConfig === 'function') {
      // 直接是函数
      resolvedMethods[methodKey] = methodConfig.bind(vm)
    } else if (typeof methodConfig === 'string') {
      // 字符串配置，可能是函数体或方法名
      if (methodConfig.includes('function') || methodConfig.includes('=>')) {
        // 函数体字符串
        resolvedMethods[methodKey] = createMethodFromString(methodConfig, vm, context)
      } else {
        // 方法名，从Vue实例中查找
        const method = safeGet(vm, methodConfig)
        if (typeof method === 'function') {
          resolvedMethods[methodKey] = method.bind(vm)
        }
      }
    } else if (typeof methodConfig === 'object') {
      // 对象配置
      const {
        type = 'function',
        body,
        params = [],
        async = false
      } = methodConfig

      if (type === 'function' && body) {
        resolvedMethods[methodKey] = createMethodFromConfig(methodConfig, vm, context)
      }
    }
  })

  return resolvedMethods
}

/**
 * 创建API方法
 * @param {string} url - API URL
 * @param {Object} options - 选项
 * @param {Object} vm - Vue实例
 * @param {Object} context - 上下文
 * @returns {Function} API方法
 */
function createApiMethod(url, options, vm, context) {
  return async function(params = {}, requestOptions = {}) {
    try {
      // 合并参数
      const finalParams = deepMerge(options.params || {}, params)
      const finalHeaders = deepMerge(options.headers || {}, requestOptions.headers || {})
      
      // 检查缓存
      if (options.cache && context._cache) {
        const cacheKey = `api_${url}_${JSON.stringify(finalParams)}`
        if (context._cache.has(cacheKey)) {
          return context._cache.get(cacheKey)
        }
      }

      // 发起请求（这里需要根据实际的HTTP客户端进行调整）
      const response = await makeHttpRequest(url, {
        method: options.method || 'GET',
        params: finalParams,
        headers: finalHeaders,
        ...requestOptions
      }, vm)

      // 数据转换
      let result = response
      if (options.transform && typeof options.transform === 'function') {
        result = options.transform(response)
      }

      // 缓存结果
      if (options.cache && context._cache) {
        const cacheKey = `api_${url}_${JSON.stringify(finalParams)}`
        context._cache.set(cacheKey, result)
        context._cacheKeys.add(cacheKey)
      }

      return result
    } catch (error) {
      console.error(`API调用失败 [${url}]:`, error)
      throw error
    }
  }
}

/**
 * 从字符串创建方法
 * @param {string} methodString - 方法字符串
 * @param {Object} vm - Vue实例
 * @param {Object} context - 上下文
 * @returns {Function} 创建的方法
 */
function createMethodFromString(methodString, vm, context) {
  try {
    // 安全地创建函数
    const func = new Function('vm', 'context', `
      const { $vm, $emit, $router, $route, $store, apis, methods, contextData, slotProps } = context;
      return (${methodString});
    `)(vm, context)
    
    return func.bind(vm)
  } catch (error) {
    console.error('创建方法失败:', error)
    return function() {
      console.warn('方法执行失败，使用空函数替代')
    }
  }
}

/**
 * 从配置创建方法
 * @param {Object} methodConfig - 方法配置
 * @param {Object} vm - Vue实例
 * @param {Object} context - 上下文
 * @returns {Function} 创建的方法
 */
function createMethodFromConfig(methodConfig, vm, context) {
  const { body, params = [], async = false } = methodConfig
  
  try {
    const paramNames = Array.isArray(params) ? params : Object.keys(params)
    const funcBody = `
      const { $vm, $emit, $router, $route, $store, apis, methods, contextData, slotProps } = context;
      ${body}
    `
    
    const func = new Function('vm', 'context', ...paramNames, funcBody)
    
    if (async) {
      return async function(...args) {
        return await func.call(this, vm, context, ...args)
      }
    } else {
      return function(...args) {
        return func.call(this, vm, context, ...args)
      }
    }
  } catch (error) {
    console.error('创建配置方法失败:', error)
    return function() {
      console.warn('配置方法执行失败，使用空函数替代')
    }
  }
}

/**
 * 创建值解析器
 * @param {Object} vm - Vue实例
 * @param {Object} contextData - 上下文数据
 * @returns {Function} 值解析器
 */
function createValueResolver(vm, contextData) {
  return function(path, defaultValue) {
    // 首先尝试从上下文数据中获取
    let value = safeGet(contextData, path, undefined)
    
    // 如果上下文中没有，尝试从Vue实例中获取
    if (value === undefined) {
      value = safeGet(vm, path, undefined)
    }
    
    // 如果还是没有，尝试从全局对象中获取
    if (value === undefined && typeof window !== 'undefined') {
      value = safeGet(window, path, undefined)
    }
    
    return value !== undefined ? value : defaultValue
  }
}

/**
 * 创建方法执行器
 * @param {Object} vm - Vue实例
 * @param {Object} contextData - 上下文数据
 * @returns {Function} 方法执行器
 */
function createMethodExecutor(vm, contextData) {
  return function(methodPath, ...args) {
    const method = safeGet(vm, methodPath)
    
    if (typeof method === 'function') {
      return method.apply(vm, args)
    } else {
      console.warn(`方法不存在或不是函数: ${methodPath}`)
      return undefined
    }
  }
}

/**
 * 创建API客户端获取器
 * @param {Object} vm - Vue实例
 * @returns {Function} API客户端获取器
 */
function createApiClientGetter(vm) {
  return function(clientName = 'default') {
    // 尝试从Vue实例中获取HTTP客户端
    if (vm.$http) {
      return vm.$http
    }
    
    if (vm.$axios) {
      return vm.$axios
    }
    
    // 尝试从全局获取
    if (typeof window !== 'undefined' && window.axios) {
      return window.axios
    }
    
    console.warn('未找到HTTP客户端')
    return null
  }
}

/**
 * 发起HTTP请求
 * @param {string} url - 请求URL
 * @param {Object} options - 请求选项
 * @param {Object} vm - Vue实例
 * @returns {Promise} 请求Promise
 */
async function makeHttpRequest(url, options, vm) {
  const client = createApiClientGetter(vm)()
  
  if (!client) {
    throw new Error('未找到HTTP客户端')
  }
  
  // 根据不同的HTTP客户端调整请求方式
  if (client.request) {
    // axios风格
    const response = await client.request({
      url,
      method: options.method,
      params: options.method === 'GET' ? options.params : undefined,
      data: options.method !== 'GET' ? options.params : undefined,
      headers: options.headers
    })
    return response.data
  } else {
    // 其他HTTP客户端
    throw new Error('不支持的HTTP客户端')
  }
}

/**
 * 更新上下文数据
 * @param {Object} context - 上下文对象
 * @param {Object} newData - 新数据
 */
function updateContext(context, newData) {
  if (newData && typeof newData === 'object') {
    Object.assign(context.contextData, newData)
  }
}

/**
 * 清除上下文缓存
 * @param {Object} context - 上下文对象
 */
function clearContextCache(context) {
  if (context._cache) {
    context._cache.clear()
    context._cacheKeys.clear()
  }
}

/**
 * 获取上下文信息
 * @param {Object} context - 上下文对象
 * @returns {Object} 上下文信息
 */
function getContextInfo(context) {
  return {
    hasVueInstance: !!context.$vm,
    apiCount: Object.keys(context.apis || {}).length,
    methodCount: Object.keys(context.methods || {}).length,
    contextDataKeys: Object.keys(context.contextData || {}),
    slotPropsKeys: Object.keys(context.slotProps || {}),
    cacheSize: context._cache ? context._cache.size : 0,
    cacheKeys: context._cacheKeys ? Array.from(context._cacheKeys) : []
  }
}

/**
 * 创建简化的上下文数据（用于不需要完整功能的场景）
 * @param {Object} vm - Vue实例
 * @param {Object} data - 额外数据
 * @returns {Object} 简化的上下文数据
 */
export function createSimpleContextData(vm, data = {}) {
  return {
    $vm: vm,
    $emit: vm.$emit && vm.$emit.bind(vm),
    $router: vm.$router,
    $route: vm.$route,
    $store: vm.$store,
    ...data
  }
}

/**
 * 验证上下文数据
 * @param {Object} context - 上下文数据
 * @returns {Object} 验证结果
 */
export function validateContextData(context) {
  const result = {
    isValid: true,
    errors: [],
    warnings: []
  }

  if (!context || typeof context !== 'object') {
    result.isValid = false
    result.errors.push('上下文数据必须是对象')
    return result
  }

  // 检查必要的Vue实例属性
  if (!context.$vm) {
    result.warnings.push('缺少Vue实例引用')
  }

  // 检查路由相关
  if (!context.$router) {
    result.warnings.push('缺少路由器引用')
  }

  // 检查状态管理
  if (!context.$store) {
    result.warnings.push('缺少状态管理引用')
  }

  return result
}

// 默认导出
export default {
  createEnhancedContextData,
  createSimpleContextData,
  validateContextData
}