<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.account_no" collapse-tags placeholder="请选择店铺" filterable style="width: 200px;" class="filter-item" multiple @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.agency_account_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.trade_no" placeholder="旺店通发货号" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.src_tid" placeholder="订单查询" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.record_type" clearable placeholder="选择账单类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in type" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.account_datetime_from" type="date" placeholder="结算时间始" format="yyyy-MM-dd" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.account_datetime_to" type="date" placeholder="结算时间止" format="yyyy-MM-dd" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-radio-group v-trim v-model="time" class="filter-item" @change="changeTime">
        <el-radio-button label="1" value="1">一周</el-radio-button>
        <el-radio-button label="2" value="2">一个月</el-radio-button>
        <el-radio-button label="3" value="3">三个月</el-radio-button>
      </el-radio-group>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height-summaryHeight"
      :summary-method="getSummaries"
      :show-summary="summary"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">

      <el-table-column label="旺店通发货号" sortable="custom" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺" sortable="custom" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺状态" sortable="custom" prop="stop_flag_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stop_flag_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="时间" sortable="custom" prop="create_time" align="center"/>
      <el-table-column label="金额" sortable="custom" prop="amount" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.amount>=0" class="addcolor">{{ amountFormat(scope.row.amount) }}</span>
          <span v-if="scope.row.amount<0" class="minuscolor">-{{ amountFormat(-scope.row.amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="积分" sortable="custom" prop="points" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.points }}</span>
        </template>
      </el-table-column>
      <el-table-column label="销售金额" sortable="custom" prop="goods_amount" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.goods_amount>=0">{{ amountFormat(scope.row.goods_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账单类型" sortable="custom" prop="type" align="center">
        <template slot-scope="scope">
          <span>{{ typeReturn(scope.row.type) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="余额" sortable="custom" prop="balance" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="remark" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" sortable="custom" prop="src_tids" align="center">
        <template slot-scope="scope">
          <el-popover placement="right" width="900" trigger="hover">
            <div style="max-height:400px;overflow-y:auto">
              <el-table :data="scope.row.expense_list">
                <el-table-column width="90" property="goods_no" label="货品编码"/>
                <el-table-column width="250" property="goods_name" label="系统货品名称"/>
                <el-table-column width="250" property="api_goods_name" label="平台货品名称"/>
                <el-table-column width="70" property="goods_cost" label="货款/佣金"/>
                <el-table-column width="70" property="goods_amount" label="销售金额"/>
                <el-table-column width="70" property="point" label="积分"/>
                <el-table-column width="70" property="goods_count" label="数量"/>
                <el-table-column width="70" property="freight_amount" label="运费"/>
                <el-table-column width="70" property="tax_amount" label="税费"/>
                <el-table-column width="150" property="create_time_yyyymmdd" label="结算时间"/>
              </el-table>
            </div>
            <span slot="reference">
            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px"></i>{{ scope.row.src_tids }}</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="仓库" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账务流水号" sortable="custom" prop="record_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.record_no }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { ReceiptsPaymentDetails, ExportReceiptsPayment } from '@/api/account'
import { GetDfShopList } from '@/api/warehouse'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'PaymentDetail',
  components: { Pagination },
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
        account_datetime_from: '',
        account_datetime_to: ''
      }, // 搜索条件
      list: [],
      type: [
        { label: '充值', value: '10' },
        { label: '提现', value: '11' },
        { label: '货物成本', value: '20' },
        { label: '短信', value: '21' },
        { label: '运费', value: '30' },
        { label: '税费', value: '40' },
        { label: '冲销', value: '50' },
        { label: '佣金', value: '60' },
        { label: '独立仓扣款', value: '70' },
        { label: '垫付费用', value: '90' }
      ],
      time: '',
      shopList: [],
      summary: false,
      summaryHeight: 0,
      type: []
    }
  },
  created() {
    // 获取信息
    this.time = '1'
    this.changeTime('1')
    this.getInfo()
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      let accountNoStr = ''
      if (this.listQuery.account_no) {
        accountNoStr = this.listQuery.account_no.join(',')
      }
      const params = { ...this.listQuery, account_no: accountNoStr }
      ReceiptsPaymentDetails(params).then(response => {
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
      GetDfShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
          // this.$set(
          //   this.listQuery,
          //   'account_no',
          //   this.shopList[0].agency_account_no
          // )
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataByCodetype({
        codetype: 'real_time_settlement_acct_type'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.type = response.data.res_content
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
      this.listQuery.page_no = 1
      this.getList()
    },
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
    },
    typeReturn(i) {
      var typeName = ''
      for (let a = 0; a < this.type.length; a++) {
        if (this.type[a].value == i) {
          typeName = this.type[a].name
        }
      }
      return typeName
    },
    changeTime() {
      var date = new Date()
      if (this.time == '1') {
        this.listQuery.account_datetime_from = parseTime(
          new Date(date.getTime() - 7 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        )
      } else if (this.time == '2') {
        this.listQuery.account_datetime_from = parseTime(
          new Date(date.getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        )
      } else if (this.time == '3') {
        this.listQuery.account_datetime_from = parseTime(
          new Date(date.getTime() - 90 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        )
      }
      this.listQuery.account_datetime_to = parseTime(date, '{y}-{m}-{d}')
      // this.handleFilter();
    },
    handleDownload() {
      ExportReceiptsPayment(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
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
      values['amount'] = data.map(item => Number(item['amount']))
      values['goods_amount'] = data.map(item => Number(item['goods_amount']))
      values['balance'] = data.map(item => Number(item['balance']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          case 'amount':
            sums[index] = this.amountFormat(this.sum(values['amount']))
            break

          case 'goods_amount':
            sums[index] = this.amountFormat(this.sum(values['goods_amount']))
            break
          case 'balance':
            sums[index] = this.amountFormat(this.sum(values['balance']))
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
// {"search":[{"type":"input","placeholder":"订单查询","model":"trade_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"datepicker","placeholder":"结算时间始","model":"account_datetime_from"},{"type":"datepicker","placeholder":"结算时间止","model":"account_datetime_to"}],"add":{"show":false,"link":""},"table":[{"label":"时间","prop":"create_time","content":"create_time","type":"time"},{"label":"金额","prop":"amount","type":"text","content":"amount"},{"label":"账单类型","prop":"type","type":"text","content":"type"},{"label":"余额","prop":"balance","type":"text","content":"balance"},{"label":"备注","prop":"remark","content":"remark","type":"text"},{"label":"订单号","prop":"src_ids","content":"src_ids","type":"text"},{"label":"仓库","prop":"warehouse_name","type":"text","content":"warehouse_name"},{"label":"账务流水号","prop":"record_no","content":"record_no","type":"text"}],"name":"PaymentDetail","file":"account","pagesize":"20","port":"ReceiptsPaymentDetails"}
</script>

