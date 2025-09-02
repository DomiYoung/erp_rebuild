<!--
 * @Author: etong
 * @Date: 2023-05-09 13:13:01
 * @LastEditTime: 2023-05-29 16:54:13
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\toolBox\GeneralQuery.vue
 * Think first, Program later
-->
<template>
  <div class="app-container">
    <!-- 通用查询 -->
    <div v-if="!viewchartFlag">
      <GeneralQueryTable :init-list="initList" />
    </div>

    <el-tabs v-trim v-else v-model="activeName" type="card">
      <el-tab-pane label="表格数据" name="tableData">
        <GeneralQueryTable
          v-if="activeName==='tableData'"
          :init-list="initList"
          :active-name="activeName"
          type="table"
        />
      </el-tab-pane>
      <el-tab-pane label="图表" name="chart">
        <GeneralQueryChart
          v-if="activeName==='chart'"
          :init-list="initList"
          :is-sum-page="0"
          :active-name="activeName"
          type="chart"
        />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { GetSearchToolPageElement } from '@/api/system'
import GeneralQueryTable from './components/GeneralQueryTable'
import GeneralQueryChart from './components/GeneralQueryChart'
export default {
  name: 'GeneralQuery',
  components: { GeneralQueryTable, GeneralQueryChart },
  data() {
    return {
      activeName: 'tableData',
      viewchartFlag: 0, // 可视化标志 0 否 1是
      initList: {}
    }
  },
  created() {
    this.$route.meta.title = '报表查询-' + this.$route.query.function_name
    this.$store.dispatch('editVisitedViews', this.$route)
  },
  mounted() {
    this.getInitlist()
  },
  methods: {
    // 查询工具初始化界面元素
    getInitlist() {
      this.listLoading = true
      const params = {
        search_param_name: this.$route.query.controller_label
      }
      if (this.$route.query.private_id) {
        params.private_id = Number(this.$route.query.private_id)
      }
      GetSearchToolPageElement(params).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.viewchartFlag = response.data.res_content.viewchart_flag
          this.initList = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
