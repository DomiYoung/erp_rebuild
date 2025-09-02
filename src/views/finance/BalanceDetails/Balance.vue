<template>
  <!-- 余额收支列表 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker
        v-trim
        v-model="listQuery.static_date"
        type="date"
        filterable
        class="filter-item"
        style="width: 200px;"
        placeholder="请选择账期"
        format="yyyy-MM"
        value-format="yyyy-MM"
        @keyup.enter.native="handleFilter"
        @change="handleFilter" />
      <el-input v-trim v-model="listQuery.company_name" placeholder="所属公司" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
      <el-input v-trim v-model="listQuery.customer_name" placeholder="请输入客户主体名称" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
      <el-select v-trim v-model="listQuery.currency_code" class="filter-item" clearable style="width: 200px;" placeholder="币种" filterable @keyup.enter.native="handleFilter" @change="handleFilter">
        <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <div class="search">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        <el-button v-waves :disabled="exportDisable" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出余额</el-button>
      </div>

    </div>

    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :summary-method="getSummaries"
      :show-summary="summary"
      :total="total"
      :list-loading="listLoading"
      height="72vh"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    />

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>查看明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>

</template>

<script>
import {
  GetPageList, // 列表接口
  ExportList // 导出接口
} from '@/api/finance'
import Apis from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, addClac } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Recombination from '@/components/Recombination'
import Mkstag from '@/components/Mkstag'
import { exportBlob } from '@/utils/index'
export default {
  name: 'Detailed',
  components: {
    Mkstag,
    Pagination,
    Contextmenu,
    AdvancedSearch,
    Recombination, // 包装,
    CommonTable
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      currencyList: [], // 币种
      pay_wayList: [], // 支付方式
      statusList: [], // 状态
      tableKey: 0,
      total: 0,
      field_conf: {},
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        static_date: new Date().toISOString().slice(0, 7),
        company_name: '',
        customer_name: '',
        currency_code: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      summary: false,
      summaryHeight: 0,
      sum_data: 0,
      exportDisable: false
    }
  },

  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    this.getInfo()
    this.getList()
  },
  beforeDestroy() { // 在组件销毁之前清除自定义事件
    this.$bus.$off('handleLook')
  },
  methods: {
    parseTime,
    amountFormat,
    addClac,
    exportBlob,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 导出
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      const params = {
        docModel: 'CustomerDepositStatic',
        queryName: 'GetCustomerDepositStatic',
        query: listQuery
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then(res => {
        this.exportDisable = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    },
    // 请求公用接口
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then(res => {
        if (res.data.res_status_code == 0) {
          this[list] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getInfo() {
      this.requestCommon('currency', 'currencyList')// 币种
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      const params = {
        docModel: 'CustomerDepositStatic',
        queryName: 'GetCustomerDepositStatic',
        page_size: this.listQuery.page_size,
        page_no: this.listQuery.page_no,
        query: listQuery
      }
      GetPageList(params).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.data_list.filter((v) => v.id !== 0)
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 查看明细
    handleLook(row) {
      // 告诉兄弟组件--搜索项赋值
      this.$bus.$emit('handleLook', row)
      // 告诉父组件--跟换tab
      this.$emit('handleLook')
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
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
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['order_amount'] = data.map(item => Number(item['order_amount']))
      values['balance_paid_amount'] = data.map(item => Number(item['balance_paid_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'order_amount':
            sums[index] = this.sum(values['order_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'balance_paid_amount':
            sums[index] = this.sum(values['balance_paid_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    }
  }
}
</script>

<style scoped>
.search {
float:right;
}
</style>
