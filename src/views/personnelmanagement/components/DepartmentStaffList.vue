<template>
<!-- 部门人员列表 -->
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.user_department_name' clearable filterable placeholder='请选择使用部门' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in departmentList" :key="item.user_department_name" :label="item.user_department_name" :value="item.user_department_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.owner' clearable filterable placeholder='请选择持有人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in ownerList" :key="item.owner" :label="item.owner" :value="item.owner">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入人员
       </el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column
        label=" "
        type="index"
        width="50">
      </el-table-column>
      <el-table-column label='使用部门' sortable="custom" prop='user_department_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.user_department_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='持有人' sortable="custom" prop='owner' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.owner }}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建信息' sortable="custom" prop='create_datetime' align="left">
        <template slot-scope="scope">
          <div>{{ scope.row.create_user_name}}</div>
          <div>{{parseTime(scope.row.create_datetime)}}</div>
        </template>
      </el-table-column>
      <el-table-column label='更新信息' sortable="custom" prop='update_datetime' align="left">
        <template slot-scope="scope">
          <div>{{ scope.row.update_user_name}}</div>
          <div>{{parseTime(scope.row.update_datetime)}}</div>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="depowership_company_asset_tbl" :id="activeTableRow.dep_ower_id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label='使用部门' prop='user_department_name'>
              <el-select v-trim v-model='formdata.user_department_name' clearable filterable placeholder='请选择使用部门' style="width:100%">
                <el-option v-for="item in departmentList" :key="item.user_department_name" :label="item.user_department_name" :value="item.user_department_name">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='持有人' prop='owner'>
              <el-input placeholder='持有人' v-trim v-model='formdata.owner' clearable></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" :disabled="disableSave" :icon="disableSave ? 'el-icon-loading' : ''" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true">
      <el-form ref="send" :rules="uploadrules" :model="formdata1" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile :files="formdata1.file_path" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" :disabled="disableFlag" :icon="disableFlag ? 'el-icon-loading' : ''" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetDepartmentOwerFullList,
  SaveDepowershipCompanyAssetInfo,
  UpdateCompanyAssetInfo,
  DeleteDepowershipCompanyAssetInfo,
  ImportDepowershipCompanyAsset,
  GetDepartmentList,
  GetOwnerByDepartment
} from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import Log from "@/components/Log";
export default {
  name: "assetManagement",
  components: { Pagination, Contextmenu, Log, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      exampleFile: process.env.BASE_Download_API+"Templates/人员部门.xlsx",
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      dialogTreeVisible: false,
      dialogUploadVisible: false,
      phoneList: [],
      simList: [],
      formdata: {},
      rules: {
        user_department_name: [
          { required: true, message: "请选择使用部门", trigger: "change" }
        ],
        owner: [
          { required: true, message: "请填写持有人", trigger: "blur" }
        ]
      },
      formdata1: {},
      uploadrules: {},
      departmentList: [],
      ownerList: [],
      disableFlag:false,
      disableSave:false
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
    parseTime,
    getList() {
      this.listLoading = true;
      GetDepartmentOwerFullList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetDepartmentList({user_department_name: ''}).then(res => {
        if (res.data.res_status_code == 0) {
          this.departmentList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
      // 获取所有持有人
      GetOwnerByDepartment({user_department_name: ''}).then(res => {
        if (res.data.res_status_code == 0) {
          this.ownerList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    // 获取部门对应的持有人
    handleGetownerList() {
      this.$set(this.listQuery, 'owner', '');
      GetOwnerByDepartment({user_department_name: this.listQuery.user_department_name}).then(res => {
        if (res.data.res_status_code == 0) {
          this.ownerList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, {});
      this.dialogFormVisible = true;
      this.type = "create";
      this.$nextTick(() =>{
        this.$refs["ruleForm"].clearValidate();
      })
    },
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow);
      this.dialogFormVisible = true;
      this.type = "edit";
      this.$nextTick(() =>{
        this.$refs["ruleForm"].clearValidate();
      })
    },
    //删除
    handleDelete() {
      this.$confirm("确定删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
      }).then(() => {
        DeleteDepowershipCompanyAssetInfo(this.activeTableRow).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "删除成功"
            });
            this.getList();
            this.getInfo();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      })
      .catch(() => {
        this.$message({
          type: "info",
          message: "已取消操作"
        });
      });
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          this.disableSave = true;
          let formdata = Object.assign({}, this.formdata);
          SaveDepowershipCompanyAssetInfo(formdata).then(response => {
            this.disableSave = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.getList();
              this.getInfo();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // 导入
    handleOpen() {
      this.dialogUploadVisible = true;
    },
    changeFile(i) {
      this.formdata1.file_path = i;
    },
    submitFile() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          this.disableFlag = true;
          ImportDepowershipCompanyAsset(this.formdata1).then(response => {
            this.disableFlag = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功"
              });
              this.dialogUploadVisible = false;
              this.getList();
              this.getInfo();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
      this.$refs.table.setCurrentRow(row); // 选中当前行
    }
  }
};
</script>
<style lang="scss" scoped>
.phoneList{
  padding: 5px 3px;
  border-radius: 5px;
}
.phoneList:hover{
  background: #eee;
}
 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
</style>

