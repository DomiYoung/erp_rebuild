<template>
    <div class="app-container">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.fx_id' clearable filterable remote placeholder='客户名称' :remote-method="remoteMethod" :loading="loading" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in customerNameList" :key="item.id" :label="item.seller_nickname" :value="item.id">
                </el-option>
            </el-select>
            <el-date-picker type="month" placeholder='月份' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.currency' clearable filterable placeholder='币种' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.type' clearable filterable placeholder='业务类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in businessTypeList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-input placeholder='订单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleLookAging">查看账龄</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle" :summary-method="getAmountSummaries" show-summary>
            <el-table-column label='客户网名' sortable="custom" prop='seller_nickname' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.seller_nickname}}</span>
                </template>
            </el-table-column>
            <el-table-column label='日期' sortable="custom" prop='month' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.month}}</span>
                </template>
            </el-table-column>
            <el-table-column label='业务类型' sortable="custom" prop='bussiness_type' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.bussiness_type}}</span>
                </template>
            </el-table-column>
            <el-table-column label='币种' sortable="custom" prop='currency' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.currency}}</span>
                </template>
            </el-table-column>
            <!-- <el-table-column label='分类' sortable="custom"  prop='type' align="center">
            <template slot-scope="scope">
                <span>{{ scope.row.type}}</span>
            </template>
        </el-table-column> -->
            <el-table-column label='期初余额' sortable="custom" prop='Initial_balance' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.Initial_balance}}</span>
                </template>
            </el-table-column>
            <el-table-column label='订单号' sortable="custom" align="center">
                <template slot-scope="scope">
                    <span style="text-decoration: underline; color: blue;cursor:pointer;" @click="handleLookOrder(scope.row)">查看订单</span>
                </template>
            </el-table-column>
            <el-table-column label='应收金额' sortable="custom" prop='amount_receivable' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.amount_receivable)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='实收金额' sortable="custom" prop='received' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.received)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='应收款余额' sortable="custom" prop='balance' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.balance)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='应收款余额（人民币）' sortable="custom" prop='cny_balance' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.cny_balance)}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <!-- 查看详情订单表 -->
        <el-dialog title="查看订单" :visible.sync="dialogFormVisibleOrder" :append-to-body="true" width="70%">
            <el-table v-loading="listLoadingOrder" :key="tableKey" ref="tableOrder" :data="listOrder" border fit stripe highlight-current-row :row-class-name="tableRowClassName" style="width: 100%;" :height="450" header-cell-class-name="headerstyle">
                <el-table-column label='支付单号' width="160" prop='pay_no' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.pay_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='订单号' prop='trade_no' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.trade_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='出库单号' prop='stockout_order_no' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.stockout_order_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='仓库' prop='warehouse_name' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='出库时间' prop='stockout_time' align="center">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.stockout_time)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='账龄' prop='account_age' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.account_age}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='应收金额' prop='amount_receivable' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.amount_receivable)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='实收金额' prop='received' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.received)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='应收款余额' prop='balance' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.balance)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='币种' prop='currency' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.currency}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </el-dialog>
        <!-- 查看账龄 -->
        <el-dialog title="查看账龄" :visible.sync="dialogFormVisibleAging" :append-to-body="true" width="1200px">
            <div class="filter-container">
                
                <el-select v-trim v-model='listQueryAging.customerId' clearable filterable remote placeholder='客户名称' :remote-method="remoteMethod" :loading="loading" style="width: 200px;" class="filter-item" @change="getListAging">
                    <el-option v-for="item in customerNameList" :key="item.id" :label="item.seller_nickname" :value="item.id">
                    </el-option>
                </el-select>
                <el-checkbox label="人民币金额" v-trim v-model="listQueryAging.currency" style="width: 200px;" true-label="1" false-label="0" @change="getListAging"></el-checkbox>
            </div>
            <el-table v-loading="listLoadingAging" :key="tableKey" ref="tableAging" :data="listAging" border fit stripe highlight-current-row :summary-method="getSummaries" :show-summary="summary" style="width: 100%;" :height="450-summaryHeight" header-cell-class-name="headerstyle">
                <el-table-column label='客户名称' prop='seller_nickname' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.seller_nickname}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='欠款3个月以内' prop='A1' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.A1) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='欠款3~6个月' prop='A2' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.A2) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='欠款6~12个月' prop='A3' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.A3) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='欠款1~2年' prop='A4' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.A4) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='欠款2~3年' prop='A5' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.A5) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='欠款3年以上' prop='A6' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.A6) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='合计' prop='Sum_A7' align="center">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.Sum_A7) }}</span>
                    </template>
                </el-table-column>
            </el-table>
            <pagination style="margin-top:30px;" v-show="totalAging>0" :total="totalAging" :page.sync="listQueryAging.page_no" :limit.sync="listQueryAging.page_size" @pagination="getListAging" />
        </el-dialog>
    </div>
</template>
<script>
import {
  GetAccountAge,
  GetOrdersByCondition,
  GetAllSeller, // 客户名称option
  GetAgingByCondition
} from "@/api/finance";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "distributionAging",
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
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listLoadingAging: false,
      listLoadingOrder: false,
      loading: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      listOrder: [],
      listAging: [],
      customerNameList: [], // 客户名称
      currencyList: [], // 币种
      businessTypeList: [
        {
          label: "一般",
          value: "一般"
        },
        {
          label: "跨境",
          value: "跨境"
        }
      ], // 业务类型
      dialogFormVisibleOrder: false, // 查看订单
      dialogFormVisibleAging: false, // 查看账龄
      totalAging: 0,
      listQueryAging: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        customerId: "",
        currency: "0"
      },
      summary: false,
      summaryHeight: 0
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    amountFormat,
    parseTime,
    getInfo() {
      GetBaseDataByCodetype({ codetype: "currency" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.currencyList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    remoteMethod(query) {
      if (query !== "") {
        this.loading = true;
        GetAllSeller({fx_name:query}).then(res => {
          this.loading = false;
          if (res.data.res_status_code == 0) {
            this.customerNameList = res.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      } else {
        this.customerNameList = [];
      }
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
    getList() {
      this.listLoading = true;
      GetAccountAge(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.sum_data = response.data.res_content.sum_data;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
           this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight=1;
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 导出
    handleDownload() {
      let listQuery = Object.assign({}, this.listQuery);
      listQuery.export_excel = 1;
      GetAccountAge(listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 查看账龄
    handleLookAging() {
      this.dialogFormVisibleAging = true;
      this.listQueryAging.customerId = "";
      this.listQueryAging.currency = "0";
      this.$nextTick(() => {
        this.getListAging();
      });
    },
    // 账龄查询
    getListAging() {
      this.listLoadingAging = true;
      GetAgingByCondition(this.listQueryAging).then(res => {
        this.listLoadingAging = false;
        if (res.data.res_status_code == 0) {
          this.listAging = res.data.res_content.data_list;
          this.totalAging = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 查看订单
    handleLookOrder(row) {
      this.dialogFormVisibleOrder = true;
      this.listLoadingOrder = true;
      GetOrdersByCondition({
        fx_id: row.custormer_id,
        month: row.month
      }).then(res => {
        this.listLoadingOrder = false;
        if (res.data.res_status_code == 0) {
          this.listOrder = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 高亮展示
    tableRowClassName({ row, rowIndex }) {
      if (row.is_high_light == 1) {
        return "warning-row";
      }
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    // 账龄统计
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["A1"] = data.map(item => Number(item["A1"]));
      values["A2"] = data.map(item => Number(item["A2"]));
      values["A3"] = data.map(item => Number(item["A3"]));
      values["A4"] = data.map(item => Number(item["A4"]));
      values["A5"] = data.map(item => Number(item["A5"]));
      values["A6"] = data.map(item => Number(item["A6"]));
      values["Sum_A7"] = data.map(item => Number(item["Sum_A7"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计：";
          return;
        }
        switch (column.property) {
          case "A1":
            sums[index] = this.sum(values["A1"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "A2":
            sums[index] = this.sum(values["A2"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "A3":
            sums[index] = this.sum(values["A3"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "A4":
            sums[index] = this.sum(values["A4"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "A5":
            sums[index] = this.sum(values["A5"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "A6":
            sums[index] = this.sum(values["A6"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "Sum_A7":
            sums[index] = this.sum(values["Sum_A7"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    // list合计
    getAmountSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      // 如果是指定的客户
      if(this.listQuery.fx_id && this.sum_data !== null) {
        columns.forEach((column, index) => {
          if (index === 0) {
            sums[index] = "合计：";
            return;
          }
          if (column.property == "amount_receivable") { // 应收金额
            sums[index] = this.amountFormat(this.sum_data.amount_receivable);
          } else if (column.property == "received") { // 实收金额
            sums[index] = this.amountFormat(this.sum_data.received);
          } else if (column.property == "balance") { // 应收款余额
            sums[index] = this.amountFormat(this.sum_data.balance);
          } else if (column.property == "cny_balance") { // 应收款余额（人民币）
            sums[index] = this.amountFormat(this.sum_data.cny_balance);
          }
        });
      }else {
        values["cny_balance"] = data.map(item => Number(item["cny_balance"])); // 应收款余额（人民币）
        columns.forEach((column, index) => {
          if (index === 0) {
            sums[index] = "单页合计：";
            return;
          }
          switch (column.property) {
            case "cny_balance":
              sums[index] = this.sum(values["cny_balance"]);
              sums[index] = this.amountFormat(sums[index]);
              break;
          }
        });
      }
      return sums;
    }
  }
};
</script>
<style scoped>
.el-table >>> .warning-row {
  background: #f7debb;
}
.el-table {
  overflow: visible !important;
}
</style>