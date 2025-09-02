<!-- 调拨预警配置 -->
<template>
  <div class="app-container">
    <div class="filter-container">
     <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader">
          <el-input placeholder='货品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='货品名称' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='仓库名称' v-trim v-model='listQuery.warehouse_name' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model='listQuery.status' class="filter-item " style="width: 100px;" @keyup.enter.native="handleFilter" filterable placeholder='状态'>
            <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-select v-trim v-model='listQuery.myclass_name' class="filter-item " style="width: 180px; " @keyup.enter.native="handleFilter" filterable multiple collapse-tags clearable placeholder='分类'>
            <el-option v-for="item in classNameList" :key="item.value" :label="item.name" :value="item.name">
            </el-option>
          </el-select>
          <el-select v-trim v-model='listQuery.mybrand_name' class="filter-item " style="width: 180px;" :loading="selectLoading" remote :remote-method="handleRemoteMethod" @keyup.enter.native="handleFilter" filterable multiple collapse-tags clearable placeholder='品牌'>
            <el-option v-for="item in brandLsit" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code">
            </el-option>
          </el-select>
          <el-select v-trim v-model='listQuery.is_brand_zd' class="filter-item " style="width: 100px; margin-right: 10px;" @keyup.enter.native="handleFilter" filterable placeholder='是否总代'>
            <el-option v-for="item in isbrandList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"></el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
          <el-button v-waves class="filter-item" type="primary" :disabled="multipleSelection.length==0||this.status==0" @click="handleBatchChangeStore(0, '批量更新为单品调拨')" :loading="skuchange">批量更新为单品调拨</el-button>
          <el-button v-waves class="filter-item" type="primary" :disabled="multipleSelection.length==0||this.status==1" @click="handleBatchChangeStore(1, '批量更新为大仓调拨')" :loading="warehosechange">批量更新为大仓调拨</el-button>
          <el-button v-waves class="filter-item" type="primary" :disabled="multipleSelection.length==0||this.status==2" @click="handleBatchChangeStore(2, '批量禁止调拨')" :loading="forbidchange">批量禁止调拨</el-button>
        </div>
        <div  slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu"  style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle2" @select="handleSelection" @select-all="handleSelectionChangeAll" @cell-dblclick="celledit">
      <el-table-column
        type="selection"
        width="55">
      </el-table-column>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='status'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <tag :scene="formatStatusStyle(scope.row.status)" size="mini">{{ formatStatusName(scope.row[item.field_code]) }}</tag>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='safety_stock_days'||item.field_code=='storage_days'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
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
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" v-if="activeTableRow.status==0||activeTableRow.status==2" @click.native="handleChangeStore(activeTableRow,1)">
          <span>更新为大仓调拨</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" v-if="activeTableRow.status==1||activeTableRow.status==2" @click.native="handleChangeStore(activeTableRow,0)">
          <span>更新为单品调拨</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" v-if="activeTableRow.status==0||activeTableRow.status==1" @click.native="handleChangeStore(activeTableRow,2)">
          <span>禁止调拨</span>
        </el-dropdown-item>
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
    <!-- 新增 -->
    <AddTransferWarning ref="AddTransferWarning" :actionType="actionType" @handleGetList="handleGetList" />
  </div>
</template>
<script>
import { GetBrandList, GetBaseDataByCodetype } from '@/api/common';
import { GetTransaferGoodsConfigList, ImportPreTransferGoodsConfigDeatil, UpdatePreTransferGoodsConfig } from '@/api/intelligentAllocation/transferWarningList';
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import UploadFile from "@/components/UploadFile";
import AddTransferWarning from './AddTransferWarning';
import _ from 'lodash';
export default {
  name: "TransferWarningList",
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile, AddTransferWarning },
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
      selectLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        status: -1
      }, //搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      actionType: "create",
      uploadrules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      uploadformdata: {},
      exampleFile:process.env.BASE_CDN_API+ '/erpapi/Uploads/20200927/调拨预警配置导入模板1_27fbe152-7a6c-4e88-9b51-65925c6414b1.xlsx', // 下载模板地址
      statusList: [
        { label: '全部状态', value: -1, scene: 'primary'},
        { label: '生效中', value: 0, scene: 'success'},
        { label: '已失效', value: 1, scene: 'finish'},
        { label: '禁止调拨', value: 2, scene: 'wait'}
      ],
      classNameList: [],
      brandLsit: [],
      isbrandList: [{ label: '全部', value: 0 }, { label: '总代', value: 1 }, { label: '非总代', value: 2 }],
      multipleSelection: [],
      status: -1,
      skuchange: false,
      warehosechange: false,
      forbidchange: false,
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
  computed: {
    formatStatusStyle(value) {
      return function(value) {
        let scene = "";
        for (let i = 0; i < this.statusList.length; i++) {
          const element = this.statusList[i];
          if(element.value == value) {
            scene = element.scene;
          }
        }
        return scene !== '' ? scene : 'primary';
      }
    },
    formatStatusName(value) {
      return function(value) {
        for (let i = 0; i < this.statusList.length; i++) {
          const element = this.statusList[i];
          if(element.value == value) {
            return element.label;
          }
        }
      }
    },
  },
  methods: {
    initListQuery() {
      if(this.listQuery.myclass_name) {
        this.listQuery.class_name = this.listQuery.myclass_name.join(',');
      }else {
        this.listQuery.class_name = '';
      }
      if(this.listQuery.mybrand_name) {
         this.listQuery.brand_name = this.listQuery.mybrand_name.join(',');
      }else {
        this.listQuery.brand_name = '';
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      this.initListQuery();
      GetTransaferGoodsConfigList(this.listQuery).then(response => {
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
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'pretransfer_goods_group_qhyl' }).then(res => {
        if(res.data.res_status_code == 0) {
          this.classNameList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      })
    },
    handleRemoteMethod(query) {
      if (query == '') return;
      this.selectLoading = true;
      const debounce = _.debounce(() => {
        GetBrandList({ brand_name: query }).then(res => {
          if(res.data.res_status_code == 0) {
            this.selectLoading = false;
            this.brandLsit = res.data.res_content;
          }else {
            this.$message({
              type: "error",
              message: response.data.res_message,duration:"5000"
            });
          }
        })
      },500);
      debounce();
    },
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
      this.$refs.AddTransferWarning.handleOpen();
    },
    handleSelection(val,row) {
      if(val.length==0) {
        this.multipleSelection = [];
        return
      }
      if (row.status !== val[0].status) {
        this.$refs["table"].toggleRowSelection(row, false);
        return this.$message({
          type: "error",
          message: "请选择状态一致数据进行批量操作",
          duration:"5000"
        });
      } else {
        this.multipleSelection = val;
      }
      if(this.multipleSelection.length>0) this.status = val[0].status;
    },
    handleSelectionChangeAll(val) {
      let isAllTrue = true;
      val.forEach(element => {
        if (element.status !== val[0].status) {
          isAllTrue = false;
        }
      });
      if (isAllTrue) {
        this.multipleSelection = val;
      } else {
        this.multipleSelection = [];
        this.$refs["table"].clearSelection();
        return this.$message({
          type: "error",
          message: "请选择状态一致数据进行批量操作",
          duration:"5000"
        });
      }
      if(this.multipleSelection.length>0) this.status = val[0].status;
    },
    // 初始化table数据
    initListData(data) {
      data.forEach(row => {
        const safety_stock_days = row.safety_stock_days; // 预警天数
        const storage_days = row.storage_days; // 储货天数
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
      }
      this.afterdays = days;
      if(this.beforedays == this.afterdays) return false;
      const safety_stock_days = row.safety_stock_days.value; // 预警天数
      const storage_days = row.storage_days.value; // 储货天数
      let myrow = {...row};
      myrow.safety_stock_days = safety_stock_days;
      myrow.storage_days = storage_days;
      UpdatePreTransferGoodsConfig({pretransfer_goods_config_list: [myrow], status: -1}).then(response => {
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
    // 右键操作
    handleChangeStore(row,status) {
      const safety_stock_days = row.safety_stock_days.value; // 预警天数
      const storage_days = row.storage_days.value; // 储货天数
      let myrow = {...row};
      myrow.safety_stock_days = safety_stock_days;
      myrow.storage_days = storage_days;
      UpdatePreTransferGoodsConfig({pretransfer_goods_config_list: [myrow], status: status}).then(response => {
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
    // 批量操作
    handleBatchChangeStore(status, tiptool) {
      let list = [];
      this.multipleSelection.forEach(item => {
        let myrow = Object.assign({}, item);
        myrow.safety_stock_days = item.safety_stock_days.value;
        myrow.storage_days = item.storage_days.value;
        list.push(myrow)
      })
      this.$confirm(`确定${tiptool}?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        if(status == 0) {
          this.skuchange = true;
        }else if(status == 1) {
          this.warehosechange = true;
        }else {
          this.forbidchange = true;
        }
        UpdatePreTransferGoodsConfig({pretransfer_goods_config_list: list, status: status}).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "保存成功"
            });
            this.getList();
            this.multipleSelection = [];
          } else {
            this.getList();
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
          this.skuchange = false;
          this.warehosechange = false;
          this.forbidchange = false;
        })
      })
      .catch(() => {
        this.skuchange = false;
        this.warehosechange = false;
        this.forbidchange = false;
        this.$message({
          type: "info",
          message: "已取消操作"
        });
      });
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
          ImportPreTransferGoodsConfigDeatil({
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
      this.initListQuery();
      GetTransaferGoodsConfigList({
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
/deep/.el-input-number.is-without-controls .el-input__inner {
  height: 23px;
  line-height: 23px;
  padding: 0;
}
</style>
