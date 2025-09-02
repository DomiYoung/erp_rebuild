<template>
  <div class="app-container">
    <split-pane split="horizontal" :style="{height:height}" :default-percent='70'>
      <template slot="paneL">
        <div class="filter-container">
          <el-select v-trim v-model='listQuery.warehouse_id' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.warehouse_id" :label="item.name" :value="item.warehouse_id">
            </el-option>
          </el-select>
          <el-select v-trim v-model='listQuery.shop_id' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_id" :label="item.shop_name" :value="item.shop_id">
            </el-option>
          </el-select>
          <el-input placeholder='出库单编号' v-trim v-model='listQuery.stockout_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='订单编号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='物流单号' v-trim v-model='listQuery.logistics_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='客户网名' v-trim v-model='listQuery.buyer_nick' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='打印批次' v-trim v-model='listQuery.batch_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='分拣单号' v-trim v-model='listQuery.picklist_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='外部单号' v-trim v-model='listQuery.outer_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='原始单号' v-trim v-model='listQuery.src_tids' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <!-- <el-select v-trim v-model='listQuery.printer_id' clearable filterable placeholder='打单员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.packager_id' clearable filterable placeholder='打包员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.picker_id' clearable filterable placeholder='拣货员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.examiner_id' clearable filterable placeholder='验货员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.watcher_id' clearable filterable placeholder='检视员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.checkouter_id' clearable filterable placeholder='签出人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.salesman_id' clearable filterable placeholder='业务员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select> -->
          <el-input placeholder='收件人' v-trim v-model='listQuery.receiver_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='电话号码' v-trim v-model='listQuery.receiver_mobile' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model='listQuery.logistics_id' clearable filterable placeholder='物流公司' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in logisticsList" :key="item.logistics_id" :label="item.logistics_name" :value="item.logistics_id">
            </el-option>
          </el-select>
          <el-input placeholder='订单类别' v-trim v-model='listQuery.trade_type' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='拦截原因' v-trim v-model='listQuery.block_reason' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <!-- <el-select v-trim v-model='listQuery.status' clearable filterable placeholder='出库单状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in undefined" :key="item.undefined" :label="item.undefined" :value="item.undefined">
                        </el-option>
                    </el-select> -->
          <el-input placeholder='发货条件' v-trim v-model='listQuery.delivery_term' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-date-picker type="date" placeholder='下单日期' v-trim v-model='listQuery.trade_time_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-date-picker type="date" placeholder='下单日期' v-trim v-model='listQuery.trade_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-date-picker type="date" placeholder='支付日期' v-trim v-model='listQuery.pay_time_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-date-picker type="date" placeholder='支付日期' v-trim v-model='listQuery.pay_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-date-picker type="date" placeholder='出库日期' v-trim v-model='listQuery.consign_time_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-date-picker type="date" placeholder='出库日期' v-trim v-model='listQuery.consign_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-date-picker type="date" placeholder='发货日期' v-trim v-model='listQuery.consign_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-input placeholder='平台品名' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='平台规格名' v-trim v-model='listQuery.spec_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model='listQuery.brand_id' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_id" :label="item.brand_name" :value="item.brand_id">
            </el-option>
          </el-select>
          <el-select v-trim v-model='listQuery.class_id_path' clearable filterable placeholder='分类' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in classList" :key="item.class_id" :label="item.class_name" :value="item.class_id">
            </el-option>
          </el-select>
          <el-input placeholder='地址关键词' v-trim v-model='listQuery.receiver_address' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-checkbox label='物流单是否打印' v-trim v-model='listQuery.logistics_print_status' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='发货单状态' v-trim v-model='listQuery.sendbill_print_status' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='是否包含发票' v-trim v-model='listQuery.has_invoice' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='是否已验货' v-trim v-model='listQuery.is_inspection' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='是否已称重' v-trim v-model='listQuery.is_weigh' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='是否已验视' v-trim v-model='listQuery.is_inspections' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='是否已物流同步' v-trim v-model='listQuery.is_logistics' true-label='1' false-label='0'></el-checkbox>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" height="55%" class="tablestyle" header-cell-class-name="headerstyle">
          <template v-for="(item,index) in field_conf.field_list">
            <el-table-column :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <span>{{ scope.row[item.field_code]}}</span>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-check" @click.native="handleStockOut(activeTableRow)">
              <span>确认出库</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      </template>
      <template slot="paneR">
        <div style="background:white">
          <ErpSalesStorehouseDetail :listQuery="{stockout_no:activeTableRow.stockout_no}" />
        </div>
      </template>
    </split-pane>
  </div>
</template>
<script>
import { GetSalesOutbound,Deliversales} from "@/api/erpRepertory";
import {
  WarehouseList,
  GetShopList,
  LogisticsList,
  GetBrandList,
  GetClassList
} from "@/api/erpCommon";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import splitPane from "vue-splitpane";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import ErpSalesStorehouseDetail from "./components/ErpSalesStorehouseDetail";
export default {
  name: "erpSalesStorehouse",
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    splitPane,
    ErpSalesStorehouseDetail
  },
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
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      warehouseList: [],
      shopList: [],
      logisticsList: [],
      brandList: [],
      classList: []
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
      GetSalesOutbound(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.field_conf = response.data.res_content.field_conf;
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
      WarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      LogisticsList().then(response => {
        if (response.data.res_status_code == 0) {
          this.logisticsList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetClassList().then(response => {
        if (response.data.res_status_code == 0) {
          this.classList = response.data.res_content;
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
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    handleStockOut(item) {
      this.$confirm("是否确认发货?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          Deliversales().then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "info",
                message: "已发货"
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
            message: "已取消删除"
          });
        });
    }
  }
};
//{"search":[{"type":"select","placeholder":"仓库","model":"warehouse_id","dataname":"","func":"WarehouseList","label":"name","value":"warehouse_id","format":"","data":"warehouseList"},{"type":"select","placeholder":"店铺","model":"shop_id","label":"shop_name","value":"shop_id","func":"GetShopList","data":"shopList"},{"model":"stockout_no","placeholder":"出库单编号","type":"input"},{"model":"trade_no","placeholder":"订单编号","type":"input"},{"placeholder":"物流单号","model":"logistics_no","type":"input"},{"model":"buyer_nick","placeholder":"客户网名","type":"input"},{"model":"batch_no","placeholder":"打印批次","type":"input"},{"placeholder":"分拣单号","model":"picklist_no","type":"input"},{"placeholder":"外部单号","model":"outer_no","type":"input"},{"placeholder":"原始单号","model":"src_tids","type":"input"},{"type":"select","placeholder":"打单员","model":"printer_id"},{"placeholder":"打包员","type":"select","model":"packager_id"},{"placeholder":"拣货员","type":"select","model":"picker_id"},{"type":"select","placeholder":"验货员","model":"examiner_id"},{"placeholder":"检视员","model":"watcher_id","type":"select"},{"placeholder":"签出人","model":"checkouter_id","type":"select"},{"placeholder":"业务员","type":"select","model":"salesman_id"},{"type":"input","model":"receiver_name","placeholder":"收件人"},{"model":"receiver_mobile","placeholder":"电话号码","type":"input"},{"placeholder":"物流公司","model":"logistics_id","type":"select","data":"logisticsList","func":"LogisticsList","label":"logistics_name","value":"logistics_id"},{"type":"input","model":"trade_type","placeholder":"订单类别"},{"type":"input","placeholder":"拦截原因","model":"block_reason"},{"type":"select","placeholder":"出库单状态","model":"status"},{"type":"input","placeholder":"发货条件","model":"delivery_term"},{"model":"trade_time_from","type":"datepicker","placeholder":"下单日期"},{"type":"datepicker","placeholder":"下单日期","model":"trade_time_to"},{"model":"pay_time_from","placeholder":"支付日期","type":"datepicker"},{"placeholder":"pay_time_to","model":"支付日期","type":"datepicker"},{"type":"datepicker","placeholder":"出库日期","model":"consign_time_from"},{"placeholder":"出库日期","type":"datepicker","model":"consign_time_to"},{"placeholder":"发货日期","type":"datepicker","model":"consign_time"},{"placeholder":"平台品名","model":"goods_name","type":"input"},{"type":"input","model":"spec_name","placeholder":"平台规格名"},{"type":"select","model":"brand_id","func":"GetBrandList","placeholder":"品牌","data":"brandList","label":"brand_name","value":"brand_id"},{"type":"select","placeholder":"分类","model":"class_id_path","data":"classList","label":"class_name","func":"GetClassList","value":"class_id"},{"model":"receiver_address","placeholder":"地址关键词","type":"input"},{"type":"checkbox","placeholder":"物流单是否打印","model":"logistics_print_status","true_label":"1","false_label":"0"},{"placeholder":"发货单状态","model":"sendbill_print_status","type":"checkbox","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"has_invoice","model":"是否包含发票","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"是否已验货","model":"is_inspection","true_label":"1","false_label":"0"},{"model":"is_weigh","placeholder":"是否已称重","type":"checkbox","true_label":"1","false_label":"0"},{"type":"checkbox","model":"is_inspections","placeholder":"是否已验视","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"是否已物流同步","model":"is_logistics","true_label":"1","false_label":"0"}],"add":{"show":false,"link":""},"table":[],"name":"erpSalesStorehouse","file":"erpRepertory","pagesize":"50","port":"GetSalesOutbound","iscontextmenu":true,"isCustomize":true}
</script>


<style scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>