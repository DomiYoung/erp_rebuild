<!--
 * @Descripttion: 采购预付申请单列表
 * @Author: etong
 * @Date: 2021-03-15 16:38:19
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-17 10:01:29
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.prepay_nc_org_no" class="filter-item wth_150" clearable filterable placeholder="选择公司">
            <el-option v-for="item in baseInfo.paid_account" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.prepay_provider_name" placeholder="请输入供应商名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.commission_purchase_no" placeholder="请输入采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.request_no" placeholder="请输入预付申请单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.wdt_purchase_no" placeholder="请输入旺店通采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim v-model="listQuery.time1"
            :picker-options="pickerOptions"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            range-separator="-"
            start-placeholder="申请日期"
            end-placeholder="结束日期" />
          <el-select v-trim v-model="listQuery.audit_status" class="filter-item wth_150" clearable placeholder="审批状态">
            <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.apply_status" class="filter-item wth_150" clearable multiple collapse-tags placeholder="单据状态">
            <el-option v-for="item in baseInfo.purchase_prepay_apply_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves :icon="downFlag?'el-icon-loading':'el-icon-download'" :disabled="downFlag" class="filter-item hasIcon-btn" round type="default" @click="handleExport">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name + '(' + item.value +')'" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预付金额" prop="apply_total_amount_begin">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.apply_total_amount_begin"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.apply_total_amount_end"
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
                <el-form-item label="标记" prop="mark">
                  <el-input v-trim v-model="listQuery.mark" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="已付金额" prop="paid_amount_begin">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.paid_amount_begin"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.paid_amount_end"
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
                <el-form-item label="采购员" prop="purchase_user_name">
                  <el-input v-trim v-model="listQuery.purchase_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="未支付金额" prop="unpaid_amount_begin">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.unpaid_amount_begin"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.unpaid_amount_end"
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
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="未核销金额" prop="unverification_amount_begin">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.unverification_amount_begin"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.unverification_amount_end"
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
                <el-form-item label="申请人" prop="create_user_name">
                  <el-input
                    v-trim v-model="listQuery.create_user_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="期望预付时间">
                  <el-date-picker
                    v-trim v-model="listQuery.prepayment_time"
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
            <el-row>
              <el-form-item label=" " prop="is_exception">
                <el-checkbox v-model="listQuery.is_exception" true-label="1" false-label="0">异常订单(价格为空)</el-checkbox>
              </el-form-item>
              <el-form-item label=" " prop="has_unverification_amount">
                <el-checkbox v-model="listQuery.has_unverification_amount" true-label="1" false-label="0">有未核销金额</el-checkbox>
              </el-form-item>
              <el-form-item label=" " prop="has_uncheck_num">
                <el-checkbox v-model="listQuery.has_uncheck_num" true-label="1" false-label="0">有未对账数量</el-checkbox>
              </el-form-item>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-row v-if="isShowSelection&&multipleSelection.length>0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button round @click="createPayment">创建付款单</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-query="listQuery"
      :list-loading="listLoading"
      :row-key="'id'"
      :summary-method="summaryMethod"
      :selection="true"
      :select-init="selectInit"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="request_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.request_no }}</a>
      </template>
      <template slot="commission_account_nos" slot-scope="slotProps">
        <div v-if="slotProps.row.commission_account_nos">
          <el-popover :width="slotProps.row.commission_account_nos.split(',').length>4?'270':'135'" placement="right" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.commission_account_nos.split(',')" :key="index" :span="slotProps.row.commission_account_nos.split(',').length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.commission_account_nos&&slotProps.row.commission_account_nos.split(',').length>1" slot="reference" class="primarycolor cp">({{ slotProps.row.commission_account_nos.split(',').length }}){{ slotProps.row.commission_account_nos.split(',')[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.commission_account_nos&&slotProps.row.commission_account_nos.split(',').length==1" class="primarycolor cp">{{ slotProps.row.commission_account_nos.split(',')[0] }}</span>
        </div>
      </template>
      <!-- 申请状态 -->
      <template slot="apply_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow,'3')">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.apply_status=='00'" size="mini" icon="el-icon-edit" @click.native="handleOpenDetail(activeTableRow,'2')">
          <span>编辑单据</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchasePrepaymentOrder'
import { GetUserPower } from '@/api/common'
import { getWarehouseList, getBaseData, pickerOption } from '@/utils/purchaseSettlement'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import { number_format, deepClone, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'PurchasePrepaymentOrderList',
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
      warehouseList: [],
      baseInfo: {},
      list: [],
      listLoading: false,
      sessionData: {},
      storageData: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        time1: [],
        prepayment_time: [],
        update_time: [],
        apply_status: ['00', '05', '13', '15', '23'],
        prepay_provider_name: '',
        prepay_nc_org_no: '',
        warehouse_no: '',
        commission_purchase_no: '',
        currency_code: '',
        mark: '',
        remark: '',
        purchase_user_name: '',
        create_user_name: '',
        update_user_name: '',
        is_exception: 0,
        has_unverification_amount: 0,
        has_uncheck_num: 0
      },
      activeTableRow: {},
      fieldConf: {},
      pickerOptions: pickerOption(),
      isShowSelection: false, // 是否显示选中项顶部显示栏
      downFlag: false, // 导出明细按钮是否禁用
      multipleSelection: [],
      unique_prepay_nc_org_no: '',
      unique_currency_code: '',
      unique_prepay_provider_id: ''
    }
  },
  watch: {
    multipleSelection: {
      handler(newVal, oldVal) {
        if (newVal.length > 0) {
          this.isShowSelection = true
        } else {
          this.isShowSelection = false
        }
      },
      deep: true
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
      await getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      await getBaseData().then((data) => {
        this.baseInfo = data
      })
      if (!this.listQuery.documents_no) {
        await GetUserPower({ modular_key: 'pre_payment_review' }).then((response) => {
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
      }
      this.storageData = JSON.parse(sessionStorage.getItem(this.$route.name))
      if (this.storageData) {
        this.listQuery = this.storageData.query
        if (this.listQuery.documents_no) {
          this.$set(this.listQuery, 'request_no', this.listQuery.documents_no)
          delete this.listQuery.documents_no
          this.$set(this.listQuery, 'audit_status', '')
        }
      }
      this.getList()
    },
    getList(data = {}) {
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.sessionData.query = Object.assign(this.listQuery, tableListQuery)
      this.listLoading = true
      Api.GetPurchasePrepaymentList(this.formatQuery()).then((res) => {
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
    formatQuery() {
      const listQuery = Object.assign({}, this.sessionData.query)
      // 申请起止日期
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.create_time_begin = this.listQuery.time1[0]
        listQuery.create_time_end = this.listQuery.time1[1] + ' 23:59:59 '
      } else {
        listQuery.create_time_begin = ''
        listQuery.create_time_end = ''
      }
      // 期望付款起止日期
      if (this.listQuery.prepayment_time && this.listQuery.prepayment_time.length > 0) {
        listQuery.expected_prepayment_time_begin = this.listQuery.prepayment_time[0]
        listQuery.expected_prepayment_time_end = this.listQuery.prepayment_time[1] + ' 23:59:59 '
      } else {
        listQuery.expected_prepayment_time_begin = ''
        listQuery.expected_prepayment_time_end = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_begin = this.listQuery.update_time[0]
        listQuery.update_time_end = this.listQuery.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_time_begin = ''
        listQuery.update_time_end = ''
      }
      this.listQuery['apply_status'] && (listQuery.apply_status = this.listQuery['apply_status'].join(','))
      delete listQuery.time1
      delete listQuery.update_time
      delete listQuery.prepayment_time
      return listQuery
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'paid_amount_end', undefined)
      this.$set(this.listQuery, 'unpaid_amount_end', undefined)
      this.$set(this.listQuery, 'unverification_amount_end', undefined)
      this.$set(this.listQuery, 'apply_total_amount_end', undefined)
      this.listQuery.update_time = []
      this.listQuery.prepayment_time = []
      this.handleFilter()
    },
    // 详情
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.$router.push({
        path: 'editPurchasePrepayment',
        query: {
          backUrl: 'purchasePrepaymentOrderList',
          flag: flag, // 1 新增 2 修改 3 查看
          id: row.id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.purchase_prepay_apply_status &&
        this.baseInfo.purchase_prepay_apply_status.forEach(element => {
          if (element.value === row.apply_status) {
            if (row.apply_status === '05' && row.approver_user_name) {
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
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      if (this.unique_prepay_nc_org_no && this.unique_currency_code && this.unique_prepay_provider_id) {
        return row.prepay_nc_org_no + row.currency_code + row.prepay_provider_id === this.unique_prepay_nc_org_no + this.unique_currency_code + this.unique_prepay_provider_id &&
        (row.apply_status === '13' || row.apply_status === '15' || row.apply_status === '23')
      } else {
        return row.apply_status === '13' || row.apply_status === '15' || row.apply_status === '23'
      }
    },
    // 多选
    getSelectionData(data) {
      let cpData = [] // 选中列表
      let unique_prepay_nc_org_no = '' // 选中的字段数据 例如公司
      let unique_currency_code = '' // 币种
      let unique_prepay_provider_id = '' // 供应商
      cpData = deepClone(data)
      unique_prepay_nc_org_no = cpData.length > 0 && cpData[0].prepay_nc_org_no
      unique_currency_code = cpData.length > 0 && cpData[0].currency_code
      unique_prepay_provider_id = cpData.length > 0 && cpData[0].prepay_provider_id
      this.unique_prepay_nc_org_no = unique_prepay_nc_org_no
      this.unique_currency_code = unique_currency_code
      this.unique_prepay_provider_id = unique_prepay_provider_id
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    // 全选
    handleSelectionChangeAll(data) {
      let isAllTrue = true
      const cpdata = deepClone(data)
      cpdata.forEach(element => {
        if (element.prepay_nc_org_no + element.currency_code + element.prepay_provider_id !==
          cpdata[0].prepay_nc_org_no + cpdata[0].currency_code + cpdata[0].prepay_provider_id ||
          element.apply_status === '00' || element.apply_status === '05' ||
          element.apply_status === '20' || element.apply_status === '30') {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择相同供应商+公司+币种并且是待支付、待核销、部分核销数据'
        })
      }
    },
    // 新建付款单
    createPayment() {
      const ids = this.multipleSelection.map((item) => { return item.id }).join(',')
      localStorage.setItem('createPaymentOrder', JSON.stringify({ ids: ids, payment_type: 2 }))
      this.$router.push({
        name: 'createPaymentOrder',
        query: {
          flag: 1, // 1 新增 2 修改 3 查看
          isClearStorage: 'true', // 清空localStorage
          backUrl: 'purchasePrepaymentOrderList',
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    // 关闭头部浮窗
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection', '')
    },
    // 导出
    handleExport() {
      this.downFlag = true
      Api.ExportPrepayDetailList(this.formatQuery()).then((res) => {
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
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['apply_total_amount'] = data.map(item => Number(item['apply_total_amount']))
      values['verification_amount'] = data.map(item => Number(item['verification_amount']))
      values['not_verification_amount'] = data.map(item => Number(item['not_verification_amount']))
      values['paid_amount'] = data.map(item => Number(item['paid_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'apply_total_amount':
            sums[index] = this.sum(values['apply_total_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'verification_amount':
            sums[index] = this.sum(values['verification_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'not_verification_amount':
            sums[index] = this.sum(values['not_verification_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'paid_amount':
            sums[index] = this.sum(values['paid_amount'])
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

