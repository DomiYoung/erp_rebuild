<!-- 委外单成本列表 -->
<template>
  <div style="margin-top: 6px">
    <CommonTable
      ref="commonTable"
      :list-query="listQuery"
      :list="list"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :total="total"
      :height="height"
      :summary-method="summaryMethod"
      @refresh="getList">
      <template slot="attrition_rate" slot-scope="scope">
        <div>{{ (scope.row.attrition_rate * 100).toFixed(2) }}%</div>
      </template>
    </CommonTable>
  </div>
</template>
<script>
import {
  GetGoodsListById
} from '@/api/sqAffairs'
import { amountFormat, addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'OutsourcingCostList',
  components: { CommonTable },
  props: {
    id: {
      type: Number,
      default: 0
    },
    height: {
      type: String,
      default: '20vh'
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 999,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {}
    }
  },
  created() {
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetGoodsListById({ ...this.listQuery, id: this.id }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    addClac,
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['intercept_num'] = data.map(item => Number(item['intercept_num']))
      values['apply_num'] = data.map(item => Number(item['apply_num']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'intercept_num':
            sums[index] = this.sum(values['intercept_num'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'apply_num':
            sums[index] = this.sum(values['apply_num'])
            sums[index] = this.amountFormat(sums[index])
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    amountFormat
  }
}
</script>

<style lang="scss" scoped>
.filter-container {
  padding: 10px 0;
}
</style>
