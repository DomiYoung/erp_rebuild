<!--
 * @Descripttion: 库存看板
 * @Author: etong
 * @Date: 2023-03-14 15:40:36
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-24 17:49:09
-->
<template>
  <div class="app-container">
    <el-tabs v-model.trim="activeName" type="card" @tab-click="handleTabClick">
      <el-tab-pane label="效期类产品" name="ExpiryInventoryStockReport">
        <keep-alive>
          <CommonList v-if="activeName==docModel1" ref="commonList" :summary-method="summaryMethod" :module-prop="modules" :doc-model-prop="docModel1" @handleGetListCb="handleGetListCb">
            <template slot="listTopRightOprSlots">
              <el-button v-waves :loading="loading" type="primary" @click="hangdleUpdateInventoryBoard()">更新看板数据</el-button>
              <el-dropdown trigger="click" split-button type="primary" placement="bottom-start">
                <span class="el-dropdown-link">
                  导出
                </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item :disabled="exportExcelFlag1" :icon="exportExcelFlag1 ? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel(1)">导出与列表字段一致</el-dropdown-item>
                  <el-dropdown-item :disabled="exportExcelFlag2" :icon="exportExcelFlag2 ? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel(2)">
                    <el-tooltip placement="top">
                      <div slot="content">销量和周转率无法按仓库拆分，该字段为以SKU聚合的总和新增仓库字段</div>
                      <span>导出包含仓库字段</span>
                    </el-tooltip>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="库龄类产品" name="StorageAgeInventoryStockReport">
        <keep-alive>
          <CommonList v-if="activeName==docModel2" ref="commonList2" :summary-method="summaryMethod" :module-prop="modules" :doc-model-prop="docModel2" @handleGetListCb="handleGetListCb">
            <template slot="listTopRightOprSlots">
              <el-dropdown trigger="click" split-button type="primary" placement="bottom-start">
                <span class="el-dropdown-link">
                  导出
                </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item :disabled="exportExcelFlag1" :icon="exportExcelFlag1 ? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel(1)">导出与列表字段一致</el-dropdown-item>
                  <el-dropdown-item :disabled="exportExcelFlag2" :icon="exportExcelFlag2 ? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel(2)">
                    <el-tooltip placement="top">
                      <div slot="content">销量和周转率无法按仓库拆分，该字段为以SKU聚合的总和新增仓库字段</div>
                      <span>导出包含仓库字段</span>
                    </el-tooltip>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { ExectInventoryStockReportList } from '@/api/product'
import CommonList from '@/views/commonPage/commonList'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob, number_format, deepClone } from '@/utils/index'
import waves from '@/directive/waves'
export default {
  name: 'InventoryBoard',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  data() {
    return {
      activeName: 'ExpiryInventoryStockReport',
      docModel1: 'ExpiryInventoryStockReport',
      docModel2: 'StorageAgeInventoryStockReport',
      modules: 'erp',
      listQuery: {},
      summaryData: {},
      exportExcelFlag1: false,
      exportExcelFlag2: false,
      loading: false
    }
  },
  methods: {
    exportBlob,
    number_format,
    deepClone,
    handleGetListCb(data) {
      this.$set(this, 'listQuery', data.listQuery)
      this.getAmountSummary()
    },
    handleTabClick() {
      this.getAmountSummary()
    },
    hangdleUpdateInventoryBoard() {
      this.loading = true
      ExectInventoryStockReportList().then(response => {
        if (response.data.res_status_code === '0') {
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.loading = false
      })
    },
    handleExportExcel(type) {
      let queryName = ''
      if (this.activeName === 'ExpiryInventoryStockReport') {
        if (type === 1) {
          queryName = 'GetExpiryInventoryStockReportList'
        } else {
          queryName = 'GetExpiryInventoryStockDetailReportList'
        }
      } else {
        if (type === 1) {
          queryName = 'GetStorageAgeInventoryStockReportList'
        } else {
          queryName = 'GetStorageAgeInventoryStockDetailReportList'
        }
      }

      const params = {
        docModel: this.activeName,
        queryName: queryName,
        Query: { ...this.listQuery }
      }
      const paramsObj = {
        module: this.modules,
        params: { ...params }
      }
      this['exportExcelFlag' + type] = true
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportBlob(res)
        this['exportExcelFlag' + type] = false
      })
    },
    getAmountSummary() {
      const listQueryData = {
        DocModel: this.activeName,
        queryName: this.activeName === 'ExpiryInventoryStockReport' ? 'GetExpiryInventoryStockSumReportList' : 'GetStorageAgeInventoryStockSumReportList',
        Query: { ...this.listQuery }

      }
      const params = {
        module: this.modules,
        params: { ...listQueryData }
      }
      Apis.GetList({ ...params }).then(res => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          this.$set(this, 'summaryData', deepClone(res_content && res_content.length > 0 && res_content[0]))
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    summaryMethod(param) {
      const { columns } = param
      const sums = []
      let sumList = []
      if (this.activeName === 'ExpiryInventoryStockReport') {
        sumList = ['stock_num', 'expired_stock_num', 'zero_four_months_stock_num', 'four_eight_months_stock_num', 'eight_twelve_months_stock_num', 'twelve_eighteen_months_stock_num', 'more_eighteen_months_stock_num', 'stock_cost', 'expired_stock_cost', 'zero_four_months_stock_cost', 'four_eight_months_stock_cost', 'eight_twelve_months_stock_cost', 'twelve_eighteen_months_stock_cost', 'more_eighteen_months_stock_cost', 'one_month_sales_num', 'two_month_sales_num', 'three_month_sales_num', 'four_month_sales_num', 'one_month_turnover_rate', 'two_month_turnover_rate', 'three_month_turnover_rate', 'four_month_turnover_rate']
      } else {
        sumList = [
          'stock_num', 'zero_twelve_months_stock_num', 'twelve_twentyfour_months_stock_num', 'more_twentyfour_months_stock_num', 'stock_cost', 'zero_twelve_months_stock_cost', 'twelve_twentyfour_months_stock_cost', 'more_twentyfour_months_stock_cost', 'one_month_sales_num', 'two_month_sales_num', 'three_month_sales_num', 'four_month_sales_num', 'one_month_turnover_rate', 'two_month_turnover_rate', 'three_month_turnover_rate', 'four_month_turnover_rate'
        ]
      }
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        const key = column.property
        sumList.forEach(i => {
          if (key === i) {
            sums[index] = this.number_format(this.summaryData[i], i.includes('cost') ? 2 : 0)
          }
        })
      })
      return sums
    }
  }
}
</script>
