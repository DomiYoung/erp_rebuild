<!--
 * @description: 低代码方法管理器 - 管理和执行动态方法
 * @author: domiyoung
 * @created: 2025-07-24
 * @version: 1.5.0
-->
<template>
  <div class="methods-manager">
    <!-- 方法管理器无需渲染内容，仅提供方法执行功能 -->
  </div>
</template>

<script>
export default {
  name: 'MethodsManager',
  props: {
    // 方法配置
    methodsConfig: {
      type: Object,
      default: () => ({})
    },
    // 上下文数据
    contextData: {
      type: Object,
      default: () => ({})
    },
    // API实例
    apis: {
      type: Object,
      default: () => ({})
    },
    // Vue实例引用
    vmInstance: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      // 编译后的方法缓存
      compiledMethods: {},
      // 方法执行状态
      executionStates: {},
      // 方法执行历史
      executionHistory: []
    }
  },
  computed: {
    // 合并的上下文
    mergedContext() {
      const vm = this.vmInstance || this.$parent || this
      return {
        ...this.contextData,
        $vm: vm,
        $apis: this.apis,
        $router: this.$router,
        $route: this.$route,
        $store: this.$store,
        $message: this.$message,
        $confirm: this.$confirm,
        $notify: this.$notify,
        $refs: vm.$refs || {},
        $emit: vm.$emit ? vm.$emit.bind(vm) : this.$emit.bind(this)
      }
    }
  },
  watch: {
    methodsConfig: {
      immediate: true,
      deep: true,
      handler() {
        this.compileMethods()
      }
    }
  },
  methods: {
    // 编译所有方法
    compileMethods() {
      this.compiledMethods = {}
      
      if (!this.methodsConfig || typeof this.methodsConfig !== 'object') {
        return
      }
      
      Object.keys(this.methodsConfig).forEach(methodName => {
        const methodConfig = this.methodsConfig[methodName]
        try {
          this.compiledMethods[methodName] = this.compileMethod(methodName, methodConfig)
        } catch (error) {
          console.error(`编译方法 ${methodName} 失败:`, error)
        }
      })
    },
    
    // 编译单个方法
    compileMethod(methodName, methodConfig) {
      // 如果已经是函数，直接返回
      if (typeof methodConfig === 'function') {
        return this.wrapMethod(methodName, methodConfig)
      }
      
      // 处理不同的方法配置格式
      let handler = null
      let options = {}
      
      if (typeof methodConfig === 'string') {
        // 简单字符串形式的方法代码
        handler = this.createFunctionFromCode(methodConfig)
      } else if (typeof methodConfig === 'object' && methodConfig !== null) {
        // 对象形式的方法配置
        const { 
          code, 
          handler: configHandler, 
          async, 
          params, 
          description, 
          validate,
          beforeExecute,
          afterExecute,
          errorHandler 
        } = methodConfig
        
        if (typeof configHandler === 'function') {
          handler = configHandler
        } else if (typeof code === 'string') {
          handler = this.createFunctionFromCode(code, params)
        }
        
        options = {
          async: async || false,
          validate: validate || null,
          description: description || '',
          beforeExecute: beforeExecute || null,
          afterExecute: afterExecute || null,
          errorHandler: errorHandler || null
        }
      }
      
      // 包装方法，添加上下文和错误处理
      if (handler) {
        return this.wrapMethod(methodName, handler, options)
      }
      
      return null
    },
    
    // 从代码字符串创建函数
    createFunctionFromCode(code, params = []) {
      try {
        // 构建参数列表
        const paramNames = Array.isArray(params) ? params : ['event']
        const contextParam = 'context'
        
        // 创建函数体
        const functionBody = `
          const { $vm, $apis, $router, $route, $store, $message, $confirm, $notify, $refs, $emit } = ${contextParam};
          ${code}
        `
        
        // 创建函数
        const fn = new Function(contextParam, ...paramNames, functionBody)
        
        return function(...args) {
          return fn.call(this, this.mergedContext, ...args)
        }
      } catch (error) {
        console.error('创建函数失败:', error)
        throw new Error(`方法代码编译失败: ${error.message}`)
      }
    },
    
    // 包装方法，添加错误处理和生命周期钩子
    wrapMethod(methodName, handler, options = {}) {
      const { 
        async: isAsync, 
        validate, 
        beforeExecute, 
        afterExecute,
        errorHandler 
      } = options
      
      const wrappedMethod = async (...args) => {
        const startTime = Date.now()
        
        // 更新执行状态
        this.$set(this.executionStates, methodName, { 
          loading: true, 
          error: null,
          startTime
        })
        
        try {
          // 执行前钩子
          if (beforeExecute && typeof beforeExecute === 'function') {
            await beforeExecute.call(this, ...args)
          }
          
          // 验证参数
          if (validate && typeof validate === 'function') {
            const validationResult = await validate.call(this, ...args)
            if (validationResult === false) {
              throw new Error('参数验证失败')
            } else if (typeof validationResult === 'string') {
              throw new Error(validationResult)
            }
          }
          
          // 执行方法
          let result
          if (isAsync) {
            result = await handler.apply(this, args)
          } else {
            result = handler.apply(this, args)
          }
          
          // 执行后钩子
          if (afterExecute && typeof afterExecute === 'function') {
            const hookResult = await afterExecute.call(this, result, ...args)
            if (hookResult !== undefined) {
              result = hookResult
            }
          }
          
          // 更新执行状态
          const endTime = Date.now()
          this.$set(this.executionStates, methodName, { 
            loading: false, 
            error: null,
            lastExecutionTime: endTime - startTime,
            lastResult: result
          })
          
          // 记录执行历史
          this.recordExecution(methodName, args, result, null, endTime - startTime)
          
          // 触发成功事件
          this.$emit('method-success', {
            methodName,
            args,
            result,
            executionTime: endTime - startTime
          })
          
          return result
        } catch (error) {
          // 自定义错误处理
          if (errorHandler && typeof errorHandler === 'function') {
            try {
              const handledResult = await errorHandler.call(this, error, ...args)
              if (handledResult !== undefined) {
                return handledResult
              }
            } catch (handlerError) {
              console.error('错误处理器执行失败:', handlerError)
            }
          }
          
          // 更新执行状态
          const endTime = Date.now()
          this.$set(this.executionStates, methodName, { 
            loading: false, 
            error: error.message,
            lastExecutionTime: endTime - startTime
          })
          
          // 记录执行历史
          this.recordExecution(methodName, args, null, error, endTime - startTime)
          
          // 触发错误事件
          this.$emit('method-error', {
            methodName,
            args,
            error,
            executionTime: endTime - startTime
          })
          
          // 显示错误信息
          if (this.$message) {
            this.$message.error(`方法 ${methodName} 执行失败: ${error.message}`)
          }
          
          throw error
        }
      }
      
      // 保留原始方法的属性
      wrappedMethod._original = handler
      wrappedMethod._options = options
      
      return wrappedMethod
    },
    
    // 记录执行历史
    recordExecution(methodName, args, result, error, executionTime) {
      const record = {
        methodName,
        args: args.slice(),
        result,
        error: error ? error.message : null,
        executionTime,
        timestamp: new Date()
      }
      
      this.executionHistory.unshift(record)
      
      // 限制历史记录数量
      if (this.executionHistory.length > 100) {
        this.executionHistory = this.executionHistory.slice(0, 100)
      }
    },
    
    // 执行方法
    async executeMethod(methodName, ...args) {
      const method = this.compiledMethods[methodName]
      
      if (!method) {
        const error = new Error(`方法 ${methodName} 未找到`)
        this.$emit('method-error', {
          methodName,
          args,
          error
        })
        throw error
      }
      
      return await method(...args)
    },
    
    // 批量执行方法
    async executeMethods(methodConfigs) {
      const results = {}
      const errors = {}
      
      for (const config of methodConfigs) {
        const { name, args = [], continueOnError = true } = config
        
        try {
          results[name] = await this.executeMethod(name, ...args)
        } catch (error) {
          errors[name] = error
          if (!continueOnError) {
            throw error
          }
        }
      }
      
      return { results, errors }
    },
    
    // 并行执行方法
    async executeMethodsParallel(methodConfigs) {
      const promises = methodConfigs.map(config => {
        const { name, args = [] } = config
        return this.executeMethod(name, ...args)
          .then(result => ({ name, result, success: true }))
          .catch(error => ({ name, error, success: false }))
      })
      
      const results = await Promise.all(promises)
      
      return {
        results: results.filter(r => r.success).reduce((acc, r) => {
          acc[r.name] = r.result
          return acc
        }, {}),
        errors: results.filter(r => !r.success).reduce((acc, r) => {
          acc[r.name] = r.error
          return acc
        }, {})
      }
    },
    
    // 获取方法执行状态
    getMethodState(methodName) {
      return this.executionStates[methodName] || { 
        loading: false, 
        error: null,
        lastExecutionTime: null,
        lastResult: undefined
      }
    },
    
    // 检查方法是否正在执行
    isMethodLoading(methodName) {
      const state = this.getMethodState(methodName)
      return state.loading
    },
    
    // 检查方法是否存在
    hasMethod(methodName) {
      return !!this.compiledMethods[methodName]
    },
    
    // 获取所有可用方法
    getAvailableMethods() {
      return Object.keys(this.compiledMethods)
    },
    
    // 获取方法信息
    getMethodInfo(methodName) {
      const method = this.compiledMethods[methodName]
      if (!method) return null
      
      const config = this.methodsConfig[methodName]
      const options = method._options || {}
      
      return {
        name: methodName,
        exists: true,
        async: options.async || false,
        description: options.description || '',
        hasValidation: !!options.validate,
        hasBeforeHook: !!options.beforeExecute,
        hasAfterHook: !!options.afterExecute,
        hasErrorHandler: !!options.errorHandler,
        state: this.getMethodState(methodName),
        config: config
      }
    },
    
    // 获取执行历史
    getExecutionHistory(methodName = null) {
      if (methodName) {
        return this.executionHistory.filter(record => record.methodName === methodName)
      }
      return this.executionHistory
    },
    
    // 清空执行历史
    clearExecutionHistory(methodName = null) {
      if (methodName) {
        this.executionHistory = this.executionHistory.filter(
          record => record.methodName !== methodName
        )
      } else {
        this.executionHistory = []
      }
    },
    
    // 绑定方法到目标对象
    bindMethodsTo(target) {
      Object.keys(this.compiledMethods).forEach(methodName => {
        if (!target[methodName]) {
          target[methodName] = (...args) => this.executeMethod(methodName, ...args)
        }
      })
    },
    
    // 创建方法代理
    createMethodsProxy() {
      const proxy = {}
      
      Object.keys(this.compiledMethods).forEach(methodName => {
        Object.defineProperty(proxy, methodName, {
          get: () => (...args) => this.executeMethod(methodName, ...args),
          enumerable: true,
          configurable: true
        })
      })
      
      return proxy
    },
    
    // 注册外部方法
    registerMethod(methodName, handler, options = {}) {
      if (typeof handler !== 'function') {
        console.error(`注册的方法必须是函数: ${methodName}`)
        return false
      }
      
      // 更新配置
      this.$set(this.methodsConfig, methodName, {
        handler,
        ...options
      })
      
      // 编译并缓存方法
      this.compiledMethods[methodName] = this.wrapMethod(methodName, handler, options)
      
      this.$emit('method-registered', { methodName, options })
      
      return true
    },
    
    // 注销方法
    unregisterMethod(methodName) {
      if (this.compiledMethods[methodName]) {
        delete this.compiledMethods[methodName]
        delete this.executionStates[methodName]
        this.$delete(this.methodsConfig, methodName)
        
        // 清理相关的执行历史
        this.clearExecutionHistory(methodName)
        
        this.$emit('method-unregistered', { methodName })
        
        return true
      }
      
      return false
    },
    
    // 重置所有状态
    resetStates() {
      Object.keys(this.executionStates).forEach(methodName => {
        this.$set(this.executionStates, methodName, {
          loading: false,
          error: null,
          lastExecutionTime: null,
          lastResult: undefined
        })
      })
    },
    
    // 获取统计信息
    getStats() {
      const methods = this.getAvailableMethods()
      const states = Object.values(this.executionStates)
      
      return {
        totalMethods: methods.length,
        loadingMethods: states.filter(s => s.loading).length,
        errorMethods: states.filter(s => s.error).length,
        executionCount: this.executionHistory.length,
        averageExecutionTime: this.executionHistory.length > 0
          ? this.executionHistory.reduce((sum, r) => sum + r.executionTime, 0) / this.executionHistory.length
          : 0
      }
    },
    
    // 清理资源
    cleanup() {
      this.compiledMethods = {}
      this.executionStates = {}
      this.executionHistory = []
    }
  },
  beforeDestroy() {
    this.cleanup()
  }
}
</script>

<style lang="scss" scoped>
.methods-manager {
  display: none; // 方法管理器不需要显示
}
</style>