  <!-- coco oak 不同 -->
<template>
  <div class="app-container" >
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane v-if="checkPermissionByMeta('IndependentWarehouseAllocation',this.$route.meta.page_functions)=='9'" label="调拨申请" name="IndependentWarehouseAllocation"/>
      <el-tab-pane v-if="checkPermissionByMeta('AllocationCommodity',this.$route.meta.page_functions)=='9'" label="按商品调拨" name="AllocationCommodity"/>
      <el-tab-pane v-if="checkPermissionByMeta('RequisitionList',this.$route.meta.page_functions)=='9'" label="请购申请" name="RequisitionList"/>
      <el-tab-pane v-if="checkPermissionByMeta('SmartTransfers',this.$route.meta.page_functions)=='9'" label="调拨配置" name="SmartTransfers"/>
      <el-tab-pane v-if="checkPermissionByMeta('AllocationConfig',this.$route.meta.page_functions)=='9'" label="调拨数量配置" name="AllocationConfig"/>
    </el-tabs>
    <IndependentWarehouseAllocation v-show="checkPermissionByMeta('IndependentWarehouseAllocation',this.$route.meta.page_functions)=='9'&&activeName=='IndependentWarehouseAllocation'" :height="height-50" />
    <AllocationCommodity v-show="checkPermissionByMeta('AllocationCommodity',this.$route.meta.page_functions)=='9'&&activeName=='AllocationCommodity'" :height="height-50" />
    <RequisitionList v-show="checkPermissionByMeta('RequisitionList',this.$route.meta.page_functions)=='9'&&activeName=='RequisitionList'" :height="height-50" />
    <SmartTransfers v-show="checkPermissionByMeta('SmartTransfers',this.$route.meta.page_functions)=='9'&&activeName=='SmartTransfers'" :height="height-50" />
    <AllocationConfig v-show="checkPermissionByMeta('AllocationConfig',this.$route.meta.page_functions)=='9'&&activeName=='AllocationConfig'" :height="height-50" />

  </div>
</template>
<script>
import IndependentWarehouseAllocation from './components/IndependentWarehouseAllocation'
import WarehouseAllocation from './components/WarehouseAllocation'
import RequisitionList from './components/RequisitionList'
import SmartTransfers from './components/SmartTransfers'
import AllocationCommodity from './components/AllocationCommodity'
import AllocationConfig from './components/AllocationConfig' // 调拨配置组件
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'ApplyList',
  components: {
    IndependentWarehouseAllocation,
    WarehouseAllocation,
    RequisitionList,
    SmartTransfers,
    AllocationConfig,
    AllocationCommodity
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'IndependentWarehouseAllocation'
    }
  },

  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: { checkPermissionByMeta }
}
// {"search":[{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shoplist","func":"GetDfShopList","label":"shop_name","value":"shop_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date_from"},{"type":"datepicker","model":"expect_arrival_date_to","placeholder":"最晚到货日期"}],"add":{"show":false,"link":""},"table":[{"label":"申请单号","prop":"apply_no","content":"apply_no","type":"text"},{"label":"店铺","prop":"shop_name","content":"shop_name","type":"text"},{"label":"最晚到货日期","prop":"expect_arrival_date","content":"expect_arrival_date","type":"time"},{"label":"申请备注","prop":"apply_memo","content":"apply_memo","type":"text"},{"label":"状态","prop":"status ","content":"status ","type":"tag","enum":[{"type":"primary","status_code":"10","status":"已申请"},{"type":"success ","status_code":"20","status":"已审批"},{"type":"warning ","status_code":"90","status":"已驳回"}]},{"label":"审核备注","prop":"memo","content":"memo","type":"text"},{"label":"申请人","prop":"create_user_name ","type":"text","content":"create_user_name "},{"label":"申请日期","prop":"create_time ","content":"create_time ","type":"time"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time ","content":"update_time ","type":"time"}],"name":"ApplyList","file":"warehouse","pagesize":"20","port":"QueryApplyList"}
</script>

