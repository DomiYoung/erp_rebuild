<template>
  <div style="position:relative;display:inline">
    <el-button :class="showType=='button'?'Log_button':'Log_text'" size="mini" @click="open()">
      <svg-icon v-if="showType=='button'" style="margin:0 5px 0 0" icon-class="documentation" />{{defaulttitle}}</el-button>
    <el-dialog :title="defaulttitle" :visible.sync="dialogTableVisible" :append-to-body="true">
      <el-table v-loading="listLoading" stripe :key="tableKey" :data="list" border fit highlight-current-row style="width: 100%;" height="400">
        <el-table-column label="序号" type="index" prop="id" align="center">
        </el-table-column>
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
        <el-table-column label="备注" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.remark}}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作时间" align="left" prop="create_time" :formatter="parseTime">
        </el-table-column>
      </el-table>

    </el-dialog>

  </div>
</template>

<script>
import { GetCshopShelvesPlanLogData } from "@/api/cstore";
import { parseTime } from "@/utils/index";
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
    goods: {
      type: [String, Number]
    },
    plan: {
      type: [String, Number]
    },
    showType: {
      //已什么形式展现，button?text
      type: String,
      default: "button"
    }
  },
  data() {
    return {
      dialogTableVisible: false,
      listLoading: true,
      listQuery: {},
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
      if (column.property == "create_time") return parseTime(row.create_time);
    },
    getList() {
      this.listQuery.operation_name = this.type;
      this.listQuery.goods_no = this.goods;
      this.listQuery.plan_no = this.plan;
      GetCshopShelvesPlanLogData(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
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
.Log_button {
  margin: 0 0 0 10px;
}
.Log_text {
  color: #606266;
  padding: 0;
  margin: 0 0 0 2px;
  border:none;
}
</style>
