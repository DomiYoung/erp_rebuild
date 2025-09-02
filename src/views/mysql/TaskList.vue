<template>
  <div class="app-container">
    <div class="filter-container">
      <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button> -->
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='任务ID' sortable="custom" prop='id' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.id}}</span>
        </template>
      </el-table-column>
      <el-table-column label='任务类型' sortable="custom" prop='task_title' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.task_title}}</span>
        </template>
      </el-table-column>
      <el-table-column label='任务执行进度' align="center">
        <template slot-scope="scope">
          <el-progress v-if="scope.row.process_result=='success'" :percentage="100" status="success"></el-progress>
          <el-progress v-if="scope.row.process_result=='fail'" :percentage="0" status="exception"></el-progress>
          <el-progress v-if="scope.row.process_result=='waitting'" :percentage="0"></el-progress>
          <el-progress v-if="scope.row.process_result=='inprogress'" :percentage="50"></el-progress>
        </template>
      </el-table-column>
      <el-table-column label='任务执行状态' sortable="custom" prop='process_result' align="center">
        <template slot-scope="scope">
          <el-tag type='success' v-if="scope.row.process_result=='success'">执行成功</el-tag>
          <el-tag type='danger' v-if="scope.row.process_result=='fail'">执行失败</el-tag>
          <el-tag type='primary' v-if="scope.row.process_result=='waitting'">等待中</el-tag>
          <el-tag type='primary' v-if="scope.row.process_result=='inprogress'">执行中</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='下载链接' sortable="custom" prop='download_url' align="center">
        <template slot-scope="scope">
          <a v-if="scope.row.process_result=='success'&&scope.row.download_url" :href="scope.row.download_url">
            <svg-icon class-name="link" icon-class="link" />点击下载</a>
        </template>
      </el-table-column>
      <el-table-column label='任务开始时间' sortable="custom" prop='process_start_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='任务结束时间' sortable="custom" prop='process_end_time' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetTaskHistoryByUser } from "@/api/mysql";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "taskList",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: []
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetTaskHistoryByUser(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {},
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    parseTime(row, column) {
      if (column.property == "process_start_time")
        return parseTime(row.process_start_time);
      if (column.property == "process_end_time")
        return parseTime(row.process_end_time);
    }
  }
};
//{"search":[],"add":{"show":false,"link":""},"table":[{"label":"任务ID","prop":"id","type":"text","content":"id"},{"label":"任务类型","type":"text","prop":"task_title","content":"task_title"},{"label":"任务执行状态","type":"tag","prop":"process_result","content":"process_result","enum":[{"type":"success ","status_code":"success","status":"成功"},{"status_code":"fail","type":"danger","status":"执行失败"},{"type":"primary","status_code":"waitting","status":"等待中"},{"status":"执行中","type":"primary","status_code":"inprogress"}]},{"label":"任务结束时间","type":"time","prop":"process_start_time","content":"process_start_time"},{"label":"任务结束时间","type":"time","prop":"process_end_time","content":"process_end_time"}],"name":"taskList","file":"mysql","pagesize":"20","port":"GetTaskHistoryByUser"}
</script>

