<template>
  <div class="invoice-recon">
    <!-- Tab切换区域 -->
    <el-tabs v-model="activeTab" class="invoice-recon-tabs" @tab-click="handleTabClick">
      <el-tab-pane
        v-for="tab in tabs"
        :key="tab.name"
        :label="tab.label"
        :name="tab.name"
      >
        <keep-alive :include="cachedTabs">
          <component
            :is="tab.component"
            v-if="activeTab === tab.name"
            :key="tab.name"
            ref="tabContent"
            @refresh-data="handleRefreshData"
          />
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
/* eslint-disable */
import Vue from 'vue'

// 预加载核心依赖
const loadDebounce = () => import(
  /* webpackChunkName: "lodash-debounce" */
  /* webpackPreload: true */
  'lodash/debounce'
)

// 异步组件加载状态组件
const LoadingComponent = {
  render(h) {
    return h('div', {
      class: 'async-loading',
      style: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%'
      }
    }, '加载中...')
  }
}

const ErrorComponent = {
  render(h) {
    return h('div', {
      class: 'async-error',
      style: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%'
      }
    }, '加载失败')
  }
}

// 简化的异步组件加载
const BillReconTab = () => import(
  /* webpackChunkName: "invoice-recon-bill" */
  /* webpackPrefetch: true */
  './components/BillReconTab.vue'
)

const TocInvoiceRecon = () => import(
  /* webpackChunkName: "invoice-recon-toc" */
  /* webpackPrefetch: true */
  './components/TocInvoiceRecon.vue'
)

const TobInvoiceRecon = () => import(
  /* webpackChunkName: "invoice-recon-tob" */
  /* webpackPrefetch: true */
  './components/TobInvoiceRecon.vue'
)

export default {
  name: 'InvoiceRecon',
  components: {
    BillReconTab: () => ({
      component: BillReconTab(),
      loading: LoadingComponent,
      error: ErrorComponent,
      delay: 200,
      timeout: 5000
    }),
    TocInvoiceRecon: () => ({
      component: TocInvoiceRecon(),
      loading: LoadingComponent,
      error: ErrorComponent,
      delay: 200,
      timeout: 5000
    }),
    TobInvoiceRecon: () => ({
      component: TobInvoiceRecon(),
      loading: LoadingComponent,
      error: ErrorComponent,
      delay: 200,
      timeout: 5000
    })
  },
  data() {
    return {
      activeTab: 'BillRecon',
      cachedTabs: ['BillReconTab', 'TocInvoiceRecon', 'TobInvoiceRecon'],
      tabs: [
        {
          name: 'BillRecon',
          label: '销项发票明细对账',
          component: 'BillReconTab'
        },
        {
          name: 'TocInvoiceRecon',
          label: 'toC已对账发票汇总',
          component: 'TocInvoiceRecon'
        },
        {
          name: 'TobInvoiceRecon',
          label: 'toB未结算TK单追踪',
          component: 'TobInvoiceRecon'
        }
      ],
      componentStates: new Map() // 用于存储组件状态
    }
  },

  async created() {
    // 懒加载方式初始化 debounce
    const debounce = await loadDebounce()
    this.debouncedRefresh = debounce.default(this.handleRefreshData, 300)
  },

  // 组件销毁前清理
  beforeDestroy() {
    this.componentStates.clear()
    if (this.debouncedRefresh) {
      this.debouncedRefresh.cancel()
    }
  },

  methods: {
    /**
     * Tab切换处理
     * @param {Object} tab 当前选中的tab
     */
    handleTabClick(tab) {
      // 保存当前tab的状态
      if (this.$refs.tabContent && this.$refs.tabContent[0]) {
        const currentComponent = this.$refs.tabContent[0]
        this.componentStates.set(this.activeTab, {
          scrollPosition: currentComponent.$el.scrollTop,
          filterParams: currentComponent.filterParams // 假设组件有filterParams属性
        })
      }

      this.activeTab = tab.name

      // 恢复新tab的状态
      this.$nextTick(() => {
        if (this.$refs.tabContent && this.$refs.tabContent[0]) {
          const newComponent = this.$refs.tabContent[0]
          const savedState = this.componentStates.get(tab.name)
          if (savedState) {
            newComponent.$el.scrollTop = savedState.scrollPosition
            if (savedState.filterParams) {
              newComponent.filterParams = savedState.filterParams
            }
          }
        }
      })
    },

    /**
     * 刷新数据
     * @param {Object} params 刷新参数
     */
    handleRefreshData(params) {
      if (this.$refs.tabContent && this.$refs.tabContent[0]) {
        const component = this.$refs.tabContent[0]
        // 记录刷新前的滚动位置
        const scrollPosition = component.$el.scrollTop

        component.refresh(params).then(() => {
          // 恢复滚动位置
          this.$nextTick(() => {
            component.$el.scrollTop = scrollPosition
          })
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.invoice-recon {
  height: calc(100vh - 84px);
  background-color: #fff;

  .invoice-recon-tabs {
    height: 100%;
    display: flex;
    flex-direction: column;

    ::v-deep {
      .el-tabs__header {
        margin: 0;
        padding: 0 10px 0;
      }

      .el-tabs__content {
        flex: 1;
        overflow: hidden;
        padding: 10px;
        scroll-behavior: smooth;
      }

      .el-tab-pane {
        height: 100%;
      }
    }
  }
}

// 异步组件加载状态样式
.async-loading,
.async-error {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  font-size: 14px;
  color: #909399;
}

.async-error {
  color: #F56C6C;
}
</style>

