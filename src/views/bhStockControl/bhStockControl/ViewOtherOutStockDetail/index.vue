<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: etong
 * @LastEditTime: 2020-11-06 16:51:10
-->
<template>
    <OtherOutStockDetail :detailType="detailType" />
</template>

<script>
import OtherOutStockDetail from "../components/OtherOutStockDetail"; // 明细
export default {
  name: "viewOtherOutStockDetail",
  components: {
    OtherOutStockDetail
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