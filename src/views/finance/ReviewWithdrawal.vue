<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.supplier_id' clearable filterable placeholder='供应商' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in supplierList" :key="item.id" :label="item.name" :value="item.id">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.currency_no' clearable filterable placeholder='币种' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in currencylist" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.status' filterable placeholder='状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height-summaryHeight" :summary-method="getSummaries" :show-summary="summary" header-cell-class-name="headerstyle">
      <el-table-column label='供应商' sortable="custom" prop='supplier_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.supplier_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请金额' sortable="custom" prop='amount' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.amount}}</span>
        </template>
      </el-table-column>
      <el-table-column label='币种' sortable="custom" prop='currency_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.currency_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' sortable="custom" prop='status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.status=='0'">审核中</el-tag>
          <el-tag type='success ' v-if="scope.row.status=='1'">已审核</el-tag>
          <el-tag type='warning ' v-if="scope.row.status=='2'">已驳回</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='开户行' sortable="custom" prop='bank_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.bank_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打款账户' sortable="custom" prop='account_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.account_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='查看凭证' sortable="custom" prop='bank_receipt_url' align="center">
        <template slot-scope="scope">
          <a v-if="scope.row.bank_receipt_url" target="view_window" :href="BASE_CDN_API+scope.row.bank_receipt_url">
            <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
        </template>
      </el-table-column>
      <el-table-column label='申请人' sortable="custom" prop='create_user_name' align="center">
      </el-table-column>
      <el-table-column label='申请时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='更新人' sortable="custom" prop='checker' align="center">
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.status=='0'" size="mini" icon="el-icon-check" @click.native="handleCheck(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status=='0'" size="mini" icon="el-icon-close" @click.native="handleReject(activeTableRow)">
          <span>驳回</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="审核备注" :visible.sync="dialogFormVisible" :rules="rules" :append-to-body="true" width="40%">
      <el-form ref="send" :model="formdata" label-position="left" :rules="rules" label-width="130px">
        <el-row>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="备注" prop="remark">
              <el-input type="textarea" placeholder="备注" v-trim v-model="formdata.remark">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog title="上传凭证" :visible.sync="dialogFormVisible1" :rules="rules1" :append-to-body="true" width="40%">
      <el-form ref="send" :model="formdata1" label-position="left" :rules="rules1" label-width="130px">
        <el-row>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="上传凭证" prop="bank_receipt_url">
              <UploadFile :files="formdata1.bank_receipt_url" v-if="dialogFormVisible1" id="logo" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="1" :disabled='true' @changeFile="changeFileName"></UploadFile>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">取消</el-button>
        <el-button type="primary" @click="submitApply1('send')">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetSupplierCashOutList, CashOutApplyAuditing } from "@/api/finance";
import { SupplierList, GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "reviewWithdrawal",
  components: { Pagination, UploadFile, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      BASE_CDN_API:process.env.BASE_CDN_API,
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        role: 1,
        status: -1
      }, //搜索条件
      list: [],
      supplierList: [],
      currencylist: [],
      status: [
        { label: "查看全部", value: -1 },
        { label: "审核中", value: 0 },
        { label: "已审核", value: 1 },
        { label: "已驳回", value: 2 }
      ],
      dialogFormVisible: false,
      dialogFormVisible1: false,
      formdata: {},
      formdata1: {},
      summary: false,
      summaryHeight: 0
    };
  },
  computed: {
    rules: function() {
      const rules = {
        remark: [
          {
            required: true,
            message: "请填写备注",
            trigger: "blur"
          }
        ]
      };
      return rules;
    },
    rules1: function() {
      const rules = {
        bank_receipt_url: [
          {
            required: true,
            message: "请上传凭证",
            trigger: "blur"
          }
        ]
      };
      return rules;
    }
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
      GetSupplierCashOutList(this.listQuery).then(response => {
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
    getInfo() {
      SupplierList().then(response => {
        if (response.data.res_status_code == 0) {
          this.supplierList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "currency" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencylist = response.data.res_content;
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
      if (column.property == "create_time") return parseTime(row.create_time);
    },
    handleCheck(item) {
      this.formdata1 = Object.assign({}, item);
      this.formdata1.status = 1;
      this.dialogFormVisible1 = true;
    },
    handleReject(item) {
      this.formdata = Object.assign({}, item);
      this.formdata.status = 2;
      this.dialogFormVisible = true;
    },
    submitApply(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var formdata = Object.assign({}, this.formdata);
          CashOutApplyAuditing(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    submitApply1(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var formdata = Object.assign({}, this.formdata1);
          CashOutApplyAuditing(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible1 = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    changeFileName(i) {
      this.$set(this.formdata1, "bank_receipt_url", i);
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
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
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["amount"] = data.map(item => Number(item["amount"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "单页合计：";
          return;
        }
        switch (column.property) {
          case "amount":
            sums[index] = this.sum(values["amount"]);
            sums[index] = this.amountFormat(sums[index]);
            break;

          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    amountFormat
  }
};
//{"search":[{"type":"select","placeholder":"供应商","model":"supplier_id","dataname":"","func":"SupplierList","label":"name","value":"id","format":"","data":"supplierList"},{"type":"select","placeholder":"币种","model":"currency_no","func":"GetBaseDataByCodetype","data":"currencylist","label":"name","value":"value"}],"add":{"show":false,"link":""},"table":[{"label":"供应商","prop":"supplier_name","content":"supplier_name","type":"text"},{"prop":"amount","content":"amount","type":"text","label":"申请金额"},{"prop":"currency_no","content":"currency_no","type":"text","label":"币种"},{"prop":"status","content":"status","type":"tag","label":"状态","enum":[{"status_code":"0","type":"primary","status":"审核中"},{"type":"success ","status_code":"1","status":"已审核"}]},{"label":"创建时间","prop":"create_time","content":"create_time","type":"time"}],"name":"reviewWithdrawal","file":"finance","pagesize":"50","port":"GetSupplierCashOutList"}
</script>

