<!--
 * @Descripttion: 收货补单通知
 * @Author: etong
 * @Date: 2021-12-28 17:58:08
 * @LastEditors: WangQi
 * @LastEditTime: 2022-01-07 14:29:04
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <el-date-picker v-trim v-model="listQuery.start_time" type="date" style="width:150px" value-format="yyyy-MM-dd" placeholder="创建时间起" />
      <el-date-picker v-trim v-model="listQuery.end_time" type="date" style="width:150px" value-format="yyyy-MM-dd" placeholder="创建时间止" />
      <el-select v-trim v-model="listQuery.shop_no" class="wth_150" clearable filterable placeholder="选择店铺号">
        <el-option v-for="item in shopList" :key="item.shop_no+item.shop_name" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.logistics_no" placeholder="运单号" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.refund_no" placeholder="退换单号" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.source_no" placeholder="原始单号" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.trade_no" placeholder="订单号" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button
        v-waves
        :icon="downFlag?'el-icon-loading':'el-icon-download'"
        :disabled="downFlag"
        class="primary-btn fr"
        round
        type="primary"
        @click="handleDownload">导出</el-button>
      <el-button
        v-waves
        :loading="checkLoading"
        :disabled="multipleSelection.length > 0 ? false : true"
        class="primary-btn fr"
        round
        type="primary"
        @click="supplementCheck">补单完成</el-button>
    </div>
    <CommonTable
      :list-query="listQuery"
      :field-conf-method="fieldConfMethod"
      :list="list"
      :total="total"
      :list-loading="listLoading"
      :height="'72vh'"
      :selection="true"
      :select-init="selectInit"
      @refresh="getList"
      @getSelectionData="getSelectionData"
    />
  </div>
</template>
<script>
import { GetShopList } from '@/api/common'
import { GetReceivingSupplementList, ExportReceivingSupplementList, SupplementCheckByIds } from '@/api/sqAffairs'
import CommonTable from '@/components/CommonTable'
import { deepClone, exportBlob } from '@/utils/index'
import waves from '@/directive/waves'
export default {
  name: 'StockTransferOrderList',
  directives: {
    waves
  },
  components: {
    CommonTable

  },
  data() {
    return {
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      tableListQuery: {},
      listLoading: false,
      list: [],
      fieldConfMethod: 'Jinjia.ERP.API.Controllers.Refund.RefundApplyController.GetReceivingSupplementList',
      shopList: [],
      multipleSelection: [],
      downFlag: false,
      checkLoading: false
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    exportBlob,
    getInfo() {
      GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取列表
    getList(data = {}) {
      data.tableListQuery ? this.tableListQuery = data.tableListQuery : ''
      this.listLoading = true
      GetReceivingSupplementList({
        ...this.listQuery,
        ...this.tableListQuery
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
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
    // 导出
    handleDownload() {
      this.downFlag = true
      ExportReceivingSupplementList({
        ...this.listQuery,
        ...this.tableListQuery
      }).then((res) => {
        this.downFlag = false
        const { data, request: {
          responseURL
        }} = res
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    },
    // 获取选中数据
    getSelectionData(data) {
      let cpData = []
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    selectInit(row, index) {
      return true
    },
    // 补单完成
    supplementCheck() {
      const ids = this.multipleSelection.map(item => {
        return item.id
      })
      this.checkLoading = true
      SupplementCheckByIds({ ids: ids }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message.success('操作成功')
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.checkLoading = false
      })
    }
  }
}
</script>
