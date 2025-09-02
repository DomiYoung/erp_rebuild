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
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      style="width: 100%;"
      :height="height"
      header-cell-class-name="headerstyle"
    >
      <el-table-column label="店铺号" sortable="custom" width="100" prop="string shop_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名" sortable="custom" width="100" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库号" sortable="custom" width="100" prop="warehouse_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库名" sortable="custom" width="140" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" sortable="custom" width="160" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label="出库单号" sortable="custom" width="140" prop="order_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" sortable="custom" width="160" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" sortable="custom" width="200" prop="goods_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="数量" sortable="custom" width="100" prop="goods_count" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_count}}</span>
        </template>
      </el-table-column>
      <el-table-column label="金额" sortable="custom" width="100" prop="total_amount" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.total_amount}}</span>
        </template>
      </el-table-column>
      <el-table-column label="成本" sortable="custom" width="100" prop="cost_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.cost_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label="分摊运费" sortable="custom" width="100" prop="share_post" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.share_post}}</span>
        </template>
      </el-table-column>
      <el-table-column label="代发金额" sortable="custom" width="100" prop="goods_cost" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_cost}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发货时间"
        sortable="custom"
        prop="consign_time"
        align="center"
        :formatter="parseTime"
         width="160"
      ></el-table-column>
      <el-table-column label="出库单号" sortable="custom"  width="200" prop="stockout_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stockout_no}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="收入时间"
        sortable="custom"
        prop="income_time"
        align="center"
        :formatter="parseTime"
         width="160"
      ></el-table-column>
      <el-table-column label="收入方式" sortable="custom"  width="160" prop="srfs" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.srfs}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList"></div>
    </Contextmenu>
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
import { GetDailyFinancialReportList, ExportDailyFinancialReport } from "@/api/finance";
import {GetShopList,GetWarehouseList} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "IncomeDaily",
  components: { Pagination, Contextmenu },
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
        statistic_date: parseTime(
          new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      warehouseList:[],
      shopList:[],
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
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
      GetDailyFinancialReportList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo(){
      GetShopList().then(res =>{
        if(res.data.res_status_code == 0){
          this.shopList = res.data.res_content;
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
      GetWarehouseList().then(res =>{
        if(res.data.res_status_code == 0){
          this.warehouseList = res.data.res_content;
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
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
    handleDownload() {
      ExportDailyFinancialReport({
        ...this.listQuery
      }).then(res => {
        if(res.data.res_status_code == 0){
          window.open(res.data.res_content);
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == "consign_time") return parseTime(row.consign_time);
      if (column.property == "income_time") return parseTime(row.income_time);
    }
  }
};
</script>

