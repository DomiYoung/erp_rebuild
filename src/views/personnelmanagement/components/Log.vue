<template>
  <div style="position:relative;display:inline">
    <el-button
      v-if="inDialog"
      :class="showType=='button'?'Log_button':'Log_text'"
      size="mini"
      :type="showType"
      @click="open()"
    >
      <svg-icon
        v-if="showType=='button'"
        style="margin:0 5px 0 0"
        icon-class="documentation"
      />{{defaulttitle}}</el-button>
    <el-dialog
      :title="defaulttitle"
      :visible.sync="dialogTableVisible"
      width="60%"
      :append-to-body="true"
    >
      <el-table
        :loading="listLoading"
        stripe
        :key="tableKey"
        :data="list"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        height="400"
      >
        <el-table-column
          label="序号"
          type="index"
          prop="id"
          align="center"
        >
        </el-table-column>
        <el-table-column
          label="操作员"
          width="100"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.user_name}}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          align="left"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log}}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="操作时间"
          width="150"
          align="left"
          prop="operation_date_time"
          :formatter="parseTime"
        >
        </el-table-column>
      </el-table>
      <pagination
        v-show="total>0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />
    </el-dialog>
    <div v-if="!inDialog">
      <el-table
        :loading="listLoading"
        stripe
        :key="tableKey"
        :data="list"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        :height="height"
      >
        <el-table-column
          label="序号"
          type="index"
          prop="id"
          align="center"
        >
        </el-table-column>
        <el-table-column
          label="操作员"
          width="100"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.user_name}}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          align="left"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log}}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="操作时间"
          width="150"
          align="left"
          prop="operation_date_time"
          :formatter="parseTime"
        >
        </el-table-column>
      </el-table>
      <pagination
        v-show="total>0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />
    </div>

  </div>
</template>

<script>
import { GetHistory } from "@/api/personnelmanagement";
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "Log",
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
    },
    showType: {
      //已什么形式展现，button?text
      type: String,
      default: "button"
    },
    inDialog: {
      //是否在模态框中展示
      type: Boolean,
      default: true
    },
    height: {
      type: Number,
      default: 200
    }
  },
  components: { Pagination },
  data() {
    return {
      dialogTableVisible: false,
      listLoading: true,
      listQuery: {
        page_size: 20,
        page_no: 1
      },
      list: [],
      tableKey: 0,
      defaulttitle: "",
      total: 0
    };
  },
  created() {
    this.defaulttitle = this.title;
    if (!this.inDialog && this.id) this.getList();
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
      this.listLoading = true;
      this.listQuery.operation_name = this.type;
      this.listQuery.key = this.id;
      GetHistory(this.listQuery).then(response => {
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
  },
  watch: {
    id(val, oldVal) {
      console.log(val, oldVal);
      //普通的watch监听
      this.$nextTick(() => {
        this.listQuery.key = this.id;
        if (this.id) {
          this.getList();
        }
      });
    }
  }
};
</script>

<style scoped>
.Log_button {
  margin: 0 0 0 10px;
}
.Log_text {
  color: #606266;
  padding: 0;
  margin: 0 0 0 2px;
}
</style>
