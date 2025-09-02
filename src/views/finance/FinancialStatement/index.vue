<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-13 11:39:13
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-03-21 14:51:57
-->
<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="收发存汇总" name="StorageAndSummary"/>
      <el-tab-pane name="InventoryTurnover">
        <span slot="label">
          缙嘉集团低周转率余额前20
          <el-tooltip class="item" effect="dark" content="年末库存金额前20大且年周转次数小于平均年周转次数的SKU情况" placement="top-end">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </span>
      </el-tab-pane>
      <el-tab-pane name="InventoryTurnoverSecond">
        <span slot="label">
          存货周转及长尾情况分析-报表二
          <el-tooltip class="item" effect="dark" content="年末库存金额大于10万元且年周转次数低的前20大SKU情况" placement="top-end">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </span>

      </el-tab-pane>
      <el-tab-pane name="InventoryTurnoverForth">
        <span slot="label">
          存货周转及长尾情况分析-报表四
          <el-tooltip class="item" effect="dark" content="期末结存数量金额较大，月销量小于200的SKU" placement="top-end">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </span>

      </el-tab-pane>
      <el-tab-pane label="内部未实现损益报表" name="InternalSalesReportDetails"/>
      <el-tab-pane label="分仓库长尾存货" name="GetInventorysubWarehouse"/>
      <el-tab-pane label="内部销售报表汇总" name="InternalSalesReportSum"/>
      <el-tab-pane label="存货期末余额构成" name="GetEndingBalanceInventory"/>
    </el-tabs>
    <StorageAndSummary v-show="activeName=='StorageAndSummary'" ref="StorageAndSummary" :height="height-50"/>
    <InventoryTurnover v-show="activeName=='InventoryTurnover'" :report-type="'1'" :height="height-50"/>
    <InventoryTurnover v-show="activeName=='InventoryTurnoverSecond'" :report-type="'2'" :height="height-50"/>
    <InventoryTurnover v-show="activeName=='InventoryTurnoverForth'" :report-type="'4'" :height="height-50"/>
    <InternalSalesReportDetails v-show="activeName=='InternalSalesReportDetails'" :height="height-50"/>
    <!-- 分仓库长尾存货 -->
    <GetInventorysubWarehouse v-show="activeName=='GetInventorysubWarehouse'" :height="height-50"/>
    <!-- 内部销售报表汇总 -->
    <InternalSalesReportSum v-show="activeName=='InternalSalesReportSum'" :height="height-50"/>
    <!-- 存货期末余额构成 -->
    <GetEndingBalanceInventory v-show="activeName=='GetEndingBalanceInventory'" :height="height-50"/>
  </div>
</template>

<script>
import StorageAndSummary from './components/StorageAndSummary'
import InventoryTurnover from './components/InventoryTurnover'
import InternalSalesReportDetails from './components/InternalSalesReportDetails'
import GetInventorysubWarehouse from './components/GetInventorysubWarehouse' // 分仓库长尾存货
import InternalSalesReportSum from './components/InternalSalesReportSum' // 内部销售报表汇总
import GetEndingBalanceInventory from './components/GetEndingBalanceInventory' // 存货期末余额构成
export default {
  name: 'FinancialStatement',
  components: {
    StorageAndSummary,
    InventoryTurnover,
    InternalSalesReportDetails,
    GetInventorysubWarehouse,
    InternalSalesReportSum,
    GetEndingBalanceInventory
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'StorageAndSummary'
    }
  }
}
</script>
