<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.account_no' clearable filterable placeholder='账户号' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in accountList" :key="item.id" :label="item.shop_name" :value="item.agency_account_no">
        </el-option>
      </el-select>
      <el-date-picker type="year" placeholder='年' v-trim v-model='listQuery.year' value-format="yyyy" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="month" placeholder='月' v-trim v-model='listQuery.month' value-format="MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='结算类型' sortable="custom" prop='settlement_type' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.settlement_type=='agency_type20'">预付款</el-tag>
          <el-tag type='primary' v-else>先货后款</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='代发账号' sortable="custom" prop='shop_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='结算账期' sortable="custom" prop='settlement_period' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.settlement_period}}</span>
        </template>
      </el-table-column>
      <el-table-column label='开票时间' sortable="custom" prop='invoice_up_time' width="130" align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='开票信息' sortable="custom" prop='invoice_url' align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.invoice_url||scope.row.invoice_express">{{ scope.row.invoice_express}}</span>
          <span v-else>未开票</span>
        </template>
      </el-table-column>
      <el-table-column label='服务费发票' sortable="custom" prop='their_invoice_url' align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.their_invoice_url||scope.row.their_invoice_express">已开票</span>
          <span v-else>未开票</span>
        </template>
      </el-table-column>
      <el-table-column label='服务费' sortable="custom" prop='invoice_amount' align="center">
        <template slot-scope="scope">
          <span>{{scope.row.invoice_amount}}</span>
        </template>
      </el-table-column>
      <el-table-column label="开票类型" sortable="custom" prop="invoice_type" align="center" width="85">
        <template slot-scope="scope">
          <span v-if="scope.row.invoice_type=='10'">专票</span>
          <span v-if="scope.row.invoice_type=='20'">普票</span>
        </template>
      </el-table-column>
      <el-table-column label="开票税率" sortable="custom" prop="invoice_ratio" align="center" width="95">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_ratio }}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' sortable="custom" prop='status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.status=='0'">待确定</el-tag>
          <el-tag type='primary' v-if="scope.row.status=='99'">已确认</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='下载' sortable="custom" prop='settlement_url' align="center">
        <template slot-scope="scope">
          <a v-if="scope.row.settlement_url" target="view_window" :href="scope.row.settlement_url">
            <svg-icon class-name="link" icon-class="link" /> 点击下载</a>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="left" align="center" width="230" class-name="small-padding ">
        <template slot-scope="scope">
          <el-button v-if="scope.row.status=='99'" type="primary" size="mini" @click="handleUpload(scope.row)" icon="el-icon-edit">服务费发票</el-button>
          <el-button v-if="scope.row.status=='99'" type="primary" size="mini" @click="handleEdit(scope.row)" icon="el-icon-edit">开票</el-button>
          <el-button v-if="scope.row.status=='0'" type="primary" size="mini" @click="handleSure(scope.row)" icon="el-icon-check">确认</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog title="开票" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form ref="send" :rules="rules" label-position="right" label-width="180px">
        <el-form-item label="开票文件" prop="invoice_url">
          <UploadFile :files="formdata.invoice_url" id="logo" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="9999" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
        <el-form-item label="物流信息" prop="invoice_express">
          <el-input placeholder="请输入物流信息" v-trim v-model="formdata.invoice_express">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog title="服务费发票" :visible.sync="dialogFormVisible2" :append-to-body="true">
      <el-form ref="send" :rules="rules" label-position="right" label-width="180px">
        <el-form-item label="服务费发票" prop="their_invoice_url">
          <UploadFile :files="formdata.their_invoice_url" id="logo" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="9999" :disabled='true' @changeFile="changeFile2"></UploadFile>
        </el-form-item>
        <!-- <el-form-item label="物流信息" prop="their_invoice_express">
                    <el-input placeholder="请输入物流信息" v-trim v-model="formdata.their_invoice_express">
                    </el-input>
                </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAgencyShopListByUser,
  GetStatementListByCondition,
  UploadInvoice
} from "@/api/undertakes";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "billList",
  components: { Pagination, UploadFile },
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
      accountList: [],
      dialogFormVisible: false,
      dialogFormVisible2: false,
      formdata: {}
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  computed: {
    rules: function() {
      const rules = {};
      return rules;
    }
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetStatementListByCondition(this.listQuery).then(response => {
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
      GetAgencyShopListByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.accountList = response.data.res_content;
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
    handleEdit(row) {
      this.dialogFormVisible = true;
      this.formdata = Object.assign({}, row); // copy obj
    },
    handleUpload(row) {
      this.dialogFormVisible2 = true;
      this.formdata = Object.assign({}, row); // copy obj
    },
    changeFile(i) {
      this.formdata.invoice_url = i;
    },
    changeFile2(i) {
      this.formdata.their_invoice_url = i;
    },
    submitApply(formName) {
      //   this.$refs[formName].validate(valid => {
      //     if (valid) {
      UploadInvoice(this.formdata).then(response => {
        this.dialogFormVisible = false;
        this.dialogFormVisible2 = false;
        if (response.data.res_status_code == 0) {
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
      //     } else {
      //       console.log("error submit!!");
      //       return false;
      //     }
      //   });
    },
    handleSure(row) {
      row.process_remarks = "change_status";
      row.status = 99;
      UploadInvoice(row).then(response => {
        if (response.data.res_status_code == 0) {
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
    },
    parseTime(row, column) {
      if (column.property == "invoice_up_time")
        return parseTime(row.invoice_up_time);
    }
  }
};
//{"search":[{"type":"select","placeholder":"账户号","model":"account_no","dataname":"","func":"GetAgencyShopListByUser","label":"shop_name","value":"agency_account_no","format":"","data":"accountList"},{"type":"datepicker","model":"year","placeholder":"年"},{"type":"datepicker","placeholder":"月","model":"month"}],"add":{"show":false,"link":""},"table":[{"label":"结算类型","type":"tag","enum":[{"status_code":"agency_type20","status":"预付款","type":"primary"},{"type":"primary","status_code":"agency_type60","status":"先货后款"}],"prop":"settlement_type","content":"settlement_type"},{"label":"代发账号","type":"text","prop":"shop_name","content":"shop_name"},{"label":"结算账期","type":"text","prop":"settlement_period","content":"settlement_period"},{"label":"开票时间","type":"text"},{"label":"开票信息","type":"text","prop":"invoice_url","content":"invoice_url"},{"label":"状态","prop":"status","type":"tag","content":"status","enum":[{"type":"primary","status_code":"0","status":"待确定"},{"type":"primary","status_code":"99","status":"已确认"}]},{"prop":"settlement_url","content":"settlement_url","label":"下载","type":"text"}],"name":"billList","file":"undertakes","pagesize":"20","port":"GetStatementListByCondition"}
</script>

