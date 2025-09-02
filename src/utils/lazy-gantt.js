/**
 * DHtmlx Gantt 懒加载工具
 * 减少初始内存占用，按需加载 DHtmlx Gantt 图表库
 */

let ganttModule = null
let isLoading = false
let loadPromise = null

/**
 * 懒加载 DHtmlx Gantt
 * @returns {Promise} Gantt 模块
 */
export function loadGantt() {
  if (ganttModule) {
    return Promise.resolve(ganttModule)
  }
  
  if (isLoading) {
    return loadPromise
  }
  
  isLoading = true
  console.log('🔄 正在加载 DHtmlx Gantt...')
  
  loadPromise = import(/* webpackChunkName: "dhtmlx-gantt" */ 'dhtmlx-gantt')
    .then(module => {
      ganttModule = module
      console.log('✅ DHtmlx Gantt 加载完成')
      
      // 初始化 Gantt 基础配置
      const gantt = module.gantt
      if (gantt) {
        // 设置内存优化配置
        gantt.config.xml_date = "%Y-%m-%d %H:%i:%s"
        gantt.config.scale_unit = "day"
        gantt.config.date_scale = "%d"
        gantt.config.subscales = [
          { unit: "month", step: 1, date: "%M" }
        ]
        
        // 启用内存优化
        gantt.config.smart_rendering = true
        gantt.config.static_background = true
        gantt.config.branch_loading = true
        
        console.log('✅ Gantt 内存优化配置已应用')
      }
      
      return module
    })
    .catch(error => {
      console.error('❌ DHtmlx Gantt 加载失败:', error)
      isLoading = false
      throw error
    })
    .finally(() => {
      isLoading = false
    })
  
  return loadPromise
}

/**
 * 创建 Gantt 图表的 Vue 异步组件
 * @param {Object} options 图表配置选项
 * @returns {Object} Vue 异步组件
 */
export function createAsyncGanttComponent(options = {}) {
  return {
    component: () => loadGantt().then(module => {
      // 返回一个简单的 Gantt 包装组件
      return {
        name: 'AsyncGantt',
        props: {
          data: {
            type: Array,
            default: () => []
          },
          config: {
            type: Object,
            default: () => ({})
          }
        },
        mounted() {
          this.initGantt()
        },
        beforeDestroy() {
          this.destroyGantt()
        },
        methods: {
          initGantt() {
            const gantt = module.gantt
            
            // 合并用户配置
            Object.assign(gantt.config, this.config)
            
            // 初始化 Gantt
            gantt.init(this.$refs.ganttContainer)
            
            // 加载数据
            if (this.data && this.data.length > 0) {
              gantt.parse({ data: this.data })
            }
          },
          
          destroyGantt() {
            const gantt = module.gantt
            if (gantt && gantt.destructor) {
              gantt.destructor()
            }
          },
          
          refreshGantt() {
            const gantt = module.gantt
            if (gantt && gantt.render) {
              gantt.render()
            }
          }
        },
        watch: {
          data: {
            handler(newData) {
              const gantt = module.gantt
              if (gantt && newData) {
                gantt.clearAll()
                gantt.parse({ data: newData })
              }
            },
            deep: true
          }
        },
        template: `
          <div 
            ref="ganttContainer" 
            class="gantt-container"
            style="width: 100%; height: 400px;"
          ></div>
        `
      }
    }),
    loading: {
      template: `
        <div class="gantt-loading" style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 400px;
          background: #f9f9f9;
          border: 1px solid #e8e8e8;
        ">
          <div style="text-align: center;">
            <i class="el-icon-loading" style="font-size: 24px; color: #409EFF;"></i>
            <p style="margin: 10px 0 0 0; color: #666;">🔄 正在加载甘特图...</p>
          </div>
        </div>
      `
    },
    error: {
      template: `
        <div class="gantt-error" style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 400px;
          background: #fff2f0;
          border: 1px solid #ffccc7;
          color: #ff4d4f;
        ">
          <div style="text-align: center;">
            <i class="el-icon-warning" style="font-size: 24px;"></i>
            <p style="margin: 10px 0 0 0;">❌ 甘特图加载失败，请刷新重试</p>
          </div>
        </div>
      `
    },
    delay: 200,
    timeout: 10000
  }
}

/**
 * 预加载 Gantt 模块 (在空闲时间)
 */
export function preloadGantt() {
  if (typeof window !== 'undefined' && window.requestIdleCallback) {
    window.requestIdleCallback(() => {
      console.log('⚡ 预加载 DHtmlx Gantt...')
      loadGantt()
    }, { timeout: 8000 })
  }
}

/**
 * 清理 Gantt 模块缓存 (用于内存优化)
 */
export function clearGanttCache() {
  console.log('🧹 清理 Gantt 模块缓存...')
  
  if (ganttModule && ganttModule.gantt) {
    const gantt = ganttModule.gantt
    
    // 清理 Gantt 实例
    if (gantt.clearAll) {
      gantt.clearAll()
    }
    
    // 销毁 Gantt 实例
    if (gantt.destructor) {
      gantt.destructor()
    }
  }
  
  ganttModule = null
  isLoading = false
  loadPromise = null
  
  // 触发垃圾回收 (如果可用)
  if (typeof window !== 'undefined' && window.gc) {
    window.gc()
  }
}

/**
 * 获取 Gantt 内存使用统计
 * @returns {Object} 内存统计信息
 */
export function getGanttMemoryStats() {
  if (!ganttModule || !ganttModule.gantt) {
    return { loaded: false, memory: 0 }
  }
  
  const gantt = ganttModule.gantt
  let stats = {
    loaded: true,
    tasksCount: 0,
    linksCount: 0,
    memory: 0
  }
  
  try {
    // 获取任务和链接数量
    if (gantt.getTaskCount) {
      stats.tasksCount = gantt.getTaskCount()
    }
    if (gantt.getLinks) {
      stats.linksCount = gantt.getLinks().length
    }
    
    // 估算内存使用 (粗略计算)
    stats.memory = (stats.tasksCount * 2) + (stats.linksCount * 1) // KB
  } catch (error) {
    console.warn('获取 Gantt 统计信息失败:', error)
  }
  
  return stats
}

export default {
  loadGantt,
  createAsyncGanttComponent,
  preloadGantt,
  clearGanttCache,
  getGanttMemoryStats
}