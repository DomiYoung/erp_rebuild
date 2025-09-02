<template>
  <div>
    <div v-if="type=='warehouse'">
      <WarehouseAllocationDetail/>
    </div>

  </div>
</template>
<script>
import WarehouseAllocationDetail from "./components/WarehouseAllocationDetail"; // 内部调拨申请
export default {
  name: "ApplyDetail",
  components: { WarehouseAllocationDetail },
  data() {
    return {
      type:""
    };
  },
  created() {
    // 获取信息
    this.type=this.$route.query.type;
  },
  methods: {

  }
};
// {"search":[{"type":"input","placeholder":"申请账户","model":"account_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"账户类型","model":"is_independent_warehouse"},{"type":"input","placeholder":"账户余额","model":"available_balance"},{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date","isRequire":false},{"type":"input","placeholder":"申请单状态","model":"status"},{"type":"input","placeholder":"审批金额","model":"approval_amount"},{"type":"input","placeholder":"申请备注","model":"memo"}],"table":[],"name":"applyDetail","file":"warehouse","saveport":"","getport":"QueryApplyDetail","getparam":"apply_no","link":"applyList","title":"调拨申请单"}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
</style>

