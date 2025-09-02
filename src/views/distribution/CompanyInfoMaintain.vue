<template>
     <div class="app-container">
         <div class="filter-container">
              <el-input placeholder='公司编码' v-trim v-model='listQuery.code' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
              <el-input placeholder='公司名称' v-trim v-model='listQuery.name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
              <el-select v-trim v-model='listQuery.enterprises_type' clearable filterable placeholder='企业类型' style="width: 200px;" class="filter-item">
                    <el-option v-for="item in optionsType" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
              </el-select>
              <el-input placeholder='法人名' v-trim v-model='listQuery.legal_person_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> 
              <el-input placeholder='注册号/统一社会信用代码' v-trim v-model='listQuery.registration_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> 
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
         </div>
         <el-table class="sellerList" v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
              <el-table-column label='公司编码' sortable="custom" width="150" prop='code' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.code }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='公司名称' sortable="custom" width="220" prop='name' align="left">
                 <template slot-scope="scope">
                    <span>{{ scope.row.name }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='公司简称' sortable="custom" width="220" prop='name_short' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.name_short }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='客户类型' sortable="custom" width="100" prop='name_type' align="center">
                 <template slot-scope="scope">
                   <el-tag v-if="scope.row.name_type == 0">公司</el-tag>
                   <el-tag type="success" v-if="scope.row.name_type == 1">个人</el-tag>
                 </template>
              </el-table-column>
              <el-table-column label='企业类型' sortable="custom" width="100" prop='enterprises_type' align="center">
                 <template slot-scope="scope">
                   <el-tag v-if="scope.row.enterprises_type == 0">境内</el-tag>
                   <el-tag type="success" v-if="scope.row.enterprises_type == 1">境外</el-tag>
                 </template>
              </el-table-column>
              <el-table-column label='法人名' sortable="custom" width="100" prop='legal_person_name' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.legal_person_name }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='法人身份证号' sortable="custom" width="180" prop='legal_person_id_card' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.legal_person_id_card }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='营业执照' sortable="custom" width="160" prop='business_license' align="center">
                 <template slot-scope="scope">
                    <a v-if="scope.row.business_license" target="view_window" :href="BASE_CDN_API+scope.row.business_license">
                        <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
                 </template>
              </el-table-column>
              <el-table-column label='注册号/统一社会信用代码' sortable="custom" width="200" prop='registration_no' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.registration_no }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='电子邮箱' sortable="custom" width="160" prop='email' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.email }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='联系人姓名' sortable="custom" width="100" prop='contacts' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.contacts }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='联系人电话' sortable="custom" width="120" prop='phone' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.phone }}</span>
                 </template>
              </el-table-column>
              <el-table-column label='备注' sortable="custom" min-width="200" prop='remark' align="center">
                 <template slot-scope="scope">
                    <span>{{ scope.row.remark }}</span>
                 </template>
              </el-table-column>
         </el-table>
         <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
         <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
                    <span>编辑</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDel(activeTableRow)">
                    <span>删除</span>
                </el-dropdown-item>
            </div>
         </Contextmenu>
         <el-dialog :title="titleName" :visible.sync="dialogVisible" width="850px" :append-to-body="true">
            <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="140px">
                <el-form-item label="公司名称" prop="name">
                    <el-input v-trim v-model="ruleForm.name" placeholder="请输入公司名称"></el-input>
                </el-form-item>
                <el-form-item label="公司简称" prop="name_short">
                    <el-input v-trim v-model="ruleForm.name_short" placeholder="请输入公司简称"></el-input>
                </el-form-item>
                <el-form-item label="客户类型" prop="name_type">
                    <el-select v-trim v-model="ruleForm.name_type" clearable filterable placeholder="请选择客户类型" style="width:100%;">
                        <el-option v-for="item in optionsName" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="企业类型" prop="enterprises_type">
                    <el-select v-trim v-model="ruleForm.enterprises_type" clearable filterable placeholder="请选择企业类型" style="width:100%;">
                        <el-option v-for="item in optionsType" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="法人名称" prop="legal_person_name">
                    <el-input v-trim v-model="ruleForm.legal_person_name" placeholder="请输入法人名称"></el-input>
                </el-form-item>
                <el-form-item label="法人身份证号" prop="legal_person_id_card">
                    <el-input v-trim v-model="ruleForm.legal_person_id_card" placeholder="请输入法人身份证号"></el-input>
                </el-form-item>
                <el-form-item label="注册号/统一社会信用代码" prop="registration_no">
                    <el-input v-trim v-model="ruleForm.registration_no" placeholder="请输入注册号/统一社会信用代码"></el-input>
                </el-form-item>
                <el-form-item label="电子邮箱" prop="email">
                    <el-input v-trim v-model="ruleForm.email" placeholder="请输入电子邮箱"></el-input>
                </el-form-item>
                <el-form-item label="联系人姓名" prop="contacts">
                    <el-input v-trim v-model="ruleForm.contacts" placeholder="请输入联系人姓名"></el-input>
                </el-form-item>
                <el-form-item label="联系人电话" prop="phone">
                    <el-input v-trim v-model="ruleForm.phone" placeholder="请输入联系人电话"></el-input>
                </el-form-item>
                <el-form-item label="营业执照">
                    <div>
                        <UploadFile :files="ruleForm.business_license" id="compact" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="1" :disabled='true' @changeFile="changeLicense"></UploadFile>
                    </div>
                </el-form-item>
                <el-form-item label="备注" prop="remark">
                    <el-input type="textarea" :rows="3"  placeholder="请输入备注" v-trim v-model="ruleForm.remark"></el-input>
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
    GetCompanyList,
    SaveCompany,
    DeleteCompany
} from '@/api/distribution'
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
    name: "companyInfoMaintain",
    components: { Pagination, Contextmenu, UploadFile },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    created() {
        this.getList();
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
        this.$refs.menu.closeMenu();
        });
    },
    data(){
        return{
            BASE_CDN_API:process.env.BASE_CDN_API,
            optionsName:[
                {
                    label:'公司',
                    value:0
                },
                {
                    label:'个人',
                    value:1
                }
            ],
            optionsType:[
                {
                    label:'境内',
                    value:'0'
                },
                {
                    label:'境外',
                    value:'1'
                }
            ],
            activeTableRow:{},
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: ""
            },
            list: [],
            titleName:'', // 新增编辑标题
            titleId:null, // 0 代表新增，1代表编辑
            dialogVisible:false,
            ruleForm:{
                id:null,
                name:'', // 公司名称
                name_short:'', // 公司简称
                name_type:'', // 客户类型
                enterprises_type:'', // 企业类型
                legal_person_name:'', // 法人名称
                legal_person_id_card:'', // 法人身份证号
                business_license:'', // 营业执照
                registration_no:'', // 注册号/统一社会信用代码
                email:'', // 电子邮箱
                contacts:'', // 联系人姓名
                phone:'', // 联系人电话
                remark:'', // 备注
            },
            rules:{
                 name: [
                     { required: true, message: "请填写公司名称", trigger: "blur" }
                 ],
                 name_type:[
                     { required: true, message: "请选择客户类型", trigger: "change" }
                 ],
                 enterprises_type:[
                     { required: true, message: "请选择企业类型", trigger: "change" }
                 ]     
            }
        }
    },
    methods:{
        handleFilter(){
            this.getList();
        },
        getList(){
            this.listLoading = true;
            GetCompanyList(this.listQuery).then(response => {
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
        // 选择文件
        changeLicense(i){
            this.ruleForm.business_license = i;
        },
        // 新增按钮
        handleAddBtn(){
            this.titleName = '新增';
            this.titleId = 0;
            this.dialogVisible = true;
            this.$nextTick(() => {
                this.$refs["ruleForm"].resetFields();
                this.ruleForm.id = 0;
                this.ruleForm.business_license = '';
            });
        },
        // 编辑按钮
        handleEdit(row){
            this.titleName = '编辑';
            this.titleId = 1;
            this.dialogVisible = true;
            this.$nextTick(() => {
                this.$refs["ruleForm"].resetFields();
                this.ruleForm.id = row.id; // id
                this.ruleForm.name = row.name; // 公司名称
                this.ruleForm.name_short = row.name_short; // 公司简称
                this.ruleForm.name_type = row.name_type; // 客户类型
                this.ruleForm.enterprises_type = row.enterprises_type; // 企业类型
                this.ruleForm.legal_person_name = row.legal_person_name; // 法人名
                this.ruleForm.legal_person_id_card = row.legal_person_id_card; // 法人身份证号
                this.ruleForm.business_license = row.business_license; // 营业执照
                this.ruleForm.registration_no = row.registration_no; // 注册号/统一社会信用代码
                this.ruleForm.email = row.email; // 电子邮箱
                this.ruleForm.contacts = row.contacts; // 联系人姓名
                this.ruleForm.phone = row.phone; // 联系人电话
                this.ruleForm.remark = row.remark; // 备注
            });
        },
        // 新增编辑确认接口
        handleSave(){
            this.$refs["ruleForm"].validate(valid => {
            if (valid) {
                SaveCompany(this.ruleForm).then(res => {
                    if(res.data.res_status_code == 0){
                       this.$message({
                           type:'success',
                           message:'操作成功！'
                       })
                       this.dialogVisible = false;
                       this.getList();
                    }else{
                       return this.$message({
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
        // 删除按钮
        handleDel(row){        
            this.$confirm('确认删除该条数据吗?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                DeleteCompany({
                     id:row.id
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
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        },

    }
}
</script>

<style scoped>
    
</style>