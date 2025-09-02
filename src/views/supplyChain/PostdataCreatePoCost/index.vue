<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :select-init="selectInit"
      doc-model-prop="PostdataCreatePoCost"
    >
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button
          class="filter-item"
          round
          :loading="batchLoading"
          type="primary"
          icon="el-icon-s-promotion"
          @click="handleBatchInvalidation(multipleData.scopeData)"
        >批量同步NC</el-button>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { PushNcCreatePoCost } from '@/api/supplyChain'
import { number_format } from '@/utils/index'
export default {
  name: 'PostdataCreatePoCost',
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
    number_format,

    // 批量操作失效
    handleBatchInvalidation(list) {
      const ids = list.map(item => item.id)
      this.$confirm('确定批量推送?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.batchLoading = true
        PushNcCreatePoCost({ ids }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              message: '批量操作成功',
              type: 'success'
            })
            this.$refs.commonList.getList()
          } else {
            // 根据/n分割错误信息
            // 这里使用map将每个错误信息包裹在<p>标签中
            if (!res.data.res_message) return
            const errorMessage = res.data.res_message.split('\n').map(item => `<p>${item}</p>`).join('')
            this.$message.error({
              dangerouslyUseHTMLString: true,
              message: errorMessage
            })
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
      return [0, 9].includes(row.push_status)
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
