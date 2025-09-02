<template>
<!-- 代发客户审核列表 CustomerIdList-->
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='账户编号' v-trim v-model='listQuery.account_no' clearable filterable style="width: 200px;" @keyup.enter.native="handleFilter" class="filter-item" />
            <el-input placeholder='注册用户名' v-trim v-model='listQuery.login_id' clearable filterable style="width: 200px;" @keyup.enter.native="handleFilter" class="filter-item" />
            <el-input placeholder='公司名称' v-trim v-model='listQuery.enterprice_name' clearable filterable style="width: 200px;" @keyup.enter.native="handleFilter" class="filter-item" />
            <el-select v-trim v-model='listQuery.status' clearable filterable placeholder='请选择审核状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in auditStatusList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.cust_type' clearable filterable placeholder='请选择帐户属性' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in accountAttrList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.edit_or_not' clearable filterable placeholder='是否再次提审' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in edit_or_notList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='账户编号'  width="150" prop='account_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.account_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='注册时间' sortable="custom" width="140" prop='create_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='注册用户名'  width="140" prop='login_id' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.login_id }}</span>
                </template>
            </el-table-column>
            <el-table-column label='提交审核时间' sortable="custom" width="140" prop='apply_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.apply_time) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='审核状态' sortable="custom" width="100" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.status === '00'" type="primary">{{scope.row.status_name}}</el-tag>
                    <el-tag v-if="scope.row.status === '10'" type="warning">{{scope.row.status_name}}</el-tag>
                    <el-tag v-if="scope.row.status === '20'" type="success">{{scope.row.status_name}}</el-tag>
                    <el-tag v-if="scope.row.status === '90'" type="danger">{{scope.row.status_name}}</el-tag>
                    <el-tag v-if="scope.row.status === '100'" type="info">{{scope.row.status_name}}</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='账户属性' sortable="custom" width="100" prop='cust_type_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.cust_type_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='企业类型' sortable="custom" width="160" prop='enterprice_type_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.enterprice_type_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='贸易类型'  width="100" prop='trade_type' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.trade_type }}</span>
                </template>
            </el-table-column>
            <el-table-column label='姓名'  width="100" prop='real_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.real_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='个人/法人身份证号'  width="160" prop='id_card' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.id_card }}</span>
                </template>
            </el-table-column>
            <el-table-column label='身份证/营业执照'  width="140"  align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.id_images || scope.row.business_license" style="text-decoration:underline;cursor: pointer;color:#67c23a" @click="handleLookUpLoad(scope.row.id_images,scope.row.business_license)">查看</span>
                </template>
            </el-table-column>
            <el-table-column label='公司名称' :show-overflow-tooltip="true" width="160" prop='enterprice_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.enterprice_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='结算账户及店铺信息'  width="170" prop='pay_account_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.pay_account_no }}</span>
                    <el-popover v-show="scope.row.pay_account_no" placement="right" width="680" trigger="click" @show="handleAccountNo(scope.row.id)">
                        <div style="max-height:400px;overflow-y:auto">
                            <el-table :data="accountNoList">
                                <el-table-column property="account_no" width="120" label="结算账户">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.account_no }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="account_name" width="90" label="结算账户名">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.account_name }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="pay_account_no" width="150" label="虚拟打款账号">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.pay_account_no }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="shop_no" width="80" label="店铺编号">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.shop_no }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="shop_name" width="100" label="店铺名称">
                                    <template slot-scope="sgoods">
                                        <span>{{ sgoods.row.shop_name }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column property="shop_status" width="100" label="店铺状态">
                                    <template slot-scope="sgoods">
                                        <el-tag v-if="sgoods.row.shop_status == 1">合作中</el-tag>
                                        <el-tag type="info" v-if="sgoods.row.shop_status == 0">停用</el-tag>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </div>
                        <span slot="reference" style="cursor: pointer;">
                            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />
                        </span>
                    </el-popover>
                </template>
            </el-table-column>
            <el-table-column label='子账号' :show-overflow-tooltip="true" width="160" prop='sub_login_id' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.sub_login_id }}</span>
                </template>
            </el-table-column>
            <el-table-column label='电子信箱'  width="160" prop='email' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.email }}</span>
                </template>
            </el-table-column>
            <el-table-column label='联系姓名'  width="160" prop='contacts' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.contacts }}</span>
                </template>
            </el-table-column>
            <el-table-column label='联系人手机号'  width="160" prop='phone' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.phone }}</span>
                </template>
            </el-table-column>
            <el-table-column label='业务审核备注' :show-overflow-tooltip="true" width="160" prop='business_confirm_memo' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.business_confirm_memo }}</span>
                </template>
            </el-table-column>
            <el-table-column label='业务审核人'  width="100" prop='business_confirm_man' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.business_confirm_man }}</span>
                </template>
            </el-table-column>
            <el-table-column label='变更凭证' width="120" prop='change_certificate' align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.change_certificate" style="text-decoration:underline;cursor: pointer;color:#67c23a" @click="handleLookChangeCert(scope.row.change_certificate)">查看</span>
                </template>
            </el-table-column>
            <el-table-column label='财务审核备注' :show-overflow-tooltip="true" width="160" prop='finance_confirm_memo' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.finance_confirm_memo }}</span>
                </template>
            </el-table-column>
            <el-table-column label='财务审核人' width="100" prop='finance_confirm_man' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.finance_confirm_man }}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item v-if="checkPermissionByMeta('businessReview',this.$route.meta.page_functions) == '9' && activeTableRow.status === '00'" size="mini" icon="el-icon-s-check" @click.native="handleAudit(activeTableRow)">
                    <span>业务审核</span>
                </el-dropdown-item>
                <el-dropdown-item v-if="checkPermissionByMeta('financialAudit',this.$route.meta.page_functions) == '9' && activeTableRow.status === '10'" size="mini" icon="el-icon-s-check" @click.native="handleAudit(activeTableRow)">
                    <span>财务审核</span>
                </el-dropdown-item>
                <el-dropdown-item v-if="checkPermissionByMeta('businessReview',this.$route.meta.page_functions) == '9' && activeTableRow.status === '90' && activeTableRow.edit_or_not === 0"  size="mini" icon="el-icon-s-check" @click.native="handleAudit(activeTableRow)">
                    <span>再次提审</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog title="查看" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
            <div class="dia-content">
                <UploadFile :files="file_path" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="100" :disabled="true" :isAllow="false"></UploadFile>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">关闭</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
    GetAgencyCustApplyReviewList, // 代发客户审核列表
    GetAgencyPayAccountList, // 获取打款账户
    ExportAgencyCustApplyReviewList, // 代发客户审核列表导出
} from "@/api/warehouse";
import waves from "@/directive/waves"; // Waves directive
import { GetBaseDataByCodetype } from "@/api/common";
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name: "customerIdentityList",
    directives: { waves },
    components: { 
        Pagination,
        UploadFile,
        Contextmenu
    },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeTableRow: {},
        tableKey: 0,
        total: 0,
        listLoading: false, //加载loading
        list: [],
        listQuery: {
            page_size: 50,
            page_no: 1,
            order_by: "",
            direction: "",
        }, //搜索条件
        auditStatusList:[], // 审核状态
        accountAttrList:[], // 账户属性
        file_path:'', // 身份证和执照
        dialogFormVisible:false,
        accountNoList:[], // 结算账户及店铺信息
        edit_or_notList:[
            {
                name:'是',
                value:'0'
            },
            {
                name:'否',
                value:'1'
            }
        ], // 是否可操作信息list
      };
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
    methods: {
        checkPermissionByMeta,
        parseTime,
        amountFormat,
        // 公用请求
        handleCommonReauest(str, strList) {
            GetBaseDataByCodetype({ codetype: str }).then(response => {
                if (response.data.res_status_code == 0) {
                this[strList] = response.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
        },
        getInfo(){
            this.handleCommonReauest("agency_cust_status", "auditStatusList"); // 审核状态
            this.handleCommonReauest("agency_cust_type", "accountAttrList"); // 账户属性
        },
        getList(){
            this.listLoading = true;
            GetAgencyCustApplyReviewList({
                ...this.listQuery,
            }).then(response => {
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
        handleFilter() {
            this.listQuery.page_no = 1;
            this.getList();
        }, 
        // 查看身份证和执照
        handleLookUpLoad(id_images, business_license) {
            this.dialogFormVisible = true;
            this.$nextTick(() => {
                this.file_path = id_images ? id_images : business_license;
            });
        },
        // 查看凭证
        handleLookChangeCert(change_certificate){
            this.dialogFormVisible = true;
            this.$nextTick(() => {
                this.file_path = change_certificate;
            })
        },
        // 打款账号展开
        handleAccountNo(id) {
            GetAgencyPayAccountList({ id }).then(res => {
                if (res.data.res_status_code == 0) {
                    this.accountNoList = res.data.res_content;
                } else {
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        // 导出
        handleDownload(){
            ExportAgencyCustApplyReviewList(this.listQuery).then(res => {
                if(res.data.res_status_code == 0){
                    window.open(res.data.res_content);
                }else{
                    this.$message({
                        type:"error",
                        message:res.data.res_message
                    })
                }
            })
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
        // 业务审核财务审核
        handleAudit(row){
            let bfFlag = '';
            if(row.status === '00' || row.status === '90'){
                bfFlag = 'PendingBusinessReview';
            }else if(row.status === '10'){
                bfFlag = 'PendingFinanceReview';
            }
            this.$store.dispatch("delView", this.$route);
            this.$router.push({
                name: "accountDetail",
                query: {
                    id: row.id,
                    t: +new Date(),
                    parent_t: this.$route.query.t,
                    activeName:'customerIdentityList',
                    bfFlag:bfFlag, // 区分业务和财务的页面
                    status:row.status, 
                    if_detail:false, // 凭证是否为空
                    detail_type:1, // 是审核过来
                }
            });
        }
    }
  };
</script>