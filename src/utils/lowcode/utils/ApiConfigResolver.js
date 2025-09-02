/**
 * API配置解析器
 * 
 * @description
 * 解析JSON配置中的API定义，动态导入API模块，并创建可调用的API方法
 * 支持直接使用request或导入已定义的API函数
 * 
 * @author Claude
 * @created 2025-01-21
 * @version 1.0.0
 */

import request from '@/utils/request'

/**
 * 解析API配置并返回可调用的方法集合
 * @param {Object} apiConfig - API配置对象
 * @param {Object} context - 执行上下文（包含$http等）
 * @returns {Object} 解析后的API方法集合
 */
export async function resolveApiConfig(apiConfig, context) {
  const resolvedApis = {}
  
  if (!apiConfig || typeof apiConfig !== 'object') {
    return resolvedApis
  }
  
  for (const [apiName, apiPath] of Object.entries(apiConfig)) {
    try {
      // 解析API路径，支持两种格式：
      // 1. 直接URL路径: "/nc/LaborCosts/CreateEstimateLaborCost"
      // 2. 模块导入路径: "@/api/module:methodName"
      
      if (apiPath.startsWith('/')) {
        // 直接URL路径，创建HTTP请求方法
        resolvedApis[apiName] = createHttpMethod(apiPath, context)
      } else if (apiPath.startsWith('@/')) {
        // 模块导入路径
        resolvedApis[apiName] = await createImportedMethod(apiPath, context)
      } else {
        console.warn(`不支持的API路径格式: ${apiPath}`)
      }
    } catch (error) {
      console.error(`解析API失败 [${apiName}]:`, error)
    }
  }
  
  return resolvedApis
}

/**
 * 创建HTTP请求方法
 * @private
 */
function createHttpMethod(urlConfig, context) {
  // 支持多种配置格式
  let config = {}
  
  if (typeof urlConfig === 'string') {
    // 简单字符串格式
    // 支持格式: "/api/xxx" 或 "GET:/api/xxx" 或 "module:doc|/Query/GetList"
    const moduleMatch = urlConfig.match(/^module:([^|]+)\|(.+)$/)
    const methodMatch = urlConfig.match(/^(GET|POST|PUT|DELETE|PATCH):(.+)$/)
    
    if (moduleMatch) {
      // 模块化格式: "module:doc|/Query/GetList"
      config.module = moduleMatch[1]
      config.url = moduleMatch[2]
      config.method = 'post' // 默认POST
    } else if (methodMatch) {
      // 方法前缀格式: "GET:/api/xxx"
      config.method = methodMatch[1].toLowerCase()
      config.url = methodMatch[2]
    } else {
      // 简单URL格式
      config.url = urlConfig
      config.method = 'post' // 默认POST
    }
  } else if (typeof urlConfig === 'object') {
    // 对象格式配置
    config = {
      method: 'post',
      ...urlConfig
    }
  }
  
  return function(data) {
    // 如果有模块配置，按照你们的标准格式处理
    if (config.module) {
      const requestData = {
        module: config.module,
        params: data
      }
      
      return request({
        url: `${config.module}${config.url}`,
        method: config.method,
        data: requestData
      })
    }
    
    // 标准request调用
    const requestConfig = {
      url: config.url,
      method: config.method
    }
    
    // 根据方法类型处理参数
    if (config.method === 'get' || config.method === 'delete') {
      requestConfig.params = data
    } else {
      requestConfig.data = data
    }
    
    // 合并其他配置（如headers等）
    if (config.headers) {
      requestConfig.headers = config.headers
    }
    
    return request(requestConfig)
  }
}

/**
 * 创建导入的API方法
 * @private
 */
async function createImportedMethod(apiPath, context) {
  // 解析路径和方法名
  // 格式: "@/api/module:methodName" 或 "@/api/module"
  const [modulePath, methodName] = apiPath.split(':')
  
  try {
    // 动态导入模块
    const cleanPath = modulePath.replace('@/', '')
    
    // 验证路径格式，只允许特定目录
    if (!cleanPath.startsWith('api/') && 
        !cleanPath.startsWith('utils/') && 
        !cleanPath.startsWith('services/')) {
      throw new Error(`不支持的模块路径: ${cleanPath}. 只允许 api/, utils/, services/ 目录`)
    }
    
    // 确保是js文件
    if (!cleanPath.endsWith('.js')) {
      throw new Error(`只支持导入.js文件: ${cleanPath}`)
    }
    
    // 使用更严格的webpack magic comments
    const module = await import(
      /* webpackMode: "lazy" */
      /* webpackInclude: /\.(js)$/ */
      /* webpackExclude: /\.(md|json|yml|yaml|vue|test\.js|spec\.js)$/ */
      /* webpackChunkName: "api-[request]" */
      `@/${cleanPath}`
    )
    
    if (methodName) {
      // 返回特定方法
      const method = module[methodName] || (module.default && module.default[methodName])
      if (!method) {
        throw new Error(`模块中未找到方法: ${methodName}`)
      }
      return method
    } else {
      // 返回默认导出
      return module.default || module
    }
  } catch (error) {
    console.error(`导入API模块失败 [${apiPath}]:`, error)
    throw error
  }
}

/**
 * 创建API上下文，包含常用的HTTP方法和工具
 * @param {Object} vm - Vue实例
 * @returns {Object} API上下文
 */
export function createApiContext(vm) {
  return {
    request, // 提供原生request
    $http: vm.$http,
    $store: vm.$store,
    $router: vm.$router,
    
    // 提供便捷的HTTP方法（使用request）
    get: (url, params) => request({ url, method: 'get', params }),
    post: (url, data) => request({ url, method: 'post', data }),
    put: (url, data) => request({ url, method: 'put', data }),
    delete: (url, params) => request({ url, method: 'delete', params }),
    
    // 提供工具方法
    showMessage: (message, type = 'info') => {
      vm.$message({ message, type })
    },
    showLoading: (text = '加载中...') => {
      return vm.$loading({
        lock: true,
        text,
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
    }
  }
}

/**
 * 批量解析API配置
 * @param {Object} configs - 多个API配置
 * @param {Object} context - 执行上下文
 * @returns {Object} 解析后的API集合
 */
export async function resolveMultipleApiConfigs(configs, context) {
  const allApis = {}
  
  for (const [namespace, apiConfig] of Object.entries(configs)) {
    const resolvedApis = await resolveApiConfig(apiConfig, context)
    allApis[namespace] = resolvedApis
  }
  
  return allApis
}

export default {
  resolveApiConfig,
  createApiContext,
  resolveMultipleApiConfigs
}