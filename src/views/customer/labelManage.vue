<template>
    <div class="app-container">
        <div class="filter-container">
             <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBigClass">新增大类</el-button>
        </div>
        <div class="content">
             <div class="labelManage">
                <el-collapse v-trim v-model="activeNamesLabel">
                    <el-collapse-item v-for="(item,index) in labelList" :key="index" :title="item.label_group_name" :name="item.label_group_id">
                        <el-popover
                            :key="a.label_id"
                            v-for="a in item.include_labels"
                            placement="top"
                            width="200"
                            trigger="hover">
                            <div>
                                <span>{{a.create_time | capitalize}}</span><br/>
                                <span>{{a.create_user_name}}</span> 
                            </div>
                            <el-tag slot="reference" @contextmenu.prevent.native="openMenu(a.label_id,a.label_name,$event)" class="mg_5 cp" size="mini" type="info">{{a.label_name}}</el-tag>
                        </el-popover>
                        <el-button v-waves v-if="item.display_seq == -1" type="primary" size="mini" @click="handleAddLabelBtn" icon="el-icon-plus">新增标签</el-button>
                    </el-collapse-item>
                </el-collapse>
                <div v-if="checkPermission(['crmlabelaudit'])">
                    <ul v-show="visible" :style="{left:left+'px',top:top+'px'}" class="contextmenu">
                        <li @click="handleTagBtn(selectTag.label_id)">编辑和移动</li>
                        <li @click="handleTagDelete(selectTag.label_name,selectTag.label_id)">删除</li>
                    </ul>
                </div>
                 
            </div>
        </div>
        
        <!-- 新增大类的模态 -->
        <el-dialog
            title="新增大类"
            :visible.sync="dialogVisibleBigClass"
            width="600px"
            :append-to-body="true"
            >
            <el-form :model="ruleFormBigClass"  ref="ruleFormBigClass" :rules="rulesBigClass" label-position="right" label-width="120px">
                <el-form-item label="大类" prop="bigClass">
                    <el-input v-trim v-model="ruleFormBigClass.bigClass" type="text" placeholder="请输入大类名称" style="width:80%;"></el-input>
                </el-form-item>    
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleBigClass = false">取 消</el-button>
                <el-button type="primary" @click="dialogSureBigClass">确 定</el-button>
            </span>
        </el-dialog>
        <!-- 新增标签的模态框 -->
        <el-dialog
            title="新增标签"
            :visible.sync="dialogVisibleLabel"
            width="600px"
            :append-to-body="true"
            >
            <el-form :model="ruleFormLabel"  ref="ruleFormLabel" :rules="rulesLabel" label-position="right" label-width="120px">
                <el-form-item label="标签名" prop="label">
                    <el-input v-trim v-model="ruleFormLabel.label" type="text" placeholder="请输入标签名称" style="width:80%;"></el-input>
                </el-form-item>    
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleLabel = false">取 消</el-button>
                <el-button type="primary" @click="dialogSureLabel">确 定</el-button>
            </span>
        </el-dialog>
        <!-- 标签的编辑和移动 -->
        <el-dialog
            title="标签编辑和移动"
            :visible.sync="dialogVisibleEAndM"
            width="600px"
            :append-to-body="true"
            >
            <el-form :model="ruleFormEAM"  ref="ruleFormEAM" :rules="rulesEMD" label-position="right" label-width="120px">
                <el-form-item label="标签名" prop="label">
                    <el-input v-trim v-model="ruleFormEAM.label" type="text" placeholder="请输入标签名称" style="width:80%;"></el-input>
                </el-form-item>
                <el-form-item label="大类" prop="bigClass">
                    <el-select clearable filterable v-trim v-model="ruleFormEAM.bigClass" placeholder="请选择" style="width:80%;">
                        <el-option
                            v-for="item in groupList"
                            :key="item.label_group_id"
                            :label="item.label_group_name"
                            :value="item.label_group_id">
                        </el-option>
                    </el-select>
                </el-form-item>    
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleEAndM = false">取 消</el-button>
                <el-button type="primary" @click="dialogSureEMD">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import checkPermission from "@/utils/permission"; // 权限判断函数
import {
        CusLabelBigAndLabel, // 获取全部的标签信息
        CusLabelGetGroupList,// 获取所有大类的接口
        CusLabelCreateGroup, // 新增大类
        CusLabelAddLabel, // 新增标签
        CusLabelGetSingleLabelById, // 根据单个标签id编辑回显
        CusLabelEditLabel, // 编辑确定
        CusLabelDeleteLabel // 删除标签
    } from '@/api/customer'
export default {
    name:'labelManage',
    directives: { waves },
    data(){
        return {
            top: 0,
            left: 0,
            visible:false, // 右侧菜单显示和隐藏
            selectTag:{
                label_id:'', // 右击标签的名称
                label_name:'', // 右击标签的id
            }, // 
            dialogVisibleBigClass:false, // 大类模态框
            dialogVisibleLabel:false, // 标签模态框
            dialogVisibleEAndM:false, // 标签的编辑和移动 
            groupList:[], // 所有大类
            labelId:'', // 记录lebel_id
            ruleFormBigClass:{
                bigClass:'',
            },
            rulesBigClass:{
                bigClass:[
                     { required: true, message: '请填写大类名称', trigger: 'blur' }
                 ]   
            },
            ruleFormLabel:{
                label:'',
            },
            rulesLabel:{
                label:[
                    { required: true, message: '请填写标签名称', trigger: 'blur' }
                ]
            },
            ruleFormEAM:{
                label:'',
                bigClass:''
            },
            rulesEMD:{
                label:[
                    { required: true, message: '请填写标签名称', trigger: 'blur' }
                ],
                bigClass:[
                     { required: true, message: '请选择大类分组', trigger: 'change' }
                 ]  
            },
            activeNamesLabel:[1,2,3,4], // 折叠框
            labelList:[]
        }
    },
    mounted(){
        this.handleGetBigAndLabel();
    },
    filters:{
        capitalize(value){
            if(!value) return '';
            return value.replace(/T/g,' ');
        }
    },
    watch:{
        visible(value) {
            if (value) {
                document.body.addEventListener("click", this.closeMenu);
            } else {
                document.body.removeEventListener("click", this.closeMenu);
            }
         }
    },
    methods:{
        // 打开右侧菜单
        openMenu(label_id,label_name,e){
            const menuMinWidth = 105;
            const offsetLeft = this.$el.getBoundingClientRect().left; // container margin left
            const offsetWidth = this.$el.offsetWidth; // container width
            const maxLeft = offsetWidth - menuMinWidth; // left boundary
            const left = e.clientX - offsetLeft; // 15: margin right
            // if (left > maxLeft) {
            //     this.left = maxLeft;
            // } else {
            //     this.left = left;
            // }
            this.left = left;
            this.top = e.pageY-75;
            this.visible = true;
            this.selectTag.label_id = label_id;
            this.selectTag.label_name = label_name
        },
        closeMenu() {
            this.visible = false;
        },
        // 获取全部的标签以及大类的信息
        handleGetBigAndLabel(){
            CusLabelBigAndLabel({}).then(res => {
                if(res.data.res_status_code == 0){
                    this.labelList = res.data.res_content;
                    let list = [];
                    this.labelList.forEach(item => {
                        list.push(item.label_group_id);
                    })
                    this.activeNamesLabel = list;
                }else{
                    return this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        
        // 点击新增大类按钮
        handleAddBigClass(){
            this.dialogVisibleBigClass = true;
            this.$nextTick(()=>{
                this.$refs['ruleFormBigClass'].resetFields(); // 打开之前清空一次
            })
        },
        // 新增大类确定按钮
        dialogSureBigClass(){
            this.$refs['ruleFormBigClass'].validate((valid) => {
                if (valid) {
                    CusLabelCreateGroup({
                        label_group_name:this.ruleFormBigClass.bigClass
                    }).then(res => {
                        if(res.data.res_status_code == 0){
                            this.$message({
                                type:'success',
                                message:'新增成功！'
                            })
                            this.handleGetBigAndLabel(); // 重新渲染列表
                            this.dialogVisibleBigClass = false; // 关闭大类的模态框   
                        }else{
                            return this.$message({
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
        // 点击新增标签按钮
        handleAddLabelBtn(){
            this.dialogVisibleLabel = true;
            this.$nextTick(()=>{
                this.$refs['ruleFormLabel'].resetFields(); // 打开之前清空一次
            })
        },
        // 新增标签确定按钮
        dialogSureLabel(){
            this.$refs['ruleFormLabel'].validate((valid) => {
                if (valid) {
                    CusLabelAddLabel({
                        label_name:this.ruleFormLabel.label
                    }).then(res => {
                        if(res.data.res_status_code == 0){
                            this.$message({
                                type:'success',
                                message:'新增成功！'
                            })
                            this.dialogVisibleLabel = false;
                            this.handleGetBigAndLabel();
                        }else{
                            return this.$message({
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
        // 点击所有标签展示可更改标签和移动标签的值
        handleTagBtn(label_id){
            this.dialogVisibleEAndM = true;
            this.$nextTick(()=>{
                this.$refs['ruleFormEAM'].resetFields(); // 打开之前清空一次
            })
            this.labelId = label_id; // 记录label_id
            // 获取所有大类的接口
            CusLabelGetGroupList({}).then(res => {
                if(res.data.res_status_code == 0){
                    this.groupList = res.data.res_content;
                    // 编辑回显标签和大类
                    CusLabelGetSingleLabelById({label_id}).then(cls => {
                        if(cls.data.res_status_code == 0){
                            let data = cls.data.res_content;
                            this.ruleFormEAM.label = data.label_name; // 标签
                            this.ruleFormEAM.bigClass = data.label_group_id; // 大类
                        }else{
                            return this.$message({
                                type:'error',
                                message:cls.data.res_message
                            })
                        }
                    })
                }else{
                    return this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })   
        },
        // 点击确定按钮
        dialogSureEMD(){
            this.$refs['ruleFormEAM'].validate((valid) => {
                if (valid) {
                    CusLabelEditLabel({
                        label_id:this.labelId,
                        label_group_id:this.ruleFormEAM.bigClass,
                        label_name:this.ruleFormEAM.label
                    }).then(res => {
                        if(res.data.res_status_code == 0){
                            this.dialogVisibleEAndM = false;
                            this.handleGetBigAndLabel();
                        }else{
                            return this.$message({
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
        // 标签删除
        handleTagDelete(labelText,label_id){
            this.$confirm(`确定删除“${labelText}”标签?`, '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                CusLabelDeleteLabel({
                    label_id
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        this.handleGetBigAndLabel();
                        this.$message({
                            type: 'success',
                            message: '删除成功!'
                        });    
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
        checkPermission
    }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
    .labelManage .cp:hover{
        background-color: #f0f9eb;
        border-color: #e1f3d8;
        color: #67c23a
    }
    .labelManage >>> .el-collapse-item__content{
        padding-bottom:15px;
    }
    .contextmenu {
    margin: 0;
    background: #fff;
    z-index: 100;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;
      &:hover {
        background: #eee;
      }
    }
  }

</style>