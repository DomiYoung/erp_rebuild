<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="NC数据" name="StatementOfAccountSettlement"/>
      <el-tab-pane label="账单数据" name="StatementOfAccountBill"/>
    </el-tabs>
    <StatementOfAccountSettlement v-show="activeName=='StatementOfAccountSettlement'" :height="height-50" />
    <StatementOfAccountBill v-show="activeName=='StatementOfAccountBill'" :height="height-50" />
  </div>
</template>
<script>
import StatementOfAccountSettlement from './StatementOfAccountSettlement'
import StatementOfAccountBill from './StatementOfAccountBill'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'NCReconciliationDetail',
  components: {
    StatementOfAccountSettlement,
    StatementOfAccountBill
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'StatementOfAccountSettlement'
    }
  },
  methods: {
    checkPermissionByMeta
  }
}
</script>
<style scoped lang="scss">

</style>
