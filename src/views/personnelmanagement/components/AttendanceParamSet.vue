<template>
    <div>
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.company' clearable filterable placeholder='公司' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in companyList" :key="item.member_name" :label="item.member_name" :value="item.member_name">
                </el-option>
            </el-select>  
            <el-date-picker type="month" placeholder='开始年月' v-trim v-model='listQuery.start_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="month" placeholder='截止年月' v-trim v-model='listQuery.end_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.use_flag' clearable filterable placeholder='标记' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in use_flagList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select> 
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">查询</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" @click="handleCreate">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height-50" @header-contextmenu="openHeaderMenu" @row-contextmenu="openMenu" @row-click="openMenu" @header-dragend="handleDragent" header-cell-class-name="headerstyle">
            <template v-for="(item,index) in field_conf.field_list">
                <el-table-column v-if="item.field_code =='company'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.company }}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="item.field_code =='start_month'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.start_month }}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="item.field_code =='end_month'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.end_month }}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="item.field_code =='use_flag'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag type="success" v-if="scope.row.use_flag === 1">在用</el-tag>
                        <el-tag type="danger" v-if="scope.row.use_flag === 0">停用</el-tag>
                    </template>
                </el-table-column>
                <el-table-column v-if="item.field_code =='parm_detail'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.parm_detail }}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="item.field_code =='remark'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.remark }}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="item.field_code =='create_user_name'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.create_user_name }}</span><br/>
                        <span>{{ parseTime(scope.row.create_time) }}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="item.field_code =='update_user_name'" fixed :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row.update_user_name }}</span><br/>
                        <span>{{ parseTime(scope.row.update_time) }}</span>
                    </template>
                </el-table-column>
            </template>
        </el-table>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item
                size="mini"
                icon="el-icon-edit"
                :disabled="activeTableRow.use_flag === 0"
                @click.native="handleEdit(activeTableRow)"
                v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
                >
                <span>编辑</span>
                </el-dropdown-item>
                <el-dropdown-item
                size="mini"
                icon="el-icon-circle-check"
                @click.native="handleCheck(activeTableRow)"
                v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
                >
                <span>启用</span>
                </el-dropdown-item>
                <el-dropdown-item
                size="mini"
                icon="el-icon-document"
                >
                <Log showType="text" type="StaffAttendanceDeductParm" :id="activeTableRow.id" />
                </el-dropdown-item>
            </div>
        </Contextmenu> 
        <el-dialog :title="titleId == 1 ? '新增' : '编辑'" top="5vh" :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" width="1000px">  
            <div class="con">
                <el-row>
                    <span>公司：</span>
                    <el-select :disabled="titleId == 2" v-trim v-model='formdata.company_no' clearable  placeholder='请输入公司' class="filter-item" style="width: 200px;">
                        <el-option v-for="item in companyList" :key="item.member_id" :label="item.member_name" :value="item.member_id">
                        </el-option>
                    </el-select>
                    <span>开始年月：</span>   
                    <el-date-picker type="month" placeholder='请选择开始年月' v-trim v-model='formdata.start_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
                    <span>截止年月：</span>
                    <el-date-picker type="month" placeholder='请选择截止年月' v-trim v-model='formdata.end_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
                </el-row>      
                <el-divider content-position="left">病假</el-divider>
                <el-row>
                    <p>1、连续工龄不满2年的，按本人工资的 <el-input style="width:100px;" v-trim v-model="formdata.sickRate1"></el-input>（%）计发；</p>
                    <p>2、连续工龄满2年不满4年的，按本人工资的 <el-input style="width:100px;" v-trim v-model="formdata.sickRate2"></el-input>（%）计发；</p>
                    <p>3、连续工龄满4年不满6年的，按本人工资的 <el-input style="width:100px;" v-trim v-model="formdata.sickRate3"></el-input>（%）计发；</p>
                    <p>4、连续工龄满6年不满8年的，按本人工资的 <el-input style="width:100px;" v-trim v-model="formdata.sickRate4"></el-input>（%）计发；</p>
                    <p>5、连续工龄满8年及以上的，按本人工资的 <el-input style="width:100px;" v-trim v-model="formdata.sickRate5"></el-input>（%）计发。</p>
                </el-row>   
                <el-divider content-position="left">事假</el-divider>
                <el-row>
                    <p>扣款倍率：<el-input style="width:100px;" v-trim v-model="formdata.leaveRate"></el-input></p>
                </el-row>
                <el-divider content-position="left">旷工</el-divider>
                <el-row>      
                    <p>扣款倍率：<el-input style="width:100px;" v-trim v-model="formdata.neglectRate"></el-input></p>
                </el-row>
                <el-row>      
                    <p><span style="vertical-align:top">备注：</span><el-input :rows="3" type="textarea" style="width:300px;" v-trim v-model="formdata.remark"></el-input></p>
                </el-row>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSave">保存</el-button>
            </div>    
        </el-dialog>
    </div>
</template>
<script>
import {
    AddDeductParmInfo, // 新增
    GetDeductParmInfo, // 列表
    EditDeductParmInfo, // 编辑
    SetupEnabled, // 启用
    GetCompanyList, // 获取公司名称
} from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Log from "./Log";
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
    name: "attendanceParamSet",
    components: { Pagination,Log,Contextmenu,HeaderContextmenu},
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
    data(){
        return {
            activeTableRow: {},
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
                use_flag:1
            }, //搜索条件
            use_flagList:[
                {
                   label:'停用',
                   value:0     
                },
                {
                   label:'在用',
                   value:1    
                },
            ],
            list:[],
            formdata:{
                company:'',
                company_no:'',
                start_month:'',
                end_month:'',
                sickRate1:'',
                sickRate2:'',
                sickRate3:'',
                sickRate4:'',
                sickRate5:'',
                leaveRate:'',
                neglectRate:'',
                remark:''
            },
            dialogFormVisible:false,
            titleId:1, // 新增或编辑
            companyList:[], // 公司list
            field_conf:{}
        }
    },
    created(){
        this.getList();
        this.getInfo();
    },
    methods:{
        checkPermissionByMeta,
        getInfo(){
            GetCompanyList().then(res => {
                if(res.data.res_status_code == 0){
                    this.companyList = res.data.res_content;
                }else{
                  this.$message({
                        type: "error",
                        message: res.data.res_message
                   });   
                }
            })
        },
        getList(){
            this.listLoading = true;
            let listQuery = Object.assign({}, this.listQuery);
            if(listQuery.use_flag !== 0 && listQuery.use_flag !== 1){
                listQuery.use_flag = 2
            }
            GetDeductParmInfo({
                ...listQuery,
                secret_key:this.secretKey
            }).then(res => {
                this.listLoading = false;
                if (res.data.res_status_code == 0) {
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                    this.field_conf = res.data.res_content.field_conf;
                    if (this.$refs.table) {
                        this.$refs.table.bodyWrapper.scrollTop = 0;
                    }
                    this.$nextTick(() => {
                        this.$refs.table.doLayout();
                    });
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
        // 查询
        handleFilter(){
            this.getList();
        },
        // 新增
        handleCreate(){
            this.titleId = 1;
            this.dialogFormVisible = true;
            this.$nextTick(() => {
               this.formdata = {};
            })
        },
        // 编辑
        handleEdit(row){
            this.titleId = 2;
            this.dialogFormVisible = true;
            let rowData = Object.assign({}, row);
            this.$nextTick(() => {
                let parm_list = rowData.parm_detail_list;
                this.formdata.company = rowData.company; // 公司
                this.formdata.company_no = rowData.company_no; // 公司id
                this.formdata.start_month = rowData.start_month; // 开始年月
                this.formdata.end_month = rowData.end_month; // 截止年月
                this.formdata.remark = rowData.remark; // 备注
                parm_list.forEach((item) => {
                    if(item.attendance_type == 'unpaid_leave'){
                        this.formdata.leaveRate = item.multiplying_rate;
                    }else if(item.attendance_type == 'neglect'){
                        this.formdata.neglectRate = item.multiplying_rate;    
                    }else if(item.attendance_type == 'sick_leave'){
                        if(item.low_limit == 0 && item.high_limit == 2){
                            this.formdata.sickRate1 = item.multiplying_rate;
                        }else if(item.low_limit == 2 && item.high_limit == 4){
                            this.formdata.sickRate2 = item.multiplying_rate;
                        }else if(item.low_limit == 4 && item.high_limit == 6){
                            this.formdata.sickRate3 = item.multiplying_rate;
                        }else if(item.low_limit == 6 && item.high_limit == 8){
                            this.formdata.sickRate4 = item.multiplying_rate;
                        }else if(item.low_limit == 8 && item.high_limit == 0){
                            this.formdata.sickRate5 = item.multiplying_rate;
                        }
                    }
                })
            })
           
        },
        // 启用
        handleCheck(){
            this.$confirm('确认启用该配置吗?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                SetupEnabled({
                    id:this.activeTableRow.id,
                    secret_key:this.secretKey
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'启用成功！'
                        })
                        this.getList();
                    }else if(res.data.res_status_code == 50023){
                        this.$message({
                            type:'error',
                            message:res.data.res_message,
                            duration:0,
                            showClose: true,
                        })
                        location.reload();
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message,
                            duration:0,
                            showClose: true
                        })
                    }
                })
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消启用'
                });          
            });
        },
        // 保存
        handleSave(){
            let formdata = Object.assign({}, this.formdata);
            this.companyList.forEach(item => {
                if(item.member_id === formdata.company_no){
                    formdata.company = item.member_name;
                }    
            })     
            let {
                company,
                company_no,
                start_month,
                end_month,
                sickRate1,
                sickRate2,
                sickRate3,
                sickRate4,
                sickRate5,
                leaveRate,
                neglectRate,
                remark
            } = formdata;
            if(!company || !start_month || !sickRate1 || !sickRate2 || !sickRate3 || !sickRate4 || !sickRate5 || !leaveRate || !neglectRate){
                return this.$message({
                    type:'error',
                    message:'请完善所有配置项的填写！'
                })
            }
            let params = {
                secret_key:this.secretKey,
                company, // 公司
                company_no, // 公司id
                start_month, // 开始年月
                end_month, // 截止年月
                use_flag : 0, // 默认是停用
                remark,
                parm_list:[
                    {
                        attendance_type: "sick_leave",
                        low_limit: 0,
                        high_limit: 2,
                        multiplying_rate: sickRate1
                    },
                    {
                        attendance_type: "sick_leave",
                        low_limit: 2,
                        high_limit: 4,
                        multiplying_rate: sickRate2
                    },
                    {
                        attendance_type: "sick_leave",
                        low_limit: 4,
                        high_limit: 6,
                        multiplying_rate: sickRate3
                    },
                    {
                        attendance_type: "sick_leave",
                        low_limit: 6,
                        high_limit: 8,
                        multiplying_rate: sickRate4
                    },
                    {
                        attendance_type: "sick_leave",
                        low_limit: 8,
                        high_limit: 0,
                        multiplying_rate: sickRate5
                    },
                    {
                        attendance_type: "unpaid_leave",
                        low_limit: 0,
                        high_limit: 0,
                        multiplying_rate: leaveRate
                    },
                    {
                        attendance_type: "neglect",
                        low_limit: 0,
                        high_limit: 0,
                        multiplying_rate: neglectRate
                    },
                ]
            }
            // 新增或者编辑的区分
            if(this.titleId == 2){
                params.id = this.activeTableRow.id;
                // 编辑
                EditDeductParmInfo(params).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'操作成功！'
                        })
                        this.dialogFormVisible = false;
                        this.getList();
                    }else if(res.data.res_status_code == 50023){
                        this.$message({
                            type:'error',
                            message:res.data.res_message,
                            duration:0,
                            showClose: true
                        })
                        location.reload();
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message,
                            duration:0,
                            showClose: true
                        })
                    }
                })
            }else{
                AddDeductParmInfo(params).then(res => {
                    if(res.data.res_status_code == 0){
                        this.$message({
                            type:'success',
                            message:'操作成功！'
                        })
                        this.dialogFormVisible = false;
                        this.getList();
                    }else if(res.data.res_status_code == 50023){
                        this.$message({
                            type:'error',
                            message:res.data.res_message,
                            duration:0,
                            showClose: true
                        })
                        location.reload();
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message,
                            duration:0,
                            showClose: true
                        })
                    }
                })
            }
            
        },
        openHeaderMenu(column, event) {
            this.$refs.headerMenu.openMenu(column, event);
        },
        handleDragent(newWidth, oldWidth, column, event) {
            this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
        },
        parseTime,
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        },
    }
}
</script>

<style scoped>
    
</style>