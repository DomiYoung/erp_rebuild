<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.company_id" filterable placeholder="公司" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" @change="handleChangeCompany">
        <el-option v-for="item in companyList" :key="item.id" :label="item.enterprice_name" :value="item.id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.account_no" filterable clearable placeholder="账户" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in accountList" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.from_time" :clearable="false" type="date" placeholder="时间起" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.to_time" :clearable="false" type="date" placeholder="时间止" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-radio-group v-trim v-model="time" class="filter-item" @change="changeTime">
        <el-radio-button label="1" value="1">一周</el-radio-button>
        <el-radio-button label="2" value="2">一个月</el-radio-button>
        <el-radio-button label="3" value="3">三个月</el-radio-button>
      </el-radio-group>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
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
      <el-table-column label="帐号名" sortable="custom" prop="account_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.account_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户状态" width="80" sortable prop="disable_flag_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.disable_flag_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名" sortable="custom" prop="shop_name" width="200" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="期初金额" sortable="custom" prop="beginning_balance" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.beginning_balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="期初积分" sortable="custom" prop="beginning_points" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.beginning_points }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="充值金额" sortable="custom" prop="recharge_amount" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.recharge_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="充值积分" sortable="custom" prop="recharge_points" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.recharge_points }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="结算金额" sortable="custom" prop="settle_amount" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.settle_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="结算积分" sortable="custom" prop="settle_points" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.settle_points }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="退款金额" sortable="custom" prop="refund_amount" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.refund_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="退款积分" sortable="custom" prop="refund_points" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.refund_points }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="期末金额" sortable="custom" prop="ending_balance" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.ending_balance) }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='期末积分' sortable="custom" prop='ending_points' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.ending_points}}</span>
                </template>
            </el-table-column> -->
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAccountInOutSum,
  GetAccountCompany,
  GetAccountByCompanyID,
  GetDfShopList
} from '@/api/warehouse'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'PaymentSummary',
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
        direction: ''
      }, // 搜索条件
      list: [],
      accountList: [],
      companyList: [],
      time: '',
      summary: false,
      summaryHeight: 0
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
      const listQuery = Object.assign({}, this.listQuery)
      listQuery.to_time = listQuery.to_time + ' 23:59:59'
      GetAccountInOutSum(listQuery).then(response => {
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
      GetAccountCompany().then(response => {
        if (response.data.res_status_code == 0) {
          this.companyList = response.data.res_content
          this.$set(
            this.listQuery,
            'company_id',
            this.companyList[0].agency_account_no
          )
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleChangeCompany() {
      GetAccountByCompanyID({ company_id: this.listQuery.company_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.accountList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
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
    changeTime() {
      var date = new Date()
      if (this.time == '1') {
        this.$set(
          this.listQuery,
          'from_time',
          parseTime(
            new Date(date.getTime() - 7 * 24 * 60 * 60 * 1000),
            '{y}-{m}-{d}'
          )
        )
      } else if (this.time == '2') {
        this.$set(
          this.listQuery,
          'from_time',
          parseTime(
            new Date(date.getTime() - 30 * 24 * 60 * 60 * 1000),
            '{y}-{m}-{d}'
          )
        )
      } else if (this.time == '3') {
        this.$set(
          this.listQuery,
          'from_time',
          parseTime(
            new Date(date.getTime() - 90 * 24 * 60 * 60 * 1000),
            '{y}-{m}-{d}'
          )
        )
      }
      this.$set(this.listQuery, 'to_time', parseTime(date, '{y}-{m}-{d}'))
      this.handleFilter()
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
      values['beginning_balance'] = data.map(item =>
        Number(item['beginning_balance'])
      )
      values['beginning_points'] = data.map(item =>
        Number(item['beginning_points'])
      )
      values['recharge_amount'] = data.map(item =>
        Number(item['recharge_amount'])
      )
      values['recharge_points'] = data.map(item =>
        Number(item['recharge_points'])
      )
      values['settle_amount'] = data.map(item => Number(item['settle_amount']))
      values['settle_points'] = data.map(item => Number(item['settle_points']))
      values['refund_amount'] = data.map(item => Number(item['refund_amount']))
      values['refund_points'] = data.map(item => Number(item['refund_points']))
      values['ending_balance'] = data.map(item =>
        Number(item['ending_balance'])
      )
      values['ending_points'] = data.map(item => Number(item['ending_points']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          // case "beginning_balance":
          //   sums[index] = this.amountFormat(
          //     this.sum(values["beginning_balance"])
          //   );
          //   break;
          // case "beginning_points":
          //   sums[index] = this.sum(values["beginning_points"]);
          //   break;
          case 'recharge_amount':
            sums[index] = this.amountFormat(
              this.sum(values['recharge_amount'])
            )
            break
          case 'recharge_points':
            sums[index] = this.sum(values['recharge_points'])
            break
          case 'settle_amount':
            sums[index] = this.amountFormat(this.sum(values['settle_amount']))
            break
          case 'settle_points':
            sums[index] = this.sum(values['settle_points'])
            break
          case 'refund_amount':
            sums[index] = this.amountFormat(this.sum(values['refund_amount']))
            break
          case 'refund_points':
            sums[index] = this.amountFormat(this.sum(values['refund_points']))
            break
          // case "ending_balance":
          //   sums[index] = this.amountFormat(this.sum(values["ending_balance"]));
          //   break;
          // case "ending_points":
          //   sums[index] = this.amountFormat(this.sum(values["ending_points"]));
          //   break;

          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    renderHeader(h, { column, $index }, index) {
      const message = [
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '期初金额', des: '时间范围内的初始账户余额' },
        { name: '期初积分', des: '时间范围内的初始账户积分' },
        { name: '充值金额', des: '时间范围内客户充值的总金额' },
        { name: '充值积分', des: '时间范围内客户充值的总积分' },
        { name: '结算金额', des: '时间范围内客户下单总金额' },
        { name: '结算积分', des: '时间范围内客户下单抵扣货款的总积分' },
        { name: '退款金额', des: '时间段范围内客户产生退货的总金额' },
        { name: '退款积分', des: '时间段范围内客户产生退货的总积分' },
        {
          name: '期末金额',
          des: '期末余额= 期初金额+充值金额-（下单金额-积分抵扣）+退货金额'
        },
        { name: '', des: '' }
      ]
      return h('span', {}, [
        h('span', {}, message[$index].name),
        h(
          'el-tooltip',
          {
            props: {
              placement: 'top-start',
              effect: 'dark',
              content: message[$index].des
            }
          },
          [h('i', { class: 'el-icon-info' }, '')]
        )
      ])
    },
    amountFormat
  }
}
// {"search":[{"type":"select","placeholder":"账户","model":"account_no","dataname":"","func":"GetAgencyAccount","label":"account_name","value":"account_no","format":"","data":"GetAgencyAccount"},{"placeholder":"时间起","model":"from_time","type":"datepicker"},{"type":"datepicker","placeholder":"时间止","model":"to_time"}],"add":{"show":false,"link":""},"table":[{"label":"帐号名","prop":"account_name","content":"account_name","type":"text"},{"label":"店铺名","prop":"shop_name","content":"shop_name","type":"text"},{"label":"期初金额","prop":"beginning_balance","content":"beginning_balance","type":"text"},{"label":"期初积分","prop":"beginning_points","content":"beginning_points","type":"text"},{"label":"充值金额","prop":"recharge_amount","content":"recharge_amount","type":"text"},{"label":"结算金额","prop":"settle_amount","content":"settle_amount","type":"text"},{"label":"结算积分","prop":"settle_points","content":"settle_points","type":"text"},{"label":"退款金额","prop":"refund_amount","content":"refund_amount","type":"text"},{"label":"退款积分","prop":"refund_points","content":"refund_points","type":"text"},{"label":"期末金额","prop":"ending_balance","content":"ending_balance","type":"text"},{"label":"期末积分","prop":"ending_points","content":"ending_points","type":"text"}],"name":"PaymentSummary","file":"warehouse","pagesize":"50","port":"GetAccountInOutSum","iscontextmenu":false,"isCustomize":false}
</script>

