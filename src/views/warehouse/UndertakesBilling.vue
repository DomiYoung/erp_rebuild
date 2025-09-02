<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane v-if="checkPermissionByMeta('AccountList',this.$route.meta.page_functions)=='9'" label="结算账户" name="AccountList"/>
      <el-tab-pane v-if="checkPermissionByMeta('PaymentDetail',this.$route.meta.page_functions)=='9'" label="收支明细" name="PaymentDetail"/>

      <el-tab-pane v-if="checkPermissionByMeta('PaymentSummary',this.$route.meta.page_functions)=='9'" label="收支汇总" name="PaymentSummary"/>
      <el-tab-pane v-if="checkPermissionByMeta('RechargeApply',this.$route.meta.page_functions)=='9'" label="充值申请" name="RechargeApply"/>
      <el-tab-pane v-if="checkPermissionByMeta('BillList',this.$route.meta.page_functions)=='9'" label="月结账单" name="BillList"/>
      <el-tab-pane v-if="checkPermissionByMeta('WithDrawApprovalRecord',this.$route.meta.page_functions)=='9'" label="提现审批" name="WithDrawApprovalRecord"/>
    </el-tabs>
    <AccountList v-show="checkPermissionByMeta('AccountList',this.$route.meta.page_functions)=='9'&&activeName=='AccountList'" :height="height-50" :disable_flag_list="disable_flag_list" />
    <PaymentDetail v-show="checkPermissionByMeta('PaymentDetail',this.$route.meta.page_functions)=='9'&&activeName=='PaymentDetail'" :height="height-50" />
    <PaymentSummary v-show="checkPermissionByMeta('PaymentSummary',this.$route.meta.page_functions)=='9'&&activeName=='PaymentSummary'" :height="height-50" :disable_flag_list="disable_flag_list" />
    <RechargeApply v-show="checkPermissionByMeta('RechargeApply',this.$route.meta.page_functions)=='9'&&activeName=='RechargeApply'" :height="height-50" :disable_flag_list="disable_flag_list" />
    <BillList v-show="checkPermissionByMeta('BillList',this.$route.meta.page_functions)=='9'&&activeName=='BillList'" :height="height-50" :disable_flag_list="disable_flag_list" />
    <WithDrawApprovalRecord v-show="checkPermissionByMeta('WithDrawApprovalRecord',this.$route.meta.page_functions)=='9'&&activeName=='WithDrawApprovalRecord'" :height="height-50" :disable_flag_list="disable_flag_list" />
    <Disbursement v-show="checkPermissionByMeta('Disbursement',this.$route.meta.page_functions)=='9'&&activeName=='Disbursement'" :height="height-50" :disable_flag_list="disable_flag_list" />
  </div>
</template>
<script>
import Disbursement from './components/Disbursement'
import AccountList from './components/AccountList'
import RechargeApply from './components/RechargeApply'
import BillList from './components/BillList'
import WithDrawApprovalRecord from './components/WithDrawApprovalRecord'
import PaymentDetail from './components/PaymentDetail'
import PaymentSummary from './components/PaymentSummary'

import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseDataByCodetype } from '@/api/common'

export default {
  name: 'UndertakesBilling',
  components: {
    Disbursement,
    AccountList,
    RechargeApply,
    BillList,
    WithDrawApprovalRecord,
    PaymentDetail,
    PaymentSummary
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'AccountList',
      disable_flag_list: []
    }
  },

  created() {
    this.getInfo()
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    checkPermissionByMeta,
    getInfo() {
      GetBaseDataByCodetype({
        codetype: 'disable_flag'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.disable_flag_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    } }
}
// {"search":[{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shoplist","func":"GetDfShopList","label":"shop_name","value":"shop_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date_from"},{"type":"datepicker","model":"expect_arrival_date_to","placeholder":"最晚到货日期"}],"add":{"show":false,"link":""},"table":[{"label":"申请单号","prop":"apply_no","content":"apply_no","type":"text"},{"label":"店铺","prop":"shop_name","content":"shop_name","type":"text"},{"label":"最晚到货日期","prop":"expect_arrival_date","content":"expect_arrival_date","type":"time"},{"label":"申请备注","prop":"apply_memo","content":"apply_memo","type":"text"},{"label":"状态","prop":"status ","content":"status ","type":"tag","enum":[{"type":"primary","status_code":"10","status":"已申请"},{"type":"success ","status_code":"20","status":"已审批"},{"type":"warning ","status_code":"90","status":"已驳回"}]},{"label":"审核备注","prop":"memo","content":"memo","type":"text"},{"label":"申请人","prop":"create_user_name ","type":"text","content":"create_user_name "},{"label":"申请日期","prop":"create_time ","content":"create_time ","type":"time"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time ","content":"update_time ","type":"time"}],"name":"ApplyList","file":"warehouse","pagesize":"20","port":"QueryApplyList"}
</script>

