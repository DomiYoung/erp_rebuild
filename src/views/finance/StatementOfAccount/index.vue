<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="结算数据" name="StatementOfAccountSettlement"/>
      <el-tab-pane label="账单数据" name="StatementOfAccountBill"/>
    </el-tabs>
    <StatementOfAccountSettlement v-show="activeName=='StatementOfAccountSettlement'" ref="StatementOfAccountSettlement" />
    <StatementOfAccountBill v-show="activeName=='StatementOfAccountBill'" ref="StatementOfAccountBill"/>
  </div>
</template>
<script>
import StatementOfAccountSettlement from './StatementOfAccountSettlement'
import StatementOfAccountBill from './StatementOfAccountBill'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'StatementOfAccount',
  components: {
    StatementOfAccountSettlement,
    StatementOfAccountBill
  },
  data() {
    return {
      activeName: 'StatementOfAccountSettlement'
    }
  },
  methods: {
    checkPermissionByMeta,
    handleClick() {
      this.$nextTick(() => {
        this.$refs[this.activeName].resizeTable()
      })
    }
  }
}
</script>
<style scoped lang="scss">

</style>
