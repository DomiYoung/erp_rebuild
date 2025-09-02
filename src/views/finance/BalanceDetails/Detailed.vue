<template>
  <!-- 余额收支列表 -->
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.pay_way" clearable class="filter-item" style="width: 200px;" placeholder="支付方式" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in pay_wayList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-date-picker
        v-trim
        v-model="listQuery.time"
        value-format="yyyy-MM-dd"
        clearable
        style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
        type="daterange"
        range-separator="——"
        start-placeholder="支付日期"
        end-placeholder="结束日期"
        @keyup.enter.native="handleFilter"
        @change="handleFilter"/>
      <el-input v-trim v-model="listQuery.us_company_name" placeholder="所属公司" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
      <el-input v-trim v-model="listQuery.company_name" placeholder="请输入客户主体名称" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
      <el-select v-trim v-model="listQuery.currency_code" class="filter-item" clearable style="width: 200px;" placeholder="币种" filterable @keyup.enter.native="handleFilter" @change="handleFilter">
        <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.pay_no" placeholder="请输入相关收款号" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
      <el-select v-trim v-model="listQuery.type_name" class="filter-item" clearable style="width: 200px;" placeholder="类型" filterable @keyup.enter.native="handleFilter" @change="handleFilter">
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.status" class="filter-item" clearable style="width: 200px;" placeholder="状态" filterable @keyup.enter.native="handleFilter" @change="handleFilter">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <div class="search">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出流水</el-button>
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
      @rowClick="rowClickHandle"
      @refresh="getList"
    />
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="body" class="table-wrapper">
          <el-table
            v-loading="detailsListLoading"
            ref="table"
            :data="IdList"
            :row-class-name="'cp'"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%"
            header-cell-class-name="headerstyle">
            <el-table-column label="交易单号" sortable="custom" prop="srcTid" align="center"/>
            <el-table-column label="JY单号" sortable="custom" prop="tradeNo" align="center"/>
            <el-table-column label="金额" sortable="custom" prop="amount" align="left"/>
            <el-table-column label="币种" sortable="custom" prop="currencyCode" align="left"/>
            <el-table-column label="推送月" sortable="custom" prop="pushTime" align="left"/>
          </el-table>
        </div>
      </BottomPopover>
    </div>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.uncheck != 1" size="mini" icon="el-icon-refresh-right" @click.native="handleBackAudit(activeTableRow)">
          <span>反审核</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 反审核 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisible" :append-to-body="true" title="反审核" width="600px">
      <el-form ref="send" :model="formdata" :rules="sendForm" label-width="100px">
        <el-form-item label="备注" prop="remark">
          <el-input v-trim :rows="3" v-model="formdata.remark" type="textarea"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">关 闭</el-button>
        <el-button type="primary" @click="handleSaveBackAudit">确 定</el-button>
      </span>
    </el-dialog>
  </div>

</template>

<script>
import {
  GetDepositRecord, // 列表接口
  ExportDepositRecord, // 导出接口
  ChangeFinancePublishStatus, // 反审核确定
  GetDepositDetailsOrderList
} from '@/api/finance'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, addClac } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Recombination from '@/components/Recombination'
import Mkstag from '@/components/Mkstag'
export default {
  name: 'Detailed',
  components: {
    Mkstag,
    Pagination,
    Contextmenu,
    AdvancedSearch,
    Recombination, // 包装,
    CommonTable,
    BottomPopover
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
      IdList: [],
      currencyList: [], // 币种
      pay_wayList: [], // 支付方式
      statusList: [], // 状态
      typeList: [], // 类型
      tableKey: 0,
      total: 0,
      field_conf: {},
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        time: []
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      summary: false,
      summaryHeight: 0,
      sum_data: 0,
      dialogTableVisible: false,
      formdata: {
        remark: ''
      },
      sendForm: {
        remark: [{ required: true, message: '请输入备注', trigger: 'blur' }]
      },
      visible: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsListLoading: false
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    this.$bus.$on('handleLook', val => {
      this.listQuery.us_company_name = val.company_name
      this.listQuery.company_name = val.customer_name
      // 处理时间区间
      this.mouthHandle(val.static_date)
      this.getList()
    })
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,
    addClac,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 处理余额传入的时间
    mouthHandle(data) {
      console.log('data-----', data, data.split('-'))
      const list = data.split('-')
      const date = new Date(list[0], list[1], 0)
      this.listQuery.pay_time_start = data + '-01'
      this.listQuery.pay_time_end = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate()
      this.listQuery.time = [this.listQuery.pay_time_start, this.listQuery.pay_time_end]
    },
    // 导出
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      // 下单日期
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.pay_time_start = this.listQuery.time[0]
        listQuery.pay_time_end = this.listQuery.time[1]
      } else {
        listQuery.pay_time_start = ''
        listQuery.pay_time_end = ''
      }
      ExportDepositRecord(listQuery).then(res => {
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
      this.requestCommon('customer_deposit_change_tbl_pay_way', 'pay_wayList')// 支付方式
      this.requestCommon('customer_deposit_change_tbl_status', 'statusList')// 状态
      this.requestCommon('customer_deposit_change_tbl_type', 'typeList')// 状态
      this.requestCommon('currency', 'currencyList')// 币种
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // 下单日期
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.pay_time_start = this.listQuery.time[0]
        listQuery.pay_time_end = this.listQuery.time[1]
      } else {
        listQuery.pay_time_start = ''
        listQuery.pay_time_end = ''
      }
      GetDepositRecord(listQuery).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.data_list
          // 因为后台数据没有唯一标识
          this.list.forEach((item, index) => {
            item.index = index
          })
          this.total = res.data.res_content.total_count
          //   this.sum_data = res.data.res_content.sum_data
          this.field_conf = res.data.res_content.field_conf
          //   this.$nextTick(() => {
          //     this.$refs['table'].doLayout()
          //   })
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            // this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 反审核
    handleBackAudit(row) {
      this.dialogTableVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
      })
    },
    // 反审核确定按钮
    handleSaveBackAudit() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          ChangeFinancePublishStatus({
            id: this.activeTableRow.id,
            action_name: 'check_cancel',
            remark: this.formdata.remark
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.dialogTableVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    rowClickHandle(childProps) {
      const { row } = childProps
      this.GetDepositDetailsOrderListHandle(row)
    },
    GetDepositDetailsOrderListHandle(row) {
      const params = {
        srcTradeNo: row.pay_no
      }
      GetDepositDetailsOrderList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.IdList = res.data.res_content
          this.IdList.length < 1 ? this.visible = false : this.visible = true
        }
      })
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
.tableHeader {
  height: 20px;
}
</style>
