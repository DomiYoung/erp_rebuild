<template>
    <div class="app-container">
        <div class="filter-container">
            <el-date-picker type="month" placeholder='月份' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.statement_confirm_status' clearable filterable placeholder='账单确认状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in statementList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.invoice_status' clearable filterable placeholder='开票状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in invoiceList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.supplier_id' clearable filterable placeholder='选择供应商' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in paylerList" :key="item.id" :label="item.name" :value="item.id">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :summary-method="getSummaries" :show-summary="summary" :height="height-summaryHeight" header-cell-class-name="headerstyle">
            <el-table-column label='月份' sortable="custom" prop='month' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.month }}</span>
                </template>
            </el-table-column>
            <el-table-column label='供应商' sortable="custom" width="230" prop='supplier_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.supplier_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='币种' sortable="custom" prop='currency_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.currency_code }}</span>
                </template>
            </el-table-column>
            <el-table-column label='账单金额' sortable="custom" prop='statement_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.statement_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='账单确认状态' sortable="custom" prop='statement_confirm_status' align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.statement_confirm_status == 'N'||!scope.row.statement_confirm_status" type="danger">未确认</el-tag>
                    <el-tag v-if="scope.row.statement_confirm_status == 'Y'" type="success">已确认</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='确认时间' sortable="custom" prop='confirm_time' align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.confirm_time">{{ parseTime(scope.row.confirm_time) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='发票状态' sortable="custom" prop='invoice_status' align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.invoice_status == 'N'||!scope.row.invoice_status" type="danger">未开票</el-tag>
                    <el-tag v-if="scope.row.invoice_status == 'Y'" type="success">已开票</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='发票日期' sortable="custom" prop='invoice_date' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.invoice_date }}</span>
                </template>
            </el-table-column>
            <el-table-column label='发票号' sortable="custom" width="300" prop=' invoice_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.invoice_no }}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item :disabled="activeTableRow.invoice_status == 'N' || !activeTableRow.invoice_status" size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
                    <span>填写发票号</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleDetail(activeTableRow)">
                    <span>对账单明细</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleView(activeTableRow)">
                    <span>查看账单</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <!-- 填写发票号码 -->
        <el-dialog title="填写发票号" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
            <el-form ref="send" :model="formdata" :rules="rules" label-position="right" label-width="120px">
                <el-form-item label="发票号码" prop="invoice_no">
                    <el-input type="text" clearable filterable placeholder="请输入发票号码" v-trim v-model="formdata.invoice_no">
                    </el-input>
                </el-form-item>
                <el-form-item label="发票日期" prop="invoice_date">
                    <el-date-picker v-trim v-model="formdata.invoice_date" filterable type="date" value-format="yyyy-MM-dd" placeholder="请选择发票日期">
                    </el-date-picker>
                </el-form-item>
                <div class="warning">
                    <p class="con">
                        注：若有多个发票号，请以英文分号 (;) 分割填写！
                    </p>
                </div>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSure">保存</el-button>
            </div>
        </el-dialog>
        <el-dialog title="对账单明细" v-if="dialogFormVisibleDetail" :visible.sync="dialogFormVisibleDetail" :append-to-body="true" width="75%">
            <StatementDetail :month="activeTableRow.month" :supplier_id="activeTableRow.supplier_id" />
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleDetail = false">关闭</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import {
  SupplierMonthlyStatementList,
  ExportStatementDetail,
  SupplierConfirmInvoice
} from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import { SupplierList } from "@/api/common";
import StatementDetail from "./components/StatementDetail";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "supplierMonthState",
  components: { Pagination, Contextmenu, StatementDetail },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.getList();
    this.getInfo();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      statementList: [
        {
          label: "未确认",
          value: "N"
        },
        {
          label: "已确认",
          value: "Y"
        }
      ], // 账单确认状态
      invoiceList: [
        {
          label: "未开票",
          value: "N"
        },
        {
          label: "已开票",
          value: "Y"
        }
      ], // 开票状态
      paylerList: [], // 供应商option列表
      dialogFormVisible: false,
      formdata: {
        id: null,
        invoice_no: "", // 发票号码
        invoice_date: "" // 发票日期
      },
      rules: {
        invoice_no: [
          { required: true, message: "请输入发票号码", trigger: "blur" }
        ],
        invoice_date: [
          { required: true, message: "请输入发票日期", trigger: "change" }
        ]
      },
      dialogFormVisibleDetail: false, // 对账单明细
      summary: false,
      summaryHeight: 0
    };
  },
  methods: {
    parseTime,
    amountFormat,
    getInfo() {
      SupplierList().then(response => {
        if (response.data.res_status_code == 0) {
          this.paylerList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getList() {
      this.listLoading = true;
      SupplierMonthlyStatementList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 排序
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
    // 填写发票号
    handleEdit(row) {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["send"].resetFields();
        this.formdata.id = row.id;
      });
    },
    // 保存填写得发票
    handleSure() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          SupplierConfirmInvoice({
            ...this.formdata
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功！"
              });
              this.getList();
            } else {
              return this.$message({
                type: "error",
                message: res.data.message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // 查看账单(下载)
    handleView(row) {
      let month = row.month;
      let supplier_id = row.supplier_id;
      ExportStatementDetail({
        month,
        supplier_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 对账单明细
    handleDetail(row) {
      this.dialogFormVisibleDetail = true;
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
    // 单页合计金额
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["statement_amount"] = data.map(item =>
        Number(item["statement_amount"])
      );
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "单页合计：";
          return;
        }
        switch (column.property) {
          case "statement_amount":
            sums[index] = this.sum(values["statement_amount"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    // 右击菜单
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
</script>
<style scoped>
.warning {
  background-color: #fdf6ec;
  color: #e6a23c;
  padding: 4px 16px;
  box-sizing: border-box;
  border-radius: 4px;
}
.warning .con {
  line-height: 20px;
}
</style>