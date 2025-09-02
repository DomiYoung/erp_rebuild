<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: etong
 * @LastEditTime: 2020-11-11 17:49:43
-->
<template>
    <SaleOutStockDetail :detailType="detailType" />
</template>

<script>
import SaleOutStockDetail from "../components/SaleOutStockDetail"; // 明细
export default {
  name: "viewSaleOutStockDetail",
  components: {
    SaleOutStockDetail
  },
  props: {},
  data() {
    return {
      detailType: this.$route.query.type
    };
  },
  computed: {},
  watch: {},

  created() {},
  mounted() {},
  methods: {}
};
</script>
<style lang='scss' scoped>
</style>