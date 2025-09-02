<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-10-10 16:03:28
-->
<template>
    <div class="app-container">
        <el-table v-loading="listLoading"  ref="table" 
        :data="list" border fit stripe highlight-current-row  style="width: 100%;"
        :row-style="{height:'40px'}" 
        @selection-change="handleSelectionChange"
        :height="height-50-summaryHeight" header-cell-class-name="headerstyle">
            <el-table-column label='编码' prop='id' align="left" width="40" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.id }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='活动名称' prop='name' align="left" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.name }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='活动类型' prop='activity_type_name' align="left" width="130" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.activity_type_name }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='活动维度' prop='return_dimension_name' align="left" width="60" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.return_dimension_name }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='活动规则' prop='rule_name' align="left" width="130" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.rule_name }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='状态' prop='examine_status' align="left" width="130" fixed >
                <template slot-scope="scope">
                    <el-tag type="info" v-if="scope.row.examine_status == '01'" >草稿</el-tag>
                    <!-- 审核中 -->
                    <el-tag v-if="scope.row.examine_status == '05'">审核中(一级审核)</el-tag>
                    <el-tag v-if="scope.row.examine_status == '10'">审核中(二级审核)</el-tag>
                    <el-tag v-if="scope.row.examine_status == '15'">审核中(三级审核)</el-tag>
                    <el-tag v-if="scope.row.examine_status == '20'">审核中(终审)</el-tag>
                    <el-tag type="warning" v-if="scope.row.examine_status == '25'">未开始</el-tag>
                    <el-tag v-if="scope.row.examine_status == '30'">进行中</el-tag>
                    <el-tag v-if="scope.row.examine_status == '35'">已结束</el-tag>
                    <el-tag type="danger" v-if="scope.row.examine_status == '40'">已驳回</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='备注' prop='remarks' align="left" width="130" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.remarks }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='效期' prop='end_validity_date' align="left" width="160" fixed >
                <template slot-scope="scope">
                    <div>
                        <span>{{ `${parseTime(scope.row.start_validity_date)} ~ ${parseTime(scope.row.end_validity_date)}` }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='创建时间' prop='create_time_yyyymmdd' align="left" width="130" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.create_time_yyyymmdd }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='创建人' prop='create_user_name' align="left" width="130" fixed >
                <template slot-scope="scope">
                    <div>
                    <span ref="list-copy" style="cursor:pointer;">{{ scope.row.create_user_name }}</span>
                    </div>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import {
    GetCanJoinTfxActivityGoodsList, // 参与活动列表
    GetTfxActivityByGoodsNo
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
    name:'TfxActivityProductsAdd',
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
    },
    data() {
        return {
            total: 0,
            activeTableRow: {},
            tfxProductClassList: [], // 淘分销商品分类
            tfxProductBrandList: [], // 淘分销商品品牌
            list: [], // 列表数据
            field_conf: {}, // 表头
            listLoading: true, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            summaryHeight: 0,
            tableTemplateList: [], // 选择的商品
        };
    },
    computed: {},
    watch: {
        objData: {
            handler: function (newValue, oldValue) {
                console.log(newValue)
                let { good_no } = newValue;
                if ( good_no ) {
                    this.activeTableRow = newValue;
                    this.getList();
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
        /**
         * @description: 清空查询条件 
         * @param {type} 
         * @return {type} 
         */
        clearQuery() {
            this.listQuery.time1 = [];
            this.$refs["searchForm"].resetFields();
            this.handleFilter();
        },
        handleFilter() {
            this.listQuery.page_no = 1;
            this.getList();
        }, 
        /**
         * @description: 查询列表
         * @param {type} 
         * @return {type} 
         */
        getList(){
            this.listLoading = true;
            GetTfxActivityByGoodsNo({ goods_no: this.activeTableRow.good_no, ...this.listQuery }).then(res => {
                this.listLoading = false;
                if (res.data.res_status_code == 0) {
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                    this.field_conf = res.data.res_content.field_conf;
                    this.$nextTick(() => {
                        this.$refs["table"].doLayout();
                    });
                    this.$nextTick(() => {
                        this.summaryHeight = 1;
                        this.$refs.table.doLayout();
                    });
                } else {
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        /**
         * @description: 新增
         * @param {type} 
         * @return {type} 
         */
        handleAdd(row){
            this.title = '新建客户分组';
            this.dialogVisible = true;
            this.ruleForm = {};
        },
        /**
         * @description: 推出活动
         * @param {type} 
         * @return {type} 
         */
        handleQuitActivity(row){
            this.$confirm("确认删除?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            }).then(() => {
                DeleteTfxCustomerGroupById({id: row.id}).then(response => {
                    if (response.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "删除成功"
                        });
                        this.handleFilter();
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message
                        });
                    };
                });
            }).catch((err) =>{
                this.$message({
                    type: "info",
                    message: "已取消提交"
                });
            })
        },
        /**
         * @description: 新建修改保存
         * @param {type} 
         * @return {type} 
         */    
        handleSave(type) {
            this.$refs["ruleForm"].validate(valid => {
                if(valid) {
                    this.$confirm("确认提交?", "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning"
                    }).then(() => {
                        this.saveLoading = true;
                        UpdateTfxCustomerGroupById(this.ruleForm).then(response => {
                            if (response.data.res_status_code == 0) {
                                this.$message({
                                    type: "success",
                                    message: "保存成功"
                                });
                                this.dialogVisible = false;
                                this.handleFilter();
                            } else {
                                this.$message({
                                    type: "error",
                                    message: response.data.res_message
                                });
                            };
                            this.saveLoading = false;
                        });
                    }).catch((err) =>{
                        this.$message({
                            type: "info",
                            message: "已取消提交"
                        });
                    })
                }
            })
        },
        /**
         * @description: 点击客商数量跳转
         * @param {type} 
         * @return {type} 
         */
        handleGotoPage() {
            this.$router.push({
                name: "TaoDistributionCustomerManagement"
            });
        },
        /**
         * @description: 选择列表
         * @param {type} 
         * @return {type} 
         */        
        handleSelectionChange(item){
            this.tableTemplateList = item;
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
</style>