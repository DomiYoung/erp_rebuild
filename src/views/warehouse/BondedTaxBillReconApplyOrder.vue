<template>
  <div>
    <CommonList ref="commonList" :select-init="selectInit" module-prop="recon" doc-model-prop="BondedTaxBillReconApplyOrder">
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button v-waves :loading="loading" class="filter-item " type="primary" @click="handleReconciliation(multipleData.scopeData)">发起对账</el-button>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { StartRecon } from '@/api/bondedTaxBill/bondedTaxBill'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'BondedTaxBillReconApplyOrderList',
  components: {
    CommonList
  },
  directives: { waves },
  data() {
    return {
      logData: {},
      isCustom: true,
      loading: false
    }
  },
  created() {

  },
  methods: {
    // 发起对账
    handleReconciliation(multipleData) {
      // 同一对象 根据shop_no 判断
      const list = multipleData.map(item => item.shop_no)
      const shop_no_status = [...new Set(list)].length - 1
      if (shop_no_status) {
        return this.$message({
          type: 'error',
          message: '请选择同一对象发起批量对账'
        })
      }
      this.$confirm(`确定发起对账吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const Ids = multipleData.map(item => item.id)
          StartRecon(Ids).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '发起对账成功'
              })
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },
    // 默认 状态!==草稿 不可勾选
    selectInit(row, index) {
      if (row.status === 0) {
        return true
      } else {
        return false
      }
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
