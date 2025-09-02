<template>
  <!-- 引用报表 -->
  <div>
    <el-popover
      placement="bottom"
      title="查看引用报表"
      width="600"
      trigger="hover"
    >
      <div class="filter-container">
        <AdvancedSearch
          class="filter-item mt10"
          ref="advancedSearch"
          @clearQuery="clearQuery"
          :isShowMore="false"
        >
          <div slot="searchHeader">
            <el-input
              v-trim v-model="listQuery.data_name"
              placeholder="数据源名称"
              clearable
              filterable
              style="width: 200px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.api_name"
              placeholder="引用单元格"
              clearable
              filterable
              style="width: 200px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            ></el-button>
          </div>
        </AdvancedSearch>
      </div>
      <CommonTable
        :list="list"
        :listQuery="listQuery"
        :total="total"
        :fieldConf="fieldConf"
        height="50vh"
        :listLoading="listLoading"
        @refresh="getList"
      ></CommonTable>
      <span slot="reference" class="num pointer">
        {{ report_num }}
      </span>
    </el-popover>
  </div>
</template>

<script>
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import waves from "@/directive/waves"; // Waves directive

export default {
  name: "ReferenceReport",
  components: { AdvancedSearch, CommonTable },
  directives: { waves },
  props: {
    report_num: {
      type: String
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {},
    };
  },
  methods: {
    // 清空查询条件
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.listQuery.page_no = 0;
      this.handleFilter();
    },
    // 获取列表
    getList(data = {}) {
      //   let { tableListQuery = {} } = data;
      //   this.listLoading = true;
      //   let listQuery = Object.assign({}, this.listQuery);
      //   GetAsnList({
      //     ...listQuery,
      //     ...tableListQuery
      //   }).then(response => {
      //     this.listLoading = false;
      //     if (response.data.res_status_code == 0) {
      //       this.list = response.data.res_content.data_list;
      //       this.total = response.data.res_content.total_count;
      //       this.fieldConf = response.data.res_content.field_conf;
      //       if (this.$refs.table) {
      //         this.$refs.table.bodyWrapper.scrollTop = 0;
      //       }
      //     } else {
      //       this.$message({
      //         type: "error",
      //         message: response.data.res_message
      //       });
      //     }
      //   });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
  }
};
</script>

<style lang="scss" scoped>
.num {
  color: #70c1a0;
  text-decoration: underline;
  font-weight: 700;
}
.mt10 {
  margin-top: 10px;
}
</style>
