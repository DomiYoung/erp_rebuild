<template>
    <div>
        <el-alert style="margin:0 0 10px 0;" title="注意：每月请先维护当月财务结算汇率" type="success" effect="dark">
        </el-alert>
        <div class="filter-container">
            <el-date-picker type="month" placeholder='选择时间' v-trim v-model='listQuery.exchange_date' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button type="primary" class="filter-item" @click="handleExcelImport">导入</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu"  @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='币种' sortable="custom" prop='currency_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.currency_code}}</span>
                </template>
            </el-table-column>
            <el-table-column label='兑换日期' sortable="custom" prop='exchange_date' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='汇率' sortable="custom" prop='rate' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.rate}}</span>
                </template>
            </el-table-column>
            <el-table-column label='财务汇率' sortable="custom" prop='financial_ex_rate' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.financial_ex_rate}}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='创建人' sortable="custom" prop='create_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='更新人' sortable="custom" prop='update_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_user_name}}</span>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu" :offsetY="80">
              <div slot="menuList">
                  <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
                      <span>编辑</span>
                  </el-dropdown-item> 
              </div>
        </Contextmenu>
        <el-dialog title="编辑" :visible.sync="dialogFormVisible" :append-to-body="true">
            <el-form ref="send" :model="formdata" label-position="left" label-width="180px">
                <el-form-item label="财务汇率" prop="financial_ex_rate">
                    <el-input type="number" placeholder="请输入财务汇率" v-trim v-model="formdata.financial_ex_rate">
                    </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply()">确认</el-button>
            </div>
        </el-dialog>
        <!-- 导入 -->
        <el-dialog title="导入" :visible.sync="dialogUploadVisible" :append-to-body="true">
          <el-form ref="sendUpload" :model="formdataUpload" :rules="formRulesUpload" label-position="left" label-width="180px">
            <el-form-item label="下载模板">
              <a target="view_window" :href="exampleFile">
                <i class="el-icon-document"></i>下载模板</a>
            </el-form-item>
            <el-form-item label="兑换时间" prop="exchange_date">
              <el-date-picker type="date" placeholder='兑换时间' v-trim v-model='formdataUpload.exchange_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>  
            </el-form-item>
            <el-form-item label="上传文件" prop="nc_import_file">
              <UploadFile :files="formdataUpload.nc_import_file" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogUploadVisible = false">取消</el-button>
            <el-button type="primary" :loading="uploadFlag" @click="submitFile()">确认</el-button>
          </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetFinancialExRateList, SaveFinancialExRate, ImportSaveFinancialExRate} from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "taxRateList",
  components: { Pagination,Contextmenu,UploadFile },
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
        direction: "",
        exchange_date: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        )
      }, //搜索条件
      list: [],
      dialogFormVisible: false,
      formdata: {},
      dialogUploadVisible:false,// 导入
      formdataUpload:{
        nc_import_file:'',
        exchange_date:'', 
      },
      formRulesUpload:{
        nc_import_file: [{ required: true, message: '请上传文件', trigger: 'change' }],
        exchange_date:[{ required: true, message: '请选择兑换时间', trigger: 'change' }],         
      },
      exampleFile:process.env.BASE_Download_API+"Templates/NC汇率导入模板.xlsx",
      uploadFlag:false, // 上传保存防多次点击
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
    // 导入
    handleExcelImport(){
      this.dialogUploadVisible = true;
      this.$set(this.formdataUpload, 'nc_import_file', '');
    },
    changeFile(i) {
      this.formdataUpload.nc_import_file = i;
    },
    // 确认按钮
    submitFile(){
      this.$refs["sendUpload"].validate(valid => {
        if(valid) {
          this.uploadFlag = true;
          ImportSaveFinancialExRate(this.formdataUpload).then(response => {
            this.uploadFlag = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功"
              });
              this.getList();
              this.dialogUploadVisible = false;
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }else {
          return false
        }
      })
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      GetFinancialExRateList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
          this.total = response.data.res_content.length;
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
    parseTime(row, column) {
      if (column.property == "exchange_date")
        return parseTime(row.exchange_date);
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.formdata = Object.assign({}, item); // copy obj
    },
    submitApply() {
      SaveFinancialExRate(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "修改成功"
          });
          this.dialogFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
        this.$refs.menu.openMenu(row, column, event);
        this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"datepicker","placeholder":"选择时间","model":"exchange_date"}],"add":{"show":false,"link":""},"table":[{"prop":"currency_code","content":"currency_code","type":"text","label":"币种"},{"prop":"exchange_date","label":"兑换日期","content":"exchange_date","type":"time"},{"prop":"rate","content":"rate","type":"text","label":"汇率"},{"prop":"financial_ex_rate","content":"financial_ex_rate","type":"text","label":"财务汇率"},{"prop":"create_time","content":"create_time","type":"time","label":"创建时间"},{"prop":"create_user_name","content":"create_user_name","type":"text","label":"创建人"},{"label":"更新时间","prop":"update_time","content":"update_time","type":"time"},{"prop":"update_user_name","content":"update_user_name","type":"text","label":"更新人"}],"name":"taxRateList","file":"finance","pagesize":"50","port":"GetFinancialExRateList"}
</script>

