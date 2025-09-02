<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='导出金额' v-trim v-model='listQuery.input_amount' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">生成宝付购付汇文件</el-button>
      <span class="fz-s bold">可用余额:￥{{amountFormat(goods_amount)}}</span>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='文件名' sortable="custom" prop='file_name' align="center">
        <template slot-scope="scope">
          <span>
            <a :href="scope.row.file_url" target="_blank">
              <svg-icon class-name="link" icon-class="link" />{{ scope.row.file_name}}
            </a>
          </span>
        </template>
      </el-table-column>
      <el-table-column label='导出时间' sortable="custom" prop='created' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='金额' sortable="custom" prop='payment' align="center">
        <template slot-scope="scope">
          <span>{{amountFormat(scope.row.payment)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='导出人' sortable="custom" prop='created_by' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.created_by}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetSftFileList, ExportBaoFuFile } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "purchasePayment",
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
      list: [],
      goods_amount:0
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
      GetSftFileList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.search_list.data_list;
          this.total = response.data.res_content.search_list.total_count;
          this.goods_amount=response.data.res_content.goods_amount;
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
      if (column.property == "created") return parseTime(row.created);
    },
    amountFormat,
    handleDownload() {
      if (this.listQuery.input_amount) {
        this.$message({
          type: "success",
          message:'正在为您生成中，过会儿再来吧~'
        });
        ExportBaoFuFile(this.listQuery).then(response => {
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      } else {
        this.$message({
          type: "message",
          message: "请填写导出金额"
        });
      }
    }
  }
};
//{"search":[{"type":"input","placeholder":"导出金额","model":"input_amount","dataname":"","func":"","label":"","value":"","format":""}],"add":{"show":false,"link":""},"table":[{"label":"文件名","type":"text","prop":"file_name","content":"file_name"},{"label":"导出时间","type":"time","prop":"created","content":"created"},{"label":"金额","type":"text","prop":"payment","content":"payment"},{"label":"导出人","type":"text","prop":"created_by","content":"created_by"}],"name":"purchasePayment","file":"finance","pagesize":"50","port":"GetSftFileList"}
</script>

