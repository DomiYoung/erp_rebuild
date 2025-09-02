<template>
  <div>
    <div class="filter-container">
      <el-date-picker type="month" placeholder='选择月份' v-trim v-model='listQuery.month' value-format="yyyy-MM"
        class="filter-item" style="width: 200px;" @change="handleFilter"></el-date-picker>
      <el-select v-trim v-model='listQuery.shop_no' clearable multiple filterable placeholder='请选择店铺' style="width: 200px;" class="filter-item">
        <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleExport">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
      </el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="dataList"  border fit stripe highlight-current-row :show-summary="summary" :summary-method="getSummaries" :height="height-50" header-cell-class-name="headerstyle"> 
      <el-table-column label="日期" fixed="left" sortable prop="date" min-width="110">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.date,"{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column v-for="(item, index) in hearderList" :label="item.shop_name" :min-width="(item.shop_name.length)*13" :prop="item.shop_no" :key="index" align="right">
        <template slot-scope="scope">
          <span v-for="(cont,keys) in scope.row.content" :key="keys">{{cont.shop_no==item.shop_no?amountFormat(cont.amount):""}}</span>
        </template>
      </el-table-column>
      <el-table-column label="合计" fixed="right" align="right" sortable prop="total_amount" min-width="110">
        <template slot-scope="scope">
          <span class="bold">{{ amountFormat(scope.row.total_amount) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog title="导入" :visible.sync="dialogExportVisible" :append-to-body="true" :close-on-click-modal="false" width="700px">
        <el-form ref="send" :rules="rules1" :model="formdata" label-position="right" label-width="180px">
          <el-form-item label="下载模板">
            <!-- <a target="view_window" :href="exampleFile">
              <i class="el-icon-document"></i>下载模板</a> -->
          <TemplateLink v-if="dialogExportVisible" templateCode="jinjia_payment_import"/>
          </el-form-item>
          <el-form-item label="月份" key="2" prop="month">
            <el-date-picker style="width:70%;" type="month" placeholder='选择月份' v-trim v-model='formdata.month' value-format="yyyy-MM" class="filter-item"></el-date-picker>
          </el-form-item>
          <el-form-item key="3" label="上传文件" prop="path">
            <UploadFile :files="formdata.path"  id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1"  @changeFile="changeFile"></UploadFile>
          </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogExportVisible = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitApply('send')">确认</el-button>
      </div>
    </el-dialog>  
  </div>
</template>
<script>
import TemplateLink from "@/components/UploadTemplate/link";
import {QueryImportExcelCustomer,ImportExcelCustomerDetails} from "@/api/finance";
import { GetShopByUser } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import UploadFile from "@/components/UploadFile";
import { parseTime,amountFormat } from "@/utils/index";
export default {
  name: "PaymentImport",
  components: { UploadFile,TemplateLink },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey:0,
      shop_list: [],
      hearderList:[],
      dataList:[],
      listLoading:false,
      btnLoading:false,
      summary:true,
      dialogExportVisible:false,
      listQuery:{
        month: parseTime(new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),"{y}-{m}" )
      },
      formdata:{},
      exampleFile: process.env.BASE_Download_API + "Templates/芳星打款20071.xlsx",
      rules1:{
        path: [{ required: true, message: '请上传文件', trigger: 'change' }],
        month: [{ required: true, message: '请选择月份', trigger: 'change' }],
      },
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    parseTime,
    amountFormat,
    getInfo() {
      GetShopByUser().then((response) => {
        if (response.data.res_status_code == 0) {
          this.shop_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      
    },
    getList(){
      var query = Object.assign({}, this.listQuery);
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(",");
      }
      this.listLoading = true
      QueryImportExcelCustomer(query).then(response => {
        if(response.data.res_status_code == 0){
          this.listLoading = false
          this.dataList = response.data.res_content.data;
          this.hearderList = response.data.res_content.header;
          this.total = response.data.res_content.total_count;
          this.$nextTick(() => {
            this.$refs.table.doLayout();
          });
        } else{
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    handleFilter(){
      this.getList()
    },
    handleExport(){
      this.dialogExportVisible = true
    },
    changeFile(i){
      this.$set(this.formdata,'path',i)
    },
    submitApply(){
      this.$refs["send"].validate(valid => {
        if(valid){
          this.btnLoading = true
          ImportExcelCustomerDetails({
            file_path:this.formdata.path,
            month:this.formdata.month
          }).then(response => {
            this.btnLoading = false
            if (response.data.res_status_code == 0) {
              this.dialogExportVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            } 
          });
      }
      })  
    },
    //合计
    getSummaries(param){
      let sums = [];     
      if (this.summary) {        
        let newArray=[];
        newArray[0]="总计"
        this.hearderList.forEach((item,index) =>{
          newArray.push(this.amountFormat(item.total_amount))
        })  
        sums = newArray;
        //sums[0] = "总计";
        return sums;
      }

    },

  },
};
</script>
<style lang="sass" scoped>

</style>