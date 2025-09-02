<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :select-init="selectInit"
      doc-model-prop="DaboClassWarningRecord"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="customSearchHeader" slot-scope="slotProps">
        <el-cascader
          v-model="slotProps.scopeData.listQueryDatas.property_list_ids"
          :options="goodsTypeOptions"
          placeholder="商品分类"
          clearable
          class="filter-item"
          filterable
          :props="{ value: 'id', label: 'property_value', children: 'children' }"
        />
      </template>
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button
          v-if="checkPermissionByMeta('batchInvalidation', $route.meta.page_functions) === '9'"
          class="filter-item"
          round
          type="primary"
          :loading="batchLoading"
          icon="el-icon-circle-close"
          @click="handleBatchInvalidation(multipleData.scopeData)"
        >批量操作失效</el-button>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { BatchLoseEffectDaboClass } from '@/api/priceSystem'
import { GetCategoryListByCondition } from '@/api/product'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'DaboClassWarningRecord',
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
      batchLoading: false, // 批量操作loading
      goodsTypeOptions: [] // 商品类型下拉框数据
    }
  },
  created() {
    this.getGoodsTypeOptions()
  },
  methods: {
    checkPermissionByMeta,
    getGoodsTypeOptions() {
      // 获取商品类别
      GetCategoryListByCondition(this.listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          this.goodsTypeOptions = this.processTree(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 处理树形数据，去掉没有children的节点
     * @param {type}
     * @return {type}
     */
    processTree(tree) {
      tree.forEach((node) => {
        if (node.children && node.children.length === 0) {
          node.children = null
        } else if (node.children) {
          this.processTree(node.children)
        }
      })
      return tree
    },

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
        BatchLoseEffectDaboClass({ ids }).then(res => {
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
      return [10, 20].includes(row.status) && [0, 10, 20].includes(row.line_status)
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
