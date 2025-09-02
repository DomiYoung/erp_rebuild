<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-11-20 13:46:54
-->
<template>
    <div class="app-container">
        <div>
            <span class="page-title">{{`【${$route.query.period}】【${$route.query.name}】`}}淘分销返佣账单明细</span>
        </div>
        <div class="filter-container">
            <el-input placeholder='请输入JY单号' v-trim v-model='listQuery.trade_no' clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"  />
            <el-input placeholder='请输入原始单号' v-trim v-model='listQuery.src_tids' clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"  />
            <el-input placeholder='请输入货品编码' v-trim v-model='listQuery.goods_no' clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"  />
            <el-input placeholder='请输入货品名称' v-trim v-model='listQuery.goods_name' clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"  />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
            <el-button v-waves class="filter-item" type="primary" :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel(1)">导出</el-button>
        </div>
        <el-table v-loading="listLoading"   
        @header-dragend="handleDragent"  ref="table" 
        :data="list" border fit stripe highlight-current-row  style="width: 100%;"
        :row-style="{height:'40px'}"
        show-summary
        :summary-method="getSum" 
        :height="height-50-summaryHeight" header-cell-class-name="headerstyle">
        <template v-for="(item,index) in field_conf.field_list">
            <el-table-column v-if="item.field_code=='trade_no'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <!-- <el-table-column label='JY单号' prop='trade_no' align="left" width="130" fixed > -->
                <template slot-scope="scope">
                    <div>
                        <span ref="list-copy" style="cursor:pointer;">{{ scope.row.trade_no }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='src_tid'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <!-- <el-table-column label='原始单号' prop='trade_no' align="left" width="130" fixed > -->
                <template slot-scope="scope">
                    <div>
                        <span ref="list-copy" style="cursor:pointer;">{{ scope.row.src_tid }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='trade_time'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <!-- <el-table-column label='下单时间' prop='trade_no' align="left" width="130" fixed > -->
                <template slot-scope="scope">
                    <div>
                        <span>{{ parseTime(scope.row.trade_time) }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='goods_no'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='商品编码' prop='trade_no' align="left" width="130" fixed > -->
            <template slot-scope="scope">
                <div>
                <span ref="list-copy" style="cursor:pointer;">{{ scope.row.goods_no }}</span>
                </div>
            </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='goods_name'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='商品名称' prop='trade_no' align="left" width="130" fixed > -->
            <template slot-scope="scope">
                <div>
                <span ref="list-copy" style="cursor:pointer;">{{ scope.row.goods_name }}</span>
                </div>
            </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='goods_num'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='商品数量' prop='trade_no' align="left" width="130" fixed > -->
            <template slot-scope="scope">
                <div>
                <span ref="list-copy" style="cursor:pointer;">{{ scope.row.goods_num }}</span>
                </div>
            </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='activity_name'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='返佣活动' prop='trade_no' align="left" width="130" fixed > -->
            <template slot-scope="scope">
                <div>
                <span ref="list-copy" style="cursor:pointer;">{{ scope.row.activity_name }}</span>
                </div>
            </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='validity_date'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='返佣效期' prop='trade_no' align="left" width="130" fixed> -->
            <template slot-scope="scope">
                <div>
                    <span>{{ `${parseTime(scope.row.start_validity_date)}-${parseTime(scope.row.end_validity_date)}` }}</span>
                </div>
            </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='customer_name'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='返佣客户' prop='trade_no' align="left" width="130" fixed> -->
                <template slot-scope="scope">
                    <el-popover popper-class="nickname-tooltip-container" placement="right" :width="scope.row.customer_name&&scope.row.customer_name.length>1?'600':'150'" trigger="click">
                        <!-- <el-row :gutter="2">
                            <el-col v-for="(item,index) in scope.row.seller_nickname.split(',')" :key="index" :span="scope.row.seller_nickname.split(',').length>5?6:6">{{item}}</el-col>
                        </el-row> -->
                        <table class="custome-show-tip-table">
                            <tr v-for="(item,index) in scope.row.customer_name" :key="index" v-if="scope.row.customer_name && scope.row.customer_name.length>4 && (index)%4===0">
                                <td>{{scope.row.customer_name[index]==null?"":scope.row.customer_name[index]}}</td>
                                <td>{{scope.row.customer_name[index+1]==null?"":scope.row.customer_name[index+1]}}</td>
                                <td>{{scope.row.customer_name[index+2]==null?"":scope.row.customer_name[index+2]}}</td>
                                <td>{{scope.row.customer_name[index+3]==null?"":scope.row.customer_name[index+3]}}</td>
                            </tr>
                            <tr v-if="scope.row.customer_name && scope.row.customer_name.length>1&&scope.row.customer_name.length<=4">
                                <td>{{scope.row.customer_name[0]==null?"":scope.row.customer_name[0]}}</td>
                                <td>{{scope.row.customer_name[1]==null?"":scope.row.customer_name[1]}}</td>
                                <td>{{scope.row.customer_name[2]==null?"":scope.row.customer_name[2]}}</td>
                                <td>{{scope.row.customer_name[3]==null?"":scope.row.customer_name[3]}}</td>
                            </tr>
                            <tr v-if="scope.row.customer_name && scope.row.customer_name.length===1">
                                <td>{{scope.row.customer_name[0]==null?"":scope.row.customer_name[0]}}</td>
                            </tr>
                        </table>
                        <span class="primarycolor cp" slot="reference">{{ scope.row.customer_name&&scope.row.customer_name.length>1?`(${scope.row.customer_name.length})`:'' }}{{ scope.row.customer_name && scope.row.customer_name[0] }}</span>
                    </el-popover>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='rule_name'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='返佣规则' prop='trade_no' align="left" width="130" fixed> -->
                <template slot-scope="scope">
                    <div>
                        <span>{{ scope.row.rule_name }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='retail_price'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='供货价' prop='trade_no' align="left" width="130" fixed> -->
                <template slot-scope="scope">
                    <div>
                        <span>{{ scope.row.retail_price }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='goods_order_amount'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='订单金额' prop='trade_no' align="left" width="130" fixed> -->
                <template slot-scope="scope">
                    <div>
                        <span>{{ scope.row.goods_order_amount }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='goods_rebate_amount'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='返佣金额' prop='trade_no' align="left" width="130" fixed> -->
                <template slot-scope="scope">
                    <div>
                        <span>{{ scope.row.goods_rebate_amount }}</span>
                    </div>
                </template>
            </el-table-column>
        </template>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import {
    GetRebateBillDetailsList, // 获取列表
} from "@/api/taoDistribution/TaoDistributionRebateBill";
import { GetBankAccountListByApplicationType, GetSalesmanUserList, GetBaseDataByCodetype, GetWarehouseList, GetLogisticsInfoList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, addClac } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import Log from "@/components/Log";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import MaintainCustomeInfo from "./components/MaintainCustomeInfo" // 客户管理
import Recombination from "@/components/Recombination";
import UploadTemplate from "@/components/UploadTemplate";
export default {
    name:'TaoDistributionCustomerManagement',
    components: {
        Pagination,
        Contextmenu,
        AdvancedSearch,
        HeaderContextmenu,
        Log,
        UploadTemplate,
        Recombination,
    },
    directives: {
        waves
    },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    },
    data() {
        return {
            time1: '', // 创建时间
            total: 0,
            activeTableRow: {},
            list: [], // 列表数据
            listLoading: true, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            summaryHeight: 0,
            exportExcelFlag:false, // 导出excel时间慢
            field_conf: {},
        };
    },
    computed: {},
    watch: {},
    //生命周期 - 创建完成（可以访问当前this实例）
    created() {
        this.getList();
        console.log(this.$route)
    },
    //生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        addClac,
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
            let listQuery = Object.assign({},this.listQuery);
            // 活动开始开始时间，活动开始结束时间
            if (this.time1 && this.time1.length > 0) {
                listQuery.start_account_period = this.time1[0];
                listQuery.end_account_period = this.time1[1];
            };
            listQuery['rebate_bill_id'] = this.$route.query.id;
            GetRebateBillDetailsList(listQuery).then(response => {
                this.listLoading = false;
                if (response.data.res_status_code == 0) {
                    this.list = response.data.res_content.data_list;
                    this.total = response.data.res_content.total_count;
                    this.field_conf = response.data.res_content.field_conf;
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
                        message: response.data.res_message
                    });
                }
            });
        },
        /**
         * @description: 提交客审
         * @param {type} 
         * @return {type} 
         */        
        handleAdopt(row) {
            this.$confirm("是否提交审核?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
                beforeClose: (action, instance, done) => {
                if (action === 'confirm') {
                    instance.confirmButtonLoading = true;
                    SubmitCustomerInfo({
                        id: row.id,
                    }).then(res => {
                        done();
                    if (res.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "提交成功！"
                        });
                        this.getList();
                    } else {
                        this.$message({
                            type: "error",
                            message: res.data.res_message
                        });
                    }
                    instance.confirmButtonLoading = false;
                    });
                } else {
                    done();
                }
            }
            }).catch(() => {
                // this.$message({
                //     type: "info",
                //     message: "已取消操作"
                // });
            });
        },
        handleDragent(newWidth, oldWidth, column, event) {
            this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
        },
        /**
         * @description: 点击导出excel
         * @param type {number} 1 导出 2 强制财审导出
         * @return {type} 
         */
        handleExportExcel(type){
            this[`${+type===2?'exportFinaceCheckExcelFlag':'exportExcelFlag'}`] = true;
            GetRebateBillDetailsList({ ...this.listQuery, export_excel: type, rebate_bill_id:  this.$route.query.id}).then(response => {
                if (response.data.res_status_code == 0) {
                    setTimeout(window.open(response.data.res_content), 500);
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                };
                this[`${+type===2?'exportFinaceCheckExcelFlag':'exportExcelFlag'}`] = false;
            });
        },
        sum(val) {
            return val.reduce((prev, curr) => {
            const value = Number(curr);
                if (!isNaN(value)) {
                    return this.addClac(prev,curr);
                } else {
                    return prev;
                }
            }, 0);
        },
        /**
         * @description: 总计
         * @param {type} 
         * @return {type} 
         */
        getSum(param) {
            const {
                columns,
                data
            } = param;
            let sums = [];
            let values = {};
            values["goods_num"] = data.map(item => Number(item["goods_num"]));
            values["goods_rebate_amount"] = data.map(item => Number(item["goods_rebate_amount"]));
            values["goods_order_amount"] = data.map(item => Number(item["goods_order_amount"]));
            columns.forEach((column, index) => {
                if(index === 0) {
                    sums[index] = '合计';
                    return;
                }
                switch(column.property) {
                    case "goods_num":
                        sums[index] = this.sum(values["goods_num"]);
                    break;
                    case "goods_rebate_amount":
                        sums[index] = this.sum(values["goods_rebate_amount"]);
                        sums[index] = this.amountFormat(sums[index]);
                    break;
                    case "goods_order_amount":
                        sums[index] = this.sum(values["goods_order_amount"]);
                        sums[index] = this.amountFormat(sums[index]);
                    break;
                    default:
                    break;
                }
            });
            return sums;
        }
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
    .page-title {
        color:#606266;
        display: inline-block;
        padding: 0 0 10px;
    }
    .custome-show-tip-table {
    display: table;
    border-collapse: collapse;
    border-color: grey;
    color: #606266;
    & tr td { 
        border:1px solid #ebeef5;
        padding: 12px 10px;
        width: 180px;
        text-overflow: ellipsis;
        min-height: 0px;
        line-height: 23px;
    }
    tr {
        background-color: #fff;
    }
    td {
        border-right: 1px solid #ebeef5;
        border-bottom: 1px solid #ebeef5;
        padding: 12px 0;
        min-width: 0;
        box-sizing: border-box;
        text-overflow: ellipsis;
        vertical-align: middle;
        position: relative;
        text-align: left;
        display: table-cell;
    }
}
</style>