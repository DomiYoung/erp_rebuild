<template>
    <div class="app-container" v-loading="listLoading">
        <el-card class="box-card">
            <div slot="header" class="clearfix">
                <span>账单信息</span>
            </div>
            <el-table :key="1" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
                <el-table-column label='合同类型' prop='contract_type_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.contract_type_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='订单号' prop='external_order_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.external_order_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='合同号' prop='external_contract_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.external_contract_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='会计科目' prop='accounting_type_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.accounting_type_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='付款类型' prop='is_receivable' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.is_receivable=='1'">应付</el-tag>
                        <el-tag type='success' v-if="scope.row.is_receivable=='0'">实付</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='商品编号' sortable="custom" prop='order_detail' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.order_detail}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='金额' prop='amount' align="right">
                    <template slot-scope="scope">
                        <span>{{ number_format(scope.row.amount,4)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='币种' prop='currency_code' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.currency_code}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='客商名' prop='biz_customer_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.biz_customer_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='状态' prop='status' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.status=='0'">待确认</el-tag>
                        <el-tag type='success' v-if="scope.row.status=='1'">确认收入</el-tag>
                        <el-tag type='primary' v-if="scope.row.status=='2'">部分收款</el-tag>
                        <el-tag type='success' v-if="scope.row.status=='9'">结清</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='账单时间' prop='accounting_time' align="left">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.accounting_time)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='结算号' prop='settlement_no' align="left" width="170">
                    <template slot-scope="scope">
                        <span>{{ scope.row.settlement_no}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>
        <el-card class="box-card" style="margin:10px 0 0 0;">
            <div slot="header" class="clearfix">
                <span>收款信息</span>
            </div>
            <el-table :key="2" ref="table" :data="list1" border fit stripe highlight-current-row style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
                <el-table-column label='平台流水号' prop='accounting_seq' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.accounting_seq}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='原单号' prop='order_id' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.order_id}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='付款描述' prop='product_desc' align="left" width="450">
                    <template slot-scope="scope">
                        <span>{{ scope.row.product_desc}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='财务类型' prop='transaction_category' align="left" width="80">
                    <template slot-scope="scope">
                        <span>{{ scope.row.transaction_category}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='借记金额' prop='debit_amount' align="right" width="100">
                    <template slot-scope="scope">
                        <span>{{ number_format(scope.row.debit_amount,4)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='贷记金额' prop='credit_amount' align="right" width="100">
                    <template slot-scope="scope">
                        <span>{{ number_format(scope.row.credit_amount,4)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='支付时间' prop='payment_date_time' align="left">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.payment_date_time)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='支付账户' prop='payment_account' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.payment_account}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='类型' prop='transaction_type' align="left" width="80">
                    <template slot-scope="scope">
                        <span>{{ scope.row.transaction_type}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='店铺号' prop='shop_no' align="left" width="60">
                    <template slot-scope="scope">
                        <span>{{ scope.row.shop_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='店铺名' prop='shop_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.shop_name}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>
        <el-card class="box-card" style="margin:10px 0 0 0;">
            <div slot="header" class="clearfix">
                <span>退款信息</span>
            </div>
            <el-table :key="3" ref="table" :data="list2" border fit stripe highlight-current-row style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
                <el-table-column label='退款单号' prop='refund_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.refund_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='交易号' prop='trade_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.trade_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='合同号' prop='tid' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.tid}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='退款金额' prop='actual_refund_amount' align="right" width="300">
                    <template slot-scope="scope">
                        <span>{{ number_format(scope.row.actual_refund_amount,4)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='退款时间' prop='refund_time' align="left">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.refund_time)}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>
        <div class="detail_bottom">
            <el-col :span="24" class="pd20_0 flex_center_center">
                <back :t="parent_t" link="billingList" />
            </el-col>
        </div>
    </div>
</template>
<script>
import {
  QueryBizReceivableDetail,
  QueryBizAlipayDetail,
  QueryBizRefundDetail
} from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, number_format } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Back from "@/components/Back";
export default {
  name: "billingDetail",
  components: { Pagination, Contextmenu, Back },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      id: this.$route.query.id,
      parent_t: this.$route.query.id,
      total: 0,
      listLoading: true, //加载loading
      list: [],
      list1: [],
      list2: []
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
      QueryBizReceivableDetail({ external_contract_no: this.id }).then(
        response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
      QueryBizAlipayDetail({ external_contract_no: this.id }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list1 = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      QueryBizRefundDetail({ external_contract_no: this.id }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list2 = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {},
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
    parseTime,
    handleLink(row) {
      this.$router.push({
        name: "billingDetail",
        query: {
          id: row.external_contract_no,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      });
    },
    number_format
  }
};
//{"search":[{"type":"input","placeholder":"会计科目","model":"accounting_type"},{"type":"input","placeholder":"收款类型","model":"is_receivable","data":""},{"type":"datepicker","placeholder":"账单日期起","model":"from_time"},{"type":"datepicker","placeholder":"账单日期止","model":"end_time"},{"type":"input","placeholder":"商品编号","model":"order_detail"},{"type":"input","placeholder":"原始单号","model":"contract_no"},{"type":"input","placeholder":"状态","model":"status"},{"type":"input","placeholder":"结算单号","model":"settlement_no"}],"add":{"show":false,"link":""},"table":[{"prop":"contract_type_name","content":"contract_type_name","type":"text","label":"合同类型"},{"label":"订单号","prop":"external_order_no","content":"external_order_no","type":"text"},{"prop":"external_contract_no","content":"external_contract_no","type":"text","label":"合同号"},{"label":"账单类型","prop":"accounting_type_name","content":"accounting_type_name","type":"text"},{"label":"付款类型","prop":"is_receivable","content":"is_receivable","type":"tag","enum":[{"type":"primary","status_code":"1","status":"应付"},{"type":"success","status_code":"0","status":"实付"}]},{"label":"金额","prop":"amount","content":"amount","type":"text"},{"prop":"currency_code","content":"currency_code","type":"text","label":"币种"},{"prop":"biz_customer_name","label":"客商名","content":"biz_customer_name","type":"text"},{"prop":"status","content":"status","type":"tag","label":"状态","enum":[{"type":"primary","status_code":"0","status":"待确认"},{"type":"success","status_code":"1","status":"确认收入"},{"type":"primary","status_code":"2","status":"部分收款"},{"status_code":"9","type":"success","status":"结清"}]},{"prop":"accounting_time","content":"accounting_time","label":"账单时间","type":"time"},{"label":"结算号","prop":"settlement_no","content":"settlement_no","type":"text"}],"name":"billingList","file":"systemOperation","pagesize":"50","port":"QueryBizReceivableList","iscontextmenu":true,"isCustomize":false}
</script>

