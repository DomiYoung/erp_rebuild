<template>
  <div>
    <div class="filter-container">
      <el-date-picker
        type="date"
        placeholder="日期"
        v-trim v-model="listQuery.statistic_date"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"
      ></el-date-picker>
      <el-select
        v-trim v-model="listQuery.warehouse_no"
        clearable
        filterable
        placeholder="仓库"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in warehouseList"
          :key="item.warehouse_no"
          :label="item.warehouse_name"
          :value="item.warehouse_no"
        ></el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.shop_no"
        clearable
        filterable
        multiple
        placeholder="店铺"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in shopList"
          :key="item.shop_no"
          :label="item.shop_name"
          :value="item.shop_no"
        ></el-option>
      </el-select>
      <el-input
        placeholder="商品编码"
        v-trim v-model="listQuery.goods_no"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleDownload"
      >导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      border
      fit
      stripe
      highlight-current-row
      @sort-change="sortChange"
      style="width: 100%;"
      :height="height"
      header-cell-class-name="headerstyle"
    >
      <el-table-column label="店铺号" width="100" sortable="custom" prop="shop_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名" width="140" sortable="custom" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库号" width="100" sortable="custom" prop="warehouse_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="仓库名"
        width="140"
        sortable="custom"
        prop="warehouse_name"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" width="160" sortable="custom" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="出库单号" width="140" sortable="custom" prop="order_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.order_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" width="200" sortable="custom" prop="brand_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" width="140" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="200" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="数量" width="100" sortable="custom" prop="goods_count" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_count }}</span>
        </template>
      </el-table-column>
      <el-table-column label="金额" width="100" sortable="custom" prop="goods_count" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.goods_count) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="成本" width="100" sortable="custom" prop="cost_price" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.cost_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="分摊运费" width="100" sortable="custom" prop="share_post" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.share_post) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="代发金额" width="100" sortable="custom" prop="goods_cost" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.goods_cost) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发货时间"
        width="160"
        sortable="custom"
        prop="consign_time"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.consign_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
  </div>
</template>
<script>
import {
  GetDailyStockOutReportList,
  ExportDailyStockOutReport
} from "@/api/finance";
import { GetShopList, GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "OutstoreDaily",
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
        statistic_date: ""
      }, //搜索条件
      list: [],
      warehouseList: [],
      shopList: []
    };
  },
  created() {
    let lastDate = this.handleDayLastDay(
      new Date(new Date() - 1 * 24 * 60 * 60 * 1000)
    ); // 默认去昨天日期
    this.$set(this.listQuery, "statistic_date", lastDate);
    this.getInfo();
    this.getList();
  },
  methods: {
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    handleDayLastDay(date) {
      let year = date.getFullYear();
      let month = date.getMonth() + 1;
      month = month < 10 ? "0" + month : month;
      let day = date.getDate();
      day = day < 10 ? "0" + day : day;
      return year + "-" + month + "-" + day;
    },
    getInfo() {
      GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getList() {
      this.listLoading = true;
      GetDailyStockOutReportList(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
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
    handleDownload() {
      ExportDailyStockOutReport({
        ...this.listQuery
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    }
  }
};
</script>
<style scoped>
</style>