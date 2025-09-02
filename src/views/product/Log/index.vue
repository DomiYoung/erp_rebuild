<template>
  <div style="position:relative;display:inline">
    <el-button style="margin:0 0 0 10px" size="mini" @click="open()">
      <svg-icon style="margin:0 5px 0 0" icon-class="documentation" />{{defaulttitle}}</el-button>
    <el-dialog :title="defaulttitle" :visible.sync="dialogTableVisible" :append-to-body="true">
      <el-table v-loading="listLoading" stripe :key="tableKey" :data="list" border fit highlight-current-row style="width: 100%;" height="400">
        <el-table-column label="操作员" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log}}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作时间" align="left" prop="operation_date_time" :formatter="parseTime">
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </el-dialog>

  </div>
</template>

<script>
import { GetHistoryByOperation } from "@/api/product";
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "Log",
  components: { Pagination },
  props: {
    title: {
      type: String, //文件列表
      default: "操作记录"
    },
    type: {
      //获取日志参数
      type: String
    },
    id: {
      type: [String, Number]
    }
  },
  data() {
    return {
      dialogTableVisible: false,
      listLoading: true,
      listQuery: {
        page_size: 10,
        page_no: 1
      },
      total:0,
      list: [],
      tableKey: 0,
      defaulttitle: ""
    };
  },
  created() {
    this.defaulttitle = this.title;
  },
  methods: {
    open() {
      this.dialogTableVisible = true;
      this.getList();
    },
    parseTime(row, column) {
      if (column.property == "operation_date_time")
        return parseTime(row.operation_date_time);
    },
    getList() {
      this.listQuery.operation_name = this.type;
      this.listQuery.id = this.id;
      GetHistoryByOperation(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
</script>

<style scoped>
</style>
