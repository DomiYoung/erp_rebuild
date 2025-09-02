<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='用户姓名' v-trim v-model='listQuery.user_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='登录ID' v-trim v-model='listQuery.login_id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.role_code" placeholder="角色" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in roleList" :key="item.id" :label="item.text" :value="item.id">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='用户姓名' sortable="custom" prop='user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='登录ID' sortable="custom" prop='login_id' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.login_id}}</span>
        </template>
      </el-table-column>
      <el-table-column label='角色' sortable="custom" prop='roles' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.roles}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' sortable="custom" prop='action_flag' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.action_flag=='1'">可用</el-tag>
          <el-tag type='info' v-if="scope.row.action_flag=='0'">停用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='锁定状态' sortable="custom" prop='login_lock_status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.login_lock_status==0">正常</el-tag>
          <el-tag type='info' v-if="scope.row.login_lock_status==1">锁定</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='是否子账号' sortable="custom" prop='login_account_type' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.login_account_type==1">子账号</el-tag>
          <el-tag type='primary' v-if="scope.row.login_account_type==0">主账号</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" :formatter="parseTime">
      </el-table-column>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="310" class-name="small-padding ">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleEdit(scope.row)" icon="el-icon-edit">
            编辑</el-button>
          <el-button type="danger" size="mini" :disabled="scope.row.action_flag=='0'?true:false" @click="handleDelete(scope.row)" icon="el-icon-delete">禁用</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini"  icon="el-icon-document-copy" v-if="checkPermissionByMeta('CopyUserInfo',this.$route.meta.page_functions)==='9'" @click.native="handleCopyUser(activeTableRow)">
          <span>复制用户</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-if="checkPermissionByMeta('CopyUserInfo',this.$route.meta.page_functions)==='9'" icon="el-icon-refresh-right" @click.native="handleResetPassword(activeTableRow)">
          <span>重置密码</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-if="checkPermissionByMeta('edit',this.$route.meta.page_functions)==='9'" icon="el-icon-unlock" @click.native="handleUnlock(activeTableRow)" :disabled="activeTableRow.login_lock_status==0?true:false">
          <span>解锁</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-if="checkPermissionByMeta('edit',this.$route.meta.page_functions)==='9'" icon="el-icon-remove-outline" @click.native="handleDelete(activeTableRow)" :disabled="activeTableRow.action_flag=='0'?true:false">
          <span>禁用</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log showType="text" type="erpa_user_tbl" :id="activeTableRow.id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 复制用户dialog -->
    <el-dialog title="复制用户" :visible.sync="dialogVisible" :append-to-body="true" width="600px">
      <el-form ref="formSend" :model="formdata" :rules="formRules" label-position="right" label-width="100px">
        <el-form-item label="复制用户:" prop="copytarget_user_name">
          <span>{{formdata.copytarget_user_name}}</span>
        </el-form-item>
        <el-form-item label="新用户名:" prop="user_name">
          <el-input placeholder='请输入新用户名' v-trim v-model='formdata.user_name' clearable/>
        </el-form-item>
        <el-form-item label="新用户密码:" prop="login_pwd">
          <el-input type="password" placeholder='请输入新用户密码' v-trim v-model='formdata.login_pwd' clearable/>
        </el-form-item>
        <el-form-item label="联系电话:" prop="phone">
          <el-input type="text" placeholder='请输入新用户联系电话' v-trim v-model='formdata.phone' clearable/>
        </el-form-item>
          <el-checkbox v-trim v-model="formdata.is_copyrole" :true-label="1" :false-label="0">复制用户角色</el-checkbox>
          <el-checkbox v-trim v-model="formdata.is_copyshop" :true-label="1" :false-label="0">复制用户店铺</el-checkbox>
          <el-checkbox v-trim v-model="formdata.is_copybrand" :true-label="1" :false-label="0">复制用户品牌</el-checkbox>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCopyUser()" :loading="copyUserBtnLoading">确认</el-button>
      </div>
    </el-dialog>
    <!-- 重置密码 -->
    <el-dialog title="重置密码" :visible.sync="resetPasswordDialogVisible" :append-to-body="true" width="600px">
      <el-form ref="resetPasswordFormSend" :model="resetPasswordFormdata" :rules="resetPasswordFormRules" label-position="right" label-width="100px">
        <el-form-item label="用户名:" prop="user_name">
          <span>{{resetPasswordFormdata.user_name}}</span>
        </el-form-item>
        <el-form-item label="密码:" prop="login_pwd">
          <el-input type="password" placeholder='请输入密码' v-trim v-model='resetPasswordFormdata.login_pwd' clearable/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="resetPasswordDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitResetPassword()" :loading="resetPasswordBtnLoading">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetUserList,
  GetRoleTree,
  DisableUser,
  EnableUserLogin,
  CopyUserInfoById,
  ResetUserPWD
} from "@/api/system";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Log from "@/components/Log";
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "userList",
  components: { Pagination, Contextmenu, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    const validatePhone = (rule, value, callback) => {
      let reg = /^(?:(?:\+|00)86)?1\d{10}$/g;
      if (value === "") {
        callback(new Error("请输入手机号"));
      } else if (!reg.test(value)) {
        callback(new Error("请输入正确的手机号"));
      } else {
        callback();
      }
    };
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      roleList: [],
      activeTableRow: {},
      dialogVisible: false,
      copyUserBtnLoading: false,
      formdata: {
        copytarget_user_name: '',
        copytarget_user_id: '', // 复制目标id
        user_name: '', // 新建的用户名
        login_pwd: 'Jinjia!23', // 密码：默认Jinjia!23
        phone: '', // 联系电话
        is_copyshop: 1, // 是否复制店铺权限 0否，1是
        is_copyrole: 1, // 是否复制角色权限 0否，1是
        is_copybrand: 1, // 是否复制品牌权限 0否，1是
      },
      formRules: {
        user_name: [
          {required: true, message: '请输入新用户名称', trigger: 'blur'},
        ],
        login_pwd: [
          {required: true, message: '请输入新用户密码', trigger: 'blur'},
        ],
        phone: [
          {required: true, validator: validatePhone, trigger: 'blur'},
        ],
        
      },
      resetPasswordDialogVisible: false,
      resetPasswordBtnLoading: false,
      resetPasswordFormdata: {
        user_id: '',
        user_name: '',
        login_pwd: 'Jinjia!23',
      },
      resetPasswordFormRules: {
        login_pwd: [
          {required: true, message: '请输入用户密码', trigger: 'blur'},
        ],
      },
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name));
    }
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  methods: {
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true;
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery));
      GetUserList(this.listQuery).then(response => {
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
      GetRoleTree().then(response => {
        if (response.data.res_status_code == 0) {
          this.roleList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 跳转
    linkTo() {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "userDetail",
        query: {
          t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
          parent_t: this.$route.query.t
        }
      });
    },
    parseTime(row, column) {
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    handleEdit(row) {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "userDetail",
        query: {
          t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
          id: row.id,
          parent_t: this.$route.query.t
        }
      });
    },
    // 复制用户
    handleCopyUser(row) {
      this.dialogVisible = true;
      this.copyUserBtnLoading = false;
      this.$nextTick(() => {
        this.$refs['formSend'].resetFields();
        setTimeout(() => {
         this.$set(this.formdata, 'copytarget_user_name', row.user_name);
         this.$set(this.formdata, 'copytarget_user_id', row.id); 
        });
      })
    },
    // 复制用户submit
    submitCopyUser() {
      this.$refs['formSend'].validate(valid => {
        if(valid) {
          this.copyUserBtnLoading = true;
          CopyUserInfoById(this.formdata).then(res => {
            this.copyUserBtnLoading = false;
            if(res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "复制成功"
              });
              this.dialogVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 重置密码
    handleResetPassword(row) {
      this.resetPasswordDialogVisible = true;
      this.resetPasswordBtnLoading = false;
      this.$set(this.resetPasswordFormdata, 'user_name', row.user_name);
      this.$set(this.resetPasswordFormdata, 'user_id', row.id);
    },
    // 重置密码submit
    submitResetPassword() {
      this.$refs['resetPasswordFormSend'].validate(valid => {
        this.resetPasswordBtnLoading = true;
        if(valid) {
          ResetUserPWD(this.resetPasswordFormdata).then(res => {
            this.resetPasswordBtnLoading = false;
            if(res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "重置成功"
              });
              this.resetPasswordDialogVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    handleDelete(row) {
      this.$confirm("确认禁用?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DisableUser({ user_id: row.id }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "禁用成功"
              });
              this.getList();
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
            message: "已取消"
          });
        });
    },
    handleUnlock(row) {
      this.$confirm("确认解锁?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          EnableUserLogin({ user_id: row.id }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "解锁成功"
              });
              this.getList();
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
            message: "已取消"
          });
        });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"input","placeholder":"用户姓名","model":"user_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"登录ID","model":"login_id"}],"add":{"show":true,"link":"userDetail"},"table":[{"prop":"user_name","content":"user_name","type":"text","label":"用户姓名"},{"label":"登录ID","prop":"login_id","type":"text","content":"login_id"},{"label":"角色","prop":"roles","content":"roles","type":"text"},{"label":"状态","prop":"action_flag","content":"action_flag","type":"tag","enum":[{"type":"primary","status_code":"1","status":"可用"},{"type":"info","status_code":"0","status":"停用"}]},{"label":"创建时间","type":"time","prop":"create_time","content":"create_time"},{"label":"更新时间","prop":"update_time","content":"update_time","type":"time"}],"name":"userList","file":"system","pagesize":"50","port":"GetUserList"}
</script>


