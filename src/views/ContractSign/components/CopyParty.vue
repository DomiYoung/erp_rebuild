<template>
    <div>
        <!-- 抄送方新增编辑模态框公用 -->
        <el-dialog :title="titleName" :close-on-click-modal="false" @close="handleClose" :visible.sync="dialogVisible" width="600px" :append-to-body="true">
            <el-form class="ruleForm" :model="formate" ref="formate" :rules="rules" label-position="right" label-width="110px">
                <el-form-item label="姓名" prop="name">
                    <el-select
                        v-trim v-model="formate.name"
                        :allow-create="true"
                        filterable
                        style="width:85%"
                        remote
                        reserve-keyword
                        placeholder="请输入姓名"
                        :remote-method="querySearchAsync"
                        @change="handleSelectAsync"
                        :loading="loadingAsync">
                        <el-option
                        v-for="item in restaurantsAsync"
                        :key="item.name"
                        :label="item.name"
                        :value="item.name">
                        </el-option>
                    </el-select>
                    <svg-icon style="margin:0 10px;font-size:22px;cursor:pointer;" @click.native="handleClick" icon-class="aval" />
                </el-form-item>
                <el-form-item label="手机号" prop="mobile">
                    <el-input placeholder="请输入手机号" v-trim v-model="formate.mobile" style="width:85%;"></el-input>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input placeholder="请输入邮箱" v-trim v-model="formate.email" style="width:85%;"></el-input>
                </el-form-item>
                <el-form-item label="备注" prop="remark">
                    <el-input type="textarea" placeholder="请输入备注内容" :rows="3" v-trim v-model="formate.remark" style="width:85%;"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="handleClose">取 消</el-button>
                <el-button type="primary" @click="handleSave">确 定</el-button>
            </span>   
        </el-dialog>
        <!-- 查找联系人列表模态框 -->
        <el-dialog title="联系人列表" :close-on-click-modal="false" :visible.sync="dialogVisibleLink" width="1000px;" :append-to-body="true">
            <div class="filter-container">
                <el-input placeholder='手机号' v-trim v-model='listQuery.mobile' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                <el-input placeholder='姓名' v-trim v-model='listQuery.name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            </div>
            <el-table ref="multipleTable" @row-click="handleSelectionChange" v-loading="listLoading" :key="tableKey" :data="list" border fit stripe highlight-current-row  style="width: 100%;" :height="300" header-cell-class-name="headerstyle"> 
                <el-table-column
                    label="操作"
                    align="center"
                    width="60">
                    <template slot-scope="scope">
                        <!-- // 添加一个多选框,控制选中与否 -->
                        <el-checkbox v-trim v-model="scope.row.checked"></el-checkbox> 
                    </template>
                </el-table-column>
                <el-table-column label='手机号'  width="140" prop='mobile' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.mobile}}</span>
                    </template>
                </el-table-column>  
                <el-table-column label='姓名'  width="120" prop='name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.name}}</span>
                    </template>
                </el-table-column>  
                <el-table-column label='身份证号'  width="200" prop='idno' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.idno}}</span>
                    </template>
                </el-table-column>  
                <el-table-column label='邮箱'  :min-width="160" prop='email' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.email}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='备注' width="180" prop='remark' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.remark}}</span>
                    </template>
                </el-table-column>   
            </el-table>   
            <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleLink = false">取 消</el-button>
                <el-button type="primary" @click="handleSaveLink">确 定</el-button>
            </span> 
        </el-dialog>
    </div>
</template>

<script>
import {
    AddCopyer, // 新增确定接口
    SearchCopyByName, // 模糊查询接口
    SearchCopy, // 联系人列表接口
    GetCopyDetail, // 精确搜索
} from "@/api/contractSign";
import { } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
export default {
    name: "copyParty",
    components: { Pagination, UploadFile },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
        openCopy:{
            type: Boolean
        },
        aeCopy:{
            type: Number
        },// 区分新增编辑
        copyEditRow:{
            type:Object
        } // 编辑回传数据
    },
    data(){
        var validatePhone = (rule, value, callback) => {
            let reg = /^(?:(?:\+|00)86)?1\d{10}$/g;
            if (value === '') {
                callback(new Error('请输入手机号'));
            } else if (!reg.test(value)) {
                callback(new Error('请输入正确的手机号'));
            } else {
                callback();
            }
        };
        var validateEmail = (rule, value, callback) => {
            let reg = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/g;
            if(value === ''){
                callback('请输入邮箱号');
            }
            if (!reg.test(value)) {
                callback(new Error('请输入正确的邮箱号'));
            } else {
                callback();
            }
        };
        return {
           titleName:'新增抄送方', // 新增或者编辑
           dialogVisible:false,
           formate:{
             id:null,
             name:'',// 姓名
             mobile:'',// 手机号
             email:'', // 邮箱
             remark:'', // 备注
             roleName:'', // !根据角色进行区分 
           },
           rules:{
               name: [{ required: true, message: '请输入姓名', trigger: 'blur'}], 
               mobile: [{ required: true,validator:validatePhone, trigger: 'blur'}],
               email: [{ required: true,validator:validateEmail, trigger: 'blur'}], 

           },
           restaurantsAsync:[],
           loadingAsync:false,
           dialogVisibleLink:false,
           tableKey: 0,
           total: 0,
           listLoading: false, //加载loading
           listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            list: [],
            currentSelectItem:{}, // 保存当前选择的这一项 
        }
    },
    methods:{
        // 关闭模态框
        handleClose(){
            this.$emit('closeEmit',false);
        },
        querySearchAsync(query){
            if (query !== '') {
                this.loadingAsync = true;
                SearchCopyByName({
                    name:query
                }).then(res => {
                    this.loadingAsync = false;
                    if(res.data.res_status_code == 0){
                        let data = res.data.res_content || [];
                        this.restaurantsAsync = data.filter(item => {
                            return item.name.toLowerCase()
                                .indexOf(query.toLowerCase()) > -1;
                            });
                    }else{
                        this.$message({
                            type: "error",
                            message: res.data.res_message
                        });
                    }
                })
                } else {
                    this.restaurantsAsync = [];
                }
        },    
        //!抄送方姓名远程搜索
        handleSelectAsync(val){
            this.formate.mobile = ''; // 手机号
            this.formate.email = '';
            this.formate.remark = ''; // 备注描述
             GetCopyDetail({
                id:val
            }).then(res => {
                if(res.data.res_status_code == 0){
                    let item = res.data.res_content;
                    if(!item.name){
                       this.formate.name = val; 
                    }else{
                       this.formate.name = item.name;
                    }
                    this.formate.mobile = item.mobile; // 手机号
                    this.formate.email = item.email;
                    this.formate.remark = item.remark; // 备注描述
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // 保存
        handleSave(){
            // 校验必填项
           this.$refs['formate'].validate((valid) => {
                if (valid) {
                    AddCopyer(this.formate).then(res => {  
                        if(res.data.res_status_code == 0){
                            // 成功代表校验成功，将值返回并关闭模态框
                            this.formate.id = res.data.res_content;
                            let obj = Object.assign({},this.formate)
                            this.$emit('copyComfirmValue',obj);
                            this.handleClose();
                        }else{
                            this.$message({
                                type:'error',
                                message:res.data.res_message
                            })
                        }
                    }) 
                } else {
                    return false;
                }
            }) 
        },
        // 点击弹出
        handleClick(){
            this.dialogVisibleLink = true;
            this.$nextTick(() => {
                 this.currentSelectItem = {};
                 this.getList();
            })
        },
        // 点击联系人列表
        handleSaveLink(){
            if(!this.currentSelectItem.id){
               return this.$message({
                   type:'error',
                   message:'请选择一项联系人信息'
               })
           }
           this.dialogVisibleLink = false; 
           let item = this.currentSelectItem;
           this.formate.id = item.id; // 特别的id
           this.formate.name = item.name; // 姓名
           this.formate.email = item.email; // 邮箱
           this.formate.mobile = item.mobile; // 电话
           this.formate.remark = item.remark;// 备注
        },
        // 搜索
        handleFilter(){
            this.getList();
        },
        // 查询列表
        getList(){
            this.listLoading = true;
            SearchCopy(this.listQuery).then(response => {
                this.listLoading = false;
                if (response.data.res_status_code == 0) {
                    this.list = response.data.res_content.data_list;
                    this.total = response.data.res_content.total_count;
                    this.list.forEach(item => {
                        this.$set(item,'checked',false);
                    })
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
        },    
        // 单选
        handleSelectionChange(row){
            console.log(row);
            this.list.forEach(item => {
            // 排他,每次选择时把其他选项都清除
                if (item.id == row.id) {
                    this.$set(item,'checked',true);
                }else{
                    this.$set(item,'checked',false);
                }
            })
　　　  　   this.currentSelectItem = row 
        },
    },
    watch:{
        openCopy(newValue, oldValue){
             // 如果是新增
            if(this.aeCopy == 1){
                this.titleName = '新增抄送方'
                this.$nextTick(() => {
                    this.$refs['formate'].resetFields();
                    this.formate.roleName = ''; //!根据这个将数据添加和编辑到列表中
                })
            }else{
                console.log(this.copyEditRow);
                // 如果是编辑
                this.titleName = '编辑抄送方'
                let obj = this.copyEditRow;  
                this.formate.id = obj.id;
                this.formate.name = obj.name;
                this.formate.mobile = obj.mobile;
                this.formate.email = obj.email;
                this.formate.remark = obj.remark;
                this.formate.roleName = obj.roleName; //!判断是对哪条数据进行编辑
            }
            this.dialogVisible = newValue;
        }
    }
}
</script>