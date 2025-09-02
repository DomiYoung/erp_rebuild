<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='昵称' v-trim v-model='listQuery.nick_name' clearable filterable style="width: 200px;" class="filter-item" />
            <el-select v-trim v-model='listQuery.platform_type' clearable filterable placeholder='平台' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in platformList" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">添加</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu"  @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
             <el-table-column label='昵称' sortable="custom"  prop='nick_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.nick_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='平台ID' sortable="custom" prop='code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.code }}</span>
                </template>
             </el-table-column>
             <el-table-column label='平台' sortable="custom" prop='platform_type' align="center">
                <template slot-scope="scope">
                    <el-tag type="primary" v-if="scope.row.platform_type === 'wb'">微博</el-tag>
                    <el-tag type="success" v-if="scope.row.platform_type === 'bz'">B站</el-tag>
                </template>
             </el-table-column>
             <el-table-column label='创建日期' sortable="custom"  prop='create_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
             </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> 
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
                    <span>编辑</span>
                </el-dropdown-item>  
            </div>
        </Contextmenu>
        <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="800px">
            <el-form ref="send" :model="formdata" label-position="right" label-width="130px">
                <el-form-item label="平台" prop="platform_type" :rules="[{ required: true, message: '请输入昵称', trigger: 'blur'}]">
                    <el-select style="width:90%" @change="handleChangePlat" v-trim v-model='formdata.platform_type' clearable filterable placeholder='平台' :rules="[{ required: true, message: '请选择平台', trigger: 'change'}]">
                        <el-option v-for="item in platformList" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="昵称" prop="nick_name" :rules="[{ required: true, message: '请输入昵称', trigger: 'blur'}]">
                    <el-input style="width:90%" type="text" clearable filterable placeholder="昵称" v-trim v-model="formdata.nick_name"></el-input>
                </el-form-item>
                <el-form-item label="平台ID" prop="code" :rules="formdata.platform_type === 'bz' ? [{ required: true, message: '请输入平台ID', trigger: 'blur'}]:[]">
                    <el-input style="width:90%" type="text" clearable filterable placeholder="平台ID" v-trim v-model="formdata.code"></el-input>
                </el-form-item>
            </el-form>   
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSure">保存</el-button>
            </div> 
        </el-dialog>
    </div>
</template>


<script>
import { 
    GetCelebrityList, // 列表
    SaveCelebrityPlatform, // 新增编辑
} from "@/api/media";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
    name:'micoblogList',
    components: { Pagination, Contextmenu},
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
            activeTableRow:{}, 
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            list:[],
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: ""
            }, //搜索条件
            platformList:[
                {
                    label:'微博',
                    value:'wb'
                },
                {
                    label:'B站',
                    value:'bz'
                }
            ],
            dialogFormVisible:false,
            titleName:'', // 新增编辑显示
            formdata:{
                id:null,
                nick_name:'', // 昵称
                platform_type:'', // 平台
                code:'', //id
            },
        }
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    created(){
        // 获取列表
        this.getList();
    },
    methods:{
        parseTime,
        amountFormat,
        
        handleFilter(){
            this.listQuery.page_no = 1;
            this.getList();
        },
        getList(){
            this.listLoading = true;
            GetCelebrityList(this.listQuery).then(response => {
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
            })
        },
        // 新增
        handleAdd(){
            this.dialogFormVisible = true;
            this.titleName="新增";
            this.$nextTick(() => {
                this.$refs['send'].resetFields();
                this.formdata.id = 0;
            })
        },
        // 编辑
        handleEdit(row){
            this.dialogFormVisible = true;
            this.titleName="编辑";
            this.$nextTick(() => {
                this.formdata = Object.assign({},row);    
            })
        },
        // 保存
        handleSure(){
            this.$refs['send'].validate((valid) => {
                if (valid) {
                   SaveCelebrityPlatform(this.formdata).then(res => {
                       if(res.data.res_status_code == 0){
                           this.$message({
                               type:'success',
                               message:'保存成功！'
                           })
                           this.dialogFormVisible = false;
                           this.getList();
                       }else{
                           this.$message({
                               duration:2000,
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
        handleChangePlat(){
            this.$refs['send'].clearValidate();
        },
        // 排序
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
         // 右击菜单
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        }
    },
}
</script>
<style scoped>
    
</style>