<template>
    <div class="">
        <div class="filter-container">
            <el-date-picker type="month" placeholder='月份' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.map_order_type' clearable filterable placeholder='类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in map_order_type" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.warehouse_name' clearable filterable placeholder='选择仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in warehouse_name" :key="item.name" :label="item.name" :value="item.name">
                </el-option>
            </el-select>
            <el-input placeholder='商品编号' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='商品名' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-checkbox label='只看不相等' v-trim v-model='listQuery.is_unequal' :true-label='1' :false-label='0' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleAuto">自动匹配</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleTransferStockIn">调拨入库导出</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleTransferStockOut">调拨出库导出</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handlePurchaseStockIn">采购入库单导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu"  @row-click="openMenu" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='月份' sortable="custom" prop='month' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.month}}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库名' sortable="custom" prop='warehouse_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='类型' sortable="custom" prop='map_order_type' align="center">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.map_order_type=='0'">菜鸟采购入库单</el-tag>
                    <el-tag type='primary' v-if="scope.row.map_order_type=='1'">菜鸟仓调拨出库单</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='货品编码' sortable="custom" prop='goods_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='货品名称' :show-overflow-tooltip="true" width="450" sortable="custom" prop='goods_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='菜鸟数量' sortable="custom" prop='cainiao_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.cainiao_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='旺店通数量' sortable="custom" prop='wdt_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.wdt_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='异常数量' sortable="custom" prop='special_num' align="center">
                <template slot-scope="scope">
                    <span :style="{color:(scope.row.special_num>0?'red':'#606266')}">{{ scope.row.special_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='数量比对' sortable="custom" prop='is_unequal' align="center">
                <template slot-scope="scope">
                    <el-tag type="warning" v-if="scope.row.is_unequal">不相等</el-tag>
                    <el-tag type="primary" v-if="!scope.row.is_unequal">相等</el-tag>
                </template>
            </el-table-column>
            <!-- <el-table-column label="操作" fixed="left" align="center" width="180" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" @click="handleOpen(scope.row)">对比</el-button>
                </template>
            </el-table-column> -->
        </el-table>
        <Contextmenu ref="menu" :offsetY="80">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleOpen(activeTableRow)">
                    <span>对比</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog title="对比" :visible.sync="dialogFormVisible" :append-to-body="true" width="95%">
            <el-input placeholder='旺店通单号' v-trim v-model='listQuery1.order_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleDetail" />

            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleDetail">查询</el-button>

            <el-row :gutter="5">
                <el-col :span="7">
                    <div class="title">菜鸟仓</div>
                    <el-table :key="tableKey" ref="table1" :data="cainiao_list" border fit stripe highlight-current-row style="width: 100%;" :height="height/2" header-cell-class-name="headerstyle">
                        <el-table-column label='订单号' prop='order_no' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.order_no}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='订单类型' width="90" prop='order_type' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.order_type}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='商品数量' width="90" prop='goods_num' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.goods_num}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='时间' prop='stockout_time' align="left">
                            <template slot-scope="scope">
                                <span>{{ parseTime(scope.row.stockout_time)}}</span>
                            </template>
                        </el-table-column>

                    </el-table>
                </el-col>
                <el-col :span="10">
                    <div class="title">匹配旺店通数量</div>
                    <el-table :key="tableKey" ref="table2" :data="wdt_match_list" border fit stripe highlight-current-row style="width: 100%;" :height="height/2" header-cell-class-name="headerstyle">
                        <el-table-column label='订单号' prop='order_no' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.order_no}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='商品数量' width="90" prop='goods_num' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.goods_num}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='原单数量' width="90" prop='src_goods_num ' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.src_goods_num }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='时间' prop='stock_time' align="left">
                            <template slot-scope="scope">
                                <span>{{ parseTime(scope.row.stock_time)}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='备注' prop='remark' align="left">
                            <template slot-scope="scope">
                                <span>{{scope.row.remark}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label="操作" width="140" align="center" class-name="small-padding ">
                            <template slot-scope="scope">
                                <el-button type="primary" size="mini" @click="handleEdit(scope.row)">编辑</el-button>
                                <el-button type="primary" size="mini" @click="handleDelete(scope.row)">移除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
                <el-col :span="7">
                    <div class="title">旺店通数量</div>
                    <el-table :key="tableKey" ref="table3" :data="wdt_all_list" border fit stripe highlight-current-row style="width: 100%;" :height="height/2" header-cell-class-name="headerstyle">
                        <el-table-column label='订单号' prop='order_no' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.order_no}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='商品数量' width="70" prop='goods_num' align="left">
                            <template slot-scope="scope">
                                <span>{{ scope.row.goods_num}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='时间' prop='stock_time' align="left">
                            <template slot-scope="scope">
                                <span>{{ parseTime(scope.row.stock_time)}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label='匹配状态' width="70" prop='is_not_match' align="left">
                            <template slot-scope="scope">
                                <el-tag type="warning" v-if="scope.row.is_not_match">不匹配</el-tag>
                                <el-tag type="primary" v-if="!scope.row.is_not_match">匹配</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column label="操作" align="center" class-name="small-padding ">
                            <template slot-scope="scope">
                                <el-button type="primary" size="mini" @click="handleAdd(scope.row)">加入</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
            </el-row>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">关闭</el-button>
            </div>
        </el-dialog>
        <el-dialog title="查询旺店通信息" :visible.sync="dialogFormVisible1" :append-to-body="true" width="40%">
            <el-table :key="tableKey" ref="table4" :data="wdt_all_list1" border fit stripe highlight-current-row style="width: 100%;" :height="height/2" header-cell-class-name="headerstyle">
                <el-table-column label='订单号' prop='order_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.order_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='商品数量' prop='goods_num' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.goods_num}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='时间' prop='stock_time' align="left">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.stock_time)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='匹配状态' prop='is_not_match' align="left">
                    <template slot-scope="scope">
                        <el-tag type="warning" v-if="scope.row.is_not_match">不匹配</el-tag>
                        <el-tag type="primary" v-if="!scope.row.is_not_match">匹配</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="center" class-name="small-padding ">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" @click="handleAdd(scope.row)">加入</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible1 = false">关闭</el-button>
            </div>
        </el-dialog>
        <el-dialog title="编辑" :visible.sync="dialogFormVisible2" :append-to-body="true" width="500px">
            <el-form ref="send" :model="formdata" label-position="right" label-width="180px">
                <el-form-item label="数量" prop="goods_num">
                    <el-input placeholder='数量' type="number" v-trim v-model='formdata.goods_num' clearable />
                </el-form-item>
                <el-form-item label="备注" prop="remark">
                    <el-input placeholder='备注' type="textarea" v-trim v-model='formdata.remark' clearable />
                </el-form-item>

            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible2 = false">取消</el-button>
                <el-button type="primary" @click="submitApply('send')">保存</el-button>
            </div>
        </el-dialog>
        <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
    </div>
</template>
<script>
import {
  QueryCainiaoMonthlyStockInfo,
  QueryCainiaoMonthlyStockInfoDetail,
  CainiaoStockAutoMatch,
  CainiaoStockRemoveItemFromMap,
  CainiaoStockAddItemToMap,
  CainiaoStockQueryErpStockInfo,
  CainiaoStockEditItemFromMap,
  ExportCainiaoTransferStockIn,
  ExportCainiaoTransferStockOut,
  ExportCainiaoPurchaseStockIn
} from "@/api/inventory";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "repertoryComparison",
  components: { Pagination,Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow:{},
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      map_order_type: [],
      warehouse_name: [],
      wdt_match_list: [],
      wdt_all_list: [],
      cainiao_list: [],
      wdt_all_list1: [],
      dialogFormVisible: false,
      dialogFormVisible1: false,
      dialogFormVisible2: false,
      active_goods: "",
      listQuery1: {
        order_no: ""
      },
      formdata: {}
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryCainiaoMonthlyStockInfo(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
          //   this.total = response.data.res_content.total_count;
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
    getInfo() {
      GetBaseDataByCodetype({ codetype: "map_order_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.map_order_type = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "cainiao_warehouse" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.warehouse_name = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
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
    handleOpen(item) {
      this.dialogFormVisible = true;
      var listQuery = {};
      listQuery.month = this.listQuery.month;
      listQuery.map_order_type = this.listQuery.map_order_type;
      listQuery.warehouse_name = this.listQuery.warehouse_name;
      this.active_goods = item;
      listQuery.goods_no = item.goods_no;
      this.cainiao_list = [];
      this.wdt_match_list = [];
      this.wdt_all_list = [];
      QueryCainiaoMonthlyStockInfoDetail(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.cainiao_list = response.data.res_content.cainiao_list;
          this.wdt_match_list = response.data.res_content.wdt_match_list;
          this.wdt_all_list = response.data.res_content.wdt_all_list;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleAuto() {
      var listQuery = {};
      listQuery.month = this.listQuery.month;
      listQuery.map_order_type = this.listQuery.map_order_type;
      listQuery.warehouse_name = this.listQuery.warehouse_name;
      CainiaoStockAutoMatch(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDelete(item) {
      CainiaoStockRemoveItemFromMap(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.handleOpen(this.active_goods);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleAdd(item) {
      var listQuery = {};
      listQuery.month = this.listQuery.month;
      listQuery.map_order_type = this.listQuery.map_order_type;
      listQuery.warehouse_name = this.listQuery.warehouse_name;
      listQuery.goods_no = this.active_goods.goods_no;
      listQuery.rec_id = item.rec_id;
      listQuery.order_no = item.order_no;
      CainiaoStockAddItemToMap(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.handleOpen(this.active_goods);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDetail(item) {
      var listQuery = {};
      listQuery.month = this.listQuery.month;
      listQuery.map_order_type = this.listQuery.map_order_type;
      listQuery.warehouse_name = this.listQuery.warehouse_name;
      listQuery.goods_no = this.active_goods.goods_no;
      listQuery.order_no = this.listQuery1.order_no;
      CainiaoStockQueryErpStockInfo(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogFormVisible1 = true;
          this.wdt_all_list1 = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleEdit(item) {
      this.formdata = Object.assign({}, item);
      this.dialogFormVisible2 = true;
    },
    submitApply() {
      CainiaoStockEditItemFromMap(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogFormVisible2 = false;
          this.handleOpen(this.active_goods);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleTransferStockIn() {
      ExportCainiaoTransferStockIn(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleTransferStockOut() {
      ExportCainiaoTransferStockOut(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handlePurchaseStockIn() {
      ExportCainiaoPurchaseStockIn(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    parseTime,
    openMenu(row, column, event) {
        this.$refs.menu.openMenu(row, column, event);
        this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"datepicker","placeholder":"月份","model":"month","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"类型","model":"map_order_type","type":"select","func":"GetBaseDataByCodetype","data":"map_order_type","label":"name","value":"value"},{"type":"select","placeholder":"选择仓库","model":"warehouse_name","data":"warehouse_name","func":"GetBaseDataByCodetype","value":"name","label":"name"},{"type":"input","placeholder":"商品编号","model":"goods_no"},{"placeholder":"商品名","model":"goods_name","type":"input"}],"add":{"show":false,"link":""},"table":[{"prop":"month","content":"month","type":"text","label":"月份"},{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名"},{"prop":"map_order_type","content":"map_order_type","type":"tag","label":"类型","enum":[{"type":"primary","status_code":"0","status":"菜鸟采购入库单"},{"status_code":"1","type":"primary","status":"菜鸟仓调拨出库单"}]},{"label":"货品名称","prop":"goods_name","content":"goods_name","type":"text"},{"label":"货品编码","prop":"goods_no","content":"goods_no","type":"text"},{"label":"菜鸟数量","prop":"cainiao_num","content":"cainiao_num","type":"text"},{"prop":"special_num","content":"special_num","type":"text","label":"异常数量"},{"label":"旺店通数量","prop":"wdt_num","content":"wdt_num","type":"text"}],"name":"repertoryComparison","file":"inventory","pagesize":"50","port":"QueryCainiaoMonthlyStockInfo"}
</script>

<style scoped>
.title {
  font-weight: bold;
  text-align: center;
}
</style>
