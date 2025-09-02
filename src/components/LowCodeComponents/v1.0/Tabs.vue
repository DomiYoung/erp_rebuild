<!--
 * @Author: etong
 * @Date: 2023-04-04 18:13:55
 * @LastEditTime: 2023-04-04 18:14:03
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\Tabs.vue
 * Think first, Program later
-->
<template>
  <el-tabs v-model="activeTab">
    <el-tab-pane v-for="(tab, index) in tabs" :key="index" :label="tab.title">
      <!-- <PageRender :page-data="tab.pageData"/> -->
    </el-tab-pane>
  </el-tabs>
</template>

<script>
// import PageRender from './PageRender.vue'

export default {
  name: 'Tabs',
  components: {
    // PageRender
  },
  data() {
    return {
      tabs: [],
      activeTab: 0
    }
  },
  methods: {
    addTab(tab) {
      // 发送接口请求获取页面配置数据
      // ...
      const pageData = getPageData()
      this.tabs.push({
        title: tab.title,
        pageData
      })
      this.activeTab = this.tabs.length - 1
    },
    closeTab(index) {
      this.tabs.splice(index, 1)
      if (this.activeTab >= this.tabs.length) {
        this.activeTab = this.tabs.length - 1
      }
    }
  }
}
</script>
