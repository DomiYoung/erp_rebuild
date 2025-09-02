<template>
    <div>
        <div class="filter-container">
            <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-date-picker type="date" placeholder='日期' clearable v-trim v-model='listQuery.statistic_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">上传</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='商品编码' sortable="custom" prop='goods_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no}}</span>
                </template>
            </el-table-column>
            <!-- <el-table-column label='日期' sortable="custom" prop='statistic_date' align="center" :formatter="parseTime">
            </el-table-column> -->
            <!-- <el-table-column label='仓库代码' sortable="custom" prop='store_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.store_code}}</span>
                </template>
            </el-table-column> -->
            <el-table-column label='期初良品' sortable="custom" prop='beginGoodQuantity' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.beginGoodQuantity}}</span>
                </template>
            </el-table-column>
            <el-table-column label='期初总量' sortable="custom" prop='beginQuantity' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.beginQuantity}}</span>
                </template>
            </el-table-column>
            <el-table-column label='期初不良品' sortable="custom" prop='beginBrokenQuantity' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.beginBrokenQuantity}}</span>
                </template>
            </el-table-column>
            <el-table-column label='期末良品' sortable="custom" prop='endGoodQuantity' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.endGoodQuantity}}</span>
                </template>
            </el-table-column>
            <el-table-column label='期末总量' sortable="custom" prop='endQuantity' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.endQuantity}}</span>
                </template>
            </el-table-column>
            <el-table-column label='期末不良品' sortable="custom" prop='endBrokenQuantity' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.endBrokenQuantity}}</span>
                </template>
            </el-table-column>
            <el-table-column label='良品销售发货' sortable="custom" prop='sellQuantity' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.sellQuantity}}</span>
                </template>
            </el-table-column>
            <el-table-column label='出库总量' sortable="custom" prop='stockOutGood' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.stockOutGood}}</span>
                </template>
            </el-table-column>
            <el-table-column label='旺店通历史库存量' sortable="custom" prop='erpa_stock' width="150" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.erpa_stock}}</span>
                </template>
            </el-table-column>
            <el-table-column label='旺店通当前库存量' sortable="custom" prop='erpa_current_stock' width="150" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.erpa_current_stock}}</span>
                </template>
            </el-table-column>
            <el-table-column label='库存差异' sortable="custom" prop='stock_gap_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.stock_gap_num}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <el-dialog title="上传" :visible.sync="dialogFormVisible" :append-to-body="true" width="55%">
            <div style="min-height:300px">
                <UploadFile :files="file_path" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.xlsx'" :maxFiles="99999" :disabled='true' @changeFile="changeFile"></UploadFile>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">关闭</el-button>
                <el-button type="primary" @click="submitSave()">保存</el-button>
            </div>
        </el-dialog>

    </div>
</template>
<script>
import {
  GetCainiaoStockSummaryList,
  ProcessUploadSummaryData
} from "@/api/inventory";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
export default {
  name: "standingList",
  components: { Pagination, UploadFile },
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
        direction: "",
        statistic_date: parseTime(
          new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        )
      }, //搜索条件
      list: [],
      dialogFormVisible: false,
      file_path: ""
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
      GetCainiaoStockSummaryList(this.listQuery).then(response => {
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
      if (column.property == "statistic_date")
        return parseTime(row.statistic_date);
    },
    handleUpload() {
      this.dialogFormVisible = true;
    },
    changeFile(i) {
      this.file_path = i;
    },
    submitSave() {
      ProcessUploadSummaryData({ file_path: this.file_path }).then(response => {
        this.dialogFormVisible = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            dangerouslyUseHTMLString: true,
            message:
              '<a href="#/mysql/taskList?t=123">上传成功，查看进度请点击此处前往任务列表</a>',
            showClose: true
          });
          this.file_path='';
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
//{"search":[{"type":"input","placeholder":"商品编码","model":"goods_no"},{"type":"datepicker","placeholder":"日期","model":"statistic_date"}],"add":{"show":false,"link":""},"table":[{"prop":"goods_no","type":"text","content":"goods_no","label":"商品编码"},{"prop":"statistic_date","content":"statistic_date","type":"time","label":"日期"},{"label":"仓库代码","prop":"store_code","content":"store_code","type":"text"},{"label":"期初良品","prop":"beginGoodQuantity","content":"beginGoodQuantity","type":"text"},{"prop":"beginQuantity","label":"期初总量","type":"text","content":"beginQuantity"},{"label":"期初不良品","prop":"beginBrokenQuantity","content":"beginBrokenQuantity","type":"text"},{"prop":"endGoodQuantity","content":"endGoodQuantity","type":"text","label":"期末良品"},{"prop":"endQuantity","content":"endQuantity","type":"text","label":"期末总量"},{"prop":"endBrokenQuantity","content":"endBrokenQuantity","type":"text","label":"期末不良品"},{"prop":"sellQuantity","label":"良品销售发货","content":"sellQuantity","type":"text"},{"prop":"stockOutGood","content":"stockOutGood","type":"text","label":"出库总量"},{"label":"旺店通历史库存量","prop":"erpa_stock","content":"erpa_stock","type":"text"},{"label":"旺店通当前库存量","prop":"erpa_current_stock","content":"erpa_current_stock","type":"text"},{"label":"库存差异","prop":"stock_gap_num","type":"text","content":"stock_gap_num"}],"name":"standingList","file":"inventory","pagesize":"20","port":"GetCainiaoStockSummaryList"}
</script>

