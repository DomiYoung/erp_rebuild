/**
 * @Author: DevCraft AI v4.1
 * @Date: 2025-06-24
 * @Description: 统一低代码配置结构 - 整体JSON配置设计
 * @Version: 1.5.0
 * @Compliance: Oak项目标准 + Google Engineering + Apple UX
 */

/**
 * 统一低代码配置结构
 * 这是一个完整的配置对象，包含表单、列表、插槽、事件等所有配置
 */
export const UNIFIED_LOWCODE_CONFIG = {
  // ==================== 元数据信息 ====================
  metadata: {
    id: '', // 配置唯一标识
    name: '', // 配置名称
    description: '', // 配置描述
    version: '1.5.0', // 配置版本
    category: 'form', // 配置类型：form | list | detail | custom
    status: 'draft', // 状态：draft | published | archived
    tags: [], // 标签
    createTime: '', // 创建时间
    updateTime: '', // 更新时间
    author: 'DevCraft AI', // 创建者
    userId: '', // 用户ID
    deptId: '', // 部门ID
    userRole: '' // 用户角色
  },

  // ==================== 路由配置 ====================
  routeData: {
    function_name: '', // 功能名称
    router_url: '', // 路由URL
    description: '', // 描述
    category: 'form', // 分类
    tags: [], // 标签
    supplier_flag: '2', // 供应商标识
    module: 'doc', // 模块
    type: 1 // 类型：1-新增，2-编辑，3-查看
  },

  // ==================== 核心配置 ====================
  modelCode: '', // 主要模型代码（必填）
  docModel: '', // 文档模型
  module: 'doc', // 模块名称
  routerUrl: '', // 路由URL

  // ==================== 表单配置 ====================
  formConfig: {
    // 基础配置
    modelCode: '', // 表单模型代码
    docModel: '', // 文档模型
    module: 'doc', // 模块
    type: 1, // 表单类型：1-新增，2-编辑，3-查看

    // 表单布局配置
    layout: {
      labelWidth: '120px', // 标签宽度
      colSpan: 8, // 每行列数（24栅格）
      gutter: 16, // 间距
      size: 'small' // 组件尺寸
    },

    // 表单项配置
    formItemList: [
      {
        prop: 'field_name', // 字段名
        label: '字段标签', // 显示标签
        component: 'el-input', // 组件类型
        required: false, // 是否必填
        placeholder: '请输入...', // 占位符
        disabled: false, // 是否禁用
        readonly: false, // 是否只读
        clearable: true, // 是否可清空
        colSpan: 8, // 列宽度
        order: 1, // 排序

        // 组件特殊配置
        componentProps: {
          maxlength: 100,
          showWordLimit: false
        },

        // 验证规则
        rules: [
          {
            required: false,
            message: '请输入字段标签',
            trigger: 'blur'
          }
        ],

        // 插槽配置
        slotConfig: {
          isSlot: false, // 是否使用插槽
          slotType: 'text', // 插槽类型
          slotContent: '', // 插槽内容
          slotFunction: '', // 插槽函数
          slotData: {} // 插槽数据
        }
      }
    ],

    // 表单数据
    formData: {},

    // 表单插槽配置
    slotsFormData: {
      // 顶部左侧按钮插槽
      formTopLeftBtnSlots: [],
      // 顶部右侧按钮插槽
      formTopRightBtnSlots: [],
      // 表单项插槽
      formItemsSlots: {},
      // 底部按钮插槽
      formBottomBtnSlots: []
    },

    // 表单事件配置
    events: {
      onInit: '', // 初始化事件
      onSubmit: '', // 提交事件
      onReset: '', // 重置事件
      onValidate: '', // 验证事件
      onChange: '', // 值变化事件
      onFieldChange: {} // 特定字段变化事件
    }
  },

  // ==================== 列表配置 ====================
  listConfig: {
    // 基础配置
    modelCode: '', // 列表模型代码
    docModel: '', // 文档模型
    module: 'doc', // 模块

    // 搜索配置
    searchConfig: {
      searchFields: [], // 搜索字段
      quickSearch: true, // 快速搜索
      advancedSearch: true, // 高级搜索
      searchLayout: 'inline' // 搜索布局
    },

    // 表格字段配置
    fieldConf: {
      field_name: {
        label: '字段标签',
        width: 120,
        fixed: false, // 是否固定
        sortable: false, // 是否可排序
        searchable: true, // 是否可搜索
        visible: true, // 是否显示
        formatter: '', // 格式化函数

        // 插槽配置
        slotConfig: {
          isSlot: false, // 是否使用插槽
          slotType: 'text', // 插槽类型：text | link | tag | button | custom
          slotContent: '', // 插槽内容模板
          slotFunction: '', // 插槽处理函数
          linkConfig: { // 链接配置（当slotType为link时）
            routeName: '',
            routeParams: {},
            target: '_self'
          },
          tagConfig: { // 标签配置（当slotType为tag时）
            colorMap: {},
            size: 'small'
          }
        }
      }
    },

    // Tab配置
    tabsQuery: {
      tabs: [], // Tab列表
      defaultTab: '', // 默认Tab
      queryParams: {} // 查询参数
    },

    // 表格配置
    tableConfig: {
      border: true, // 是否显示边框
      stripe: true, // 是否斑马纹
      size: 'small', // 表格尺寸
      showPagination: true, // 是否显示分页
      pageSize: 20, // 每页数量
      selection: false, // 是否显示选择列
      index: false, // 是否显示序号列
      expandType: '', // 展开类型
      height: 'auto' // 表格高度
    },

    // 列表插槽配置
    slotsListData: {
      // 表格列插槽
      tableListSlots: {},
      // 搜索区域插槽
      searchAreaSlots: {},
      // 工具栏插槽
      toolbarSlots: {},
      // 右键菜单插槽
      contextMenuListSlots: {}
    },

    // 列表事件配置
    events: {
      onLoad: '', // 数据加载事件
      onSearch: '', // 搜索事件
      onRowClick: '', // 行点击事件
      onSelectionChange: '', // 选择变化事件
      onSortChange: '', // 排序变化事件
      onPageChange: '' // 分页变化事件
    }
  },

  // ==================== 插槽统一配置 ====================
  slotConfigs: {
    // 表单插槽
    form: {
      topLeft: [], // 顶部左侧插槽
      topRight: [], // 顶部右侧插槽
      formItems: {}, // 表单项插槽
      bottom: [] // 底部插槽
    },

    // 列表插槽
    list: {
      toolbar: [], // 工具栏插槽
      search: {}, // 搜索区域插槽
      table: {}, // 表格列插槽
      contextMenu: {} // 右键菜单插槽
    },

    // 详情插槽
    detail: {
      header: [], // 头部插槽
      content: {}, // 内容插槽
      actions: [] // 操作插槽
    },

    // 自定义插槽
    custom: {}
  },

  // ==================== 事件处理配置 ====================
  eventHandlers: {
    // 全局事件
    global: {
      onInit: '', // 初始化事件
      onDestroy: '', // 销毁事件
      onError: '' // 错误事件
    },

    // 表单事件
    form: {
      onSubmit: '', // 提交事件
      onReset: '', // 重置事件
      onValidate: '', // 验证事件
      fieldEvents: {} // 字段事件
    },

    // 列表事件
    list: {
      onLoad: '', // 加载事件
      onSearch: '', // 搜索事件
      onAction: '', // 操作事件
      rowEvents: {} // 行事件
    },

    // 自定义事件
    custom: {}
  },

  // ==================== 样式配置 ====================
  styleConfig: {
    // 主题配置
    theme: {
      primaryColor: '#409eff', // 主色
      successColor: '#67c23a', // 成功色
      warningColor: '#e6a23c', // 警告色
      dangerColor: '#f56c6c', // 危险色
      infoColor: '#909399' // 信息色
    },

    // 组件样式
    components: {
      form: {
        labelWidth: '120px',
        itemMargin: '16px'
      },
      table: {
        headerBackground: '#f5f7fa',
        borderColor: '#ebeef5'
      }
    },

    // 自定义CSS
    customCSS: ''
  },

  // ==================== 权限配置 ====================
  permissions: {
    // 页面权限
    page: {
      view: true, // 查看权限
      edit: false, // 编辑权限
      delete: false, // 删除权限
      export: false // 导出权限
    },

    // 字段权限
    fields: {
      field_name: {
        visible: true, // 是否可见
        editable: false, // 是否可编辑
        required: false // 是否必填
      }
    },

    // 操作权限
    actions: {
      create: false, // 新增权限
      update: false, // 更新权限
      delete: false, // 删除权限
      approve: false // 审批权限
    }
  },

  // ==================== 扩展配置 ====================
  extensions: {
    // 自定义函数库
    functions: {},

    // 自定义组件
    components: {},

    // 插件配置
    plugins: {},

    // 第三方集成
    integrations: {}
  },

  // ==================== 调试配置 ====================
  debug: {
    enabled: false, // 是否启用调试
    showLog: false, // 是否显示日志
    performance: false, // 是否监控性能
    errorBoundary: true // 是否启用错误边界
  }
}

/**
 * 配置验证器
 */
export class ConfigValidator {
  /**
   * 验证配置完整性
   */
  static validate(config) {
    const errors = []

    // 验证元数据
    if (!config.metadata || !config.metadata.name) {
      errors.push('配置名称不能为空')
    }

    // 验证核心配置 - 支持v1.5架构
    const modelCode = config.modelCode || 
                     (config.commonModelData && config.commonModelData.DocModel) ||
                     (config.metadata && config.metadata.modelCode)
    if (!modelCode) {
      errors.push('模型代码不能为空')
    }

    // 验证表单配置
    if (config.metadata && config.metadata.category === 'form') {
      if (!config.formConfig || !config.formConfig.formItemList || !config.formConfig.formItemList.length) {
        errors.push('表单配置缺少表单项')
      }
    }

    // 验证列表配置
    if (config.metadata && config.metadata.category === 'list') {
      if (!config.listConfig || !config.listConfig.fieldConf || Object.keys(config.listConfig.fieldConf).length === 0) {
        errors.push('列表配置缺少字段配置')
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }

  /**
   * 自动修复配置
   */
  static autoFix(config) {
    const fixed = JSON.parse(JSON.stringify(config))

    // 自动设置默认值
    if (!fixed.metadata) {
      fixed.metadata = {}
    }

    if (!fixed.metadata.name) {
      fixed.metadata.name = '未命名配置'
    }

    if (!fixed.modelCode) {
      fixed.modelCode = 'DefaultModel'
    }

    // 同步关键字段
    if (fixed.routeData && fixed.routeData.function_name) {
      fixed.metadata.name = fixed.routeData.function_name
    }

    if (fixed.routeData && fixed.routeData.category) {
      fixed.metadata.category = fixed.routeData.category
    }

    return fixed
  }
}

/**
 * 配置转换器 - 处理新旧版本兼容
 */
export class ConfigConverter {
  /**
   * 将旧版本配置转换为统一配置
   */
  static convertLegacyConfig(legacyConfig) {
    const unified = JSON.parse(JSON.stringify(UNIFIED_LOWCODE_CONFIG))

    // 转换基础信息
    if (legacyConfig.metadata) {
      Object.assign(unified.metadata, legacyConfig.metadata)
    }

    // 转换模型信息
    if (legacyConfig.modelCode) {
      unified.modelCode = legacyConfig.modelCode
      unified.docModel = legacyConfig.docModel || legacyConfig.modelCode
    }

    // 转换表单配置
    if (legacyConfig.formItemList) {
      unified.formConfig.formItemList = legacyConfig.formItemList
    }

    if (legacyConfig.slotsFormData) {
      unified.formConfig.slotsFormData = legacyConfig.slotsFormData
    }

    // 转换列表配置
    if (legacyConfig.fieldConf) {
      unified.listConfig.fieldConf = legacyConfig.fieldConf
    }

    if (legacyConfig.searchConfig) {
      unified.listConfig.searchConfig = legacyConfig.searchConfig
    }

    return unified
  }

  /**
   * 提取预览所需配置
   */
  static extractPreviewConfig(unifiedConfig, configType) {
    const baseConfig = {
      modelCode: unifiedConfig.modelCode,
      docModel: unifiedConfig.docModel || unifiedConfig.modelCode,
      module: unifiedConfig.module || 'doc',
      routerUrl: unifiedConfig.routerUrl || (unifiedConfig.routeData && unifiedConfig.routeData.router_url) || ''
    }

    if (configType === 'form') {
      return {
        ...baseConfig,
        formData: (unifiedConfig.formConfig && unifiedConfig.formConfig.formData) || {},
        slotsFormData: (unifiedConfig.formConfig && unifiedConfig.formConfig.slotsFormData) || {},
        formConfig: unifiedConfig.formConfig || {},
        type: (unifiedConfig.routeData && unifiedConfig.routeData.type) || 1
      }
    } else if (configType === 'list') {
      return {
        ...baseConfig,
        searchConfig: (unifiedConfig.listConfig && unifiedConfig.listConfig.searchConfig) || {},
        fieldConf: (unifiedConfig.listConfig && unifiedConfig.listConfig.fieldConf) || {},
        tabsQuery: (unifiedConfig.listConfig && unifiedConfig.listConfig.tabsQuery) || {},
        slotsListData: (unifiedConfig.listConfig && unifiedConfig.listConfig.slotsListData) || {}
      }
    }

    return baseConfig
  }
}

/**
 * 配置合并器
 */
export class ConfigMerger {
  /**
   * 合并路由数据到配置
   */
  static mergeRouteData(config, routeData) {
    if (!routeData) return config

    const merged = JSON.parse(JSON.stringify(config))

    // 确保 metadata 对象存在
    if (!merged.metadata) {
      merged.metadata = {}
    }

    // 合并路由数据
    merged.routeData = {
      ...merged.routeData,
      ...routeData
    }

    // 同步关键字段
    if (routeData.function_name) {
      merged.metadata.name = routeData.function_name
    }

    if (routeData.category) {
      merged.metadata.category = routeData.category
    }

    if (routeData.description) {
      merged.metadata.description = routeData.description
    }

    if (routeData.router_url) {
      merged.routerUrl = routeData.router_url
    }

    return merged
  }

  /**
   * 深度合并配置
   */
  static deepMerge(target, source) {
    const result = JSON.parse(JSON.stringify(target))

    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = this.deepMerge(result[key] || {}, source[key])
      } else {
        result[key] = source[key]
      }
    }

    return result
  }

  /**
   * 合并编辑模式配置
   * @param {Object} baseConfig - 基础配置（可选，如果只传一个参数则作为editModeData）
   * @param {Object} editModeData - 编辑模式数据（可选）
   * @returns {Object} 合并后的配置
   */
  static mergeEditModeConfig(baseConfig, editModeData) {
    // 如果只传入一个参数，则将其作为editModeData，baseConfig使用默认配置
    if (arguments.length === 1) {
      editModeData = baseConfig
      baseConfig = JSON.parse(JSON.stringify(UNIFIED_LOWCODE_CONFIG))
    }
    
    if (!editModeData) return baseConfig || JSON.parse(JSON.stringify(UNIFIED_LOWCODE_CONFIG))

    const merged = JSON.parse(JSON.stringify(baseConfig || UNIFIED_LOWCODE_CONFIG))

    // 合并lowcode_json配置
    let lowcodeConfig = null
    if (editModeData.lowcode_json) {
      try {
        lowcodeConfig = typeof editModeData.lowcode_json === 'string' 
          ? JSON.parse(editModeData.lowcode_json) 
          : editModeData.lowcode_json

        // 深度合并配置
        Object.assign(merged, this.deepMerge(merged, lowcodeConfig))
      } catch (error) {
        console.error('解析lowcode_json失败:', error)
      }
    }

    // 合并其他编辑模式字段
    const editModeFields = [
      'modelCode', 'docModel', 'module', 'routerUrl',
      'formConfig', 'tableConfig', 'apiConfig', 'slotConfig'
    ]

    editModeFields.forEach(field => {
      if (editModeData[field] !== undefined) {
        if (typeof editModeData[field] === 'object' && editModeData[field] !== null) {
          merged[field] = this.deepMerge(merged[field] || {}, editModeData[field])
        } else {
          merged[field] = editModeData[field]
        }
      }
    })

    // 确保commonModelData存在并正确格式化
    if (!merged.commonModelData) {
      merged.commonModelData = {
        modelCode: merged.modelCode || editModeData.modelCode || '',
        DocModel: {},
        module: merged.module || editModeData.module || 'doc'
      }
    }

    // 处理DocModel字段 - 可能是字符串或对象
    if (lowcodeConfig && lowcodeConfig.commonModelData) {
      const docModel = lowcodeConfig.commonModelData.DocModel
      if (typeof docModel === 'string') {
        // 如果DocModel是字符串，创建一个包含基本信息的对象
        merged.commonModelData.DocModel = {
          name: docModel,
          title: docModel,
          modelCode: merged.modelCode || editModeData.modelCode || '',
          module: merged.module || editModeData.module || 'doc'
        }
      } else if (typeof docModel === 'object' && docModel !== null) {
        merged.commonModelData.DocModel = { ...docModel }
      }
      
      // 同步其他commonModelData字段
      if (lowcodeConfig.commonModelData.modelCode) {
        merged.commonModelData.modelCode = lowcodeConfig.commonModelData.modelCode
      }
      if (lowcodeConfig.commonModelData.module) {
        merged.commonModelData.module = lowcodeConfig.commonModelData.module
      }
      if (lowcodeConfig.commonModelData.moduleName) {
        merged.commonModelData.moduleName = lowcodeConfig.commonModelData.moduleName
      }
    }

    // 确保DocModel至少是一个空对象
    if (!merged.commonModelData.DocModel || typeof merged.commonModelData.DocModel !== 'object') {
      merged.commonModelData.DocModel = {
        name: merged.commonModelData.DocModel || editModeData.function_name || '未命名',
        title: merged.commonModelData.DocModel || editModeData.function_name || '未命名',
        modelCode: merged.modelCode || editModeData.modelCode || '',
        module: merged.module || editModeData.module || 'doc'
      }
    }

    return merged
  }

  /**
   * 创建新配置
   * @param {Object} options - 配置选项
   * @returns {Object} 新配置对象
   */
  static createNewConfig(options = {}) {
    const {
      configType = 'form',
      modelCode = '',
      docModel = '',
      module = 'doc',
      routerUrl = '',
      functionName = '',
      description = ''
    } = options

    // 基于统一配置模板创建新配置
    const newConfig = JSON.parse(JSON.stringify(UNIFIED_LOWCODE_CONFIG))

    // 设置基础信息
    newConfig.metadata.id = `config_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    newConfig.metadata.name = functionName || `新建${configType}配置`
    newConfig.metadata.description = description || `自动生成的${configType}配置`
    newConfig.metadata.category = configType
    newConfig.metadata.createTime = new Date().toISOString()
    newConfig.metadata.updateTime = new Date().toISOString()

    // 设置核心字段
    newConfig.modelCode = modelCode
    newConfig.docModel = docModel
    newConfig.module = module
    newConfig.routerUrl = routerUrl

    // 设置路由数据
    newConfig.routeData = {
      function_name: functionName,
      router_url: routerUrl,
      description: description,
      category: configType,
      tags: [],
      supplier_flag: '2',
      module: module,
      type: 1
    }

    // 确保commonModelData存在
    newConfig.commonModelData = {
      modelCode: modelCode,
      DocModel: typeof docModel === 'string' ? {} : (docModel || {}),
      module: module
    }

    // 根据配置类型设置默认配置
    switch (configType) {
      case 'form':
      case 'oak-detail':
        if (newConfig.formConfig) {
          newConfig.formConfig.modelCode = modelCode
          newConfig.formConfig.docModel = docModel
          newConfig.formConfig.module = module
        }
        break
      case 'list':
      case 'oak-list':
        if (newConfig.tableConfig) {
          newConfig.tableConfig.modelCode = modelCode
          newConfig.tableConfig.docModel = docModel
          newConfig.tableConfig.module = module
        }
        break
      case 'multi-tab-list':
      case 'multi-tab':
        if (newConfig.multiTabConfig) {
          newConfig.multiTabConfig.modelCode = modelCode
          newConfig.multiTabConfig.docModel = docModel
          newConfig.multiTabConfig.module = module
        }
        break
      case 'oak-simple':
      case 'oak-compatible':
        // Oak简单配置，主要依赖commonModelData
        break
    }

    return newConfig
  }

  /**
   * 解析lowcode_json字符串
   * @param {string} lowcodeJsonString - lowcode_json字符串
   * @returns {Object} 解析后的配置对象
   */
  static parseLowcodeJson(lowcodeJsonString) {
    if (!lowcodeJsonString || typeof lowcodeJsonString !== 'string') {
      console.warn('parseLowcodeJson: 输入不是有效的字符串')
      return null
    }

    try {
      const parsed = JSON.parse(lowcodeJsonString)
      console.log('[ConfigMerger] lowcode_json解析成功:', parsed)
      
      // 验证并修复解析后的配置
      return this.validateAndFixConfig(parsed)
    } catch (error) {
      console.error('[ConfigMerger] lowcode_json解析失败:', error)
      return null
    }
  }

  /**
   * 验证并修复配置
   * @param {Object} config - 配置对象
   * @returns {Object} 修复后的配置
   */
  static validateAndFixConfig(config) {
    if (!config || typeof config !== 'object') {
      return this.createNewConfig()
    }

    const fixed = JSON.parse(JSON.stringify(config))

    // 确保必要的字段存在
    if (!fixed.metadata) {
      fixed.metadata = {
        id: `config_${Date.now()}`,
        name: '未命名配置',
        version: '1.5.0',
        category: 'form',
        createTime: new Date().toISOString()
      }
    }

    // 确保commonModelData存在
    if (!fixed.commonModelData) {
      fixed.commonModelData = {
        modelCode: fixed.modelCode || '',
        DocModel: fixed.docModel || fixed.DocModel || {},
        module: fixed.module || 'doc'
      }
    }

    // 确保DocModel是对象
    if (typeof fixed.commonModelData.DocModel === 'string') {
      try {
        fixed.commonModelData.DocModel = JSON.parse(fixed.commonModelData.DocModel)
      } catch (error) {
        // 如果解析失败，将字符串转换为对象格式
        const docModelName = fixed.commonModelData.DocModel
        fixed.commonModelData.DocModel = {
          name: docModelName,
          title: docModelName,
          modelCode: fixed.modelCode || '',
          module: fixed.module || 'doc'
        }
      }
    }

    // 确保DocModel至少是一个空对象
    if (!fixed.commonModelData.DocModel || typeof fixed.commonModelData.DocModel !== 'object') {
      fixed.commonModelData.DocModel = {
        name: '未命名模型',
        title: '未命名模型',
        modelCode: fixed.modelCode || '',
        module: fixed.module || 'doc'
      }
    }

    return fixed
  }
}

export default {
  UNIFIED_LOWCODE_CONFIG,
  ConfigValidator,
  ConfigConverter,
  ConfigMerger
}
