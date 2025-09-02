<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: etong
 * @LastEditTime: 2020-11-25 10:03:09
-->
<template>
    <BorrowOutStockDetail :detailType="detailType" />
</template>

<script>
import BorrowOutStockDetail from "../components/BorrowOutStockDetail"; // 明细
export default {
  name: "viewBorrowOutStockDetail",
  components: {
    BorrowOutStockDetail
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