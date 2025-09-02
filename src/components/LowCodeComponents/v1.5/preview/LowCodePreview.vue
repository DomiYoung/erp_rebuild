<!--
 * @Author: DevCraft AI v4.1
 * @Date: 2025-06-24
 * @Description: 低代码智能预览组件 - Task 5.6增强版本(集成优化插槽渲染系统)
 * @Version: 1.5.0
 * @Compliance: Oak项目标准 + Google Engineering + Apple UX
-->
<template>
  <!-- 错误边界包装器 -->

    <div class="lowcode-preview" data-component="LowCodePreview">
      <!-- 降级模式通知 -->
      <el-alert
        v-if="degradationState.level > 0"
        :type="degradationState.level >= 2 ? 'warning' : 'info'"
        :title="getDegradationMessage()"
        :closable="false"
        show-icon
        class="degradation-alert"
      />

      <!-- 预览工具栏 -->
      <div class="preview-toolbar">
        <div class="toolbar-left">
          <el-button-group>
            <el-button
              :type="previewDevice === 'desktop' ? 'primary' : 'default'"
              icon="el-icon-monitor"
              size="mini"
              :disabled="degradationState.level >= 3"
              @click="changeDevice('desktop')"
            >
              桌面端
            </el-button>
            <el-button
              :type="previewDevice === 'tablet' ? 'primary' : 'default'"
              icon="el-icon-mobile"
              size="mini"
              :disabled="degradationState.level >= 3"
              @click="changeDevice('tablet')"
            >
              平板端
            </el-button>
            <el-button
              :type="previewDevice === 'mobile' ? 'primary' : 'default'"
              icon="el-icon-mobile-phone"
              size="mini"
              :disabled="degradationState.level >= 3"
              @click="changeDevice('mobile')"
            >
              手机端
            </el-button>
          </el-button-group>
        </div>

        <div class="toolbar-center">
          <span class="preview-title">{{ getPreviewTitle() }}</span>
          <span v-if="syncStatus !== 'idle'" class="sync-indicator" :class="syncStatus">
            <i :class="getSyncIcon()"></i>
            {{ getSyncText() }}
          </span>
          <!-- 新增插槽性能指标显示 -->
          <span v-if="slotMetrics.totalSlots > 0" class="slot-metrics-indicator">
            <i class="el-icon-data-line"></i>
            插槽: {{ slotMetrics.totalSlots }} |
            缓存: {{ (slotMetrics.cacheHitRate * 100).toFixed(1) }}% |
            渲染: {{ slotMetrics.avgRenderTime.toFixed(1) }}ms
          </span>
        </div>

        <div class="toolbar-right">
          <el-button
            icon="el-icon-refresh"
            size="mini"
            :loading="isRefreshing"
            :disabled="degradationState.level >= 3"
            @click="refreshPreview"
          >
            刷新
          </el-button>
          <el-button
            v-if="isDevelopment && !isFeatureDisabled('performance-monitoring')"
            :type="showPerformance ? 'primary' : 'default'"
            icon="el-icon-data-line"
            size="mini"
            @click="showPerformance = !showPerformance"
          >
            性能
          </el-button>
          <!-- 新增插槽调试按钮 -->
          <el-button
            v-if="isDevelopment"
            :type="showSlotDebug ? 'primary' : 'default'"
            icon="el-icon-s-grid"
            size="mini"
            @click="showSlotDebug = !showSlotDebug"
          >
            插槽
          </el-button>
          <el-button
            icon="el-icon-full-screen"
            size="mini"
            :disabled="degradationState.level >= 2"
            @click="toggleFullscreen"
          >
            {{ isFullscreen ? '退出全屏' : '全屏' }}
          </el-button>
        </div>
      </div>

      <!-- 预览容器 -->
      <div
        ref="previewContainer"
        class="preview-container"
        :class="[
          `preview-device-${previewDevice}`,
          {
            'fullscreen': isFullscreen,
            'loading': isLoading,
            'simplified': isSimplifiedMode,
            'degraded': degradationState.level > 0
          }
        ]"
      >
        <!-- 加载状态 -->
        <div v-if="isLoading" class="preview-loading" v-loading="isLoading" element-loading-text="正在解析配置..." element-loading-spinner="el-icon-loading" element-loading-background="rgba(255, 255, 255, 0.8)">
        </div>

        <!-- 预览内容 -->
        <div v-else class="preview-content">
          <!-- 表单预览 -->
            <CommonForm
              v-if="(configType === 'form' || configType === 'oak-detail') && validatedConfig.commonModelData.DocModel"
              :key="`form-${refreshKey}`"
              :model-code="validatedConfig.commonModelData.modelCode"
              :doc-model-prop="validatedConfig.commonModelData.DocModel"
              :module-prop="validatedConfig.commonModelData.moduleName"
              :router-url="validatedConfig.routeData.routerUrl"
              :slots-form-data="validatedConfig.formData || {}"
              :config="validatedConfig.config || {}"
              :is-preview-mode="true"
              :preview-data="validatedConfig"
              class="preview-form"
              @handleInitCb="handleFormInit"
              @getDocumentPageListData="handleFormDataUpdate"
            />

          <!-- 列表预览 -->
            <CommonList
              v-else-if="(configType === 'list' || configType === 'oak-list') && validatedConfig.commonModelData.DocModel"
              :key="`list-${refreshKey}`"
              :model-code="validatedConfig.commonModelData.modelCode"
              :doc-model-prop="validatedConfig.commonModelData.DocModel"
              :module-prop="validatedConfig.commonModelData.module"
              :router-url="validatedConfig.routerUrl"
              :tabs-query="validatedConfig.tabsQuery || {}"
              :search-config="validatedConfig.commonSearchData || {}"
              :original-search-config="validatedConfig.commonSearchData || {}"
              :original-field-conf="validatedConfig.commonModelData && validatedConfig.commonModelData.commonFieldList || []"
              :table-config="validatedConfig.config && validatedConfig.config.tableConfig || {}"
              :api-config="validatedConfig.config && validatedConfig.config.apiConfig || {}"
              :initial-query="validatedConfig.tabsQuery || {}"
              :is-preview-mode="true"
              :preview-data="validatedConfig"
              class="preview-list"
              @getDocumentPageListData="handleListDataUpdate"
            />

            <!-- 多Tab列表预览 -->
            <CommonMultiTab
              v-else-if="configType === 'multi-tab' || configType === 'multi-tab-list'"
              :key="`multi-tab-${refreshKey}`"
              :config="validatedConfig.config"
              :is-preview-mode="true"
              :preview-data="validatedConfig"
              class="preview-multi-tab"
              @tab-change="handleTabChange"
              @data-change="handleTabDataChange"
            />

          <!-- 新增: 插槽渲染预览 -->
          <error-boundary
            v-else-if="configType === 'slot' && validatedConfig.slotConfig"
            boundary-id="slot-preview"
            :auto-recover="true"
            :max-retries="2"
            @error="(error) => handleComponentError('slot', error)"
          >
            <enhanced-slot-renderer
              :key="`slot-${refreshKey}`"
              :slot-config="validatedConfig.slotConfig"
              :context="slotContext"
              :debug-mode="showSlotDebug"
              :enable-performance-monitoring="true"
              :render-mode="slotRenderMode"
              :max-retries="3"
              class="preview-slot"
              @performance-update="handleSlotPerformanceUpdate"
              @error="handleSlotError"
            />
          </error-boundary>

          <!-- 新增: 多插槽组合预览 -->
          <error-boundary
            v-else-if="configType === 'multi-slot' && validatedConfig.slotConfigs"
            boundary-id="multi-slot-preview"
            :auto-recover="true"
            :max-retries="2"
            @error="(error) => handleComponentError('multi-slot', error)"
          >
            <div class="multi-slot-container">
              <enhanced-slot-renderer
                v-for="(slotConfig, index) in validatedConfig.slotConfigs"
                :key="`slot-${index}-${refreshKey}`"
                :slot-config="slotConfig"
                :context="getSlotContext(slotConfig, index)"
                :debug-mode="showSlotDebug"
                :enable-performance-monitoring="true"
                :render-mode="slotRenderMode"
                :max-retries="2"
                class="preview-slot-item"
                @performance-update="(data) => handleSlotPerformanceUpdate(data, index)"
                @error="(error) => handleSlotError(error, index)"
              />
            </div>
          </error-boundary>

          <!-- v1.5新增: 动态页面渲染预览 - 已删除，使用现有三种解析机制 -->
          <!-- 
          <error-boundary
            v-else-if="isV15ConfigType && validatedConfig"
            boundary-id="dynamic-page-preview"
            :auto-recover="true"
            :max-retries="2"
            @error="(error) => handleComponentError('dynamic-page', error)"
          >
            <DynamicPageRenderer ... />
          </error-boundary>
          -->

          <!-- 配置错误提示 -->
          <div v-else class="preview-error">
            <el-empty
              :image-size="120"
              description="配置信息不完整或格式错误"
            >
              <template slot="description">
                <p>{{ configValidationError }}</p>
              </template>
              <el-button type="primary" @click="$emit('fix-config')">
                修复配置
              </el-button>
            </el-empty>
          </div>
        </div>

        <!-- 设备外框装饰 -->
        <div v-if="previewDevice !== 'desktop' && !isSimplifiedMode" class="device-frame">
          <div class="device-header"></div>
          <div v-if="previewDevice === 'mobile'" class="device-home-indicator"></div>
        </div>
      </div>

      <!-- 性能监控面板 -->
      <performance-monitor
        v-if="isDevelopment && showPerformance && !isFeatureDisabled('performance-monitoring')"
        :metrics="combinedPerformanceMetrics"
        @close="showPerformance = false"
      />

      <!-- 新增: 插槽调试面板 -->
      <!-- <slot-debug-panel
        v-if="isDevelopment && showSlotDebug"
        :slot-metrics="slotMetrics"
        :slot-errors="slotErrors"
        :cache-stats="slotCacheStats"
        @close="showSlotDebug = false"
        @clear-cache="clearSlotCache"
        @toggle-render-mode="toggleSlotRenderMode"
      /> -->

      <!-- 调试信息面板 -->
      <div v-if="showDebugInfo && isDevelopment" class="preview-debug-panel">
        <el-collapse>
          <el-collapse-item title="配置信息" name="config">
            <pre>{{ JSON.stringify(validatedConfig, null, 2) }}</pre>
          </el-collapse-item>
          <el-collapse-item title="性能指标" name="performance">
            <pre>{{ JSON.stringify(combinedPerformanceMetrics, null, 2) }}</pre>
          </el-collapse-item>
          <el-collapse-item title="插槽状态" name="slots">
            <pre>{{ JSON.stringify(slotMetrics, null, 2) }}</pre>
          </el-collapse-item>
          <el-collapse-item title="降级状态" name="degradation">
            <pre>{{ JSON.stringify(degradationState, null, 2) }}</pre>
          </el-collapse-item>
          <el-collapse-item title="错误日志" name="errors">
            <pre>{{ JSON.stringify(errorHistory.slice(-5), null, 2) }}</pre>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
</template>

<script>
import CommonForm from '@/views/commonPage/v1.5/CommonForm.vue'
import CommonList from '@/views/commonPage/v1.5/CommonList.vue'
import CommonMultiTab from '@/views/commonPage/v1.5/CommonMultiTab.vue'
import { EventHandler } from '@/utils/lowcode/utils/EventHandler.js'
import { debounce } from 'lodash'

// 导入错误边界系统
import { getErrorBoundaryManager } from '@/utils/lowcode/utils/ErrorBoundary.js'
import { getErrorLogger, logError, logWarning, logInfo } from '@/utils/lowcode/utils/ErrorLogger.js'
import { getDegradationManager } from '@/utils/lowcode/utils/GracefulDegradation.js'

// 创建错误边界组件
const ErrorBoundary = {
  name: 'ErrorBoundary',
  props: {
    fallback: { type: Function, default: null },
    onError: { type: Function, default: null },
    resetOnPropsChange: { type: Boolean, default: true }
  },
  data() {
    return {
      hasError: false,
      error: null
    }
  },
  errorCaptured(error, instance, info) {
    this.hasError = true
    this.error = error
    
    // 调用错误处理器
    if (this.onError) {
      this.onError(error, instance, info)
    }
    
    // 记录错误日志
    console.error('[ErrorBoundary] Captured error:', error)
    
    // 阻止错误传播
    return false
  },
  watch: {
    // 当props改变时重置错误状态
    '$props': {
      handler() {
        if (this.resetOnPropsChange && this.hasError) {
          this.hasError = false
          this.error = null
        }
      },
      deep: true
    }
  },
  render(h) {
    if (this.hasError) {
      // 使用自定义fallback或默认错误显示
      if (this.fallback) {
        return this.fallback(h, this.error)
      }
      
      return h('div', { class: 'error-boundary' }, [
        h('el-alert', {
          props: {
            type: 'error',
            title: '组件渲染错误',
            description: this.error.message,
            'show-icon': true,
            closable: false
          }
        })
      ])
    }
    
    return h('div', { class: 'error-boundary-wrapper' }, this.$slots.default)
  }
}

// 新增: 导入插槽渲染系统
import SlotRenderer from '../core/SlotRenderer.vue'
// import SlotDebugPanel from './SlotDebugPanel.vue' // 已删除调试面板
import { PerformanceMonitor as SlotPerformanceMonitor } from '@/utils/lowcode/performance/PerformanceMonitor.js'

// v1.5新增: 导入动态页面渲染器 - 已删除，使用现有三种解析机制
// import DynamicPageRenderer from './DynamicPageRenderer.vue'

// 错误降级组件
const ErrorFallback = {
  name: 'ErrorFallback',
  props: {
    error: { type: Object, required: true }
  },
  render(h) {
    return h('div', { class: 'error-fallback-container' }, [
      h('el-alert', {
        props: {
          type: 'error',
          title: '预览功能暂时不可用',
          description: '组件遇到了一些问题，请稍后再试',
          'show-icon': true,
          closable: false
        }
      }),
      h('div', { class: 'fallback-content' }, [
        h('el-empty', {
          props: {
            'image-size': 100,
            description: '正在尝试恢复预览功能...'
          }
        })
      ])
    ])
  }
}

// 性能监控组件
const PerformanceMonitor = {
  name: 'PerformanceMonitor',
  props: {
    metrics: { type: Object, required: true }
  },
  render(h) {
    const { renderTime, configProcessTime, componentCount, memoryUsage } = this.metrics

    return h('div', { class: 'performance-monitor' }, [
      h('div', { class: 'monitor-header' }, [
        h('span', '性能监控'),
        h('el-button', {
          props: { type: 'text', icon: 'el-icon-close' },
          on: { click: () => this.$emit('close') }
        })
      ]),
      h('div', { class: 'monitor-content' }, [
        h('div', { class: 'metric-item' }, [
          h('span', '渲染时间:'),
          h('span', { class: renderTime > 100 ? 'warning' : 'success' }, `${renderTime}ms`)
        ]),
        h('div', { class: 'metric-item' }, [
          h('span', '配置处理:'),
          h('span', { class: configProcessTime > 50 ? 'warning' : 'success' }, `${configProcessTime}ms`)
        ]),
        h('div', { class: 'metric-item' }, [
          h('span', '组件数量:'),
          h('span', `${componentCount}个`)
        ]),
        h('div', { class: 'metric-item' }, [
          h('span', '内存占用:'),
          h('span', { class: memoryUsage > 50 ? 'warning' : 'success' }, `${memoryUsage}MB`)
        ])
      ])
    ])
  }
}

export default {
  name: 'LowCodePreview',
  components: {
    CommonForm,
    CommonList,
    CommonMultiTab,
    ErrorFallback,
    PerformanceMonitor,
    SlotRenderer,
    // SlotDebugPanel, // 已删除调试面板
    // DynamicPageRenderer, // 已删除
    ErrorBoundary
  },
  props: {
    // 配置类型：基于5种核心页面类型
    configType: {
      type: String,
      required: true,
      validator: (value) => {
        const validTypes = [
          // 核心页面类型
          'multi-tab',      // 多Tab列表
          'oak-list',       // 复杂列表页面
          'oak-detail',     // 简单详情页面
        ]
        const isValid = validTypes.includes(value)
        if (!isValid) {
          console.error('[LowCodePreview] 无效的configType:', value, '有效值:', validTypes)
        }
        return isValid
      }
    },
    // 配置对象
    config: {
      type: Object,
      required: true,
      default: () => ({})
    },
    // 是否显示调试信息
    showDebugInfo: {
      type: Boolean,
      default: false
    },
    // 实时同步
    realtime: {
      type: Boolean,
      default: true
    },
    // 同步防抖延迟(ms)
    syncDelay: {
      type: Number,
      default: 300
    }
  },
  data() {
    return {
      // 基础状态
      previewDevice: 'desktop',
      isFullscreen: false,
      refreshKey: 0,

      // 错误处理
      hasError: false,
      error: null,
      errorHistory: [],

      // 加载状态
      isLoading: false,
      isRefreshing: false,
      loadingText: '正在解析配置...',

      // 降级状态
      degradationState: {
        level: 0,
        disabledFeatures: new Set(),
        degradedFeatures: new Set()
      },
      isSimplifiedMode: false,

      // 同步状态
      syncStatus: 'idle', // idle | syncing | success | error
      syncInfo: {
        lastSyncTime: null,
        syncCount: 0,
        errors: []
      },

      // 配置处理
      validatedConfig: {},
      configValidationError: '',

      // 性能监控
      showPerformance: false,
      performanceMetrics: {
        renderTime: 0,
        configProcessTime: 0,
        componentCount: 0,
        memoryUsage: 0,
        lastUpdateTime: null
      },

      // EventHandler集成
      eventHandler: null,

      // 错误边界系统
      errorBoundaryManager: null,
      errorLogger: null,
      degradationManager: null,

      // 新增: 插槽相关
      slotMetrics: {
        totalSlots: 0,
        cacheHitRate: 0,
        avgRenderTime: 0
      },
      slotErrors: [],
      slotCacheStats: {},
      showSlotDebug: false,
      slotRenderMode: 'normal',
      slotContext: {},

      // 错误降级组件
      ErrorFallback: ErrorFallback
    }
  },
  computed: {
    isDevelopment() {
      return process.env.NODE_ENV === 'development'
    },
    
    // v1.5新增: 判断是否是新的配置类型
    isV15ConfigType() {
      return [
        // 核心页面类型
        'multi-tab', 'test-list', 'oak-list', 'oak-detail', 'test-detail',
        // 向后兼容的v1.5类型
        'multi-tab-list', 'simple-list', 'detail', 'custom', 'oak-multi-tab', 'oak-simple', 'oak-compatible'
      ].includes(this.configType)
    },
    
    // 合并性能指标
    combinedPerformanceMetrics() {
      return {
        ...this.performanceMetrics,
        slotMetrics: this.slotMetrics
      }
    },
    
    // 性能配置
    performanceConfig() {
      return {
        enabled: this.isDevelopment,
        thresholds: {
          renderTime: 1000,
          memoryUsage: 50 * 1024 * 1024
        }
      }
    }
  },
  watch: {
    // 实时同步配置变化
    config: {
      handler(newConfig) {
        if (this.realtime) {
          // 懒加载初始化防抖函数
          if (!this.debouncedUpdatePreview) {
            this.debouncedUpdatePreview = debounce(this.updatePreview, this.syncDelay)
          }
          this.debouncedUpdatePreview(newConfig)
        }
      },
      // deep: true, // 注释掉深度监听，避免性能问题
      immediate: true
    }
  },
  async created() {
    try {
      // 初始化错误边界系统
      // await this.initializeErrorSystems()

      // 监听降级事件
      this.attachDegradationListeners()

      // 初始化事件处理器
      this.eventHandler = new EventHandler()

      // 防抖更新预览
      this.debouncedUpdatePreview = debounce(this.updatePreview, this.syncDelay)

      // 初始化配置
      if (this.config) {
        await this.updatePreview(this.config)
      }

      this.$logInfo('LowCodePreview组件初始化完成', {
        component: 'LowCodePreview',
        configType: this.configType
      })
    } catch (error) {
      this.handleInitializationError(error)
    }
  },
  beforeDestroy() {
    // 清理错误边界系统
    // this.cleanupErrorSystems()

    // 清理事件监听器
    this.detachDegradationListeners()

    // 清理EventHandler
    if (this.eventHandler) {
      this.eventHandler.destroy()
    }
  },
  methods: {
    /**
     * 初始化错误边界系统
     */
    async initializeErrorSystems() {
      // 暂时禁用错误边界系统，避免 class 语法问题
      /*
      try {
        this.errorBoundaryManager = getErrorBoundaryManager()
        this.errorLogger = getErrorLogger()
        this.degradationManager = getDegradationManager()

        // 创建专用错误边界
        const errorBoundary = this.errorBoundaryManager.createErrorBoundary('lowcode-preview-main', {
          showFallbackUI: true,
          showErrorDetails: this.isDevelopment,
          autoRecover: true,
          maxRetries: 3,
          onError: this.handleBoundaryError,
          onRecovered: this.handleBoundaryRecovery,
          onFallback: this.handleBoundaryFallback
        })

        // 注册错误边界组件
        this.$options.components.ErrorBoundary = errorBoundary
      } catch (error) {
        console.error('[LowCodePreview] 错误边界系统初始化失败:', error)
        throw error
      }
      */
    },

    /**
     * 清理错误边界系统
     */
    cleanupErrorSystems() {
      // 这里可以添加清理逻辑
    },

    /**
     * 监听降级事件
     */
    attachDegradationListeners() {
      // 监听简化预览事件
      window.addEventListener('oak:simplified-preview', this.handleSimplifiedPreview)

      // 监听功能禁用事件
      window.addEventListener('oak:feature-disabled', this.handleFeatureDisabled)

      // 监听降级事件
      window.addEventListener('oak:degradation', this.handleDegradation)

      // 监听恢复事件
      window.addEventListener('oak:recovery', this.handleRecovery)
    },

    /**
     * 移除降级事件监听
     */
    detachDegradationListeners() {
      window.removeEventListener('oak:simplified-preview', this.handleSimplifiedPreview)
      window.removeEventListener('oak:feature-disabled', this.handleFeatureDisabled)
      window.removeEventListener('oak:degradation', this.handleDegradation)
      window.removeEventListener('oak:recovery', this.handleRecovery)
    },

    /**
     * 处理错误边界错误
     */
    handleBoundaryError(errorInfo) {
      this.errorHistory.push({
        ...errorInfo,
        source: 'error-boundary',
        timestamp: Date.now()
      })

      this.$logError({
        message: '错误边界捕获错误',
        error: errorInfo.error,
        component: 'LowCodePreview'
      }, {
        boundaryId: errorInfo.boundaryId,
        errorId: errorInfo.errorId
      })

      this.$emit('error', errorInfo)
    },

    /**
     * 处理错误边界恢复
     */
    handleBoundaryRecovery(recoveryInfo) {
      this.$logInfo('错误边界恢复成功', {
        component: 'LowCodePreview',
        boundaryId: recoveryInfo.boundaryId,
        recovery: recoveryInfo.recovery
      })

      this.$emit('recovered', recoveryInfo)
    },

    /**
     * 处理错误边界降级
     */
    handleBoundaryFallback(fallbackInfo) {
      this.$logWarning('组件进入降级模式', {
        component: 'LowCodePreview',
        boundaryId: fallbackInfo.boundaryId,
        error: fallbackInfo.error
      })

      this.$emit('fallback', fallbackInfo)
    },

    /**
     * 处理组件错误
     */
    handleComponentError(componentType, error) {
      this.$logError({
        message: `${componentType}组件发生错误`,
        error: error.error,
        component: componentType
      }, {
        boundaryId: error.boundaryId,
        configType: this.configType
      })
    },

    /**
     * 处理初始化错误
     */
    handleInitializationError(error) {
      this.hasError = true
      this.error = error

      this.$logError({
        message: 'LowCodePreview初始化失败',
        error,
        component: 'LowCodePreview'
      }, {
        configType: this.configType,
        hasConfig: !!this.config
      })

      this.$emit('initialization-error', error)
    },

    /**
     * 处理简化预览事件
     */
    handleSimplifiedPreview(event) {
      const { feature, enabled } = event.detail
      if (feature === 'lowcode-preview') {
        this.isSimplifiedMode = enabled
        this.$logInfo(`简化预览模式: ${enabled ? '启用' : '禁用'}`)
      }
    },

    /**
     * 处理功能禁用事件
     */
    handleFeatureDisabled(event) {
      const { feature } = event.detail
      this.degradationState.disabledFeatures.add(feature)
      this.$logWarning(`功能已禁用: ${feature}`)
    },

    /**
     * 处理降级事件
     */
    handleDegradation(event) {
      const { feature, level, currentState } = event.detail
      this.degradationState = {
        level: currentState.currentLevel,
        disabledFeatures: new Set(currentState.disabledFeatures),
        degradedFeatures: new Set(currentState.degradedFeatures)
      }
      this.$logWarning(`系统降级: 级别${level}, 功能${feature}`)
    },

    /**
     * 处理恢复事件
     */
    handleRecovery(event) {
      const { feature, currentState } = event.detail
      this.degradationState = {
        level: currentState.currentLevel,
        disabledFeatures: new Set(currentState.disabledFeatures),
        degradedFeatures: new Set(currentState.degradedFeatures)
      }
      this.$logInfo(`功能恢复: ${feature}`)
    },

    /**
     * 检查功能是否被禁用
     */
    isFeatureDisabled(feature) {
      return this.degradationState.disabledFeatures.has(feature)
    },

    /**
     * 获取降级消息
     */
    getDegradationMessage() {
      const messages = {
        1: '部分功能受限，但核心功能正常',
        2: '系统运行在简化模式',
        3: '系统运行在最小功能模式，仅保留基础功能'
      }
      return messages[this.degradationState.level] || '系统功能受限'
    },

    /**
     * 更新预览内容 - 集成缓存和错误处理
     */
    async updatePreview(config) {
      const startTime = performance.now()

      try {
        this.isLoading = true
        this.syncStatus = 'syncing'
        this.loadingText = '正在解析配置...'

        // 直接验证配置，不使用缓存
        const validationResult = await this.validateConfig(config)
        console.log('validationResult', validationResult)

        if (!validationResult.isValid) {
          this.configValidationError = validationResult.error
          this.syncStatus = 'error'
          this.$logWarning('配置验证失败', {
            error: validationResult.error,
            config
          })
          return
        }

        // 直接处理配置，不使用缓存
        this.validatedConfig = await this.processConfig(validationResult.config)
        this.configValidationError = ''
        this.syncStatus = 'success'
        this.refreshKey++

        // 更新性能指标
        const endTime = performance.now()
        this.performanceMetrics = {
          ...this.performanceMetrics,
          configProcessTime: Math.round(endTime - startTime),
          lastUpdateTime: new Date().toISOString()
        }

        // 更新同步信息
        this.syncInfo = {
          lastSyncTime: new Date().toISOString(),
          syncCount: this.syncInfo.syncCount + 1,
          errors: []
        }

        this.$logInfo('预览更新成功', {
          configType: this.configType,
          processTime: Math.round(endTime - startTime)
        })
      } catch (error) {
        this.syncStatus = 'error'
        this.configValidationError = error.message
        this.syncInfo.errors.push({
          message: error.message,
          timestamp: new Date().toISOString()
        })

        this.$logError({
          message: '预览更新失败',
          error,
          component: 'LowCodePreview'
        }, {
          configType: this.configType,
          config
        })

        this.$emit('update-error', error)
      } finally {
        this.isLoading = false

        // 清除成功状态
        if (this.syncStatus === 'success') {
          setTimeout(() => {
            this.syncStatus = 'idle'
          }, 2000)
        }
      }
    },

    /**
     * 验证配置 - 带缓存优化
     */
    async validateConfig(config) {
      try {
        // 基础验证
        if (!config || typeof config !== 'object') {
          return { isValid: false, error: '配置对象无效' }
        }

        // 检查必需字段 - 支持v1.5架构
        const modelCode = config.modelCode || 
                         (config.commonModelData && config.commonModelData.DocModel) ||
                         (config.metadata && config.metadata.modelCode) ||
                         (this.config.commonModelData && this.config.commonModelData.DocModel)
        
        // 对于特定页面类型，允许没有DocModel
        const allowedTypesWithoutModelCode = [
          'oak-simple', 'oak-detail', 'list',
          // 核心页面类型
          'test-list', 'test-detail', 'oak-list'
        ]
        if (!modelCode && !allowedTypesWithoutModelCode.includes(this.configType)) {
          return { isValid: false, error: '缺少必需字段: modelCode (支持 config.modelCode, config.commonModelData.DocModel, config.metadata.modelCode)' }
        }

        // 根据类型验证
        if (this.configType === 'form') {
          if (!config.formData && !config.docModel) {
            return { isValid: false, error: '表单配置缺少formData或docModel' }
          }
        } else if (this.configType === 'list') {
          // 对于list类型，可以是docModel或者有commonModelData/commonSearchData的配置
          if (!config.docModel && !config.commonModelData && !config.commonSearchData) {
            return { isValid: false, error: '列表配置缺少docModel或commonModelData/commonSearchData' }
          }
        } else if (this.configType === 'multi-tab-list') {
          // 兼容两种配置结构
          const tabsConfig = config.tabsConfig || (config.config && config.config.tabsConfig)
          if (!tabsConfig || !tabsConfig.tabs || !Array.isArray(tabsConfig.tabs)) {
            return { isValid: false, error: '多Tab列表配置缺少有效的tabsConfig' }
          }
        } else if (this.configType === 'simple-list') {
          if (!config.searchConfig && !config.tableConfig) {
            return { isValid: false, error: '简单列表配置缺少searchConfig或tableConfig' }
          }
        } else if (this.configType === 'detail') {
          if (!config.detailConfig) {
            return { isValid: false, error: '详情配置缺少detailConfig' }
          }
        } else if (this.configType === 'custom') {
          if (!config.customComponent) {
            return { isValid: false, error: '自定义配置缺少customComponent' }
          }
        } else if (this.configType === 'oak-multi-tab' || this.configType === 'oak-compatible') {
          // Oak格式配置验证
          if (!config.commonModelData || !config.commonModelData.DocModel) {
            return { isValid: false, error: 'Oak配置缺少commonModelData.DocModel' }
          }
          if ((!config.commonFormData || !config.commonFormData.formItemList) && 
              (!config.formDefaultData || !config.formDefaultData.formItemList)) {
            return { isValid: false, error: 'Oak配置缺少commonFormData.formItemList或formDefaultData.formItemList' }
          }
          if (!config.commonSearchData || !config.commonSearchData.searchHeaderList) {
            return { isValid: false, error: 'Oak配置缺少commonSearchData.searchHeaderList' }
          }
        } else if (this.configType === 'oak-detail') {
          // Oak详情页面配置验证 - 基于TestDetail
          if (!config.commonModelData) {
            return { isValid: false, error: 'Oak详情页面配置缺少commonModelData' }
          }
          if (!config.commonFormData && !config.formDefaultData) {
            return { isValid: false, error: 'Oak详情页面配置缺少commonFormData或formDefaultData' }
          }
          if (!config.commonSearchData) {
            return { isValid: false, error: 'Oak详情页面配置缺少commonSearchData' }
          }
        } else if (this.configType === 'oak-list') {
          // 复杂列表页面配置验证
          if (!config.commonModelData) {
            return { isValid: false, error: '复杂列表页面配置缺少commonModelData' }
          }
          if (!config.commonSearchData) {
            return { isValid: false, error: '复杂列表页面配置缺少commonSearchData' }
          }
        } else if (this.configType === 'multi-tab') {
          // 多Tab列表配置验证 - 兼容两种配置结构
          const tabsConfig = config.tabsConfig || (config.config && config.config.tabsConfig)
          if (!tabsConfig || !tabsConfig.tabs || !Array.isArray(tabsConfig.tabs)) {
            return { isValid: false, error: '多Tab列表配置缺少有效的tabsConfig' }
          }
          
          // 验证每个tab的配置
          for (let i = 0; i < tabsConfig.tabs.length; i++) {
            const tab = tabsConfig.tabs[i]
            if (!tab.name || !tab.type || !tab.config) {
              return { isValid: false, error: `第${i + 1}个tab配置无效，缺少name、type或config` }
            }
          }
        }

        return { isValid: true, config }
      } catch (error) {
        return { isValid: false, error: `配置验证异常: ${error.message}` }
      }
    },

    /**
     * 处理配置
     */
    async processConfig(config) {
      // 配置处理逻辑
      const processed = { ...config }

      // 确保必要的默认值
      if (this.configType === 'form' && !processed.formData) {
        processed.formData = {}
      }

      if (this.configType === 'list' && !processed.tabsQuery) {
        processed.tabsQuery = {}
      }

      // 关键修复：确保配置中包含完整的commonFormData
      if (processed.commonFormData) {
        // 将commonFormData合并到config中，确保CommonForm能够访问
        processed.config = {
          ...processed.config,
          commonFormData: processed.commonFormData,
          commonModelData: processed.commonModelData,
          commonSearchData: processed.commonSearchData
        }
        
        console.log('[LowCodePreview] 配置处理完成，formItemList长度:', 
          processed.commonFormData.formItemList ? processed.commonFormData.formItemList.length : 0)
      }

      return processed
    },

    /**
     * 切换设备预览
     */
    changeDevice(device) {
      if (this.degradationState.level >= 3) return

      this.previewDevice = device
      this.$emit('device-change', device)

      this.$logInfo('设备预览切换', {
        device,
        component: 'LowCodePreview'
      })
    },

    /**
     * 刷新预览
     */
    async refreshPreview() {
      if (this.degradationState.level >= 3) return

      try {
        this.isRefreshing = true
        // this.clearCache() // 注释掉缓存清理
        await this.updatePreview(this.config)
      } finally {
        this.isRefreshing = false
      }
    },

    /**
     * 切换全屏
     */
    toggleFullscreen() {
      if (this.degradationState.level >= 2) return

      this.isFullscreen = !this.isFullscreen
      this.$emit('fullscreen-change', this.isFullscreen)
    },

    /**
     * 获取预览标题
     */
    getPreviewTitle() {
      const titles = {
        // 核心页面类型
        'multi-tab': '多Tab列表预览',
        'test-list': '简单列表预览',
        'oak-list': '复杂列表预览',
        'oak-detail': '简单详情预览',
        'test-detail': '复杂详情预览',
        // 向后兼容类型
        form: '表单预览',
        list: '列表预览',
        slot: '插槽预览',
        'multi-slot': '多插槽组合预览',
        'multi-tab-list': '多Tab列表预览',
        'simple-list': '简单列表预览',
        'detail': '详情页预览',
        'custom': '自定义页面预览',
        'oak-multi-tab': 'Oak多Tab列表预览',
        'oak-simple': 'Oak简单列表预览',
        'oak-compatible': 'Oak兼容模式预览'
      }
      return titles[this.configType] || '预览'
    },

    /**
     * 获取同步图标
     */
    getSyncIcon() {
      const icons = {
        syncing: 'el-icon-loading',
        success: 'el-icon-success',
        error: 'el-icon-error'
      }
      return icons[this.syncStatus] || 'el-icon-info'
    },

    /**
     * 获取同步文本
     */
    getSyncText() {
      const texts = {
        syncing: '同步中...',
        success: '同步成功',
        error: '同步失败'
      }
      return texts[this.syncStatus] || ''
    },

    /**
     * 处理表单初始化
     */
    handleFormInit(data) {
      this.performanceMetrics.componentCount++
      this.$emit('form-init', data)
    },

    /**
     * 处理表单数据更新
     */
    handleFormDataUpdate(data) {
      this.$emit('form-data-update', data)
    },

    /**
     * 处理列表数据更新
     */
    handleListDataUpdate(data) {
      this.$emit('list-data-update', data)
    },

    /**
     * 处理多标签页数据变化
     */
    handleTabDataChange(data) {
      this.$emit('tab-data-change', data)
    },

    // 新增: 插槽相关方法
    handleSlotPerformanceUpdate(data, index) {
      this.slotMetrics = {
        ...this.slotMetrics,
        ...data
      }
    },
    handleSlotError(error, index) {
      this.slotErrors.push({
        ...error,
        index
      })
    },
    getSlotContext(slotConfig, index) {
      // 实现获取插槽上下文逻辑
      return {}
    },
    clearSlotCache() {
      // 实现清除插槽缓存逻辑
    },
    toggleSlotRenderMode() {
      // 实现切换插槽渲染模式逻辑
    },

    // v1.5新增: 动态页面渲染相关方法
    handlePageRendered(event) {
      this.performanceMetrics = {
        ...this.performanceMetrics,
        renderTime: event.renderTime,
        componentCount: this.performanceMetrics.componentCount + 1
      }
      
      this.$emit('preview-updated', {
        configType: this.configType,
        renderTime: event.renderTime,
        timestamp: Date.now()
      })
      
      this.$logInfo('动态页面渲染完成', {
        component: 'LowCodePreview',
        configType: this.configType,
        renderTime: event.renderTime
      })
    },

    handleDynamicPageError(error) {
      this.handleComponentError('dynamic-page', error)
      this.$emit('preview-error', {
        configType: this.configType,
        error: error.error || error,
        timestamp: Date.now()
      })
    },

    handleDynamicPagePerformance(report) {
      this.performanceMetrics = {
        ...this.performanceMetrics,
        ...report
      }
    },

    handleTabChange(event) {
      this.$emit('tab-change', event)
    },

    handleListDataLoaded(event) {
      this.$emit('list-data-loaded', event)
    },

    handleSelectionChange(event) {
      this.$emit('selection-change', event)
    },

    handleFormSubmit(event) {
      this.$emit('form-submit', event)
    },

    handleDetailLoaded(event) {
      this.$emit('detail-loaded', event)
    },

    // 错误日志方法
    $logError(errorInfo, context = {}) {
      console.error('[LowCodePreview]', errorInfo, context)
    },

    $logWarning(warningInfo, context = {}) {
      console.warn('[LowCodePreview]', warningInfo, context)
    },

    $logInfo(infoMessage, context = {}) {
      console.log('[LowCodePreview]', infoMessage, context)
    }
  }
}
</script>

<style lang="scss" scoped>
.lowcode-preview {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;

  .preview-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: white;
    border-bottom: 1px solid #e8e8e8;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

    .toolbar-left,
    .toolbar-right {
      flex: 0 0 auto;
    }

    .toolbar-center {
      flex: 1;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;

      .preview-title {
        font-size: 14px;
        font-weight: 600;
        color: #333;
      }

      .sync-indicator {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        padding: 2px 8px;
        border-radius: 12px;

        &.syncing {
          color: #409eff;
          background: #ecf5ff;
        }

        &.success {
          color: #67c23a;
          background: #f0f9ff;
        }

        &.error {
          color: #f56c6c;
          background: #fef0f0;
        }

        i {
          animation: spin 1s linear infinite;
        }
      }

      .slot-metrics-indicator {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        padding: 2px 8px;
        border-radius: 12px;
        background: #f0f9ff;
        color: #409eff;

        i {
          animation: spin 1s linear infinite;
        }
      }
    }
  }

  .preview-container {
    flex: 1;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: auto;
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);

    &.fullscreen {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 9999;
      background: #f5f5f5;
    }

    &.loading {
      pointer-events: none;
    }

    .preview-loading {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 10;
    }

    .preview-content {
      width: 100%;
      height: 100%;
      background: white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      position: relative;
      transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      padding: 8px;

      .preview-form,
      .preview-list,
      .preview-multi-tab,
      .preview-dynamic-page {
        height: 100%;
        overflow: auto;
      }

      .preview-slot,
      .preview-slot-item {
        min-height: 200px;
        border: 1px dashed #e8e8e8;
        border-radius: 4px;
        padding: 16px;
        margin-bottom: 8px;
      }

      .multi-slot-container {
        display: flex;
        flex-direction: column;
        gap: 12px;
        height: 100%;
        overflow: auto;
      }

      .preview-error {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    // 设备适配样式
    &.preview-device-desktop .preview-content {
      width: 100%;
      max-width: 1200px;
      height: 100%;
      min-height: 600px;
    }

    &.preview-device-tablet .preview-content {
      width: 768px;
      height: 1024px;
      max-height: 80vh;
    }

    &.preview-device-mobile .preview-content {
      width: 375px;
      height: 667px;
      max-height: 80vh;
    }

    .device-frame {
      position: absolute;
      pointer-events: none;

      .device-header {
        position: absolute;
        top: -20px;
        left: 50%;
        transform: translateX(-50%);
        width: 60px;
        height: 6px;
        background: #333;
        border-radius: 3px;
      }

      .device-home-indicator {
        position: absolute;
        bottom: -20px;
        left: 50%;
        transform: translateX(-50%);
        width: 134px;
        height: 5px;
        background: #333;
        border-radius: 3px;
      }
    }
  }

  // 错误边界样式
  .error-boundary {
    padding: 20px;

    .error-actions {
      margin-top: 16px;
      text-align: center;

      .el-button {
        margin: 0 8px;
      }
    }
  }

  // 性能监控面板
  .performance-monitor {
    position: fixed;
    top: 20px;
    right: 20px;
    width: 300px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 1000;

    .monitor-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #e8e8e8;
      font-weight: 600;
    }

    .monitor-content {
      padding: 12px 16px;

      .metric-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        font-size: 12px;

        .warning {
          color: #e6a23c;
        }

        .success {
          color: #67c23a;
        }
      }
    }
  }

  .preview-debug-panel {
    max-height: 300px;
    overflow: auto;
    background: white;
    border-top: 1px solid #e8e8e8;

    pre {
      background: #f8f8f8;
      padding: 12px;
      border-radius: 4px;
      font-size: 12px;
      line-height: 1.4;
      overflow: auto;
      margin: 0;
    }
  }
}

// 动画
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

// 响应式适配
@media (max-width: 768px) {
  .lowcode-preview {
    .preview-toolbar {
      flex-direction: column;
      gap: 8px;

      .toolbar-left,
      .toolbar-center,
      .toolbar-right {
        width: 100%;
        text-align: center;
      }
    }

    .preview-container {
      padding: 10px;

      &.preview-device-tablet .preview-content,
      &.preview-device-mobile .preview-content {
        width: 100%;
        height: 100%;
      }
    }
  }
}
</style>
