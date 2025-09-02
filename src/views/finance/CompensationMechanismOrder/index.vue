<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="NC已推未结订单" name="first">
        <PushedOpenOrders ref="PushedOpenOrders" query-type="ncHaveToPush" />
      </el-tab-pane>
      <el-tab-pane label="已发货未结算订单" name="second">
        <PushedOpenOrders ref="PushedOpenOrders" query-type="delivered" />
      </el-tab-pane>
      <el-tab-pane label="补偿机制订单列表" name="third">
        <CompensationOrderList ref="CompensationOrderList" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import CompensationOrderList from './commponent/CompensationOrderList'
import PushedOpenOrders from './commponent/PushedOpenOrders'
export default {
  name: 'CompensationMechanismOrder',
  components: {
    // 组件的引用
    CompensationOrderList,
    PushedOpenOrders
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      activeName: 'first'
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
  }
}
</script>
<style scoped lang='scss'>
</style>
