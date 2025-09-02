<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='货品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='单号' v-trim v-model='listQuery.order_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='订单编号' v-trim v-model='listQuery.erp_order_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker type="date" placeholder='出入库时间' v-trim v-model='listQuery.from_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='出入库时间' v-trim v-model='listQuery.to_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.is_write_account' filterable placeholder='是否匹配' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_write_account" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleStockOut">匹配</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='单号' width="150" sortable="custom" prop='order_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='货品编码' width="100" sortable="custom" prop='goods_no' align="center">
        <template slot-scope="scope">
          <span class="cp underline" @click="handleEdit(scope.row)">{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='货品名称' :show-overflow-tooltip="true" width="350" sortable="custom" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库名称' width="120" sortable="custom" prop='warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出库时间' width="125" sortable="custom" prop='stockout_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='出库类型' width="90" sortable="custom" prop='order_type' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.order_type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='数量' width="90" sortable="custom" prop='goods_num' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='原始单号' width="150" sortable="custom" prop='erp_order_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.erp_order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='是否匹配' width="140" sortable="custom" prop='is_write_account' align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_write_account==1" type="primary" size="mini">已匹配</el-tag>
          <el-tag v-if="scope.row.is_write_account==0" type="warning" size="mini">不匹配</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='订单号' width="100" sortable="custom" prop='trade_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出库单号' width="100" sortable="custom" prop='stockout_order_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.stockout_order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='金额' width="100" sortable="custom" prop='amount' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.amount}}</span>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog title="编辑" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
      <el-form ref="send" :model="formdata" label-position="right" label-width="180px">
        <el-form-item label="开始日期" prop="from_date">
          <el-date-picker type="date" placeholder='开始日期' v-trim v-model='formdata.from_date' value-format="yyyy-MM-dd"></el-date-picker>
        </el-form-item>
        <el-form-item label="结束日期" prop="to_date">
          <el-date-picker type="date" placeholder='结束日期' v-trim v-model='formdata.to_date' value-format="yyyy-MM-dd"></el-date-picker>
        </el-form-item>
        <el-form-item label="老商品编号" prop="old_goods_no">
          <el-input placeholder="老商品编号" disabled v-trim v-model="formdata.old_goods_no">
          </el-input>
        </el-form-item>
        <el-form-item label="改至商品编号" prop="new_goods_no">
          <el-input placeholder="改至商品编号" v-trim v-model="formdata.new_goods_no">
          </el-input>
        </el-form-item>
        <el-form-item label="修改时间段内所有" prop="change_all">
          <el-checkbox label='修改时间段内所有' v-trim v-model='formdata.change_all' :true-label='1' :false-label='0'></el-checkbox>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>

    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  QueryCainiaoSalesStockOUtmatchList,
  MatchCainiaoSalesStockOut,
  ExportCainiaoSalesStockOut,
  EditCainiaoGoodsNo
} from "@/api/inventory";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
export default {
  name: "cainiaoRepertory",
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
        is_write_account: 0
      }, //搜索条件
      list: [],
      order_type: [],
      dialogFormVisible: false,
      formdata: {},
      is_write_account: [
        { label: "所有", value: -1 },
        { label: "不匹配", value: 0 },
        { label: "匹配", value: 1 }
      ]
    };
  },
  created() {
    // 获取信息
    var year = new Date().getFullYear();
    var month = new Date().getMonth();
    if (month == 0) {
      month = 12;
      year = year - 1;
    }
    if (month < 10) {
      month = "0" + month;
    }
    var firstDay = year + "-" + month + "-" + "01"; //上个月的第一天
    var myDate = new Date(year, month, 0); //上个月最后一天
    var lastDay = year + "-" + month + "-" + myDate.getDate(); //上个月的最后一天
    this.$set(this.listQuery, "from_date", firstDay);
    this.$set(this.listQuery, "to_date", lastDay);
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryCainiaoSalesStockOUtmatchList(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: "cainiao_order_type" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.order_type = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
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
    parseTime(row, column) {
      if (column.property == "stockout_time")
        return parseTime(row.stockout_time);
      if (column.property == "import_time") return parseTime(row.import_time);
    },
    handleStockOut() {
      MatchCainiaoSalesStockOut(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "操作成功"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleExport() {
      ExportCainiaoSalesStockOut(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleEdit(item) {
      this.$set(this.formdata, "from_date", this.listQuery.from_date);
      this.$set(this.formdata, "to_date", this.listQuery.to_date);
      this.$set(this.formdata, "id", item.id);
      this.$set(this.formdata, "old_goods_no", item.goods_no);
      this.$set(this.formdata, "change_all", 0);
      this.dialogFormVisible = true;
    },
    submitApply() {
      EditCainiaoGoodsNo(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "修改成功"
          });
          this.dialogFormVisible = false;
          this.getList();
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
//{"search":[{"type":"input","placeholder":"货品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"单号","model":"order_no"},{"model":"erp_order_no","placeholder":"ERP订单号","type":"input"},{"placeholder":"出入库时间","type":"datepicker","model":"from_date"},{"type":"datepicker","model":"to_date","placeholder":"出入库时间"}],"add":{"show":false,"link":""},"table":[{"prop":"order_no","content":"order_no","type":"text","label":"单号"},{"prop":"lp_order_no","content":"lp_order_no","type":"text","label":"LP单号"},{"prop":"goods_no","content":"goods_no","type":"text","label":"货品编码"},{"prop":"goods_name","content":"goods_name","type":"text","label":"货品名称"},{"prop":"warehouse_name","type":"text","content":"warehouse_name","label":"仓库名称\t"},{"prop":"stockout_time","content":"stockout_time","type":"time","label":"出入库时间"},{"prop":"order_type","content":"order_type","type":"text","label":"单据类型"},{"prop":"stock_type","content":"stock_type","type":"text","label":"库存类型"},{"prop":"goods_num","content":"goods_num","type":"text","label":"出入数量"},{"prop":"existence_num","content":"existence_num","type":"text","label":"结存数量\t"},{"prop":"erp_order_no","content":"erp_order_no","label":"ERP订单号","type":"text"},{"label":"外部流水号","prop":"outer_no","content":"outer_no","type":"text"},{"prop":"import_time","content":"import_time","type":"time","label":"导入时间"}],"name":"cainiaoRepertory","file":"inventory","pagesize":"50","port":"QueryCainiaoStockChangeList"}
</script>

