<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.payler_code' clearable filterable placeholder='选择供应商' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in paylerList" :key="item.id" :label="item.name" :value="item.id">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.pay_type' clearable filterable placeholder='付款类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in pay_type" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.status' clearable filterable placeholder='状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.pay_project_code' clearable filterable placeholder='款项' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in pay_project_name" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-date-picker type="date" placeholder='交易时间起' v-trim v-model='listQuery.occurrenced_time_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='交易时间止' v-trim v-model='listQuery.occurrenced_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleClean">货款结清</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu"  @row-click="openMenu" style="width: 100%;" :height="height-summaryHeight" @selection-change="handleSelectionChange" :summary-method="getSummaries" :show-summary="summary" header-cell-class-name="headerstyle">
      <el-table-column type="selection" width="40" :selectable="selectable">
      </el-table-column>
      <el-table-column label='流水号' sortable="custom" width="150" prop='serial_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.serial_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='供应商' sortable="custom" width="180" prop='payler_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.payler_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='币种' sortable="custom" width="80" prop='currency_code' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.currency_code}}</span>
        </template>
      </el-table-column>
      <el-table-column label='款项' sortable="custom" width="100" prop='pay_project_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_project_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='应付' sortable="custom" width="100" prop='payable' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.payable}}</span>
        </template>
      </el-table-column>
      <el-table-column label='实付' sortable="custom" width="100" prop='paid' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.paid }}</span>
        </template>
      </el-table-column>
       <el-table-column label='交易单关联号' sortable="custom" width="120" prop='src_related_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.src_related_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label='交易单号' sortable="custom" prop='src_trade_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.src_trade_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='关联单号' sortable="custom" prop='src_tid' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.src_tid}}</span>
        </template>
      </el-table-column>
      <el-table-column label='交易时间' sortable="custom" width="130"  prop='occurrenced_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='凭证' width="80" sortable="custom" prop='file_url' align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.file_url" class="cp" @click="handleFile(scope.row)">  <svg-icon class-name="link" icon-class="link" /> 点击查看</span>
        </template>
      </el-table-column>
      <el-table-column label='结清单号' sortable="custom" prop='settlement_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.settlement_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' width="60" sortable="custom" prop='status' align="center">
        <template slot-scope="scope">
          <el-tag type='warning ' v-if="scope.row.status=='00'">未结</el-tag>
          <el-tag type='success ' v-if="scope.row.status=='10'">已结</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
        <div slot="menuList">
            <el-dropdown-item :disabled="activeTableRow.pay_project_code!=='PUR01'&&activeTableRow.status=='00'?false:true" size="mini" icon="el-icon-upload" @click.native="handleEdit(activeTableRow)">
                <span>上传凭证</span>
            </el-dropdown-item>
        </div>
    </Contextmenu>
    <el-dialog title="上传凭证" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="180px">
        <el-form-item label="打款金额" prop="paid">
          <el-input placeholder="请输入打款金额" v-trim v-model="formdata.paid">
          </el-input>
        </el-form-item>
        <el-form-item label="上传凭证" prop="file_url">
          <UploadFile :files="formdata.file_url" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.png,.jpg,.gif,.pdf'" :maxFiles="999" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input placeholder="请输入备注" v-trim v-model="formdata.remark">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>

    <el-dialog title="查看凭证" :visible.sync="dialogFormVisible1" :append-to-body="true" width="500px">
      <UploadFile :files="formdata.file_url" v-if="dialogFormVisible1" id="logo" :acceptedFiles="'.png,.jpg,.gif,.pdf'" :maxFiles="999" :disabled='true' :isAllow='false' @changeFile="changeFile"></UploadFile>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">取消</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  SupplierClearings4Finance,
  UploadBankSlip,
  SupplierClearingSettlement,
  ExportSupplierClearings
} from "@/api/finance";
import { GetSupplierList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "dealRealPay",
  components: { Pagination, UploadFile, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  computed: {
    rules: function() {
      const rules = {
        paid: [
          {
            required: true,
            message: "请填写打款金额",
            trigger: "blur"
          }
        ],
        file_url: [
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
      paylerList: [],
      pay_type: [{ label: "应付", value: 0 }, { label: "实付", value: 1 }],
      status: [{ label: "未结", value: "00" }, { label: "已结", value: "10" }],
      pay_project_name:[{ label: "采购货款", value: "PUR00" }, { label: "寄售货款", value: "PUR01" }],
      dialogFormVisible: false,
      dialogFormVisible1: false,
      formdata: {},
      multipleSelection: [],
      summary: false,
      summaryHeight: 0
    };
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
      SupplierClearings4Finance(this.listQuery).then(response => {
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
      GetSupplierList().then(response => {
        if (response.data.res_status_code == 0) {
          this.paylerList = response.data.res_content.data_list;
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
      if (column.property == "occurrenced_time")
        return parseTime(row.occurrenced_time);
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.formdata = Object.assign({}, item); // copy obj
    },
    changeFile(i) {
      this.$set(this.formdata, "file_url", i);
    },
    submitApply() {
      console.log(JSON.stringify(this.formdata));
      this.$refs["send"].validate(valid => {
        if (valid) {
          UploadBankSlip(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }
      });
    },
    selectable(row, index) {
      if (row.pay_project_code !== "PUR01") {
        if (row.status == "00") {
          if (this.multipleSelection.length > 0) {
            if (this.multipleSelection[0].payler_name == row.payler_name) {
              return true;
            } else {
              return false;
            }
          } else {
            return true;
          }
        } else {
          return false;
        }
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
     // 导出
    handleDownload(){
      ExportSupplierClearings(this.listQuery).then(res => {
        if(res.data.res_status_code == 0){
            window.open(res.data.res_content.urlPath);
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
    handleClean() {
      if (this.multipleSelection.length <= 0) {
        this.$message({
          type: "error",
          message: "请至少选中一条"
        });
        return false;
      }
      let serial_nos = [];
      this.multipleSelection.forEach(element => {
        serial_nos.push(element.serial_no);
      });
      SupplierClearingSettlement({ serial_nos: serial_nos.join(",") }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "操作成功"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    handleFile(item) {
      this.dialogFormVisible1 = true;
      this.formdata = Object.assign(item, {});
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
      values['payable'] = data.map(item => Number(item['payable']));
      values['paid'] = data.map(item => Number(item['paid']));
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '单页合计：';
          return;
        }
        switch (column.property) {
          case 'payable':
            sums[index] = this.sum(values['payable']);
            sums[index] = this.amountFormat(sums[index]);
            break;
        
          case 'paid':
            sums[index] = this.sum(values['paid']);
            sums[index] = this.amountFormat(sums[index]);
            break;

          default:
            sums[index] = "";
            break;
        }
      })
      return sums;
    },
    amountFormat
  }
};
//{"search":[{"type":"select","placeholder":"选择供应商","model":"payler_code","dataname":"","func":"GetSupplierList","label":"name","value":"id","format":"","data":"paylerList"},{"type":"datepicker","placeholder":"交易时间起","model":"occurrenced_time_from"},{"type":"datepicker","placeholder":"交易时间止","model":"occurrenced_time_to"}],"add":{"show":false,"link":""},"table":[{"label":"供应商","prop":"payler_name","content":"payler_name","type":"text"},{"prop":"currency_code","content":"currency_code","type":"text","label":"币种"},{"prop":"pay_project_code","content":"pay_project_code","type":"text","label":"款项"},{"prop":"payable","content":"payable","type":"text","label":"应付"},{"prop":"paid","content":"paid ","type":"text","label":"实付"},{"label":"交易单号","prop":"src_tid","content":"src_tid","type":"text"},{"prop":"occurrenced_time","content":"occurrenced_time","type":"time","label":"交易时间"},{"prop":"settlement_no","content":"settlement_no","type":"text","label":"结清单号"},{"prop":"status","content":"status","type":"tag","label":"状态","enum":[{"status_code":"00","status":"未结","type":"warning "},{"status_code":"10","status":"已结","type":"success "}]}],"name":"dealRealPay","file":"finance","pagesize":"50","port":"SupplierClearings4Finance"}
</script>

