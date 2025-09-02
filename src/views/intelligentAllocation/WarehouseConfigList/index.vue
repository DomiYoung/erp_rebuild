<!-- 预调拨单 -->
<template>
  <div class="app-container">
    <div class="filter-container">
     <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader">
          <el-input placeholder='仓库编码' v-trim v-model='listQuery.warehouse_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='仓库名称' v-trim v-model='listQuery.warehouse_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model='listQuery.big_warehouse_no' class="filter-item " style="width: 200px; margin-right: 10px; " @keyup.enter.native="handleFilter" filterable clearable placeholder='归属大仓'>
            <el-option v-for="item in warehouseList" :key="item.big_warehouse_no" :label="item.warehouse_name" :value="item.big_warehouse_no">
            </el-option>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" type="primary" class="filter-item"  @click="handleFilter"></el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu"  style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle2">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='warehouse_name'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-link type="primary" @click="handleGetDetail(scope.row)">{{ scope.row[item.field_code] }}</el-link>
          </template>
        </el-table-column>
        <el-table-column v-else :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code]}}</span>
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
    <!-- 新增/编辑 -->
    <AddWarehouseConfig ref="AddWarehouseConfig" :actionType="actionType" :rowid="this.rowid" @handleGetList="handleGetList"/>
  </div>
</template>
<script>
import { GetPretransferBaseWarehouseConfigList, GetBigWarehouseConfigList } from '@/api/intelligentAllocation/warehouseConfigList';
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import UploadFile from "@/components/UploadFile";
import AddWarehouseConfig from './AddWarehouseConfig';
export default {
  name: "WarehouseConfigList",
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile, AddWarehouseConfig },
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
      uploadrules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'blur' }]
      },
      uploadformdata: {},
      exampleFile:
        process.env.BASE_Download_API + "Templates/运费对比模板.xlsx", // 下载模板地址
      submitLoading: false,
      warehouseList: [],
      rowid: null,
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
      GetPretransferBaseWarehouseConfigList(this.listQuery).then(response => {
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
      GetBigWarehouseConfigList().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      })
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
      this.getInfo();
      this.getList();
    },
    handleAdd() {
      this.actionType = 'create';
      this.$refs.AddWarehouseConfig.handleOpen();
    },
    handleGetDetail(row) {
      this.actionType = 'edit';
      this.rowid = row.id;
      this.$refs.AddWarehouseConfig.handleOpen();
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

