<template>
  <div style="position:relative;display:inline">
    <el-dialog
      title="操作日志"
      :visible.sync="dialogTableVisible"
      width="60%"
      :append-to-body="true">
      <el-table
        :loading="listLoading"
        stripe
        :key="tableKey"
        :data="list"
        border
        fit
        row-key="id"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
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
  </div>
</template>

<script>
import { GetDocumentHistory } from '@/api/intelligentAllocation/transferBillList';
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "Log",
  props: {
    id: {
      type: [String, Number]
    },
  },
  components: { Pagination },
  data() {
    return {
      dialogTableVisible: false,
      listLoading: true,
      listQuery: {
        page_size: 20,
        page_no: 1,
        main_operation_name: 'pretransfer_order_tbl',
        detail_operation_name: 'pretransfer_order_detail_tbl',
      },
      list: [],
      tableKey: 0,
      defaulttitle: "",
      total: 0
    };
  },
  created() {
    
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
      this.listQuery.key = this.id;
      GetDocumentHistory(this.listQuery).then(response => {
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
};
</script>

<style scoped>

</style>
