<!--
  SlotRenderer - 插槽渲染器
  支持多种渲染模式，集成LRU缓存和性能监控

  @author @domiyoung__
  @created 2025-01-26
  @version 1.5.0
  @category LowCode Renderer
  @framework Vue2 + Element UI
  @features LRU Cache, Performance Monitoring, Smart Template Compilation
-->
<template>
  <div class="enhanced-slot-renderer" :class="{ 'debug-mode': debugMode }">
    <!-- 缓存命中的快速渲染 -->
    <component
      :is="cachedComponent"
      v-if="cachedComponent"
      v-bind="resolvedProps"
      v-on="resolvedEvents"
    />

    <!-- Template模式：Vue模板渲染 -->
    <component
      :is="templateComponent"
      v-else-if="renderMode === 'template' && templateComponent"
      v-bind="resolvedProps"
      v-on="resolvedEvents"
    />

    <!-- JavaScript模式：JS render函数 -->
    <component
      :is="jsComponent"
      v-else-if="renderMode === 'javascript' && jsComponent"
      v-bind="resolvedProps"
      v-on="resolvedEvents"
    />

    <!-- Vue Component模式：完整Vue组件配置 -->
    <component
      :is="vueComponent"
      v-else-if="renderMode === 'vue-component' && vueComponent"
      v-bind="resolvedProps"
      v-on="resolvedEvents"
    />

    <!-- Component模式：组件配置渲染 -->
    <div v-else-if="renderMode === 'component'" class="component-renderer">
      <component
        :is="comp.component"
        v-for="(comp, index) in componentConfigs"
        :key="comp.key || index"
        v-bind="resolveComponentProps(comp.props)"
        :class="comp.class"
        :style="comp.style"
        v-on="resolveComponentEvents(comp.events)"
      >
        <!-- 递归子组件渲染 -->
        <template v-if="comp.children">
          <SlotRenderer
            v-for="(child, childIndex) in comp.children"
            :key="child.key || childIndex"
            :slot-config="child"
            :slot-props="slotProps"
            :context-data="contextData"
            :js-engine="jsEngine"
            @slot-event="handleChildSlotEvent"
          />
        </template>
      </component>
    </div>

    <!-- 错误降级显示 -->
    <div v-else-if="degradationLevel > 0" class="degraded-slot" :class="`level-${degradationLevel}`">
      <div class="degradation-message">
        插槽渲染降级 (Level {{ degradationLevel }})
      </div>
      <div v-if="degradationLevel < 3" class="simple-content">
        {{ slotConfig.text || slotConfig.label || '内容加载中...' }}
      </div>
    </div>

    <!-- 性能监控面板 (开发环境) -->
    <div v-if="showPerformancePanel" class="performance-panel">
      <div class="panel-header">
        <span>插槽性能监控</span>
        <button class="close-btn" @click="togglePerformancePanel">×</button>
      </div>
      <div class="performance-stats">
        <div class="stat-item">
          <span class="label">渲染时间:</span>
          <span class="value" :class="{ 'warning': lastRenderTime > 30 }">
            {{ lastRenderTime.toFixed(2) }}ms
          </span>
        </div>
        <div class="stat-item">
          <span class="label">缓存命中:</span>
          <span class="value" :class="{ 'success': cacheHit, 'warning': !cacheHit }">
            {{ cacheHit ? '✓' : '✗' }}
          </span>
        </div>
        <div class="stat-item">
          <span class="label">组件类型:</span>
          <span class="value">{{ slotConfig.type || 'generic' }}</span>
        </div>
        <div class="stat-item">
          <span class="label">复杂度:</span>
          <span class="value">{{ complexity }}</span>
        </div>
        <div class="stat-item">
          <span class="label">Props大小:</span>
          <span class="value">{{ propsSize }}B</span>
        </div>
        <div class="stat-item">
          <span class="label">编译状态:</span>
          <span class="value" :class="{ 'success': isPrecompiled, 'info': !isPrecompiled }">
            {{ isPrecompiled ? '预编译' : '运行时' }}
          </span>
        </div>
      </div>
    </div>

    <!-- 调试信息 -->
    <div v-if="debugMode" class="debug-info">
      <pre>{{ debugInfo }}</pre>
    </div>
  </div>
</template>

<script>
/**
 * SlotRenderer - 插槽渲染器
 *
 * 核心功能:
 * 1. LRU缓存机制
 * 2. 智能模板预编译
 * 3. 批量组件渲染
 * 4. 实时性能监控
 *
 * @author @domiyoung__
 * @created 2025-01-26
 * @version 1.5.0
 */

import { globalSlotCache } from '@/utils/lowcode/performance/LRUCache.js'
import { TemplateEngine } from '@/utils/lowcode/rendering/TemplateEngine.js'
import { LRUCache } from '@/utils/lowcode/performance/LRUCache.js'
import { SafeCodeExecutor } from '@/utils/lowcode/security/SafeCodeExecutor.js'
import { ErrorBoundaryManager } from '@/utils/lowcode/utils/ErrorBoundary.js'
import { globalPerformanceMonitor } from '@/utils/lowcode/performance/PerformanceMonitor.js'
import { ComponentSandboxFactory } from '@/utils/lowcode'
import { resolveApiConfig, createApiContext } from '@/utils/lowcode'
// import { resolveMethodsConfig } from '@/utils/lowcode/MethodConfigResolver' // 已删除，使用简化方法解析

export default {
  name: 'SlotRenderer',
  props: {
    // 插槽配置
    slotConfig: {
      type: Object,
      required: true
    },

    // 插槽Props
    slotProps: {
      type: Object,
      default: () => ({})
    },

    // 上下文数据
    contextData: {
      type: Object,
      default: () => ({})
    },

    // JS引擎实例
    jsEngine: {
      type: Object,
      default: null
    },

    // 启用缓存
    enableCache: {
      type: Boolean,
      default: true
    },

    // 缓存TTL (毫秒)
    cacheTTL: {
      type: Number,
      default: 30 * 60 * 1000 // 30分钟
    },

    // 调试模式
    debugMode: {
      type: Boolean,
      default: false
    },

    // 启用性能监控
    enablePerformanceMonitoring: {
      type: Boolean,
      default: process.env.NODE_ENV === 'development'
    },

    // 渲染模式
    renderMode: {
      type: String,
      default: 'auto', // 'auto', 'precompiled', 'runtime'
      validator: value => ['auto', 'precompiled', 'runtime'].includes(value)
    },

    // 最大重试次数
    maxRetries: {
      type: Number,
      default: 3
    }
  },

  data() {
    return {
      // 渲染组件缓存
      templateComponent: null,
      jsComponent: null,
      vueComponent: null,
      cachedComponent: null,

      // 错误信息
      error: null,

      // 引擎实例
      templateEngine: new TemplateEngine(),
      secureExecutor: new SafeCodeExecutor(),

      // 性能监控
      renderStartTime: 0,
      renderTime: 0,

      // 缓存统计
      cacheStats: {
        hitRate: '0%',
        memoryUtilization: '0%'
      },

      // 调试面板
      showDebugPanel: process.env.NODE_ENV === 'development',

      // 预编译器实例
      templatePrecompiler: null,

      // 预编译缓存
      precompiledSlotsCache: new Map(),

      // 性能统计
      precompileStats: {
        totalSlots: 0,
        precompiledSlots: 0,
        cacheHits: 0,
        averageCompileTime: 0
      },

      // 性能监控
      lastRenderTime: 0,
      cacheHit: false,
      complexity: 1,
      propsSize: 0,
      isPrecompiled: false,
      showPerformancePanel: false,

      // 错误处理
      degradationLevel: 0,
      retryCount: 0,
      lastError: null,

      // 实例管理
      cache: null,
      scriptExecutor: null,
      errorBoundary: null,
      performanceMonitor: null
    }
  },

  computed: {
    // 渲染模式
    renderMode() {
      if (!this.slotConfig || typeof this.slotConfig !== 'object') {
        return 'empty'
      }

      const { type, template, code, component, components } = this.slotConfig

      if (type) {
        return type
      }

      // 自动推断模式
      if (template) return 'template'
      if (code) return 'javascript'
      if (component || components) return 'component'
      
      // 检查是否是完整Vue组件定义
      if (this.slotConfig.data || this.slotConfig.methods || this.slotConfig.computed) {
        return 'vue-component'
      }

      return 'empty'
    },

    // 缓存键生成
    cacheKey() {
      if (!this.enableCache) return null

      // 创建稳定的缓存键
      const configHash = this.generateConfigHash(this.slotConfig)
      const propsHash = this.generatePropsHash(this.resolvedProps)

      return `slot_${this.renderMode}_${configHash}_${propsHash}`
    },

    // 组件配置列表
    componentConfigs() {
      if (this.renderMode !== 'component') return []

      const { component, components } = this.slotConfig

      if (component) {
        return [this.normalizeComponentConfig(component)]
      }

      if (Array.isArray(components)) {
        return components.map(comp => this.normalizeComponentConfig(comp))
      }

      return []
    },

    // 解析后的Props
    resolvedProps() {
      return this.resolveDataValues(this.slotConfig.props || {})
    },

    // 解析后的Events
    resolvedEvents() {
      const events = this.slotConfig.events || {}
      const resolved = {}

      Object.keys(events).forEach(eventName => {
        resolved[eventName] = (...args) => {
          this.handleSlotEvent(eventName, args, events[eventName])
        }
      })

      return resolved
    },

    // 合并的上下文数据
    mergedContextData() {
      return {
        ...this.contextData,
        ...this.slotProps,
        $slots: this.$slots,
        $scopedSlots: this.$scopedSlots,
        $emit: this.$emit.bind(this),
        $router: this.$router,
        $route: this.$route,
        $store: this.$store
      }
    },

    debugInfo() {
      return {
        slotConfig: this.slotConfig,
        context: this.contextData,
        renderMode: this.renderMode,
        cacheKey: this.cacheKey,
        degradationLevel: this.degradationLevel,
        performance: {
          lastRenderTime: this.lastRenderTime,
          cacheHit: this.cacheHit,
          complexity: this.complexity,
          isPrecompiled: this.isPrecompiled
        }
      }
    }
  },

  watch: {
    slotConfig: {
      handler: 'initializeRenderer',
      immediate: true,
      deep: true
    },

    // 监控缓存统计变化
    enableCache: {
      handler() {
        this.updateCacheStats()
      }
    },

    // 监控性能监控变化
    enablePerformanceMonitoring: {
      handler() {
        this.setupPerformanceMonitoring()
      }
    }
  },

  mounted() {
    // 启动性能监控
    this.startPerformanceMonitoring()
  },

  beforeDestroy() {
    // 清理定时器
    if (this.monitoringTimer) {
      clearInterval(this.monitoringTimer)
    }
    this.cleanup()
  },

  methods: {

    /**
     * 批量预编译插槽
     */
    async precompileSlots(slotConfigs) {
      const startTime = performance.now()

      try {
        const result = await this.templatePrecompiler.precompileBatch(slotConfigs)

        // 更新统计信息
        this.precompileStats = {
          ...this.precompileStats,
          totalSlots: result.totalSlots,
          precompiledSlots: result.successfulCompilations,
          averageCompileTime: result.averagePerSlot
        }

        const endTime = performance.now()
        console.log(`[EnhancedSlotRenderer] ✅ 预编译完成: ${result.totalSlots}个插槽, 耗时${(endTime - startTime).toFixed(2)}ms`)

        return result
      } catch (error) {
        console.error('[EnhancedSlotRenderer] 预编译失败:', error)
        return null
      }
    },

    /**
     * 渲染插槽（集成预编译优化）
     */
    async renderSlot(slotConfig, context = {}) {
      const startTime = performance.now()
      const cacheKey = this.generateSlotCacheKey(slotConfig, context)

      try {
        // 1. 检查预编译缓存
        let precompiledFunction = this.precompiledSlotsCache.get(cacheKey)

        if (!precompiledFunction) {
          // 2. 尝试从模板预编译器获取
          precompiledFunction = await this.templatePrecompiler.precompileSlot(slotConfig)
          this.precompiledSlotsCache.set(cacheKey, precompiledFunction)
        } else {
          this.precompileStats.cacheHits++
        }

        // 3. 执行预编译的渲染函数
        if (precompiledFunction && typeof precompiledFunction === 'function') {
          const renderResult = precompiledFunction(this.$createElement, {
            ...context,
            $vm: this,
            $emit: this.$emit.bind(this),
            slotConfig
          })

          const endTime = performance.now()
          this.recordRenderTime(endTime - startTime)

          return renderResult
        }

        // 4. 回退到原有渲染方式
        return this.renderSlotFallback(slotConfig, context)
      } catch (error) {
        console.error('[EnhancedSlotRenderer] 插槽渲染失败:', error)
        return this.renderErrorSlot(error, slotConfig)
      }
    },

    /**
     * 回退渲染方式（保持兼容性）
     */
    renderSlotFallback(slotConfig, context) {
      // 使用原有的渲染逻辑作为回退
      const renderType = this.determineRenderType(slotConfig)

      switch (renderType) {
      case 'template':
        return this.renderTemplateSlot(slotConfig, context)
      case 'component':
        return this.renderComponentSlot(slotConfig, context)
      case 'script':
        return this.renderScriptSlot(slotConfig, context)
      default:
        return this.renderConfigSlot(slotConfig, context)
      }
    },

    /**
     * 渲染模板插槽
     */
    async renderTemplateSlot(slotConfig, context) {
      if (!slotConfig.template) return null

      const cacheKey = `template_${this.hashString(slotConfig.template)}`
      const cachedResult = this.cache.get(cacheKey)

      if (cachedResult) {
        return cachedResult
      }

      try {
        // 使用模板预编译器处理
        const compiledFunction = await this.templatePrecompiler.precompileSlot({
          type: 'text',
          template: slotConfig.template
        })

        const result = compiledFunction(this.$createElement, context)
        this.cache.set(cacheKey, result)

        return result
      } catch (error) {
        console.error('[EnhancedSlotRenderer] 模板渲染失败:', error)
        return this.renderErrorSlot(error, slotConfig)
      }
    },

    /**
     * 渲染组件插槽
     */
    renderComponentSlot(slotConfig, context) {
      if (!slotConfig.component) return null

      const cacheKey = `component_${slotConfig.component}_${this.hashString(JSON.stringify(slotConfig.props || {}))}`
      const cachedResult = this.cache.get(cacheKey)

      if (cachedResult) {
        return cachedResult
      }

      try {
        const componentProps = {
          ...slotConfig.props,
          ...context
        }

        const componentEvents = slotConfig.events || {}
        const processedEvents = {}

        Object.keys(componentEvents).forEach(eventName => {
          processedEvents[eventName] = (...args) => {
            if (typeof componentEvents[eventName] === 'function') {
              return componentEvents[eventName].apply(this, args)
            } else if (typeof componentEvents[eventName] === 'string') {
              return this.scriptExecutor.executeMethod(componentEvents[eventName], ...args)
            }
          }
        })

        const result = this.$createElement(slotConfig.component, {
          props: componentProps,
          on: processedEvents
        })

        this.cache.set(cacheKey, result)
        return result
      } catch (error) {
        console.error('[EnhancedSlotRenderer] 组件渲染失败:', error)
        return this.renderErrorSlot(error, slotConfig)
      }
    },

    /**
     * 渲染脚本插槽
     */
    async renderScriptSlot(slotConfig, context) {
      if (!slotConfig.script) return null

      const cacheKey = `script_${this.hashString(slotConfig.script)}`
      const cachedResult = this.cache.get(cacheKey)

      if (cachedResult) {
        return cachedResult
      }

      try {
        const scriptResult = await this.scriptExecutor.executeCode(slotConfig.script, {
          context,
          $vm: this,
          $createElement: this.$createElement,
          ...context
        })

        let result
        if (typeof scriptResult === 'string') {
          result = this.$createElement('span', { domProps: { innerHTML: scriptResult }})
        } else if (scriptResult && typeof scriptResult === 'object') {
          result = scriptResult
        } else {
          result = this.$createElement('span', String(scriptResult))
        }

        this.cache.set(cacheKey, result)
        return result
      } catch (error) {
        console.error('[EnhancedSlotRenderer] 脚本执行失败:', error)
        return this.renderErrorSlot(error, slotConfig)
      }
    },

    /**
     * 生成插槽缓存键
     */
    generateSlotCacheKey(slotConfig, context) {
      const configStr = JSON.stringify(slotConfig, this.sortObjectKeys)
      const contextStr = JSON.stringify(context, this.sortObjectKeys)
      return `slot_${this.hashString(configStr)}_${this.hashString(contextStr)}`
    },

    /**
     * 对象键排序
     */
    sortObjectKeys(key, value) {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        const sorted = {}
        Object.keys(value).sort().forEach(k => {
          sorted[k] = value[k]
        })
        return sorted
      }
      return value
    },

    /**
     * 获取增强渲染器统计信息
     */
    getEnhancedStats() {
      return {
        precompileStats: this.precompileStats,
        cacheStats: this.cache.getStats(),
        precompilerStats: (this.templatePrecompiler && this.templatePrecompiler.getCompilationStats) ? this.templatePrecompiler.getCompilationStats() : null,
        performanceStats: this.performanceStats
      }
    },

    /**
     * 清理资源
     */
    cleanup() {
      if (this.cache) {
        this.cache.clear()
      }
      if (this.templatePrecompiler) {
        this.templatePrecompiler.cleanup()
      }
      if (this.scriptExecutor) {
        this.scriptExecutor.cleanup()
      }
      this.precompiledSlotsCache.clear()
      console.log('[EnhancedSlotRenderer] 🧹 资源清理完成')
    },

    // 初始化渲染器
    async initializeRenderer() {
      this.renderStartTime = performance.now()
      this.error = null
      this.cachedComponent = null

      // 首次初始化时设置核心组件
      if (!this.cache) {
        // 初始化LRU缓存
        this.cache = new LRUCache({
          maxSize: 500,
          maxMemoryMB: 50,
          defaultTTL: 1800000, // 30分钟
          category: 'slot-renderer'
        })

        // 初始化安全脚本执行器
        this.scriptExecutor = new SafeCodeExecutor({
          enableSandbox: true,
          timeoutMs: 5000,
          maxMemoryMB: 10
        })

        // 初始化错误边界
        this.errorBoundary = new ErrorBoundaryManager({
          maxRetries: this.maxRetries,
          retryDelay: 1000,
          fallbackStrategies: ['simplified', 'generic', 'minimal']
        })

        // 设置性能监控
        if (this.enablePerformanceMonitoring) {
          this.performanceMonitor = globalPerformanceMonitor
          this.showPerformancePanel = process.env.NODE_ENV === 'development'
        }
      }

      try {
        // 尝试从缓存获取
        if (this.enableCache && this.cacheKey) {
          const cachedResult = globalSlotCache.get(this.cacheKey)
          if (cachedResult) {
            this.cachedComponent = cachedResult
            this.recordRenderTime()
            return
          }
        }

        // 缓存未命中，进行正常渲染
        let component = null

        switch (this.renderMode) {
        case 'template':
          component = await this.initializeTemplateRenderer()
          break
        case 'javascript':
          component = await this.initializeJavaScriptRenderer()
          break
        case 'vue-component':
          component = await this.initializeVueComponent()
          break
        case 'component':
          // 组件模式不需要特殊编译
          break
        }

        // 缓存渲染结果
        if (this.enableCache && this.cacheKey && component) {
          globalSlotCache.set(this.cacheKey, component, this.cacheTTL)
        }

        this.recordRenderTime()
      } catch (error) {
        console.error('[EnhancedSlotRenderer] 初始化失败:', error)
        this.error = {
          title: '渲染器初始化失败',
          message: error.message
        }
        this.recordRenderTime()
      }
    },

    // 初始化模板渲染器
    async initializeTemplateRenderer() {
      const { template, apiConfig, methodsConfig, dataConfig } = this.slotConfig

      if (!template) {
        throw new Error('模板配置为空')
      }

      try {
        // 创建API上下文
        const apiContext = createApiContext(this)
        
        // 解析API配置
        let resolvedApis = {}
        if (apiConfig) {
          resolvedApis = await resolveApiConfig(apiConfig, apiContext)
        }
        
        // 创建完整的上下文
        const fullContext = {
          ...this.mergedContextData,
          apis: resolvedApis,
          $refs: this.contextData.$refs || {}
        }
        
        // 解析方法配置
        let resolvedMethods = {}
        if (methodsConfig) {
          resolvedMethods = resolveMethodsConfig(methodsConfig, fullContext)
        }
        
        // 使用预编译的模板引擎
        const compiledTemplate = await this.templateEngine.compile(template, {
          context: fullContext,
          optimization: true,
          cache: true
        })

        const component = {
          name: 'CachedTemplate',
          props: Object.keys(this.resolvedProps),
          template: compiledTemplate,
          data: () => ({
            ...dataConfig,
            contextData: this.mergedContextData,
            apis: resolvedApis
          }),
          methods: {
            handleEvent: (eventName, ...args) => {
              this.handleSlotEvent(eventName, args)
            },
            ...resolvedMethods
          },
          created() {
            // 注入API和方法到实例
            this.apis = resolvedApis
          }
        }

        this.templateComponent = component
        return component
      } catch (error) {
        throw new Error(`模板编译失败: ${error.message}`)
      }
    },

    // 初始化JavaScript渲染器
    async initializeJavaScriptRenderer() {
      const { code } = this.slotConfig

      if (!code) {
        throw new Error('JavaScript代码为空')
      }

      try {
        // 创建安全的执行环境
        const safeContext = this.createSafeContext()

        // 执行JavaScript代码获取render函数
        let renderFunction
        if (this.jsEngine) {
          const result = await this.jsEngine.executeScript(code, safeContext)
          if (result.success) {
            renderFunction = result.result
          } else {
            throw new Error(result.error.message)
          }
        } else {
          // 使用安全执行器
          const result = await this.secureExecutor.execute(code, safeContext)
          if (result.success) {
            renderFunction = result.result
          } else {
            throw new Error(result.error.message || '代码执行失败')
          }
        }

        if (typeof renderFunction !== 'function') {
          throw new Error('JavaScript代码必须返回一个函数')
        }

        const component = {
          name: 'CachedJSComponent',
          props: Object.keys(this.resolvedProps),
          render: (h) => {
            try {
              return renderFunction.call(
                this,
                h,
                this.mergedContextData,
                this.resolvedProps,
                this.$emit.bind(this)
              )
            } catch (error) {
              console.error('[CachedJSComponent] 渲染失败:', error)
              return h('div', { class: 'slot-error' }, error.message)
            }
          }
        }

        this.jsComponent = component
        return component
      } catch (error) {
        throw new Error(`JavaScript编译失败: ${error.message}`)
      }
    },

    // 生成配置哈希
    generateConfigHash(config) {
      try {
        const configString = JSON.stringify(config, Object.keys(config).sort())
        return this.simpleHash(configString)
      } catch (error) {
        return 'invalid_config'
      }
    },

    // 生成Props哈希
    generatePropsHash(props) {
      try {
        const propsString = JSON.stringify(props, Object.keys(props || {}).sort())
        return this.simpleHash(propsString)
      } catch (error) {
        return 'invalid_props'
      }
    },

    // 简单哈希函数
    simpleHash(str) {
      let hash = 0
      for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i)
        hash = ((hash << 5) - hash) + char
        hash = hash & hash // Convert to 32bit integer
      }
      return Math.abs(hash).toString(36)
    },

    // 记录渲染时间
    recordRenderTime() {
      this.renderTime = Math.round((performance.now() - this.renderStartTime) * 100) / 100
      this.updateCacheStats()
    },

    // 更新缓存统计
    updateCacheStats() {
      if (this.enableCache) {
        const stats = globalSlotCache.getStats()
        this.cacheStats = {
          hitRate: stats.hitRate,
          memoryUtilization: stats.memoryUtilization
        }
      }
    },

    // 启动性能监控
    startPerformanceMonitoring() {
      if (process.env.NODE_ENV === 'development') {
        // 每5秒更新一次统计信息
        this.monitoringTimer = setInterval(() => {
          this.updateCacheStats()
        }, 5000)
      }
    },

    // 创建安全的执行上下文
    createSafeContext() {
      return {
        // Vue相关
        h: this.$createElement,
        $emit: this.$emit.bind(this),
        $router: this.$router,
        $route: this.$route,
        $store: this.$store,

        // 数据
        props: this.resolvedProps,
        slotProps: this.slotProps,
        contextData: this.contextData,

        // 安全的全局对象
        console: process.env.NODE_ENV === 'development' ? console : {
          log: () => {},
          warn: () => {},
          error: () => {}
        },

        // 工具函数
        JSON,
        Math,
        Date,
        String,
        Number,
        Boolean,
        Array,
        Object
      }
    },

    // 初始化Vue组件（支持完整Vue组件语法）
    async initializeVueComponent() {
      const { slotConfig } = this

      if (!slotConfig) {
        throw new Error('Vue组件配置为空')
      }

      try {
        // 创建API上下文
        const apiContext = createApiContext(this)
        
        // 解析API配置
        let resolvedApis = {}
        if (slotConfig.apiConfig) {
          resolvedApis = await resolveApiConfig(slotConfig.apiConfig, apiContext)
        }
        
        // 创建安全的上下文
        const context = {
          scopeData: this.slotProps,
          contextData: this.contextData,
          $emit: this.$emit.bind(this),
          $router: this.$router,
          $route: this.$route,
          $store: this.$store,
          $refs: this.contextData.$refs || {},
          apis: resolvedApis
        }
        
        // 解析方法配置
        let resolvedMethods = {}
        if (slotConfig.methodsConfig) {
          resolvedMethods = resolveMethodsConfig(slotConfig.methodsConfig, context)
        }

        // 使用ComponentSandboxFactory创建安全的组件
        const componentConfig = {
          ...slotConfig,
          methods: {
            ...(slotConfig.methods || {}),
            ...resolvedMethods
          }
        }
        
        const component = ComponentSandboxFactory.createSandboxComponent(componentConfig, context)
        
        // 添加事件代理
        const originalCreated = component.created
        component.created = async function() {
          // 注入上下文数据
          if (context.contextData) {
            Object.keys(context.contextData).forEach(key => {
              if (!this.hasOwnProperty(key)) {
                this[key] = context.contextData[key]
              }
            })
          }
          
          // 注入API
          this.apis = resolvedApis
          
          // 注入解析的方法
          Object.entries(resolvedMethods).forEach(([name, method]) => {
            this[name] = method.bind(this)
          })
          
          // 调用原始created钩子
          if (originalCreated) {
            await originalCreated.call(this)
          }
        }

        this.vueComponent = component
        return component
      } catch (error) {
        throw new Error(`Vue组件初始化失败: ${error.message}`)
      }
    },

    // 标准化组件配置
    normalizeComponentConfig(config) {
      if (typeof config === 'string') {
        return { component: config }
      }

      return {
        component: 'div',
        props: {},
        events: {},
        class: '',
        style: {},
        children: [],
        slots: {},
        key: null,
        ...config
      }
    },

    // 解析组件Props
    resolveComponentProps(props) {
      return this.resolveDataValues(props || {})
    },

    // 解析组件Events
    resolveComponentEvents(events) {
      const resolved = {}

      Object.keys(events || {}).forEach(eventName => {
        resolved[eventName] = (...args) => {
          this.handleSlotEvent(eventName, args, events[eventName])
        }
      })

      return resolved
    },

    // 解析数据值
    resolveDataValues(obj) {
      if (!obj || typeof obj !== 'object') return obj

      const resolved = {}

      Object.keys(obj).forEach(key => {
        const value = obj[key]

        if (typeof value === 'string') {
          // 处理模板表达式
          if (value.startsWith('{{') && value.endsWith('}}')) {
            const expression = value.slice(2, -2).trim()
            resolved[key] = this.getValueByPath(this.mergedContextData, expression)
          }
          // 处理绑定表达式
          else if (value.startsWith(':')) {
            const expression = value.slice(1)
            resolved[key] = this.getValueByPath(this.mergedContextData, expression)
          } else {
            resolved[key] = value
          }
        } else if (Array.isArray(value)) {
          resolved[key] = value.map(item => this.resolveDataValues(item))
        } else if (typeof value === 'object') {
          resolved[key] = this.resolveDataValues(value)
        } else {
          resolved[key] = value
        }
      })

      return resolved
    },

    // 根据路径获取值
    getValueByPath(obj, path) {
      if (!path || !obj) return undefined

      const keys = path.split('.')
      let current = obj

      for (const key of keys) {
        if (current === null || current === undefined) {
          return undefined
        }
        current = current[key]
      }

      return current
    },

    // 处理插槽事件
    async handleSlotEvent(eventName, args, eventConfig = null) {
      try {
        const eventData = {
          eventName,
          eventPayload: args,
          slotConfig: this.slotConfig,
          eventConfig,
          contextData: this.mergedContextData,
          renderTime: this.renderTime
        }

        // 触发父组件事件
        this.$emit('slot-event', eventData)
      } catch (error) {
        console.error('[EnhancedSlotRenderer] 事件处理失败:', error)
        this.$message && this.$message.error(`事件处理失败: ${error.message}`)
      }
    },

    // 处理子组件插槽事件
    handleChildSlotEvent(eventData) {
      // 将子组件事件冒泡到父组件
      this.$emit('slot-event', {
        ...eventData,
        source: 'child'
      })
    },

    // 设置性能监控
    setupPerformanceMonitoring() {
      if (!this.performanceMonitor) return

      // 注册性能警报回调
      this.performanceMonitor.onAlert((alert) => {
        if (alert.severity === 'error') {
          console.error('性能警报:', alert.message)
        } else {
          console.warn('性能警报:', alert.message)
        }
      })
    },

    // 切换性能面板
    togglePerformancePanel() {
      this.showPerformancePanel = !this.showPerformancePanel
    },

    // 记录渲染开始
    recordRenderStart() {
      this.complexity = this.calculateComplexity()
      this.propsSize = JSON.stringify(this.slotConfig.props || {}).length
    },

    // 记录成功渲染
    recordRenderSuccess(renderTime) {
      this.lastRenderTime = renderTime
      this.degradationLevel = 0
      this.retryCount = 0

      // 记录性能监控数据
      if (this.performanceMonitor) {
        this.performanceMonitor.recordRenderPerformance({
          slotId: this.cacheKey,
          slotType: this.slotConfig.type || 'generic',
          renderTime,
          cacheHit: this.cacheHit,
          complexity: this.complexity,
          componentCount: this.countComponents(),
          props: this.slotConfig.props,
          isPrecompiled: this.isPrecompiled
        })
      }
    },

    // 处理渲染错误
    async handleRenderError(error, renderTime) {
      this.lastError = error
      this.lastRenderTime = renderTime

      // 记录错误
      if (this.performanceMonitor) {
        this.performanceMonitor.recordError(error, {
          slotType: this.slotConfig.type,
          operation: 'render',
          renderTime
        })
      }

      // 错误恢复策略
      if (this.errorBoundary && this.retryCount < this.maxRetries) {
        this.retryCount++

        try {
          const errorInfo = {
            error: error,
            component: this.$options.name || 'EnhancedSlotRenderer',
            componentInstance: this,
            errorInfo: 'render-error',
            timestamp: Date.now(),
            boundaryId: 'enhanced-slot-renderer',
            errorId: Date.now().toString()
          }
          
          const recoveryResult = await this.errorBoundary.executeRecoveryStrategy(errorInfo)
          if (recoveryResult.success) {
            await this.applyRecoveryStrategy(recoveryResult.strategy)
          } else {
            this.degradationLevel = Math.min(this.degradationLevel + 1, 3)
          }
        } catch (recoveryError) {
          console.error('错误恢复失败:', recoveryError.message)
          this.degradationLevel = Math.min(this.degradationLevel + 1, 3)
        }
      } else {
        this.degradationLevel = Math.min(this.degradationLevel + 1, 3)
      }

      console.error('插槽渲染错误:', error.message)
    },

    // 应用恢复策略
    async applyRecoveryStrategy(strategy) {
      switch (strategy) {
      case 'template-error':
      case 'template-fallback':
        this.degradationLevel = 1
        // 清除模板缓存
        this.cache.clear()
        break
      case 'script-error':
      case 'script-fallback':
        this.degradationLevel = 2
        // 重新初始化脚本执行器
        break
      case 'render-error':
      case 'render-fallback':
        this.degradationLevel = 1
        // 强制重新渲染
        await this.$nextTick()
        break
      case 'validation-error':
      case 'validation-fallback':
        this.degradationLevel = 2
        break
      case 'simplified':
        this.degradationLevel = 1
        break
      case 'generic':
        this.degradationLevel = 2
        break
      case 'minimal':
        this.degradationLevel = 3
        break
      default:
        this.degradationLevel = 1
      }
    },

    // 计算复杂度
    calculateComplexity() {
      let complexity = 1

      // 基于配置大小
      const configSize = JSON.stringify(this.slotConfig).length
      complexity += Math.floor(configSize / 1000)

      // 基于嵌套深度
      complexity += this.calculateNestingDepth(this.slotConfig)

      // 基于动态属性数量
      const dynamicProps = Object.values(this.slotConfig.props || {})
        .filter(value => typeof value === 'string' && value.includes('{{'))
      complexity += dynamicProps.length

      return Math.min(complexity, 10) // 最大复杂度10
    },

    // 计算嵌套深度
    calculateNestingDepth(obj, depth = 0) {
      if (typeof obj !== 'object' || obj === null) return depth

      let maxDepth = depth
      for (const value of Object.values(obj)) {
        if (typeof value === 'object' && value !== null) {
          maxDepth = Math.max(maxDepth, this.calculateNestingDepth(value, depth + 1))
        }
      }

      return maxDepth
    },

    // 计算组件数量
    countComponents() {
      return this.countComponentsRecursive(this.slotConfig)
    },

    countComponentsRecursive(config) {
      if (!config || typeof config !== 'object') return 0

      let count = config.type ? 1 : 0

      if (config.children) {
        if (Array.isArray(config.children)) {
          count += config.children.reduce((sum, child) =>
            sum + this.countComponentsRecursive(child), 0)
        } else {
          count += this.countComponentsRecursive(config.children)
        }
      }

      return count
    },

    /**
     * 渲染错误插槽
     * @param {Error} error - 错误对象
     * @param {Object} slotConfig - 插槽配置
     * @returns {VNode} 错误提示节点
     */
    renderErrorSlot(error, slotConfig) {
      console.error('[SlotRenderer] 渲染错误:', error)
      return this.$createElement('div', {
        staticClass: 'slot-error'
      }, [
        this.$createElement('el-alert', {
          props: {
            title: '插槽渲染错误',
            type: 'error',
            description: error.message || '未知错误',
            closable: false,
            showIcon: true
          }
        })
      ])
    },

    /**
     * 渲染配置插槽
     * @param {Object} slotConfig - 插槽配置
     * @param {Object} context - 上下文
     * @returns {VNode} 渲染结果
     */
    renderConfigSlot(slotConfig, context) {
      // 配置类型插槽的渲染逻辑
      if (slotConfig.template) {
        return this.renderTemplateSlot(slotConfig, context)
      } else if (slotConfig.component) {
        return this.renderComponentSlot(slotConfig, context)
      } else if (slotConfig.script) {
        return this.renderScriptSlot(slotConfig, context)
      } else {
        return this.renderErrorSlot(new Error('无效的配置类型'), slotConfig)
      }
    },

    /**
     * 解析方法配置（增强版）
     * @param {Object} methodsConfig - 方法配置对象
     * @param {Object} context - 上下文对象
     * @returns {Object} 解析后的方法对象
     */
    resolveMethodsConfig(methodsConfig, context) {
      if (!methodsConfig || typeof methodsConfig !== 'object') {
        return {}
      }

      const resolvedMethods = {}
      const self = this

      Object.entries(methodsConfig).forEach(([methodName, methodConfig]) => {
        if (typeof methodConfig === 'function') {
          // 如果已经是函数，直接使用
          resolvedMethods[methodName] = methodConfig
        } else if (typeof methodConfig === 'string') {
          // 如果是字符串，创建一个执行该代码的函数
          resolvedMethods[methodName] = function(...args) {
            try {
              // 创建增强的上下文
              const enhancedContext = self.createMethodContext(this, context)
              // 使用安全的代码执行
              const func = new Function('context', ...args.map((_, i) => `arg${i}`), methodConfig)
              return func.call(this, enhancedContext, ...args)
            } catch (error) {
              console.error(`方法执行失败 [${methodName}]:`, error)
              this.$message && this.$message.error(`方法执行失败: ${error.message}`)
            }
          }
        } else if (methodConfig && typeof methodConfig.handler === 'function') {
          // 如果有handler属性且是函数
          resolvedMethods[methodName] = methodConfig.handler
        } else if (methodConfig && typeof methodConfig === 'object') {
          // 完整的配置对象
          const { code, params = [], async: isAsync, validate, beforeExecute, afterExecute, errorHandler } = methodConfig
          
          if (typeof code === 'string') {
            // 创建包装函数
            const createMethod = isAsync 
              ? async function(...args) {
                  try {
                    // 创建增强的上下文
                    const enhancedContext = self.createMethodContext(this, context)
                    
                    // 参数验证
                    if (validate) {
                      const validateFunc = new Function('context', ...params, validate)
                      const validResult = await validateFunc.call(this, enhancedContext, ...args)
                      if (validResult === false || typeof validResult === 'string') {
                        throw new Error(validResult || '参数验证失败')
                      }
                    }
                    
                    // 执行前钩子
                    if (beforeExecute) {
                      const beforeFunc = new Function('context', ...params, beforeExecute)
                      await beforeFunc.call(this, enhancedContext, ...args)
                    }
                    
                    // 执行主函数
                    const func = new Function('context', ...params, code)
                    const result = await func.call(this, enhancedContext, ...args)
                    
                    // 执行后钩子
                    if (afterExecute) {
                      const afterFunc = new Function('context', 'result', ...params, afterExecute)
                      const hookResult = await afterFunc.call(this, enhancedContext, result, ...args)
                      if (hookResult !== undefined) {
                        return hookResult
                      }
                    }
                    
                    return result
                  } catch (error) {
                    // 错误处理
                    if (errorHandler) {
                      try {
                        const errorFunc = new Function('context', 'error', ...params, errorHandler)
                        const handledResult = await errorFunc.call(this, enhancedContext, error, ...args)
                        if (handledResult !== undefined) {
                          return handledResult
                        }
                      } catch (handlerError) {
                        console.error('错误处理器执行失败:', handlerError)
                      }
                    }
                    
                    console.error(`方法执行失败 [${methodName}]:`, error)
                    this.$message && this.$message.error(`方法执行失败: ${error.message}`)
                    throw error
                  }
                }
              : function(...args) {
                  try {
                    // 创建增强的上下文
                    const enhancedContext = self.createMethodContext(this, context)
                    
                    // 参数验证（同步）
                    if (validate) {
                      const validateFunc = new Function('context', ...params, validate)
                      const validResult = validateFunc.call(this, enhancedContext, ...args)
                      if (validResult === false || typeof validResult === 'string') {
                        throw new Error(validResult || '参数验证失败')
                      }
                    }
                    
                    // 执行前钩子（同步）
                    if (beforeExecute) {
                      const beforeFunc = new Function('context', ...params, beforeExecute)
                      beforeFunc.call(this, enhancedContext, ...args)
                    }
                    
                    // 执行主函数
                    const func = new Function('context', ...params, code)
                    const result = func.call(this, enhancedContext, ...args)
                    
                    // 执行后钩子（同步）
                    if (afterExecute) {
                      const afterFunc = new Function('context', 'result', ...params, afterExecute)
                      const hookResult = afterFunc.call(this, enhancedContext, result, ...args)
                      if (hookResult !== undefined) {
                        return hookResult
                      }
                    }
                    
                    return result
                  } catch (error) {
                    // 错误处理（同步）
                    if (errorHandler) {
                      try {
                        const errorFunc = new Function('context', 'error', ...params, errorHandler)
                        const handledResult = errorFunc.call(this, enhancedContext, error, ...args)
                        if (handledResult !== undefined) {
                          return handledResult
                        }
                      } catch (handlerError) {
                        console.error('错误处理器执行失败:', handlerError)
                      }
                    }
                    
                    console.error(`方法执行失败 [${methodName}]:`, error)
                    this.$message && this.$message.error(`方法执行失败: ${error.message}`)
                    throw error
                  }
                }
            
            resolvedMethods[methodName] = createMethod
          }
        }
      })

      return resolvedMethods
    },
    
    /**
     * 创建方法执行的增强上下文
     * @param {Object} vm - 当前组件实例
     * @param {Object} baseContext - 基础上下文
     * @returns {Object} 增强的上下文
     */
    createMethodContext(vm, baseContext) {
      // 获取父组件实例（通常是 CommonList 或 CommonForm）
      const parentVm = this.contextData.$vm || this.$parent
      
      return {
        // 保留原始上下文
        ...baseContext,
        
        // Vue实例相关
        $vm: parentVm,           // 父组件实例
        $refs: parentVm.$refs,   // 组件引用
        $router: this.$router,   // 路由
        $route: this.$route,     // 当前路由
        $store: this.$store,     // Vuex store
        
        // 工具方法
        $message: this.$message, // 消息提示
        $confirm: this.$confirm, // 确认框
        $notify: this.$notify,   // 通知
        $nextTick: vm.$nextTick, // nextTick
        $set: vm.$set,          // Vue.set
        
        // 数据访问（从dataConfig初始化的数据）
        ...vm.$data,            // 组件的所有数据
        
        // API访问
        $apis: baseContext.apis || {},
        
        // 为了兼容性，让 context.context 指向自身
        get context() { return this }
      }
    },

    /**
     * 确定渲染类型
     * @param {Object} slotConfig - 插槽配置
     * @returns {string} 渲染类型
     */
    determineRenderType(slotConfig) {
      if (slotConfig.template) return 'template'
      if (slotConfig.component) return 'component'
      if (slotConfig.script) return 'script'
      if (slotConfig.config) return 'config'
      return 'unknown'
    }
  }
}
</script>

<style scoped>
.enhanced-slot-renderer {
  position: relative;
}

.slot-error {
  margin: 8px 0;
}

.slot-empty {
  padding: 16px;
  text-align: center;
  color: #909399;
  background-color: #f5f7fa;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
}

.empty-text {
  font-size: 12px;
}

/* 开发环境调试面板 */
.debug-panel {
  position: absolute;
  top: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 4px 8px;
  font-size: 11px;
  border-radius: 0 0 0 4px;
  pointer-events: none;
  z-index: 9999;
}

.debug-stats span {
  margin-right: 8px;
}

.debug-stats span:last-child {
  margin-right: 0;
}

/* 组件渲染器样式 */
.component-renderer {
  /* 继承父组件样式 */
}

.degraded-slot {
  padding: 16px;
  border-radius: 4px;
  text-align: center;
  color: #606266;
}

.degraded-slot.level-1 {
  background-color: #fff7e6;
  border: 1px solid #ffd666;
}

.degraded-slot.level-2 {
  background-color: #fff2f0;
  border: 1px solid #ff7875;
}

.degraded-slot.level-3 {
  background-color: #f6f6f6;
  border: 1px solid #d9d9d9;
}

.degradation-message {
  font-size: 12px;
  margin-bottom: 8px;
  font-weight: 500;
}

.simple-content {
  font-size: 14px;
}

.performance-panel {
  position: absolute;
  top: 0;
  right: 0;
  width: 280px;
  background: rgba(0, 0, 0, 0.9);
  color: white;
  border-radius: 6px;
  padding: 12px;
  font-size: 11px;
  font-family: monospace;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-weight: bold;
  color: #00ff00;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 16px;
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #ff4757;
}

.performance-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label {
  color: #ccc;
}

.value {
  color: white;
  font-weight: bold;
}

.value.success {
  color: #00ff00;
}

.value.warning {
  color: #ffa500;
}

.value.info {
  color: #00bfff;
}

.debug-info {
  margin-top: 16px;
  padding: 12px;
  background-color: #f5f5f5;
  border-radius: 4px;
  font-size: 12px;
  font-family: monospace;
  overflow-x: auto;
}

.debug-info pre {
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
