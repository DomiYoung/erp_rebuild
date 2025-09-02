<template>
  <div class="work-attendance-wrapper">
    <div class="filter-container">
      <el-input placeholder='工号' v-trim v-model='listQuery.staff_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='员工姓名' v-trim v-model='listQuery.staff_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker type="year" placeholder='开始年份' v-trim v-model='listQuery.datetime_year' value-format="yyyy" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.category' clearable filterable placeholder='类目' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in categoryList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-cascader v-trim v-model="listQuery.last_dept" placeholder='部门' :props="defaultProps" class="filter-item" :options="options" style="width: 500px;" clearable></el-cascader>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" header-cell-class-name="headerstyle" >
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code =='id'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.id}}</span>
            </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='staff_no'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.staff_no}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='staff_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.staff_name}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='category'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.category == '1'">前台</el-tag>
            <el-tag v-if="scope.row.category == '2'">中台</el-tag>
            <el-tag v-if="scope.row.category == '3'">后台</el-tag>
            <el-tag v-if="scope.row.category == '4'">高管</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='company_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.company_name}}</span>
            </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='first_dept'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.first_dept}}</span>
            </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='second_dept'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.second_dept}}</span>
            </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='third_dept'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.third_dept }}</span>
            </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalUnpaidLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalUnpaidLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalSickLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalSickLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalMaternityLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalMaternityLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalPrenatalCheckupLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalPrenatalCheckupLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalPaternityLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalPaternityLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalAnnualLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalAnnualLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalMourningLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalMourningLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalMarriageLeave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalMarriageLeave}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalMissingCardCount'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalMissingCardCount}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalLateCount'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalLateCount}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalNeglectDays'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalNeglectDays}}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code =='totalOvertimeHours'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.totalOvertimeHours}}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>  
  </div>
</template>
<script>
import { 
  GetStaffAttendanceSummaryByCondition,
  GetRegisterOrgTree, // 部门
} from "@/api/personnelmanagement";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "wokerAttendance",
  components: { Pagination, HeaderContextmenu},
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    secretKey:{
      type:String
    }
  },
  data() {
    return {
      categoryList:[],
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        datetime_year: parseTime(
          new Date(new Date().getTime()),
          "{y}"
        ),
        last_dept:[]
      }, //搜索条件
      list: [], 
      options:[],
      defaultProps:{
        value:'id',
        label:'name',
        children:'children',
        checkStrictly: true
      }, // 默认对应的键值
      field_conf:{}
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if(listQuery.last_dept.length > 0){
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length-1];
      }else{
        listQuery.last_dept = '';
      } 
      GetStaffAttendanceSummaryByCondition({
        ...listQuery,
        secret_key:this.secretKey
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.field_conf = response.data.res_content.field_conf;
          if (this.$refs.table) { 
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(()=>{
            this.$refs.table.doLayout()
          })
        }else if(response.data.res_status_code == 50023){
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true,
          });
          location.reload();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true,
          });
        }
      });
    },
     // 处理数据
    tranKlTree(arr){
      if(!arr || !arr.length) return;
      return arr.map(item => ({
        id:item.id,
        name:item.name,
        children:this.tranKlTree(item.children)
      }))
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: "category" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.categoryList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 获取各级部门
      GetRegisterOrgTree({ user_info_required: 0,show_header:0 }).then(response => {
        if (response.data.res_status_code == 0) {
           this.options = JSON.parse(response.data.res_content);
           this.options = this.tranKlTree(this.options);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 导出
    handleDownload() {
      let listQuery = Object.assign({}, this.listQuery);
      if(listQuery.last_dept.length > 0){
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length-1];
      }else{
        listQuery.last_dept = '';
      } 
      listQuery.export_excel=1;     
      GetStaffAttendanceSummaryByCondition({
        ...listQuery,
        secret_key:this.secretKey
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        }else if(res.data.res_status_code == 50023){
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration:0,
            showClose: true,
          });
          location.reload();//重新加载当前页面
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration:0,
            showClose: true,
          });
        }
        
      });
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    }
  }
};
</script>

