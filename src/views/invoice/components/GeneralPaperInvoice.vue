<!-- 普通发票纸质 -->
<template>
  <div>
    <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="业务发票管理" name="GeneralBusinessmanage">
        <GeneralBusinessmanage :height="height-80" v-if="checkPermissionByMeta('GeneralBusinessmanage',this.$route.meta.page_functions)=='9' && activeName=='GeneralBusinessmanage'" />
      </el-tab-pane>
      <el-tab-pane label="财务发票管理" name="GeneralFinancialManage" v-if="checkPermissionByMeta('GeneralFinancialManage',this.$route.meta.page_functions)=='9'">
        <GeneralFinancialManage :height="height-80" v-if="checkPermissionByMeta('GeneralFinancialManage',this.$route.meta.page_functions)=='9' && activeName=='GeneralFinancialManage'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import GeneralBusinessmanage from "./GeneralBusinessmanage";
import GeneralFinancialManage from "./GeneralFinancialManage";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "GeneralPaperInvoice",
  components: { GeneralBusinessmanage, GeneralFinancialManage },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: "GeneralBusinessmanage"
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
