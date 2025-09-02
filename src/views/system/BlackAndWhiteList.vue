<!--
 * @Author: etong
 * @Date: 2022-07-06 10:28:56
 * @LastEditTime: 2022-07-08 17:32:30
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\system\BlackAndWhiteList.vue
 * Think first, Program later
-->
<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" >
      <el-tab-pane label="黑名单" name="BlackList"/>
      <el-tab-pane label="白名单" name="WhiteList"/>
      <el-tab-pane label="物流停运列表" name="LogisticsListLowcode"/>
    </el-tabs>
    <BlackList v-show="activeName=='BlackList'" :height="height-50"/>
    <WhiteList v-show="activeName=='WhiteList'" :height="height-50"/>
    <LogisticsListLowcode v-show="activeName=='LogisticsListLowcode'" :height="height-50"/>
  </div>
</template>
<script>
import WhiteList from './components/WhiteList'
import BlackList from './components/BlackList'
import LogisticsListLowcode from './components/LogisticsListLowcode'
export default {
  name: 'CstoreGoodList',
  components: {
    WhiteList,
    BlackList,
    LogisticsListLowcode
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'BlackList'
    }
  }
}
</script>

