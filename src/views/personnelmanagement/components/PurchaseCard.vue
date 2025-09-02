

<template>
    <div>
        <el-card class="box-card">
            <div class="flex_between_center">
                <div class="flex_between_center flex_column" style="flex-grow: .2;">
                    <svg-icon class-name="search-icon" style="font-size:100px" icon-class="purchase_icon" />
                    <p class="bold">采购绩效</p>
                </div>
                <div style="flex-grow:1; margin:0 0 0 20px">
                    <div style="flex-grow:1;">
                        <div class="filter-container">
                            <el-date-picker type="month" placeholder='选择时间' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
                            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
                        </div>
                        <el-table key="1" :data="list" border fit highlight-current-row style="width: 100%;" height="250">
                            <el-table-column label="小组" align="center" prop="team">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.team }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label="月份" align="center" prop="month">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.month }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label="绩效金额" align="center" prop="total_reward_amount">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.total_reward_amount }}</span>
                                </template>
                            </el-table-column>
                        </el-table>

                    </div>

                </div>
            </div>
        </el-card>
    </div>
</template>
<script>
import { GetHistoryData4SalaryAssistant } from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
export default {
  name: "PurchaseCard",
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
        month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        )
      }, //搜索条件
      list: []
    };
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetHistoryData4SalaryAssistant(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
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
    }
  }
};
//{"search":[{"type":"datepicker","placeholder":"选择时间","model":"month"},{"placeholder":"选择小组","model":"team","type":"select","data":"teamList","func":"GetBaseDataByCodetype","label":"name","value":"name"}],"add":{"show":false,"link":""},"table":[{"label":"月份","prop":"month","content":"month","type":"text"},{"label":"小组名称","prop":"team","content":"team","type":"text"},{"label":"新开发产品数","type":"text"},{"label":"断货产品占比","type":"text"},{"label":"在库销售比","type":"text"},{"label":"销售金额","type":"text"},{"label":"滞销库存金额","type":"text"},{"label":"货款结算方式","type":"text"},{"label":"毛利率","type":"text"},{"label":"奖金总额","content":"total_reward_amount","prop":"total_reward_amount","type":"text"}],"name":"Buying","file":"performance","pagesize":"50","port":"GetPurchaseHistoryListByCondition"}
</script>

