<!--
 * @Author: etong
 * @Date: 2021-04-20 14:02:51
 * @LastEditTime: 2021-04-23 13:26:13
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \oak\src\views\finance\MonthlyAccountingList\index.vue
 * Think first, Program later
-->
<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <!-- <el-tab-pane label="C店结算成本" name="CStoreSettlementCost">
      </el-tab-pane> -->
      <el-tab-pane label="月度账务列表" name="MonthlyAccountingList">
      </el-tab-pane>
      <el-tab-pane label="直播账单" name="LiveBilling">
      </el-tab-pane>
      <el-tab-pane label="样品订单" name="SampleOrderSettlement">
      </el-tab-pane>
      <!-- <el-tab-pane label="商品成本列表" name="GoodsCostList">
      </el-tab-pane>
      <el-tab-pane label="红人直播订单数据" name="RedManLiveOrderData">
      </el-tab-pane> -->
      <el-tab-pane label="缙嘉打款" name="PaymentImport">
      </el-tab-pane>
      <el-tab-pane label="红人品牌列表" name="HrBrandList">
      </el-tab-pane>
    </el-tabs>
    <MonthlyAccountingList v-show="activeName=='MonthlyAccountingList'" :height='height-50'></MonthlyAccountingList>
    <SampleOrderSettlement v-show="activeName=='SampleOrderSettlement'" :height='height-50' />
    <!-- <CStoreSettlementCost ref="CStoreSettlementCost" v-show="activeName=='CStoreSettlementCost'" :height='height-50'></CStoreSettlementCost> -->
    <GoodsCostList v-if="activeName=='GoodsCostList'" :height='height-50'></GoodsCostList>
    <RedManLiveOrderData v-if="activeName=='RedManLiveOrderData'" :height='height-50'></RedManLiveOrderData>
    <PaymentImport v-if="activeName=='PaymentImport'" :height='height-50'></PaymentImport>
    <LiveBilling v-if="activeName=='LiveBilling'" :height='height-50'></LiveBilling>
    <HrBrandList v-if="activeName=='HrBrandList'" :height='height-50'></HrBrandList>
  </div>
</template>

<script>
import MonthlyAccountingList from './MonthlyAccountingList'
// import CStoreSettlementCost from './components/CStoreSettlementCost'
import GoodsCostList from '../components/GoodsCostList';
import RedManLiveOrderData from '../components/RedManLiveOrderData';
import PaymentImport from '../components/PaymentImport';
import SampleOrderSettlement from './SampleOrderSettlement'; // 样品订单
import HrBrandList from './HrBrandList'; // 红人品牌列表
import LiveBilling from './LiveBilling'; // 直播账单
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: 'monthlyAccountingList',
  data () {
    return {
      activeName: "MonthlyAccountingList"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    LiveBilling,
    MonthlyAccountingList,
    GoodsCostList,
    RedManLiveOrderData,
    PaymentImport,
    SampleOrderSettlement,
    HrBrandList
  },
  methods: {
    checkPermissionByMeta,
  },
}
</script>
