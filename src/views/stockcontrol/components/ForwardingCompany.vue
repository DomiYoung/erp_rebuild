<template>
    <div>
        <div class="filter-container">
            <el-input placeholder='公司名称' v-trim v-model='listQuery.company_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='公司简称' v-trim v-model='listQuery.short_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.status' clearable filterable placeholder='审核状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='公司名称' sortable="custom" prop='company_name' width="260" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.company_name}}</span>
                    <el-tag v-if="scope.row.name_type === 0">公司</el-tag>  
                    <el-tag v-if="scope.row.name_type === 1">个人</el-tag> 
                </template>
            </el-table-column>
            <el-table-column label='公司简称' sortable="custom" prop='short_name' width="200" align="left">
                <template slot-scope="scope">
                     <span>{{ scope.row.short_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='企业类型' sortable="custom" prop='enterprises_type' width="120" align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.enterprises_type">{{ scope.row.enterprises_type == '0' ? '境内':'境外'}}</span> 
                </template>
            </el-table-column>
            <el-table-column label='联系人' sortable="custom" show-overflow-tooltip prop='relator' width="120" align="center">
                <template slot-scope="scope">
                     <span>{{ scope.row.relator}}</span>
                </template>
            </el-table-column>
            <el-table-column label='微信' sortable="custom" show-overflow-tooltip prop='relator_wechat' width="120" align="center">
                <template slot-scope="scope">
                     <span>{{ scope.row.relator_wechat}}</span>
                </template>
            </el-table-column>
            <el-table-column label='地址' sortable="custom" show-overflow-tooltip prop='address' min-width="200" align="left">
                <template slot-scope="scope">
                     <span>{{ scope.row.address}}</span>
                </template>
            </el-table-column>
            <el-table-column label='审核状态' width="130" sortable="custom" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.status == 0">待业务审核</el-tag>
                    <el-tag type="warning" v-else-if="scope.row.status == 2">待财务审核</el-tag>
                    <el-tag type="success" v-else-if="scope.row.status == 5">验证通过</el-tag>
                    <el-tag type="danger" v-else-if="scope.row.status == 10">审核不通过</el-tag>
                    <span v-else>无客商信息</span>
                </template>
            </el-table-column>
            <el-table-column label='审核备注' width="160" sortable="custom" show-overflow-tooltip prop='audit_memo' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.audit_memo}}</span>
                </template>
            </el-table-column>
             <el-table-column label='创建人' sortable="custom" prop='create_user_name' width="120" align="center">
                <template slot-scope="scope">
                <span>{{ scope.row.create_user_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建时间' sortable="custom" prop='create_time_yyyymmdd' width="130" align="center">
                <template slot-scope="scope">
                <span>{{ scope.row.create_time_yyyymmdd}}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新人' sortable="custom" prop='update_user_name' width="150" align="center">
                <template slot-scope="scope">
                <span>{{ scope.row.update_user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新时间' sortable="custom" prop='update_time_yyyymmdd' width="130" align="center">
                <template slot-scope="scope">
                <span>{{ scope.row.update_time_yyyymmdd}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu" :offsetY="80">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
                    <span>修改</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-close" @click.native="handleDelete(activeTableRow)">
                    <span>删除</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" v-if="activeTableRow.status==0" icon="el-icon-s-check" @click.native="handleBusinessBth(activeTableRow)">
                    <span>业务审核</span>
                </el-dropdown-item>   
                <el-dropdown-item size="mini" v-if="activeTableRow.status==2" icon="el-icon-s-check" @click.native="handleFinanceBtn(activeTableRow)">
                    <span>财务审核</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-document">
                    <Log title='操作日志' showType="text" type="logistics_company_tbl" :id="activeTableRow.id" />
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog :title="type == 'create'? '新增':'编辑'" top="2vh" :visible.sync="dialogFormVisible" :append-to-body="true" width="950px" :close-on-click-modal="false">   
            <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="140px">
                <el-form-item label="公司名称（全称）" prop="company_name">
                    <el-input type="text" v-trim v-model="formdata.company_name" placeholder='请输入公司名称（全称）' clearable></el-input>    
                </el-form-item>
                <el-form-item label="简称" prop="short_name">
                    <el-input type="text" v-trim v-model="formdata.short_name" placeholder='请输入简称' clearable></el-input>    
                </el-form-item>
                <el-form-item label="客户类型" prop="name_type">
                    <el-select v-trim v-model='formdata.name_type'  filterable style="width:100%" placeholder='选择客户类型'>
                        <el-option v-for="item in name_typeList" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>    
                </el-form-item>
                <el-form-item v-if="formdata.name_type === 0" label="企业类型" prop="enterprises_type">
                    <el-select @change="handleEnterPrise" v-trim v-model='formdata.enterprises_type' filterable style="width:100%" placeholder='选择企业类型'>
                        <el-option v-for="item in enterprises_typeList" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>    
                </el-form-item>
                <el-form-item label="联系人" prop="relator">
                    <el-input type="text" v-trim v-model="formdata.relator" placeholder='请输入联系人' clearable></el-input>    
                </el-form-item>
                <el-form-item label="微信" prop="relator_wechat">
                    <el-input type="text" v-trim v-model="formdata.relator_wechat" placeholder='请输入微信' clearable></el-input>    
                </el-form-item>
                <el-form-item label="地址" prop="address">
                    <el-input type="textarea" :rows="3" v-trim v-model="formdata.address" placeholder='请输入地址' clearable></el-input>    
                </el-form-item>
                <!-- 新增账户信息 -->
                 <div class="account">
                    <el-row style="margin-top:5px;">
                        <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddAccount">新增银行账号信息</el-button>
                    </el-row>
                    <div class="maxAccount">
                        <el-row style="margin-top:10px;" class="listAcc" v-for="(a,index) in formdata.account_list" :key="index">
                            <el-col :span="22">
                                <el-row>
                                    <el-col :span="12">
                                        <el-form-item label-width="110px" label="开户名" :prop="'account_list.' + index + '.company_body'" :rules="{required: true, message: '开户名不能为空', trigger: 'blur'}">
                                            <el-input type="text" v-trim v-model="a.company_body" placeholder='请输入开户名' clearable></el-input>    
                                        </el-form-item>   
                                    </el-col>
                                    <el-col :span="12">
                                        <el-form-item label-width="110px" label="开户行" :prop="'account_list.' + index + '.bank_name'" :rules="{required: true, message: '开户行不能为空', trigger: 'blur'}">
                                            <el-input type="text" v-trim v-model="a.bank_name" placeholder='请输入开户行' clearable></el-input>    
                                        </el-form-item>   
                                    </el-col>
                                </el-row>
                                <el-row>
                                    <el-col :span="12">
                                        <el-form-item label-width="110px" label="账号" :prop="'account_list.' + index + '.account_no'" :rules="{required: true, message: '开户账号不能为空', trigger: 'blur'}">
                                            <el-input type="text" v-trim v-model="a.account_no" placeholder='请输入开户账号' clearable></el-input>    
                                        </el-form-item>   
                                    </el-col>
                                   <el-col :span="12">
                                        <el-form-item label-width="110px" label="开户行地址" :prop="'account_list.' + index + '.bank_address'" :rules="formdata.enterprises_type == 1 ? {required: true, message: '开户行地址不能为空', trigger: 'blur'}:[]">
                                            <el-input type="text" v-trim v-model="a.bank_address" placeholder='请输入开户行地址' clearable></el-input>    
                                        </el-form-item>   
                                    </el-col>
                                </el-row>
                                <el-row>
                                    <el-col :span="12">
                                        <el-form-item label-width="110px" label="企业地址" :prop="'account_list.' + index + '.company_address'" :rules="formdata.enterprises_type == 1 ? {required: true, message: '企业地址不能为空', trigger: 'blur'}:[]">
                                            <el-input type="text" v-trim v-model="a.company_address" placeholder='请输入企业地址' clearable></el-input>    
                                        </el-form-item>   
                                    </el-col>
                                   <el-col :span="12">
                                        <el-form-item label-width="110px" label="SWIFTCODE" :prop="'account_list.' + index + '.swift_code'" :rules="formdata.enterprises_type == 1 ? {required: true, message: 'SWIFT CODE不能为空', trigger: 'blur'}:[]">
                                            <el-input type="text" v-trim v-model="a.swift_code" placeholder='请输入SWIFT CODE' clearable></el-input>    
                                        </el-form-item>   
                                    </el-col>
                                </el-row>
                            </el-col>
                            <el-col :span="2">
                                <el-button style="margin-left:20px;" v-waves class="filter-item" type="danger"  @click="handleDeleteAccount(a)">X</el-button>
                            </el-col>
                        </el-row>
                    </div> 
                </div>


            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply">保存</el-button>
            </div>
        </el-dialog> 
         <!-- 业务审核和财务审核 -->
        <el-dialog :title="titleNameCheck" :visible.sync="dialogFormVisibleCheck" :append-to-body="true" width="600px" :close-on-click-modal="false">
            <el-form ref="sendCheck" :rules="rulesCheck" :model="formdataCheck" label-position="right" label-width="120px">
                <el-form-item label="审核状态" prop="confirm_status">
                    <el-radio-group v-trim v-model="formdataCheck.confirm_status">
                        <el-radio label="Y">审核通过</el-radio>
                        <el-radio label="N">审核驳回</el-radio>
                    </el-radio-group>    
                </el-form-item> 
                <el-form-item label="备注" prop="audit_memo">
                    <el-input type="textarea" :rows="3" v-trim v-model="formdataCheck.audit_memo" placeholder='请输入备注'></el-input>    
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleCheck = false">取消</el-button>
                <el-button type="primary" @click="submitApplyCheck">确认</el-button>
            </div>
        </el-dialog> 
    </div>
</template>
<script>
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
import {
  GetLogisticsCompanyList,// 查询
  LogisticsCompanyDetail, // 编辑回显
  DelLogisticsCompany, // 删除
  AuditLogisticsCompany, // 审核
  SaveLogisticsCompany, // 保存
} from "@/api/stockcontrol";
export default {
    name: "ForwardingCompany",
    components: { Pagination, Contextmenu,Log},
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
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
            formdata: {
               id:null,
               company_name:'',
               short_name:'',
               name_type:0,
               enterprises_type:'1',
               relator:'',
               relator_wechat:'',
               address:'',
               account_list:[], // 账号信息
            },
            rules:{
                company_name:[{ required: true, message: '请输入公司名称(全程)', trigger: 'blur' }],
                short_name:[{ required: true, message: '请输入简称', trigger: 'blur' }],
            },
            titleNameCheck:'',
            dialogFormVisibleCheck:false, // 审核
            formdataCheck:{
                confirm_status:'Y',
                audit_memo:'',
            },
            rulesCheck:{

            },
            enterprises_typeList:[
                {
                    label:'境内',
                    value:'0'
                },
                {
                    label:'境外',
                    value:'1'
                }
            ], // 企业类型
            name_typeList:[
                {
                   label:'个人',
                   value:1 
                },
                {
                   label:'公司',
                   value:0
                }
            ],
            // 审核状态
            statusList:[
                {
                    value:0,
                    label:'待业务审核'
                },
                {
                    value:2,
                    label:'待财务审核'
                },
                {
                    value:5,
                    label:'验证通过'
                },
                {
                    value:10,
                    label:'审核不通过'
                },
            ],
        }
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    created() {
        // 获取信息
        // this.getInfo();
        this.getList();
    },
    methods:{
        // 新增账户信息按钮按钮
        handleAddAccount(){
           this.formdata.account_list.push({
                id:0,
                company_body:'', // 收款方
                bank_name:'', // 开户行
                account_no:'', // 账号
                company_address:'', // 公司骶椎
                bank_address:'', // 银行地址
                swift_code:'', // swift_code
            }) 
        },
        // 删除账户信息
        handleDeleteAccount(a){
            var index = this.formdata.account_list.indexOf(a)
                if (index !== -1) {
                this.formdata.account_list.splice(index, 1)
                }
        },
        // 企业类型嫦娥、
        handleEnterPrise(){
            this.$refs['send'].clearValidate();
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
        // 列表
        getList() {
        this.listLoading = true;
        GetLogisticsCompanyList(this.listQuery).then(res => {
            this.listLoading = false;
            if (res.data.res_status_code == 0) {
            this.list = res.data.res_content.data_list;
            this.total = res.data.res_content.total_count;
            if (this.$refs.table) {
                this.$refs.table.bodyWrapper.scrollTop = 0;
            }
            } else {
            this.$message({
                type: "error",
                message: res.data.res_message
            });
            }
        });
        },
        handleFilter() {
            this.listQuery.page_no = 1;
            this.getList();
        },
        // 新增
        handleAddBtn(){
          this.dialogFormVisible = true;  
          this.type = 'create';
          this.$nextTick(() =>{
            this.$refs['send'].resetFields();
            this.formdata.account_list = [];
          })
        },
        // 编辑
        handleEdit(row){
            this.type = 'edit';
            this.dialogFormVisible = true;
            this.$nextTick(()=>{
                this.$refs['send'].clearValidate();    
            })
            LogisticsCompanyDetail({
                id:row.id
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.formdata = res.data.res_content;
                }else{
                    this.$messgae({
                        type:'error',
                        message:res.data.res_messgae
                    })
                }
            })    

        },
        // 删除
        handleDelete(row){
            let id = row.id;
            this.$confirm('确定删除该条数据?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                    DelLogisticsCompany({
                        id
                    }).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'删除成功！'
                        })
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
        // 保存按钮
        submitApply(){
            this.$refs['send'].validate((valid) => {
            if (valid) {
                if(this.type=='create'){
                    this.formdata.id = 0;
                }
                SaveLogisticsCompany(this.formdata).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'操作成功！'
                        })
                        this.dialogFormVisible = false;
                        this.getList();
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                })
                }
                else{
                    return false;
                }
            })
        },
        // 业务审核
        handleBusinessBth(row){
            this.titleNameCheck = '业务审核'
            this.dialogFormVisibleCheck = true;
            this.$nextTick(() => {
                this.$refs['sendCheck'].resetFields(); // 打开之前清空一次
            })
        },
        // 财务审核
        handleFinanceBtn(row){
            this.titleNameCheck = '财务审核'
            this.dialogFormVisibleCheck = true;
        },
          // 审核确认按钮
        submitApplyCheck(){
            AuditLogisticsCompany({
                ...this.formdataCheck,
                id:this.activeTableRow.id,
                audit_type:this.activeTableRow.status
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.$message({
                        type:'success',
                        message:'操作成功！'
                    })
                    this.dialogFormVisibleCheck = false;
                    this.getList();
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
        parseTime,
        amountFormat
    }
}
</script>


<style scoped>
.account{
    border-top:1px solid #DCDFE6;
}
.maxAccount{
    max-height: 310px;
    overflow: auto;
}
.listAcc{
    border-bottom:1px solid #DCDFE6;
}
</style>