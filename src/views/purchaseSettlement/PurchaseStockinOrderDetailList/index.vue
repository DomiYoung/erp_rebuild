<!--
 * @Descripttion: 采购入库明细列表
 * @Author: etong
 * @Date: 2021-01-22 14:45:57
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-06 16:46:01
-->
<template>
  <div class="checkList padding-10-container app-container">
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
            v-trim v-model="time1"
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
          <el-select v-trim v-model="listQuery.status" class="filter-item" clearable placeholder="订单状态">
            <el-option v-for="item in baseInfo.purchase_stockin_zt_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button
            v-waves
            :icon="downFlag?'el-icon-loading':'el-icon-download'"
            :disabled="downFlag"
            class="filter-item hasIcon-btn"
            round
            type="default"
            @click="handleDownload">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品编号" prop="goods_no">
                  <el-input
                    v-trim v-model="listQuery.goods_no"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货品名称" prop="goods_name">
                  <el-input
                    v-trim v-model="listQuery.goods_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="标记" prop="mark">
                  <el-input
                    v-trim v-model="listQuery.mark"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="入库金额(￥)" prop="total_cost_rmb_from">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.total_cost_rmb_from"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.total_cost_rmb_to"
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
                <el-form-item label="币种" prop="currency">
                  <el-select v-trim v-model="listQuery.currency" class="filter-item w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.currency" :key="item.value + item.name" :value="item.value" :label="item.name + '(' + item.value +')'"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="入库备注" prop="remark">
                  <el-input
                    v-trim v-model="listQuery.remark"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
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
                <el-form-item label="修改日期" prop="update_time">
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
            <el-row>
              <el-col :span="12">
                <el-form-item label="制单日期" prop="created_time">
                  <el-date-picker
                    v-trim v-model="created_time"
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
          <el-button
            v-waves
            :icon="downFlag?'el-icon-loading':'el-icon-download'"
            :disabled="downFlag"
            class="filter-item hasIcon-btn"
            round
            type="default"
            @click="handleDownload">导出</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :summary-method="summaryMethod"
      :list-loading="listLoading"
      :selection="true"
      height="72vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"/>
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
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'PurchaseStockinOrderDetailList',
  directives: { waves },
  components: {
    AdvancedSearch,
    CommonTable
  },
  data() {
    return {
      total: 0,
      time1: [],
      created_time: [],
      update_time: [],
      warehouseList: [],
      baseInfo: {},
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
        remark: ''
      },
      tableListQuery: {},
      activeTableRow: {},
      fieldConf: {},
      multipleSelection: [],
      isShowSelection: false, // 是否显示选中项顶部显示栏
      downFlag: false, // 保存
      pickerOptions: pickerOption()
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
    addClac,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      getBaseData().then((data) => {
        this.baseInfo = data
      })
    },
    getList(data = {}) {
      data.tableListQuery ? this.tableListQuery = data.tableListQuery : ''
      const listQuery = this.formatQuery()
      this.listLoading = true
      Api.GetPurchaseStockinOrderDetailList({ ...listQuery, ...this.tableListQuery }).then((res) => {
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
      this.update_time = ''
      this.created_time = ''
      this.handleFilter()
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
        const idList = this.multipleSelection.map((item) => { return item.id })
        params.ids = idList.join(',')
        this.downFlag = true
      } else {
        params = Object.assign(this.formatQuery(), this.tableListQuery)
      }
      Api.ExportPurchaseStockinOrderDetailList(params).then((res) => {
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
    // 格式化日期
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
      // 制单起止日期
      if (this.created_time && this.created_time.length > 0) {
        listQuery.created_time_from = this.created_time[0]
        listQuery.created_time_to = this.created_time[1] + ' 23:59:59 '
      } else {
        listQuery.created_time_from = ''
        listQuery.created_time_to = ''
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
      values['goods_count'] = data.map(item => Number(item['goods_count']))
      values['src_price'] = data.map(item => Number(item['src_price']))
      values['oversea_amount'] = data.map(item => Number(item['oversea_amount']))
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
          case 'src_price':
            sums[index] = this.sum(values['src_price'])
            sums[index] = this.number_format(sums[index])
            break
          case 'oversea_amount':
            sums[index] = this.sum(values['oversea_amount'])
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
    }
  }
}
</script>
