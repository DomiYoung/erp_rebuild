<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      doc-model-prop="NCBillTax"
      @onManualQuery="handleManualQuery"
    >
      <template slot="listTopRightOprSlots">
        <el-button
          round
          :loading="batchLoading"
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          icon="el-icon-position"
          @click="handlePushNc()"
        >推送NC</el-button>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { PushBillTaxData } from '@/api/finance'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'NCBillTax',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      module: 'nc',
      ncLoading: false,
      listQuery: {},
      batchLoading: false // 推送NCloading
    }
  },
  methods: {
    checkPermissionByMeta,

    handleManualQuery(data, callback) {
      console.log('手动查询', data)
      if (data && data.params && data.params.Query) {
        this.listQuery = { ...data.params.Query }
      }
      callback && callback()
    },

    // 推送NC失效
    handlePushNc(list) {
      this.$confirm('确定要推送NC吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.batchLoading = true
        PushBillTaxData({ ...this.listQuery }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              message: '推送NC成功',
              type: 'success'
            })
            this.$refs.commonList.getList()
          }
        }).finally(() => {
          this.batchLoading = false
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
