<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='方法名' v-trim v-model='listQuery.method_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='异常信息' v-trim v-model='listQuery.exception_message' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model="listQuery.severity_level" filterable  placeholder="问题等级" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in severityLevelList" :key="item.value" :label="item.name" :value="item.value"></el-option>
            </el-select>
            <el-select v-trim v-model="listQuery.is_resolved" filterable  placeholder="状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in resolveList" :key="item.value" :label="item.name" :value="item.value"></el-option>
            </el-select>
            <el-date-picker type="date" placeholder='开始时间' v-trim v-model='listQuery.strat_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='结束时间' v-trim v-model='listQuery.end_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-edit" :disabled="seleCurrentItem.length<=0"  @click="handleAllEdit">批量修改</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" @sort-change="sortChange" @row-contextmenu="openMenu" @row-click="openMenu" border fit stripe highlight-current-row style="width:100%;" :height="height-50"  header-cell-class-name="headerstyle" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="70" align="center"></el-table-column> 
            <el-table-column label='方法名' sortable="custom" prop='method_name' align="left">
                <template slot-scope="scope">
                    <span>{{scope.row.method_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='异常信息' sortable="custom" prop='exception_message' align="left">
                <template slot-scope="scope">
                    <span>{{scope.row.exception_message}}</span>
                </template>
            </el-table-column>
            <el-table-column label='问题等级' sortable="custom" width="200" prop='severity_level' align="center">
                <template slot-scope="scope">
                    <el-tag type="primary" v-if="scope.row.severity_level == 1">一般</el-tag>  
                    <el-tag type="info" v-if="scope.row.severity_level == 2">中度</el-tag>  
                    <el-tag type="danger" v-if="scope.row.severity_level == 3">严重</el-tag>  
                </template>
            </el-table-column>
            <el-table-column label='状态' sortable="custom" width="200" prop='is_resolved' align="center">
                <template slot-scope="scope">
                    <el-tag type="primary" v-if="scope.row.is_resolved === 0">待解决</el-tag>  
                    <el-tag type="success" v-if="scope.row.is_resolved === 1">已解决</el-tag>  
                    <el-tag type="info" v-if="scope.row.is_resolved === 9">无需解决</el-tag>  
                </template>
            </el-table-column>
            <el-table-column label='创建时间' sortable="custom" width="200" prop='create_time' align="left">
                <template slot-scope="scope">
                    <span>{{parseTime(scope.row.create_time)}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-circle-plus-outline" @click.native="handleAdd(activeTableRow)">
                    <span>加入问题列表</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog title="加入问题列表" :close-on-click-modal="false" :visible.sync="dialogVisible" width="800px" top="5vh" :append-to-body="true">
            <el-form class="ruleForm" :model="formdata" ref="formdata" :rules="rules" label-position="right" label-width="130px">
                <el-form-item label="问题名称" prop="problem_name">
                    <el-input placeholder="请输入问题名称" v-trim v-model="formdata.problem_name" style="width:90%;"></el-input>
                </el-form-item>
                <el-form-item label="问题现象" prop="problem_phenomenon">
                    <el-input type="textarea" :rows="3" placeholder="请输入问题现象" v-trim v-model="formdata.problem_phenomenon" style="width:90%;"></el-input>
                </el-form-item>
                <el-form-item label="问题解决方案" prop="problem_resolvent">
                    <el-input type="textarea" :rows="3" placeholder="请输入问题解决方案" v-trim v-model="formdata.problem_resolvent" style="width:90%;"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleSave">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>


<script>
import {
GetLogDataList, // 列表 
ModifySystemLogStatus,// 批量修改状态
AddProblem, // 加入问题列表
} from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name: "systemLog",
    components: { Pagination,Contextmenu },
    directives: { waves },
    props: {
        height: {
            type: Number,
            default: 700
        }
    },
    data(){
        return {
            dialogVisible:false, //加入问题列表
            formdata:{
                id:null,
                problem_name:'', // 问题名称
                problem_phenomenon:'', // 问题现象
                problem_resolvent:'',//问题解决方案
            },
            rules:{
                problem_name: [{ required: true, message: '请输入问题名称', trigger: 'blur' }],
                problem_phenomenon: [{ required: true, message: '请输入问题现象', trigger: 'blur' }],    
                problem_resolvent: [{ required: true, message: '请输入问题解决方案', trigger: 'blur' }],    
            },
            activeTableRow:{},
            seleCurrentItem:[],
            tableKey: 0,
            total: 0,
            listLoading: true, //加载loading
            list: [],
            listQuery:{
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
                severity_level:0,
                is_resolved:-1
            },
            severityLevelList:[
                {
                    name:'全部（等级）',
                    value:0 
                },
                {
                    name:'一般',
                    value:1
                },
                {
                    name:'中度',
                    value:2
                },
                {
                    name:'严重',
                    value:3
                }
            ],
            resolveList:[
                {
                    name:'全部（状态）',
                    value:-1
                },
                {
                    name:'待解决',
                    value:0
                },
                {
                    name:'已解决',
                    value:1
                },
                {
                    name:'无需解决',
                    value:9
                },
            ]
        }
    },
    created(){
       this.getList();   
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    methods:{
       parseTime,
       amountFormat,
       handleFilter() {
            this.listQuery.page_no = 1;
            this.getList();
        },
        getList(){
            this.listLoading = true;
            GetLogDataList(this.listQuery).then(response => {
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
       // 批量修改
       handleAllEdit(){
           ModifySystemLogStatus({
               logList:this.seleCurrentItem
           }).then(res => {
               if(res.data.res_status_code == 0){
                   this.$message({
                        type: "success",
                        message: '批量修改成功!'
                    });
               }else{
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });   
               }
           })       
       },
       // 加入问题列表
       handleAdd(row){
           this.dialogVisible = true;
           this.$nextTick(() => {
               this.$refs['formdata'].resetFields();
               this.formdata.problem_phenomenon = row.exception_message; // 问题现象
               this.formdata.id = row.id;
           })
       },
       // 加入问题列表确定按钮
        handleSave(){
           this.$refs['formdata'].validate((valid) => {
                if (valid) {
                   AddProblem(this.formdata).then(res => {
                       if(res.data.res_status_code == 0){
                           this.$message({
                               type:'success',
                               messgae:'加入成功！'
                           })
                           this.getList();
                           this.dialogVisible = false;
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
            });
        },
       // 批量操作
       handleSelectionChange(val){
           this.seleCurrentItem = val;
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
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        }
    }
}
</script>

<style scoped>
    
</style>