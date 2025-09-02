<template>
  <div>
    <div class="filter-container">
      <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="listQuery.time"
        style="width: 300px;vertical-align: middle;margin-bottom:10px " type="daterange" @keyup="handleFilter"
        @change="handleFilter" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期">
      </el-date-picker>
      <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;"
        class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.warehouse_no' style="width:200px;" class="filter-item" @change="handleFilter"
        clearable filterable placeholder='选择仓库'>
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name"
          :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu"
      @row-click="openMenu" style="width: 100%;" :height="height-100" header-cell-class-name="headerstyle" >
      <el-table-column label="商品编码" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' width="500" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库' prop='warehouse_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='期初数量' prop='old_num' align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.old_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='期末数量' prop='new_num' align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.new_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出库数' prop='stockout_num' align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.stockout_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='入库数' prop='stockin_num' align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.stockin_num}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>期间明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog width="1300px" :visible.sync="dialogTableVisibleDetail" :append-to-body="true" :close-on-click-modal="false" :title="titleName">
      <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="全部" name="first">
          <MiddleDetailTable :detailData="detailData" @handlerCloseDialogDetail="handlerCloseDialogDetail" :wareType="3" :height="height-70" />
        </el-tab-pane>
        <el-tab-pane label="入库" name="second">
          <MiddleDetailTable :detailData="detailData" @handlerCloseDialogDetail="handlerCloseDialogDetail" :wareType="1" :height="height-50" />
        </el-tab-pane>
        <el-tab-pane label="出库" name="third">
          <MiddleDetailTable :detailData="detailData" @handlerCloseDialogDetail="handlerCloseDialogDetail" :wareType="2" :height="height-50" />
        </el-tab-pane>
      </el-tabs>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size"
      @pagination="getList" />
  </div>
</template>
<script>
import { Getoakstockinfo, Getwdtstockinfodetail } from "@/api/systemOperation";
import { GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import MiddleDetailTable from "./MiddleDetailTable"
export default {
  name: "inventoryLedgerList",
  components: { Pagination, Contextmenu, MiddleDetailTable},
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
        time: [
          parseTime(
            new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
            "{y}-{m}-{d}"
          ),
          parseTime(
            new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
            "{y}-{m}-{d}"
          ),
        ],
        goods_no: "",
        warehouse_no: '',
      }, //搜索条件
      list: [],
      activeTableRow: {},
      warehouseList: [],
      dialogTableVisibleDetail: false,
      detailAll:[],
      detailIn:[],
      detailOut:[],
      detailData:{},
      titleName: null,
      activeName:'first',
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
    getInfo() {
      GetWarehouseList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 获取列表
    getList() {
      let listQuery = Object.assign({}, this.listQuery);
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.statistic_startdate = listQuery.time[0];
        listQuery.statistic_enddate = listQuery.time[1];
      } else {
        listQuery.statistic_startdate = "";
        listQuery.statistic_enddate = "";
      }
      this.listLoading = true;
      Getoakstockinfo(listQuery).then((response) => {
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
            message: response.data.res_message,
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 查看明细
    handleDetail(row) {
      this.titleName = `查看明细：${
        "【" + row.goods_no + "】" + row.goods_name
      }`;
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        row.statistic_startdate = this.listQuery.time[0];
        row.statistic_enddate = this.listQuery.time[1];
      } else {
        row.statistic_startdate = "";
        row.statistic_enddate = "";
      }
      this.detailData = row;
      this.$nextTick(()=>{
        this.dialogTableVisibleDetail = true;
      })
    },
    handlerCloseDialogDetail(){
      this.dialogTableVisibleDetail = false;
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    handleClick(tab, event) {},
    parseTime,
    amountFormat,
  },
};
</script>

