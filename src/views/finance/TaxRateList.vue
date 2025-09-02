<template>
    <div class="app-container">
        <div class="filter-container">
            <el-date-picker type="month" placeholder='选择时间' v-trim v-model='listQuery.exchange_date' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='币种' sortable="custom" prop='currency_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.currency_code}}</span>
                </template>
            </el-table-column>
            <el-table-column label='兑换日期' sortable="custom" prop='exchange_date' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='汇率' sortable="custom" prop='rate' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.rate}}</span>
                </template>
            </el-table-column>
            <el-table-column label='财务汇率' sortable="custom" prop='financial_ex_rate' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.financial_ex_rate}}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='创建人' sortable="custom" prop='create_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='更新人' sortable="custom" prop='update_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label="操作" fixed="left" align="center" width="200" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" @click="handleEdit(scope.row)" icon="el-icon-edit">编辑</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-dialog title="编辑" :visible.sync="dialogFormVisible" :append-to-body="true">
            <el-form ref="send" :model="formdata" label-position="left" label-width="180px">
                <el-form-item label="财务汇率" prop="financial_ex_rate">
                    <el-input type="number" placeholder="请输入财务汇率" v-trim v-model="formdata.financial_ex_rate">
                    </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply()">确认</el-button>
            </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetFinancialExRateList, SaveFinancialExRate } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "taxRateList",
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
      dialogFormVisible: false,
      formdata: {}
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
      GetFinancialExRateList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
          this.total = response.data.res_content.length;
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
      if (column.property == "exchange_date")
        return parseTime(row.exchange_date);
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.formdata = Object.assign({}, item); // copy obj
    },
    submitApply() {
      SaveFinancialExRate(this.formdata).then(response => {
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
//{"search":[{"type":"datepicker","placeholder":"选择时间","model":"exchange_date"}],"add":{"show":false,"link":""},"table":[{"prop":"currency_code","content":"currency_code","type":"text","label":"币种"},{"prop":"exchange_date","label":"兑换日期","content":"exchange_date","type":"time"},{"prop":"rate","content":"rate","type":"text","label":"汇率"},{"prop":"financial_ex_rate","content":"financial_ex_rate","type":"text","label":"财务汇率"},{"prop":"create_time","content":"create_time","type":"time","label":"创建时间"},{"prop":"create_user_name","content":"create_user_name","type":"text","label":"创建人"},{"label":"更新时间","prop":"update_time","content":"update_time","type":"time"},{"prop":"update_user_name","content":"update_user_name","type":"text","label":"更新人"}],"name":"taxRateList","file":"finance","pagesize":"50","port":"GetFinancialExRateList"}
</script>

