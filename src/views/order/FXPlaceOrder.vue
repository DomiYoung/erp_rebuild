<template>
  <div class="app-container padding-tabs">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="分销商品列表" name="FXShopList"/>
      <el-tab-pane label="分销下单列表" name="FXOrderList"/>
      <el-tab-pane label="商品需求列表" name="ShopDemandList"/>
    </el-tabs>
    <FXShopList v-if="activeName=='FXShopList'" :table-height="tableHeight" />
    <FXOrderList v-if="activeName=='FXOrderList'" :table-height="tableHeight"/>
    <ShopDemandList v-if="activeName=='ShopDemandList'" :table-height="tableHeight"/>
  </div>
</template>
<script>
import FXOrderList from './components/FXOrderList'
import FXShopList from './components/FXShopList'
import ShopDemandList from './components/ShopDemandList'
export default {
  name: 'FXPlaceOrder',
  components: {
    FXOrderList,
    FXShopList,
    ShopDemandList
  },
  data() {
    return {
      activeName: 'FXShopList',
      tableHeight: 0
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 180
    },
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.resizeTable()
      })
    }
  }
}
</script>

