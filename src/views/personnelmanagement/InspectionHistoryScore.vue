<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card">
          <el-tab-pane label="历史绩效" name="first">
            <HistoryAssessment :height='height'></HistoryAssessment>
          </el-tab-pane>
          <!--
            <el-tab-pane v-if="checkPermission(['admin','developer','purchase'])||(checkPermission(['purchase-manager'])&&userinfo.team!=='purchase_manager_common')" label="采购组" name="first">
                <Buying :height='height' />
            </el-tab-pane>
            <el-tab-pane v-if="checkPermission(['admin','developer'])||(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')" label="采购跨境组" name="second">
                <Purchasingmanager :height='height' />
            </el-tab-pane>
            <el-tab-pane v-if="checkPermission(['admin','developer'])||(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_common')" label="采购自有品牌" name="third">
                <Purchasingcommon :height='height' />
            </el-tab-pane>
          -->
        </el-tabs>
    </div>
</template>
<script>
// import Purchasingmanager from "./components/Purchasingmanager";
// import Buying from "./components/Buying";
// import Purchasingcommon from "./components/Purchasingcommon";
import HistoryAssessment from "./components/HistoryAssessment";
import permission from "@/directive/permission/index.js"; // 权限判断指令
import checkPermission from "@/utils/permission"; // 权限判断函数
export default {
  name: "inspectionHistoryScore",
  components: { HistoryAssessment },
  directives: { permission },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: "first",
      userinfo:{}
    };
  },

  created() {
    // if (this.$route.query.activeName) {
    //   this.activeName = this.$route.query.activeName;
    // }
    // this.userinfo = this.$store.getters.userinfo;
    // if(this.userinfo.team=='purchase_manager_common'){
    //   this.activeName='third'
    // }
  },
  methods: {
    checkPermission
  }
};
//{"search":[{"type":"datepicker","placeholder":"月份","model":"month","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"类型","model":"map_order_type","type":"select","func":"GetBaseDataByCodetype","data":"map_order_type","label":"name","value":"value"},{"type":"select","placeholder":"选择仓库","model":"warehouse_name","data":"warehouse_name","func":"GetBaseDataByCodetype","value":"name","label":"name"},{"type":"input","placeholder":"商品编号","model":"goods_no"},{"placeholder":"商品名","model":"goods_name","type":"input"}],"add":{"show":false,"link":""},"table":[{"prop":"month","content":"month","type":"text","label":"月份"},{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名"},{"prop":"map_order_type","content":"map_order_type","type":"tag","label":"类型","enum":[{"type":"primary","status_code":"0","status":"菜鸟采购入库单"},{"status_code":"1","type":"primary","status":"菜鸟仓调拨出库单"}]},{"label":"货品名称","prop":"goods_name","content":"goods_name","type":"text"},{"label":"货品编码","prop":"goods_no","content":"goods_no","type":"text"},{"label":"菜鸟数量","prop":"cainiao_num","content":"cainiao_num","type":"text"},{"prop":"special_num","content":"special_num","type":"text","label":"异常数量"},{"label":"旺店通数量","prop":"wdt_num","content":"wdt_num","type":"text"}],"name":"repertoryComparison","file":"inventory","pagesize":"50","port":"QueryCainiaoMonthlyStockInfo"}
</script>

<style scoped>
.title {
  font-weight: bold;
  text-align: center;
}
</style>
