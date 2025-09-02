<template>
  <div>
    <div class="filter-container">
      <el-select
        v-model="listQuery.invoice_from"
        clearable
        filterable
        placeholder="开票来源"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceFormList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.platform_id_arr"
        clearable
        filterable
        multiple
        collapse-tags
        placeholder="平台类型"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in platform_id_list"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.invoice_type"
        filterable
        placeholder="发票类型"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoice_type_list"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-date-picker
        v-model="listQuery.datetime_from"
        type="date"
        placeholder="选择日期"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"
      />
      <span style="line-height: 28px;vertical-align: top;">-</span>
      <el-date-picker
        v-model="listQuery.datetime_to"
        type="date"
        placeholder="选择日期"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"
      />
      <el-button
        v-waves
        class="filter-item primary-btn"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      />
    </div>
    <div style="width:100%;overflow:hidden">
      <div v-loading="listLoading" id="chart" style="height:500px;width: 100%;"></div>
    </div>
  </div>
</template>

<script>
import echarts from 'echarts'
import { GetBaseDataByCodetype } from '@/api/common'
import * as invoiceManagement from '@/api/invoiceManagement'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Chart from '@/components/Charts/lineMarker'
const initEndDate = () => {
  const date = new Date()
  const day = new Date(date.getFullYear(), date.getMonth(), 0).getDate()
  const endDate = new Date(new Date().getFullYear(), new Date().getMonth() - 1, day)
  return endDate
}
export default {
  name: 'InvoiceStatistics',
  components: { Pagination, Chart },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        invoice_type: -1,
        datetime_from: parseTime(
          new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
          '{y}-{m}-{d}'
        ),
        datetime_to: parseTime(
          initEndDate(),
          '{y}-{m}-{d}'
        )
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      platform_id_list: [],
      invoice_type_list: [
        { value: -1, label: '全部发票类型' },
        { value: 0, label: '电子发票' },
        { value: 1, label: '纸质发票' }
      ],
      invoiceFormList: [ // 开票来源
        { label: '订单', value: '0' },
        { label: '红人广告主', value: '1' }
      ],
      linename: '开票趋势图',
      linelist_x: [],
      redInvoice: [],
      blueInvoice: [],
      chart: null
    }
  },
  mounted() {
    // 获取信息
    this.chart = echarts.init(document.getElementById('chart'))
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      this.linelist_x = []
      this.redInvoice = []
      this.blueInvoice = []
      if (this.listQuery.platform_id_arr) {
        this.listQuery.platform_id = this.listQuery.platform_id_arr.join(',')
      } else {
        this.listQuery.platform_id = ''
      }
      invoiceManagement.GetInvoiceTrendChart(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content
          this.listLoading = false
          this.list.map(item => {
            this.linelist_x.push(item.platform_name)
            this.redInvoice.push(item.red_count)
            this.blueInvoice.push(item.blue_count)
          })
          this.initChart()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'platform_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platform_id_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getseries() {

    },
    initChart() {
      this.chart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        color: ['#c23531', '#4f81bd'],
        color: ['#4f81bd', '#c23531'],

        legend: {
          data: ['蓝票', '红票']
        },
        xAxis: [
          {
            type: 'category',
            data: this.linelist_x
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        dataZoom: [
          {
            show: true,
            start: 1,
            end: 100
          }
        ],
        series: [
          {
            name: '蓝票',
            type: 'bar',
            barMaxWidth: 100,
            data: this.blueInvoice
          },
          {
            name: '红票',
            type: 'bar',
            barMaxWidth: 100,
            data: this.redInvoice
          }
        ]
      })
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
