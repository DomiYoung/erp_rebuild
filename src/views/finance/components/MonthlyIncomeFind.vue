<template>
  <div class="monthly-incomeFind-wrapper">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shop_no_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-input placeholder='订单编号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouse_no_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-date-picker type="month" placeholder='月份' v-trim v-model='listQuery.year_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleTransit" :disabled="trade_no_str_list.length<=0">转换</el-button>
    </div>
 <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" @selection-change="changeFun" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column
        type="selection"
        width="55">
      </el-table-column>
      <el-table-column label='订单编号' sortable="custom" prop='trade_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺名称' sortable="custom" prop='shop_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库名称' sortable="custom" prop='warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='金额' sortable="custom" prop='receivable' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.receivable}}</span>
        </template>
      </el-table-column>
      <el-table-column label='订单状态' sortable="custom" prop='trade_status' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_status}}</span>
        </template>
      </el-table-column>
      <el-table-column label='下单时间' sortable="custom" prop='trade_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='客户网名' sortable="custom" prop='buyer_nick' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.buyer_nick}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>转换</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetShopByUser, GetWarehouseList } from "@/api/common";
import { GetMissingConfirmIncomeTradeData, ConfirmMissingTradeData } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "MonthlyIncomeFind",
  components: { Pagination,Contextmenu},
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
        year_month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        ),
      }, //搜索条件
      list: [], 
      activeTableRow: {},
      shop_no_list: [],
      warehouse_no_list: [],
      trade_no_str_list: [], // 转换按钮 多选时候订单号list
    };
  },
 mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  async created() {
    // 获取信息
    await this.getInfo();
    await this.getList();
  },
  methods: {
    // 获取列表
    async getList() {
      this.listLoading = true;
      await GetMissingConfirmIncomeTradeData(this.listQuery).then(response => {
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
    async getInfo() {
      await GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_no_list = response.data.res_content;
          // this.$set(
          //   this.listQuery,
          //   "shop_no",
          //   response.data.res_content[0].shop_no
          // );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      await GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse_no_list = response.data.res_content;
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == 'trade_time') return parseTime(row.trade_time);
    },
    handleLink(row) {
      this.$confirm("确认转换?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          let query = {trade_no_str: `${row.trade_no},`}
          ConfirmMissingTradeData(query).then(response => {
            if (response.data.res_status_code == 0) {
              this.getList();
              this.$message({
                type: "success",
                message: "转换成功"
              });
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    changeFun(val) {
      this.trade_no_str_list = val.map(item => item.trade_no);
    },
    handleTransit() {
      this.$confirm("确认转换?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          let query = { trade_no_str: this.trade_no_str_list.join(",") }
          ConfirmMissingTradeData(query).then(response => {
            if (response.data.res_status_code == 0) {
              this.getList();
              this.$message({
                type: "success",
                message: "转换成功"
              });
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    }
  }
};
</script>

