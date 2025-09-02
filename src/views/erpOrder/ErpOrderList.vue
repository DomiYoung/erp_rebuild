<template>
    <div class="app-container">
        <split-pane split="horizontal" :style="{height:height}" :default-percent='70'>
            <template slot="paneL">
                <div class="filter-container">
                    <el-input placeholder='订单编号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                    <el-select v-trim v-model='listQuery.shop_id' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in shopList" :key="item.shop_id" :label="item.shop_name" :value="item.shop_id">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.warehouse_id' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in warehouseList" :key="item.warehouse_id" :label="item.name" :value="item.warehouse_id">
                        </el-option>
                    </el-select>
                    <el-input placeholder='原始单号' v-trim v-model='listQuery.src_tids' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                    <el-input placeholder='物流单号' v-trim v-model='listQuery.logistics_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                    <el-input placeholder='客户网名' v-trim v-model='listQuery.buyer_nick' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                    <el-input placeholder='手机' v-trim v-model='listQuery.receiver_mobile' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                     <el-select v-trim v-model='listQuery.trade_status' clearable filterable placeholder='订单状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in trade_status" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.salesman_id' clearable filterable placeholder='业务员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in salesman_id" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.checker_id' clearable filterable placeholder='审单员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in checker_id" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.fchecker_id' clearable filterable placeholder='财审员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in fchecker_id" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.trade_from' clearable filterable placeholder='订单来源' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in trade_from" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.trade_type' clearable filterable placeholder='订单类别' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in trade_type"  :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.receiver_province' clearable filterable placeholder='省份' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in provinceList" :key="item.province_id" :label="item.name" :value="item.province_id">
                        </el-option>
                    </el-select>
                    <el-date-picker type="date" placeholder='下单时间起' v-trim v-model='listQuery.trade_time_fr' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                    <el-date-picker type="date" placeholder='下单时间止' v-trim v-model='listQuery.trade_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                    <el-date-picker type="date" placeholder='发货时间起' v-trim v-model='listQuery.consign_time_fr' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                    <el-date-picker type="date" placeholder='发货时间止' v-trim v-model='listQuery.consign_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                    <el-date-picker type="date" placeholder='支付时间起' v-trim v-model='listQuery.pay_time_fr' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                    <el-date-picker type="date" placeholder='支付时间止' v-trim v-model='listQuery.pay_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                    <el-select v-trim v-model='listQuery.delivery_term' clearable filterable placeholder='发货条件' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in delivery_term" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-select v-trim v-model='listQuery.refund_status' clearable filterable placeholder='退款状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                        <el-option v-for="item in refund_status" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                    <el-input placeholder='货品编号' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                    <el-input placeholder='商家编码' v-trim v-model='listQuery.spec_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                    <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
                </div>
                <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
                    <template v-for="(item,index) in field_conf.field_list">
                        <el-table-column v-if="item.field_code=='trade_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                            <template slot-scope="scope">
                                <el-tag type='info' v-if="scope.row.trade_status=='5'">已取消</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='10'">待付款</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='12'">待尾款</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='13'">待选仓</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='15'">等未付</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='16'">延时审核</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='19'">预订单前处理</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='20'">前处理(赠品，合并，拆分)</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='21'">委外前处理 </el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='22'">抢单前处理 </el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='25'">预订单 </el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='27'">待抢单</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='30'">待客审</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='35'">待财审</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='40'">待递交仓库</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='45'">递交仓库中</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_status=='50'">已递交仓库</el-tag>
                                <el-tag type='warning' v-if="scope.row.trade_status=='53'">未确认</el-tag>
                                <el-tag type='success' v-if="scope.row.trade_status=='55'">已确认</el-tag>
                                <el-tag type='success' v-if="scope.row.trade_status=='95'">已发货</el-tag>
                                <el-tag type='success' v-if="scope.row.trade_status=='100'">已签收</el-tag>
                                <el-tag type='success' v-if="scope.row.trade_status=='105'">部分打款</el-tag>
                                <el-tag type='success' v-if="scope.row.trade_status=='110'">已完成</el-tag>
                                <el-tag type='danger' v-if="scope.row.trade_status=='113'">异常发货</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column v-else-if="item.field_code=='trade_from'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                            <template slot-scope="scope">
                                <el-tag type='primary' v-if="scope.row.trade_from=='1'">API抓单</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_from=='2'">手工建单</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_from=='3'">excel导入</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_from=='4'">现款销售</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column v-else-if="item.field_code=='trade_type'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                            <template slot-scope="scope">
                                <el-tag type='primary' v-if="scope.row.trade_type=='1'">网店销售</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_type=='2'">线下零售</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_type=='3'">售后换货</el-tag>
                                <el-tag type='primary' v-if="scope.row.trade_type=='4'">批发业务</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column v-else-if="item.field_code=='trade_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
                        </el-table-column>
                        <el-table-column v-else-if="item.field_code=='consign_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
                        </el-table-column>
                        <el-table-column v-else-if="item.field_code=='pay_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
                        </el-table-column>
                        <el-table-column v-else-if="item.field_code=='delivery_term'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                            <template slot-scope="scope">
                                <el-tag type='primary' v-if="scope.row.delivery_term=='1'">款到发货</el-tag>
                                <el-tag type='primary' v-if="scope.row.delivery_term=='2'">货到付款(包含部分货到付款)</el-tag>
                                <el-tag type='primary' v-if="scope.row.delivery_term=='3'">分期付款</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column v-else-if="item.field_code=='refund_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                            <template slot-scope="scope">
                                <el-tag type='success' v-if="scope.row.refund_status=='0'">无退款</el-tag>
                                <el-tag type='danger' v-if="scope.row.refund_status=='1'">申请退款</el-tag>
                                <el-tag type='primary' v-if="scope.row.refund_status=='2'">部分退款</el-tag>
                                <el-tag type='primary' v-if="scope.row.refund_status=='3'">全部退款</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                            <template slot-scope="scope">
                                <span>{{ scope.row[item.field_code]}}</span>
                            </template>
                        </el-table-column>
                    </template>
                </el-table>
                <Contextmenu ref="menu">
                    <div slot="menuList">
                        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
                            <span>点击事件</span>
                        </el-dropdown-item>
                    </div>
                </Contextmenu>
                <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
                <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
            </template>
            <template slot="paneR">
                <div style="background:white">
                    <!-- <ErpGoodsDetail :listQuery="{spec_no:spec_no,target_id:target_id}" /> -->
                </div>
            </template>
        </split-pane>
    </div>
</template>
<script>
import { GetGoodsListByTid } from "@/api/erpOrder";
import { WarehouseList, ProvinceList, GetShopList } from "@/api/erpCommon";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import splitPane from "vue-splitpane";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Developing from "@/components/Developing";
import HeaderContextmenu from "@/components/HeaderContextmenu";
// import ErpGoodsTrashList from "./components/ErpGoodsTrashList";
// import ErpGoodsDetail from "./components/ErpGoodsDetail";
export default {
  name: "ErpOrderList",
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    splitPane,
    // ErpGoodsTrashList,
    Developing
    // ErpGoodsDetail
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
      shopList: [],
      warehouseList: [],
      provinceList: [],
      trade_status: [
        { label: "已取消", value: "5" },
        { label: "待付款", value: "10" },
        { label: "待尾款", value: "12" },
        { label: "待选仓", value: "13" },
        { label: "等未付", value: "15" },
        { label: "延时审核", value: "16" },
        { label: "预订单前处理", value: "19" },
        { label: "前处理(赠品，合并，拆分)", value: "20" },
        { label: "委外前处理", value: "21" },
        { label: "抢单前处理", value: "22" },
        { label: "预订单", value: "25" },
        { label: "待抢单", value: "27" },
        { label: "待客审", value: "30" },
        { label: "待财审", value: "35" },
        { label: "待递交仓库", value: "40" },
        { label: "递交仓库中", value: "45" },
        { label: "已递交仓库", value: "50" },
        { label: "未确认", value: "53" },
        { label: "已确认", value: "55" },
        { label: "已发货", value: "95" },
        { label: "已签收", value: "100" },
        { label: "部分打款", value: "105" },
        { label: "已完成", value: "110" },
        { label: "异常发货", value: "113" }
      ],
      trade_from: [
        { label: "API抓单", value: "1" },
        { label: "手工建单", value: "2" },
        { label: "excel导入", value: "3" },
        { label: "现款销售", value: "4" }
      ],
      trade_type: [
        { label: "网店销售", value: "1" },
        { label: "线下零售", value: "2" },
        { label: "售后换货", value: "3" },
        { label: "批发业务", value: "4" }
      ],
      delivery_term: [
        { label: "款到发货", value: "1" },
        { label: "货到付款(包含部分货到付款)", value: "2" },
        { label: "分期付款", value: "3" }
      ],
      refund_status: [
        { label: "无退款", value: "1" },
        { label: "申请退款", value: "2" },
        { label: "部分退款", value: "3" },
        { label: "全部退款", value: "4" }
      ],
      salesman_id:[],
      checker_id:[],
      fchecker_id:[]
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
      GetGoodsListByTid(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.field_conf = response.data.res_content.field_conf;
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
      ProvinceList().then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content;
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
      this.spec_no = row.spec_no;
      this.target_id = row.spec_id;
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    parseTime(row, column) {
      if (column.property == "trade_time") return parseTime(row.trade_time);
      if (column.property == "consign_time") return parseTime(row.consign_time);
      if (column.property == "pay_time") return parseTime(row.pay_time);
    }
  }
};
//{"search":[{"type":"input","placeholder":"订单编号","model":"trade_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"店铺","model":"shop_id","data":"shopList","func":"GetShopList","label":"shop_name","value":"shop_id"},{"type":"select","placeholder":"仓库","label":"name","value":"warehouse_id","func":"WarehouseList","data":"warehouseList","model":"warehouse_id"},{"type":"input","placeholder":"原始单号","model":"src_tids"},{"model":"logistics_no","type":"input","placeholder":"物流单号"},{"type":"input","placeholder":"客户网名","model":"buyer_nick"},{"type":"input","placeholder":"手机","model":"receiver_mobile"},{"type":"input","placeholder":"订单状态","model":"trade_status"},{"type":"select","placeholder":"业务员","model":"salesman_id"},{"type":"select","placeholder":"审单员","model":"checker_id"},{"type":"select","placeholder":"财审员","model":"fchecker_id"},{"type":"select","placeholder":"订单来源","model":"trade_from"},{"type":"select","placeholder":"订单类别","model":"trade_type"},{"type":"select","placeholder":"省份","model":"receiver_province","data":"provinceList","func":"ProvinceList","label":"name","value":"province_id"},{"type":"datepicker","placeholder":"下单时间起","model":"trade_time_fr"},{"type":"datepicker","placeholder":"下单时间止","model":"trade_time_to"},{"placeholder":"发货时间起","model":"consign_time_fr","type":"datepicker"},{"model":"consign_time_to","placeholder":"发货时间止","type":"datepicker"},{"placeholder":"支付时间起","model":"pay_time_fr","type":"datepicker"},{"type":"datepicker","placeholder":"支付时间止","model":"pay_time_to"},{"placeholder":"发货条件","model":"delivery_term","type":"select"},{"placeholder":"退款状态","model":"refund_status","type":"select"},{"type":"input","placeholder":"货品编号","model":"goods_no"},{"type":"input","placeholder":"商家编码","model":"spec_no"}],"add":{"show":false,"link":""},"table":[{"label":"订单状态","prop":"trade_status","content":"trade_status","type":"tag","enum":[{"type":"info","status_code":"5","status":"已取消"},{"type":"primary","status_code":"10","status":"待付款"},{"type":"primary","status_code":"12","status":"待尾款"},{"type":"primary","status_code":"13","status":"待选仓"},{"type":"primary","status_code":"15","status":"等未付"},{"type":"primary","status_code":"16","status":"延时审核"},{"type":"primary","status":"预订单前处理","status_code":"19"},{"status":"前处理(赠品，合并，拆分)","status_code":"20","type":"primary"},{"status":"委外前处理 ","status_code":"21","type":"primary"},{"type":"primary","status_code":"22","status":"抢单前处理 "},{"type":"primary","status_code":"25","status":"预订单 "},{"status_code":"27","type":"primary","status":"待抢单"},{"type":"primary","status_code":"30","status":"待客审"},{"type":"primary","status_code":"35","status":"待财审"},{"type":"primary","status_code":"40","status":"待递交仓库"},{"status_code":"45","type":"primary","status":"递交仓库中"},{"type":"primary","status_code":"50","status":"已递交仓库"},{"type":"warning","status_code":"53","status":"未确认"},{"type":"success","status_code":"55","status":"已确认"},{"type":"success","status_code":"95","status":"已发货"},{"type":"success","status_code":"100","status":"已签收"},{"type":"success","status_code":"105","status":"部分打款"},{"type":"success","status_code":"110","status":"已完成"},{"type":"danger","status_code":"113","status":"异常发货"}]},{"label":"订单来源","prop":"trade_from","content":"trade_from","type":"tag","enum":[{"status_code":"1","type":"primary","status":"API抓单"},{"type":"primary","status_code":"2","status":"手工建单"},{"status":"excel导入","status_code":"3","type":"primary"},{"status":"现款销售","status_code":"4","type":"primary"}]},{"label":"订单类别","prop":"trade_type","content":"trade_type","type":"tag","enum":[{"type":"primary","status_code":"1","status":"网店销售"},{"type":"primary","status_code":"2","status":"线下零售"},{"type":"primary","status_code":"3","status":"售后换货"},{"type":"primary","status_code":"4","status":"批发业务"}]},{"label":"下单时间起","prop":"trade_time","content":"trade_time","type":"time"},{"prop":"consign_time","content":"consign_time","type":"time","label":"发货时间起"},{"label":"支付时间起","content":"pay_time","prop":"pay_time","type":"time"},{"prop":"delivery_term","content":"delivery_term","type":"tag","label":"发货条件","enum":[{"type":"primary","status_code":"1","status":"款到发货"},{"type":"primary","status_code":"2","status":"货到付款(包含部分货到付款)"},{"type":"primary","status_code":"3","status":"分期付款"}]},{"label":"退款状态","prop":"refund_status","content":"refund_status","type":"tag","enum":[{"status":"无退款","status_code":"0","type":"success"},{"type":"danger","status_code":"1","status":"申请退款"},{"status":"部分退款","status_code":"2","type":"primary"},{"type":"primary","status":"全部退款","status_code":"3"}]}],"name":"ErpOrderList","file":"erpOrder","pagesize":"50","port":"GetGoodsListByTid","iscontextmenu":true,"isCustomize":true}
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