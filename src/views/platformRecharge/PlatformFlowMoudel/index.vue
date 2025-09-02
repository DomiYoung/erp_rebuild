<!--
 * @Descripttion: 采购申请单明细列表
 * @Author: etong
 * @Date: 2022-02-25 14:04:01
 * @LastEditors: your name
 * @LastEditTime: 2022-11-07 19:50:07
-->
<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="false"
        doc-model-prop="PlatformFlowMoudel"
      >
        <template slot="listTopRightOprSlots">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            @click="handleDataProcessing()"
            >数据处理</el-button
          >
        </template>
      </CommonList>
    </div>
  </div>
</template>
<script>
import CommonList from "@/views/commonPage/commonList";
import waves from "@/directive/waves"; // Waves directive
import Api from "@/api/platformRecharge/index";

export default {
  name: "PlatformFlowMoudel",
  components: {
    CommonList,
  },
  directives: {
    waves,
  },
  props: {},
  data() {
    return {};
  },
  mounted() {},
  methods: {
    handleDataProcessing() {
      Api.ReDisposeFlow({}).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: "success",
            message: '重新计算成功',
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      })
    },
  },
};
</script>
