<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="date" placeholder='分析日期' v-trim v-model='listQuery.statistic_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox label='只看有差异商品' v-trim v-model='listQuery.diff_flag' :true-label='1' :false-label='0'></el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='仓库号' prop='warehouse_no' align="left" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库名称' prop='warehouse_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品编号' prop='goods_no' align="left" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' prop='goods_name' align="left" width="400">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='期初数量' prop='stock_num' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.stock_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='期末数量' prop='end_num' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.end_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='入库数量' prop='stockin_num' align="left">
        <template slot-scope="scope">
          <span :class="{'underline cp primarycolor':scope.row.stockin_num}" @click="handleOpenDialog(scope.row,1)">{{ scope.row.stockin_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出库数量' prop='stockout_num' align="left">
        <template slot-scope="scope">
          <span :class="{'underline cp primarycolor':scope.row.stockout_num}" @click="handleOpenDialog(scope.row,0)">{{ scope.row.stockout_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='隔天撤销当日出库数量' prop='cancel_num' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.cancel_num}}</span>
        </template>
      </el-table-column>

      <el-table-column label='差异数量' prop='diff_num' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.diff_num}}</span>
          <el-popover placement="bottom" width="200" trigger="click">
            <div class="fz-s" v-loading="contentLoading" style="min-height:80px">{{content}}</div>
            <i class="el-icon-question cp" v-if="scope.row.diff_num" slot="reference" @click="handleGetContent(scope.row)"></i>
          </el-popover>

        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="订单" :visible.sync="dialogVisibleTable" width="700px" :append-to-body="true">
      <el-table v-loading="loading" :key="3" :data="detailList" border fit stripe highlight-current-row height="500" style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column label='单号' width="150" prop='order_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.order_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品数量' prop='goods_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='订单类型' prop='order_type_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.order_type_name}}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="handleGetDetailList" />
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleTable = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { GetWarehouseList } from "@/api/common";
import {
  GetWareHouseGoodsStockList,
  GetStockDetailList,
  QueryDiffCause
} from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "outInWarehouse",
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
      loading: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        statistic_date: parseTime(
          new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
        diff_flag: 1
      }, //搜索条件
      list: [],
      warehouseList: [],
      dialogVisibleTable: false,
      total1: 0,
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      detailList: [],
      content: "",
      contentLoading: false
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
      GetWareHouseGoodsStockList(this.listQuery).then(response => {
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
    getInfo() {
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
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
    handleOpenDialog(item, i) {
      this.dialogVisibleTable = true;
      this.listQuery1.statistic_date = this.listQuery.statistic_date;
      this.listQuery1.warehouse_no = item.warehouse_no;
      this.listQuery1.goods_no = item.goods_no;
      this.listQuery1.page_no = 1;
      this.listQuery1.stock_type = i;
      this.loading = true;
      this.handleGetDetailList();
    },
    handleGetDetailList() {
      GetStockDetailList(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
          this.loading = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleGetContent(row) {
      this.contentLoading = true;
      QueryDiffCause(row).then(response => {
        this.contentLoading = false;
        if (response.data.res_status_code == 0) {
          this.content = response.data.res_content;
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
//{"search":[{"type":"datepicker","placeholder":"分析日期","model":"statistic_date","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"仓库","model":"warehouse_no","data":"warehouseList","func":"GetWarehouseList","value":"warehouse_no","label":"warehouse_name"},{"type":"input","placeholder":"商品编码","model":"goods_no"},{"type":"checkbox","placeholder":"只看有差异商品","model":"diff_flag","true_label":"1","false_label":"0"}],"add":{"show":false,"link":""},"table":[{"label":"仓库号","prop":"warehouse_no","content":"warehouse_no","type":"text"},{"label":"仓库名称","prop":"warehouse_name","content":"warehouse_name","type":"text"},{"label":"商品编号","prop":"goods_no","content":"goods_no","type":"text"},{"label":"商品名称","prop":"goods_name","type":"text","content":"goods_name"},{"label":"期初数量","type":"text","prop":"stock_num","content":"stock_num"},{"label":"期末数量","type":"text","prop":"end_num","content":"end_num"},{"label":"入库数量","type":"text","prop":"stockin_num","content":"stockin_num"},{"label":"出库数量","type":"text","prop":"stockout_num","content":"stockout_num"},{"label":"差异数量","type":"text","prop":"diff_num","content":"diff_num"}],"name":"outInWarehouse","file":"systemOperation","pagesize":"50","port":"GetWareHouseGoodsStockList","iscontextmenu":false,"isCustomize":false}
</script>

