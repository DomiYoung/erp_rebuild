<template>
  <div class="app-container">
    <el-alert title="请选择相同SKU确认成本/审核" type="warning" show-icon style="margin:0 0 10px 0">
    </el-alert>
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane v-if="checkPermissionByMeta('ToBeConfirmed',this.$route.meta.page_functions)=='9'" label="待确认成本" name="1">
        <ToBeConfirmed :height='height-110' :activeName='activeName' />
      </el-tab-pane>
      <!-- <el-tab-pane label="待审核价格" name="2">
        <ToBeChecked :height='height-80' :activeName='activeName' />
      </el-tab-pane> -->
      <el-tab-pane v-if="checkPermissionByMeta('ToBeNum',this.$route.meta.page_functions)=='9'" label="待确认数量" name="3">
        <ToBeNum :height='height-110' :activeName='activeName' />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import ToBeConfirmed from "./components/ToBeConfirmed";
import ToBeChecked from "./components/ToBeChecked";
import ToBeNum from "./components/ToBeNum";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "QuantityGoods",
  components: { ToBeConfirmed, ToBeChecked, ToBeNum },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: checkPermissionByMeta('ToBeConfirmed',this.$route.meta.page_functions)=='9'?'1':'3'
    };
  },

  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName;
    }
  },
  methods: {checkPermissionByMeta}
};
//{"search":[{"type":"datepicker","placeholder":"月份","model":"month","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"类型","model":"map_order_type","type":"select","func":"GetBaseDataByCodetype","data":"map_order_type","label":"name","value":"value"},{"type":"select","placeholder":"选择仓库","model":"warehouse_name","data":"warehouse_name","func":"GetBaseDataByCodetype","value":"name","label":"name"},{"type":"input","placeholder":"商品编号","model":"goods_no"},{"placeholder":"商品名","model":"goods_name","type":"input"}],"add":{"show":false,"link":""},"table":[{"prop":"month","content":"month","type":"text","label":"月份"},{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名"},{"prop":"map_order_type","content":"map_order_type","type":"tag","label":"类型","enum":[{"type":"primary","status_code":"0","status":"菜鸟采购入库单"},{"status_code":"1","type":"primary","status":"菜鸟仓调拨出库单"}]},{"label":"货品名称","prop":"goods_name","content":"goods_name","type":"text"},{"label":"货品编码","prop":"goods_no","content":"goods_no","type":"text"},{"label":"菜鸟数量","prop":"cainiao_num","content":"cainiao_num","type":"text"},{"prop":"special_num","content":"special_num","type":"text","label":"异常数量"},{"label":"旺店通数量","prop":"wdt_num","content":"wdt_num","type":"text"}],"name":"repertoryComparison","file":"inventory","pagesize":"50","port":"QueryCainiaoMonthlyStockInfo"}
</script>

<style scoped>
.title {
  font-weight: bold;
  text-align: center;
}
</style>
