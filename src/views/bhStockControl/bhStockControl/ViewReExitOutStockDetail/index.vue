<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: etong
 * @LastEditTime: 2020-11-24 20:17:53
-->
<template>
    <ReExitOutStockDetail :detailType="detailType" />
</template>

<script>
import ReExitOutStockDetail from "../components/ReExitOutStockDetail"; // 明细
export default {
  name: "viewStockInChangesDetail",
  components: {
    ReExitOutStockDetail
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