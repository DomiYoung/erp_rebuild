<template>
  <div>
    <CommonMasterData
      is-component="FxSellerModule"
      doc-model="FxSellerModule"
      query-name="GetSellerList"
      back-path-map="/sales/commonList/priceSystem/FxSellerModule"
      modular-key="FxSellerJjFlow"
      obj-name="客户管理"
      log-table="company_fund_account_tbl"
      :business-type="18"
    />
  </div>
</template>

<script>
import CommonMasterData from '@/components/CommonMasterData'
export default {
  name: 'MaterialDetail',
  components: {
    CommonMasterData
  },
  data() {
    return {

    }
  }
}
</script>

