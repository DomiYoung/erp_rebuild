<template>
    <div>
        <div class="filter-container">
          <el-input placeholder='输入关键字进行过滤' v-trim v-model='filterText' clearable style="width: 200px;" class="filter-item" />
        </div>
        <el-col :span="14">
          <el-tree v-if="list.length>0" :data="list" :highlight-current="true" name="公司架构" :default-expand-all="true" :expand-on-click-node="false" :props="defaultProps" :filter-node-method="filterNode" ref="tree">
            <span class="custom-tree-node" slot-scope="{ node, data }">
              <span class="clsHover" @click="() => update(node,data)">
                <span v-if="data.level == 2" class="fz-s">一级部门--{{node.label}}</span>
                <span v-if="data.level == 3" class="fz-s">二级部门--{{node.label}}</span>
                <span v-if="data.level == 4" class="fz-s">三级部门--{{node.label}}</span>
                <span v-if="data.level !== 4 && data.level !== 3 && data.level !== 2" class="fz-s">{{node.label}}</span>
              </span>
              <span>
                  <el-button type="text" v-if="data.level !== 4 && data.level !== 5" icon="el-icon-plus" size="mini" @click="() => append(data)">
                  新增
                  </el-button>
                  <el-button type="text" v-if="data.level !== 5" icon="el-icon-edit"  size="mini" @click="() => edit(data)">
                  修改
                  </el-button>
                  <el-button type="text" v-if="data.level !== 5" icon="el-icon-delete"  size="mini" @click="() => remove(data)">
                  删除
                  </el-button>
              </span>
            </span>
          </el-tree>
        </el-col>
        <el-dialog title="新增" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
            <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
                <el-form-item :label="inputName" prop="node_name">
                    <el-input :placeholder="'请输入'+inputName" v-trim v-model="formdata.node_name">
                    </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply('send')">保存</el-button>
            </div>
        </el-dialog>
        <!-- 修改 -->
        <el-dialog title="修改" :visible.sync="dialogFormVisibleEdit" :append-to-body="true" width="500px">
            <el-form ref="sendEdit" :rules="rulesEdit" :model="formdataEdit" label-position="right" label-width="120px">
                <el-form-item label="节点名称" prop="member_name">
                    <el-input placeholder="请输入节点名称" v-trim v-model="formdataEdit.member_name">
                    </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleEdit = false">取消</el-button>
                <el-button type="primary" @click="submitApplyEdit('sendEdit')">保存</el-button>
            </div>
        </el-dialog>
        <!-- 查看上级节点 -->
        <el-dialog title="" :visible.sync="dialogVisibleUpdate" :append-to-body="true" width="500px">
          <div>
            <p v-for="(item,index) in parentData" :key="index" style="margin:0 0 5px 0">
              {{index + 1}}<span>.</span>{{item}}
              </p>
          </div>
          <div slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleUpdate = false">取消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { GetRegisterOrgTree,AddNewNode,DeleteNode,EditNodeName } from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import checkPermission from "@/utils/permission"; // 权限判断函数
export default {
  name: "roster",
  directives: { waves },
  components: {},
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    userInfo:{
      type: Number
    }
  },
  created(){
      this.getList();
  },
  data(){
    return {
        filterText:'',
        list:[],
        defaultProps: {
            children: "children",
            label: "name",
            id:"id",
        },
        dialogFormVisible:false,
        formdata:{
          node_id:'', //父节点id
          node_name:'', // 子节点名称
          node_type:null, // 区分公司和部门
        },
        rules:{
          node_name:[{ required: true, message: '请输入节点名称', trigger: 'blur' }],
        },
        parents:{}, // 当前点击添加的父节点
        inputName:'', // 输入

        dialogFormVisibleEdit:false, // 编辑节点名称
        rulesEdit:{
          member_name:[{ required: true, message: '请输入节点名称', trigger: 'blur' }],  
        },
        formdataEdit:{
          member_id:'', //当前id
          member_name:'' // 子节点名称
        },
        dialogVisibleUpdate:false,
        parentData:[],
    }
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val);
    },
    userInfo(val){
      this.getList();
    }
  },
  methods:{
    filterNode(value, data) {
        if (!value) return true;
        return data.name.indexOf(value) !== -1;
    },
    getList(){
        let user_info_required = this.userInfo;
        GetRegisterOrgTree( { user_info_required,show_header:1 }).then(response => {
            if (response.data.res_status_code == 0) {
              this.list = JSON.parse(response.data.res_content);
            } else {
              this.$message({
                  type: "error",
                  message: response.data.res_message
              });
            }
      });
    },
    // 查看上级节点
    update(node,data){
      var parentData = [];
      var name1 = node.parent.data.name
      if(node.parent.data.level >= 1){
        var name2 = node.parent.parent.data.name
      }
      if(node.parent.data.level >= 2){
        var name3 = node.parent.parent.parent.data.name
      }
      if(node.parent.data.level >= 3){
        var name4 = node.parent.parent.parent.parent.data.name
      } 
      if(node.parent.data.level >= 4){
        var name5 = node.parent.parent.parent.parent.parent.data.name
      }
      if(node.parent.data.level == 0){
        parentData.push(name1)
      } else if(node.parent.data.level == 1){
        parentData.push(name2,name1)
      } else if (node.parent.data.level == 2){
        parentData.push(name3,name2,name1)
      } else if (node.parent.data.level == 3){
        parentData.push(name4,name3,name2,name1)
      } else if(node.parent.data.level == 4){ 
        parentData.push(name5,name4,name3,name2,name1)
      }
      if(node.parent.data.level!==undefined){
        this.$set(this,'parentData',parentData)
        this.dialogVisibleUpdate = true
      }
    },
    // 修改
    edit(data){
      this.dialogFormVisibleEdit = true;
      this.formdataEdit.member_name = data.name;
      this.formdataEdit.member_id = data.id;
    },
    // 新增
    append(data) {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.parents = data;
        this.$refs['send'].resetFields();
        if(data.level === 0){
          this.inputName = '公司名称';
          this.formdata.node_type = 2; // 公司为2，部门为1
        }else if(data.level === 1){
          this.inputName = '一级部门'
          this.formdata.node_type = 1;
        }else if(data.level === 2){
          this.inputName = '二级部门'
          this.formdata.node_type = 1;
        }else if(data.level === 3){
          this.inputName = '三级部门'
          this.formdata.node_type = 1;
        }
      })
    },
    // 删除
    remove(data){
      this.$confirm('确认删除此节点吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          DeleteNode({
            node_id:data.id
          }).then(res => {
            if(res.data.res_status_code == 0){
              this.$message({
                type: 'success',
                message: '删除成功!'
              });
              this.getList();
            }else{
              this.$message({
                type:'error',
                message:res.data.res_message
              })
            }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
      });
    },
    // 修改确定按钮
    submitApplyEdit(formName){
      this.$refs[formName].validate((valid) => {
        if(valid){
          EditNodeName(this.formdataEdit).then(res => {
            if(res.data.res_status_code == 0){
              this.$message({
                type: 'success',
                message: '修改成功!'
              });
              this.getList();
              this.dialogFormVisibleEdit = false;
              console.log()
            }else{
              this.$message({
                type:'error',
                message:res.data.res_message
              })
            }
          })
        }else{
          return false;
        }
      })
    },
    // 新增确认按钮
    submitApply(formName){
      this.$refs[formName].validate((valid) => {
          this.formdata.node_id = this.parents.id;
          if (valid) {
            AddNewNode(this.formdata).then(res => {
              if(res.data.res_status_code == 0){
                this.$message({
                  type:'success',
                  message:'新增成功！'
                })
                this.getList();
                this.dialogFormVisible = false;
                
              }else{
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
              }
            })
          } else {
            return false;
          }
      });
    } 
  }
}
</script>

<style scoped>
.clsHover:hover{
  color: #4D939F;
  text-decoration: underline;
}
</style>