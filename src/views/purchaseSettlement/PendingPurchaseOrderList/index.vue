<!--
 * @Descripttion: 待录采购单
 * @Author: etong
 * @Date: 2021-01-19 14:28:03
 * @LastEditors: WangQi
 * @LastEditTime: 2021-07-12 18:14:32
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim v-model="listQuery.us_company"
            class="filter-item wth_150"
            clearable
            filterable
            placeholder="选择公司"
          >
            <el-option
              v-for="item in baseInfo.paid_account"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.warehouse_no"
            class="filter-item wth_200"
            clearable
            multiple
            collapse-tags
            filterable
            placeholder="选择仓库"
          >
            <el-option
              v-for="item in warehouseList"
              :key="item.warehouse_no + item.warehouse_name"
              :label="item.warehouse_name"
              :value="item.warehouse_no"
            />
          </el-select>
          <el-input
            v-trim v-model="listQuery.provider_name"
            placeholder="请输入供应商名称"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.wdt_purchase_no"
            placeholder="请输入旺店通单号"
            clearable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.purchaser_name"
            placeholder="请输入采购员"
            clearable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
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
            start-placeholder="制单日期"
            end-placeholder="结束日期"
          />
          <el-select
            v-trim v-model="listQuery.status"
            class="filter-item wth_150"
            clearable
            multiple
            collapse-tags
            placeholder="订单状态"
          >
            <el-option
              v-for="item in baseInfo.purchase_order_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          />
          <el-button
            v-waves
            class="filter-item"
            round
            @click="handleCreater"
          >手动同步</el-button
          >
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品编号">
                  <el-input
                    v-trim v-model="listQuery.goods_no"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货品名称">
                  <el-input
                    v-trim v-model="listQuery.goods_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="总金额">
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.goods_amount_from"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                  <span
                    class="inline-block text-center"
                    style="width:28px;"
                  >至</span
                  >
                  <el-input-number
                    :controls="false"
                    :min="0"
                    v-trim v-model="listQuery.goods_amount_to"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注">
                  <el-input
                    v-trim v-model="listQuery.remark"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="预计到货时间">
                  <el-date-picker
                    v-trim v-model="listQuery.update_time"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                  />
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
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="purchase_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row)"
        >{{ slotProps.row.purchase_no }}</a>
      </template>
      <template slot="wdt_purchase_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row)"
        >{{ slotProps.row.wdt_purchase_no }}</a>
      </template>
      <template slot="status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{
          changeType(slotProps.row)[0]
        }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="handleOpenDetail(activeTableRow)"
        >
          <span>订单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 手动同步 -->
    <HandleSync
      ref="handleSync"
      :api-name="apiName"
      :title-name="titleName"
      @refresh="getList"
    />
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import {
  getWarehouseList,
  getBaseData,
  pickerOption
} from '@/utils/purchaseSettlement'
import { parseTime, addClac, number_format } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import HandleSync from '../components/HandleSync'
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'PendingPurchaseOrderList',
  directives: { waves },
  components: {
    Contextmenu,
    HeaderContextmenu,
    AdvancedSearch,
    CommonTable,
    HandleSync
  },
  data() {
    return {
      total: 0,
      field_conf: {},
      warehouseList: [],
      baseInfo: {},
      list: [],
      listLoading: false,
      sessionData: {}, // sessionStorage存储数据
      listQuery: {
        page_size: 50,
        page_no: 1,
        time1: [
          parseTime(
            new Date(new Date().getTime() - 365 * 3600 * 1000 * 24),
            '{y}-{m}-{d}'
          ),
          parseTime(new Date(), '{y}-{m}-{d}')
        ],
        warehouse_no: [],
        update_time: [],
        status: [],
        goods_no: '',
        goods_name: '',
        goods_amount_from: undefined,
        purchaser_name: '',
        remark: ''
      },
      activeTableRow: {},
      fieldConf: {},
      pickerOptions: pickerOption(),
      apiName: 'purchaseOrder',
      titleName: '旺店通采购单'
    }
  },
  created() {
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(
        sessionStorage.getItem(this.$route.name)
      ).query
    }
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    addClac,
    number_format,
    getInfo() {
      getWarehouseList().then(data => {
        this.warehouseList = data
      })
      getBaseData().then(data => {
        this.baseInfo = data
      })
    },
    getList(data = {}) {
      const listQuery = Object.assign({}, this.listQuery)
      // 制单起止日期
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.start_time = this.listQuery.time1[0]
        listQuery.end_time = this.listQuery.time1[1] + ' 23:59:59 '
      } else {
        listQuery.start_time = ''
        listQuery.end_time = ''
      }
      // 到货日期起止
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.expect_arrive_time_from = this.listQuery.update_time[0]
        listQuery.expect_arrive_time_to =
          this.listQuery.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.expect_arrive_time_from = ''
        listQuery.expect_arrive_time_to = ''
      }
      if (data.tableListQuery) {
        this.sessionData.query = Object.assign(listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        this.sessionData.query = Object.assign({}, listQuery)
      }
      sessionStorage.setItem(
        this.$route.name,
        JSON.stringify(this.sessionData)
      )
      this.listQuery['status'] &&
        (this.sessionData.query.status = this.listQuery['status'].join(','))
      this.listQuery['warehouse_no'] &&
        (this.sessionData.query.warehouse_no = this.listQuery[
          'warehouse_no'
        ].join(','))
      delete this.sessionData.query.time1
      delete this.sessionData.query.update_time
      this.listLoading = true
      Api.GetPendingPurchaseOrderList(this.sessionData.query).then(res => {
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
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.$set(this.listQuery, 'goods_amount_to', undefined)
      this.listQuery.update_time = []
      this.handleFilter()
    },
    // 手动同步
    handleCreater() {
      this.$refs.handleSync.handleOpen()
    },
    // 详情
    handleOpenDetail(obj) {
      this.$router.push({
        path: 'typingPurchaseOrder',
        query: {
          flag: 1, // 1 新增
          wdt_purchase_no: obj.wdt_purchase_no,
          backUrl: 'pendingPurchaseOrderList',
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.purchase_order_status &&
        this.baseInfo.purchase_order_status.forEach(element => {
          if (element.value === row.status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['tax_goods_amount'] = data.map(item =>
        Number(item['tax_goods_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'tax_goods_amount':
            sums[index] = this.sum(values['tax_goods_amount'])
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
