<template>
  <!-- 模板配置列表 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        class="filter-item"
        ref="advancedSearch"
        @clearQuery="clearQuery"
        :isShowMore="false"
      >
        <div slot="searchHeader">
          <el-input
            placeholder="模板名称"
            v-trim v-model="listQuery.template_name"
            clearable
            filterable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-trim v-model="listQuery.time_type"
            class="filter-item"
            clearable
            style="width:150px;"
            placeholder="报表类型"
            @keyup.enter.native="handleFilter"
            filterable
          >
            <el-option
              v-for="item in baseInfo.clearing_rpt_frequency"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            >
            </el-option>
          </el-select>
          <el-select
            v-trim v-model="listQuery.template_status"
            class="filter-item"
            clearable
            style="width: 150px;"
            placeholder="状态"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.template_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          ></el-button>
          <!-- <div style="width:300px">
            <DataSource ref="DataSource" @getDataSource="getDataSource"></DataSource>
          </div> -->
          <el-button v-waves :disabled="multipleSelection.length==0" class="filter-item" type="primary" @click="handleDeleteForMultiple">删除</el-button>

          <el-button v-waves :disabled="multipleSelection.length==0" class="filter-item" type="primary" @click="handleGeneratReportForMultiple">生成报表</el-button>

          <el-button
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            round
            type="primary"
            icon="el-icon-plus"
            @click="handleOpenDetail"
            >新建</el-button
          >
        </div>
        <div slot="searchList" class="searchList">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row> </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :selection="true"
      :list="list"
      :listQuery="listQuery"
      :total="total"
      :fieldConf="fieldConf"
      height="72vh"
      :listLoading="listLoading"
      @getSelectionData="handleSelectionChange"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <!-- <template slot="template_name" slot-scope="slotProps">
        <span
          @click="handleOpenDetail(slotProps.row)"
          class="cp underline name"
          >{{ slotProps.row.template_name }}</span
        >
      </template> -->
      <template slot="template_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{
          changeType(slotProps.row)[0]
        }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleOpenDetail(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>

        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="handleGeneratReport(activeTableRow)"
        >
          <span>生成报表</span>
        </el-dropdown-item>

        <!-- <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="handleEditVersion(activeTableRow)"
        >
          <span>查看编辑版本</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="handleHistoricalVersion(activeTableRow)"
        >
          <span>查看历史版本</span>
        </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <!-- 查看编辑版本 -->
    <EditVersion ref="EditVersion" :id="activeTableRow.id"></EditVersion>
    <!-- 查看历史版本 -->
    <HistoricalVersion
      ref="HistoricalVersion"
      :title="activeTableRow.template_name"
      :id="activeTableRow.id"
    >
    </HistoricalVersion>
  </div>
</template>

<script>
import { GetTemplateExcelList,NcGenerateReportFromTemplate,NcDeleteReportFromTemplate } from "@/api/finance";
import { GetBaseData } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import AdvancedSearch from "@/components/AdvancedSearch";
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import EditVersion from "./components/EditVersion";
import HistoricalVersion from "./components/HistoricalVersion";
import DataSource from "./components/DataSource";
export default {
  name: "TemConfList",
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    EditVersion,
    HistoricalVersion,
    DataSource
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      dialogEditVisible: false, // 编辑版本
      dialogHistoryVisible: false, // 历史版本
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      baseInfo: {},
      multipleSelection: []
    };
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo();
    this.getList();
  },
  mounted() {},
  methods: {
    parseTime,
    // 清空查询条件
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.listQuery.page_no = 0;
      this.handleFilter();
    },
    // 获取列表
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetTemplateExcelList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.fieldConf = response.data.res_content.field_conf;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.$refs.commonTable.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 获取下拉框数据
    async getInfo() {
      await GetBaseData({
        codetypes: "template_status,clearing_rpt_frequency"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 右键操作
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row;
    },
    handleOpenDetail(obj) {
      this.$router.push({
        path: "/finance/financReportFormsTemplateDetail",
        query: {
          template_id: obj.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看
          backUrl: "temConfList"
        }
      });
    },
    // 多选
    handleSelectionChange(val) {
      val && this.callbackData(val);
    },
    // 全选
    handleSelectionChangeAll(data) {
      data && this.callbackData(data)
    },
    // 返回数据处理
    callbackData(data) {
      this.multipleSelection = data;
    },
    // 右键 - 生成报表
    handleGeneratReport(obj) {
      this.loading = true;
      let arr = [];
      arr.push(obj.id);
      this.CommitData(arr);
    },
    // 多选 - 生成报表
    handleGeneratReportForMultiple() {
      this.loading = true;
      var data = []
      this.multipleSelection.forEach((item, index) => {
        data.push(item.id);
      })
      this.CommitData(data);
    },
    // 提交数据
    CommitData(data){
      NcGenerateReportFromTemplate({template_ids:data}).then(res => {
          this.loading = false;
          if (res.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "操作成功，报表生成中"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
    },
    // 多选 - 删除
    handleDeleteForMultiple() {
      this.loading = true;
      var data = []
      this.multipleSelection.forEach((item, index) => {
        data.push(item.id)
      })
      NcDeleteReportFromTemplate({template_ids:data}).then(res => {
          this.loading = false;
          if (res.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "删除成功"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
    },
    // 查看编辑版本
    handleEditVersion() {
      this.$nextTick(() => {
        this.$refs.EditVersion.handleOpen();
      });
    },
    // 查看历史版本
    handleHistoricalVersion(obj) {
      this.$nextTick(() => {
        this.$refs.HistoricalVersion.handleOpen();
      });
    },
    changeType(row) {
      let returnVal = [];
      this.baseInfo.template_status &&
        this.baseInfo.template_status.forEach(element => {
          if (element.value == row.template_status) {
            returnVal.push(element.name);
            returnVal.push(element.style_label);
          }
        });
      return returnVal;
    },
    getDataSource(val) {
      this.$nextTick(() => {
        if(this.$refs.DataSource){
          console.log(val);
        }
      });
    }
  }
};
</script>
<style lang="scss" scoped>
.name {
  color: #70c1a0;
  text-decoration: underline;
  font-weight: 700;
}
.searchButton{
  display:inline;
}

.searchButton .el-button+.el-button {
    margin-left: 22px;
}
</style>
