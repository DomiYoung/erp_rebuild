/**
 * AG-Grid 懒加载工具
 * 减少初始内存占用，按需加载 AG-Grid Enterprise
 */

let agGridModule = null
let isLoading = false
let loadPromise = null

/**
 * 懒加载 AG-Grid
 * @returns {Promise} AG-Grid 模块
 */
export function loadAgGrid() {
  if (agGridModule) {
    return Promise.resolve(agGridModule)
  }
  
  if (isLoading) {
    return loadPromise
  }
  
  isLoading = true
  console.log('🔄 正在加载 AG-Grid Enterprise...')
  
  loadPromise = import(/* webpackChunkName: "ag-grid-enterprise" */ 'ag-grid-enterprise')
    .then(module => {
      agGridModule = module
      console.log('✅ AG-Grid Enterprise 加载完成')
      return module
    })
    .catch(error => {
      console.error('❌ AG-Grid Enterprise 加载失败:', error)
      isLoading = false
      throw error
    })
    .finally(() => {
      isLoading = false
    })
  
  return loadPromise
}

/**
 * 懒加载 AG-Grid Vue 组件
 * @returns {Promise} AG-Grid Vue 组件
 */
export function loadAgGridVue() {
  return Promise.all([
    import(/* webpackChunkName: "ag-grid-vue" */ 'ag-grid-vue'),
    loadAgGrid()
  ]).then(([vueModule]) => {
    console.log('✅ AG-Grid Vue 组件加载完成')
    return vueModule
  })
}

/**
 * 创建 AG-Grid 的 Vue 异步组件
 * @param {Object} options 组件配置选项
 * @returns {Object} Vue 异步组件
 */
export function createAsyncAgGridComponent(options = {}) {
  return {
    component: () => loadAgGridVue().then(module => ({
      ...module.AgGridVue,
      ...options
    })),
    loading: {
      template: '<div class="ag-grid-loading">🔄 正在加载表格组件...</div>'
    },
    error: {
      template: '<div class="ag-grid-error">❌ 表格组件加载失败，请刷新重试</div>'
    },
    delay: 200,
    timeout: 10000
  }
}

/**
 * 预加载 AG-Grid (在空闲时间)
 */
export function preloadAgGrid() {
  if (typeof window !== 'undefined' && window.requestIdleCallback) {
    window.requestIdleCallback(() => {
      console.log('⚡ 预加载 AG-Grid Enterprise...')
      loadAgGrid()
    })
  }
}

// 检查是否应该预加载
if (typeof window !== 'undefined') {
  // 如果用户在5秒内没有交互，则预加载
  let preloadTimer = setTimeout(() => {
    preloadAgGrid()
  }, 5000)
  
  // 用户交互时取消预加载定时器
  const cancelPreload = () => {
    clearTimeout(preloadTimer)
    document.removeEventListener('click', cancelPreload)
    document.removeEventListener('keydown', cancelPreload)
  }
  
  document.addEventListener('click', cancelPreload, { once: true })
  document.addEventListener('keydown', cancelPreload, { once: true })
}

export default {
  loadAgGrid,
  loadAgGridVue,
  createAsyncAgGridComponent,
  preloadAgGrid
}