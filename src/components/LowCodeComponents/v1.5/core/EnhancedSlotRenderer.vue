<!--
 * @description: 增强版插槽渲染器 - 支持完整的数据和方法绑定
 * @author: domiyoung
 * @created: 2025-07-24
 * @version: 1.5.0
-->
<template>
  <div class="enhanced-slot-renderer">
    <!-- 简单按钮模式 -->
    <template v-if="slotConfig.type === 'simple' && slotConfig.buttons">
      <el-button
        v-for="(btn, index) in visibleButtons"
        :key="index"
        v-waves
        v-preventReClick
        :type="btn.type || 'default'"
        :icon="btn.icon"
        :loading="getButtonLoading(btn.action)"
        :disabled="getButtonDisabled(btn)"
        class="filter-item hasIcon-btn"
        round
        @click="handleButtonClick(btn)"
      >
        {{ btn.text }}
      </el-button>
    </template>

    <!-- 模板模式 - 使用动态组件实现数据绑定 -->
    <component
      v-else-if="slotConfig.type === 'template' && templateComponent"
      :is="templateComponent"
      v-bind="templateProps"
      v-on="templateEvents"
    />

    <!-- Vue组件模式 -->
    <component
      v-else-if="slotConfig.type === 'vue-component' && dynamicComponent"
      :is="dynamicComponent"
      v-bind="componentProps"
      v-on="componentEvents"
    />

    <!-- 其他渲染模式... -->
  </div>
</template>

<script>
import Vue from 'vue'
import waves from '@/directive/waves'

export default {
  name: 'EnhancedSlotRenderer',
  directives: {
    waves
  },
  props: {
    // 插槽配置
    slotConfig: {
      type: Object,
      required: true
    },
    // 插槽属性
    slotProps: {
      type: Object,
      default: () => ({})
    },
    // 上下文数据
    contextData: {
      type: Object,
      default: () => ({})
    },
    // Vue实例引用（通常是CommonList或CommonForm）
    vmInstance: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      // 模板组件
      templateComponent: null,
      // 动态组件
      dynamicComponent: null,
      // 按钮加载状态
      buttonLoadings: {},
      // 插槽内部数据（从dataConfig初始化）
      slotData: {}
    }
  },
  computed: {
    // 获取父组件实例
    parentVm() {
      return this.vmInstance || this.$parent
    },
    
    // 可见的按钮
    visibleButtons() {
      if (!this.slotConfig.buttons) return []
      
      return this.slotConfig.buttons.filter(btn => {
        if (!btn.condition) return true
        return this.evaluateCondition(btn.condition)
      })
    },
    
    // 模板属性
    templateProps() {
      return {
        ...this.slotProps,
        ...this.slotData
      }
    },
    
    // 模板事件
    templateEvents() {
      const events = {}
      if (this.compiledMethods) {
        Object.keys(this.compiledMethods).forEach(methodName => {
          events[methodName] = this.compiledMethods[methodName]
        })
      }
      return events
    },
    
    // 组件属性
    componentProps() {
      const props = (this.slotConfig.component && this.slotConfig.component.props) || {}
      return {
        ...props,
        ...this.slotProps,
        ...this.slotData
      }
    },
    
    // 组件事件
    componentEvents() {
      const events = {}
      const methods = (this.slotConfig.component && this.slotConfig.component.methods) || {}
      
      Object.keys(methods).forEach(methodName => {
        events[methodName] = (...args) => {
          this.$emit('slot-event', {
            eventName: methodName,
            eventPayload: args
          })
        }
      })
      
      return events
    }
  },
  watch: {
    slotConfig: {
      immediate: true,
      deep: true,
      handler() {
        this.initializeSlot()
      }
    }
  },
  methods: {
    // 初始化插槽
    initializeSlot() {
      // 初始化数据
      this.initializeData()
      
      // 编译方法
      this.compileMethods()
      
      // 根据类型初始化组件
      switch (this.slotConfig.type) {
        case 'template':
          this.createTemplateComponent()
          break
        case 'vue-component':
          this.createVueComponent()
          break
      }
    },
    
    // 初始化数据
    initializeData() {
      if (this.slotConfig.dataConfig) {
        // 创建响应式数据
        Object.keys(this.slotConfig.dataConfig).forEach(key => {
          this.$set(this.slotData, key, this.slotConfig.dataConfig[key])
        })
        
        // 同时注入到父组件（可选）
        if (this.slotConfig.injectToParent) {
          Object.keys(this.slotConfig.dataConfig).forEach(key => {
            this.$set(this.parentVm, key, this.slotConfig.dataConfig[key])
          })
        }
      }
    },
    
    // 编译方法
    compileMethods() {
      this.compiledMethods = {}
      
      if (!this.slotConfig.methodsConfig) return
      
      const methodsConfig = this.slotConfig.methodsConfig
      const context = this.createMethodContext()
      
      Object.keys(methodsConfig).forEach(methodName => {
        const methodConfig = methodsConfig[methodName]
        this.compiledMethods[methodName] = this.compileMethod(methodName, methodConfig, context)
      })
    },
    
    // 创建方法执行的上下文
    createMethodContext() {
      const vm = this.parentVm
      const slotVm = this
      
      return {
        // Vue实例相关
        $vm: vm,                    // 父组件实例
        $slotVm: slotVm,           // 插槽渲染器实例
        $refs: vm.$refs,           // 组件引用
        $router: this.$router,     // 路由
        $route: this.$route,       // 当前路由
        $store: this.$store,       // Vuex store
        
        // 工具方法
        $message: this.$message,   // 消息提示
        $confirm: this.$confirm,   // 确认框
        $notify: this.$notify,     // 通知
        $nextTick: this.$nextTick, // nextTick
        $set: this.$set,          // Vue.set
        
        // 数据访问
        slotData: this.slotData,   // 插槽内部数据
        contextData: this.contextData, // 上下文数据
        slotProps: this.slotProps, // 插槽属性
        
        // API访问
        $apis: {},                 // 将在下面初始化
        
        // 简化访问
        context: null              // 将指向自身，方便在代码中使用
      }
    },
    
    // 编译单个方法
    compileMethod(methodName, methodConfig, baseContext) {
      let handler = null
      let options = {}
      
      // 处理不同的配置格式
      if (typeof methodConfig === 'string') {
        // 简单字符串形式
        handler = this.createFunctionFromCode(methodConfig, [], baseContext)
      } else if (typeof methodConfig === 'function') {
        // 已经是函数
        handler = methodConfig
      } else if (typeof methodConfig === 'object' && methodConfig !== null) {
        // 完整配置对象
        const { code, params = [], async, validate, beforeExecute, afterExecute, errorHandler } = methodConfig
        
        handler = this.createFunctionFromCode(code, params, baseContext)
        options = { async, validate, beforeExecute, afterExecute, errorHandler }
      }
      
      // 包装方法
      if (handler) {
        return this.wrapMethod(methodName, handler, options, baseContext)
      }
      
      return null
    },
    
    // 从代码字符串创建函数
    createFunctionFromCode(code, params = [], baseContext) {
      try {
        // 构建参数列表
        const paramNames = Array.isArray(params) ? params : ['event']
        
        // 创建上下文访问代码
        const contextSetup = `
          // 解构上下文，方便直接访问
          const { $vm, $slotVm, $refs, $router, $route, $store, $message, $confirm, $notify, $nextTick, $set, slotData, contextData, slotProps, $apis } = context;
          // 为了兼容性，设置 context.context = context
          context.context = context;
        `
        
        // 创建完整的函数体
        const functionBody = `
          ${contextSetup}
          ${code}
        `
        
        // 创建函数
        const fn = new Function('context', ...paramNames, functionBody)
        
        // 返回绑定了上下文的函数
        return function(...args) {
          // 创建执行时的上下文
          const execContext = {
            ...baseContext,
            // 动态添加最新的数据
            slotData: this.slotData,
            $apis: this.resolvedApis || {}
          }
          
          // 执行函数
          return fn.call(this, execContext, ...args)
        }.bind(this)
      } catch (error) {
        console.error(`编译方法 ${code} 失败:`, error)
        return null
      }
    },
    
    // 包装方法，添加错误处理等
    wrapMethod(methodName, handler, options = {}, baseContext) {
      const { async: isAsync, validate, beforeExecute, afterExecute, errorHandler } = options
      
      const wrappedMethod = async (...args) => {
        try {
          // 执行前验证
          if (validate) {
            const validateFn = typeof validate === 'string' 
              ? this.createFunctionFromCode(validate, args, baseContext)
              : validate
            const validationResult = await validateFn(...args)
            if (validationResult === false || typeof validationResult === 'string') {
              throw new Error(validationResult || '参数验证失败')
            }
          }
          
          // 执行前钩子
          if (beforeExecute) {
            const beforeFn = typeof beforeExecute === 'string'
              ? this.createFunctionFromCode(beforeExecute, args, baseContext)
              : beforeExecute
            await beforeFn(...args)
          }
          
          // 执行方法
          let result
          if (isAsync) {
            result = await handler(...args)
          } else {
            result = handler(...args)
          }
          
          // 执行后钩子
          if (afterExecute) {
            const afterFn = typeof afterExecute === 'string'
              ? this.createFunctionFromCode(afterExecute, [result, ...args], baseContext)
              : afterExecute
            const hookResult = await afterFn(result, ...args)
            if (hookResult !== undefined) {
              result = hookResult
            }
          }
          
          // 触发成功事件
          this.$emit('method-success', {
            methodName,
            args,
            result
          })
          
          return result
        } catch (error) {
          // 错误处理
          if (errorHandler) {
            const errorFn = typeof errorHandler === 'string'
              ? this.createFunctionFromCode(errorHandler, ['error', ...args], baseContext)
              : errorHandler
            const handledResult = await errorFn(error, ...args)
            if (handledResult !== undefined) {
              return handledResult
            }
          }
          
          // 触发错误事件
          this.$emit('method-error', {
            methodName,
            args,
            error
          })
          
          throw error
        }
      }
      
      return wrappedMethod
    },
    
    // 创建模板组件
    createTemplateComponent() {
      if (!this.slotConfig.template) return
      
      const template = this.slotConfig.template.content || this.slotConfig.template
      const self = this
      
      // 创建组件配置
      const componentConfig = {
        name: 'DynamicTemplate',
        template: `<div>${template}</div>`,
        props: Object.keys(this.slotData),
        data() {
          return {
            // 将插槽数据作为组件数据
            ...self.slotData
          }
        },
        computed: {
          // 添加一些有用的计算属性
          $vm() { return self.parentVm },
          activeTableRow() { return self.parentVm.activeTableRow },
          multipleData() { return self.parentVm.multipleData }
        },
        methods: {
          // 注入编译后的方法
          ...this.compiledMethods
        },
        // 监听数据变化，同步回插槽数据
        watch: Object.keys(this.slotData).reduce((watchers, key) => {
          watchers[key] = {
            handler(newVal) {
              self.$set(self.slotData, key, newVal)
            },
            deep: true
          }
          return watchers
        }, {})
      }
      
      // 创建组件
      this.templateComponent = Vue.extend(componentConfig)
    },
    
    // 创建Vue组件
    createVueComponent() {
      if (!this.slotConfig.component) return
      
      const config = this.slotConfig.component
      const self = this
      
      // 构建组件选项
      const componentOptions = {
        name: config.name || 'DynamicComponent',
        template: config.template,
        props: Object.keys(config.props || {}),
        data: typeof config.data === 'function' ? config.data : () => ({
          ...config.data,
          ...self.slotData
        }),
        methods: {
          ...this.compiledMethods,
          ...(config.methods || {})
        },
        computed: config.computed || {},
        watch: config.watch || {},
        created() {
          // 注入API等
          if (self.resolvedApis) {
            this.$apis = self.resolvedApis
          }
        }
      }
      
      // 创建组件
      this.dynamicComponent = Vue.extend(componentOptions)
    },
    
    // 处理按钮点击
    handleButtonClick(button) {
      this.$set(this.buttonLoadings, button.action, true)
      
      // 查找并执行对应的方法
      const method = this.compiledMethods[button.action]
      if (method) {
        Promise.resolve(method(this.slotProps.scopeData))
          .then(() => {
            this.$set(this.buttonLoadings, button.action, false)
          })
          .catch(error => {
            this.$set(this.buttonLoadings, button.action, false)
            console.error('按钮方法执行失败:', error)
          })
      } else {
        // 触发事件，让父组件处理
        this.$emit('slot-event', {
          eventName: button.action,
          eventPayload: this.slotProps.scopeData,
          callback: () => {
            this.$set(this.buttonLoadings, button.action, false)
          }
        })
      }
    },
    
    // 获取按钮加载状态
    getButtonLoading(action) {
      return this.buttonLoadings[action] || false
    },
    
    // 获取按钮禁用状态
    getButtonDisabled(button) {
      if (button.disabled) return true
      if (button.disableCondition) {
        return this.evaluateCondition(button.disableCondition)
      }
      return false
    },
    
    // 评估条件
    evaluateCondition(condition) {
      // 如果条件是一个方法名
      if (this.compiledMethods[condition]) {
        try {
          return this.compiledMethods[condition]()
        } catch (error) {
          console.error('条件评估失败:', error)
          return false
        }
      }
      
      // 如果是表达式
      try {
        const context = this.createMethodContext()
        const fn = new Function('context', `
          const { $vm, slotData, slotProps } = context;
          return ${condition};
        `)
        return fn(context)
      } catch (error) {
        console.error('条件评估失败:', condition, error)
        return false
      }
    },
    
    // 解析API配置
    async resolveApis() {
      if (!this.slotConfig.apiConfig) {
        this.resolvedApis = {}
        return
      }
      
      // 这里简化处理，实际应该使用 resolveApiConfig
      this.resolvedApis = {}
      Object.keys(this.slotConfig.apiConfig).forEach(apiName => {
        const apiConfig = this.slotConfig.apiConfig[apiName]
        this.resolvedApis[apiName] = (params) => {
          // 这里应该调用实际的API
          console.log(`调用API: ${apiName}`, apiConfig, params)
          // 返回模拟数据
          return Promise.resolve({
            data: {
              res_status_code: '0',
              res_message: '成功'
            }
          })
        }
      })
    }
  },
  async created() {
    // 解析API配置
    await this.resolveApis()
  },
  beforeDestroy() {
    // 清理资源
    this.compiledMethods = null
    this.templateComponent = null
    this.dynamicComponent = null
  }
}
</script>

<style lang="scss" scoped>
.enhanced-slot-renderer {
  display: inline-block;
  
  .filter-item {
    margin-right: 5px;
    
    &:last-child {
      margin-right: 0;
    }
  }
}
</style>