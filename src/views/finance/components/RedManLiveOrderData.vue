<template>
  <div>
    <div class="filter-container">
      <el-form label-position="left" :model="listQuery" label-width="80px">
        <el-date-picker type="month" placeholder='选择月份' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='请选择店铺' style="width: 200px;" class="filter-item" @change="handleFilter">
          <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
          </el-option>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-folder-delete" @click="handleMultipleDelete">批量删除</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleExport">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
        </el-button>
        <el-tooltip content="更新结算表中直播数据" placement="top">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleUpdate">更新数据</el-button>
        </el-tooltip>
      </el-form>
      <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="dataList" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
            <el-table-column label='商品名称' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺编码' width="130"  align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺名称' width="200" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='月份' width="130"  align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.month}}</span>
                </template>
            </el-table-column>
            <el-table-column label='淘宝父订单编号' width="200"  align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.tb_father_id}}</span>
                </template>
            </el-table-column>
            <el-table-column label='淘宝子订单编号' width="200"  align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.tb_children_id}}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建人' width="130" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建时间' width="130" prop='create_date' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_date}}</span>
                </template>
            </el-table-column>
        </el-table>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
            <span>删除</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>  
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />  
      <el-dialog :title="titleName" :visible.sync="dialogTableVisible1" :append-to-body="true" :close-on-click-modal="false" width="700px">
        <el-form ref="send" :rules="rules1" :model="formdata" label-position="right" label-width="180px">
          <el-form-item v-if="type == 'export'" label="下载模板">
            <a target="view_window" :href="exampleFile">
              <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="店铺" key="1" prop="shop_no">
            <el-select style="width:70%;" v-trim v-model='formdata.shop_no' clearable filterable placeholder='请选择店铺' class="filter-item" >
              <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="月份" key="2" prop="month">
            <el-date-picker style="width:70%;" type="month" placeholder='选择月份' v-trim v-model='formdata.month' value-format="yyyy-MM" class="filter-item"></el-date-picker>
          </el-form-item>
          <el-form-item v-if="type == 'export'" key="3" label="上传文件" prop="path">
            <UploadFile :files="formdata.path"  id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1"  @changeFile="changeFile"></UploadFile>
          </el-form-item>
          <el-form-item v-if="type == 'delete'" label="商品" clearable placeholder='请输入商品名称'>
            <el-input style="width:70%;" v-trim v-model="formdata.goods_name"></el-input>
          </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible1 = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitApply('send')">确认</el-button>
      </div>
      </el-dialog>
      <el-dialog title="更新数据" :visible.sync="dialogTableVisible2" :append-to-body="true" :close-on-click-modal="false" width="700px">
        <el-form ref="update" :model="formdataN" label-position="right" label-width="180px">
          <el-form-item label="店铺" prop="shop_no" :rules="{ required: true, message: '请选择店铺', trigger: 'change' }" >
            <el-select style="width:70%;" v-trim v-model='formdataN.shop_no' clearable filterable placeholder='请选择店铺' class="filter-item" >
              <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label='更新时间范围' prop="update_time" :rules="{required: true, message: '请选择日期', trigger: 'change' }">
            <el-date-picker v-trim v-model="formdataN.update_time" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 70%" start-placeholder="更新时间起" end-placeholder="更新时间止"> </el-date-picker>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogTableVisible2 = false">取消</el-button>
          <el-button type="primary" @click="submitApplyN('update')">确认</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>
<script>
import { 
  GetStoreLiveDataList, //列表
  ImportData, //导入
  DeleteSingleData, //单行删除
  DeleteMultipleData, // 批量删除
  GetCount, // 删除数量
  UpdateStoreLive, //更新直播数据
} from "@/api/finance"
import { GetShopByUser } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name:"RedManLiveOrderData",
  components: { Pagination, UploadFile, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data (){                      
    return {
      shop_list:[],
      total:0,
      tableKey:0,
      listQuery:{
        page_size: 50,
        page_no: 1,
        shop_no:"",
        month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}" 
        )
      },
      listLoading:false,
      dialogTableVisible1:false,
      dialogTableVisible2:false,
      titleName:"",
      type:"",
      formdata:{},
      formdataN:{
        update_time:[]
      },
      dataList:[],
      rules1:{
        shop_no: [{ required: true, message: '请选择店铺', trigger: 'change' }],
        path: [{ required: true, message: '请上传文件', trigger: 'change' }],
        month: [{ required: true, message: '请选择月份', trigger: 'change' }],
      },
      delCount:"", //删除数量
	    btnLoading:false,
      exampleFile: process.env.BASE_Download_API + "Templates/红人直播数据下载模板.xlsx",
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
  methods:{
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getList(){
      this.listLoading = true
      GetStoreLiveDataList(this.listQuery).then(response => {
        if(response.data.res_status_code == 0){
          this.listLoading = false
          this.dataList = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
        } else{
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    changeFile(i){
      this.$set(this.formdata,'path',i)
    },
    handleFilter(){
      this.listQuery.page_no = 1;
      this.getList()
    },
    // 导入
    handleExport(){
      this.titleName = "上传";
      this.type = 'export';
      this.formdata = Object.assign({},this.listQuery);
      this.dialogTableVisible1 = true;
      this.btnLoading = false
      this.$nextTick(()=>{
        this.$refs['send'].clearValidate() //打开之前清空一次
      })
    },
    // 批量删除
    handleMultipleDelete(){
      this.titleName = "批量删除";
      this.type = 'delete';
      this.dialogTableVisible1 = true;
      this.formdata = Object.assign({},this.listQuery);
      this.btnLoading = false
      this.$nextTick(()=>{
        this.$refs['send'].clearValidate() //打开之前清空一次
      })
    },
    // 更新结算数据
    handleUpdate(){
      this.dialogTableVisible2 = true;
      this.btnLoading = false
      this.formdataN = Object.assign({},this.listQuery);
      this.$nextTick(()=>{
        this.$refs['send'].clearValidate() //打开之前清空一次
      })
    },
    // 提交
    submitApply(){
      this.$refs["send"].validate(valid => {
        if(valid){
          if(this.type == 'export'){ 
            this.getImportData() 
          } else if(this.type == 'delete'){
            this.DelMultipleData()
          }
        }
      }) 
    },
    // 确认 导入文件
    getImportData(){
      this.btnLoading = true
      ImportData({
        path:this.formdata.path,
        shop_no:this.formdata.shop_no,
        month:this.formdata.month
      }).then(response => {
        this.btnLoading = false
        if (response.data.res_status_code == 0) {
          this.dialogTableVisible1 = false;
          this.getList();
          this.$nextTick(()=>{
            this.$refs['send'].clearValidate() //打开之前清空一次
          })  
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        } 
      });
    },
    // 确认 批量删除
    DelMultipleData(){
      this.btnLoading = true
      GetCount({
        shop_no:this.formdata.shop_no,
        month:this.formdata.month,
        goods_name:this.formdata.goods_name
      }).then(response =>{
        this.btnLoading = false
        if (response.data.res_status_code == 0) {
          this.delCount = response.data.res_content
          if(this.delCount > 0){
            this.deleteMultipleData()
          }else{
            this.$message({
              type: "error",
              message: '无数据，请重新选择！'
            });
          } 
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
      
    },
    deleteMultipleData(){
      this.$confirm(`共删除 ${this.delCount} 条数据，确认删除？`, "提示",{
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(()=>{
        DeleteMultipleData({
        shop_no:this.formdata.shop_no,
        month:this.formdata.month,
        goods_name:this.formdata.goods_name
      }).then(response =>{
        if (response.data.res_status_code == 0) {
          this.dialogTableVisible1 = false;
          this.getList();
          this.$nextTick(()=>{
            this.$refs['send'].clearValidate() //打开之前清空一次
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
      }).catch(() =>{
        this.$message({
            type: "info",
            message: "已取消删除"
          });
      })
    },
    //确认 更新数据
    submitApplyN(){
      this.$refs["update"].validate(valid => {
        if(valid){
          let formdataN = Object.assign({},this.formdataN);
          if (this.formdataN.update_time && this.formdataN.update_time.length > 0) {
            formdataN.stratTime = formdataN.update_time[0];
            formdataN.endTime = formdataN.update_time[1];
          } else {
            formdataN.stratTime = "";
            formdataN.endTime = "";
          }
          this.btnLoading = true
          UpdateStoreLive({
            shop_no:formdataN.shop_no,
            stratTime:formdataN.stratTime,
            endTime:formdataN.endTime
          }).then(response =>{
            this.btnLoading = false
            if (response.data.res_status_code == 0) {
              this.dialogTableVisible2 = false;
              this.$nextTick(()=>{
                this.$refs['send'].clearValidate() //打开之前清空一次
              })
              this.$message({
                type: "success",
                message: "更新成功"
              });
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        }
      }) 
    },
    // 单行删除
    handleDelete(row){
      DeleteSingleData({id:row.id}).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogTableVisible1 = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }   
  },
}

</script>      