<!--
 * @Descripttion: 采购发票列表
 * @Author: etong
 * @Date: 2021-08-18 17:48:56
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-23 14:58:26
-->
<template>
  <InvoiceList :route-url="'purchaseInvoiceList'"/>
</template>
<script>
import InvoiceList from './components/InvoiceList' // 明细
export default {
  name: 'PurchaseInvoiceList',
  components: {
    InvoiceList
  },
  props: {
  }

}
</script>
