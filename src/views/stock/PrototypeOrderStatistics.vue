<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane v-for="item in tabList" :key="item.name" :label="item.label" :name="item.name">
        <List v-if="item.value!==10&&item.value!==8&&item.value!==9" :height='height-50' :type="item.value" />
        <stockList v-if="item.value==10||item.value==8" :height='height' :type="item.value" />
        <summaryList v-if="item.value==9" :height='height' :type="item.value"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import List from "./components/List";
import stockList from "./components/stockList";
import summaryList from "./components/summaryList"
import permission from "@/directive/permission/index.js"; // 权限判断指令
import checkPermission from "@/utils/permission"; // 权限判断函数
export default {
  name: "inspectionHistoryScore",
  components: { List, stockList,summaryList},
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
      userinfo: {},
      tabList: [
        {
          name: "first",
          label: "渠道分销",
          value: 1
        },
        {
          name: "second",
          label: "代发",
          value: 2
        },
        {
          name: "third",
          label: "内部网红",
          value: 3
        },
        {
          name: "fourth",
          label: "外部网红",
          value: 4
        },
        {
          name: "fifth",
          label: "审核人",
          value: 5
        },
        {
          name: "sixth",
          label: "下单人",
          value: 6
        },
        {
          name: "seventh",
          label: "平台",
          value: 7
        },
        
        {
          name: "eighth",
          label: "客户礼品",
          value: 8
        },
        {
          name: "ten",
          label: "其他",
          value: 10
        },
        {
          name: "ninth",
          label: "合计",
          value: 9
        }
      ]
    };
  },

  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName;
    }
    this.userinfo = this.$store.getters.userinfo;
    if (this.userinfo.team == "purchase_manager_common") {
      this.activeName = "third";
    }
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
