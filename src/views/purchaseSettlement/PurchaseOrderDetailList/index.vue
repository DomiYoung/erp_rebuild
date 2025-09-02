<!--
 * @Descripttion: 采购明细列表
 * @Author: etong
 * @Date: 2021-01-22 14:45:57
 * @LastEditors: WangQi
 * @LastEditTime: 2021-07-06 11:24:45
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.company_no" class="filter-item wth_150" clearable filterable placeholder="选择公司">
            <el-option v-for="item in baseInfo.paid_account" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item wth_150" clearable filterable placeholder="选择仓库">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no + item.warehouse_name" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <!-- <el-input placeholder='请输入采购单号' v-trim v-model='listQuery.purchase_no' clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" /> -->
          <el-input v-trim v-model="listQuery.wdt_purchase_no" placeholder="请输入旺店通采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入货品编号" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim v-model="create_time"
            :picker-options="pickerOptions"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            range-separator="-"
            start-placeholder="制单日期"
            end-placeholder="结束日期"/>
          <el-select v-trim v-model="listQuery.department_code" class="filter-item wth_150" clearable placeholder="选择部门">
            <el-option v-for="item in baseInfoInt.purchase_department_code" :key="item.value + item.name" :label="item.name" :value="item.value"/>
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
              <el-form-item label="订单状态" prop="order_status" class="orderCheckbox">
                <el-checkbox :indeterminate="isIndeterminate1" v-trim v-model="selectedOrderStatusAll" @change="handleAllOrderStatus">全部</el-checkbox>
                <el-checkbox-group v-trim v-model="checked_order_status_list" class="inline-block" @change="handleOrderChange">
                  <el-checkbox v-for="(item) in baseInfo.purchase_order_status_zt" :label="item.value" :key="item.value+item.name">{{ item.name }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
              <el-form-item label="对账状态" prop="check_status" class="orderCheckbox">
                <el-checkbox :indeterminate="isIndeterminate2" v-trim v-model="selectedCheckStatusAll" @change="handleAllCheckStatus">全部</el-checkbox>
                <el-checkbox-group v-trim v-model="selected_check_status_list" class="inline-block" @change="handleCheckChange">
                  <el-checkbox v-for="(item) in baseInfo.check_order_detail_status" :label="item.value" :key="item.value+item.name">{{ item.name }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
              <el-form-item label="发票状态" prop="invoice_status" class="orderCheckbox">
                <el-checkbox :indeterminate="isIndeterminate3" v-trim v-model="selectedInvoiceStatusAll" @change="handleAllInvioceStatus">全部</el-checkbox>
                <el-checkbox-group v-trim v-model="checked_invoice_status_list" class="inline-block" @change="handleInvoiceChange">
                  <el-checkbox v-for="(item) in baseInfo.purchase_settle_invoice_detail_status" :label="item.value" :key="item.value+item.name">{{ item.name }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
              <el-form-item label="异常状态" prop="abnormal_status">
                <el-checkbox v-trim v-model="listQuery.abnormal_status" true-label="1" false-label="0">价格为空</el-checkbox>
              </el-form-item>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="采购员" prop="purchase_user_name">
                  <el-input v-trim v-model="listQuery.purchase_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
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
                <el-form-item label="创建人" prop="created_user_name">
                  <el-input v-trim v-model="listQuery.created_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预计到货日期" prop="arrive_time">
                  <el-date-picker v-trim v-model="arrive_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期" prop="update_time">
                  <el-date-picker v-trim v-model="update_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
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
          <i class="el-icon-close cp" @click="closeFloatHeader"/>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button v-waves round @click="createCheckOrder">创建对账单</el-button>
          <!-- <el-button v-waves class="filter-item hasIcon-btn" round :icon="downFlag?'el-icon-loading':'el-icon-download'"
            :disabled="downFlag" type="default" @click="handleDownload">导出</el-button> -->
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      :summary-method="summaryMethod"
      :select-init="selectInit"
      height="72vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="zt_order_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import { number_format, deepClone, parseTime, addClac } from '@/utils/index'
import {
  getWarehouseList,
  getBaseData,
  pickerOption,
  getBaseDataInt
} from '@/utils/purchaseSettlement'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'PurchaseDetailList',
  directives: { waves },
  components: {
    AdvancedSearch,
    CommonTable
  },
  data() {
    return {
      total: 0,
      arrive_time: [],
      update_time: [],
      warehouseList: [],
      baseInfo: {},
      baseInfoInt: {},
      create_time: [parseTime(new Date(new Date().getTime() - 365 * 3600 * 1000 * 24), '{y}-{m}-{d}'), parseTime(new Date(), '{y}-{m}-{d}')], // 制单日期
      list: [],
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        goods_no: '',
        goods_name: '',
        mark: '',
        total_cost_rmb_from: undefined,
        currency: '',
        remark: '',
        abnormal_status: 0
      },
      tableListQuery: {},
      activeTableRow: {},
      fieldConf: {},
      multipleSelection: [],
      isShowSelection: false, // 是否显示选中项顶部显示栏
      downFlag: false, // 保存
      checked_order_status_list: [],
      selected_check_status_list: [],
      checked_invoice_status_list: [],
      selectedOrderStatusAll: false,
      selectedCheckStatusAll: false,
      selectedInvoiceStatusAll: false,
      isIndeterminate1: true,
      isIndeterminate2: true,
      isIndeterminate3: true,
      orderStatusOptions: [],
      checkStatusOptions: [],
      invoiceStatusOptions: [],
      pickerOptions: pickerOption(),
      unique_company_nc_org_no: '',
      unique_currency_code: '',
      unique_provider_no: ''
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
    this.getList()
    this.getInfo()
  },
  methods: {
    number_format,
    deepClone,
    parseTime,
    addClac,
    getInfo() {
      getWarehouseList().then(data => {
        this.warehouseList = data
      })
      getBaseData().then(data => {
        this.baseInfo = data
        this.orderStatusOptions = this.baseInfo.purchase_order_status_zt.map(item => item.value)
        this.checkStatusOptions = this.baseInfo.check_order_detail_status.map(item => item.value)
        this.invoiceStatusOptions = this.baseInfo.purchase_settle_invoice_detail_status.map(item => item.value)
      })
      getBaseDataInt().then((data) => {
        this.baseInfoInt = data
      })
    },
    getList(data = {}) {
      data.tableListQuery ? (this.tableListQuery = data.tableListQuery) : ''
      const listQuery = this.formatQuery()
      this.listLoading = true
      Api.GetPurchaseDetailPageList({
        ...listQuery,
        ...this.tableListQuery
      }).then(res => {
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
    // 是否全选
    handleAllOrderStatus(val) {
      this.checked_order_status_list = val ? this.orderStatusOptions : []
      this.isIndeterminate1 = false
    },
    // 是否全选
    handleAllCheckStatus(val) {
      this.selected_check_status_list = val ? this.checkStatusOptions : []
      this.isIndeterminate2 = false
    },
    // 是否全选
    handleAllInvioceStatus(val) {
      this.checked_invoice_status_list = val ? this.invoiceStatusOptions : []
      this.isIndeterminate3 = false
    },
    handleOrderChange(value) {
      const checkedCount = value.length
      this.selectedOrderStatusAll =
        checkedCount === this.baseInfo.purchase_order_status_zt.length
      this.isIndeterminate1 =
        checkedCount > 0 &&
        checkedCount < this.baseInfo.purchase_order_status_zt.length
    },
    handleCheckChange(value) {
      const checkedCount = value.length
      this.selectedCheckStatusAll =
        checkedCount === this.baseInfo.check_order_detail_status.length
      this.isIndeterminate2 =
        checkedCount > 0 &&
        checkedCount < this.baseInfo.check_order_detail_status.length
    },
    handleInvoiceChange(value) {
      const checkedCount = value.length
      this.selectedInvoiceStatusAll =
        checkedCount === this.baseInfo.purchase_settle_invoice_detail_status.length
      this.isIndeterminate3 =
        checkedCount > 0 &&
        checkedCount < this.baseInfo.purchase_settle_invoice_detail_status.length
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.update_time = []
      this.arrive_time = []
      this.checked_order_status_list = []
      this.selected_check_status_list = []
      this.checked_invoice_status_list = []
      this.$set(this.listQuery, 'abnormal_status', '0')
      this.$set(this, 'isIndeterminate1', true)
      this.$set(this, 'isIndeterminate2', true)
      this.$set(this, 'isIndeterminate3', true)
      this.$set(this, 'selectedOrderStatusAll', false)
      this.$set(this, 'selectedCheckStatusAll', false)
      this.$set(this, 'selectedInvoiceStatusAll', false)
      this.handleFilter()
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.purchase_order_status_zt &&
        this.baseInfo.purchase_order_status_zt.forEach(element => {
          if (element.value === row.zt_order_status) {
            returnVal.push(element.name)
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
      if (this.unique_company_nc_org_no && this.unique_currency_code && this.unique_provider_no) {
        return (
          row.company_nc_org_no + row.currency_code + row.provider_no ===
          this.unique_company_nc_org_no + this.unique_currency_code + this.unique_provider_no
        )
      } else {
        return true
      }
    },
    // 多选
    getSelectionData(data) {
      let cpData = [] // 选中列表
      let unique_company_nc_org_no = '' // 选中的字段数据 例如公司
      let unique_currency_code = '' // 币种
      let unique_provider_no = '' // 供应商
      cpData = deepClone(data)
      unique_company_nc_org_no = cpData.length > 0 && cpData[0].company_nc_org_no
      unique_currency_code = cpData.length > 0 && cpData[0].currency_code
      unique_provider_no = cpData.length > 0 && cpData[0].provider_no
      this.unique_company_nc_org_no = unique_company_nc_org_no
      this.unique_currency_code = unique_currency_code
      this.unique_provider_no = unique_provider_no
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    // 全选
    handleSelectionChangeAll(data) {
      let isAllTrue = true
      const cpdata = deepClone(data)
      cpdata.forEach(element => {
        if (
          element.company_nc_org_no +
            element.currency_code +
            element.provider_no !==
            cpdata[0].company_nc_org_no +
              cpdata[0].currency_code +
              cpdata[0].provider_no &&
          element.un_checked_num <= 0
        ) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择相同供应商+公司+币种'
        })
      }
    },
    createCheckOrder() {
      let isAllTrue = true
      let isHasProvider = true
      this.multipleSelection.forEach(element => {
        // 判断是否有供应商
        if (!element.provider_no || !element.provider_name) {
          isHasProvider = false
        }
        // 判断未申请对账数量是否大于0
        if (element.un_checked_num <= 0) {
          isAllTrue = false
        }
      })
      if (!isHasProvider) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '缺少供应商，不能创建对账单！'
        })
      }
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '未申请对账数量必须大于0'
        })
      }
      const ids = this.multipleSelection
        .map(item => {
          return item.id
        })
        .join(',')
      localStorage.setItem(
        'createPurchaseCheckOrder',
        JSON.stringify({ ids: ids })
      )
      this.$router.push({
        name: 'createPurchaseCheckOrder',
        query: {
          flag: 1, // 1 新增 2 修改 3 查看
          type: 2,
          isClearStorage: 'true', // 清空localStorage
          backUrl: 'purchaseOrderDetailList',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    // 关闭头部浮窗
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection', '')
    },
    // 导出
    handleDownload() {
      let params = {}
      if (this.multipleSelection.length > 0) {
        const idList = this.multipleSelection.map(item => {
          return item.id
        })
        params.ids = idList.join(',')
        this.downFlag = true
      } else {
        params = Object.assign(this.formatQuery(), this.tableListQuery)
      }
      Api.ExportPurchaseDetailPageList(params).then(res => {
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
    // 转日期和状态格式
    formatQuery() {
      const listQuery = Object.assign({}, this.listQuery)
      // 订单状态
      if (this.checked_order_status_list && this.checked_order_status_list.length > 0) { listQuery.order_status = this.checked_order_status_list.join(',') }

      if (this.selected_check_status_list && this.selected_check_status_list.length > 0) { listQuery.check_status = this.selected_check_status_list.join(',') }

      if (this.checked_invoice_status_list && this.checked_invoice_status_list.length > 0) { listQuery.invoiced_status = this.checked_invoice_status_list.join(',') }

      // 制单起止日期
      if (this.create_time && this.create_time.length > 0) {
        listQuery.create_time_start = this.create_time[0]
        listQuery.create_time_end = this.create_time[1] + ' 23:59:59 '
      } else {
        listQuery.create_time_start = ''
        listQuery.create_time_end = ''
      }
      // 预计到货起止日期
      if (this.arrive_time && this.arrive_time.length > 0) {
        listQuery.expect_arrive_time_start = this.arrive_time[0]
        listQuery.expect_arrive_time_end = this.arrive_time[1] + ' 23:59:59 '
      } else {
        listQuery.expect_arrive_time_start = ''
        listQuery.expect_arrive_time_end = ''
      }
      // 修改起止日期
      if (this.update_time && this.update_time.length > 0) {
        listQuery.update_time_from = this.update_time[0]
        listQuery.update_time_to = this.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_time_from = ''
        listQuery.update_time_to = ''
      }
      return listQuery
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['purchase_num'] = data.map(item => Number(item['purchase_num']))
      values['asn_num'] = data.map(item => Number(item['asn_num']))
      values['stockin_num'] = data.map(item => Number(item['stockin_num']))
      values['check_num'] = data.map(item => Number(item['check_num']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'purchase_num':
            sums[index] = this.sum(values['purchase_num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'asn_num':
            sums[index] = this.sum(values['asn_num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'stockin_num':
            sums[index] = this.sum(values['stockin_num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'check_num':
            sums[index] = this.sum(values['check_num'])
            sums[index] = this.number_format(sums[index], 0)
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
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/ .orderCheckbox .el-form-item__content {
  display: flex;
  .el-checkbox__label {
    padding-left: 3px;
  }
  .el-checkbox {
    margin-right: 10px;
  }
}
</style>
