<template>
  <div>
    <div class="filter-container">
      <el-date-picker v-trim v-model="value1" style="width: 400px;" value-format="yyyy-MM" type="monthrange" range-separator="至" start-placeholder="开始月份" end-placeholder="结束月份">
      </el-date-picker>
      <el-input placeholder='物料编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" @keyup.enter.native="handleFilter" />
      <el-input placeholder='仓库编码' v-trim v-model='listQuery.warehouse_no' clearable filterable style="width: 200px;" @keyup.enter.native="handleFilter" />
      <el-input placeholder='批次' v-trim v-model='listQuery.batch_no' clearable filterable style="width: 200px;" @keyup.enter.native="handleFilter" />
      <el-checkbox label='期初不同' v-trim v-model='listQuery.begin' true-label='true' false-label='false'></el-checkbox>
      <el-checkbox label='期末不同' v-trim v-model='listQuery.end' true-label='true' false-label='false'></el-checkbox>
      <el-checkbox label='和NC比较' v-trim v-model='listQuery.NC' true-label='true' false-label='false'></el-checkbox>
      <el-checkbox label='中台期初数、增量和期末数不符' v-trim v-model='listQuery.isztbegin' true-label='true' false-label='false'></el-checkbox>
      <!-- <el-checkbox label='和旺店通比较' v-trim v-model='listQuery.WDT' :true-label='true' :false-label='false'></el-checkbox> -->
      <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height-100" header-cell-class-name="headerstyle">

      <el-table-column label='财务结算月' width="110" sortable="custom" prop='business_date' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.business_date}}</span>
        </template>
      </el-table-column>
      <el-table-column label="物料编码" align="center">
        <el-table-column label='商品编码' width="90" sortable="custom" prop='goods_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='nc编码' width="100" sortable="custom" prop='nc_goods_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.nc_goods_no}}</span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="仓库编码" align="center">
        <el-table-column label='仓库编码' width="90" sortable="custom" prop='warehouse_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='nc编码' width="90" sortable="custom" prop='nc_warehouse_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.nc_warehouse_no}}</span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label='批次' width="110" sortable="custom" prop='batch_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.batch_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label="期初数据" align="center">
        <el-table-column label='中台' width="60" sortable="custom" prop='begin_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.begin_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='旺店通' width="80" sortable="custom" prop='wdt_begin_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_begin_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='NC' width="60" sortable="custom" prop='nc_begin_num' align="left">
          <template slot-scope="scope">
            <span :class="scope.row.begin_num!==scope.row.nc_begin_num?'addcolor bold':''">{{ scope.row.nc_begin_num}}</span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="入库数据" align="center">
        <el-table-column label='中台' width="60" sortable="custom" prop='sys_in_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.sys_in_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='旺店通' width="80" sortable="custom" prop='wdt_in_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_in_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='NC' width="60" sortable="custom" prop='nc_sys_in_num' align="left">
          <template slot-scope="scope">
            <span :class="scope.row.sys_in_num!==scope.row.nc_sys_in_num?'addcolor bold':''">{{ scope.row.nc_sys_in_num}}</span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="出库数据" align="center">
        <el-table-column label='中台' width="60" sortable="custom" prop='sys_out_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.sys_out_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='旺店通' width="80" sortable="custom" prop='wdt_sys_out_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_sys_out_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='NC' width="60" sortable="custom" prop='nc_sys_out_num' align="left">
          <template slot-scope="scope">
            <span :class="scope.row.sys_out_num!==scope.row.nc_sys_out_num?'addcolor bold':''">{{ scope.row.nc_sys_out_num}}</span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="期末数据" align="center">
        <el-table-column label='中台' width="60" sortable="custom" prop='end_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.end_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='旺店通' width="80" sortable="custom" prop='wdt_end_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_end_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='NC' width="60" sortable="custom" prop='nc_end_num' align="left">
          <template slot-scope="scope">
            <span :class="scope.row.end_num!==scope.row.nc_end_num?'addcolor bold':''">{{ scope.row.nc_end_num}}</span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='memo' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.memo}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>查询详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-refresh" @click.native="handleRefresh(activeTableRow)">
          <span>中台期末库存同步NC期末</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!--  详情 -->
    <el-dialog :title="'商品编码:'+activeTableRow.goods_no" top="2vh" :visible.sync="dialogDetailFormVisible" :append-to-body="true" width="90%">
      <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="库存变化历史记录" name="first">
          <el-table :key="2" ref="stockChangeList" v-loading="listLoading1" :data="stockChangeList" border fit stripe highlight-current-row :height="600" style="width:100%" header-cell-class-name="headerstyle" @sort-change="sortChange1">
            <el-table-column label='原始订单' prop='src_order_no' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.src_order_no}}</span>
              </template>
            </el-table-column>
            <el-table-column label='批次号' prop='batch_no' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.batch_no}}</span>
              </template>
            </el-table-column>
            <el-table-column label='入库单号' prop='stockio_no' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.stockio_no}}</span>
              </template>
            </el-table-column>
            <el-table-column label='出库前数量' prop='stock_num_old' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.stock_num_old}}</span>
              </template>
            </el-table-column>
            <el-table-column label='出库数量' prop='num' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.num}}</span>
              </template>
            </el-table-column>
            <el-table-column label='出库后数量' prop='stock_num_new' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.stock_num_new}}</span>
              </template>
            </el-table-column>
            <el-table-column label='入库时间' prop='created' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.created}}</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getStockChangeList" />

        </el-tab-pane>
        <el-tab-pane label="NC期初库存" name="second">

          <el-table :key="3" ref="NcStockInList" v-loading="listLoading2" :data="NcStockInList" border fit stripe highlight-current-row :height="600" style="width:100%" header-cell-class-name="headerstyle" @sort-change="sortChange2">
            <el-table-column label="物料编码" align="center">
              <el-table-column label='商品编码' width="90" sortable="custom" prop='goods_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='nc编码' width="100" sortable="custom" prop='nc_goods_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.nc_goods_no}}</span>
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="仓库编码" align="center">
              <el-table-column label='仓库编码' width="90" sortable="custom" prop='warehouse_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='nc编码' width="90" sortable="custom" prop='nc_warehouse_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.nc_warehouse_no}}</span>
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label='单位' prop='unit' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.unit}}</span>
              </template>
            </el-table-column>
            <el-table-column label='批次' prop='batch_no' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.batch_no}}</span>
              </template>
            </el-table-column>
            <el-table-column label='数量' prop='num' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.num}}</span>
              </template>
            </el-table-column>
            <el-table-column label='金额' prop='amount' align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.amount)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='入库日期' prop='stockin_date' align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.stockin_date)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='生产日期' prop='production_date' align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.production_date)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='有效日期' prop='expire_date' align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.expire_date)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='有效日期' prop='expire_date' align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.expire_date)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='处理日期' prop='process_date' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.process_date}}</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-show="total2>0" :total="total2" :page.sync="listQuery2.page_no" :limit.sync="listQuery2.page_size" @pagination="getNCStockInList" />
        </el-tab-pane>
        <el-tab-pane label="NC实时库存" name="third">
          <el-table :key="4" ref="NcStockList" v-loading="listLoading3" :data="NcStockList" border fit stripe highlight-current-row :height="600" style="width:100%" header-cell-class-name="headerstyle" @sort-change="sortChange3">
            <el-table-column label="物料编码" align="center">
              <el-table-column label='商品编码' width="90" sortable="custom" prop='goods_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='nc编码' width="100" sortable="custom" prop='nc_goods_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.nc_goods_no}}</span>
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="仓库编码" align="center">
              <el-table-column label='仓库编码' width="90" sortable="custom" prop='warehouse_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='nc编码' width="90" sortable="custom" prop='nc_warehouse_no' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.nc_warehouse_no}}</span>
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label='批次' prop='batch_no' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.batch_no}}</span>
              </template>
            </el-table-column>
            <el-table-column label='数量' prop='num' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.num}}</span>
              </template>
            </el-table-column>
            <el-table-column label='有效日期' prop='expire_date' align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.expire_date)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='备注' prop='memo' align="left">
              <template slot-scope="scope">
                <span>{{scope.row.memo}}</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-show="total3>0" :total="total3" :page.sync="listQuery3.page_no" :limit.sync="listQuery3.page_size" @pagination="getNCStockList" />

        </el-tab-pane>
        <el-tab-pane label="NC推送记录" name="fourth">
          <el-table :key="5" ref="PostList" :data="PostList" v-loading="listLoading4" border fit stripe highlight-current-row :height="600" style="width:100%" header-cell-class-name="headerstyle" @sort-change="sortChange4">
            <el-table-column label='id' prop='id' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.id}}</span>
              </template>
            </el-table-column>
            <el-table-column label='来源单号' prop='sourcecode' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.sourcecode}}</span>
              </template>
            </el-table-column>
            <el-table-column label='方法名' prop='method_name' align="left">
              <template slot-scope="scope">
                <span>{{ changeName(scope.row.method_name)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='方法' prop='method_name' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.method_name}}</span>
              </template>
            </el-table-column>

          </el-table>
          <pagination v-show="total4>0" :total="total4" :page.sync="listQuery4.page_no" :limit.sync="listQuery4.page_size" @pagination="getPostList" />
        </el-tab-pane>
      </el-tabs>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDetailFormVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetInventoryLedgerList,
  MemoChangeInventorySync,
  GetStockChangeHistory,
  GetNcStockInit,
  GetNcStock,
  GetPostData
} from "@/api/systemOperation";
import { GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "inventoryLedgerList",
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
      value1: [
        parseTime(
          new Date(new Date().getTime() - 60 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        ),
        parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        )
      ],
      tableKey: 0,
      total: 0,
      total1: 0,
      total2: 0,
      total3: 0,
      total4: 0,
      listLoading: true, //加载loading
      listLoading1: true, //加载loading
      listLoading2: true, //加载loading
      listLoading3: true, //加载loading
      listLoading4: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        begin: false,
        end: false,
        NC: false,
        isztbegin: false
      }, //搜索条件
      list: [],
      activeTableRow: {},
      warehouseList: [],
      activeName: "first",
      dialogDetailFormVisible: false,
      stockChangeList: [],
      NcStockInList: [],
      NcStockList: [],
      PostList: [],
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      listQuery2: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      listQuery3: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      listQuery4: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      methodName: [
        { label: "正常销售出库", value: "createSaleOrder" },
        { label: "销售发票", value: "createSaleInvoice" },
        { label: "红冲销售发票", value: "returnSaleInvoice" },
        { label: "销售退货业务", value: "returnGoodsSaleOrder" },
        { label: "销售收款、退款", value: "refundSaleOrder" },
        { label: "调拨转库单", value: "createWhsTrans" },
        { label: "采购入库、退货", value: "createPoOrder" },
        { label: "采购发票", value: "createPoInvoice" },
        { label: "费用发票", value: "createCostInvoice" },
        { label: "采购付款、退款", value: "refundPoOrder" }
      ]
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
      if (this.value1.length > 0) {
        this.listQuery.business_date = this.value1[0] + "-01";
        this.listQuery.process_date = this.value1[1] + "-01";
      } else {
        this.listQuery.business_date = "";
        this.listQuery.business_date = "";
      }
      GetInventoryLedgerList(this.listQuery).then(response => {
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
    getInfo() {
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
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
    sortChange1(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery1.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery1.direction = "asc";
      } else {
        this.listQuery1.direction = "";
      }
      this.listQuery1.order_by = prop;
      this.getStockChangeList();
    },
    sortChange2(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery2.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery2.direction = "asc";
      } else {
        this.listQuery2.direction = "";
      }
      this.listQuery2.order_by = prop;
      this.getNCStockInList();
    },
    sortChange3(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery3.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery3.direction = "asc";
      } else {
        this.listQuery3.direction = "";
      }
      this.listQuery3.order_by = prop;
      this.getNCStockList();
    },
    sortChange4(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery4.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery4.direction = "asc";
      } else {
        this.listQuery4.direction = "";
      }
      this.listQuery4.order_by = prop;
      this.getPostList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    handleRefresh(row) {
      this.$prompt("同步数据请输入理由", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputPattern: /\S/,
        inputErrorMessage: "理由不能为空"
      })
        .then(({ value }) => {
          this.activeTableRow.memo = value;
          MemoChangeInventorySync(this.activeTableRow).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "同步成功"
              });
              this.getList();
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
            message: "取消"
          });
        });
    },
    handleLink() {
      this.dialogDetailFormVisible = true;
      this.activeName = "first";
      this.getStockChangeList();
    },
    //  切换详情的tab
    handleClick(e) {
      if (e.name == "first") {
        this.getStockChangeList();
      }
      if (e.name == "second") {
        this.getNCStockInList();
      }
      if (e.name == "third") {
        this.getNCStockList();
      }
      if (e.name == "fourth") {
        this.getPostList();
      }
    },
    getStockChangeList() {
      this.$set(this.listQuery1, "goods_no", this.activeTableRow.goods_no);
      this.$set(
        this.listQuery1,
        "warehouse_no",
        this.activeTableRow.warehouse_no
      );
      GetStockChangeHistory(this.listQuery1).then(response => {
        this.listLoading1 = false;
        if (response.data.res_status_code == 0) {
          this.stockChangeList = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
          if (this.$refs.stockChangeList) {
            this.$refs.stockChangeList.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getNCStockInList() {
      this.$set(this.listQuery2, "goods_no", this.activeTableRow.goods_no);
      this.$set(
        this.listQuery2,
        "warehouse_no",
        this.activeTableRow.warehouse_no
      );
      GetNcStockInit(this.listQuery2).then(response => {
        this.listLoading2 = false;
        if (response.data.res_status_code == 0) {
          this.NcStockInList = response.data.res_content.data_list;
          this.total2 = response.data.res_content.total_count;
          if (this.$refs.NcStockInList) {
            this.$refs.NcStockInList.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getNCStockList() {
      this.$set(this.listQuery3, "goods_no", this.activeTableRow.goods_no);
      this.$set(
        this.listQuery3,
        "warehouse_no",
        this.activeTableRow.warehouse_no
      );
      GetNcStock(this.listQuery3).then(response => {
        this.listLoading3 = false;
        if (response.data.res_status_code == 0) {
          this.NcStockList = response.data.res_content.data_list;
          this.total3 = response.data.res_content.total_count;
          if (this.$refs.NcStockList) {
            this.$refs.NcStockList.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getPostList() {
      this.$set(this.listQuery4, "goods_no", this.activeTableRow.goods_no);
      this.$set(
        this.listQuery4,
        "warehouse_no",
        this.activeTableRow.warehouse_no
      );
      GetPostData(this.listQuery4).then(response => {
        this.listLoading4 = false;
        if (response.data.res_status_code == 0) {
          this.PostList = response.data.res_content.data_list;
          this.total4 = response.data.res_content.total_count;
          if (this.$refs.PostList) {
            this.$refs.PostList.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    changeName(name) {
      let method = "";
      this.methodName.forEach(element => {
        if (element.value == name) {
          method = element.label;
        }
      });
      return method;
    },
    parseTime,
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"物料编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","func":"GetWarehouseList","data":"warehouseList","model":"warehouse_no","placeholder":"选择仓库","label":"warehouse_name","value":"warehouse_no"},{"type":"input","placeholder":"批次","model":"batch_no"},{"type":"checkbox","placeholder":"期初不同"},{"type":"checkbox","placeholder":"期末不同"},{"type":"checkbox","placeholder":"和NC比较"},{"type":"checkbox","placeholder":"和旺店通比较"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"prop":"nc_goods_no","content":"nc_goods_no","label":"nc编码","type":"text"},{"label":"仓库编码","prop":"warehouse_no","content":"warehouse_no","type":"text"},{"prop":"nc_warehouse_no","content":"nc_warehouse_no","type":"text","label":"仓库nc编码 "},{"label":"批次","prop":"batch_no","content":"batch_no","type":"text"},{"label":"期初中台","type":"text","prop":"begin_num","content":"begin_num"},{"label":"期初旺店通","type":"text","prop":"wdt_begin_num","content":"wdt_begin_num"},{"label":"期初NC","type":"text","prop":"nc_begin_num","content":"nc_begin_num"},{"label":"入库中台","type":"text","prop":"sys_in_num","content":"sys_in_num"},{"label":"入库旺店通","type":"text","prop":"wdt_in_num","content":"wdt_in_num"},{"label":"入库NC","type":"text","prop":"nc_sys_in_num","content":"nc_sys_in_num"},{"label":"出库中台","type":"text","prop":"sys_out_num","content":"sys_out_num"},{"label":"出库旺店通","type":"text","prop":"wdt_sys_out_num","content":"wdt_sys_out_num"},{"label":"出库NC","type":"text","prop":"nc_sys_out_num","content":"nc_sys_out_num"},{"label":"期末中台","type":"text","prop":"end_num","content":"end_num"},{"label":"期末旺店通","type":"text","prop":"wdt_end_num","content":"wdt_end_num"},{"label":"期末NC","prop":"nc_end_num","content":"nc_end_num","type":"text"},{"label":"备注","prop":"memo","content":"memo","type":"text"}],"name":"inventoryLedgerList","file":"systemOperation","pagesize":"50","port":"GetInventoryLedgerList","iscontextmenu":true,"isCustomize":false}
</script>

