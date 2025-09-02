<template>
    <div>
        <div class="filter-container" style="padding-bottom:0px">
           <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                </el-option>
            </el-select>
            <el-input placeholder='仓库nc编码' v-trim v-model='listQuery.nc_warehouse_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.subsidiary' clearable filterable placeholder='所属公司' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option key="-1" label="无" value="-1"></el-option>
                <el-option v-for="item in subsidiaryList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-alert
            style="margin-bottom:10px;"
            title="所属公司设置后会影响业务数据向财务系统推送入账到哪个公司。"
            type="warning">
        </el-alert>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-50" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
           <el-table-column label='仓库nc编码' sortable="custom" prop='nc_warehouse_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.nc_warehouse_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库号' sortable="custom" prop='warehouse_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库名' sortable="custom" prop='warehouse_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='所属公司' sortable="custom" prop='subsidiary_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.subsidiary_name}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu" :offsetY="80">
            <div slot="menuList">
                <el-dropdown-item
                size="mini"
                icon="el-icon-edit"
                @click.native="handleEdit(activeTableRow)" :disabled="checkPermissionByMeta('addfin_btn',this.$route.meta.page_functions)=='9'?false:true"
                >
                <span>编辑</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog
            title="编辑"
            :visible.sync="dialogVisible"
            width="600px"
            :append-to-body="true"
            >
            <el-form class="ruleForm" :model="ruleForm"  ref="ruleForm" :rules="rules" label-position="right" label-width="120px"> 
                <el-form-item label="仓库号" prop="skin_type">
                    <el-input type="text" disabled v-trim v-model="ruleForm.warehouse_no" ></el-input>
                </el-form-item>
                <el-form-item label="仓库名" prop="warehouse_name">
                    <el-input type="text" disabled v-trim v-model="ruleForm.warehouse_name" ></el-input>
                </el-form-item>
                <el-form-item label="所属公司" prop="subsidiary">
                    <el-select v-trim v-model="ruleForm.subsidiary" clearable filterable placeholder="请选择" style="width:100%;">
                        <el-option v-for="item in subsidiaryList" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleDiaSure">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>
<script>
import { 
    GetErpaBaseTblByCodeType, // 所属公司公用接口
    GetBusinessWarehouseList, // 列表
    UpdateSubsidiaryWarehouse,// 更换所属公司
} from "@/api/finance";
import { GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name:'busWarehouseTab',
    components: { Pagination,Contextmenu },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    created() {
        this.getInfo();
        this.getList();
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    data(){
        return {
            activeTableRow:{},
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            listQuery:{
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            },
            list:[], 
            // 新增编辑
            dialogVisible:false,
            subsidiaryList:[],
            ruleForm:{
               warehouse_no:'',
               warehouse_name:'',
               subsidiary:''
            },
            rules:{},
            warehouseList:[]
        }
    },
    methods:{
        getInfo(){
            GetWarehouseList().then(response => {
                if (response.data.res_status_code == 0) {
                    this.warehouseList = response.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
           GetErpaBaseTblByCodeType({
               iData:'subsidiary'
           }).then(res => {
               if(res.data.res_status_code == 0){
                   this.subsidiaryList = res.data.res_content;
               }else{
                   this.$message({
                       type:'error',
                       message:res.data.res_message
                   })
               }
           })
        },
        getList(){
            this.listLoading = true;
            GetBusinessWarehouseList(this.listQuery).then(res => {
                this.listLoading = false;
                if(res.data.res_status_code == 0){
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        handleFilter(){
            this.getList();
        },
        // 点击编辑按钮
        handleEdit(row){
            this.dialogVisible = true;
            this.$nextTick(() => {
                this.ruleForm.warehouse_no = row.warehouse_no;
                this.ruleForm.warehouse_name = row.warehouse_name;
                this.ruleForm.subsidiary = row.subsidiary;
            })
        },
        // 点击编辑确定按钮
        handleDiaSure(){
            UpdateSubsidiaryWarehouse(this.ruleForm).then(res => {
                if(res.data.res_status_code == 0){
                    this.$message({
                        type:'success',
                        message:'操作成功！'
                    })
                    this.dialogVisible = false;
                    this.getList(); 
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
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
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        },
        checkPermissionByMeta
    }
}
</script>