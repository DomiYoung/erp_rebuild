<template>
  <div>
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.payment_account_name" placeholder="支付账号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.recharge_trade_no" placeholder="支付宝订单号/线下汇款流水号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.agency_account_no" clearable filterable placeholder="账户名称" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in agency_accountList" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.pay_type" clearable filterable placeholder="支付类型" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in payTypeList" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.company_name" clearable filterable placeholder="公司名称/个人" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in company_nameList" :key="item" :label="item" :value="item"/>
      </el-select>
      <el-select v-trim v-model="listQuery.pay_status" filterable placeholder="充值状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in pay_status_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.begin_time" type="date" placeholder="选择时间始" format="yyyy-MM-dd" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;"/>
      <el-date-picker v-trim v-model="listQuery.end_time" type="date" placeholder="选择时间止" format="yyyy-MM-dd" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;"/>
      <el-select v-trim v-model="listQuery.disable_flag" clearable filterable placeholder="账户状态" style="width: 100px" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in disable_flag_list" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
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
      <el-table-column label="序号" type="index" align="center" width="50"/>
      <el-table-column label="充值时间" sortable="custom" width="140" prop="recharege_time" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.recharege_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="支付宝订单号/线下汇款流水号" min-width="200" sortable="custom" prop="recharge_trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.recharge_trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="公司名称" width="280" sortable="custom" prop="company_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户名称" sortable="custom" width="200" prop="account_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.account_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户状态" width="80" sortable prop="disable_flag_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.disable_flag_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="打款账户" sortable="custom" prop="account_company" align="center" width="100" show-overflow-tooltip>
        <template slot-scope="scope">
          <span v-if="scope.row.account_company == &quot;1&quot;">上海缙嘉</span>
          <span v-if="scope.row.account_company == &quot;2&quot;">香港芳星</span>
          <span v-if="scope.row.account_company == &quot;3&quot;">缙嘉和芳星</span>
        </template>
      </el-table-column>
      <el-table-column label="打款人" sortable="custom" width="100" prop="pay_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="帐户编号" sortable="custom" width="160" prop="account_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.account_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="虚拟打款账号" sortable="custom" prop="pay_account_no" align="center" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_account_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="充值金额" sortable="custom" width="100" prop="agency_amount" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.agency_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="支付类型" sortable="custom" width="100" prop="pay_type" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.pay_type == '00'">线下汇款</el-tag>
          <el-tag v-if="scope.row.pay_type == '01'" type="success">支付宝</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="支付账号" sortable="custom" width="180" prop="pay_account_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_account_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="凭证" width="100" align="center">
        <template slot-scope="scope">
          <a v-if="scope.row.url" :href="scope.row.url" target="view_window">
          <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="90" sortable="custom" prop="pay_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.pay_status==0" type="primary">未申请</el-tag>
          <el-tag v-if="scope.row.pay_status==1" type="primary">已申请</el-tag>
          <el-tag v-if="scope.row.pay_status==2" type="success">已入账</el-tag>
          <el-tag v-if="scope.row.pay_status==3" type="warning">已拒绝 </el-tag>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAgencyApplyChargingRequestList,
  GetAgencyBelongCompany, AgencyApplyChargingRequestListExport
} from '@/api/account'
import { GetAgencyAccountNoDisable } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { amountFormat } from '@/utils/index'
export default {
  name: 'RechargeApply',
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    disable_flag_list: {
      type: Array,
      default: () => []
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
        pay_status: -1,
        disable_flag: '0'
      }, // 搜索条件
      list: [],
      agency_accountList: [],
      payTypeList: [
        {
          label: '线下汇款',
          value: '00'
        },
        {
          label: '支付宝',
          value: '01'
        }
      ], // 支付类型
      company_nameList: [], // 公司名称/个人
      pay_status_list: [
        {
          label: '全部充值状态',
          value: -1
        },
        {
          label: '未申请',
          value: 0
        },
        {
          label: '已申请',
          value: 1
        },
        {
          label: '已入账',
          value: 2
        },
        {
          label: '已拒绝',
          value: 3
        }
      ],
      summary: false,
      summaryHeight: 0
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    parseTime,
    getList() {
      this.listLoading = true
      GetAgencyApplyChargingRequestList(this.listQuery).then(response => {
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
      GetAgencyAccountNoDisable().then(response => {
        if (response.data.res_status_code == 0) {
          this.agency_accountList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetAgencyBelongCompany().then(response => {
        if (response.data.res_status_code == 0) {
          this.company_nameList = response.data.res_content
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
    amountFormat,
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = data.map(item => Number(item['agency_amount']))
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '单页合计：'
          return
        }
        if (column.property === 'agency_amount') {
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr)
              if (!isNaN(value)) {
                return prev + curr
              } else {
                return prev
              }
            }, 0)
            sums[index] = this.amountFormat(sums[index])
          } else {
            sums[index] = ''
          }
        }
      })
      return sums
    },
    handleDownload() {
      AgencyApplyChargingRequestListExport(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
// {"search":[{"type":"select","placeholder":"账户","model":"agency_account_no","dataname":"","func":"GetAgencyAccountNoDisable","label":"account_name","value":"account_no","format":"","data":"agency_accountList"},{"type":"input","placeholder":"审批状态","model":"status"},{"placeholder":"付款账户名","model":"payment_account_name","type":"input"}],"add":{"show":false,"link":""},"table":[{"prop":"request_agency_account_no","content":"request_agency_account_no","type":"text","label":"账户号"},{"label":"申请单号","prop":"request_id","content":"request_id","type":"text"},{"label":"申请人","prop":"request_user","content":"request_user","type":"text"},{"label":"付款账户名","prop":"payment_account_name","content":"payment_account_name","type":"text"},{"label":"申请金额","prop":"request_amount","content":"request_amount","type":"text"},{"label":"凭证","prop":"url","content":"url","type":"pic"},{"label":"状态","prop":"status","type":"tag","content":"status","enum":[{"status_code":"0","type":"primary","status":"未申请"},{"type":"primary","status_code":"1","status":"已申请"},{"type":"success ","status_code":"2","status":"已审批"},{"status_code":"3","status":"已拒绝 ","type":"warning "}]}],"name":"rechargeApply","file":"account","pagesize":"50","port":"GetAgencyApplyChargingRequestList"}
</script>

