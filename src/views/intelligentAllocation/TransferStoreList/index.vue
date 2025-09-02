<!-- 调拨仓库配置 -->
<template>
  <div class="app-container">
    <div class="filter-container">
     <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader">
          <el-input placeholder='仓库编码' v-trim v-model='listQuery.warehouse_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='仓库名称' v-trim v-model='listQuery.warehouse_name' clearable filterable style="width: 200px;margin-right: 10px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <!-- <el-select v-trim v-model='listQuery.action_flag' class="filter-item " style="width: 120px; margin-right: 10px; " @keyup.enter.native="handleFilter"   filterable placeholder='仓库类型'>
            <el-option v-for="item in []" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select> -->
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"></el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <div  slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu"  style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle2" @cell-dblclick="celledit">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='warehouse_name'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-link type="primary" @click="handleGetDetail(scope.row)">{{ scope.row[item.field_code] }}</el-link>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='ban_compare_condition'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.ban_compare_condition&&scope.row.ban_compare_target">重量{{ scope.row.ban_compare_condition }}{{ scope.row.ban_compare_target }}kg</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='stockin_warehouse_first'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-popover trigger="hover" placement="left" :open-delay="500" v-if="scope.row.stockin_warehouse">
              <p v-for="(item, i) in scope.row.stockin_warehouse.split(',')" :key="i">{{ item }}</p>
              <div slot="reference" class="name-wrapper">
                <span v-if="scope.row.stockin_warehouse.split(',').length>1">({{ scope.row.stockin_warehouse.split(',').length }})</span>
                <span class="primarycolor cp"> {{ scope.row[item.field_code] }}</span>
              </div>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='stockout_warehouse_last'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-popover trigger="hover" placement="left" :open-delay="500" v-if="scope.row.stockout_warehouse">
              <p v-for="(item, i) in scope.row.stockout_warehouse.split(',')" :key="i">{{ item }}</p>
              <div slot="reference" class="name-wrapper">
                <span v-if="scope.row.stockout_warehouse.split(',').length>1">({{ scope.row.stockout_warehouse.split(',').length }})</span>
                <span class="primarycolor cp">{{ scope.row[item.field_code] }}</span>
              </div>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='safety_stock_days'||item.field_code=='storage_days'||item.field_code=='pending_days'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-input-number v-if="scope.row[scope.column.property].edit"
              :ref="item.field_code"
              :controls="false"
              :min="0"
              :precision="0"
              v-trim v-model="scope.row[scope.column.property].value"
              style="width: 100%"
              @blur="handleBlur(scope.row, scope.row[scope.column.property].value, item.field_code)">
            </el-input-number>
            <span v-else>{{ scope.row[scope.column.property].value }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 导入模态框 -->
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true" width="800px">
      <el-form ref="sendUpload" :rules="uploadrules" :model="uploadformdata" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile :files="uploadformdata.file_path" id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitFile">确认</el-button>
      </div>
    </el-dialog>
    <!-- 新增/编辑 -->
    <AddTransferStore ref="AddTransferStore" :actionType="actionType" :rowid="this.rowid" :warehouseNo="warehouse_no" @handleGetList="handleGetList"/>
  </div>
</template>
<script>
import { GetPreTransferWarehouseConfigList, UpdatePreTransferWarehouseConfig, ImportPreTransferWarehouseConfigDeatil } from '@/api/intelligentAllocation/transferStoreList';
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import UploadFile from "@/components/UploadFile";
import AddTransferStore from './AddTransferStore';
export default {
  name: "TransferStoreList",
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile, AddTransferStore },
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
      dialogUploadVisible: false,
      submitLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      }, //搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      actionType: "create",
      file_path: '',
      uploadrules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      uploadformdata: {},
      exampleFile: process.env.BASE_CDN_API+'/erpapi/Uploads/20200927/调拨仓库配置导入模板1_fd0f6cf9-86ff-4b90-b8a7-a9bc31033831.xlsx', // 下载模板地址
      beforedays: '',
      afterdays: '',
      rowid: -1,
      warehouse_no: "",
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
    // 获取列表
    getList() {
      this.listLoading = true;
      GetPreTransferWarehouseConfigList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.initListData(this.list);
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
    getInfo() {},
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    handleGetList() {
      this.getList();
    },
    handleAdd() {
      this.actionType = 'create';
      setTimeout(() => {
        this.$refs.AddTransferStore.handleOpen();
      }, 300);
    },
    // 编辑
    handleGetDetail(row) {
      this.actionType = 'edit';
      this.rowid = row.id;
      this.warehouse_no = row.warehouse_no;
      setTimeout(() => {
        this.$refs.AddTransferStore.handleOpen();
      }, 300);
    },
    // 初始化table数据
    initListData(data) {
      data.forEach(row => {
        const safety_stock_days = row.safety_stock_days; // 调拨天数
        const storage_days = row.storage_days; // 储货天数
        const pending_days = row.pending_days; // 理货天数
        row.safety_stock_days = {
          canEdit: true, // 是否可编辑
          edit: false, // 是否编辑状态
          value: safety_stock_days,
        }
        row.storage_days = {
          canEdit: true,
          edit: false,
          value: storage_days,
        }
        row.pending_days = {
          canEdit: true,
          edit: false,
          value: pending_days,
        }
      })
    },
    // 双击修改
    celledit(row, column, cell, event) {
      if(row[column.property] && row[column.property].canEdit){
        row[column.property].edit = true;
        this.beforedays = row[column.property].value;
        setTimeout(() => {
          if(this.$refs[column.property] instanceof Array) {
            this.$refs[column.property].forEach(item => {
              item.focus();
            })
          }else {
            if(this.$refs[column.property]) this.$refs[column.property].focus();
          }
        }, 20)
      }
    },
    handleBlur(row, days, price_type) {
      for(let key in row) {
        row.safety_stock_days.edit = false;
        row.storage_days.edit = false;
        row.pending_days.edit = false;
      }
      this.afterdays = days;
      let formdata = {...row};
      formdata.safety_stock_days = row.safety_stock_days.value;
      formdata.storage_days = row.storage_days.value;
      formdata.pending_days = row.pending_days.value;
      if(this.beforedays == this.afterdays) return false;
      UpdatePreTransferWarehouseConfig(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.getList();
        } else {
          this.getList();
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    // 导入
    handleImport() {
      this.$set(this.uploadformdata, 'file_path', '');
      this.dialogUploadVisible = true;
    },
    changeFile(i) {
      this.$set(this.uploadformdata, 'file_path', i);
    },
    // 导入确认按钮
    submitFile() {
      this.$refs["sendUpload"].validate(valid => {
        if(valid) {
          this.submitLoading = true;
          ImportPreTransferWarehouseConfigDeatil({
            file_path: this.uploadformdata.file_path
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功！"
              });
              this.submitLoading = false;
              this.getList();
              this.dialogUploadVisible = false;
            } else {
              this.submitLoading = false;
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        }else {
          return false;
        }
      })
    },
    handleDownload(){
      GetPreTransferWarehouseConfigList({
        ...this.listQuery,
        export_excel:'1'
      }).then(res => {
        if(res.data.res_status_code == 0){
           window.open(res.data.res_content);
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      // this.$refs.menu.openMenu(row, column, event);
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
/deep/.el-input-number.is-without-controls .el-input__inner {
  height: 23px;
  line-height: 23px;
  padding: 0;
}
</style>
