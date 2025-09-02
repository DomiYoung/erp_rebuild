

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
                <el-table-column prop="spec_no_count" width="60" align="center" label="新品数">
                </el-table-column>
                <el-table-column prop="newproduct_score" width="50" align="center" label="得分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.newproduct_score)*100)}}%</span>
                    </template>
                </el-table-column>
            </el-table-column>
            <el-table-column label='断货产品占比' align="center">
                <el-table-column prop="goods_count" width="60" align="center" label="商品个数">
                </el-table-column>
                <el-table-column prop="stock_out_good_num" width="60" align="center" label="断货次数">
                </el-table-column>
                <el-table-column prop="stock_out_rate" align="center" width="60" label="断货率">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.stock_out_rate)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
                <el-table-column prop="stockout_score" width="50" align="center" label="得分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.stockout_score)*100)}}%</span>
                    </template>
                </el-table-column>
            </el-table-column>
            <el-table-column label='在库销售比' align="center">
                <el-table-column prop="purchasesale_cross_avaliable_num" align="center" width="90" label="跨境在库数">
                    <template slot-scope="scope">
                        <span>{{ amountFormat (scope.row.purchasesale_cross_avaliable_num)}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="purchasesale_cross_actual_out_num" align="center" width="80" label="跨境销售数">
                    <template slot-scope="scope">
                        <span>{{ amountFormat (scope.row.purchasesale_cross_actual_out_num)}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="purchasesale_cross_rate" align="center" width="95" label="跨境在库销售比">
                </el-table-column>
                <el-table-column prop="purchasesale_common_score" width="50" align="center" label="得分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.purchasesale_common_score)*100)}}%</span>
                    </template>
                </el-table-column>
                <el-table-column prop="purchasesale_common_avaliable_num" align="center" width="95" label="一般贸易在库数">
                    <template slot-scope="scope">
                        <span>{{ amountFormat (scope.row.purchasesale_common_avaliable_num)}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="purchasesale_common_actual_out_num" align="center" width="95" label="一般贸易销售数">
                    <template slot-scope="scope">
                        <span>{{ amountFormat (scope.row.purchasesale_common_actual_out_num)}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="purchasesale_common_rate" align="center" width="125" label="一般贸易在库销售比">
                </el-table-column>
                <el-table-column prop="purchasesale_cross_score" width="50" align="center" label="得分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.purchasesale_cross_score)*100)}}%</span>
                    </template>
                </el-table-column>
            </el-table-column>
            <el-table-column label='货款结算方式' align="center">
                <el-table-column prop="advantage_amount" align="center" width="100" label="优势订单金额">
                    <template slot-scope="scope">
                        <span>{{ amountFormat ((Number(scope.row.advantage_amount)).toFixed(2))}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="team_goods_amount" width="90" align="center" label="实际采购额">
                    <template slot-scope="scope">
                        <span>{{ amountFormat((Number(scope.row.team_goods_amount)).toFixed(2))}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="advantage_rate" align="center" width="100" label="优势订单占比">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.advantage_rate)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
                <el-table-column prop="advantage_score" width="60" align="center" label="得分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.advantage_score)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
            </el-table-column>
            <el-table-column label='毛利率' align="center">
                <el-table-column prop="gross_profit" width="100" align="center" label="总利润">
                    <template slot-scope="scope">
                        <span>{{ amountFormat( (Number(scope.row.gross_profit)).toFixed(2))}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="actual_out_amount" width="100" align="center" label="总销售额">
                    <template slot-scope="scope">
                        <span>{{ amountFormat((Number(scope.row.actual_out_amount)).toFixed(2))}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="gross_profit_rate" align="center" label="毛利率">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.gross_profit_rate)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
                <el-table-column prop="reward_amount_grossprofit" width="50" align="center" label="得分">
                    <template slot-scope="scope">
                        <span>{{  (Number(scope.row.reward_amount_grossprofit)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
            </el-table-column>
            <el-table-column label='团队打分' align="center">
                <el-table-column prop="superior_score" align="center" label="上级打分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.superior_score)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
                <el-table-column prop="cshop_score" align="center" label="C店打分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.cshop_score)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
                <el-table-column prop="service_score" align="center" label="客服打分">
                    <template slot-scope="scope">
                        <span>{{ (Number(scope.row.service_score)*100).toFixed(2)}}%</span>
                    </template>
                </el-table-column>
            </el-table-column>
            <el-table-column label='奖金总额' width="90" sortable="custom" prop='total_reward_amount' align="center">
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
        assess_user: "purchase_manager_cross"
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

