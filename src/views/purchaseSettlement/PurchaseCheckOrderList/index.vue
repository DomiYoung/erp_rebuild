<!--
 * @Descripttion: 采购订单列表
 * @Author: etong
 * @Date: 2021-01-19 14:28:03
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-13 10:36:46
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.prepay_nc_org_no" class="filter-item wth_150" clearable filterable placeholder="选择公司">
            <el-option v-for="item in baseInfo.paid_account" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.check_no" placeholder="请输入对账单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <!-- <el-input placeholder='请输入采购单号' v-trim v-model='listQuery.commission_account_no' clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" /> -->
          <el-input v-trim v-model="listQuery.wdt_purchase_no" placeholder="请输入旺店通采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="listQuery.time1"
            :picker-options="pickerOptions"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            range-separator="-"
            start-placeholder="支付日期"
            end-placeholder="结束日期" />
          <el-select v-trim v-model="listQuery.approve_status" class="filter-item wth_150" clearable placeholder="审批状态">
            <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.order_status" class="filter-item wth_150" clearable multiple collapse-tags placeholder="订单状态">
            <el-option v-for="item in baseInfo.check_order_status" :key="item.value" :label="item.name" :value="item.value"/>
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
                <el-form-item label="付款类型" prop="payment_type">
                  <el-select v-trim v-model="listQuery.payment_type" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.purchase_check_payment_type " :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品编号" prop="goods_no">
                  <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货品名称" prop="goods_name">
                  <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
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
                <el-form-item label="预支付金额" prop="goods_pre_pay_amount_start">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.goods_pre_pay_amount_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.goods_pre_pay_amount_end "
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
                <el-form-item label="未支付金额" prop="unpaid_amount_start">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.unpaid_amount_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.unpaid_amount_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="已支付金额" prop="pay_amount_start">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.pay_amount_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.pay_amount_end"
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
                <el-form-item label="单据类型" prop="receipts_type">
                  <el-select v-trim v-model="listQuery.receipts_type" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.check_receipts_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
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
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input
                    v-trim
                    v-model="listQuery.create_user_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建日期">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.arrive_time"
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
                    v-trim
                    v-model="listQuery.update_user_name"
                    placeholder="请输入"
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
          <el-button round @click="createPayment">创建付款申请单</el-button>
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
      :summary-method="summaryMethod"
      :selection="true"
      :select-init="selectInit"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="check_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.check_no }}</a>
      </template>
      <!-- 对账单状态 -->
      <template slot="order_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow,'3')">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.order_status=='05'" size="mini" icon="el-icon-edit" @click.native="handleOpenDetail(activeTableRow,'2')">
          <span>编辑单据</span>
        </el-dropdown-item>

      </div>
    </Contextmenu>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchaseCheckOrderList'
import { GetUserPower } from '@/api/common'
import { getBaseData, pickerOption } from '@/utils/purchaseSettlement'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import { number_format, deepClone, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'PurchaseCheckOrderList',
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
      sessionData: {
        query: {}
      }, // sessionStorage存储数据
      storageData: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        time1: [],
        arrive_time: [],
        update_time: [],
        order_status: ['05', '10', '30', '35'],
        currency_code: '',
        goods_no: '',
        goods_name: '',
        mark: '',
        remark: '',
        create_user_name: '',
        update_user_name: ''
      },
      activeTableRow: {},
      fieldConf: {},
      pickerOptions: pickerOption(),
      isShowSelection: false, // 是否显示选中项顶部显示栏
      multipleSelection: [],
      unique_prepay_nc_org_no: '',
      unique_currency_code: '',
      unique_provider_id: '',
      downFlag: false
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
      await getBaseData().then((data) => {
        this.baseInfo = data
      })
      await GetUserPower({ modular_key: 'purchase_check_apply' }).then((response) => {
        if (response.data.res_status_code === '0') {
          // 如果有审核权限，默认选待审核
          if (response.data.res_content) {
            this.$set(this.listQuery, 'approve_status', '10')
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
          this.$set(this.listQuery, 'check_no', this.listQuery.documents_no)
          delete this.listQuery.documents_no
          this.$set(this.listQuery, 'approve_status', '')
        }
      }
      this.getList()
    },
    getList(data = {}) {
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.sessionData.query = Object.assign(this.listQuery, tableListQuery)
      this.listLoading = true
      Api.GetCheckOrderPage(this.formatQuery()).then((res) => {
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
      // 制单起止日期
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.expected_prepayment_time_start = this.listQuery.time1[0]
        listQuery.expected_prepayment_time_end = this.listQuery.time1[1] + ' 23:59:59 '
      } else {
        listQuery.expected_prepayment_time_start = ''
        listQuery.expected_prepayment_time_end = ''
      }
      // 预计到货起止日期
      if (this.listQuery.arrive_time && this.listQuery.arrive_time.length > 0) {
        listQuery.create_time_start = this.listQuery.arrive_time[0]
        listQuery.create_time_end = this.listQuery.arrive_time[1] + ' 23:59:59 '
      } else {
        listQuery.create_time_start = ''
        listQuery.create_time_end = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_start = this.listQuery.update_time[0]
        listQuery.update_time_end = this.listQuery.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_time_start = ''
        listQuery.update_time_end = ''
      }
      this.listQuery['order_status'] && (listQuery.order_status = this.listQuery['order_status'].join(','))
      delete listQuery.time1
      delete listQuery.arrive_time
      delete listQuery.update_time
      return listQuery
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'goods_pre_pay_amount_end', undefined)
      this.$set(this.listQuery, 'unpaid_amount_end', undefined)
      this.$set(this.listQuery, 'pay_amount_end', undefined)
      this.listQuery.update_time = []
      this.listQuery.arrive_time = []
      this.handleFilter()
    },
    // 详情
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.$router.push({
        path: 'editPurchaseCheckOrder',
        query: {
          backUrl: 'purchaseCheckOrderList',
          flag: flag, // 1 新增 2 修改 3 查看
          id: row.id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.check_order_status &&
        this.baseInfo.check_order_status.forEach(element => {
          if (element.value === row.order_status) {
            if (row.approver_user_name && (row.order_status === '20' || row.order_status === '10')) {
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
      if (this.unique_prepay_nc_org_no && this.unique_currency_code && this.unique_provider_id) {
        return row.prepay_nc_org_no + row.currency_code + row.provider_id === this.unique_prepay_nc_org_no + this.unique_currency_code + this.unique_provider_id &&
        (row.order_status === '30' || row.order_status === '35')
      } else {
        return row.order_status === '30' || row.order_status === '35'
      }
    },
    // 多选
    getSelectionData(data) {
      let cpData = [] // 选中列表
      let unique_prepay_nc_org_no = '' // 选中的字段数据 例如公司
      let unique_currency_code = '' // 币种
      let unique_provider_id = '' // 供应商
      cpData = deepClone(data)
      unique_prepay_nc_org_no = cpData.length > 0 && cpData[0].prepay_nc_org_no
      unique_currency_code = cpData.length > 0 && cpData[0].currency_code
      unique_provider_id = cpData.length > 0 && cpData[0].provider_id
      this.unique_prepay_nc_org_no = unique_prepay_nc_org_no
      this.unique_currency_code = unique_currency_code
      this.unique_provider_id = unique_provider_id
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    // 全选
    handleSelectionChangeAll(data) {
      let isAllTrue = true
      const cpdata = deepClone(data)
      cpdata.forEach(element => {
        if (element.prepay_nc_org_no + element.currency_code + element.provider_id !==
            cpdata[0].prepay_nc_org_no + cpdata[0].currency_code + cpdata[0].provider_id &&
            (element.order_status !== '30' || element.order_status !== '35')) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择相同供应商+公司+币种并且是结算数据'
        })
      }
    },
    // 关闭头部浮窗
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection', '')
    },
    // 导出
    handleExport() {
      this.downFlag = true
      Api.ExportCheckDetailList(this.formatQuery()).then((res) => {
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
    // 创建付款申请单
    createPayment() {
      const ids = this.multipleSelection.map((item) => { return item.id }).join(',')
      localStorage.setItem('createPaymentOrder', JSON.stringify({ ids: ids, payment_type: 1 }))
      this.$router.push({
        name: 'createPaymentOrder',
        query: {
          backUrl: 'purchaseCheckOrderList',
          flag: 1, // 1 新增 2 修改 3 查看
          isClearStorage: 'true', // 清空localStorage
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['tax_amount'] = data.map(item => Number(item['tax_amount']))
      values['actual_amount_rmb'] = data.map(item => Number(item['actual_amount_rmb']))
      values['actual_amount'] = data.map(item => Number(item['actual_amount']))
      values['all_pay_amount'] = data.map(item => Number(item['all_pay_amount']))
      values['apply_amount'] = data.map(item => Number(item['apply_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'tax_amount':
            sums[index] = this.sum(values['tax_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'actual_amount_rmb':
            sums[index] = this.sum(values['actual_amount_rmb'])
            sums[index] = this.number_format(sums[index])
            break
          case 'actual_amount':
            sums[index] = this.sum(values['actual_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'all_pay_amount':
            sums[index] = this.sum(values['all_pay_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'apply_amount':
            sums[index] = this.sum(values['apply_amount'])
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
