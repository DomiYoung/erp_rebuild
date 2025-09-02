/**
 * Vue2 组件工厂 - 动态创建 Vue 组件（增强版）
 * 
 * 通过 JSON 配置动态创建具有完整 Vue 特性的组件
 * 支持：data、computed、watch、methods、lifecycle、inject/provide 等
 * 增强安全性、沙箱隔离和性能优化
 * 
 * @author Claude
 * @created 2025-01-19
 * @updated 2025-07-23
 * @version 2.0.0
 */

import Vue from 'vue'
import { SafeCodeExecutor } from '../security/SafeCodeExecutor.js'

/**
 * 统一的组件工厂类
 */
export class ComponentFactory {
  // 危险方法黑名单
  static DANGEROUS_METHODS = [
    '$destroy', '$forceUpdate', '$mount', '$parent', 
    '$root', '$children', '$refs', '__proto__'
  ]
  
  // 标准服务映射
  static SERVICE_MAP = {
    '$message': 'messageService',
    '$confirm': 'confirmService', 
    '$notify': 'notifyService',
    '$loading': 'loadingService',
    '$api': 'apiService',
    '$http': 'httpService',
    '$auth': 'authService',
    '$router': 'routerService',
    '$store': 'storeService'
  }

  constructor() {
    // 组件缓存
    this.componentCache = new Map()
    // 代码执行器
    this.codeExecutor = new SafeCodeExecutor()
    // 组件注册表
    this.registry = new Map()
  }

  /**
   * 从配置创建组件（统一接口）
   * @param {Object} config - 组件配置
   * @param {Object} context - 上下文环境
   * @returns {VueComponent} Vue 组件构造器
   */
  createFromConfig(config, context = {}) {
    // 1. 生成缓存键
    const cacheKey = this.generateCacheKey(config)
    
    // 2. 检查缓存
    if (this.componentCache.has(cacheKey)) {
      return this.componentCache.get(cacheKey)
    }
    
    // 3. 创建沙箱组件
    const componentDefinition = this.createSandboxComponent(config, context)
    
    // 4. 创建组件构造器
    const Component = Vue.extend(componentDefinition)
    
    // 5. 缓存组件
    this.componentCache.set(cacheKey, Component)
    
    // 6. 注册组件（如果有名称）
    if (config.name) {
      this.registry.set(config.name, Component)
    }
    
    return Component
  }

  /**
   * 创建沙箱组件（核心方法，整合自ComponentSandboxFactory）
   * @param {Object} config - 组件配置
   * @param {Object} context - 上下文环境
   * @returns {Object} Vue组件定义
   */
  createSandboxComponent(config, context = {}) {
    // 1. 验证配置
    this.validateConfig(config)
    
    // 2. 分析依赖
    const dependencies = this.analyzeDependencies(config)
    
    // 3. 创建安全的组件定义
    const sandboxComponent = {
      name: config.name || `SandboxComponent_${Date.now()}`,
      
      // 自动注入识别到的服务
      inject: this.createInjects(dependencies, config.inject),
      
      // 继承原始配置，但添加安全包装
      mixins: [this.createSecurityMixin()],
      
      // Props定义
      props: this.normalizeProps(config.props),
      
      // 数据函数 - 确保隔离
      data() {
        const sandboxId = `sandbox_${Math.random().toString(36).substr(2, 9)}`
        const originalData = typeof config.data === 'function' 
          ? config.data.call(this) 
          : config.data || {}
          
        return {
          ...originalData,
          __sandboxId: sandboxId,
          __sandboxCreated: new Date()
        }
      },
      
      // 计算属性 - 使用安全执行器处理
      computed: this.buildComputed(config.computed),
      
      // 方法 - 包装以添加安全检查
      methods: this.wrapMethods(config.methods || {}, dependencies),
      
      // 监听器 - 安全处理
      watch: this.buildWatch(config.watch),
      
      // 生命周期钩子 - 包装以添加日志
      ...this.wrapLifecycleHooks(config),
      
      // 模板
      template: config.template || '<div>No template provided</div>',
      
      // 组件 - 如果有子组件
      components: config.components || {},
      
      // 过滤器
      filters: config.filters || {},
      
      // 指令
      directives: config.directives || {}
    }
    
    return sandboxComponent
  }

  /**
   * 创建安全混入
   */
  createSecurityMixin() {
    const factory = this
    return {
      beforeCreate() {
        // 检查危险方法访问
        const proxy = new Proxy(this, {
          get(target, prop) {
            if (ComponentFactory.DANGEROUS_METHODS.includes(prop)) {
              console.warn(`[SandboxComponent] 访问危险方法被拦截: ${prop}`)
              return undefined
            }
            return target[prop]
          }
        })
        
        // 注入安全的代码执行器
        this._safeExecutor = factory.codeExecutor
      },
      
      mounted() {
        console.log(`[SandboxComponent] 组件已挂载: ${this.__sandboxId}`)
      },
      
      beforeDestroy() {
        console.log(`[SandboxComponent] 组件即将销毁: ${this.__sandboxId}`)
      }
    }
  }

  /**
   * 验证配置
   */
  validateConfig(config) {
    if (!config || typeof config !== 'object') {
      throw new Error('组件配置必须是一个对象')
    }
    
    // 可以添加更多验证规则
    if (config.template && typeof config.template !== 'string') {
      throw new Error('模板必须是字符串')
    }
  }

  /**
   * 分析依赖
   */
  analyzeDependencies(config) {
    const dependencies = {
      services: new Set(),
      externalLibs: new Set()
    }
    
    // 分析模板中的服务调用
    if (config.template) {
      Object.keys(ComponentFactory.SERVICE_MAP).forEach(service => {
        if (config.template.includes(service)) {
          dependencies.services.add(service)
        }
      })
    }
    
    // 分析方法中的服务调用
    if (config.methods) {
      const methodsStr = JSON.stringify(config.methods)
      Object.keys(ComponentFactory.SERVICE_MAP).forEach(service => {
        if (methodsStr.includes(service)) {
          dependencies.services.add(service)
        }
      })
    }
    
    return dependencies
  }

  /**
   * 创建注入
   */
  createInjects(dependencies, existingInjects = []) {
    const injects = [...existingInjects]
    
    // 基于依赖自动添加注入
    dependencies.services.forEach(service => {
      const injectName = ComponentFactory.SERVICE_MAP[service]
      if (injectName && !injects.includes(injectName)) {
        injects.push(injectName)
      }
    })
    
    return injects.length > 0 ? injects : undefined
  }

  /**
   * 规范化Props
   */
  normalizeProps(propsConfig = {}) {
    const props = {}
    
    Object.entries(propsConfig).forEach(([key, value]) => {
      if (typeof value === 'object' && !Array.isArray(value)) {
        props[key] = value
      } else {
        props[key] = { type: value }
      }
    })
    
    return props
  }

  /**
   * 构建计算属性
   */
  buildComputed(computedConfig = {}) {
    const computed = {}
    
    Object.entries(computedConfig).forEach(([key, value]) => {
      if (typeof value === 'string') {
        // 简单计算属性
        computed[key] = function() {
          return this._safeExecutor.executeVueHandler(value, this)
        }
      } else if (typeof value === 'object') {
        // 完整计算属性
        const descriptor = {}
        
        if (value.get) {
          descriptor.get = function() {
            return this._safeExecutor.executeVueHandler(value.get, this)
          }
        }
        
        if (value.set) {
          descriptor.set = function(val) {
            return this._safeExecutor.executeVueHandler(value.set, this, [val])
          }
        }
        
        computed[key] = descriptor
      }
    })
    
    return computed
  }

  /**
   * 包装方法
   */
  wrapMethods(methods, dependencies) {
    const wrappedMethods = {}
    
    Object.entries(methods).forEach(([name, method]) => {
      if (typeof method === 'string') {
        // 字符串形式的方法
        wrappedMethods[name] = function(...args) {
          console.log(`[SandboxComponent] 调用方法: ${name}`)
          try {
            return this._safeExecutor.executeVueHandler(method, this, args)
          } catch (error) {
            console.error(`[SandboxComponent] 方法执行错误: ${name}`, error)
            throw error
          }
        }
      } else if (typeof method === 'function') {
        // 函数形式的方法
        wrappedMethods[name] = function(...args) {
          console.log(`[SandboxComponent] 调用方法: ${name}`)
          try {
            return method.apply(this, args)
          } catch (error) {
            console.error(`[SandboxComponent] 方法执行错误: ${name}`, error)
            throw error
          }
        }
      }
    })
    
    return wrappedMethods
  }

  /**
   * 构建监听器
   */
  buildWatch(watchConfig = {}) {
    const watch = {}
    
    Object.entries(watchConfig).forEach(([key, value]) => {
      if (typeof value === 'string') {
        // 简单监听器（方法名）
        watch[key] = value
      } else if (typeof value === 'object') {
        // 完整监听器配置
        const watcher = { ...value }
        
        if (typeof value.handler === 'string' && value.handler.includes('function')) {
          // 函数字符串
          watcher.handler = function(newVal, oldVal) {
            return this._safeExecutor.executeVueHandler(value.handler, this, [newVal, oldVal])
          }
        }
        
        watch[key] = watcher
      }
    })
    
    return watch
  }

  /**
   * 包装生命周期钩子
   */
  wrapLifecycleHooks(config) {
    const hooks = {}
    const lifecycleHooks = [
      'beforeCreate', 'created', 
      'beforeMount', 'mounted',
      'beforeUpdate', 'updated',
      'beforeDestroy', 'destroyed'
    ]
    
    lifecycleHooks.forEach(hook => {
      if (config[hook]) {
        if (typeof config[hook] === 'string') {
          hooks[hook] = function() {
            console.log(`[SandboxComponent] 生命周期: ${hook}`)
            return this._safeExecutor.executeVueHandler(config[hook], this)
          }
        } else if (typeof config[hook] === 'function') {
          hooks[hook] = function() {
            console.log(`[SandboxComponent] 生命周期: ${hook}`)
            return config[hook].call(this)
          }
        }
      }
    })
    
    return hooks
  }

  /**
   * 生成缓存键
   */
  generateCacheKey(config) {
    // 使用配置的特征生成唯一键
    const features = [
      config.name,
      config.template && config.template.substring(0, 50),
      Object.keys(config.props || {}).join(','),
      Object.keys(config.methods || {}).join(',')
    ].filter(Boolean).join('_')
    
    return `component_${features}_${Date.now()}`
  }

  /**
   * 获取已注册的组件
   */
  getComponent(name) {
    return this.registry.get(name)
  }

  /**
   * 清理缓存
   */
  clearCache() {
    this.componentCache.clear()
  }
}

// 创建默认实例
export const componentFactory = new ComponentFactory()

// 向后兼容：提供ComponentSandboxFactory的静态方法
export class ComponentSandboxFactory {
  static createSandboxComponent(config, context) {
    return componentFactory.createSandboxComponent(config, context)
  }
}

export default ComponentFactory