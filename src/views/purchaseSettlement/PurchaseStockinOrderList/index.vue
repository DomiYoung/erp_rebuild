<!--
 * @Descripttion: 采购入库列表
 * @Author: etong
 * @Date: 2021-01-19 14:28:03
 * @LastEditors: WangQi
 * @LastEditTime: 2022-08-30 13:23:38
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
          <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <!-- <el-input placeholder='请输入采购单号' v-trim v-model='listQuery.purchase_no' clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" /> -->
          <el-input v-trim v-model="listQuery.wdt_purchase_no" placeholder="请输入旺店通采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.order_no" placeholder="请输入入库单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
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
            start-placeholder="入库日期"
            end-placeholder="结束日期"/>
          <el-select v-trim v-model="listQuery.status" class="filter-item wth_150" clearable multiple collapse-tags placeholder="订单状态">
            <el-option v-for="item in baseInfo.purchase_stockin_zt_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-row class="w100">
            <el-col :span="6">
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
            </el-col>
            <el-col :span="18" align="right">
              <el-button v-waves :icon="downFlag?'el-icon-loading':'el-icon-download'" :disabled="downFlag" class="filter-item hasIcon-btn" round type="default" @click="handleDownload">导出</el-button>
              <el-button v-waves class="filter-item" round @click="handleCreater">手动同步</el-button>
            </el-col>
          </el-row>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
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
                <el-form-item label="入库金额(￥)" prop="total_cost_rmb_from">
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.total_cost_rmb_from" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.total_cost_rmb_to" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种">
                  <el-select v-trim v-model="listQuery.currency" class="filter-item w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.currency" :key="item.value + item.name" :label="item.name + '(' + item.value +')'" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期">
                  <el-date-picker v-trim v-model="listQuery.update_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="建单日期">
                  <el-date-picker v-trim v-model="listQuery.created_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期"/>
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
          <el-button v-waves :icon="downFlag?'el-icon-loading':'el-icon-download'" :disabled="downFlag" class="filter-item hasIcon-btn" round type="default" @click="handleDownload">导出</el-button>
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
      height="72vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @rightMenuOperation="rightMenuOperation">
      <template slot="order_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.order_no }}</a>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow)">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :in-dialog="true" :type="'erp_purchase_stockin_order_tbl'" :detail-type="'erp_purchase_stockin_order_detail_tbl'" :id="activeTableRow.stockin_id" title="操作记录" show-type="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 手动同步 -->
    <HandleSync ref="handleSync" :api-name="apiName" :title-name="titleName" @refresh="getList" />
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchaseStockinOrder'
import { number_format, addClac } from '@/utils/index'
import {
  getWarehouseList,
  getBaseData,
  pickerOption
} from '@/utils/purchaseSettlement'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import HandleSync from '../components/HandleSync'
import '@/styles/purchaseSettlement/index.scss'
import Log from '@/components/Log'

export default {
  name: 'PurchaseStockinOrderList',
  directives: { waves },
  components: {
    Contextmenu,
    HeaderContextmenu,
    AdvancedSearch,
    CommonTable,
    SupplierTemplate,
    HandleSync,
    Log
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
        created_time: [],
        update_time: [],
        status: ['1', '2'],
        goods_no: '',
        goods_name: '',
        mark: '',
        total_cost_rmb_from: undefined,
        currency: '',
        remark: '',
        update_user_name: '',
        create_user_name: ''
      },
      activeTableRow: {},
      fieldConf: {},
      multipleSelection: [],
      isShowSelection: false, // 是否显示选中项顶部显示栏
      downFlag: false, // 保存
      pickerOptions: pickerOption(),
      apiName: 'stockinOrder',
      titleName: '采购入库单'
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
    this.storageData = JSON.parse(sessionStorage.getItem(this.$route.name))
    if (this.storageData) {
      this.listQuery = this.storageData.query
      if (this.listQuery.documents_no) {
        this.$set(this.listQuery, 'order_no', this.listQuery.documents_no)
        delete this.listQuery.documents_no
      }
    }
    this.getList()
    this.getInfo()
  },
  methods: {
    number_format,
    addClac,
    getInfo() {
      getWarehouseList().then(data => {
        this.warehouseList = data
      })
      getBaseData().then(data => {
        this.baseInfo = data
      })
    },
    getList(data = {}) {
      const listQuery = this.formatQuery()
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.sessionData.query = Object.assign(listQuery, tableListQuery)
      this.listQuery['status'] && (this.sessionData.query.status = this.listQuery['status'].join(','))
      delete this.sessionData.query.time1
      delete this.sessionData.query.update_time
      delete this.sessionData.query.created_time
      this.listLoading = true
      Api.GetPurchaseStockinOrderPageList(this.sessionData.query).then(res => {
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
    // 清空查询条件
    clearQuery() {
      this.$set(this.listQuery, 'total_cost_rmb_to', undefined)
      this.$refs['searchForm'].resetFields()
      this.listQuery.update_time = []
      this.listQuery.created_time = []
      this.handleFilter()
    },
    // 手动同步
    handleCreater() {
      this.$refs.handleSync.handleOpen()
    },
    // 详情
    handleOpenDetail(row) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.$router.push({
        path: 'editpurchaseStockinOrder',
        query: {
          backUrl: 'purchaseStockinOrderList',
          flag: 3, // 1 新增 2 修改 3 查看
          id: row.stockin_id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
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
          return item.stockin_id
        })
        params.stockin_ids = idList.join(',') // 选择行导出
      } else {
        params = this.sessionData.query // 通过查询条件导出
      }
      this.downFlag = true
      Api.ExportPurchaseStockinOrderList(params).then(res => {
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
      // 入库起止日期
      if (this.time1 && this.time1.length > 0) {
        listQuery.consign_date_from = this.time1[0]
        listQuery.consign_date_to = this.time1[1] + ' 23:59:59 '
      } else {
        listQuery.consign_date_from = ''
        listQuery.consign_date_to = ''
      }
      // 建单起止日期
      if (this.listQuery.created_time && this.listQuery.created_time.length > 0) {
        listQuery.created_time_from = this.listQuery.created_time[0]
        listQuery.created_time_to = this.listQuery.created_time[1] + ' 23:59:59 '
      } else {
        listQuery.created_time_from = ''
        listQuery.created_time_to = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_from = this.listQuery.update_time[0]
        listQuery.update_time_to = this.listQuery.update_time[1] + ' 23:59:59 '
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
      values['goods_count'] = data.map(item => Number(item['goods_count']))
      values['purchase_total_amount'] = data.map(item => Number(item['purchase_total_amount']))
      values['goods_amount'] = data.map(item => Number(item['goods_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'goods_count':
            sums[index] = this.sum(values['goods_count'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'purchase_total_amount':
            sums[index] = this.sum(values['purchase_total_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'goods_amount':
            sums[index] = this.sum(values['goods_amount'])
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
      this.$refs.commonTable.setCurrentRow(row)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
