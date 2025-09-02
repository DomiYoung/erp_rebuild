<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='编号' v-trim v-model='listQuery.record_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.agency_account_no' clearable placeholder='账户号' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in agencyList" :key="item.account_no" :label="item.account_name" :value="item.account_no">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.expense_type' clearable placeholder='费用类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.charge_off' clearable placeholder='是否冲销' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in charge_off" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='外部单号' v-trim v-model='listQuery.out_order_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.status' clearable placeholder='状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-date-picker type="date" placeholder='创建时间' v-trim v-model='listQuery.create_date_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='结束日期' v-trim v-model='listQuery.create_date_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleOffset">
        <svg-icon style="margin:0 10px 0 0" class-name="offset" icon-class="offset" />冲销</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu"  @row-click="openMenu" @selection-change="handleSelectionChange" style="width: 100%;" :height="height-20-summaryHeight" :summary-method="getSummaries" :show-summary="summary" header-cell-class-name="headerstyle">
      <el-table-column type="selection" width="50" :selectable="selectable">
      </el-table-column>
      <el-table-column label='编号' sortable="custom" prop='record_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.record_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='账户名' sortable="custom" prop='account_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.account_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='账户号' sortable="custom" prop='agency_account_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.agency_account_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='费用类型' sortable="custom" prop='expense_type' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.expense_type_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='外部单号' sortable="custom" prop='out_order_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.out_order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='金额' width="80" sortable="custom" prop='amount' align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.amount)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='原单号' sortable="custom" prop='orginal_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.orginal_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' width="80" sortable="custom" prop='status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.status=='00'">待审批</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='10'">已审批</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='冲销' width="60" sortable="custom" prop='charge_off' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.charge_off=='1'">是</el-tag>
          <el-tag type='primary' v-if="scope.row.charge_off=='0'">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='凭证' sortable="custom" prop='voucher_file_url' align="center">
        <template slot-scope="scope">
          <a v-if="scope.row.voucher_file_url" target="view_window" :href="scope.row.voucher_file_url">
            <svg-icon class-name="link" icon-class="link" />点击查看</a>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建人' sortable="custom" prop='create_user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='更新人' sortable="custom" prop='update_user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item :disabled="activeTableRow.can_edit=='1'?false:true" size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
                    <span>编辑</span>
                </el-dropdown-item>
                <el-dropdown-item :disabled="activeTableRow.can_approval=='1'?false:true" size="mini" icon="el-icon-edit-outline" @click.native="handleApproval(activeTableRow)">
                    <span>审批</span>
                </el-dropdown-item>  
                <el-dropdown-item :disabled="activeTableRow.can_edit=='1'?false:true" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
                    <span>删除</span>
                </el-dropdown-item>   
            </div>
    </Contextmenu>
    <el-dialog :title="edit=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="账户" prop="agency_account_no">
          <el-select v-trim v-model='formdata.agency_account_no' filterable :disabled="edit=='edit'?true:false" clearable placeholder='账户号' style="width: 100%;">
            <el-option v-for="item in agencyList" :key="item.account_no" :label="item.account_name" :value="item.account_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="费用类型" prop="expense_type">
          <el-select v-trim v-model='formdata.expense_type' clearable placeholder='费用类型' style="width: 100%;">
            <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="金额" prop="amount">
          <el-input type="number" placeholder="金额" v-trim v-model="formdata.amount ">
          </el-input>
        </el-form-item>
        <el-form-item label="外部单号" prop="out_order_no">
          <el-input type="text" placeholder="外部单号" v-trim v-model="formdata.out_order_no ">
          </el-input>
        </el-form-item>
        <el-form-item label="上传凭证" prop="voucher_file_url">
          <UploadFile :files="formdata.voucher_file_url" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.png,.jpg,.pdf'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input type="textarea" placeholder="备注" v-trim v-model="formdata.remark">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm('send')">确定</el-button>
      </div>
    </el-dialog>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAgencyAccountList,
  QueryAdvancedExpenseType,
  QueryExpenseRecord,
  AddExpenseRecord,
  DeleteExpenseRecord,
  UpdateExpenseRecord,
  ApprovalExpenseRecord,
  WriteOffExpenseRecord
} from "@/api/warehouse";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "disbursement",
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
      agencyList: [],
      typeList: [],
      edit: "create",
      dialogFormVisible: false,
      formdata: {},
      charge_off: [{ label: "是", value: 1 }, { label: "否", value: 0 }],
      status: [
        { label: "待审批", value: "00" },
        { label: "已审批", value: "10" }
      ],
      summary: false,
      summaryHeight: 0
    };
  },
  computed: {
    rules: function() {
      const rules = {
        agency_account_no: [
          {
            required: true,
            message: "请选择账户",
            trigger: "change"
          }
        ],
        expense_type: [
          {
            required: true,
            message: "请选择费用类型",
            trigger: "change"
          }
        ],
        amount: [
          {
            required: true,
            message: "请填写金额",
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
      QueryExpenseRecord(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight=1;
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetAgencyAccountList().then(response => {
        if (response.data.res_status_code == 0) {
          this.agencyList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      QueryAdvancedExpenseType().then(response => {
        if (response.data.res_status_code == 0) {
          this.typeList = response.data.res_content;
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
    // 新增
    handleAdd() {
      this.dialogFormVisible = true;
      this.edit = "create";
      this.formdata = Object.assign({}, {}); // copy obj
      this.$refs["send"].resetFields();
      if (this.listQuery.agency_account_no) {
        this.$set(
          this.formdata,
          "agency_account_no",
          this.listQuery.agency_account_no
        );
      }
      if (this.listQuery.expense_type) {
        this.$set(this.formdata, "expense_type", this.listQuery.expense_type);
      }
      this.$set(this.formdata, "orginal_no", "");
    },
    // 编辑
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.edit = "edit";
      this.formdata = Object.assign({}, item); // copy obj
      this.$refs["send"].resetFields();
    },
    handleApproval(item) {
      this.formdata = Object.assign({}, item); // copy obj
      this.$confirm("确认审批?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          ApprovalExpenseRecord(this.formdata).then(response => {
            this.dialogFormVisible = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "审批成功"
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
            message: "已取消"
          });
        });
    },
    handleDelete(item) {
      this.formdata = Object.assign({}, item); // copy obj
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteExpenseRecord(this.formdata).then(response => {
            this.dialogFormVisible = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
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
            message: "已取消"
          });
        });
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleOffset() {
      let ids = [];
      this.multipleSelection.forEach(element => {
        ids.push(element.id);
      });
      WriteOffExpenseRecord({ ids: ids.join(",") }).then(response => {
        this.dialogFormVisible = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "冲销成功"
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
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          if (this.edit == "create") {
            AddExpenseRecord(this.formdata).then(response => {
              this.dialogFormVisible = false;
              if (response.data.res_status_code == 0) {
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          } else {
            UpdateExpenseRecord(this.formdata).then(response => {
              this.dialogFormVisible = false;
              if (response.data.res_status_code == 0) {
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }
        }
      });
    },
    selectable(row, index) {
      if (row.charge_off == "0" && row.status == "10") {
        return true;
      } else {
        return false;
      }
    },

    changeFile(i) {
      this.formdata.voucher_file_url = i;
    },
    parseTime(row, column) {
      if (column.property == "create_time") return parseTime(row.create_time);
    },
    amountFormat,
    openMenu(row, column, event) {
        this.$refs.menu.openMenu(row, column, event);
        this.activeTableRow = row;
    },
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      const values = data.map(item => Number(item['amount']));
      columns.forEach((column, index) => {
        if(index === 0) return
        if (index === 1) {
          sums[index] = '单页合计：';
          return;
        }
        if(column.property === 'amount') {
          if(!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return prev + curr;
              } else {
                return prev;
              }
            }, 0);
            sums[index] = this.amountFormat(sums[index]);
          }else {
            sums[index] = "";
          }
        }
      })
      return sums;
    }
  }
};
//{"search":[{"type":"input","placeholder":"记录号","model":"record_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"账户号","model":"agency_account_no","data":"agencyList","func":"GetAgencyAccountList","label":"account_name","value":"account_no"},{"type":"select","placeholder":"费用类型","data":"typeList","func":"QueryAdvancedExpenseType","model":"expense_type","value":"value","label":"name"},{"type":"input","placeholder":"外部单号","model":"out_order_no"},{"type":"datepicker","placeholder":"创建时间","model":"create_date_from"},{"type":"datepicker","placeholder":"结束日期","model":"create_date_to"}],"add":{"show":true,"link":""},"table":[{"label":"记录号","type":"text","prop":"record_no","content":"record_no"},{"label":"账户名","type":"text","prop":"account_name","content":"account_name"},{"label":"账户号","type":"text","prop":"agency_account_no","content":"agency_account_no"},{"label":"费用类型","type":"text","prop":"expense_type","content":"expense_type"},{"label":"外部单号","type":"text","prop":"out_order_no","content":"out_order_no"},{"label":"金额","type":"text","prop":"amount","content":"amount"},{"label":"原单号","type":"text","prop":"orginal_no","content":"orginal_no"},{"label":"状态","type":"tag","enum":[{"type":"primary","status_code":"00","status":"初始"},{"type":"primary","status_code":"10","status":"已审批"},{"type":"success ","status_code":"20","status":"已结算"}],"prop":"status","content":"status"},{"label":"冲销","type":"tag","enum":[{"type":"primary","status_code":"1","status":"冲销"},{"type":"primary","status_code":"0","status":"正常费用"}],"prop":"charge_off","content":"charge_off"},{"label":"备注","type":"text","prop":"remark","content":"remark"},{"label":"创建时间","type":"time","prop":"create_time","content":"create_time"}],"name":"disbursement","file":"warehouse","pagesize":"20","port":"QueryExpenseRecord"}
</script>

