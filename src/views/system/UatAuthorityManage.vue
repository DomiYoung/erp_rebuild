<template>
  <div class="app-container">
    <div class="filter-container">
        <el-input placeholder='员工姓名' v-trim v-model='listQuery.user_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input placeholder='登录账户' v-trim v-model='listQuery.login_id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.role" placeholder="请输入角色" clearable filterable style="width: 200px;" class="filter-item">
          <el-option v-for="item in roleList" :key="item.id" :label="item.text" :value="item.id"></el-option>
        </el-select>
        <el-input placeholder='请输入添加人' v-trim v-model='listQuery.create_user' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input placeholder='请输入添加备注' v-trim v-model='listQuery.remark' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.action_status" placeholder="状态" clearable filterable style="width: 100px;" class="filter-item">
          <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"></el-option>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        <el-button v-waves class="filter-item" type="danger" icon="el-icon-delete" :disabled="multipleSelection.length > 1?false:true" @click="handleBatchDel">批量移除</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height" header-cell-class-name="headerstyle" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55"></el-table-column>
      <el-table-column label='员工工号' sortable prop='user_id' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.user_id}}</span>
        </template>
      </el-table-column>
      <el-table-column label='员工姓名' sortable prop='user_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='登录账户' sortable prop='login_id' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.login_id}}</span>
        </template>
      </el-table-column>
      <el-table-column label='手机号' sortable prop='phone' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.phone}}</span>
        </template>
      </el-table-column>
      <el-table-column label='角色' sortable prop='roles' width="550" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.roles}}</span>
        </template>
      </el-table-column>
      <el-table-column label='有效时间' sortable align="left" width="150">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.action_begin_date,"{y}-{m}-{d}")}}</span><span>~</span>
          <span>{{ parseTime(scope.row.action_end_date,"{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>  
      <el-table-column label='添加备注' sortable prop='remark' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='添加人' sortable prop='create_user_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='添加时间' sortable prop="create_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time,"{y}-{m}-{d}")}}</span>
        </template>
      </el-table-column>
      <el-table-column label='操作' align="left">
        <template slot-scope="scope">
          <el-button type="danger" @click="handleClickDel(scope.row)" size="small">删除</el-button>
        </template>
      </el-table-column>
    </el-table> 
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="添加员工" :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" width="1000px">
      <div class="formFlex">
        <div class="fl">
          <el-tabs v-trim v-model="activeName" @tab-click="clearData">
            <el-tab-pane label="角色" name="first">
              <el-select v-trim v-model="formdata.role_name" placeholder="请输入角色" clearable filterable multiple style="width: 100%" class="filter-item" @change="getRoleTreeList">
                <el-option v-for="item in roleList" :key="item.id" :label="item.text" :value="item.id"></el-option>
              </el-select>
              <el-tree v-if="roleTreeList&&roleTreeList.length>0" :data="roleTreeList" ref="roleTree" show-checkbox default-expand-all :highlight-current="true" node-key="role_code" :expand-on-click-node="false" @check-change="handleRoleChange" :props="defaultProps">
                <span class="custom-tree-node" slot-scope="{ node,data }">
                  <span class="fz-s">{{ node.label }}</span>
                  <span class="fz-s" v-if="data.user_count">({{ data.user_count }}个员工)</span>
                  <span class="fz-s">{{ data.user_name }}</span>
                  <span class="fz-s" v-if="data.login_id">({{ data.login_id }})</span>
                  <span class="fz-s" style="color:#909399">{{ data.roles }}</span>
                </span>
              </el-tree>
            </el-tab-pane>
            <el-tab-pane label="员工" name="second">
              <el-input placeholder="请输入员工姓名" clearable filterable remote v-trim v-model='formdata.user_name' @clear="clearData" @input="getUserTree"></el-input>
              <el-tree v-if="userTreeList&&userTreeList.length>0" class="el-treeL" :data="userTreeList" ref="userTree" show-checkbox :highlight-current="true" node-key="id" :default-expand-all="true" :expand-on-click-node="false"  @check-change="handleUserChange" :props="defaultProps2">
                <span class="custom-tree-node" slot-scope="{ node }">
                  <span class="fz-s">{{ node.label }}</span>
                </span>
              </el-tree>
            </el-tab-pane>
          </el-tabs>
        </div>
        <div v-if="userCheckList && userCheckList.length>0" class="fr">
          <p>已选择{{userCheckList.length}}个员工</p>
          <div class="userName" v-for="(item,index) in userCheckList" :key='index'>
            <p v-if="item.user_name">{{ item.user_name }}({{ item.login_id }})</p>
            <i v-if="item.user_name" class="el-icon-close iconClas" style="display:block" @click="delUserCheck(item,index)" ></i>
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="openCauseDia()">确定</el-button>
      </div>
    </el-dialog>  
    <el-dialog title="备注信息" :visible.sync="dialogCauseVisible" :close-on-click-modal="false" :append-to-body="true" width="600px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="130px">
        <el-form-item label='有效日期' prop='action_date'>
          <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="formdata.action_date" style="width: 300px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label='添加原因' prop='remark'>
          <el-input placeholder="请输入原因" type="textarea" :rows="3" v-trim v-model='formdata.remark' style="width:300px"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCauseVisible = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitApply('send')">确定</el-button>
      </div>
    </el-dialog>
  </div>    
</template>
<script>
import { 
  GetUATUserList, 
  GetRoleList,
  GetUserList, 
  GetRoleTree, 
  GetRoleListForUAT, 
  GetUserListForUAT,
  SaveUATRole,
  DeleteUATRole
} from "@/api/system";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; 
export default {
  name:"UatAuthorityManage",
  components: { Pagination },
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
      listQuery:{
        page_size: 50,
        page_no: 1,
        
      },
      statusList:[
        {
          name:'生效中',
          value:1
        },
        {
          name:'已过期',
          value:2
        }
      ],
      listLoading:false,
      list:[],
      roleList:[],
      formdata:{
        user_name:"",
        role_name:"",
        action_date:[],
        remark:""
      },
      roleTreeList:[],
      userTreeList:[],
      multipleSelection:[],
      dialogFormVisible:false,
      dialogCauseVisible:false,
      activeName: 'first',
      defaultProps: {
        children: "user_list",
        label: "role_name"
      },
      defaultProps2:{
        label: "name"
      },
      userCheckList:[],
      roleCheckList:[],
      rules:{
        action_date:[{ required: true,message: "请输入有效日期",trigger: "change"}],
        remark:[{ required: true,message: "请输入原因",trigger: "blur"}]
      },
      btnLoading:false,
      idList:[],
    }

  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods:{
    parseTime,
    getInfo(){
      // 获取角色下拉列表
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
    getList(){
      this.listLoading = true;
      GetUATUserList(this.listQuery).then(response => {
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
    handleFilter(){
      this.listQuery.page_no = 1
      this.getList();
    },
    handleAdd(){
      this.dialogFormVisible = true
      this.clearData()
      this.userCheckList = []
      this.idList = []
    },
    //批量删除
    handleBatchDel(){
      let userId = '';
      let arr = this.multipleSelection.map(item => item.id);
      userId = arr.join(',');
      this.delUser(userId)
    },
    
    //单行删除
    handleClickDel(row){
      this.delUser(row.id)
    },
    delUser(userId){
      this.$confirm('确认删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(()=>{
        DeleteUATRole({ids:userId}).then(response => {
          if(response.data.res_status_code == 0){
            this.$message({
              type: "success",
              message: "删除成功"
            });
            this.getList();
          }else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });          
      });
      
    },
    handleSelectionChange(val){
      this.multipleSelection = val;
    },
    // 获取角色列表
    getRoleTreeList(){
      var query = Object.assign({}, this.formdata);
      if (query.role_name) {
        query.role_name = query.role_name.join(",");
      }
      GetRoleListForUAT({role_name:query.role_name}).then(response => {
        if (response.data.res_status_code == 0) {
          this.roleTreeList = response.data.res_content;
          let idList = [...new Set(this.idList)]
          if(this.roleTreeList){
            this.roleTreeList.forEach(item => {
              item.user_list.forEach(element=>{
                element.role_code = item.role_code + ',|;' + element.id
                this.$nextTick(()=>{
                  if(idList.indexOf(element.id)>-1){
                    this.$refs.roleTree.setChecked(element.role_code,true)
                  }
                })
              })
            })
          } 
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 获取用户列表
    getUserTree(){
      GetUserListForUAT({user_name:this.formdata.user_name}).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(this,'userTreeList',response.data.res_content)
          let idList = [...new Set(this.idList)]
          this.$nextTick(()=>{
            if(this.userTreeList&&this.userTreeList.length>0){
              this.userTreeList.forEach((element)=>{
                if(idList.indexOf(element.id)>-1){
                  this.$refs.userTree.setChecked(element.id,true)
                }
              })
            }
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 去重方法
    unique(arr1) {
      const res = new Map();
      return arr1.filter((a) => !res.has(a.user_name) && res.set(a.user_name, 1))
    },
    //角色状态改变
    handleRoleChange(data,checked){
      if(checked){
        let roleCheckedList = this.$refs.roleTree.getCheckedNodes();
        roleCheckedList.forEach(el=>{
          if(!el.user_list){
            this.userCheckList.push(el)
            this.idList.push(el.id)
          }
        })
        //其他角色有相同用户选中状态
        this.roleTreeList.forEach(a=>{
          a.user_list.forEach(b=>{
            if(b.id == data.id){
              this.$refs.roleTree.setChecked(b.role_code,true)
            }
          })
        })
      }else{
        this.userCheckList.forEach((element,index)=>{
          if(element.id == data.id){
            let index1 = this.idList.indexOf(data.id)
            if(index1 != -1){
              this.idList.splice(index1,1)
            }
            let index2 = this.userCheckList.indexOf(element);
            if(index2 != -1){
              this.userCheckList.splice(index2,1)
            }
            //取消其他角色有相同用户选中状态
            this.roleTreeList.forEach(a=>{
              a.user_list.forEach(b=>{
                if(b.id == data.id){
                  this.$refs.roleTree.setChecked(b.role_code,false)
                }
              })
            })
          }
        })
      }
      this.userCheckList = this.unique(this.userCheckList);
      this.idList = [...new Set(this.idList)]
    },
    // 用户状态改变
    handleUserChange(data,checked){
      if(checked){
        this.userCheckList.push(data)
        this.idList.push(data.id)
      }else{
        let index1 = this.idList.indexOf(data.id)
        if(index1 != -1){
          this.idList.splice(index1,1)
        }
        let userCheckList = this.userCheckList.filter((el)=>{return el.id!==data.id})
        this.userCheckList = userCheckList; 
      }
      this.userCheckList = this.unique(this.userCheckList);
      this.idList = [...new Set(this.idList)]
    },
    // 删除选中员工
    delUserCheck(row,index){
      this.userCheckList.splice(index,1)
      this.cancelChecked(row)
    },
    cancelChecked(element){
      let roleTrees = this.$refs.roleTree
      let userTrees = this.$refs.userTree
      if(roleTrees){
        // 取消角色列表有相同用户id选中状态
        this.roleTreeList.forEach(a=>{
          a.user_list.forEach(b=>{
            if(b.id == element.id){
              roleTrees.setChecked(b.role_code,false)
            }
          })
        })
      }else if(userTrees){
        userTrees.setChecked(element.id,false)
      }
      let idList = [...new Set(this.idList)]
      let index1 = idList.indexOf(element.id)
      if(index1 != -1){
        idList.splice(index1,1)
      }
      this.idList = [...new Set(idList)]
    },
    // 清空选中数据
    clearData(){
      this.formdata.role_name = ""
      this.roleTreeList = []
      this.formdata.user_name = ""
      this.userTreeList = []
    },
    //判断是否已添加用户
    openCauseDia(){
      if(this.userCheckList.length > 0){
        this.formdata.action_date = []
        this.formdata.remark = ""
        this.$nextTick(() => {
          this.$refs["send"].clearValidate();
        });
        this.dialogCauseVisible = true
      } else {
        this.$message({
          type: "error",
          message: "请添加用户"
        });
      }
    },
    //保存
    submitApply(send){
      this.$refs[send].validate(valid => {
        if (valid) {
          let formdata = Object.assign({},this.formdata)
          if (this.formdata.action_date && this.formdata.action_date.length > 0) {
            formdata.action_begin_date = this.formdata.action_date[0];
            formdata.action_end_date = this.formdata.action_date[1];
          } else {
            formdata.action_begin_date = "";
            formdata.action_end_date = "";
          }
          this.btnLoading = true;
          formdata.user_list = this.userCheckList
          SaveUATRole(formdata).then(res => {
            this.btnLoading = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功！",
              });
              this.dialogCauseVisible = false;
              this.dialogFormVisible = false;
              this.getList()
            } else {
              return this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      })  
    },
    
  }
}

</script>
<style lang="scss" scoped>
/deep/.formFlex{
  height: 550px;
  .el-tabs__header {
    margin: 0;
}
  .el-tabs__content {
    height: 500px;
    border: 1px solid #E4E7ED;
    border-top:0 ;
    padding: 5px;
    overflow-y: auto;
  }
  .el-tree-node__content {
    height: 26px;
    line-height: 26px;
  }
  .fl{
    width: 70%;
    border-right:1px;
  }
  .fr{
    width: 28%;
    margin-top: 40px;
    padding-right: 10px;
    max-height: 500px;
    overflow-y: auto;
    p{
      margin: 5px 0;
    } 
  }
}
/dep/ .el-treeL{
  .el-tree-node__expand-icon.is-leaf{
    display: none;
  }
  .el-tree-node__content {
    margin-left: 5px;
  }
}
.userName{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.userName:hover{
  background: #f5f7fa;
  border-radius: 3px;
  cursor: pointer;
}

</style>