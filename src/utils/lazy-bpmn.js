/**
 * BPMN.js 懒加载工具
 * 减少初始内存占用，按需加载 BPMN.js 及相关插件
 */

let bpmnModules = {}
let isLoading = {}
let loadPromises = {}

/**
 * 懒加载 BPMN.js 核心模块
 * @returns {Promise} BPMN.js 模块
 */
export function loadBpmnJs() {
  if (bpmnModules.core) {
    return Promise.resolve(bpmnModules.core)
  }
  
  if (isLoading.core) {
    return loadPromises.core
  }
  
  isLoading.core = true
  console.log('🔄 正在加载 BPMN.js 核心模块...')
  
  loadPromises.core = import(/* webpackChunkName: "bpmn-js" */ 'bpmn-js')
    .then(module => {
      bpmnModules.core = module
      console.log('✅ BPMN.js 核心模块加载完成')
      return module
    })
    .catch(error => {
      console.error('❌ BPMN.js 加载失败:', error)
      isLoading.core = false
      throw error
    })
    .finally(() => {
      isLoading.core = false
    })
  
  return loadPromises.core
}

/**
 * 懒加载 BPMN.js 属性面板
 * @returns {Promise} 属性面板模块
 */
export function loadBpmnPropertiesPanel() {
  if (bpmnModules.propertiesPanel) {
    return Promise.resolve(bpmnModules.propertiesPanel)
  }
  
  if (isLoading.propertiesPanel) {
    return loadPromises.propertiesPanel
  }
  
  isLoading.propertiesPanel = true
  console.log('🔄 正在加载 BPMN.js 属性面板...')
  
  loadPromises.propertiesPanel = import(/* webpackChunkName: "bpmn-properties-panel" */ 'bpmn-js-properties-panel')
    .then(module => {
      bpmnModules.propertiesPanel = module
      console.log('✅ BPMN.js 属性面板加载完成')
      return module
    })
    .catch(error => {
      console.error('❌ BPMN.js 属性面板加载失败:', error)
      isLoading.propertiesPanel = false
      throw error
    })
    .finally(() => {
      isLoading.propertiesPanel = false
    })
  
  return loadPromises.propertiesPanel
}

/**
 * 懒加载 BPMN Lint
 * @returns {Promise} BPMN Lint 模块
 */
export function loadBpmnLint() {
  if (bpmnModules.lint) {
    return Promise.resolve(bpmnModules.lint)
  }
  
  if (isLoading.lint) {
    return loadPromises.lint
  }
  
  isLoading.lint = true
  console.log('🔄 正在加载 BPMN Lint...')
  
  loadPromises.lint = import(/* webpackChunkName: "bpmn-js-bpmnlint" */ 'bpmn-js-bpmnlint')
    .then(module => {
      bpmnModules.lint = module
      console.log('✅ BPMN Lint 加载完成')
      return module
    })
    .catch(error => {
      console.error('❌ BPMN Lint 加载失败:', error)
      isLoading.lint = false
      throw error
    })
    .finally(() => {
      isLoading.lint = false
    })
  
  return loadPromises.lint
}

/**
 * 懒加载完整的 BPMN 模块集合
 * @returns {Promise} 所有 BPMN 模块
 */
export function loadFullBpmn() {
  return Promise.all([
    loadBpmnJs(),
    loadBpmnPropertiesPanel(),
    loadBpmnLint()
  ]).then(([core, propertiesPanel, lint]) => {
    console.log('✅ 完整 BPMN 模块集合加载完成')
    return {
      BpmnJS: core.default,
      PropertiesPanel: propertiesPanel,
      BpmnLint: lint
    }
  })
}

/**
 * 创建 BPMN 编辑器的 Vue 异步组件
 * @param {Object} options 编辑器配置选项
 * @returns {Object} Vue 异步组件
 */
export function createAsyncBpmnEditor(options = {}) {
  return {
    component: () => loadFullBpmn().then(() => 
      import(/* webpackChunkName: "bpmn-editor" */ '@/components/DiagramManager/bpmnxml.vue')
    ),
    loading: {
      template: `
        <div class="bpmn-loading" style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 400px;
          background: #f5f5f5;
          border: 1px dashed #ddd;
        ">
          <div>
            <i class="el-icon-loading" style="font-size: 24px; color: #409EFF;"></i>
            <p style="margin: 10px 0 0 0; color: #666;">🔄 正在加载流程编辑器...</p>
          </div>
        </div>
      `
    },
    error: {
      template: `
        <div class="bpmn-error" style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 400px;
          background: #fff2f0;
          border: 1px solid #ffccc7;
          color: #ff4d4f;
        ">
          <div>
            <i class="el-icon-warning" style="font-size: 24px;"></i>
            <p style="margin: 10px 0 0 0;">❌ 流程编辑器加载失败，请刷新重试</p>
          </div>
        </div>
      `
    },
    delay: 200,
    timeout: 15000
  }
}

/**
 * 预加载 BPMN 模块 (在空闲时间)
 */
export function preloadBpmn() {
  if (typeof window !== 'undefined' && window.requestIdleCallback) {
    window.requestIdleCallback(() => {
      console.log('⚡ 预加载 BPMN.js 模块...')
      loadBpmnJs()
    }, { timeout: 10000 })
  }
}

/**
 * 清理 BPMN 模块缓存 (用于内存优化)
 */
export function clearBpmnCache() {
  console.log('🧹 清理 BPMN 模块缓存...')
  bpmnModules = {}
  isLoading = {}
  loadPromises = {}
  
  // 触发垃圾回收 (如果可用)
  if (typeof window !== 'undefined' && window.gc) {
    window.gc()
  }
}

export default {
  loadBpmnJs,
  loadBpmnPropertiesPanel,
  loadBpmnLint,
  loadFullBpmn,
  createAsyncBpmnEditor,
  preloadBpmn,
  clearBpmnCache
}