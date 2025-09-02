<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_list" :key="'brand_'+item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.date_from" type="month" placeholder="开始月份" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.date_to" type="month" placeholder="结束月份" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
    </div>
    <el-alert title="注：默认统计近1个月的品牌销售情况（以发货时间为准）" style="margin:0 0 20px 0" type="warning" show-icon/>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height-100-summaryHeight"
      border
      :summary-method="getSummaries"
      fit 
      stripe
      :show-summary="summary"
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column label="品牌" sortable="custom" prop=" brand_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row. brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="总代 / 非总代" sortable="custom" prop="is_internal" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.is_internal }}</span>
        </template>
      </el-table-column>
      <el-table-column label="销售件数" sortable="custom" prop="count" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.count }}</span>
        </template>
      </el-table-column>
      <el-table-column label="销售金额" sortable="custom" prop="amount" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.amount) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <div class="detail_bottom">
      <el-col :span="24" class="pd20_0 flex_center_center">
        <back :t="parent_t" link="undertakesBilling" />
      </el-col>
    </div>
  </div>
</template>
<script>
import { GetBrandList } from '@/api/common'
import { GetSalesDetailsByCondition } from '@/api/warehouse'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Back from '@/components/Back'
export default {
  name: 'SellDetail',
  components: { Pagination, Back },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      parent_t: this.$route.query.parent_t,
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      brand_list: [],
      summary: false,
      summaryHeight: 0
    }
  },
  mounted() {
    this.listQuery.agency_account_no = this.$route.query.account_no
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetSalesDetailsByCondition(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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
    getInfo() {
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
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
      this.listQuery.export_excel = ''
      this.listQuery.page_no = 1
      this.getList()
    },
    handleExport() {
      this.listQuery.export_excel = 1
      GetSalesDetailsByCondition(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['count'] = data.map(item => Number(item['count']))
      values['amount'] = data.map(item => Number(item['amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          case 'count':
            sums[index] = this.sum(values['count'])
            break
          case 'amount':
            sums[index] = this.amountFormat(this.sum(values['amount']))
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

