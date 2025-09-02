<template>
    <div class="app-container">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.accounting_type' filterable placeholder='会计科目' style="width: 200px;" class="filter-item">
                <el-option v-for="item in accounting_type" :key="item.name" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.is_receivable' filterable placeholder='收款类型' style="width: 200px;" class="filter-item">
                <el-option v-for="item in is_receivable" :key="item.name" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-date-picker type="date" placeholder='账单日期起' v-trim v-model='listQuery.from_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='账单日期止' v-trim v-model='listQuery.end_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-input placeholder='商品编号' v-trim v-model='listQuery.order_detail' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='合同号' v-trim v-model='listQuery.contract_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.status' filterable placeholder='状态' style="width: 200px;" class="filter-item">
                <el-option v-for="item in status" :key="item.name" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-input placeholder='结算单号' v-trim v-model='listQuery.settlement_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
            <el-table-column label='合同类型' sortable="custom" prop='contract_type_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.contract_type_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='订单号' sortable="custom" prop='external_order_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.external_order_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='合同号' sortable="custom" prop='external_contract_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.external_contract_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='会计科目' sortable="custom" prop='accounting_type_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.accounting_type_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='付款类型' sortable="custom" prop='is_receivable' align="center">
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
            <el-table-column label='金额' sortable="custom" prop='amount' align="right">
                <template slot-scope="scope">
                    <span>{{ number_format(scope.row.amount,4)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='币种' sortable="custom" prop='currency_code' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.currency_code}}</span>
                </template>
            </el-table-column>
            <el-table-column label='客商名' sortable="custom" prop='biz_customer_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.biz_customer_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='状态' sortable="custom" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.status=='0'">待确认</el-tag>
                    <el-tag type='success' v-if="scope.row.status=='1'">确认收入</el-tag>
                    <el-tag type='primary' v-if="scope.row.status=='2'">部分收款</el-tag>
                    <el-tag type='success' v-if="scope.row.status=='9'">结清</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='账单时间' sortable="custom" prop='accounting_time' align="left" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='结算号' sortable="custom" prop='settlement_no' align="left" width="180">
                <template slot-scope="scope">
                    <span>{{ scope.row.settlement_no}}</span>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
                    <span>相关账单</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { QueryBizReceivableList } from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, number_format } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "billingList",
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
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        from_time: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
        end_time: parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}"),
        is_receivable: -1,
        status: -1,
        accounting_type:-1
      }, //搜索条件
      list: [],
      activeTableRow: {},
      accounting_type: [
          
        { label: "会计科目(全部)", value: -1 },
        { label: "销售金额", value: 0 },
        { label: "运费邮资", value: 1 },
        { label: "税费", value: 2 },
        { label: "收款金额", value: 10 }
      ],
      is_receivable: [
        { label: "应付实付(全部)", value: -1 },
        { label: "应付", value: 1 },
        { label: "实付", value: 0 }
      ],
      status: [
        { label: "状态(全部)", value: -1 },
        { label: "待确认", value: 0 },
        { label: "确认收入", value: 1 },
        { label: "部分收款", value: 2 },
        { label: "结清", value: 9 }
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
      QueryBizReceivableList(this.listQuery).then(response => {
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
    parseTime(row, column) {
      if (column.property == "accounting_time")
        return parseTime(row.accounting_time);
    },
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

