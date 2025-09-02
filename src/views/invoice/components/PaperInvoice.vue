<!-- 专用发票纸质 -->
<template>
  <div>
    <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="业务发票管理" name="Businessmanage" v-if="checkPermissionByMeta('Businessmanage',this.$route.meta.page_functions)=='9'">
        <Businessmanage :height="height-80" v-if="checkPermissionByMeta('Businessmanage',this.$route.meta.page_functions)=='9' && activeName=='Businessmanage'" />
      </el-tab-pane>
      <el-tab-pane label="财务发票管理" name="FinancialManage" v-if="checkPermissionByMeta('FinancialManage',this.$route.meta.page_functions)=='9'">
        <FinancialManage :height="height-80" v-if="checkPermissionByMeta('FinancialManage',this.$route.meta.page_functions)=='9' && activeName=='FinancialManage'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import Businessmanage from "./Businessmanage";
import FinancialManage from "./FinancialManage";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "PaperInvoice",
  components: { Businessmanage, FinancialManage },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: "Businessmanage"
    };
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName;
    }
  },
  methods: {
    handleClick(tab, event) {},
    checkPermissionByMeta
  }
}
</script>

<style lang="scss" scoped>

</style>
