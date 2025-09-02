<template>
    <div class="app-container">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-date-picker type="date" placeholder='下单时间起' v-trim v-model='listQuery.from_date_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='下单时间止' v-trim v-model='listQuery.to_date_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='订单号' sortable="custom" prop='trade_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.trade_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺名' sortable="custom" prop='shop_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='下单时间' sortable="custom" prop='created' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='原始订单号' sortable="custom" prop='src_tids' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.src_tids}}</span>
                </template>
            </el-table-column>
            <el-table-column label='淘宝订单状态' sortable="custom" prop='trade_status' align="center">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.trade_status=='WAIT_BUYER_PAY'">等待买家付款</el-tag>
                    <el-tag type='primary' v-if="scope.row.trade_status=='WAIT_SELLER_SEND_GOODS'">等待卖家发货</el-tag>
                    <el-tag type='primary' v-if="scope.row.trade_status=='SELLER_CONSIGNED_PART'">卖家部分发货</el-tag>
                    <el-tag type='primary' v-if="scope.row.trade_status=='WAIT_BUYER_CONFIRM_GOODS'">等待买家确认收货</el-tag>
                    <el-tag type='primary' v-if="scope.row.trade_status=='TRADE_BUYER_SIGNED'">买家已签收(货到付款专用)</el-tag>
                    <el-tag type='success ' v-if="scope.row.trade_status=='TRADE_FINISHED'">交易成功</el-tag>
                    <el-tag type='info' v-if="scope.row.trade_status=='TRADE_CLOSED'">交易关闭</el-tag>
                    <el-tag type='info' v-if="scope.row.trade_status=='TRADE_CLOSED_BY_TAOBAO'">交易被淘宝关闭</el-tag>
                    <el-tag type='warning ' v-if="scope.row.trade_status=='TRADE_NO_CREATE_PAY'">没有创建外部交易(支付宝交易)</el-tag>
                    <el-tag type='primary' v-if="scope.row.trade_status=='WAIT_PRE_AUTH_CONFIRM'">余额宝0元购合约中</el-tag>
                    <el-tag type='primary' v-if="scope.row.trade_status=='PAY_PENDING'">外卡支付付款确认中</el-tag>
                    <el-tag type='danger' v-if="scope.row.trade_status=='PAID_FORBID_CONSIGN'">禁止发货</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='同步时间' sortable="custom" prop='sync_time' align="center" :formatter="parseTime">
            </el-table-column>
        </el-table>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetWdtNotDeliveredOrderList } from "@/api/inventory";
import { GetShopByUser } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "tosendOrderList",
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
        from_date_time: parseTime(
          new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
        ),
        to_date_time:""
      }, //搜索条件
      list: [],
      shopList: []
    };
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
      GetWdtNotDeliveredOrderList(this.listQuery).then(response => {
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
      GetShopByUser({platform_type:'Tmall'}).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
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
    parseTime(row, column) {
      if (column.property == "created") return parseTime(row.created);
      if (column.property == "sync_time") return parseTime(row.sync_time);
    }
  }
};
//{"search":[{"type":"select","placeholder":"选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"datepicker","placeholder":"下单时间起","model":"from_date_time"},{"placeholder":"下单时间止","model":"to_date_time","type":"datepicker"}],"add":{"show":false,"link":""},"table":[{"label":"订单号","prop":"trade_no","content":"trade_no","type":"text"},{"prop":"shop_name","label":"店铺名","content":"shop_name","type":"text"},{"prop":"created","content":"created","type":"time","label":"下单时间"},{"prop":"src_tids","content":"src_tids","label":"原始订单号","type":"text"},{"label":"淘宝订单状态","prop":"status","content":"status","type":"tag","enum":[{"type":"primary","status_code":"WAIT_BUYER_PAY","status":"等待买家付款"},{"type":"primary","status_code":"WAIT_SELLER_SEND_GOODS","status":"等待卖家发货"},{"status_code":"SELLER_CONSIGNED_PART","type":"primary","status":"卖家部分发货"},{"status_code":"WAIT_BUYER_CONFIRM_GOODS","type":"primary","status":"等待买家确认收货"},{"status_code":"TRADE_BUYER_SIGNED","type":"primary","status":"买家已签收(货到付款专用)"},{"status_code":"TRADE_FINISHED","status":"交易成功","type":"success "},{"type":"info","status_code":"TRADE_CLOSED","status":"交易关闭"},{"status_code":"TRADE_CLOSED_BY_TAOBAO","type":"info","status":"交易被淘宝关闭"},{"status_code":"TRADE_NO_CREATE_PAY","type":"warning ","status":"没有创建外部交易(支付宝交易)"},{"status_code":"WAIT_PRE_AUTH_CONFIRM","type":"primary","status":"余额宝0元购合约中"},{"status_code":"PAY_PENDING","type":"primary","status":"外卡支付付款确认中"},{"status_code":"PAID_FORBID_CONSIGN","type":"danger","status":"禁止发货"}]},{"label":"同步时间","prop":"sync_time","content":"sync_time","type":"time"}],"name":"tosendOrderList","file":"inventory","pagesize":"20","port":"GetWdtNotDeliveredOrderList"}
</script>

