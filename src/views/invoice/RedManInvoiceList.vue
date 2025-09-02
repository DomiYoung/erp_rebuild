<!--
 * @Descripttion: 红人发票列表
 * @Author: etong
 * @Date: 2021-08-23 11:24:06
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-23 14:58:22
-->
<template>
  <InvoiceList :route-url="'redManInvoiceList'"/>
</template>
<script>
import InvoiceList from './components/InvoiceList' // 明细
export default {
  name: 'RedManInvoiceList',
  components: {
    InvoiceList
  },
  props: {
  }

}
</script>
