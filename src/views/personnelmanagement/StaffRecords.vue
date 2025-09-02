<template>
  <div class="app-container">
    <div class="wrapper" v-if="isupcheck">
      <div class="filter-container">
        <el-input placeholder='员工工号' v-trim v-model='listQuery.staff_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input placeholder='员工姓名' v-trim v-model='listQuery.staff_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model='listQuery.staff_status' clearable filterable multiple placeholder='员工状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value">
          </el-option>
        </el-select>
        <el-date-picker type="date" placeholder='入职时间起' v-trim v-model='listQuery.entry_date_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='入职日期止' v-trim v-model='listQuery.entry_date_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='转正日期起' v-trim v-model='listQuery.full_date_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='转正日期止' v-trim v-model='listQuery.full_date_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='离职日期始' v-trim v-model='listQuery.dimission_date_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='离职日期止' v-trim v-model='listQuery.dimission_date_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-select v-trim v-model='listQuery.category' clearable filterable placeholder='类目' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in categoryList" :key="item.value" :label="item.name" :value="item.value">
          </el-option>
        </el-select>
        <el-input placeholder='ID' v-trim v-model='listQuery.id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-cascader v-trim v-model="listQuery.last_dept" placeholder='部门' :props="defaultProps" class="filter-item" :options="options" style="width: 500px;" clearable></el-cascader>
        <el-checkbox label='当月在职' v-trim v-model='listQuery.filtered_monthly_work' :true-label='1' :false-label='0' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" icon="el-icon-plus" @click="handleCreate">新增</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleOpen" v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" :loading="downloading" @click="handleDownload">导出</el-button>
        <el-button v-waves class="filter-item" type="danger" :disabled="multipleSelection.length > 1?false:true" @click="handleBatchDel">批量删除</el-button>
      </div>
      <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row class="tablestyleadv" @header-contextmenu="openHeaderMenu" @row-contextmenu="openMenu" @row-click="openMenu" @header-dragend="handleDragent" style="width: 100%;" 
      :height="height-50-summaryHeight" header-cell-class-name="headerstyle" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center"></el-table-column>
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
          <el-table-column v-if="item.field_code =='staff_status'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <el-tag type='success' v-if="scope.row.staff_status=='1'">正式</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='2'">新进</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='3'">劳务</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='4'">试用</el-tag>
              <el-tag type='success' v-if="scope.row.staff_status=='5'">转正</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='6'">实习</el-tag>
              <el-tag type='info' v-if="scope.row.staff_status=='7'">离职</el-tag>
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
          <el-table-column v-if="item.field_code =='station'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.station}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='entry_date'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
          </el-table-column>
          <el-table-column v-if="item.field_code =='full_date'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
          </el-table-column>
          <el-table-column v-if="item.field_code =='dimission_date'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
          </el-table-column>
          <el-table-column v-if="item.field_code =='residual_annual_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.residual_annual_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='basic_salary'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.basic_salary}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='post_wages'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.post_wages}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='social_security_base'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.social_security_base}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='housing_fund_base'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.housing_fund_base}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='special_deductions'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.special_deductions}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='create_user_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.create_user_name}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='create_time'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
          </el-table-column>
          <el-table-column v-if="item.field_code =='update_user_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.update_user_name}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='update_time'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
          </el-table-column>
        </template>
      </el-table>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
            <span>删除</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log showType="text" type="StaffArchives" :id="activeTableRow.id" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <el-dialog :title="type==1?'新增':'修改'" top="5vh" :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" width="600px">
        <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
          <el-form-item label="工号" prop="staff_no">
            <el-input :disabled="type==2" placeholder="请输入工号" v-trim v-model="formdata.staff_no" style="width:100%;">
            </el-input>
          </el-form-item>
          <el-form-item label="姓名" prop="staff_name">
            <el-input :disabled="type==2" placeholder="请输入姓名" v-trim v-model="formdata.staff_name" style="width:100%;">
            </el-input>
          </el-form-item>
          <el-form-item label="部门" prop="last_dept">
            <el-cascader v-if="dialogFormVisible" v-trim v-model="formdata.last_dept" placeholder='部门' :props="defaultPropsAdd" class="filter-item" :options="options" ref="cascader1" style="width:100%;" clearable></el-cascader>
          </el-form-item>
          <el-form-item label="类目" prop="category">
            <el-select v-trim v-model='formdata.category' clearable filterable placeholder='类目' style="width:100%;">
              <el-option v-for="item in categoryList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="状态" prop="staff_status">
            <el-select v-trim v-model='formdata.staff_status' clearable filterable placeholder='员工状态' style="width:100%;">
              <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="岗位" prop="station">
            <el-input placeholder="请输入岗位" style="width:100%;" v-trim v-model="formdata.station">
            </el-input>
          </el-form-item>
          <el-form-item label="入职日期" prop="entry_date">
            <el-date-picker type="date" placeholder='入职时间' style="width:100%;" v-trim v-model='formdata.entry_date' value-format="yyyy-MM-dd"></el-date-picker>
          </el-form-item>
          <el-form-item label="转正日期" prop="full_date">
            <el-date-picker type="date" placeholder='转正日期' style="width:100%;" v-trim v-model='formdata.full_date' value-format="yyyy-MM-dd"></el-date-picker>
          </el-form-item>
          <el-form-item label="离职日期" prop="dimission_date">
            <el-date-picker type="date" placeholder='离职日期' style="width:100%;" v-trim v-model='formdata.dimission_date' value-format="yyyy-MM-dd"></el-date-picker>
          </el-form-item>
          <el-form-item label="年假(小时)" prop="total_annual_leave">
            <el-input placeholder="请输入年假(小时)" style="width:100%;" v-trim v-model="formdata.total_annual_leave">
            </el-input>
          </el-form-item>
          <el-form-item :label="formdata.staff_status == '6'?'基本薪资(小时)':'基本薪资(月)'" prop="basic_salary">
            <el-input placeholder="请输入基本薪资" style="width:100%;" v-trim v-model="formdata.basic_salary">
            </el-input>
          </el-form-item>
          <el-form-item v-if="formdata.staff_status != '6'" label="岗位薪资" prop="post_wages">
            <el-input placeholder="请输入岗位薪资" style="width:100%;" v-trim v-model="formdata.post_wages">
            </el-input>
          </el-form-item>
          <el-form-item v-if="formdata.staff_status != '6'" label="社保基数" prop="social_security_base">
            <el-input placeholder="请输入社保基数" style="width:100%;" v-trim v-model="formdata.social_security_base">
            </el-input>
          </el-form-item>
          <el-form-item v-if="formdata.staff_status != '6'" label="公积金基数" prop="housing_fund_base">
            <el-input placeholder="请输入公积金基数" style="width:100%;" v-trim v-model="formdata.housing_fund_base">
            </el-input>
          </el-form-item>
          <el-form-item v-if="formdata.staff_status != '6'" label="专项扣除费用" prop="special_deductions">
            <el-input placeholder="请输入专项扣除费用" style="width:100%;" v-trim v-model="formdata.special_deductions">
            </el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button type="primary" :disabled="disableSave" :icon="disableSave ? 'el-icon-loading' : ''" @click="submitApply('send')">保存</el-button>
        </div>
      </el-dialog>
      <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true">
        <el-form ref="send1" label-position="left" label-width="180px">
          <el-form-item label="下载模板">
            <a target="view_window" :href="exampleFile">
              <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="上传文件">
            <UploadFile :files="file_url" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogUploadVisible = false">取消</el-button>
          <el-button type="primary" :disabled="disableFlag" :icon="disableFlag ? 'el-icon-loading' : ''" @click="submitFile()">确认</el-button>
        </div>
      </el-dialog>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
    <VerifyPassword ref="VerifyPassword" v-trim v-model="isupcheck" @password="handlePassword"></VerifyPassword>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
  </div>
</template>
<script>
import {
  GetStaffArchivesByCondition,
  AddStaffArchives,
  EditStaffArchives,
  ImportStaffFilesInfo,
  DeleteStaffArchivesById,
  GetRegisterOrgTree // 部门
} from "@/api/personnelmanagement";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import Log from "./components/Log";
import VerifyPassword from "./components/VerifyPassword";
import md5 from "@/utils/md5"; // md5进行加密
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "staffRecords",
  components: { Pagination, Log, UploadFile, Contextmenu, VerifyPassword, HeaderContextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      categoryList:[], // 类目
      activeTableRow: {},
      exampleFile:
        process.env.BASE_Download_API + "Templates/staff_archives.xlsx",
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        last_dept: []
      }, //搜索条件
      list: [],
      statusList: [],
      type: 1,
      dialogFormVisible: false,
      formdata: {},
      dialogUploadVisible: false,
      file_url: "",
      isupcheck: false,
      summary: false,
      summaryHeight: 0,
      options: [], // 各级部门
      defaultProps: {
        value: "id",
        label: "name",
        children: "children",
        checkStrictly: true
      }, // 默认对应的键值
      defaultPropsAdd: {
        value: "id",
        label: "name",
        children: "children",
      }, // 默认对应的键值
      secret_key:'',
      disableFlag:false, // 导入禁用
      disableSave:false,
      field_conf: {},
      downloading:false,
      multipleSelection:[],
    };
  },
  computed: {
    rules: function() {
      const rules = {
        staff_no: [{ required: true, message: "请输入工号", trigger: "blur" }],
        staff_name: [
          { required: true, message: "请输入姓名", trigger: "blur" }
        ],
        last_dept: [
          { required: true, message: "请选择部门", trigger: "change" }
        ],
        staff_status: [
          { required: true, message: "请选择状态", trigger: "change" }
        ],
        station: [
          { required: true, message: "请选择岗位", trigger: "blur" }
        ],
        entry_date: [
          { required: true, message: "请选择入职日期", trigger: "change" }
        ],
        category:[
          { required: true, message: "请选择类目", trigger: "change" }
        ],
        // full_date: [
        //   { required: true, message: "请选择转正日期", trigger: "change" }
        // ],
        basic_salary: [
          { required: true, message: "请填写基本薪资", trigger: "blur" }
        ]
      };
      return rules;
    }
  },
  created() {
    // 获取信息
    this.getInfo();
  },
  watch: {
    isupcheck(val) {
      if (val) {
        this.getList();
        this.$nextTick(() => {
          this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
          });
        });
      }
    }
  },
  methods: {
    checkPermissionByMeta,
    md5, // md5加密
    // 获取密码
    handlePassword(password){
      this.secret_key = this.md5(password);
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if (listQuery.staff_status) {
        listQuery.staff_status = listQuery.staff_status.join(",");
      }
      if (listQuery.last_dept.length > 0) {
        listQuery.last_dept =
          listQuery.last_dept[listQuery.last_dept.length - 1];
      } else {
        listQuery.last_dept = "";
      }
      GetStaffArchivesByCondition({
        ...listQuery,
        secret_key:this.secret_key
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.field_conf = response.data.res_content.field_conf;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          });
        }else if(response.data.res_status_code == 50023){
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true,
          });
          location.reload();
        }else {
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
    tranKlTree(arr) {
      if (!arr || !arr.length) return;
      return arr.map(item => ({
        id: item.id,
        name: item.name,
        children: this.tranKlTree(item.children)
      }));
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
      GetBaseDataByCodetype({ codetype: "staff_status" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.statusList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 获取各级部门
      GetRegisterOrgTree({ user_info_required: 0,show_header:0 }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.options = JSON.parse(response.data.res_content);
            this.options = this.tranKlTree(this.options);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 跳转
    handleCreate() {
      this.dialogFormVisible = true;
      this.type = 1;
      this.formdata = Object.assign({}, {}); // copy obj
      this.$nextTick(() => {
        this.$refs["send"].clearValidate();
      });
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.type = 2;
      this.$set(this.formdata, "last_dept", []);
      this.$nextTick(() => {
        this.$refs["send"].resetFields();
        this.formdata = Object.assign({}, item); // copy obj
        this.formdata.total_annual_leave = this.formdata.residual_annual_leave * 8;
        this.$set(this.formdata, "last_dept", item.dept_no_list);
      });
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          if (formdata.last_dept.length > 0) {
            formdata.last_dept =
              formdata.last_dept[formdata.last_dept.length - 1];
          } else {
            formdata.last_dept = "";
          }
          this.disableSave = true;
          if (this.type == 1) {
            AddStaffArchives({
              ...formdata,
              secret_key:this.secret_key
            }).then(response => {
              this.disableSave = false;
              if (response.data.res_status_code == 0) {
                this.dialogFormVisible = false;
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.getList();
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
          } else {
            EditStaffArchives({
              ...formdata,
              secret_key:this.secret_key
            }).then(response => {
              this.disableSave = false;
              if (response.data.res_status_code == 0) {
                this.dialogFormVisible = false;
                this.$message({
                  type: "success",
                  message: "保存成功",
                });
                this.getList();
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
          }
        }
      });
    },
    handleOpen() {
      this.dialogUploadVisible = true;
      this.$set(this,'file_url','');
    },
    changeFile(i) {
      this.file_url = i;
    },
    submitFile() {
      this.disableFlag = true;
      ImportStaffFilesInfo({ 
        filePath: this.file_url,
        secret_key:this.secret_key
        }).then(response => {
          this.disableFlag = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "导入成功"
          });
          this.dialogUploadVisible = false;
          this.getList();
        } else if(response.data.res_status_code == 50023){
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true,
          });
          location.reload();
        }else {
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true,
          });
        }
      });
    },
    // 导出
    handleDownload() {
      let listQuery = Object.assign({}, this.listQuery);
      if (listQuery.staff_status) {
        listQuery.staff_status = listQuery.staff_status.join(",");
      }
      if (listQuery.last_dept.length > 0) {
        listQuery.last_dept =
          listQuery.last_dept[listQuery.last_dept.length - 1];
      } else {
        listQuery.last_dept = "";
      }
      listQuery.export_excel = 1;
      this.downloading = true
      GetStaffArchivesByCondition({
        ...listQuery,
        secret_key:this.secret_key
      }).then(res => {
        this.downloading = false
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        }else if(res.data.res_status_code == 50023){
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration:0,
            showClose: true,
          });
          location.reload();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration:0,
            showClose: true,
          });
        }
      });
    },
    handleSelectionChange(val){
      this.multipleSelection = val;
    },
    // 批量删除
    handleBatchDel(){
      let userId = '';
      let arr = this.multipleSelection.map(item => item.id);
      userId = arr.join(',');
      this.delUser(userId)
    },
    handleDelete(row){
      this.delUser(row.id)
    },
    delUser(userId) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteStaffArchivesById({ 
            id: userId,
            secret_key:this.secret_key 
            }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList();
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
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    parseTime(row, column) {
      if (column.property == "entry_date")
        return parseTime(row.entry_date, "{y}-{m}-{d}");
      if (column.property == "full_date")
        return parseTime(row.full_date, "{y}-{m}-{d}");
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "update_time") return parseTime(row.update_time);
      if (column.property == "dimission_date")
        return parseTime(row.dimission_date, "{y}-{m}-{d}");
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
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    /* getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["basic_salary"] = data.map(item => Number(item["basic_salary"]));
      values["post_wages"] = data.map(item => Number(item["post_wages"]));
      values["special_deductions"] = data.map(item =>
        Number(item["special_deductions"])
      );
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = "单页合计：";
          return;
        }
        switch (column.property) {
          case "basic_salary":
            sums[index] = this.amountFormat(this.sum(values["basic_salary"]));
            break;

          case "post_wages":
            sums[index] = this.amountFormat(this.sum(values["post_wages"]));
            break;
          case "special_deductions":
            sums[index] = this.amountFormat(
              this.sum(values["special_deductions"])
            );
            break;

          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    }, */
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"员工工号","model":"staff_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"员工姓名","type":"input","model":"staff_name"},{"type":"select","placeholder":"员工状态","model":"staff_status","data":"statusList","func":"GetBaseDataByCodetype","label":"name","value":"value"},{"type":"datepicker","placeholder":"入职时间起","model":"entry_date_from"},{"type":"datepicker","placeholder":"入职日期止","model":"entry_date_to"},{"placeholder":"转正日期起","model":"full_date_from","type":"datepicker"},{"type":"datepicker","placeholder":"转正日期止","model":"full_date_to"},{"model":"dimission_date_from","placeholder":"离职日期始","type":"datepicker"},{"model":"dimission_date_to","placeholder":"离职日期止","type":"datepicker"}],"add":{"show":true,"link":""},"table":[{"label":"工号","type":"text","prop":"staff_no","content":"staff_no"},{"label":"姓名","prop":"staff_name","content":"staff_name","type":"text"},{"label":"状态","prop":"staff_status","content":"staff_status","type":"tag","enum":[{"type":"success ","status_code":"1","status":"正式"},{"type":"primary","status_code":"2","status":"新进"},{"status_code":"3","type":"primary","status":"劳务"},{"type":"primary","status_code":"4","status":"试用"},{"type":"success ","status_code":"5","status":"转正"},{"type":"primary","status_code":"6","status":"实习"},{"type":"info","status_code":"7","status":"离职"}]},{"label":"所属部门","type":"text","prop":"department","content":"department"},{"label":"所属岗位","type":"text","prop":"station","content":"station"},{"label":"入职日期","type":"time","prop":"entry_date","content":"entry_date"},{"label":"转正日期","type":"time","prop":"full_date","content":"full_date"},{"label":"社保基数","type":"text","prop":"social_security_base","content":"social_security_base"},{"label":"公积金基数","type":"text","prop":"housing_fund_base","content":"housing_fund_base"},{"label":"专项扣除费用","type":"text","prop":"special_deductions","content":"special_deductions"},{"label":"创建人","type":"text","prop":"create_user_name","content":"create_user_name"},{"label":"创建时间","type":"time","prop":"create_time","content":"create_time"},{"label":"修改人","type":"text","prop":"update_user_name","content":"update_user_name"},{"label":"修改时间","type":"time","prop":"update_time","content":"update_time"}],"name":"staffRecords","file":"personnelmanagement","pagesize":"50","port":"GetStaffArchivesByCondition"}
</script>

