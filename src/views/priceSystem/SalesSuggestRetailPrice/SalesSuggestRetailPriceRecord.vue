<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :select-init="selectInit"
      doc-model-prop="SalesSuggestRetailPriceRecord"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button
          v-if="checkPermissionByMeta('batchInvalidation', $route.meta.page_functions) === '9'"
          class="filter-item"
          round
          :loading="batchLoading"
          type="primary"
          icon="el-icon-circle-close"
          @click="handleBatchInvalidation(multipleData.scopeData)"
        >批量操作失效</el-button>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { BatchLoseEffectSuggestRetailPrice } from '@/api/priceSystem'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'RetailPriceWarningRecord',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'sales',
      ncLoading: false,
      batchLoading: false // 批量操作loading
    }
  },
  methods: {
    checkPermissionByMeta,
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    // 批量操作失效
    handleBatchInvalidation(list) {
      const ids = list.map(item => item.id)
      this.$confirm('确定要批量操作失效吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.batchLoading = true
        BatchLoseEffectSuggestRetailPrice({ ids }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              message: '批量操作成功',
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
    },

    // 选择初始化
    selectInit(row) {
      return [10, 20].includes(row.status) && [0, 10].includes(row.line_status)
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
