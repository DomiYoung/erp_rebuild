
<template>
  <div>
    <div class="filter-container">
      <el-date-picker v-trim v-model="listQuery.year" type="year" placeholder="选择年" clearable value-format="yyyy" style="width:200px" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :cell-class-name="cellClass"
      :show-summary="summary"
      :summary-method="getSummaries"
      :height="height-summaryHeight"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column fixed="left" prop="detail_name" width="100" align="center" label="关键字"/>
      <el-table-column label="一月" align="center">
        <el-table-column prop="jan_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="jan_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="jan_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="二月" align="center">
        <el-table-column prop="feb_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="feb_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="feb_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="三月" align="center">
        <el-table-column prop="mar_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="mar_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="mar_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="四月" align="center">
        <el-table-column prop="apr_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="apr_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="apr_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="五月" align="center">
        <el-table-column prop="may_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="may_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="may_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="六月" align="center">
        <el-table-column prop="june_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="june_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="june_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="七月" align="center">
        <el-table-column prop="july_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="july_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="july_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="八月" align="center">
        <el-table-column prop="aug_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="aug_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="aug_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="九月" align="center">
        <el-table-column prop="sept_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="sept_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="sept_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="十月" align="center">
        <el-table-column prop="oct_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="oct_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="oct_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="十一月" align="center">
        <el-table-column prop="nov_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="nov_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="nov_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
      <el-table-column label="十二月" align="center">
        <el-table-column prop="dec_goods_sample_count" width="75" align="right" label="样品单数"/>
        <el-table-column prop="dec_goods_sample_amount" width="90" align="right" label="样品单金额"/>
        <el-table-column prop="dec_order_amount" width="75" align="right" label="订单金额"/>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetTotalGooddsSampleStatistics } from '@/api/stock'
import { GetBaseDataByCondition } from '@/api/common'
import checkPermission from '@/utils/permission' // 权限判断函数
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'List',
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    type: {
      type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      list: [],
      teamList: [],
      sum_data: {},
      listQuery: {
        page_size: 100,
        page_no: 1,
        order_by: '',
        direction: '',
        year: '2019'
      },
      summary: false,
      summaryHeight: 0
    }
  },
  watch: {
    type: {
      handler(newValue, oldValue) {
        this.listQuery.type = newValue
        this.getList()
      },
      deep: true
    }
  },
  created() {
    // 获取信息

    this.listQuery.type = this.type
    this.getInfo()
    this.getList()
  },
  methods: {
    amountFormat,
    checkPermission,
    // 获取列表
    getList() {
      this.listLoading = true
      GetTotalGooddsSampleStatistics(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.sum_data
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {},
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'jan_goods_sample_count') {
          sums[index] = this.sum_data.totalJanGoodsCount
        }
        if (column.property == 'jan_goods_sample_amount') {
          sums[index] = this.sum_data.totalJanGoodsAmount
        }
        if (column.property == 'jan_order_amount') {
          sums[index] = this.sum_data.totalJanOrderAmount
        }
        if (column.property == 'feb_goods_sample_count') {
          sums[index] = this.sum_data.totalFebGoodsCount
        }
        if (column.property == 'feb_goods_sample_amount') {
          sums[index] = this.sum_data.totalFebGoodsAmount
        }
        if (column.property == 'feb_order_amount') {
          sums[index] = this.sum_data.totalFebOrderAmount
        }
        if (column.property == 'mar_goods_sample_count') {
          sums[index] = this.sum_data.totalMarGoodsCount
        }
        if (column.property == 'mar_goods_sample_amount') {
          sums[index] = this.sum_data.totalMarGoodsAmount
        }
        if (column.property == 'mar_order_amount') {
          sums[index] = this.sum_data.totalMarOrderAmount
        }
        if (column.property == 'apr_goods_sample_count') {
          sums[index] = this.sum_data.totalAprGoodsCount
        }
        if (column.property == 'apr_goods_sample_amount') {
          sums[index] = this.sum_data.totalAprGoodsAmount
        }
        if (column.property == 'apr_order_amount') {
          sums[index] = this.sum_data.totalAprOrderAmount
        }
        if (column.property == 'may_goods_sample_count') {
          sums[index] = this.sum_data.totalMayGoodsCount
        }
        if (column.property == 'may_goods_sample_amount') {
          sums[index] = this.sum_data.totalMayGoodsAmount
        }
        if (column.property == 'may_order_amount') {
          sums[index] = this.sum_data.totalMayOrderAmount
        }
        if (column.property == 'june_goods_sample_count') {
          sums[index] = this.sum_data.totalJuneGoodsCount
        }
        if (column.property == 'june_goods_sample_amount') {
          sums[index] = this.sum_data.totalJuneGoodsAmount
        }
        if (column.property == 'june_order_amount') {
          sums[index] = this.sum_data.totalJuneOrderAmount
        }
        if (column.property == 'july_goods_sample_count') {
          sums[index] = this.sum_data.totalJulyGoodsCount
        }
        if (column.property == 'july_goods_sample_amount') {
          sums[index] = this.sum_data.totalJulyGoodsAmount
        }
        if (column.property == 'july_order_amount') {
          sums[index] = this.sum_data.totalJulyOrderAmount
        }
        if (column.property == 'aug_goods_sample_count') {
          sums[index] = this.sum_data.totalAugGoodsCount
        }
        if (column.property == 'aug_goods_sample_amount') {
          sums[index] = this.sum_data.totalAugGoodsAmount
        }
        if (column.property == 'aug_order_amount') {
          sums[index] = this.sum_data.totalAugOrderAmount
        }
        if (column.property == 'sept_goods_sample_count') {
          sums[index] = this.sum_data.totalSeptGoodsCount
        }
        if (column.property == 'sept_goods_sample_amount') {
          sums[index] = this.sum_data.totalSeptGoodsAmount
        }
        if (column.property == 'sept_order_amount') {
          sums[index] = this.sum_data.totalSeptOrderAmount
        }
        if (column.property == 'oct_goods_sample_count') {
          sums[index] = this.sum_data.totalOctGoodsCount
        }
        if (column.property == 'oct_goods_sample_amount') {
          sums[index] = this.sum_data.totalOctGoodsAmount
        }
        if (column.property == 'oct_order_amount') {
          sums[index] = this.sum_data.totalOctOrderAmount
        }
        if (column.property == 'nov_goods_sample_count') {
          sums[index] = this.sum_data.totalNovGoodsCount
        }
        if (column.property == 'nov_goods_sample_amount') {
          sums[index] = this.sum_data.totalNovGoodsAmount
        }
        if (column.property == 'nov_order_amount') {
          sums[index] = this.sum_data.totalNovOrderAmount
        }
        if (column.property == 'dec_goods_sample_count') {
          sums[index] = this.sum_data.totalDecGoodsCount
        }
        if (column.property == 'dec_goods_sample_amount') {
          sums[index] = this.sum_data.totalDecGoodsAmount
        }
        if (column.property == 'dec_order_amount') {
          sums[index] = this.sum_data.totalDecOrderAmount
        }
      })

      return sums
    },
    cellClass({ row, column, rowIndex, columnIndex }) {
      if (
        columnIndex == 1 ||
        columnIndex == 2 ||
        columnIndex == 3 ||
        columnIndex == 4 ||
        columnIndex == 5 ||
        columnIndex == 6 ||
        columnIndex == 7 ||
        columnIndex == 8 ||
        columnIndex == 9
      ) {
        return 'first-row'
      }
      if (
        columnIndex == 10 ||
        columnIndex == 11 ||
        columnIndex == 12 ||
        columnIndex == 13 ||
        columnIndex == 14 ||
        columnIndex == 15 ||
        columnIndex == 16 ||
        columnIndex == 17 ||
        columnIndex == 18
      ) {
        return 'second-row'
      }
      if (
        columnIndex == 19 ||
        columnIndex == 20 ||
        columnIndex == 21 ||
        columnIndex == 22 ||
        columnIndex == 23 ||
        columnIndex == 24 ||
        columnIndex == 25 ||
        columnIndex == 26 ||
        columnIndex == 27
      ) {
        return 'third-row'
      }
      if (
        columnIndex == 28 ||
        columnIndex == 29 ||
        columnIndex == 30 ||
        columnIndex == 31 ||
        columnIndex == 32 ||
        columnIndex == 33 ||
        columnIndex == 34 ||
        columnIndex == 35 ||
        columnIndex == 36
      ) {
        return 'forth-row'
      }
    }
  }
}
// {"search":[{"type":"datepicker","placeholder":"选择时间","model":"month"},{"placeholder":"选择小组","model":"team","type":"select","data":"teamList","func":"GetBaseDataByCodetype","label":"name","value":"name"}],"add":{"show":false,"link":""},"table":[{"label":"月份","prop":"month","content":"month","type":"text"},{"label":"小组名称","prop":"team","content":"team","type":"text"},{"label":"新开发产品数","type":"text"},{"label":"断货产品占比","type":"text"},{"label":"在库销售比","type":"text"},{"label":"销售金额","type":"text"},{"label":"滞销库存金额","type":"text"},{"label":"货款结算方式","type":"text"},{"label":"毛利率","type":"text"},{"label":"奖金总额","content":"total_reward_amount","prop":"total_reward_amount","type":"text"}],"name":"Buying","file":"performance","pagesize":"50","port":"GetPurchaseHistoryListByCondition"}
</script>
<style lang="scss" scoped>
/deep/.first-row {
  background-color: #d8fff0;
}
/deep/.second-row {
  background-color: #dcdfe6;
}
/deep/.third-row {
  background-color: #f5db6c75;
}
/deep/.forth-row {
  background-color: bisque;
}
</style>
