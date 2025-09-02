<!--
 * @Descripttion: 活动详情
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-11-20 13:47:32
-->
<template>
    <div class="activity-container">
        <el-row v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9' && +flag===2">
            <el-col class="text-align-right" @click.native="gotoActivityCreatePage" style="cursor: pointer"><i class="el-icon-edit"></i></el-col>
        </el-row>
        <el-row :gutter="6">
            <el-col :span="2">
                <span>活动名称</span>
            </el-col>
            <el-col :span="22">
                <span>{{ objData.name }}</span>
            </el-col>
        </el-row>
        <el-row :gutter="6">
            <el-col :span="2">
                <span>活动类型</span>
            </el-col>
            <el-col :span="22">
                <span>{{ objData.activity_type_name }}</span>
            </el-col>
        </el-row>
        <el-row :gutter="6">
            <el-col :span="2">
                <span>活动维度</span>
            </el-col>
            <el-col :span="22">
                <span>{{ objData.return_dimension_name }}</span>
            </el-col>
        </el-row>
        <el-row :gutter="6">
            <el-col :span="2">
                <span>活动规则</span>
            </el-col>
            <el-col :span="22">
                <span>{{ objData.rule_name }}</span>
            </el-col>
        </el-row>
                <el-row :gutter="6">
            <el-col :span="2">
                <span>活动效期</span>
            </el-col>
            <el-col :span="22">
                <span>{{ parseTime(objData.start_validity_date) }} - {{ parseTime(objData.end_validity_date) }}</span>
            </el-col>
        </el-row>
        <el-row :gutter="6">
            <el-col :span="2">
                <span>活动备注</span>
            </el-col>
            <el-col :span="22">
                <span>{{ objData.remarks }}</span>
            </el-col>
        </el-row>
        <el-row :gutter="6">
            <el-col :span="2">
                <span>参与活动客户</span>
            </el-col>
            <el-col :span="22">
                <span v-if="+objData.activity_customer_type===0">全部淘分销客户</span>
                <div v-else>
                    <span v-if="+objData.customer_id_type===0">{{customerList.map(item=>item.customer_name).join(',')}}</span>
                    <el-table v-if="+objData.customer_id_type===1" v-loading="customerListLoading"  
                    ref="table" 
                    :data="customerList" border fit stripe highlight-current-row  style="width: 100%;"
                    :row-style="{height:'40px'}" 
                    height="200px" header-cell-class-name="headerstyle">
                        <el-table-column label='编码' prop='trade_no' align="left" fixed >
                        <template slot-scope="scope">
                            <div>
                            <span>{{ scope.row.customer_code }}</span>
                            </div>
                        </template>
                        </el-table-column>
                        <el-table-column label='名称' prop='trade_no' align="left" fixed>
                        <template slot-scope="scope">
                            <div>
                            <span>{{ scope.row.customer_name }}</span>
                            </div>
                        </template>
                        </el-table-column>
                        <!-- <el-table-column label='渠道' prop='channel_name' align="left" width="130" fixed>
                            <template slot-scope="scope">
                                <div>
                                <span>{{ scope.row.channel_name }}</span>
                                </div>
                            </template>
                        </el-table-column> -->
                    </el-table>
                    <pagination v-show="customerTotal>0&&+objData.customer_id_type===1" :total="customerTotal" :page.sync="customerListQuery.page_no" :limit.sync="customerListQuery.page_size" @pagination="getCustomersList" />
                </div>

            </el-col>
        </el-row>
        <el-row v-if="checkPermissionByMeta('tfxCustomCheck',this.$route.meta.page_functions)=='9' && +objData.activity_goods_type>0&&+flag===2">
            <el-col class="text-align-right" @click.native="gotoProductPage" style="cursor: pointer"><i class="el-icon-edit"></i></el-col>
        </el-row>
        <el-row :gutter="6">
            <el-col :span="2">
                <span>商品</span>
            </el-col>
            <el-col :span="22">
                <span v-if="+objData.activity_goods_type===0">全部</span>
                <div v-else>
                <el-table v-loading="goodsListLoading"   
                ref="table" 
                :data="goodsList" border fit stripe highlight-current-row  style="width: 100%;"
                :row-style="{height:'40px'}" 
                height="200px" header-cell-class-name="headerstyle">
                    <el-table-column label='商品编码' prop='good_no' align="left" width="200" fixed >
                    <template slot-scope="scope">
                        <div>
                            <span>{{ scope.row.good_no }}</span>
                        </div>
                    </template>
                    </el-table-column>
                    <el-table-column label='商品名称' prop='goods_name' align="left" fixed>
                    <template slot-scope="scope">
                        <div>
                        <span>{{ scope.row.goods_name }}</span>
                        </div>
                    </template>
                    </el-table-column>
                    <el-table-column label='可发库存' prop='avaliable_num' align="left" width="130" fixed>
                    <template slot-scope="scope">
                        <div>
                        <span>{{ scope.row.avaliable_num }}</span>
                        </div>
                    </template>
                    </el-table-column>
                </el-table>
                <pagination v-show="goodsTotal>0" :total="goodsTotal" :page.sync="goodsListQuery.page_no" :limit.sync="goodsListQuery.page_size" @pagination="getGoodsList" />
                </div>
            </el-col>
        </el-row>
        <!-- v-if="checkPermissionByMeta('approved',this.$route.meta.page_functions)=='9'&&activeTableRow.activity_state == 20&&activeTableRow.HasPower>0&&+flag===5" -->
        <div slot="footer" class="dialog-footer">
            <el-button icon="el-icon-circle-close" type="text" @click="handlerClose">关 闭</el-button>
            <el-button v-waves class="filter-item" type="primary" size="small"
            icon="el-icon-position"
            style="margin-left: 30px;"
            v-if="checkPermissionByMeta('tfxAdminCheck',this.$route.meta.page_functions)=='9'&& (activeTableRow.examine_status == '05' || activeTableRow.examine_status == '10' || activeTableRow.examine_status == '15' || activeTableRow.examine_status == '20')"
            @click="handleRejectedForCustomerAudit(activeTableRow)">审核</el-button>
        </div>
        <el-dialog title="审核" v-if="dialogRejectActivityVisible" :visible.sync="dialogRejectActivityVisible" :close-on-click-modal="false" :append-to-body="true" width="600px">
            <el-form ref="rejectToCustomerAuditForm" :model="rejectToCustomerAuditFormdata" label-position="right" label-width="120px">
                <el-form-item label="审核状态" prop="op_type">
                <el-radio-group v-trim v-model="rejectToCustomerAuditFormdata.op_type">
                <el-radio :label="1">通过</el-radio>
                <el-radio :label="0">驳回</el-radio>
                </el-radio-group>
                </el-form-item>
                <el-form-item label="原因" prop="reason">
                    <el-input type="textarea" :rows="4" placeholder="请输入原因" v-trim v-model="rejectToCustomerAuditFormdata.reason">
                </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogRejectActivityVisible = false">取消</el-button>
                <el-button type="primary" :loading="customerAuditLoading" @click="submitRejectToCustomerAudit()">确认</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
    GetCanJoinTfxActivityGoodsList, // 参与活动列表
    GetAlreadyJoinActiveGoodsList, // 
    ApprovalTfxActivity, // 审核通过接口
    GetActivityObject, // 参与活动客户列表
} from "@/api/taoDistribution/RebateActivityManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import Log from "@/components/Log";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数

export default {
    name:'TfxActivityDetail',
    components: {
        Pagination,
        Contextmenu,
        AdvancedSearch,
        HeaderContextmenu,
        Log
    },
    directives: {
        waves
    },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
        objData: {
            type: Object,
            default: () => {},
        },
        flag: {
            type: Number,
            default: 1, // 区分新增修改查看 3 查看
        },
    },
    data() {
        return {
            customerTotal: 0,
            goodsTotal: 0,
            activeTableRow: {},
            tfxProductClassList: [], // 淘分销商品分类
            tfxProductBrandList: [], // 淘分销商品品牌
            goodsList: [], // 商品列表数据
            customerList: [], // 用户列表数据
            field_conf: {}, // 表头
            goodsListLoading: true, // 加载商品loading
            customerListLoading: true, // 加载用户loading
            customerListQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            goodsListQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            summaryHeight: 0,
            tableTemplateList: [], // 选择的商品
            customerAuditLoading: false, // 
            dialogRejectActivityVisible: false,  // 审核
            rejectToCustomerAuditFormdata: { op_type: 1 },
        };
    },
    computed: {},
    watch: {
        objData: {
            handler: function (newValue, oldValue) {

                let { id } = newValue;
                if (id) {
                    this.activeTableRow = newValue;
                    if(newValue.activity_goods_type>0) {
                        this.getGoodsList();
                    }
                    if(newValue.activity_customer_type>0) {
                        this.getCustomersList();
                    }
                }
            },
            deep: true,
            immediate: true,
        },
    },
    //生命周期 - 创建完成（可以访问当前this实例）
    created() {

    },
    //生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        checkPermissionByMeta,
        parseTime,
        amountFormat,
        handleFilter() {
            this.listQuery.page_no = 1;
            this.getList();
        }, 
        /**
         * @description: 查询商品列表
         * @param {type} 
         * @return {type} 
         */
        getGoodsList(){
            this.goodsListLoading = true;
            console.log(this.activeTableRow)
            GetAlreadyJoinActiveGoodsList({ active_id: this.activeTableRow.id, ...this.goodsListQuery }).then(res => {
                this.goodsListLoading = false;
                if (res.data.res_status_code == 0) {
                    this.goodsList = res.data.res_content.data_list;
                    this.goodsTotal = res.data.res_content.total_count;
                } else {
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        /**
         * @description: 查询用户列表
         * @param {type} 
         * @return {type} 
         */
        getCustomersList(){
            this.customerListLoading = true;
            GetActivityObject({ active_id: this.activeTableRow.id, ...this.customerListQuery }).then(res => {
                this.customerListLoading = false;
                if (res.data.res_status_code == 0) {
                    this.customerList = res.data.res_content.data_list;
                    this.customerTotal = res.data.res_content.total_count;
                } else {
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        /**
         * @description: 跳转到创建界面
         * @param {type} 
         * @return {type} 
         */
        gotoActivityCreatePage() {
            this.handlerClose();
            this.$router.push({
                path: 'rebateActivityCreation',
                query: {
                    active_id: this.activeTableRow.id,
                    return_dimension: this.activeTableRow.return_dimension, // 维度
                    activity_type: this.activeTableRow.activity_type, // 类型
                    activity_goods_type: this.activeTableRow.activity_goods_type // 商品类型
                }
            })
        },
        /**
         * @description: 跳转到商品选择界面
         * @param {type} 
         * @return {type} 
         */
        gotoProductPage() {
            this.handlerClose();
            this.$router.push({
                path: 'tfxActivityProducts',
                query: {
                    active_id: this.activeTableRow.id,
                    return_dimension: this.activeTableRow.return_dimension, // 维度
                    activity_type: this.activeTableRow.activity_type, // 类型
                    activity_goods_type: this.activeTableRow.activity_goods_type // 商品类型
                }
            })
        },
        /**
         * @description: close the modal 关闭窗口
         * @param {type}
         * @return:
         */
        handlerClose() {
            this.$emit("handleCloseThat", true);
        },
        /**
         * @description: 
         * @param {type} 
         * @return {type} 
         */
        goToFreshThat() {
            this.$emit('handleFreshThat', this.activeTableRow);
        },
        /**
         * @description: 审核驳回
         * @param {type} 
         * @return {type} 
         */
        handleRejectedForCustomerAudit(row) {
            this.dialogRejectActivityVisible = true;
            this.$nextTick(() => {
                this.rejectToCustomerAuditFormdata = Object.assign({}, {op_type: 1});
                this.rejectToCustomerAuditFormdata.id = row.id;
                this.rejectToCustomerAuditFormdata.trade_no = row.trade_no;
            });
        },
        /**
         * @description: 审核通过 驳回
         * @param {type} 
         * @return {type} 
         */
        submitRejectToCustomerAudit(row) {
            this.$refs['rejectToCustomerAuditForm'].validate(valid => {
                if(valid) {
                if(this.rejectToCustomerAuditFormdata.op_type == 1) {
                    this.customerAuditLoading = true;
                    // 通过
                    // PassForCustomerAudit(this.rejectToCustomerAuditFormdata).then(res => {
                    this.$confirm(`确定通过活动?`, '提示', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                    ApprovalTfxActivity(this.rejectToCustomerAuditFormdata).then(res => {
                        if (res.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "审核成功！"
                        });
                        this.dialogRejectActivityVisible = false;
                        this.handlerClose();
                        this.goToFreshThat();
                        } else {
                        this.$message({
                            type: "error",
                            message: res.data.res_message
                        });
                        }
                        this.customerAuditLoading = false;
                    });
                    }).catch(() => {
                        // this.$message({
                        //     type: 'info',
                        //     message: `已取消操作`
                        // });         
                        this.customerAuditLoading = false; 
                    });
                }else {
                    if(!this.rejectToCustomerAuditFormdata.reason){
                        return this.$message({
                            type:'error',
                            message:'请输入驳回原因'
                        })
                    }
                    this.customerAuditLoading = true;
                    this.$confirm(`确定驳回活动?`, '提示', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                    ApprovalTfxActivity(this.rejectToCustomerAuditFormdata).then(res => {
                        if (res.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "驳回成功！"
                        });
                        this.dialogRejectActivityVisible = false;
                        this.handlerClose();
                        this.goToFreshThat();
                        } else {
                        this.$message({
                            type: "error",
                            message: res.data.res_message
                        });
                        }
                        this.customerAuditLoading = false;
                    });
                    }).catch(() => {
                        this.$message({
                            type: 'info',
                            message: `已取消驳回`
                        });     
                        this.customerAuditLoading = false;     
                    });
                }
                } else {
                return false;
                }
            });
        },
    },
    //beforeCreate() {}, //生命周期 - 创建之前
    //beforeMount() {}, //生命周期 - 挂载之前
    //beforeUpdate() {}, //生命周期 - 更新之前
    //updated() {}, //生命周期 - 更新之后
    //beforeDestroy() {}, //生命周期 - 销毁之前
    destroyed() {}, //生命周期 - 销毁完成
    //activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    a {
        color: rgb(66, 185, 131);
        text-decoration: underline;
    }
    /* 用来设置当前页面element全局table 选中某行时的背景色*/
    /deep/.el-table__body tr.current-row > td {
        background-color: #f0f9eb !important;
    }
    .el-row {
        margin-bottom: 14px;
        /deep/ .el-col-2 {
            text-align: right;
        }
        /deep/ .text-align-right {
            text-align: right;
        }
    }
    .dialog-footer {
        text-align: right;
    }
    .activity-container {
        /deep/ .el-table {
            margin-bottom: 8px;
        }
    }
</style>