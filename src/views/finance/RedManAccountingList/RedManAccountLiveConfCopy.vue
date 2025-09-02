<!-- 直播配置 -->
<template>
  <div class="redMan-accountBrandConf-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader"  >
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-input placeholder='平台货品ID' v-trim v-model='listQuery.plat_item_code' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='机制' v-trim v-model='listQuery.mechanism' clearable filterable style="width: 200px" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-date-picker v-trim v-model="listQuery.import_month" type="month" format="yyyy-MM" class="filter-item" value-format="yyyy-MM" placeholder="选择导入月份" @keyup.enter.native="handleFilter"></el-date-picker>
        </div>
        <div slot="searchButton">
          <el-button style="margin-left: 10px" icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
          <el-button class="filter-item" type="primary" @click="handleBatchAfreshCalc" >生成结算单</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
          </el-button>
          <el-button class="filter-item" icon="el-icon-download" type="primary" @click="handleDownloadSubmit">导出</el-button>
        </div>
        <div  slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>

    <CommonTable ref="commonTable" :listQuery="listQuery" :total="total" :list="list" :offsetY="80" height="72vh" :fieldConf="field_conf" :listLoading="listLoading"  @refresh="getList" >
         <template  slot="live_broadcast" slot-scope="slotProps">
           <div> {{parseTime(slotProps.row.live_broadcast,'{y}-{m}-{d}')}}</div>
        </template>
        <template  slot="create_user_name" slot-scope="slotProps">
           <div >{{slotProps.row.create_user_name}}</div>
           <div> {{parseTime(slotProps.row.create_time,'{y}-{m}-{d}')}}</div>
       </template>
       <template slot="update_user_name" slot-scope="slotProps">
           <div>{{slotProps.row.update_user_name}}</div>
           <div>{{parseTime(slotProps.row.update_time,'{y}-{m}-{d}')}}</div>
       </template>
    </CommonTable> 
    <Contextmenu ref="menu" :offsetY="80">
  
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
    <!-- 导入 -->
    <el-dialog title="导入" :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" width="1000px">
      <el-form ref="uploadSend" :model="uploadFormdata" :rules="uploadFormRules" label-position="right" label-width="100px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="导入月份" prop="import_month">
              <el-date-picker
                style="width: 100%;"
                v-trim v-model="uploadFormdata.import_month"
                value-format="yyyy-MM"
                type="month"
                placeholder="选择导入月份">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="下载模板">
              <!-- <a target="view_window" :href="exampleFile">
               点击下载</a> -->
              <TemplateLink v-if="dialogUploadVisible" templateCode="celeb_live_import" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="上传文件" prop="file_path">
              <UploadFile :files="uploadFormdata.file_path" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()" :loading="btnLoading">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog title="生成结算单" :visible.sync="dialogVisible" :close-on-click-modal="false" width="500px" :append-to-body="true">
      <el-form ref="batchAfreshCalcSend" :rules="batchAfreshCalcFormdatarules" :model="batchAfreshCalcFormdata"  label-width="100px">
        <el-form-item label="店铺" prop='shop_no'>
          <el-select multiple v-trim v-model='batchAfreshCalcFormdata.shop_no' class="filter-item " @change="handleFromShopChange" style="width:222px" filterable clearable placeholder='来源店铺'>
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="请选择月份" prop='month'>
          <el-date-picker  style="width:222px" value-format="yyyy-MM" v-trim v-model="batchAfreshCalcFormdata.month" type="month" placeholder="请选择月份" >
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="batchAfreshbtnLoading">确认</el-button>
      </div>
    </el-dialog>
    <!-- 导出 -->
    <!-- <el-dialog title="批量导出" :visible.sync="dialogDownloadVisible" :append-to-body="true" width="500px">
      <el-form ref="downloadForm" :rules="downloadrules" :model="downloadformdata" label-position="right" label-width="100px">
        <el-form-item label="请选择月份 " prop='export_month'>
          <el-date-picker value-format="yyyy-MM" v-trim v-model="downloadformdata.export_month" type="month" placeholder="选择月份">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDownloadVisible = false">取消</el-button>
        <el-button type="primary" @click="handleDownloadSubmit" :loading="downloadBtnLoading">确认</el-button>
      </div>
    </el-dialog> -->
  </div>
</template>
<script>
import TemplateLink from "@/components/UploadTemplate/link";
import {
  GetLiveSettlementList, ImportLiveSettlementSimple, ExportLiveSettlement,CreateLiveSettle
} from "@/api/onlineCelebrity/redManAccountConf";
import { GetShopByClearingShop } from '@/api/common'
// import { ExportByMonth } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import UploadFile from "@/components/UploadFile";
import CommonTable from "@/components/CommonTable"; //CommonTable
export default {
  name: "RedManAccountLiveConfCopy",
  components: {CommonTable, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile,TemplateLink },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
    //   tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        import_month: '',
      }, //搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      exampleFile: `${process.env.BASE_Download_API}Templates/直播导入模板.xlsx`,
      btnLoading: false,
      dialogUploadVisible: false,
      uploadFormdata: {
        import_month: '',
        file_path: '',
        download_path:"",
      },
      uploadFormRules: {
        from_shop: [{required: true, message: '请选择来源店铺', trigger: 'change'}],
        import_month: [{required: true, message: '请选择导入月份', trigger: 'change'}],
        file_path: [{required: true, message: '请上传文件', trigger: 'change'}],
      },
      multipleSelection: [],
      shopList: [],
      dialogVisible: false,
      batchAfreshCalcFormdata: {},
      batchAfreshCalcFormdatarules: {
        shop_no: [{required: true, message: '请选择店铺', trigger: 'blur'}],
        month: [{required: true, message: '请选择月份', trigger: 'blur'}],
      },
      batchAfreshbtnLoading: false,
      dialogDownloadVisible: false,
      downloadBtnLoading: false,
      // downloadformdata: {export_month: ''},
      // downloadrules: {export_month: [{required: true, message: '请选择导出月份', trigger: 'change'}],}
    };
  },
  mounted() {
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
      
    // initListQuery() {
    //   if(this.listQuery.monthrange) {
        
    //   }else {

    //   }
    // },
    // 获取列表
    getList() {
      this.listLoading = true;
      GetLiveSettlementList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.field_conf = response.data.res_content.field_conf;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      });
    },
    getInfo() {
      GetShopByClearingShop({ realizable_method: -1,is_kol_clearing:1 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 生成结算单
    handleBatchAfreshCalc() {
      this.dialogVisible = true;
    },
    // 生成结算单
    handleSubmit() {
      this.$refs.batchAfreshCalcSend.validate(valid => {
        if(valid) {
          this.batchAfreshbtnLoading = true;
          CreateLiveSettle(this.batchAfreshCalcFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "生成结算单成功"
              });
              this.getInfo();
              this.getList();
              this.dialogVisible = false;
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
            this.btnLoading = false;
          });
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.getList();
          this.batchAfreshbtnLoading = false;
        }else {
          return false;
        }
      })
    },
    // 导入button
    async handleImport() {
      this.dialogUploadVisible = true;
      this.btnLoading = false;
      await this.$nextTick();
      this.$refs.uploadSend.resetFields();
    },
    changeFile(i) {
      // this.uploadFormdata.file_path = i;
      this.$set(this.uploadFormdata, 'file_path', i);
    },
    // 提交导入
    submitFile() {
      this.$refs["uploadSend"].validate(valid => {
        if(valid) {
          this.btnLoading = true;
          this.uploadFormdata.download_path=this.uploadFormdata.file_path
          ImportLiveSettlementSimple(this.uploadFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功"
              });
              this.getInfo();
              this.getList();
              this.dialogUploadVisible = false;
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
            this.btnLoading = false;
          });
        }else {
          return false
        }
      })
    },
    handleFromShopChange(val) {
      const shop = this.shopList.filter(item => item.shop_no == val);
      this.$set(this.uploadFormdata, 'from_shop_name', shop[0].shop_name);
    },
    // 导出
    // handleDownload() {
    //   this.dialogDownloadVisible = true;
    //   this.$nextTick(() => {
    //     this.$refs['downloadForm'].resetFields();
    //   })
    // },
    handleDownloadSubmit() {
      this.downloadBtnLoading = true;
      // this.$refs['downloadForm'].validate(valid => {
      //   if(valid) {
          ExportLiveSettlement().then(res => {
            if(res.data.res_status_code == 0){
              this.$message({
                type: "success",
                message: "导出成功"
              });
              // this.dialogDownloadVisible = false;
              // this.downloadBtnLoading = false;
              window.open(res.data.res_content);
            }else{
              this.downloadBtnLoading = false;
              this.$message({
                type:'error',
                message:res.data.res_message
              })
            }
          })
      //   }else {
      //     this.downloadBtnLoading = false;
      //     return false;
      //   }
      // })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    parseTime
  }
};
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
</style>
