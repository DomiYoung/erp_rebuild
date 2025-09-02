<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: etong
 * @LastEditTime: 2020-11-06 13:20:20
-->
<template>
    <StockInChangesDetail :detailType="detailType" />
</template>

<script>
import StockInChangesDetail from "../components/StockInChangesDetail"; // 明细
export default {
  name: "viewStockInChangesDetail",
  components: {
    StockInChangesDetail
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