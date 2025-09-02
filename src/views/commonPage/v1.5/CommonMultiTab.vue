<!--
  @Author: domiyoung
  @Date: 2025-07-19
  @Description: CommonMultiTab 多标签页容器组件
  @Version: 1.5.0
  @Features:
    - 支持动态tab配置
    - 根据tab类型自动加载对应组件（list/form/detail）
    - 数据传递和事件处理
    - 兼容低代码v1.5配置规范
-->
<template>
  <div v-loading="loading" class="common-multi-tab">
    <!-- 错误边界 -->
    <div v-if="hasError" class="error-container">
      <el-alert
        :title="errorMessage"
        type="error"
        show-icon
        :closable="false"
      />
    </div>

    <!-- 主内容区域 -->
    <el-tabs
      v-else
      v-model="activeTab"
      type="card"
      class="multi-tab-container"
      @tab-click="handleTabChange"
    >
      <el-tab-pane
        v-for="tab in tabs"
        :key="tab.name"
        :label="tab.label"
        :name="tab.name"
      >
        <!-- 列表类型组件 -->
        <CommonList
          v-if="isListType(tab.type)"
          ref="tabComponents"
          :config-data="getTabConfig(tab)"
          :search-config="getSearchConfig(tab)"
          :table-config="getTableConfig(tab)"
          :api-config="getApiConfig(tab)"
          :doc-model-prop="getDocModel(tab)"
          :module-prop="getModule(tab)"
          :router-url="getRouterUrl(tab)"
          :is-preview-mode="isPreviewMode"
          :preview-data="getTabPreviewData(tab)"
          @list-data-loaded="handleListDataLoaded"
          @selection-change="handleSelectionChange"
          @error="handleComponentError"
        >
          <!-- 透传插槽 -->
          <!-- <template v-for="slotName in getComponentSlots('list')" :slot="slotName" slot-scope="scope">
            <slot :name="slotName" v-bind="scope" />
          </template> -->
        </CommonList>

        <!-- 表单/详情类型组件 -->
        <CommonForm
          v-else-if="isFormType(tab.type)"
          :id="getRecordId(tab)"
          ref="tabComponents"
          :config-data="getTabConfig(tab)"
          :flag-type="getFlagType(tab)"
          :module-prop="getModule(tab)"
          :doc-model-prop="getDocModel(tab)"
          :is-preview-mode="isPreviewMode"
          :preview-data="getTabPreviewData(tab)"
          @submit-success="handleFormSubmit"
          @error="handleComponentError"
        >
          <!-- 透传插槽 -->
          <!-- <template v-for="slotName in getComponentSlots('form')" :slot="slotName" slot-scope="scope">
            <slot :name="slotName" v-bind="scope" />
          </template> -->
        </CommonForm>

        <!-- 自定义组件类型 -->
        <component
          :is="tab.component"
          v-else-if="tab.component"
          ref="tabComponents"
          v-bind="getCustomComponentProps(tab)"
          @error="handleComponentError"
        />

        <!-- 未知类型提示 -->
        <div v-else class="unknown-type-hint">
          <el-empty description="未知的标签页类型" />
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import CommonList from './CommonList.vue'
import CommonForm from './CommonForm.vue'

export default {
  name: 'CommonMultiTab',

  components: {
    CommonList,
    CommonForm
  },

  props: {
    config: {
      type: Object,
      required: true,
      validator(value) {
        return value && (value.tabsConfig || (value.config && value.config.tabsConfig))
      }
    },
    defaultActiveTab: {
      type: String,
      default: ''
    },
    recordId: {
      type: [String, Number],
      default: ''
    },
    // 是否为预览模式
    isPreviewMode: {
      type: Boolean,
      default: false
    },
    // 预览模式下的数据
    previewData: {
      type: Object,
      default: () => ({})
    }
  },

  data() {
    return {
      activeTab: '',
      loading: false,
      hasError: false,
      errorMessage: '',
      tabComponentsMap: {}
    }
  },

  computed: {
    // 获取tabs配置
    tabsConfig() {
      if (this.config.tabsConfig) {
        return this.config.tabsConfig
      }
      if (this.config.config && this.config.config.tabsConfig) {
        return this.config.config.tabsConfig
      }
      return { tabs: [] }
    },

    // tabs数组
    tabs() {
      return this.tabsConfig.tabs || []
    },

    // 默认激活的tab
    defaultTab() {
      if (this.defaultActiveTab) {
        return this.defaultActiveTab
      }
      if (this.tabsConfig.defaultTab) {
        return this.tabsConfig.defaultTab
      }
      if (this.tabs.length > 0) {
        return this.tabs[0].name
      }
      return ''
    },

    // 当前激活的tab配置
    currentTab() {
      return this.tabs.find(tab => tab.name === this.activeTab) || null
    },

    // 全局配置数据
    globalConfig() {
      return {
        metadata: this.config.metadata || {},
        routeData: this.config.routeData || {},
        commonModelData: this.config.commonModelData || {}
      }
    }
  },

  watch: {
    defaultTab: {
      immediate: true,
      handler(val) {
        if (val && !this.activeTab) {
          this.activeTab = val
        }
      }
    },

    config: {
      deep: true,
      handler() {
        this.validateConfig()
      }
    }
  },

  created() {
    this.validateConfig()
  },

  methods: {
    // 验证配置
    validateConfig() {
      try {
        if (!this.tabs || this.tabs.length === 0) {
          throw new Error('未配置任何标签页')
        }

        // 验证每个tab的配置
        this.tabs.forEach(tab => {
          if (!tab.name) {
            throw new Error('标签页缺少name属性')
          }
          if (!tab.label) {
            throw new Error(`标签页${tab.name}缺少label属性`)
          }
          if (!tab.type) {
            throw new Error(`标签页${tab.name}缺少type属性`)
          }
        })

        this.hasError = false
        this.errorMessage = ''
      } catch (error) {
        this.hasError = true
        this.errorMessage = `配置验证失败: ${error.message}`
        console.error('CommonMultiTab配置验证失败:', error)
      }
    },

    // 判断是否为列表类型
    isListType(type) {
      return ['list', 'oak-list', 'simple-list'].includes(type)
    },

    // 判断是否为表单类型
    isFormType(type) {
      return ['form', 'detail', 'oak-detail', 'oak-form'].includes(type)
    },

    // 获取tab配置
    getTabConfig(tab) {
      const tabConfig = tab.config || {}
      // 合并全局配置和tab配置
      return {
        ...this.globalConfig,
        ...tabConfig,
        metadata: {
          ...this.globalConfig.metadata,
          ...(tabConfig.metadata || {})
        },
        routeData: {
          ...this.globalConfig.routeData,
          ...(tabConfig.routeData || {})
        },
        commonModelData: {
          ...this.globalConfig.commonModelData,
          ...(tabConfig.commonModelData || {})
        }
      }
    },

    // 获取搜索配置
    getSearchConfig(tab) {
      const config = this.getTabConfig(tab)
      return config.searchConfig || config.commonSearchData || {}
    },

    // 获取表格配置
    getTableConfig(tab) {
      const config = this.getTabConfig(tab)
      if (config.tableConfig) return config.tableConfig
      if (config.config && config.config.tableConfig) return config.config.tableConfig
      return {}
    },

    // 获取API配置
    getApiConfig(tab) {
      const config = this.getTabConfig(tab)
      if (config.apiConfig) return config.apiConfig
      if (config.config && config.config.apiConfig) return config.config.apiConfig
      return {}
    },

    // 获取表单配置
    getFormConfig(tab) {
      const tabConfig = tab.config || {}
      // 表单组件期望直接接收完整配置
      return {
        ...this.globalConfig,
        ...tabConfig
      }
    },

    // 获取模型代码
    getModelCode(tab) {
      const config = this.getTabConfig(tab)
      const modelData = config.commonModelData || {}
      return modelData.DocModel || modelData.modelCode || ''
    },

    // 获取文档模型
    getDocModel(tab) {
      const config = this.getTabConfig(tab)
      const modelData = config.commonModelData || {}
      return modelData.DocModel || ''
    },

    // 获取模块
    getModule(tab) {
      const config = this.getTabConfig(tab)
      const modelData = config.commonModelData || {}
      return modelData.moduleName || ''
    },

    // 获取路由URL
    getRouterUrl(tab) {
      const config = this.getTabConfig(tab)
      const routeData = config.routeData || {}
      return routeData.router_url || ''
    },

    // 获取标志类型（用于表单）
    getFlagType(tab) {
      // 根据type判断：form为编辑(2)，detail为详情(3)
      if (tab.type === 'form' || tab.type === 'oak-form') {
        return '2'
      }
      return '3'
    },

    // 获取记录ID
    getRecordId(tab) {
      return tab.recordId || this.recordId || this.$route.params.id || ''
    },

    // 获取自定义组件属性
    getCustomComponentProps(tab) {
      return {
        config: this.getTabConfig(tab),
        ...(tab.props || {})
      }
    },

    // 获取tab的预览数据
    getTabPreviewData(tab) {
      // 如果不是预览模式，返回空对象
      if (!this.isPreviewMode) {
        return {}
      }

      // 合并全局预览数据和tab特定的预览数据
      const globalPreviewData = this.previewData || {}
      const tabPreviewData = tab.config && tab.config.previewData || {}

      // 如果tab有特定的mockData，优先使用
      if (tab.mockData) {
        return {
          ...globalPreviewData,
          mockData: tab.mockData
        }
      }

      // 否则返回合并后的数据
      return {
        ...globalPreviewData,
        ...tabPreviewData
      }
    },

    // 获取组件插槽
    getComponentSlots(type) {
      if (type === 'list') {
        return [
          'listTopRightOprSlots',
          'customSearchHeader',
          'listContentSlot',
          'tableCustomeList'
        ]
      }
      if (type === 'form') {
        return [
          'formTopLeftBtnSlots',
          'formTopRightBtnSlots',
          'formBottomSlots'
        ]
      }
      return []
    },

    // 处理tab切换
    handleTabChange(tab) {
      this.$emit('tab-change', {
        name: tab.name,
        label: tab.label,
        index: tab.index,
        tab: this.tabs[tab.index]
      })
    },

    // 处理列表数据加载
    handleListDataLoaded(data) {
      this.$emit('list-data-loaded', {
        tab: this.currentTab,
        data
      })
    },

    // 处理选择变化
    handleSelectionChange(selection) {
      this.$emit('selection-change', {
        tab: this.currentTab,
        selection
      })
    },

    // 处理表单提交
    handleFormSubmit(data) {
      this.$emit('form-submit', {
        tab: this.currentTab,
        data
      })
    },

    // 处理组件错误
    handleComponentError(error) {
      console.error('Tab组件错误:', error)
      this.$emit('error', {
        tab: this.currentTab,
        error
      })
    },

    // 获取当前激活的组件实例
    getCurrentComponent() {
      if (!this.$refs.tabComponents) return null

      const components = Array.isArray(this.$refs.tabComponents)
        ? this.$refs.tabComponents
        : [this.$refs.tabComponents]

      // 找到当前激活tab对应的组件
      const currentIndex = this.tabs.findIndex(tab => tab.name === this.activeTab)
      return components[currentIndex] || null
    },

    // 公共方法：刷新当前tab
    refreshCurrentTab() {
      const component = this.getCurrentComponent()
      if (component && component.refresh) {
        component.refresh()
      }
    },

    // 公共方法：获取当前tab数据
    getCurrentTabData() {
      const component = this.getCurrentComponent()
      if (component && component.getData) {
        return component.getData()
      }
      return null
    }
  }
}
</script>

<style lang="scss" scoped>
.common-multi-tab {
  height: 100%;
  display: flex;
  flex-direction: column;

  .error-container {
    padding: 20px;
  }

  .multi-tab-container {
    flex: 1;
    display: flex;
    flex-direction: column;

    ::v-deep .el-tabs__content {
      flex: 1;
      height: 0;

      .el-tab-pane {
        height: 100%;
      }
    }
  }

  .unknown-type-hint {
    padding: 40px;
    text-align: center;
  }
}
</style>
