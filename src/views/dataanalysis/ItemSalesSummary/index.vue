<!--
 * @Descripttion: 单品销售汇总
 * @Author: etong
 * @Date: 2022-04-22 10:39:10
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-09-24 00:01:28
-->
<template>
  <div class="padding-10-container app-container">
    <el-tabs v-model.trim="activeName" type="card" class="my-tabs" @tab-click="handleClick" >
      <el-tab-pane label="单品销售汇总" name="SingleItemSalesSummary">
        <keep-alive>
          <SingleItemSalesSummary ref="SingleItemSalesSummary"/>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="主赠品销售汇总" name="SalesvolumeDailyFree" class="SalesvolumeDailyFree" >
        <keep-alive>
          <CommonList v-if="activeName=='SalesvolumeDailyFree'" ref="commonList" :table-height="tableHeight + 'px'" :module-prop="modules" :doc-model-prop="activeName" />
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>

</template>

<script>
import CommonList from '@/views/commonPage/commonList'
import SingleItemSalesSummary from './SingleItemSalesSummary'
export default {
  name: 'ItemSalesSummary',
  components: {
    CommonList,
    SingleItemSalesSummary
  },
  data() {
    return {
      activeName: 'SingleItemSalesSummary',
      modules: 'erp',
      tableHeight: 0
    }
  },
  // mounted() {
  //   this.$nextTick(() => {
  //     // 监听窗口调整大小事件
  //     window.addEventListener('resize', this.resizeTable)
  //   })
  // },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const offsetTop = this.$refs.commonList.$el.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 125
    },
    handleClick(tab, event) {
      this.$nextTick(() => {
        if (this.activeName === 'SalesvolumeDailyFree') {
          this.resizeTable()
          window.addEventListener('resize', this.resizeTable)
        } else {
          this.$refs['SingleItemSalesSummary'].resizeTable()
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>

</style>
