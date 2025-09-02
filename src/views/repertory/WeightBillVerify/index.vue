<template>
  <!-- 账单重量核验 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="month" placeholder='请选择账期' v-trim v-model='listQuery.process_month' value-format="yyyy-MM"
        class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.warehouse_no' filterable clearable placeholder='请选择发货仓库' style="width: 200px;" class="filter-item">
        <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.logistics_name' filterable clearable placeholder='请选择结算承运商' style="width: 200px;" class="filter-item">
        <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.create_user_id' filterable clearable placeholder='请选择创建人' style="width: 200px;" class="filter-item">
        <el-option v-for="item in createUserList" :key="item.create_user_id" :label="item.create_user_name" :value="item.create_user_id"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.status' filterable clearable placeholder='请选择状态' style="width: 200px;" class="filter-item">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.verify_result' filterable clearable placeholder='请选择类型' style="width: 200px;" class="filter-item">
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">导入</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" style="width: 100%;" header-cell-class-name="headerstyle">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='status'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag type="warning" v-if="scope.row.status==0">核验中</el-tag>
            <el-tag type="danger" v-if="scope.row.status==1">核验失败</el-tag>
            <el-tag type='success' v-if="scope.row.status==2">核验完成</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='bill_num'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.bill_num,0) }}</span>
          </template>  
        </el-table-column>  
        <el-table-column v-else-if="item.field_code=='bill_amount'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.bill_amount,2) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='abnormal_bill_num'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.abnormal_bill_num,0) }}</span>
          </template>  
        </el-table-column>
        <el-table-column v-else :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code]}}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleExport(activeTableRow)">
          <span>导出</span>
        </el-dropdown-item>
      </div>  
    </Contextmenu>
    <!-- 导入 -->
    <el-dialog title="承运商账单导入" :visible.sync="dialogUploadVisible" :append-to-body="true" width="500px" :close-on-click-modal="false">
      <el-form ref="send" :model="origin_order" :rules="formRules" label-position="right" label-width="100px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="发货仓库" prop="warehouse_no">
          <el-select v-trim v-model='origin_order.warehouse_no' filterable placeholder='请选择发货仓库' style="width: 200px;">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="结算承运商" prop="logistics_name">
          <el-select v-trim v-model='origin_order.logistics_name' filterable placeholder='请选择结算承运商' style="width: 200px;">
            <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="账期" prop="process_month">
          <el-date-picker type="month" placeholder='请选择账期' v-trim v-model='origin_order.process_month' value-format="yyyy-MM"
            class="filter-item" style="width: 200px;"></el-date-picker>
        </el-form-item>
        <el-form-item label="导入账单" prop="file_path">
          <UploadFile :files="origin_order.file_path" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitFile()">导入</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { getWarehouseList, getLogisticList } from "@/api/repertory/utils";
import Api from "@/api/repertory/weightBillVerify";
import waves from "@/directive/waves"; // Waves directive
import UploadFile from "@/components/UploadFile";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import { parseTime } from "@/utils/index";
import { number_format } from "@/utils/index";
export default {
  name: "weightBillVerify",
  components: { Pagination, UploadFile, Contextmenu, HeaderContextmenu },
  directives: { waves },
  data() {
    return {
      total:0,
      tableKey:0,
      listQuery: {
        process_month: parseTime(new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),"{y}-{m}"),
        warehouse_no:"",
        logistics_name:"",
        create_user_id:"",
        page_size: 50,
        page_no: 1,
      },
      exampleFile: process.env.BASE_Download_API + "Templates/账单导入模板.xlsx",
      listLoading:false,
      warehouseList:[],
      logisticList:[],
      createUserList:[],
      list:[],
      field_conf:{},
      activeTableRow:{},
      dialogUploadVisible:false,
      origin_order:{
        process_month:"",
        warehouse_no:"",
        logistics_name:"",
        file_path:""
      },
      btnLoading:false,
      formRules:{
        warehouse_no:[{ required: true, message: "请选择发货仓库", trigger: "change" }],
        logistics_name:[{ required: true, message: "请选择结算承运商", trigger: "change" }],
        process_month:[{ required: true, message: "请选择账期", trigger: "change" }],
        file_path:[{ required: true, message: "请上传文件", trigger: "change" }],
      },
      statusList:[
        {value:0,name:'核验中'},
        {value:1,name:'核验失败'},
        {value:2,name:'核验完成'},
      ],
      typeList:[
        {value:1,name:'异常'},
        {value:2,name:'正常'}
      ],
    }
  },
  created() {
    this.getInfo();
    this.getList();
  },
  methods:{
    number_format,
    parseTime,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data;
      });
      getLogisticList().then((data) => {
        this.logisticList = data;
      });
      Api.GetLogisticsVerifyCreatorList().then(res =>{
        if (res.data.res_status_code == 0) {
          this.createUserList = res.data.res_content; 
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    getList() {
      this.listLoading = true
      Api.GetLogisticsVerifyList(this.listQuery).then((res) => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.field_conf = res.data.res_content.field_conf;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList();
    },
    //导入模态框
    handleUpload(){
      this.dialogUploadVisible = true
      this.listLoading = false
      this.$nextTick(()=>{
        this.$refs.send.resetFields()
      })
    },
    changeFile(i){
      this.$set(this.origin_order,"file_path",i)
    },
    //导出
    handleExport(row){
      this.listLoading = true
      Api.ExportLogisticsVerifyList({ id:row.id }).then((res) => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    //保存导入数据
    submitFile(){
      this.$refs.send.validate(valid =>{
        if(valid){
          this.btnLoading = true
          Api.VerifyImportLogisticsFreightBill({
            file_path:this.origin_order.file_path,
            origin_order:{
              warehouse_no:this.origin_order.warehouse_no,
              logistics_name:this.origin_order.logistics_name,
              process_month:this.origin_order.process_month,
            }}).then((res) => {
              this.btnLoading = false
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: res.data.res_message,
                });
                this.dialogUploadVisible = false
                this.getList()
              } else if(res.data.res_status_code == 50001){
                this.$message({
                  type: "error",
                  message: res.data.res_message,
                });
              } else{
                this.origin_order.file_path = ""
                this.$message({
                  type: "error",
                  message: res.data.res_message,
                });
              }
          });
        }
      })
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }    
}
</script>   