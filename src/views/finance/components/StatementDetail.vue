<template>
    <div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :summary-method="getSummaries" :show-summary="summary" :height="500-summaryHeight" header-cell-class-name="headerstyle">
            <el-table-column label='出库仓库' sortable="custom" width="140" prop='out_warehouse_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.out_warehouse_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='关联仓库' sortable="custom" width="140" prop='in_warehouse_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.in_warehouse_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='出库单号' sortable="custom" width="120" prop='stockout_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.stockout_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='关联单号' sortable="custom" width="120" prop='stockin_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.stockin_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='订单总金额' sortable="custom" width="120" prop='order_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.order_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='币种' sortable="custom" width="120" prop='currency_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.currency_code }}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品编码' sortable="custom" width="120" prop='goods_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称' sortable="custom" min-width="300" prop='goods_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='数量' sortable="custom" width="120" prop='goods_count' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_count }}</span>
                </template>
            </el-table-column>
            <el-table-column label='结算价格' sortable="custom" width="120" prop='unit_price' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.unit_price) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='结算金额' sortable="custom" width="120" prop='amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.amount) }}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { SupplierStatementDetail } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "statementDetail",
  components: { Pagination },
  directives: { waves },
  props: {
    month: {
      type: String
    },
    supplier_id: {
      type: String
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      summary: false,
      summaryHeight: 0
    };
  },
  created() {
    this.getList();
  },
  methods: {
    parseTime,
    amountFormat,
    getList() {
      this.listLoading = true;
      SupplierStatementDetail({
        month: this.month,
        supplier_id: this.supplier_id,
        ...this.listQuery
      }).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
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
    // 单页合计金额
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["order_amount"] = data.map(item => Number(item["order_amount"]));
      values["goods_count"] = data.map(item => Number(item["goods_count"]));
      values["unit_price"] = data.map(item => Number(item["unit_price"]));
      values["amount"] = data.map(item => Number(item["amount"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "单页合计：";
          return;
        }
        switch (column.property) {
          case "order_amount":
            sums[index] = this.sum(values["order_amount"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "goods_count":
            sums[index] = this.sum(values["goods_count"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "unit_price":
            sums[index] = this.sum(values["unit_price"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "amount":
            sums[index] = this.sum(values["amount"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    // 排序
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
    }
  }
};
</script>

<style scoped>
</style>