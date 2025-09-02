<!--
 * @Descripttion: 已登记待入库通知列表
 * @Author: etong
 * @Date: 2021-12-28 17:58:23
 * @LastEditors: WangQi
 * @LastEditTime: 2022-09-06 15:07:55
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <el-date-picker v-trim v-model="listQuery.start_time" type="date" style="width:150px" value-format="yyyy-MM-dd" placeholder="创建时间起" />
      <el-date-picker v-trim v-model="listQuery.end_time" type="date" style="width:150px" value-format="yyyy-MM-dd" placeholder="创建时间止" />
      <el-select v-trim v-model="listQuery.shop_no" class="wth_150" clearable filterable placeholder="选择店铺">
        <el-option v-for="item in shopList" :key="item.shop_no+item.shop_name" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.order_status" class="wth_150" clearable filterable placeholder="选择状态">
        <el-option v-for="item in baseInfoInt.zt_wms_pack_order_status" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button
        v-waves
        :icon="downFlag?'el-icon-loading':'el-icon-download'"
        :disabled="downFlag"
        class="primary-btn fr"
        round
        type="primary"
        @click="handleDownload">导出</el-button>
    </div>
    <CommonTable
      :list-query="listQuery"
      :field-conf-method="fieldConfMethod"
      :list="list"
      :total="total"
      :list-loading="listLoading"
      :height="'72vh'"
      @refresh="getList"
    />
  </div>
</template>
<script>
import { GetPackageRegistrationList, ExportPackageRegistrationList } from '@/api/sqAffairs'
import { GetBaseData, GetShopList } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import { exportBlob } from '@/utils/index'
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
        page_no: 1,
        order_status: '0'
      },
      tableListQuery: {},
      listLoading: false,
      list: [],
      fieldConfMethod: 'Jinjia.ERP.API.Controllers.Refund.RefundApplyController.GetPackageRegistrationList',
      shopList: [],
      downFlag: false,
      baseInfoInt: {}
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    exportBlob,
    getInfo() {
      GetBaseData({
        codetypes:
          'zt_wms_pack_order_status'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopList().then(res => {
        if (res.data.res_status_code === '0') {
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
      GetPackageRegistrationList({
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
      ExportPackageRegistrationList({
        ...this.listQuery,
        ...this.tableListQuery
      }).then((res) => {
        this.downFlag = false
        this.exportBlob(res)
      })
    }
  }
}
</script>
