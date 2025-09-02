<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-date-picker type="date" placeholder='时间' :clearable="false" v-trim v-model='listQuery.from_date_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='时间止' :clearable="false" v-trim v-model='listQuery.to_date_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleDownload">创建补单</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='淘宝订单号' sortable="custom" prop='tid' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.tid}}</span>
        </template>
      </el-table-column>
      <el-table-column label='订单状态' sortable="custom" prop='status' width="200" align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.status=='WAIT_BUYER_PAY'">等待买家付款</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='WAIT_SELLER_SEND_GOODS'">等待卖家发货</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='SELLER_CONSIGNED_PART'">卖家部分发货</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='WAIT_BUYER_CONFIRM_GOODS'">等待买家确认收货</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='TRADE_BUYER_SIGNED'">买家已签收(货到付款专用)</el-tag>
          <el-tag type='success ' v-if="scope.row.status=='TRADE_FINISHED'">交易成功</el-tag>
          <el-tag type='info' v-if="scope.row.status=='TRADE_CLOSED'">交易关闭</el-tag>
          <el-tag type='info' v-if="scope.row.status=='TRADE_CLOSED_BY_TAOBAO'">交易被淘宝关闭</el-tag>
          <el-tag type='warning ' v-if="scope.row.status=='TRADE_NO_CREATE_PAY'">没有创建外部交易(支付宝交易)</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='WAIT_PRE_AUTH_CONFIRM'">余额宝0元购合约中</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='PAY_PENDING'">外卡支付付款确认中</el-tag>
          <el-tag type='danger' v-if="scope.row.status=='PAID_FORBID_CONSIGN'">禁止发货</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='店铺' sortable="custom" prop='shop_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='用户网名' sortable="custom" prop='buyer_nick' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.buyer_nick}}</span>
        </template>
      </el-table-column>
      <el-table-column label='调整金额' sortable="custom" prop='adjust_fee' width="90" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.adjust_fee}}</span>
        </template>
      </el-table-column>
      <el-table-column label='总金额' sortable="custom" prop='total_fee' width="90" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.total_fee}}</span>
        </template>
      </el-table-column>
      <el-table-column label='邮费' sortable="custom" prop='post_fee' width="80" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.post_fee}}</span>
        </template>
      </el-table-column>
      <el-table-column label='支付金额' sortable="custom" prop='payment' width="90" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.payment}}</span>
        </template>
      </el-table-column>
      <el-table-column label='抵扣金额' sortable="custom" prop='discount_fee' width="90" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.discount_fee}}</span>
        </template>
      </el-table-column>
      <el-table-column label='支付时间' sortable="custom" prop='pay_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='下单时间' sortable="custom" prop='created' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='触发发货' sortable="custom" prop='trigger_delivery' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trigger_delivery}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetShopByUser } from "@/api/common";
import {
  GetWdtUnsyncOrderList,
  CreateWdtUnsyncOrderList
} from "@/api/inventory";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "dropOrderList",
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
          new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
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
      GetWdtUnsyncOrderList(this.listQuery).then(response => {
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
      GetShopByUser().then(response => {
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
    handleDownload() {
      CreateWdtUnsyncOrderList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            dangerouslyUseHTMLString: true,
            message:
              '<a href="#/mysql/taskList?t=123">创建成功，查看进度请点击此处前往任务列表</a>',
            showClose: true
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    parseTime(row, column) {
      if (column.property == "pay_time") return parseTime(row.pay_time);
      if (column.property == "created") return parseTime(row.created);
    }
  }
};
//{"search":[{"type":"select","placeholder":"选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"datepicker","placeholder":"时间","model":"from_date_time"},{"placeholder":"时间止","type":"datepicker","model":"to_date_time"}],"add":{"show":false,"link":""},"table":[{"label":"淘宝订单号","prop":"tid","content":"tid","type":"text"},{"label":"订单状态","prop":"status","content":"status","type":"tag","enum":[{"type":"primary","status_code":"WAIT_BUYER_PAY","status":"等待买家付款"},{"type":"primary","status_code":"WAIT_SELLER_SEND_GOODS","status":"等待卖家发货"},{"status_code":"SELLER_CONSIGNED_PART","type":"primary","status":"卖家部分发货"},{"status_code":"WAIT_BUYER_CONFIRM_GOODS","type":"primary","status":"等待买家确认收货"},{"status_code":"TRADE_BUYER_SIGNED","type":"primary","status":"买家已签收(货到付款专用)"},{"status_code":"TRADE_FINISHED","status":"交易成功","type":"success "},{"type":"info","status_code":"TRADE_CLOSED","status":"交易关闭"},{"status_code":"TRADE_CLOSED_BY_TAOBAO","type":"info","status":"交易被淘宝关闭"},{"status_code":"TRADE_NO_CREATE_PAY","type":"warning ","status":"没有创建外部交易(支付宝交易)"},{"status_code":"WAIT_PRE_AUTH_CONFIRM","type":"primary","status":"余额宝0元购合约中"},{"status_code":"PAY_PENDING","type":"primary","status":"外卡支付付款确认中"},{"status_code":"PAID_FORBID_CONSIGN","type":"danger","status":"禁止发货"}]},{"label":"店铺","prop":"shop_no","content":"shop_name","type":"text"},{"label":"用户网名","prop":"buyer_nick","content":"buyer_nick","type":"text"},{"prop":"adjust_fee","content":"adjust_fee","type":"text","label":"调整金额"},{"prop":"total_fee","content":"total_fee","label":"总金额","type":"text"},{"prop":"post_fee","content":"post_fee","type":"text","label":"邮费"},{"prop":"payment","content":"payment","type":"text","label":"支付金额"},{"prop":"discount_fee","content":"discount_fee","type":"text","label":"抵扣金额"},{"prop":"pay_time","content":"pay_time","type":"time","label":"支付时间"},{"label":"下单时间","prop":"created","type":"time","content":"created"},{"label":"触发发货","prop":"trigger_delivery","content":"trigger_delivery","type":"text"}],"name":"dropOrderList","file":"inventory","pagesize":"20","port":"GetWdtUnsycnOrderList"}
</script>

