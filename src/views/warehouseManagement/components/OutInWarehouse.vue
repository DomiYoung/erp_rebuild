<template>
  <div class="app-containers">
    <div class="filter-container">
      <el-form v-if="flag != 3" :inline="true" label-position="left" :model="listQuery" label-width="80px"
        style="display:flex;justify-content: space-between;align-items: center">
        <div>
          <el-input v-if="flag == 4" v-trim v-model='listQuery.oak_spec_no' clearable filterable placeholder='请输入商品编码'
            style="width: 200px;" @keyup.enter.native="handleFilter">
          </el-input>
        </div>
      </el-form>
    </div>
    <div class="tableFlex">
      <div class="bwDetail filter-container">
        <p style="margin-top:0">保宏OMS库存</p>
        <el-form v-if="flag!=3" :inline="true" class="queryForm" label-position="left" :model="bhListQuery">
          <el-tooltip :content="iconLock == true?'两仓建单日期可联动':'切换开锁状态，两仓建单日期可分开选取'" placement="top">
            <i :class="iconLock == true?'el-icon-lock':'el-icon-unlock'" @click="iconLock = !iconLock"></i>
          </el-tooltip>
          <el-date-picker type="date" placeholder="开始日期" @change="bhHandleFilterFrom" :clearable="false" v-trim v-model="bhListQuery.from_date" value-format="yyyy-MM-dd"
            class="filter-item" style="width: 130px;">
          </el-date-picker>
          <span style="line-height: 28px;vertical-align: top;">-</span>
          <el-date-picker type="date" placeholder="结束日期" @change="bhHandleFilterTo" :clearable="false" v-trim v-model="bhListQuery.to_date" value-format="yyyy-MM-dd"
            class="filter-item" style="width: 130px;">
          </el-date-picker>
          <el-select v-trim v-model='bhListQuery.src_order_type' @change="bhHandleFilter" class="filter-item"
            style="width: 120px;" placeholder='请选择类别' clearable filterable>
            <el-option v-for="item in order_typeList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
          <el-input placeholder='请输入单号' v-trim v-model='bhListQuery.src_order_no' clearable filterable class="filter-item"
            style="width: 150px;" @keyup="bhHandleFilter" @change="bhHandleFilter" />
          <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="bhHandleFilter">
          </el-button>
          <el-badge class="filter-item" :value="multipleSelection2.length+'/'+ bhTotal">
            <i class="el-icon-shopping-cart-2"></i>
          </el-badge>
          <span style="margin-left: 20px;">共计{{this.bhNums}}件</span>
        </el-form>
        <el-table v-loading="bhListLoading" ref="table2" :data="bhList" key="2" border fit stripe highlight-current-row
          style="width: 100%;overflow:visible;" :height="500 - summaryHeight" @row-contextmenu="openMenuL"
          @row-click="openMenuL" header-cell-class-name="headerstyle" show-summary :summary-method="getSummaries2"
          :row-key="getRowKeys2" @selection-change="handleSelectionChange2">
          <el-table-column type="selection" v-if="flag != 3" :reserve-selection="true" width="55"></el-table-column>
          <el-table-column label='原单据号' align="left" width="120" prop="stockio_no" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.stockio_no}}</span>
            </template>
          </el-table-column>
          <el-table-column label='交易单号' align="left" width="120" prop="referenceNo" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.referenceNo}}</span>
            </template>
          </el-table-column>
          <el-table-column label='类别' width="100" align="left" prop="src_order_type" sortable>
            <template slot-scope="scope">
              <el-tag v-if="scope.row.src_order_type=='0'">ASN入库</el-tag>
              <el-tag v-if="scope.row.src_order_type=='1'">复出境出库</el-tag>
              <el-tag v-if="scope.row.src_order_type=='2'">销售出库</el-tag>
            </template>
          </el-table-column>
          <el-table-column label='货品数量' width="85" prop='num' align="right" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.num}}</span>
            </template>
          </el-table-column>
          <el-table-column label='备注' prop='remark' align="left" sortable>
            <template slot-scope="scope">
              <el-tooltip popper-class="remarkTool" placement="top">
                <div slot="content">{{ scope.row.remark}}</div>
                <span class="spanClas">{{ scope.row.remark}}</span>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column label='建单日期' width="90" align="left" prop="occurrence_time" sortable>
            <template slot-scope="scope">
              <span>{{parseTime(scope.row.occurrence_time,"{y}-{m}-{d}")}}</span>
            </template>
          </el-table-column>
        </el-table>
        <Contextmenu ref="menuL">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleDetailLog(activeTableRow)">
              <span>操作日志</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <pagination v-if="bhTotal>0 && flag != 3" layout="prev, pager, next, sizes" :pagerCount="5" :total="bhTotal"
          :page.sync="bhListQuery.page_no" :limit.sync="bhListQuery.page_size" @pagination="getbhList(bhListQuery)" />
      </div>
      <div class="bwDetail filter-container" style="margin-left:20px">
        <p style="margin-top:0">旺店通保宏仓库存</p>
        <el-form v-if="flag!=3" :inline="true" label-position="left" :model="wdtListQuery">
          <el-date-picker type="date" placeholder="开始日期" v-trim v-model="wdtListQuery.from_date" value-format="yyyy-MM-dd"
            class="filter-item" style="width: 130px;" @change="wdtHandleFilter" :disabled="iconLock==true">
          </el-date-picker>
          <span style="line-height: 28px;vertical-align: top;">-</span>
          <el-date-picker type="date" placeholder="结束日期" v-trim v-model="wdtListQuery.to_date" value-format="yyyy-MM-dd"
            class="filter-item" style="width: 130px;" @change="wdtHandleFilter" :disabled="iconLock==true">
          </el-date-picker>
          <el-select v-trim v-model='wdtListQuery.type' @change="wdtHandleFilter" class="filter-item"
            style="width: 120px;" placeholder='请选择类别' clearable filterable>
            <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
          <el-input placeholder='请输入单号' v-trim v-model='wdtListQuery.src_order_no' clearable filterable
            style="width: 150px;" class="filter-item" @keyup="wdtHandleFilter" @change="wdtHandleFilter" />
          <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="wdtHandleFilter">
          </el-button>
          <el-badge class="filter-item" :value="multipleSelection1.length+'/'+ wdTotal">
            <i class="el-icon-shopping-cart-2"></i>
          </el-badge>
          <span style="margin-left: 20px;">共计{{this.wdtNums}}件</span>
        </el-form>
        <el-table v-loading="wdtListLoading" :key="tableKey" ref="table1" border fit stripe :data="wdtList"
          highlight-current-row style="width: 100%;overflow:visible;" :height="500 - summaryHeight"
          @row-contextmenu="openMenuR" @row-click="openMenuR" header-cell-class-name="headerstyle" show-summary
          :summary-method="getSummaries1" :row-key="getRowKeys1" @selection-change="handleSelectionChange1">
          <el-table-column v-if="flag != 3" type="selection" :reserve-selection="true" width="55"></el-table-column>
          <el-table-column label='原单据号' width="130" align="left" prop="src_order_no" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.src_order_no}}</span>
            </template>
          </el-table-column>
          <el-table-column label='出入库单号' width="130" align="left" prop="stockio_no" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.stockio_no}}</span>
            </template>
          </el-table-column>
          <el-table-column label='类别' width="100" align="left" prop="src_order_type_name" sortable>
            <template slot-scope="scope">
              <el-tag>{{scope.row.src_order_type_name}}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label='货品数量' prop='num' width="85" align="right" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.num}}</span>
            </template>
          </el-table-column>
          <el-table-column label='仓库' width="150" align="left" prop="warehouse_name" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.warehouse_name}}</span>
            </template>
          </el-table-column>
          <el-table-column label='建单日期' align="left" prop="created" sortable>
            <template slot-scope="scope">
              <span>{{parseTime(scope.row.created,"{y}-{m}-{d}")}}</span>
            </template>
          </el-table-column>
        </el-table>
        <Contextmenu ref="menuR" :offsetX="-700">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleDetailLog(activeTableRow)">
              <span>操作日志</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <pagination v-if="wdTotal>0 && flag != 3" :total="wdTotal" layout="prev, pager, next,sizes" :pagerCount="5"
          :page.sync="wdtListQuery.page_no" :limit.sync="wdtListQuery.page_size"
          @pagination="getWtdList(wdtListQuery)" />
      </div>
    </div>
    <el-dialog width="900px" :visible.sync="dialogTableVisibleLog" :append-to-body="true">
      <InventoryLooklog ref="InventoryLooklog" :logObj="logObj"></InventoryLooklog>
    </el-dialog>
    <div v-if="flag == 3" class="lookMap">
      <div>
        <span>匹配人：{{detailObj.user_name}}</span>
        <span class="mapTime">匹配时间：{{parseTime(detailObj.update_time)}}</span>
      </div>
      <div>
        <el-button icon="el-icon-edit" @click="handleEdit">修改</el-button>
        <el-button type="primary" @click="handleGoUnbund">解绑</el-button>
      </div>
    </div>
    <div v-else slot="footer" class="flex_end_center">
      <el-button v-waves type="primary" icon="el-icon-download" :loading="btnLoading" @click="handleDownload">导出
      </el-button>
      <el-button v-waves type="primary" icon="el-icon-position" @click="handleComplete()">匹配完成</el-button>
    </div>
  </div>
</template>
<script>
import {
  GetUnprocessedBhStockChangeHistory,
  GetUnprocessedWtdStockChangeHistory,
  ManualStockmapping,
  ExportMappingDetail,
} from "@/api/warehouseManagement";
import waves from "@/directive/waves";
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
import { parseTime } from "@/utils/index";
import InventoryLooklog from "./InventoryLooklog";
export default {
  name: "OutInWarehouse",
  components: { Pagination, Contextmenu, InventoryLooklog },
  directives: { waves },
  data() {
    return {
      wdtList: [],
      bhList: [],
      total: 0,
      wdTotal: 0,
      bhTotal: 0,
      tableKey: 1,
      listQuery: {
        page_no: 1,
        page_size: 50,
        oak_spec_no: "",
      },
      wdtListQuery: {
        page_no: 1,
        page_size: 50,
        src_order_no: "",
        from_date:parseTime(new Date(2018, 0, 1), "{y}-{m}-{d}"),
        to_date:parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}"),
      },
      bhListQuery: {
        page_no: 1,
        page_size: 50,
        src_order_no: "",
        from_date:parseTime(new Date(2018, 0, 1), "{y}-{m}-{d}"),
        to_date:parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}"),
      },
      specNo: "",
      wdtListLoading: false,
      bhListLoading: false,
      order_typeList: [
        {
          value: 0,
          name: "ASN入库",
        },
        {
          value: 1,
          name: "复出境出库",
        },
        {
          value: 2,
          name: "销售出库",
        },
      ],
      typeList: [
        {
          value: 1,
          name: "总入库",
        },
        {
          value: 2,
          name: "总出库",
        },
        {
          value: 3,
          name: "出库（非销售）",
        },
      ],
      multipleSelection1: [],
      multipleSelection2: [],
      wdtNums: 0,
      bhNums: 0,
      iconLock: true,
      summaryHeight: 0,
      dialogTableVisibleLog: false, //日志
      logObj: {},
      btnLoading: false,
      isFirstR: false,
      isFirstL: false,
      WtdFromDate:"",
      WtdToDate:"",
      bhFromDate:"",
      bhToDate:"",
    };
  },
  props: {
    detailObj: {
      type: Object,
      default: function () {
        return {};
      },
    },
    id: {
      type: String,
    },
    flag: {
      type: Number,
      default: 1, // 1代表新增，2代表编辑，3代表查看
    },
    detailData: {
      type: Object,
      default: function () {
        return {};
      },
    },
    //记录修改时是否首次加载
    isFirst: {
      typr: Boolean,
    },
  },
  mounted() {
    this.$refs.table1.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menuR.closeMenu();
    });
    this.$refs.table2.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menuL.closeMenu();
    });
  },
  created() {
  },
  methods: {
    parseTime,
    // 格式化时间
    formaTime() {
    },
    // 手动匹配 商品编码查询
    handleFilter() {
      this.getbhList(this.wdtListQuery);
      this.getWtdList(this.bhListQuery);
    },
    // 保宏条件查询
    bhHandleFilter() {
      this.bhListQuery.page_no = 1;
      this.getbhList(this.bhListQuery);
    },
    // 时间联动查询
    bhHandleFilterFrom() {
      if(this.iconLock == true){
        this.$set(this.wdtListQuery, "from_date", this.bhListQuery.from_date);
        this.getWtdList(this.wdtListQuery);
        this.getbhList(this.bhListQuery);
      }else{
        this.getbhList(this.bhListQuery);
      }    
    },
    bhHandleFilterTo(){
      if(this.iconLock == true){
        this.$set(this.wdtListQuery, "to_date", this.bhListQuery.to_date);
        this.getWtdList(this.wdtListQuery);
        this.getbhList(this.bhListQuery);
      }else{
        this.getbhList(this.bhListQuery);
      }  
    },
    // 旺店通条件查询
    wdtHandleFilter() {
      this.wdtListQuery.page_no = 1;
      this.getWtdList(this.wdtListQuery);
    },
    clearSelect() {
      this.$nextTick(() => {
        this.$refs.table1.clearSelection();
        this.$refs.table2.clearSelection();
      });
    },
    tabledoLayout() {
      this.$nextTick(() => {
        this.summary = true;
        this.summaryHeight = 1;
        this.$refs.table1.doLayout();
        this.$refs.table2.doLayout();
      });
    },
    getWtdList(listQuerys) {
      if (this.flag == 4) {
        listQuerys.oak_spec_no = this.listQuery.oak_spec_no;
      }
      if(this.flag == 2){
        this.WtdFromDate = listQuerys.from_date
        this.WtdToDate = listQuerys.to_date
      }
      listQuerys.mapping_id = this.id;
      this.wdtListLoading = true;
      GetUnprocessedWtdStockChangeHistory(listQuerys).then((res) => {
        this.wdtListLoading = false;
        if (res.data.res_status_code == 0) {
          this.wdtList = res.data.res_content.data_list;
          this.wdTotal = res.data.res_content.total_count;
          if (this.isFirstR == true) {
            this.$nextTick(() => {
              this.wdtList.forEach((element) => {
                if (element.bound_status == 1) {
                  this.$refs.table1.toggleRowSelection(element, true);
                }
              });
              this.isFirstR = false;
            });
          }
        } else {
          (this.wdtList = []),
            this.$message({
              type: "error",
              message: res.data.res_message,
            });
        }
      });
    },
    getbhList(listQuerys) {
      if (this.flag == 4) {
        listQuerys.oak_spec_no = this.listQuery.oak_spec_no;
      }
      if(this.flag == 2){
        this.bhFromDate = listQuerys.from_date
        this.bhToDate = listQuerys.to_date
      }
      listQuerys.mapping_id = this.id;
      this.bhListLoading = true;
      GetUnprocessedBhStockChangeHistory(listQuerys).then((res) => {
        this.bhListLoading = false;
        if (res.data.res_status_code == 0) {
          this.bhList = res.data.res_content.data_list;
          this.bhTotal = res.data.res_content.total_count;
          if (this.isFirstL == true) {
            this.$nextTick(() => {
              this.bhList.forEach((element) => {
                if (element.bound_status == 1) {
                  this.$refs.table2.toggleRowSelection(element, true);
                }
              });
            });
            this.isFirstL = false;
          }
        } else {
          (this.bhList = []),
            this.$message({
              type: "error",
              message: res.data.res_message,
            });
        }
      });
    },
    // 旺店通
    handleSelectionChange1(val) {
      this.multipleSelection1 = val;
      let nums = 0;
      this.multipleSelection1.forEach((item, index) => {
        nums += item.num;
      });
      this.wdtNums = nums;
      if (val.length) {
        val.forEach((row) => {
          if (this.$refs.table1)
            this.$refs.table1.toggleRowSelection(row, true);
        });
      } else {
        this.wdtNums = 0;
        if (this.$refs.table1) this.$refs.table1.clearSelection();
      }
    },
    // 保宏
    handleSelectionChange2(val) {
      this.multipleSelection2 = val;
      let nums = 0;
      this.multipleSelection2.forEach((item, index) => {
        nums += item.num;
      });
      this.bhNums = nums;
      if (val.length) {
        val.forEach((row) => {
          if (this.$refs.table2)
            this.$refs.table2.toggleRowSelection(row, true);
        });
      } else {
        this.bhNums = 0;
        if (this.$refs.table2) this.$refs.table2.clearSelection();
      }
    },
    toggleSelection1(val) {
      this.$refs.table1.doLayout();
      this.$nextTick(() => {
        if (val.length) {
          val.forEach((row) => {
            if (this.$refs.table1)
              this.$refs.table1.toggleRowSelection(row, true);
          });
        } else {
          if (this.$refs.table1) this.$refs.table1.clearSelection();
        }
      });
    },
    toggleSelection2(val) {
      this.$refs.table2.doLayout();
      this.$nextTick(() => {
        if (val.length) {
          val.forEach((row) => {
            if (this.$refs.table2)
              this.$refs.table2.toggleRowSelection(row, true);
          });
        } else {
          if (this.$refs.table2) this.$refs.table2.clearSelection();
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
    //合计
    getSummaries1(param) {
      this.$nextTick(() => {
        this.$refs.table1.doLayout();
      });
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["num"] = data.map((item) => Number(item["num"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "总计：";
          return;
        }
        switch (column.property) {
          case "num":
            sums[index] = this.sum(values["num"]);
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    getSummaries2(param) {
      this.$nextTick(() => {
        this.$refs.table2.doLayout();
      });
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["num"] = data.map((item) => Number(item["num"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "总计：";
          return;
        }
        switch (column.property) {
          case "num":
            sums[index] = this.sum(values["num"]);
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    getRowKeys1(row) {
      return row.rec_id;
    },
    getRowKeys2(row) {
      return row.id;
    },
    //匹配数据
    handleComplete() {
      if (this.multipleSelection1.length == 0) {
        this.$message({
          type: "error",
          message: "请选择要匹配的数据",
        });
      } else if (this.multipleSelection2.length == 0 && this.wdtNums != 0) {
        this.$message({
          type: "error",
          message: "若只选旺店通匹配，数量应该为0",
        });
      } else {
        this.manualMap();
      }
    },
    // 匹配
    manualMap() {
      if (this.wdtNums != this.bhNums) {
        var msg = "当前货品数为部分匹配，确定提交吗？";
      } else {
        var msg = "当前货品数已全部匹配，确定提交吗？";
      }
      this.$confirm(
        "<div><h2 style='margin-top:0'>" +
          msg +
          "</h2><p>保宏OMS货品数：" +
          this.wdtNums +
          " </p><p>旺店通保宏仓货品数：" +
          this.bhNums +
          "</p></div>",
        {
          dangerouslyUseHTMLString: true,
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          center: true,
        }
      )
        .then(() => {
          ManualStockmapping({
            bhlist: this.multipleSelection2,
            wdtlist: this.multipleSelection1,
            mapping_id: this.id,
          }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$confirm(res.data.res_message, {
                confirmButtonText: "继续匹配",
                cancelButtonText: "关闭",
                iconClass: "el-icon-success",
                center: true,
                customClass: "msgMapBox",
                dangerouslyUseHTMLString: true,
              })
                .then(() => {
                  this.$message({
                    type: "success",
                    message: "匹配成功!",
                  });
                  this.clearSelect();
                  this.getWtdList(this.wdtListQuery);
                  this.getbhList(this.bhListQuery);
                })
                .catch(() => {
                  this.clearSelect();
                  this.$emit("handleCloseByAefund");
                });
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },
    // 导出
    handleDownload() {
      this.btnLoading = true;
      ExportMappingDetail({
        bh_search_condition: this.bhListQuery,
        wdt_search_condition: this.wdtListQuery,
      }).then((res) => {
        this.btnLoading = false;
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    // 修改
    handleEdit() {
      this.$emit("handleEdit");
    },
    // 解绑
    handleGoUnbund() {
      this.$emit("handleGoUnbund", this.id);
    },
    //查看日志
    handleDetailLog(row) {
      row.oak_spec_no = this.listQuery.oak_spec_no;
      this.logObj = Object.assign({}, row);
      this.dialogTableVisibleLog = true;
    },
    openMenuL(row, column, event) {
      this.$refs.menuL.openMenu(row, column, event);
      this.activeTableRow = row;
      this.$refs.menuR.closeMenu();
    },
    openMenuR(row, column, event) {
      this.$refs.menuR.openMenu(row, column, event);
      this.activeTableRow = row;
      this.$refs.menuL.closeMenu();
    },
  },
  watch: {
    detailObj: {
      handler: function (newValue, oldValue) {
        this.listQuery.oak_spec_no = newValue.oak_spec_no;
        this.wdtListQuery.oak_spec_no = newValue.oak_spec_no;
        this.bhListQuery.oak_spec_no = newValue.oak_spec_no;   
        //明细异常 默认时间
        if (this.flag == 5) {
          this.bhListQuery.from_date = newValue.from_date;
          this.bhListQuery.to_date = newValue.to_date;
          this.wdtListQuery.from_date = newValue.from_date;
          this.wdtListQuery.to_date = newValue.to_date;
        }
        if(this.flag == 1 || this.flag == 5){
          this.getWtdList(this.wdtListQuery);
          this.getbhList(this.bhListQuery); 
        } 
        this.clearSelect();
      },
      immediate: true,
      deep: true,
    },
    flag: {
      handler: function (newValue, oldValue) {
        // 匹配记录 修改
        if (newValue == 2) {
          this.listQuery.mapping_id = this.id;
          this.$set(this, "isFirstL", this.isFirst); //初始加载时默认选中
          this.$set(this, "isFirstR", this.isFirst); //初始加载时默认选中
          // 记录选择日期
          if(this.bhToDate && this.bhFromDate){
            this.bhListQuery.from_date = this.bhFromDate
            this.bhListQuery.to_date = this.bhToDate
          }else{
            this.bhListQuery.from_date = parseTime(new Date(2018, 0, 1), "{y}-{m}-{d}")
            this.bhListQuery.to_date = parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}")
          }
          if(this.WtdToDate && this.WtdFromDate){
            this.wdtListQuery.from_date = this.WtdFromDate
            this.wdtListQuery.to_date = this.WtdToDate
          }else{
            this.wdtListQuery.from_date = parseTime(new Date(2018, 0, 1), "{y}-{m}-{d}")
            this.wdtListQuery.to_date = parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}")
          }
          this.getWtdList(this.wdtListQuery);
          this.getbhList(this.bhListQuery);
        }
        // 手动匹配 首次加载
        if (newValue == 4) {
          this.bhListQuery.from_date = "";
          this.bhListQuery.to_date = "";
          this.wdtListQuery.from_date = "";
          this.wdtListQuery.to_date = "";
        }
        this.clearSelect();
      },
      immediate: true,
      deep: true,
    },
    detailData: {
      handler: function (newValue, oldValue) {
        // 匹配记录 查看详情
        this.$set(this, "bhList", newValue.bhList);
        this.$set(this, "wdtList", newValue.wdtList);
        setTimeout(() => {
          this.tabledoLayout();
        }, 300);
      },
      immediate: true,
      deep: true,
    },
  },
};
</script>
<style lang="scss">
.tableFlex {
  display: flex;
}
.bwDetail {
  flex: 1;
}
.filter-item .el-icon-shopping-cart-2 {
  font-size: 24px;
}
.bwDetail .el-icon-lock,
.bwDetail .el-icon-unlock {
  font-size: 24px;
}
.bwDetail .el-icon-lock {
  color: #1989fa;
}
.bwDetail .spanClas {
  display: inline-block;
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}
.el-table .warning-row td {
  background-color: #f9deda !important;
}
.lookMap {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.lookMap .mapTime {
  display: inline-block;
  margin-left: 20px;
}
.el-tooltip__popper.remarkTool {
  max-width: 280px;
}
.bwDetail .pagination-container {
  padding-bottom: 0 !important;
}
.msgMapBox {
  font-size: 24px;
  .el-icon-success {
    color: #67c23a;
    font-size: 40px !important;
  }
  .el-message-box__message p {
    font-weight: bold;
    font-size: 20px;
  }
  .el-message-box__btns button:nth-child(2) {
    margin-left: 100px;
  }
}
</style>