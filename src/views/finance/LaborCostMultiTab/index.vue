<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 人力成本自动入账 - 多标签页主容器组件
 * @FilePath: src/views/finance/LaborCostMultiTab/index.vue
-->
<template>
  <div class="labor-cost-multi-tab">
    <el-tabs v-model="activeTab" type="border-card" @tab-click="handleTabClick">
      <!-- 人力成本计提汇总 -->
      <el-tab-pane label="人力成本计提汇总" name="sumlist" lazy>
        <transition name="tab-fade">
          <keep-alive>
            <AccrualSummaryTab v-if="loadedTabs.includes('sumlist')" ref="accrualSummaryTab" />
          </keep-alive>
        </transition>
        <div v-if="activeTab === 'sumlist' && !loadedTabs.includes('sumlist')" class="tab-loading">
          <i class="el-icon-loading"></i>
          <span style="margin-left: 10px;">正在加载计提汇总...</span>
        </div>
      </el-tab-pane>

      <!-- 人力成本支付确认 -->
      <el-tab-pane label="人力成本支付确认" name="confirmlist" lazy>
        <transition name="tab-fade">
          <keep-alive>
            <PaymentConfirmTab v-if="loadedTabs.includes('confirmlist')" ref="paymentConfirmTab" />
          </keep-alive>
        </transition>
        <div v-if="activeTab === 'confirmlist' && !loadedTabs.includes('confirmlist')" class="tab-loading">
          <i class="el-icon-loading"></i>
          <span style="margin-left: 10px;">正在加载支付确认...</span>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import AccrualSummaryTab from './components/AccrualSummaryTab.vue'
import PaymentConfirmTab from './components/PaymentConfirmTab.vue'

export default {
  name: 'LaborCostMultiTab',
  components: {
    AccrualSummaryTab,
    PaymentConfirmTab
  },
  data() {
    return {
      // 当前激活的标签页
      activeTab: 'sumlist',
      // 已加载的标签页列表（用于缓存）
      loadedTabs: ['sumlist'] // 默认加载第一个标签页
    }
  },
  mounted() {
    // 组件挂载后，可以预加载其他标签页（可选）
    // 延迟预加载，避免影响首屏渲染
    setTimeout(() => {
      this.preloadOtherTabs()
    }, 2000)
  },
  methods: {
    /**
         * 标签页切换处理
         */
    handleTabClick(tab) {
      console.log('切换到标签页:', tab.name)
      this.activeTab = tab.name

      // 懒加载：如果标签页未加载过，则加载它
      if (!this.loadedTabs.includes(tab.name)) {
        this.loadedTabs.push(tab.name)
        console.log('懒加载标签页:', tab.name)
      }

      // 标签页切换时的额外逻辑
      this.onTabChange(tab.name)
    },

    /**
         * 标签页切换回调
         */
    onTabChange(tabName) {
      // 标签页切换时的业务逻辑
      switch (tabName) {
      case 'sumlist':
        // 计提汇总标签页激活时的逻辑
        console.log('激活计提汇总标签页')
        break
      case 'confirmlist':
        // 支付确认标签页激活时的逻辑
        console.log('激活支付确认标签页')
        break
      default:
        break
      }
    },

    /**
         * 获取当前激活标签页的组件实例
         */
    getCurrentTabComponent() {
      return this.activeTab === 'sumlist'
        ? this.$refs.accrualSummaryTab
        : this.$refs.paymentConfirmTab
    },

    /**
         * 刷新当前标签页数据
         */
    refreshCurrentTab() {
      const currentComponent = this.getCurrentTabComponent()
      if (currentComponent && currentComponent.refreshList) {
        currentComponent.refreshList()
      }
    },

    /**
         * 预加载指定标签页
         */
    preloadTab(tabName) {
      if (!this.loadedTabs.includes(tabName)) {
        this.loadedTabs.push(tabName)
        console.log('预加载标签页:', tabName)
      }
    },

    /**
         * 清除标签页缓存（重新加载）
         */
    clearTabCache(tabName) {
      const index = this.loadedTabs.indexOf(tabName)
      if (index > -1) {
        this.loadedTabs.splice(index, 1)
        console.log('清除标签页缓存:', tabName)

        // 如果是当前激活的标签页，需要重新加载
        if (this.activeTab === tabName) {
          this.$nextTick(() => {
            this.loadedTabs.push(tabName)
          })
        }
      }
    },

    /**
         * 获取已加载的标签页列表
         */
    getLoadedTabs() {
      return [...this.loadedTabs]
    },

    /**
         * 预加载其他标签页（可选的性能优化）
         */
    preloadOtherTabs() {
      const allTabs = ['sumlist', 'confirmlist']
      allTabs.forEach(tabName => {
        if (!this.loadedTabs.includes(tabName)) {
          // 可以根据需要决定是否预加载
          // this.preloadTab(tabName)
        }
      })
    }
  }
}
</script>

<style scoped>
.labor-cost-multi-tab {
    padding: 0;
    height: 100%;
}

.labor-cost-multi-tab .el-tabs {
    height: 100%;
}

.labor-cost-multi-tab .el-tab-pane {
    height: calc(100vh - 120px);
    overflow: auto;
}

/* 标签页加载状态样式 */
.tab-loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 200px;
    color: #909399;
}

/* 标签页缓存优化 */
.labor-cost-multi-tab .el-tabs__content {
    overflow: hidden;
}

.labor-cost-multi-tab .el-tab-pane {
    position: relative;
}

/* 懒加载动画 */
.tab-fade-enter-active,
.tab-fade-leave-active {
    transition: opacity 0.3s;
}

.tab-fade-enter,
.tab-fade-leave-to {
    opacity: 0;
}
</style>
