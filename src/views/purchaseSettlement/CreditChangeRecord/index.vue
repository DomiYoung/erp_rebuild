<!--
 * @Descripttion: 供应商信用票使用流水列表
 * @Author: etong
 * @Date: 2021-03-15 16:38:19
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-27 10:47:36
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
          <el-select v-trim v-model="listQuery.status" class="filter-item wth_150" clearable placeholder="单据状态">
            <el-option v-for="item in baseInfo.provider_credit_change_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves :icon="downFlag?'el-icon-loading':'el-icon-download'" :disabled="downFlag" class="filter-item hasIcon-btn" round type="default" @click="handleDownload">导出</el-button>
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
                <el-form-item label="旺店通单号" prop="correlation_no">
                  <el-input v-trim v-model="listQuery.correlation_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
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
                <el-form-item label="流水备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="结存" prop="left_amount_start">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.left_amount_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.left_amount_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="金额" prop="amount_start">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.amount_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.amount_end"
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
                <el-form-item label="创建人" prop="create_user">
                  <el-input
                    v-trim v-model="listQuery.create_user"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建日期">
                  <el-date-picker
                    v-trim v-model="create_time"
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
                <el-form-item label="修改人" prop="update_user">
                  <el-input
                    v-trim v-model="listQuery.update_user"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期">
                  <el-date-picker
                    v-trim v-model="update_time"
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
    <CommonTable ref="commonTable" :list="list" :total="total" :field-conf="fieldConf" :list-query="listQuery" :list-loading="listLoading" height="72vh" @refresh="getList">
      <!-- 单据状态 -->
      <template slot="status_code" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/creditNoteInfo'
import { GetBaseData } from '@/api/common'
import AdvancedSearch from '@/components/AdvancedSearch'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import { number_format, deepClone } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'CreditNoteList',
  directives: { waves },
  components: {
    HeaderContextmenu,
    AdvancedSearch,
    CommonTable,
    SupplierTemplate
  },
  data() {
    return {
      total: 0,
      create_time: [],
      update_time: [],
      baseInfo: {},
      list: [],
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        org_code: '',
        provider_name: '',
        credit_note_no: '',
        provider_ref_no: '',
        status: '',
        source_order_no: '',
        correlation_no: '',
        currency_code: '',
        remark: '',
        left_amount_start: undefined,
        amount_start: undefined,
        create_user: '',
        update_user: ''
      },
      activeTableRow: {},
      fieldConf: {},
      tableListQuery: {},
      downFlag: false
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    number_format,
    deepClone,
    getInfo() {
      GetBaseData({
        codetypes: 'provider_credit_change_status,paid_account'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList(data = {}) {
      data.tableListQuery ? this.tableListQuery = data.tableListQuery : ''
      const listQuery = this.formatQuery()
      this.listLoading = true
      Api.GetCreditChangeRecord({ ...listQuery, ...this.tableListQuery }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.fieldConf = res.data.res_content.field_conf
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
    handleDownload() {
      const params = Object.assign(this.formatQuery(), this.tableListQuery)
      params.export = 1 // 区分导出和查询
      this.downFlag = true
      Api.GetCreditChangeRecord(params).then((res) => {
        this.downFlag = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    formatQuery() {
      const listQuery = Object.assign({}, this.listQuery)
      // 创建起止日期
      if (this.create_time && this.create_time.length > 0) {
        listQuery.create_date_start = this.create_time[0]
        listQuery.create_date_end = this.create_time[1] + ' 23:59:59 '
      } else {
        listQuery.create_date_start = ''
        listQuery.create_date_end = ''
      }
      // 修改起止日期
      if (this.update_time && this.update_time.length > 0) {
        listQuery.update_date_start = this.update_time[0]
        listQuery.update_date_end = this.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_date_start = ''
        listQuery.update_date_end = ''
      }
      return listQuery
    },
    // 清空查询条件
    clearQuery() {
      this.$set(this.listQuery, 'left_amount_end ', undefined)
      this.$set(this.listQuery, 'amount_end', undefined)
      this.$refs['searchForm'].resetFields()
      this.update_time = []
      this.create_time = []
      this.handleFilter()
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.provider_credit_change_status &&
        this.baseInfo.provider_credit_change_status.forEach(element => {
          if (element.value === row.status_code) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    }
  }
}
</script>
