<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2022-11-09 16:17:53
-->
<template>
  <div v-loading="pageLoading" class="app-container padding-10-container">
    <CommonTable
      ref="commonTable"
      :total="total"
      :list="list"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
    />
  </div>

</template>

<script>
import { QueryGoodsSummary } from '@/api/systemApi/orderChangeWarehouseMark.js'
import { parseTime, deepClone } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'ProductSum',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    loading: {
      type: Boolean,
      default: false // 是否禁用
    },
    queryId: {
      type: [String, Number],
      default: '' // 是否禁用
    }
  },
  data() {
    return {
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: ''
      }, // 搜索条件
      list: [],
      fieldConf: {},
      total: 0,
      baseInfo: {},
      pageLoading: false
    }
  },
  computed: {},
  watch: {
    loading: function(newVal, oldVal) {
      this.pageLoading = newVal
    },
    queryId: function(newVal, oldVal) {
      newVal ? this.getList() : (this.list = [], this.total = 0)
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this['queryId'] && this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    deepClone,
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      listQuery['AnalysisId'] = this['queryId']

      QueryGoodsSummary({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
/deep/ .el-tabs__header {
  margin: 0px;
}
</style>
