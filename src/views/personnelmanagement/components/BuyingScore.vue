

<template>
  <div>
    <div class="filter-container">
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-check" @click="handleCheck">审核</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='月份' sortable="custom" prop='month' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.month}}</span>
        </template>
      </el-table-column>
      <el-table-column label='小组名称' width="90" sortable="custom" prop='team' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.team}}</span>
        </template>
      </el-table-column>
      <el-table-column label='新开发产品数' align="center">
        <el-table-column prop="spec_no_count" width="60" align="center" label="新品数">
        </el-table-column>
        <el-table-column prop="reward_amount_newproduct" width="50" align="center" label="奖金">
        </el-table-column>
      </el-table-column>
      <el-table-column label='断货产品占比' align="center">
        <el-table-column prop="goods_count" width="60" align="center" label="商品个数">
        </el-table-column>
        <el-table-column prop="stock_out_good_num" width="60" align="center" label="断货次数">
          <template slot-scope="scope">
            <span class="cp" style="text-decoration: underline;" @click="getDetail(scope.row)">{{scope.row.stock_out_good_num}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="stock_out_rate" align="center" width="60" label="断货率">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.stock_out_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_stockout" width="50" align="center" label="奖金">
        </el-table-column>
      </el-table-column>
      <el-table-column label='在库销售比' align="center">
        <el-table-column prop="avaliable_num" align="center" width="80" label="库存总量">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.avaliable_num)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="actual_out_num" align="center" width="70" label="实际出库">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.actual_out_num)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="purching_sales_rate" align="center" label="在库销售">
        </el-table-column>
        <el-table-column prop="reward_amount_purchingsale" width="50" align="center" label="奖金">
        </el-table-column>
      </el-table-column>
      <el-table-column label='销售金额' align="center">
        <el-table-column prop="actual_out_amount_tax" align="center" width="90" label="实际销售额">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.actual_out_amount_tax)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_salesamount" width="50" align="center" label="奖金">
        </el-table-column>
      </el-table-column>
      <el-table-column label='滞销库存金额' align="center">
        <el-table-column prop="unsalable_stock_amount" align="center" width="100" label="滞销库存金额">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.unsalable_stock_amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_salesamount" align="center" label="占比">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.unsaleble_stock_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_unsalable" width="50" align="center" label="奖金">
        </el-table-column>
      </el-table-column>
      <el-table-column label='货款结算方式' align="center">
        <el-table-column prop="thirtydays_rate" align="center" width="70" label="30天账期">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.thirtydays_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="goods_first_rate" align="center" width="60" label="先货后款">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.goods_first_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="pay_first_rate" align="center" width="60" label="先款后货">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.pay_first_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="pay_advance_rate" align="center" width="80" label="预付款占比">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.pay_advance_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_paymenttype" width="50" align="center" label="奖金">
        </el-table-column>
      </el-table-column>
      <el-table-column label='毛利率' align="center">
        <el-table-column prop="gross_profit_rate" align="center" label="毛利率">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.gross_profit_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_grossprofit" width="50" align="center" label="奖金">
        </el-table-column>
      </el-table-column>
      <el-table-column label='奖金总额' width="90" sortable="custom" prop='total_reward_amount' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.total_reward_amount}}</span>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog title="断货明细" :visible.sync="dialogTableVisible" :append-to-body="true" width="50%">
      <el-table v-loading="listLoading1" :key="0" ref="table" :data="detailList" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
        <el-table-column label='商品编码' sortable="custom" width="150" prop='spec_no' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.spec_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品名称' sortable="custom" prop='goods_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='断货日期' sortable="custom" width="150" prop='flag_date' align="center">
        </el-table-column>
      </el-table>
      <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getStockDetail" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetKpiAssessListByCondition,
  ConfirmData,
  GetStockOutDetailList
} from "@/api/personnelmanagement";
import { GetBaseDataByCondition } from "@/api/common";
import checkPermission from "@/utils/permission"; // 权限判断函数
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "BuyingScore",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    listQuery: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      list: [],
      teamList: [],
      userinfo: {},
      dialogTableVisible: false,
      listLoading1: true,
      detailList: [],
      total1:0,
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }
    };
  },
  created() {
    // 获取信息
    if (checkPermission(["purchase"]) && this.$store.getters.userinfo.team) {
      this.userinfo = this.$store.getters.userinfo;
      this.listQuery.team = this.$store.getters.userinfo.team;
    }
    this.getInfo();
    this.getList();
  },
  methods: {
    amountFormat,
    checkPermission,
    // 获取列表
    getList() {
      this.listLoading = true;
      GetKpiAssessListByCondition(this.listQuery).then(response => {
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
    getInfo() {
      GetBaseDataByCondition({
        code_type: "purchase_team_group",
        memo: "purchase"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.teamList = response.data.res_content;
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
    handleCheck() {
      var formdata = {};
      formdata.month = this.listQuery.month;
      formdata.assess_list = this.list;
      ConfirmData(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "审核成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getDetail(item) {
      this.dialogTableVisible = true;
      this.listLoading1 = false;
      this.getStockDetail(item);
    },
    getStockDetail(item) {
      this.listQuery1.month = this.listQuery.month;
      this.listQuery1.team = item.team;
      GetStockOutDetailList(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content.data_list;
          this.total1=response.data.res_content.total_count;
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
    listQuery: {
      handler(newValue, oldValue) {
        console.log(newValue,oldValue)
        this.getList();
      },
      deep: true
    }
  }
};
//{"search":[{"type":"datepicker","placeholder":"选择时间","model":"month"},{"placeholder":"选择小组","model":"team","type":"select","data":"teamList","func":"GetBaseDataByCodetype","label":"name","value":"name"}],"add":{"show":false,"link":""},"table":[{"label":"月份","prop":"month","content":"month","type":"text"},{"label":"小组名称","prop":"team","content":"team","type":"text"},{"label":"新开发产品数","type":"text"},{"label":"断货产品占比","type":"text"},{"label":"在库销售比","type":"text"},{"label":"销售金额","type":"text"},{"label":"滞销库存金额","type":"text"},{"label":"货款结算方式","type":"text"},{"label":"毛利率","type":"text"},{"label":"奖金总额","content":"total_reward_amount","prop":"total_reward_amount","type":"text"}],"name":"Buying","file":"performance","pagesize":"50","port":"GetPurchaseHistoryListByCondition"}
</script>

