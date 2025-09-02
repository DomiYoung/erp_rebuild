<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-08-03 14:37:33
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-08-03 15:53:51
 * @FilePath: \oak\src\views\finance\ChannelReleaseReportData\ChannelLaunchROI.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container" >
    <el-tabs v-model="activeName" type="card">
      <el-tab-pane label="渠道投放ROI" name="first">
        <ChannelROI />
      </el-tab-pane>
      <el-tab-pane label="渠道投放收入" name="second">
        <ChannelIncome />
      </el-tab-pane>

    </el-tabs>
  </div>

</template>

<script>
import ChannelROI from './components/ChannelROI'
import ChannelIncome from './components/ChannelIncome'

export default {
  name: 'ChannelLaunchROI',
  components: {
    // 组件的引用
    ChannelROI,
    ChannelIncome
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
