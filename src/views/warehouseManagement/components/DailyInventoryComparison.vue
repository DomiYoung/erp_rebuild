<template>
  <div class="app-tab-container">
    <div>
      <el-form :inline="true" label-position="left" :model="listQuery" label-width="80px">
        <el-date-picker type="date" placeholder='选择对比日期' v-trim v-model='listQuery.statistic_date'
          value-format="yyyy-MM-dd" style="width: 200px;"  @change="handleFilter"></el-date-picker>
        <el-input v-trim v-model='listQuery.oak_spec_no' clearable filterable placeholder='请输入商品编码' style="width: 200px;"
          @change="handleFilter">
        </el-input>
        <el-checkbox label='异常数据' v-trim v-model='listQuery.compare_status' :true-label='0' :false-label='1' @keyup.enter.native="handleFilter">
        </el-checkbox>
        <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter">查询</el-button>
        <div class="warning">
          <p class="warnTxt">
            注：销售订单每小时匹配一次，其他出入库单，每日凌晨匹配一次（数据统计时间为：2018年1月1日-至今）
          </p>
        </div>
      </el-form>
    </div>
    <el-table v-loading="listLoading" element-loading-text="数据加载中，大概需要4-6S，请耐心等待" :key="1" ref="table" :data="list" border fit stripe highlight-current-row
      @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height-50"
      header-cell-class-name="headerstyle">
      <el-table-column label='商品编码' width="100" align="left" prop="oak_spec_no" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.oak_spec_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' prop="goods_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='保宏OMS出入库' width="130" prop="bh_stock_out_num" align="left" sortable>
        <template slot-scope="scope">
          <span>总出库：{{scope.row.bh_stock_out_num}}</span>
          <span style="display:block">总入库：{{scope.row.bh_stock_in_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='保宏OMS库存' width="130" align="right" prop="bh_stock_num" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.bh_stock_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='旺店通出入库' width="130" align="left" prop="wdt_stock_out_num" sortable>
        <template slot-scope="scope">
          <span>总出库：{{scope.row.wdt_stock_out_num}}</span>
          <span style="display:block">总入库：{{scope.row.wdt_stock_in_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='旺店通库存' width="130" align="right" prop="wdt_stock_num" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_stock_num}}</span>
        </template>
      </el-table-column>
      
      <el-table-column label='虚出库数量' width="100" align="right" prop="virtual_out_num" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.virtual_out_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='对比状态' width="130" prop="compare_status" align="center" sortable>
        <template slot-scope="scope">
          <el-tag type="danger" v-if="scope.row.compare_status=='0'">异常</el-tag>
          <el-tag type="success" v-if="scope.row.compare_status=='1'">正常</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='比对日期' width="100" align="left" prop="statistic_date" sortable >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.statistic_date,"{y}-{m}-{d}")}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog width="1600px" top="10vh" :before-close="handleBeforeClose" :close-on-click-modal="false" custom-class="inventory"
      :visible.sync="dialogTableVisibleN" :title="titleName" :append-to-body="true">
      <OutInWarehouse ref="OutInWarehouse" :detailObj="detailObj" :flag="titleId"
        @handleCloseByAefund="handleCloseByAefund"></OutInWarehouse>
    </el-dialog>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size"
      @pagination="getList" />
  </div>
</template>

<script>
import { GetBhWtdStockAccount } from "@/api/warehouseManagement";
import waves from "@/directive/waves"; 
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; 
import Contextmenu from "@/components/Contextmenu";
import OutInWarehouse from "./OutInWarehouse";
export default {
  name: "DailyInventoryComparison",
  components: { Pagination, Contextmenu, OutInWarehouse },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      dialogTableVisibleN: false,
      total: 0,
      tableKey: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        oak_spec_no: "",
        compare_status: 0,
        statistic_date: parseTime(
          new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
      },
      list: [],
      listLoading: false,
      detailObj: {},
      titleName: "",
      btnPrev: false, // 上一页是否可以点击
      btnNext: false, // 下一页是否可以点击
      detailLoading: false,
      titleId: null, // 区分新增，修改，查看
    };
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    parseTime,
    getList() {
      this.listLoading = true;
      GetBhWtdStockAccount(this.listQuery).then((res) => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },

    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    handleDetail(row) {
      this.detailObj = Object.assign({}, row);
      this.titleId = 1;
      this.titleName = `出入库单详情:${
        "【" + this.detailObj.oak_spec_no + "】" + this.detailObj.goods_name
      }`;
      this.dialogTableVisibleN = true;
    },
    clearData() {
      this.$refs.OutInWarehouse.bhListQuery.src_order_type = "";
      this.$refs.OutInWarehouse.bhListQuery.src_order_no = "";
      this.$refs.OutInWarehouse.wdtListQuery.src_order_no = "";
      this.$refs.OutInWarehouse.wdtListQuery.type = "";
      this.$refs.OutInWarehouse.bhTotal = 0;
      this.$refs.OutInWarehouse.wdTotal = 0;
      this.$refs.OutInWarehouse.bhList = [];
      this.$refs.OutInWarehouse.wdtList = [];
      this.$refs.OutInWarehouse.multipleSelection1 = [];
      this.$refs.OutInWarehouse.multipleSelection2 = [];
      this.$refs.OutInWarehouse.wdtNums = 0;
      this.$refs.OutInWarehouse.bhNums = 0;
    },
    //弹框关闭前
    handleBeforeClose() {
      this.dialogTableVisibleN = false;
      this.clearData();
    },
    //关闭弹框
    handleCloseByAefund() {
      this.dialogTableVisibleN = false;
      this.clearData();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  },
};
</script>
<style lang="scss">
.inventory .el-dialog__header{
  padding-bottom: 0 !important;
}
.warning {
  color: #f56c6c;
  font-size: 12px;
}
.warning .warnTxt {
  margin: 10px 0 0 0;
  line-height: 20px;
}
.app-tab-container >>> .el-table th{
  display: table-cell!important;
}
</style>