<!-- 直播配置 -->
<template>
  <div class="redMan-accountBrandConf-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader"  >
          <el-select v-trim v-model="listQuery.from_shop" clearable filterable placeholder="请选择来源店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.target_shop" clearable filterable placeholder="请选择目标结算店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-input placeholder='平台货品ID' v-trim v-model='listQuery.plat_item_code' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='淘客昵称' v-trim v-model='listQuery.taoke_nickname' clearable filterable style="width: 200px;margin-right:20px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
          <el-button class="filter-item" type="primary" @click="handleBatchAfreshCalc" :disabled="!multipleSelection.length">批量重算</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
          </el-button>
          <el-button class="filter-item" icon="el-icon-download" type="primary" @click="handleDownload">导出</el-button>
        </div>
        <div  slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table class="tableStyle2" v-loading="listLoading" :key="tableKey" ref="table" :data="list" fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu"  style="width: 100%;" :height="height-50" @selection-change="handleSelectionChange" header-cell-class-name="headerstyle2">
      <el-table-column
        type="selection"
        width="35">
      </el-table-column>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='action_flag'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <tag :scene="'danger'" size="mini" v-if="scope.row.action_flag==0">停用</tag>
            <tag :scene="'success'" size="mini" v-if="scope.row.action_flag==1">正常</tag>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='live_broadcast'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{parseTime(scope.row[item.field_code], '{y}-{m}-{d}')}}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='download_path'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-link v-if="scope.row.download_path" :href="scope.row.download_path" type="primary" target="_blank">点击下载</el-link>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='create_user_name'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>{{scope.row[item.field_code]}}</div>
            <div>{{parseTime(scope.row.create_time)}}</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='update_user_name'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>{{scope.row[item.field_code]}}</div>
            <div>{{parseTime(scope.row.update_time)}}</div>
          </template>
        </el-table-column>
         <el-table-column v-else-if="item.field_code=='negotiation_ratio'||item.field_code=='taoke_rate'||item.field_code=='supplementary_rate'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span >{{ (Number(scope.row[item.field_code])*100).toFixed(2) }}%</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code]}}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleAfreshCalc(activeTableRow)">
          <span>重算直播账单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 导入 -->
    <el-dialog title="导入" :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" width="1000px">
      <el-form ref="uploadSend" :model="uploadFormdata" :rules="uploadFormRules" label-position="right" label-width="100px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="来源店铺" prop="from_shop">
              <el-select v-trim v-model='uploadFormdata.from_shop' class="filter-item " @change="handleFromShopChange" style="width: 100%;" filterable clearable placeholder='来源店铺'>
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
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
              <a target="view_window" :href="exampleFile">
                <i class="el-icon-document"></i>通用模板</a>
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
    <el-dialog title="批量重算" :visible.sync="dialogVisible" :close-on-click-modal="false" width="500px" :append-to-body="true">
      <el-form ref="batchAfreshCalcSend" :rules="batchAfreshCalcFormdatarules" :model="batchAfreshCalcFormdata" label-position="top" label-width="100px">
        <el-form-item label="请选择月份" prop='Postpone'>
          <el-date-picker value-format="yyyy-MM" v-trim v-model="batchAfreshCalcFormdata.Postpone" type="month" placeholder="请选择月份" style="width:60%;">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="batchAfreshbtnLoading">确认</el-button>
      </div>
    </el-dialog>
    <!-- 导出 -->
    <el-dialog title="批量导出" :visible.sync="dialogDownloadVisible" :append-to-body="true" width="500px">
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
    </el-dialog>
  </div>
</template>
<script>
import {
  GetLiveSettlementList, ImportLiveSettlement, 
} from "@/api/onlineCelebrity/redManAccountConf";
import { ExportByMonth } from "@/api/finance";
import { GetShopByClearingShop } from '@/api/common'
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import UploadFile from "@/components/UploadFile";
export default {
  name: "RedManAccountBillConf",
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile },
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
        direction: "",
        daterange: []
      }, //搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      action_flag: [
        { label: "全部状态", value: '' },
        { label: "停用", value: '0' },
        { label: "正常", value: '1' }
      ],
      type: 'create',
      exampleFile: `${process.env.BASE_Download_API}Templates/直播订单模板.xlsx`,
      btnLoading: false,
      dialogUploadVisible: false,
      uploadFormdata: {
        from_shop: '',
        is_second_share: 0,
        import_month: '',
        file_path: '',
        from_shop_name: ''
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
        Postpone: [{required: true, message: '请选择月份', trigger: 'change'}],
      },
      batchAfreshbtnLoading: false,
      dialogDownloadVisible: false,
      downloadBtnLoading: false,
      downloadformdata: {export_month: ''},
      downloadrules: {export_month: [{required: true, message: '请选择导出月份', trigger: 'change'}],}
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    initListQuery() {
      if(this.listQuery.monthrange) {
        
      }else {

      }
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      this.initListQuery();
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
    // 批量重算
    handleBatchAfreshCalc() {
      this.dialogVisible = true;
    },
    // 批量重算提交
    handleSubmit() {
      this.$refs.batchAfreshCalcSend.validate(valid => {
        if(valid) {
          this.batchAfreshbtnLoading = true;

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
    // 重算
    handleAfreshCalc(row) {
      this.$confirm(`成本价发生变化，确认重算直播账单?`, "确认重算", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.$message({
          type: "success",
          message: "保存成功"
        });
        this.getList()
      }).catch(err => {
        this.$message({
          type: "info",
          message: "已取消操作"
        });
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
          ImportLiveSettlement(this.uploadFormdata).then(response => {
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
    handleDownload() {
      this.dialogDownloadVisible = true;
      this.$nextTick(() => {
        this.$refs['downloadForm'].resetFields();
      })
    },
    handleDownloadSubmit() {
      this.downloadBtnLoading = true;
      this.$refs['downloadForm'].validate(valid => {
        if(valid) {
          ExportByMonth(this.downloadformdata).then(res => {
            if(res.data.res_status_code == 0){
              this.dialogDownloadVisible = false;
              this.downloadBtnLoading = false;
              window.open(res.data.res_content);
            }else{
              this.downloadBtnLoading = false;
              this.$message({
                type:'error',
                message:res.data.res_message
              })
            }
          })
        }else {
          this.downloadBtnLoading = false;
          return false;
        }
      })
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
