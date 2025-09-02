<template>
  <div class="config-editor">
    <!-- 模板选择器 (新建模式) -->
    <TemplateSelector 
      v-if="computedIsNew && !selectedTemplate"
      @select="handleTemplateSelect"
    />
    
    <!-- 编辑器主界面 -->
    <template v-else>
      <!-- 头部 -->
      <div class="editor-header">
        <div class="header-left">
          <h2>{{ computedIsNew ? '新建配置' : '编辑配置' }}</h2>
          <el-tag v-if="configType" type="info">{{ configTypeLabel }}</el-tag>
        </div>
        <div class="header-actions">
          <el-button v-if="computedIsNew && selectedTemplate" @click="selectedTemplate = null">
            <i class="el-icon-arrow-left"></i> 返回选择模板
          </el-button>
          <el-button @click="handlePreviewToggle">
            <i :class="showPreview ? 'el-icon-view' : 'el-icon-hide'"></i>
            {{ showPreview ? '隐藏预览' : '显示预览' }}
          </el-button>
          <el-button 
            type="primary" 
            @click="handleSave" 
            :disabled="!hasChanges || !isValidJson"
            :loading="saving"
          >
            <i class="el-icon-check"></i>
            {{ computedIsNew ? '创建配置' : '保存修改' }}
          </el-button>
          <el-button 
            v-if="routeData && routeData.lowcode_json"
            size="mini"
            @click="debugConfigMerge"
          >
            <i class="el-icon-info"></i>
            调试合并
          </el-button>
        </div>
      </div>

    <!-- 编辑器主体 -->
    <div class="editor-body">
      <!-- JSON 编辑器面板 -->
      <div class="editor-panel" :class="{ 'full-width': !showPreview }">
        <div class="panel-header">
          <h3>JSON 配置</h3>
          <div class="panel-actions">
            <el-button size="mini" @click="formatJson" :disabled="!isValidJson">
              格式化
            </el-button>
            <el-button size="mini" @click="validateJson">
              验证
            </el-button>
          </div>
        </div>
        
        <div class="editor-wrapper">
          <codemirror
            ref="jsonEditor"
            :value="configJson"
            :options="editorOptions"
            @input="handleJsonChange"
          />
        </div>
        
        <!-- 错误提示 -->
        <div v-if="!isValidJson && validationError" class="error-message">
          <i class="el-icon-warning"></i> {{ validationError }}
        </div>
      </div>

      <!-- 预览面板 -->
      <div v-if="showPreview" class="preview-panel">
        <div class="panel-header">
          <h3>实时预览</h3>
          <el-button size="mini" @click="refreshPreview">
            <i class="el-icon-refresh"></i> 刷新
          </el-button>
        </div>
        
        <div class="preview-wrapper">
          <LowCodePreview
            v-if="isValidJson && parsedConfig"
            :config="parsedConfig"
            :configType="configType || 'oak-list'"
            :mode="previewMode"
            @error="handlePreviewError"
          />
          <div v-else class="preview-empty">
            <i class="el-icon-warning-outline"></i>
            <p>配置格式错误，无法预览</p>
          </div>
        </div>
      </div>
    </div>

      <!-- 底部信息栏 -->
      <div class="editor-footer">
        <div class="footer-left">
          <span v-if="lastSaved" class="save-info">
            <i class="el-icon-time"></i> 最后保存: {{ formatTime(lastSaved) }}
          </span>
          <span v-if="hasChanges" class="unsaved-indicator">
            <i class="el-icon-warning"></i> 有未保存的修改
          </span>
        </div>
        <div class="footer-right">
          <span class="json-status" :class="{ valid: isValidJson, invalid: !isValidJson }">
            <i :class="isValidJson ? 'el-icon-success' : 'el-icon-error'"></i>
            {{ isValidJson ? 'JSON 格式正确' : 'JSON 格式错误' }}
          </span>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { codemirror } from 'vue-codemirror'
import 'codemirror/lib/codemirror.css'
import 'codemirror/theme/monokai.css'
import 'codemirror/mode/javascript/javascript'
import 'codemirror/addon/edit/closebrackets'
import 'codemirror/addon/edit/matchbrackets'
import 'codemirror/addon/selection/active-line'
import 'codemirror/addon/fold/foldcode'
import 'codemirror/addon/fold/foldgutter'
import 'codemirror/addon/fold/brace-fold'
import 'codemirror/addon/fold/foldgutter.css'

import LowCodePreview from '@/components/LowCodeComponents/v1.5/preview/LowCodePreview.vue'
import { unifiedDataManager } from '@/utils/lowcode/core/UnifiedDataManager.js'
import { DefaultConfigTemplates } from '@/utils/lowcode'
import { ConfigMerger } from '@/utils/lowcode'
import TemplateSelector from '../templates/TemplateSelector.vue'

// 简单的防抖函数实现
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export default {
  name: 'ConfigEditor',
  components: {
    codemirror,
    LowCodePreview,
    TemplateSelector
  },
  props: {
    configId: {
      type: String,
      default: null
    },
    initialConfig: {
      type: Object,
      default: null
    },
    template: {
      type: Object,
      default: null
    },
    isNew: {
      type: Boolean,
      default: false
    },
    showBackButton: {
      type: Boolean,
      default: true
    },
    // 路由模式支持
    routeData: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      // 状态
      configJson: '{}',
      originalJson: '{}',
      hasChanges: false,
      isValidJson: true,
      validationError: null,
      saving: false,
      lastSaved: null,
      
      // 模板选择
      selectedTemplate: null,
      
      // 预览
      showPreview: true,
      previewMode: 'default',
      
      // 草稿
      draftTimer: null,
      draftKey: '',
      
      // 编辑器配置
      editorOptions: {
        tabSize: 2,
        mode: 'application/json',
        theme: 'monokai',
        lineNumbers: true,
        line: true,
        lineWrapping: true,
        matchBrackets: true,
        autoCloseBrackets: true,
        styleActiveLine: true,
        foldGutter: true,
        gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter']
      }
    }
  },
  computed: {
    parsedConfig() {
      try {
        return JSON.parse(this.configJson)
      } catch (e) {
        return null
      }
    },
    configType() {
      return (this.parsedConfig && this.parsedConfig.metadata && this.parsedConfig.metadata.category) || '';
    },
    configTypeLabel() {
      const typeMap = {
        'oak-list': '列表配置',
        'oak-detail': '详情配置',
        'multi-tab': '多Tab配置'
      }
      return typeMap[this.configType] || this.configType
    },
    routeName() {
      return (this.routeData && this.routeData.function_name) || (this.$route && this.$route.name) || '配置';
    },
    routeUrl() {
      return (this.routeData && this.routeData.router_url) || (this.$route && this.$route.path) || '/';
    },
    // 计算属性：是否为新建模式
    computedIsNew() {
      // 如果显式设置了isNew prop，使用它
      if (this.isNew !== undefined) {
        return this.isNew
      }
      // 否则根据是否有配置ID判断
      return !this.configId && !this.initialConfig && !(this.routeData && this.routeData.lowcode_json);
    },
    // 计算属性：配置ID
    computedConfigId() {
      return this.configId || (this.routeData && this.routeData.id) || (this.routeData && this.routeData.lowcode_json && this.routeData.lowcode_json.id) || null;
    },
    // 计算属性：配置是否有效
    isConfigValid() {
      return this.isValidJson && this.parsedConfig !== null
    },
    // 计算属性：安全的配置类型
    safeConfigType() {
      return this.configType || 'oak-list'
    }
  },
  watch: {
    initialConfig: {
      handler(val) {
        if (val && !this.hasChanges) {
          this.loadConfig(val)
        }
      },
      immediate: true
    },
    template: {
      handler(val) {
        if (val && this.isNew) {
          this.loadTemplate(val)
        }
      },
      immediate: true
    }
  },
  created() {
    // 初始化数据管理器
    unifiedDataManager.init()
    
    // 设置草稿key
    this.draftKey = `config_draft_${this.computedConfigId || 'new'}_${Date.now()}`
    
    // 创建防抖版本的JSON处理函数
    this.debouncedJsonChange = debounce((value) => {
      this.validateJson()
    }, 300)
  },
  mounted() {
    // 如果是路由模式，尝试加载配置
    if (this.routeData && !this.initialConfig) {
      this.loadRouteConfig()
    } else if (this.computedConfigId && !this.initialConfig) {
      // 如果有配置ID但没有初始配置，尝试加载
      this.loadExistingConfig()
    }
    
    // 检查草稿
    this.checkDraft()
    
    // 启动自动保存草稿
    this.startAutoDraft()
  },
  beforeDestroy() {
    // 清理定时器
    if (this.draftTimer) {
      clearInterval(this.draftTimer)
    }
    // 保存最后的草稿
    this.saveDraft()
  },
  methods: {
    // 加载配置
    loadConfig(config) {
      this.configJson = JSON.stringify(config, null, 2)
      this.originalJson = this.configJson
      this.hasChanges = false
      this.validateJson()
    },
    
    // 加载模板
    loadTemplate(templateConfig) {
      let config = null
      
      // 如果传入的是模板对象
      if (templateConfig && typeof templateConfig === 'object') {
        config = templateConfig
      } else if (this.template) {
        // 兼容旧的prop传入方式
        switch (this.template.key) {
          case 'multi-tab':
            config = DefaultConfigTemplates.getMultiTabConfig()
            break
          case 'oak-list':
            config = DefaultConfigTemplates.getOakListConfig()
            break
          case 'oak-detail':
            config = DefaultConfigTemplates.getOakDetailConfig()
            break
          default:
            config = {
              metadata: {
                id: this.generateConfigId(),
                name: this.template.name || '新配置',
                category: this.template.key,
                version: '1.0.0',
                createTime: new Date().toISOString(),
                updateTime: new Date().toISOString()
              },
              configVersion: '1.5'
            }
        }
      }
      
      // 如果是路由模式，合并路由数据
      if (this.routeData && config) {
        config.routeData = {
          ...config.routeData,
          ...this.routeData
        }
        config.metadata.name = this.routeName
      }
      
      this.loadConfig(config)
    },
    
    // 加载路由配置
    async loadRouteConfig() {
      try {
        // 如果routeData中包含lowcode_json字符串，直接使用ConfigMerger处理
        if (this.routeData && this.routeData.lowcode_json) {
          const mergedConfig = ConfigMerger.mergeEditModeConfig(this.routeData)
          if (mergedConfig) {
            this.loadConfig(mergedConfig)
            this.lastSaved = new Date((mergedConfig.metadata && mergedConfig.metadata.updateTime))
            return
          }
        }
        
        // 否则通过API获取配置
        const config = await unifiedDataManager.getConfigByRoute(
          this.routeUrl,
          this.routeData
        )
        if (config) {
          this.loadConfig(config)
          this.lastSaved = new Date((config.metadata && config.metadata.updateTime))
        } else {
          // 创建新配置
          this.createNewRouteConfig()
        }
      } catch (error) {
        console.error('加载路由配置失败:', error)
        this.createNewRouteConfig()
      }
    },
    
    // 创建新的路由配置
    createNewRouteConfig() {
      // 使用ConfigMerger创建新配置，确保结构完整
      const options = {
        configType: 'oak-simple', // 根据你的数据使用oak-simple
        modelCode: (this.routeData && this.routeData.modelCode) || '',
        docModel: (this.routeData && this.routeData.docModel) || '',
        module: (this.routeData && this.routeData.module) || 'doc',
        routerUrl: (this.routeData && this.routeData.router_url) || this.routeUrl,
        functionName: (this.routeData && this.routeData.function_name) || '',
        description: (this.routeData && this.routeData.description) || ''
      }
      const config = ConfigMerger.createNewConfig(options)
      this.loadConfig(config)
      this.hasChanges = true
    },
    
    // 处理JSON变化
    handleJsonChange(value) {
      this.configJson = value
      this.hasChanges = (value !== this.originalJson)
      // 使用防抖版本的验证，避免频繁解析
      this.debouncedJsonChange(value)
    },
    
    // 验证JSON
    validateJson() {
      try {
        const parsed = JSON.parse(this.configJson)
        this.isValidJson = true
        this.validationError = null
        
        // 基本结构验证
        if (!parsed.metadata) {
          this.validationError = '缺少 metadata 字段'
          this.isValidJson = false
        }
      } catch (e) {
        this.isValidJson = false
        this.validationError = e.message
      }
    },
    
    // 格式化JSON
    formatJson() {
      if (!this.isValidJson) {
        this.$message.warning('JSON格式错误，无法格式化')
        return
      }
      
      try {
        const parsed = JSON.parse(this.configJson)
        this.configJson = JSON.stringify(parsed, null, 2)
        this.$message.success('格式化成功')
      } catch (e) {
        this.$message.error('格式化失败: ' + e.message)
      }
    },
    
    // 保存配置
    async handleSave() {
      if (!this.isValidJson) {
        this.$message.error('请先修复JSON格式错误')
        return
      }
      
      this.saving = true
      try {
        const config = JSON.parse(this.configJson)
        
        // 更新时间戳
        config.metadata = {
          ...config.metadata,
          updateTime: new Date().toISOString()
        }
        
        // 构建包含router_url的routeData
        const saveRouteData = this.routeData ? {
          ...this.routeData,
          router_url: this.routeUrl
        } : {
          router_url: this.routeUrl
        }
        
        if (this.computedIsNew) {
          // 新建配置 - 传入包含router_url的routeData避免重复保存
          const configId = await unifiedDataManager.createConfig(config, saveRouteData)
          if (configId) {
            this.$message.success('配置创建成功')
            this.$emit('save', { ...config, id: configId })
            // 清除草稿
            this.clearDraft()
          } else {
            this.$message.error('配置创建失败，请重试')
          }
        } else {
          // 更新配置 - 传入包含router_url的routeData避免重复保存
          const success = await unifiedDataManager.updateConfig(this.computedConfigId, config, saveRouteData)
          if (success) {
            this.$message.success('配置保存成功')
            this.originalJson = this.configJson
            this.hasChanges = false
            this.lastSaved = new Date()
            this.$emit('save', config)
            // 清除草稿
            this.clearDraft()
          } else {
            this.$message.error('配置保存失败，请重试')
          }
        }
        
        // 注释掉重复的保存调用，因为createConfig和updateConfig已经处理了routeData
        // if (this.routeData) {
        //   await unifiedDataManager.saveConfigForRoute(
        //     this.routeUrl,
        //     config,
        //     this.routeData
        //   )
        // }
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败: ' + error.message)
      } finally {
        this.saving = false
      }
    },
    
    // 切换预览
    handlePreviewToggle() {
      this.showPreview = !this.showPreview
    },
    
    // 刷新预览
    refreshPreview() {
      // 触发预览组件刷新
      this.$message.info('预览已刷新')
    },
    
    // 处理预览错误
    handlePreviewError(error) {
      console.error('预览错误:', error)
      this.$message.warning('预览渲染出错')
    },
    
    // 草稿功能
    startAutoDraft() {
      this.draftTimer = setInterval(() => {
        if (this.hasChanges && this.isValidJson) {
          this.saveDraft()
        }
      }, 30000) // 30秒自动保存
    },
    
    saveDraft() {
      try {
        const draft = {
          configJson: this.configJson,
          timestamp: new Date().toISOString(),
          configId: this.computedConfigId,
          isNew: this.computedIsNew
        }
        localStorage.setItem(this.draftKey, JSON.stringify(draft))
        console.log('[ConfigEditor] 草稿已保存')
      } catch (e) {
        console.error('[ConfigEditor] 保存草稿失败:', e)
      }
    },
    
    checkDraft() {
      try {
        const draftStr = localStorage.getItem(this.draftKey)
        if (draftStr) {
          const draft = JSON.parse(draftStr)
          const draftTime = new Date(draft.timestamp)
          const now = new Date()
          const diffHours = (now - draftTime) / (1000 * 60 * 60)
          
          // 24小时内的草稿才恢复
          if (diffHours < 24) {
            this.$confirm('检测到未保存的草稿，是否恢复？', '恢复草稿', {
              confirmButtonText: '恢复',
              cancelButtonText: '忽略',
              type: 'info'
            }).then(() => {
              this.configJson = draft.configJson
              this.hasChanges = true
              this.validateJson()
              this.$message.success('草稿已恢复')
            }).catch(() => {
              this.clearDraft()
            })
          } else {
            // 清理过期草稿
            this.clearDraft()
          }
        }
      } catch (e) {
        console.error('[ConfigEditor] 检查草稿失败:', e)
      }
    },
    
    clearDraft() {
      localStorage.removeItem(this.draftKey)
    },
    
    // 工具方法
    generateConfigId() {
      return `config_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    },
    
    formatTime(date) {
      if (!date) return ''
      return new Date(date).toLocaleString('zh-CN')
    },
    
    // 处理模板选择
    handleTemplateSelect(template) {
      this.selectedTemplate = template
      if (template && template.config) {
        this.loadTemplate(template.config)
      }
    },
    
    // 加载现有配置
    async loadExistingConfig() {
      if (this.computedConfigId) {
        try {
          const config = await unifiedDataManager.loadConfig(this.computedConfigId)
          if (config) {
            this.loadConfig(config)
            this.lastSaved = new Date((config.metadata && config.metadata.updateTime))
          } else {
            this.$message.error('配置不存在')
          }
        } catch (error) {
          this.$message.error('配置加载失败: ' + error.message)
        }
      }
    },
    
    // 调试配置合并功能
    debugConfigMerge() {
      console.log('=== 配置合并调试 ===')
      console.log('1. 原始路由数据:', this.routeData)
      
      if (this.routeData && this.routeData.lowcode_json) {
        console.log('2. lowcode_json 字符串长度:', this.routeData.lowcode_json.length)
        
        // 解析自定义配置
        const customConfig = ConfigMerger.parseLowcodeJson(this.routeData.lowcode_json)
        console.log('3. 解析后的自定义配置:', customConfig)
        
        // 合并配置
        const mergedConfig = ConfigMerger.mergeEditModeConfig(this.routeData)
        console.log('4. 合并后的配置:', mergedConfig)
        
        // 验证配置
        const validation = ConfigMerger.validateConfig(mergedConfig)
        console.log('5. 配置验证结果:', validation)
        
        this.$message.success('配置合并调试完成，请查看控制台输出')
      } else {
        console.log('2. 没有找到 lowcode_json 字段')
        this.$message.warning('当前路由数据中没有 lowcode_json 字段')
      }
      
      console.log('=== 调试结束 ===')
    }
  }
}
</script>

<style lang="scss" scoped>
.config-editor {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: white;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;

    h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 500;
      color: #303133;
    }
  }

  .header-actions {
    display: flex;
    gap: 10px;
  }
}

.editor-body {
  flex: 1;
  display: flex;
  gap: 1px;
  background: #e4e7ed;
  overflow: hidden;
}

.editor-panel,
.preview-panel {
  background: white;
  display: flex;
  flex-direction: column;
  transition: all 0.3s;
}

.editor-panel {
  flex: 1;
  min-width: 500px;

  &.full-width {
    flex: 1;
  }
}

.preview-panel {
  flex: 0 0 50%;
  max-width: 50%;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e4e7ed;
  background: #fafbfc;

  h3 {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: #606266;
  }

  .panel-actions {
    display: flex;
    gap: 8px;
  }
}

.editor-wrapper {
  flex: 1;
  overflow: hidden;

  :deep(.CodeMirror) {
    height: 100%;
    font-size: 13px;
    line-height: 1.5;
  }
}

.error-message {
  padding: 8px 16px;
  background: #fef0f0;
  color: #f56c6c;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  border-top: 1px solid #fde2e2;
}

.preview-wrapper {
  flex: 1;
  overflow: auto;
  padding: 16px;
  background: #f5f7fa;
}

.preview-empty {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;

  i {
    font-size: 48px;
    margin-bottom: 16px;
  }

  p {
    margin: 0;
    font-size: 14px;
  }
}

.editor-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 20px;
  background: white;
  border-top: 1px solid #e4e7ed;
  font-size: 12px;

  .footer-left,
  .footer-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .save-info {
    color: #909399;
  }

  .unsaved-indicator {
    color: #e6a23c;
  }

  .json-status {
    display: flex;
    align-items: center;
    gap: 4px;

    &.valid {
      color: #67c23a;
    }

    &.invalid {
      color: #f56c6c;
    }
  }
}

// 响应式调整
@media (max-width: 1200px) {
  .editor-body {
    flex-direction: column;
  }

  .editor-panel,
  .preview-panel {
    max-width: 100%;
    flex: 1;
  }

  .editor-panel {
    min-width: auto;
  }
}
</style>