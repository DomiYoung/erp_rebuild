<template>
  <div class="app-container" >
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="物流配置" name="logistics">
        <LogisticsInfoConfigTableList />
        <!-- <FreightApprovalTableList/> -->

      </el-tab-pane>
      <el-tab-pane label="承运商管理" name="CarrierManagement">
        <LogisticsCarrierManagementTableList />
      </el-tab-pane>

    </el-tabs>
  </div>

</template>

<script>
import LogisticsInfoConfigTableList from './components/LogisticsInfoConfigTableList'

import LogisticsCarrierManagementTableList from './components/LogisticsCarrierManagementTableList'
import FreightApprovalTableList from '@/views/repertory/FreightApproval/FreightApprovalTableList'

export default {
  name: 'LogisticsConfiguration',
  components: {
    // 组件的引用
    LogisticsInfoConfigTableList,
    LogisticsCarrierManagementTableList,
    FreightApprovalTableList
  },
  props: {
    // 父辈向子辈传参
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'logistics'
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
// .padding-10-container.app-container /deep/{
//   background-color:none !important;
// }
</style>
