<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: etong
 * @LastEditTime: 2020-10-26 12:08
-->


<template>
    <ReExitDetail :detailType="detailType" />
</template>

<script>
import ReExitDetail from "../components/ReExitDetail"; // 明细
export default {
  name: "editReExit",
  components: {
    ReExitDetail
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