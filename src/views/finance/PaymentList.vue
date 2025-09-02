<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.payment_type" clearable filterable placeholder="单据类型" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.payment_form_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.organization_id" clearable filterable placeholder="选择公司" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.paid_account_pay" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.provider_name" placeholder="供应商名称" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.create_user_name" placeholder="建单人" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.spec_no" placeholder="商品编码" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="listQuery.create_time"
            :picker-options="pickerOptions"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            range-separator="-"
            start-placeholder="制单日期"
            end-placeholder="结束日期" />
          <el-select v-trim v-model="listQuery.audit_status" clearable filterable placeholder="审批状态" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.request_status" clearable multiple collapse-tags filterable placeholder="订单状态" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.payment_request_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves :disabled="exportExcelFlag" :icon="exportExcelFlag? 'el-icon-loading':'el-icon-download'" class="filter-item hasIcon-btn" round type="default" @click="handleExport">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="付款单号" prop="payment_no">
                  <el-input v-trim v-model="listQuery.payment_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="钉钉/飞书申请单号" prop="ding_code">
                  <el-input v-trim v-model="listQuery.ding_code" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="源单单号" prop="business_no">
                  <el-input v-trim v-model="listQuery.business_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="相关单号" prop="correlation_no">
                  <el-input v-trim v-model="listQuery.correlation_no" placeholder="采购单、推广单、合同号、提单号" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="付款事由" prop="payment_description">
                  <el-input v-trim v-model="listQuery.payment_description" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name + '(' + item.value +')'" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="支付金额" prop="payable_amount_start">
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.payable_amount_start" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.payable_amount_end" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="期望付款日期">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.payable_date"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="实付日期">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.payment_date"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input
                    v-trim
                    v-model="listQuery.update_user_name"
                    placeholder="请填写"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.update_time"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="付款方式" prop="paid_type">
                  <el-select v-trim v-model="listQuery.paid_type" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.paid_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-query="listQuery"
      :list-loading="listLoading"
      :summary-method="getSummary"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation" >
      <template slot="payment_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.payment_no }}</a>
      </template>
      <!-- 订单状态 -->
      <template slot="request_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.request_status==1" size="mini" icon="el-icon-position" @click.native="getDingApprovalStatus(activeTableRow)">
          <span>获取钉钉/飞书审批状态</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import { getBaseData } from '@/utils/paymentOrder'
import {
  PaymentRequestList,
  GetDingRequest,
  SyncDingTalkApprovalStatus,
  ExportPaymentRequestList
} from '@/api/finance'
import { GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import { number_format, addClac } from '@/utils/index'

export default {
  name: 'PaymentList',
  components: { Contextmenu, AdvancedSearch, CommonTable },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        payment_date: [],
        payable_date: [],
        update_time: [],
        create_time: [],
        request_status: ['1'],
        payment_type: '',
        organization_id: '',
        provider_name: '',
        payment_no: '',
        audit_status: '',
        business_no: '',
        correlation_no: '',
        currency_code: '',
        remark: '',
        create_user_name: '',
        update_user_name: '',
        ding_code: '',
        payment_description: '',
        payable_amount_start: undefined,
        spec_no: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      baseInfo: {},

      pickerOptions: [],
      sessionData: {
        query: {}
      }, // sessionStorage存储数据
      fieldConf: {},
      exportExcelFlag: false
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    // 同步钉钉/飞书
    handleDing() {
      GetDingRequest().then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async getInfo() {
      await getBaseData().then((data) => {
        this.baseInfo = data
      })
      await GetUserPower({ modular_key: 'payment_apply' }).then((response) => {
        if (response.data.res_status_code === '0') {
          // 如果有审核权限，默认选待审核
          if (response.data.res_content) {
            this.$set(this.listQuery, 'audit_status', '10')
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(err => {
        console.log(err)
      })
      if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
        this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name)).query
        if (this.listQuery.documents_no) {
          this.$set(this.listQuery, 'payment_no', this.listQuery.documents_no)
          delete this.listQuery.documents_no
          this.$set(this.listQuery, 'audit_status', '')
        }
      }
      this.getList()
    },
    // 获取列表
    getList(data = {}) {
      const listQuery = Object.assign({}, this.listQuery) // 默认查询
      // 建单起止日期
      if (this.listQuery.create_time && this.listQuery.create_time.length > 0) {
        listQuery.create_time_from = this.listQuery.create_time[0]
        listQuery.create_time_to = this.listQuery.create_time[1]
      } else {
        listQuery.create_time_from = ''
        listQuery.create_time_to = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_from = this.listQuery.update_time[0]
        listQuery.update_time_to = this.listQuery.update_time[1]
      } else {
        listQuery.update_time_from = ''
        listQuery.update_time_to = ''
      }
      // 实付起止日期
      if (this.listQuery.payment_date && this.listQuery.payment_date.length > 0) {
        listQuery.payment_date_from = this.listQuery.payment_date[0]
        listQuery.payment_date_to = this.listQuery.payment_date[1]
      } else {
        listQuery.payment_date_from = ''
        listQuery.payment_date_to = ''
      }
      // 期望付款日期
      if (this.listQuery.payable_date && this.listQuery.payable_date.length > 0) {
        listQuery.payable_date_from = this.listQuery.payable_date[0]
        listQuery.payable_date_to = this.listQuery.payable_date[1]
      } else {
        listQuery.payable_date_from = ''
        listQuery.payable_date_to = ''
      }
      if (data.tableListQuery) {
        this.sessionData.query = Object.assign(listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        this.sessionData.query = Object.assign({}, listQuery)
      }
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.listQuery['request_status'] && (this.sessionData.query.request_status = this.listQuery['request_status'].join(','))
      delete this.sessionData.query.create_time
      delete this.sessionData.query.update_time
      delete this.sessionData.query.payment_date
      delete this.sessionData.query.payable_date
      this.listLoading = true
      PaymentRequestList(this.sessionData.query).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.payment_request_status &&
        this.baseInfo.payment_request_status.forEach(element => {
          if (element.value === row.request_status) {
            if (row.approver_user_name && row.request_status === '1') {
              const approverList = row.approver_user_name.split(',')
              if (approverList.length > 1) {
                row.name = approverList[0] + '等' + approverList.length + '人审核中'
              } else {
                row.name = approverList[0] + '审核中'
              }
            } else {
              row.name = element.name
            }
            returnVal.push(row.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 清空查询条件
    clearQuery() {
      this.$set(this.listQuery, 'payable_amount_end', undefined)
      this.$refs['searchForm'].resetFields()
      this.listQuery.update_time = []
      this.listQuery.payment_date = []
      this.listQuery.payable_date = []
      this.handleFilter()
    },
    // 导出
    handleExport() {
      this.exportExcelFlag = true
      ExportPaymentRequestList(this.sessionData.query).then(res => {
        this.exportExcelFlag = false
        if (res.data.res_status_code === '0') {
          const _res_content = res.data.res_content
          setTimeout(window.open(_res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.commonTable.setCurrentRow(row)
      this.activeTableRow = row
    },
    // 获取钉钉/飞书审批状态
    getDingApprovalStatus(row) {
      SyncDingTalkApprovalStatus({ id: row.id }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpenDetail(row) {
      this.$router.push({
        path: 'editPaymentOrder',
        query: {
          backUrl: 'paymentList',
          flag: 3, // 1 新增 2 修改 3 查看
          id: row.id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    // 合计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['payable_amount'] = data.map(item => {
        if (item.currency_code != 'CNY') {
          return Number(item.payable_amount * item.currency_rate)
        } else {
          return Number(item['payable_amount'])
        }
      })
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'payable_amount':
            sums[index] = this.sum(values['payable_amount'])
            sums[index] = 'CNY ' + this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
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
    number_format,
    addClac
  }
}
</script>
