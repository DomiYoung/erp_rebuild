<!--
 * @Descripttion: 供应商信用票列表
 * @Author: etong
 * @Date: 2021-03-15 16:38:19
 * @LastEditors: WangQi
 * @LastEditTime: 2021-07-06 11:45:28
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.org_code" class="filter-item wth_150" clearable filterable placeholder="选择公司">
            <el-option v-for="item in baseInfo.paid_account" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.credit_note_no" placeholder="请输入信用票单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.provider_ref_no" placeholder="请输入供应商参考号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.approval_status" class="filter-item wth_150" clearable placeholder="审批状态">
            <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.credit_status" class="filter-item wth_150" clearable multiple collapse-tags placeholder="订单状态">
            <el-option v-for="item in baseInfo.provider_credit_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <div>
            <el-button v-waves class="filter-item primary-btn" round type="primary" icon="el-icon-plus" @click="createCreditNote">新建</el-button>
            <el-button v-waves class="filter-item" round type="" icon="el-icon-download" @click="handleDownload">导出</el-button>
          </div>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="源单单号" prop="source_order_no">
                  <el-input v-trim v-model="listQuery.source_order_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="旺店通单号" prop="source_order_wdt_no">
                  <el-input v-trim v-model="listQuery.source_order_wdt_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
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
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="剩余金额" prop="surplus_amount_begin">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.surplus_amount_begin"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.surplus_amount_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="已使用金额" prop="used_amount_begin">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.used_amount_begin"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.used_amount_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input
                    v-trim v-model="listQuery.create_user_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建日期">
                  <el-date-picker
                    v-trim v-model="listQuery.create_time"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input
                    v-trim v-model="listQuery.update_user_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期">
                  <el-date-picker
                    v-trim v-model="listQuery.update_time"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"/>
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
      :summary-method="summaryMethod"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation">
      <template slot="credit_note_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.credit_note_no }}</a>
      </template>
      <!-- 订单状态 -->
      <template slot="status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow,'3')">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status === 0" size="mini" icon="el-icon-edit" @click.native="handleOpenDetail(activeTableRow,'2')">
          <span>编辑单据</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/creditNoteInfo'
import { GetUserPower } from '@/api/common'
import { getBaseData } from '@/utils/purchaseSettlement'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import { number_format, deepClone, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'CreditNoteList',
  directives: { waves },
  components: {
    Contextmenu,
    HeaderContextmenu,
    AdvancedSearch,
    CommonTable,
    SupplierTemplate
  },
  data() {
    return {
      total: 0,
      baseInfo: {},
      list: [],
      listLoading: false,
      sessionData: {
        query: {}
      }, // sessionStorage存储数据
      storageData: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        create_time: [],
        update_time: [],
        org_code: '',
        provider_name: '',
        credit_note_no: '',
        provider_ref_no: '',
        credit_status: ['0', '10', '20', '30'],
        approval_status: '',
        currency_code: '',
        source_order_no: '',
        source_order_wdt_no: '',
        remark: '',
        create_user_name: '',
        update_user_name: ''
      },
      activeTableRow: {},
      fieldConf: {},
      multipleSelection: [],
      flag: '' // 1 新增 2 修改 3 查看
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    number_format,
    deepClone,
    addClac,
    async getInfo() {
      await getBaseData().then((data) => {
        this.baseInfo = data
      })
      await GetUserPower({ modular_key: 'po_credit_note_apply' }).then((response) => {
        if (response.data.res_status_code === '0') {
          // 如果有审核权限，默认选待审核
          if (response.data.res_content) {
            this.$set(this.listQuery, 'approval_status', '10')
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
      this.storageData = JSON.parse(sessionStorage.getItem(this.$route.name))
      if (this.storageData) {
        this.listQuery = this.storageData.query
        if (this.listQuery.documents_no) {
          this.$set(this.listQuery, 'credit_note_no', this.listQuery.documents_no)
          delete this.listQuery.documents_no
          this.$set(this.listQuery, 'approval_status', '')
        }
      }
      this.getList()
    },
    initListQuery(data = {}) {
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.sessionData.query = Object.assign(this.listQuery, tableListQuery)
      const listQuery = deepClone(this.sessionData.query)
      // 创建起止日期
      if (this.listQuery.create_time && this.listQuery.create_time.length > 0) {
        listQuery.create_time_begin = this.listQuery.create_time[0]
        listQuery.create_time_end = this.listQuery.create_time[1] + ' 23:59:59 '
      } else {
        listQuery.create_time_begin = ''
        listQuery.create_time_end = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_begin = this.listQuery.update_time[0]
        listQuery.update_time_end = this.listQuery.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_time_begin = ''
        listQuery.update_time_end = ''
      }
      this.listQuery['credit_status'] && (listQuery.credit_status = this.listQuery['credit_status'].join(','))
      delete listQuery.create_time
      delete listQuery.update_time
      return listQuery
    },
    getList(data = {}) {
      const listQuery = this.initListQuery()
      this.listLoading = true
      Api.GetCreditNoteList(listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.fieldConf = res.data.res_content.field_conf
          if (this.storageData && this.storageData.activeTableRow && this.list.length > 0) {
            this.list.forEach(element => {
              if (element.id === this.storageData.activeTableRow.id) {
                this.$refs.commonTable.setCurrentRow(element) // 循环list，点亮进入 详情页前的数据
              }
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 清空查询条件
    clearQuery() {
      this.$set(this.listQuery, 'surplus_amount_end ', undefined)
      this.$set(this.listQuery, 'used_amount_end', undefined)
      this.$refs['searchForm'].resetFields()
      this.listQuery.update_time = []
      this.listQuery.create_time = []
      this.handleFilter()
    },
    // 详情
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.$router.push({
        path: 'editCreditNoteInfo',
        query: {
          backUrl: 'creditNoteList',
          flag: flag, // 1 新增 2 修改 3 查看
          id: row.id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.provider_credit_status &&
        this.baseInfo.provider_credit_status.forEach(element => {
          if (element.value == row.status) {
            if (row.approver_user_name && row.status === 10) {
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
    // 新建
    createCreditNote() {
      this.$router.push({
        name: 'createCreditNoteInfo',
        query: {
          backUrl: 'creditNoteList',
          flag: 1,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    handleDownload() {
      const listQuery = this.initListQuery()
      Api.ExportCreditNoteListDetailPageList({ ...listQuery }).then(res => {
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
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['total_amount'] = data.map(item => Number(item['total_amount']))
      values['surplus_amount'] = data.map(item => Number(item['surplus_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'total_amount':
            sums[index] = this.sum(values['total_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'surplus_amount':
            sums[index] = this.sum(values['surplus_amount'])
            sums[index] = this.number_format(sums[index])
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
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.commonTable.setCurrentRow(row)
      this.activeTableRow = row
    }
  }
}
</script>
