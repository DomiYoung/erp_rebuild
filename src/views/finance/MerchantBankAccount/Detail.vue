<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-09-06 10:41:22
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-09-06 18:26:33
 * @FilePath: \oak\src\views\finance\merchantBankAccount\Detail.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <CommonMasterData
      is-component="KsBankAccountOverview"
      doc-model="CompanyBankAccount"
      query-name="GetCompanyBankAccount"
      back-path-map="/finance/merchantBankAccount"
      modular-key="company_bankaccount_jjflow"
      obj-name="客商银行账户"
      log-table="company_fund_account_tbl" />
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