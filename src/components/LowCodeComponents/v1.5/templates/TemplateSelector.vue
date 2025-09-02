<template>
  <div class="template-selector">
    <!-- 标题区域 -->
    <div class="selector-header">
      <h2>选择配置模板</h2>
      <p class="subtitle">选择一个模板开始创建您的配置，或从空白配置开始</p>
    </div>

    <!-- 模板网格 -->
    <div class="template-grid">
      <!-- 表单模板 -->
      <div 
        class="template-card"
        :class="{ 'selected': selectedType === 'form' }"
        @click="handleTemplateSelect('form')"
      >
        <div class="card-icon">
          <i class="el-icon-document"></i>
        </div>
        <div class="card-content">
          <h3>表单配置</h3>
          <p>创建数据录入表单，支持各种表单控件和验证规则</p>
          <div class="card-features">
            <span class="feature-tag">表单验证</span>
            <span class="feature-tag">动态字段</span>
            <span class="feature-tag">布局控制</span>
          </div>
        </div>
        <div class="card-action">
          <el-button type="primary" size="small">选择此模板</el-button>
        </div>
      </div>

      <!-- 列表模板 -->
      <div 
        class="template-card"
        :class="{ 'selected': selectedType === 'list' }"
        @click="handleTemplateSelect('list')"
      >
        <div class="card-icon">
          <i class="el-icon-list"></i>
        </div>
        <div class="card-content">
          <h3>列表配置</h3>
          <p>创建数据展示列表，支持分页、排序和筛选功能</p>
          <div class="card-features">
            <span class="feature-tag">数据分页</span>
            <span class="feature-tag">排序筛选</span>
            <span class="feature-tag">批量操作</span>
          </div>
        </div>
        <div class="card-action">
          <el-button type="primary" size="small">选择此模板</el-button>
        </div>
      </div>

      <!-- 多页签模板 -->
      <div 
        class="template-card"
        :class="{ 'selected': selectedType === 'multiTab' }"
        @click="handleTemplateSelect('multiTab')"
      >
        <div class="card-icon">
          <i class="el-icon-files"></i>
        </div>
        <div class="card-content">
          <h3>多页签配置</h3>
          <p>创建多页签布局，组合多个页面形成完整功能</p>
          <div class="card-features">
            <span class="feature-tag">页签管理</span>
            <span class="feature-tag">组合布局</span>
            <span class="feature-tag">联动交互</span>
          </div>
        </div>
        <div class="card-action">
          <el-button type="primary" size="small">选择此模板</el-button>
        </div>
      </div>

      <!-- 空白模板 -->
      <div 
        class="template-card blank-template"
        :class="{ 'selected': selectedType === 'blank' }"
        @click="handleTemplateSelect('blank')"
      >
        <div class="card-icon">
          <i class="el-icon-plus"></i>
        </div>
        <div class="card-content">
          <h3>空白配置</h3>
          <p>从零开始创建自定义配置，完全自由定制</p>
          <div class="card-features">
            <span class="feature-tag">完全自定义</span>
            <span class="feature-tag">灵活配置</span>
          </div>
        </div>
        <div class="card-action">
          <el-button size="small">创建空白配置</el-button>
        </div>
      </div>
    </div>

    <!-- 最近使用的模板 -->
    <div v-if="recentTemplates.length > 0" class="recent-templates">
      <h3>最近使用的模板</h3>
      <div class="recent-list">
        <div 
          v-for="template in recentTemplates" 
          :key="template.id"
          class="recent-item"
          @click="handleRecentSelect(template)"
        >
          <i :class="getTemplateIcon(template.type)"></i>
          <span class="template-name">{{ template.name }}</span>
          <span class="template-time">{{ formatTime(template.usedAt) }}</span>
        </div>
      </div>
    </div>

    <!-- 导入配置 -->
    <div class="import-section">
      <el-divider>或者</el-divider>
      <el-upload
        class="config-upload"
        drag
        :auto-upload="false"
        :on-change="handleFileImport"
        accept=".json"
      >
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">
          将 JSON 配置文件拖到此处，或<em>点击上传</em>
        </div>
        <div slot="tip" class="el-upload__tip">只支持 .json 格式的配置文件</div>
      </el-upload>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TemplateSelector',
  data() {
    return {
      selectedType: null,
      recentTemplates: []
    }
  },
  
  mounted() {
    this.loadRecentTemplates()
  },
  
  methods: {
    // 获取模板默认配置
    getTemplateConfig(type) {
      const templates = {
        form: {
          metadata: {
            type: 'form',
            name: '新建表单',
            description: '数据录入表单配置',
            version: 1,
            createdAt: new Date().toISOString()
          },
          formConfig: {
            fields: [
              {
                key: 'name',
                label: '姓名',
                type: 'input',
                required: true,
                placeholder: '请输入姓名'
              },
              {
                key: 'email',
                label: '邮箱',
                type: 'input',
                inputType: 'email',
                required: true,
                placeholder: '请输入邮箱地址',
                rules: [
                  { type: 'email', message: '请输入正确的邮箱格式' }
                ]
              }
            ],
            layout: 'vertical',
            labelWidth: '100px',
            submitButton: {
              text: '提交',
              type: 'primary'
            },
            resetButton: {
              text: '重置',
              show: true
            }
          }
        },
        list: {
          metadata: {
            type: 'list',
            name: '新建列表',
            description: '数据展示列表配置',
            version: 1,
            createdAt: new Date().toISOString()
          },
          tableConfig: {
            columns: [
              {
                prop: 'id',
                label: 'ID',
                width: 80,
                fixed: 'left'
              },
              {
                prop: 'name',
                label: '名称',
                minWidth: 120
              },
              {
                prop: 'status',
                label: '状态',
                width: 100,
                formatter: 'status'
              },
              {
                prop: 'createdAt',
                label: '创建时间',
                width: 180,
                formatter: 'datetime'
              }
            ],
            pagination: true,
            pageSize: 20,
            showSelection: true,
            showIndex: true,
            stripe: true,
            border: true
          },
          searchConfig: {
            fields: [
              {
                key: 'keyword',
                label: '关键词',
                type: 'input',
                placeholder: '请输入关键词'
              }
            ]
          }
        },
        multiTab: {
          metadata: {
            type: 'multiTab',
            name: '新建多页签',
            description: '多页签布局配置',
            version: 1,
            createdAt: new Date().toISOString()
          },
          tabs: [
            {
              name: 'basic',
              label: '基本信息',
              type: 'form',
              config: {
                formConfig: {
                  fields: []
                }
              }
            },
            {
              name: 'detail',
              label: '详细信息',
              type: 'form',
              config: {
                formConfig: {
                  fields: []
                }
              }
            }
          ],
          tabPosition: 'top',
          tabType: 'card'
        },
        blank: {
          metadata: {
            type: 'custom',
            name: '新建配置',
            description: '自定义配置',
            version: 1,
            createdAt: new Date().toISOString()
          }
        }
      }
      
      return templates[type] || templates.blank
    },
    
    // 处理模板选择
    handleTemplateSelect(type) {
      this.selectedType = type
      
      // 延迟发送事件，让选中动画显示
      setTimeout(() => {
        const template = {
          type,
          config: this.getTemplateConfig(type)
        }
        
        // 保存到最近使用
        this.saveToRecent(type, template.config.metadata.name)
        
        this.$emit('select', template)
      }, 200)
    },
    
    // 处理最近模板选择
    handleRecentSelect(template) {
      this.handleTemplateSelect(template.type)
    },
    
    // 处理文件导入
    handleFileImport(file) {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        try {
          const config = JSON.parse(e.target.result)
          
          // 验证配置格式
          if (!config.metadata || !config.metadata.type) {
            throw new Error('配置文件格式不正确')
          }
          
          this.$emit('select', {
            type: config.metadata.type || 'custom',
            config: config
          })
          
          this.$message.success('配置文件导入成功')
        } catch (error) {
          this.$message.error('配置文件解析失败: ' + error.message)
        }
      }
      
      reader.readAsText(file.raw)
    },
    
    // 获取模板图标
    getTemplateIcon(type) {
      const iconMap = {
        form: 'el-icon-document',
        list: 'el-icon-list',
        multiTab: 'el-icon-files',
        custom: 'el-icon-plus'
      }
      return iconMap[type] || 'el-icon-document'
    },
    
    // 保存到最近使用
    saveToRecent(type, name) {
      const recent = JSON.parse(localStorage.getItem('lowcode_recent_templates') || '[]')
      
      // 移除已存在的相同类型
      const filtered = recent.filter(item => item.type !== type)
      
      // 添加到开头
      filtered.unshift({
        id: `${type}_${Date.now()}`,
        type,
        name,
        usedAt: new Date().toISOString()
      })
      
      // 只保留最近5个
      const saved = filtered.slice(0, 5)
      localStorage.setItem('lowcode_recent_templates', JSON.stringify(saved))
    },
    
    // 加载最近使用的模板
    loadRecentTemplates() {
      const recent = JSON.parse(localStorage.getItem('lowcode_recent_templates') || '[]')
      this.recentTemplates = recent
    },
    
    // 格式化时间
    formatTime(time) {
      const date = new Date(time)
      const now = new Date()
      const diff = now - date
      
      if (diff < 60000) return '刚刚'
      if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`
      if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`
      if (diff < 604800000) return `${Math.floor(diff / 86400000)} 天前`
      
      return date.toLocaleDateString('zh-CN')
    }
  }
}
</script>

<style scoped>
.template-selector {
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

/* 头部样式 */
.selector-header {
  text-align: center;
  margin-bottom: 48px;
}

.selector-header h2 {
  margin: 0 0 12px;
  font-size: 28px;
  font-weight: 500;
  color: #303133;
}

.subtitle {
  margin: 0;
  font-size: 16px;
  color: #606266;
}

/* 模板网格 */
.template-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 48px;
}

/* 模板卡片 */
.template-card {
  background: white;
  border: 2px solid #e4e7ed;
  border-radius: 8px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.template-card:hover {
  border-color: #409eff;
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.1);
  transform: translateY(-2px);
}

.template-card.selected {
  border-color: #409eff;
  background: #f0f9ff;
}

.template-card.selected::after {
  content: '✓';
  position: absolute;
  top: 12px;
  right: 12px;
  width: 24px;
  height: 24px;
  background: #409eff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.blank-template {
  border-style: dashed;
}

/* 卡片内容 */
.card-icon {
  font-size: 48px;
  color: #409eff;
  margin-bottom: 16px;
  text-align: center;
}

.card-content h3 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 500;
  color: #303133;
}

.card-content p {
  margin: 0 0 16px;
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
}

.card-features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.feature-tag {
  padding: 2px 8px;
  background: #f0f2f5;
  color: #606266;
  font-size: 12px;
  border-radius: 3px;
}

.card-action {
  text-align: center;
}

/* 最近使用 */
.recent-templates {
  margin-bottom: 48px;
}

.recent-templates h3 {
  margin: 0 0 16px;
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.recent-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: white;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.recent-item:hover {
  border-color: #409eff;
  background: #f0f9ff;
}

.recent-item i {
  font-size: 18px;
  color: #409eff;
  margin-right: 12px;
}

.template-name {
  flex: 1;
  font-size: 14px;
  color: #303133;
}

.template-time {
  font-size: 12px;
  color: #909399;
}

/* 导入区域 */
.import-section {
  text-align: center;
}

.config-upload {
  max-width: 500px;
  margin: 0 auto;
}

.config-upload /deep/ .el-upload-dragger {
  padding: 40px;
}

.config-upload /deep/ .el-icon-upload {
  font-size: 48px;
  color: #c0c4cc;
  margin-bottom: 16px;
}

/* 响应式 */
@media (max-width: 768px) {
  .template-selector {
    padding: 16px;
  }
  
  .template-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .selector-header {
    margin-bottom: 32px;
  }
}
</style>