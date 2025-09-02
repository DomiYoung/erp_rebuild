

<template>
  <div>
    <div class="filter-container">
      <el-date-picker type="month" placeholder='选择时间' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='月份' sortable="custom" prop='month' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.month}}</span>
        </template>
      </el-table-column>
      <el-table-column label='新开发产品数' align="center">
        <el-table-column prop="spec_no_count" align="center" label="新品数">
        </el-table-column>
        <el-table-column prop="reward_amount_newproduct" align="center" label="得分">
        </el-table-column>
      </el-table-column>
      <el-table-column label='销售金额' align="center">
        <el-table-column prop="stock_out_amount" align="center" label="发货金额">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.stock_out_amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="return_amount" align="center" label="退货金额">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.return_amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="actual_out_amount" align="center" label="实际销售额">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.actual_out_amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_salesamount" align="center" label="奖励金额">
        </el-table-column>
      </el-table-column>
      <el-table-column label='断货产品占比' align="center">
        <el-table-column prop="stock_out_good_num" align="center" label="总断货次数">
        </el-table-column>
        <el-table-column prop="goods_count" align="center" label="总商品个数">
        </el-table-column>
        <el-table-column prop="stock_out_rate" align="center" label="断货产品占比">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.stock_out_rate)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="reward_amount_stockout" align="center" label="得分">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.reward_amount_stockout)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>

      </el-table-column>
      <el-table-column label='产品滞销' align="center">
        <el-table-column prop="unsalable_actual_out_num" align="center" label="实际销售额">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.unsalable_actual_out_num)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="actual_out_amount" align="center" label="实际销售额">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.actual_out_amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unsalable_avaliable_num" align="center" label="当前库存数">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.unsalable_avaliable_num)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unsalable_stock_amount" align="center" label="库存总成本">
          <template slot-scope="scope">
            <span>{{ amountFormat (scope.row.unsalable_stock_amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="unsaleble_stock_age" align="center" label="滞销时长">
        </el-table-column>
        <el-table-column prop="reward_amount_unsalable" align="center" label="得分">
          <template slot-scope="scope">
            <span>{{ (Number(scope.row.reward_amount_unsalable)*100).toFixed(2)}}%</span>
          </template>
        </el-table-column>
      </el-table-column>

      <el-table-column label='奖金总额' sortable="custom" prop='total_reward_amount' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.total_reward_amount}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetManagerHistoryListByCondition } from "@/api/personnelmanagement";
import { GetBaseDataByCondition } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "Buying",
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
        direction: "",
        assess_user: "purchase_manager_common"
      }, //搜索条件
      list: [],
      teamList: []
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    amountFormat,
    // 获取列表
    getList() {
      this.listLoading = true;
      GetManagerHistoryListByCondition(this.listQuery).then(response => {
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
    }
  }
};
//{"search":[{"type":"datepicker","placeholder":"选择时间","model":"month"},{"placeholder":"选择小组","model":"team","type":"select","data":"teamList","func":"GetBaseDataByCodetype","label":"name","value":"name"}],"add":{"show":false,"link":""},"table":[{"label":"月份","prop":"month","content":"month","type":"text"},{"label":"小组名称","prop":"team","content":"team","type":"text"},{"label":"新开发产品数","type":"text"},{"label":"断货产品占比","type":"text"},{"label":"在库销售比","type":"text"},{"label":"销售金额","type":"text"},{"label":"滞销库存金额","type":"text"},{"label":"货款结算方式","type":"text"},{"label":"毛利率","type":"text"},{"label":"奖金总额","content":"total_reward_amount","prop":"total_reward_amount","type":"text"}],"name":"Buying","file":"performance","pagesize":"50","port":"GetPurchaseHistoryListByCondition"}
</script>

