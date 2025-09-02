
<template>
    <div>
        <div class="filter-container">
            <el-date-picker type="month" placeholder='月份' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.team' clearable filterable placeholder='分组' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in teamList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" :disabled="loadingFlag" :icon="loadingFlag ? 'el-icon-loading' : 'el-icon-download'" @click="handleDownload">导出</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" :loading="downloadLoading" @click="handleDetailDownload">详情导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :row-class-name="TableRowClass" :cell-class-name="tableCellClass" :data="list" :cell-style="tableCellStyle" :span-method="objectSpanMethod" :header-cell-style="tableHeaderColor" border fit stripe highlight-current-row  style="width: 100%;" :height="height-70" >
            <el-table-column label='分组' width="100" prop='team' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.team }}</span>
                </template>
            </el-table-column>
            <el-table-column label='月份' width="70" prop='month' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.month }}</span>
                </template>
            </el-table-column>
            <el-table-column label='交易类别' width="70" prop='trade_type' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.trade_type }}</span>
                </template>
            </el-table-column>
            <el-table-column label='毛利额' width="100" prop='gross_profit' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.gross_profit) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='月销售额' width="100" prop='actual_out_amount' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.actual_out_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='毛利率' width="80" prop='gross_profit_rate' align="right">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.gross_profit_rate) === 0">0%</span>
                    <span v-else>{{ (scope.row.gross_profit_rate*100).toFixed(2) + '%' }}</span>
                </template>
            </el-table-column>
            <el-table-column label='月末货值' width="100" prop='month_end_cost' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.month_end_cost) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='优势采购比例' width="110" prop='thirtydays_rate' align="right">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.thirtydays_rate) === 0">0%</span>
                    <span v-else>{{ (scope.row.thirtydays_rate*100).toFixed(2) + '%' }}</span>
                </template>
            </el-table-column>
            <el-table-column label='毛利额/已付款库存' width="120" prop='gross_divide_paidcost' align="right">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.gross_divide_paidcost) === 0">0%</span>
                    <span v-else>{{ (scope.row.gross_divide_paidcost*100).toFixed(2) + '%' }}</span>
                </template>
            </el-table-column>
            <el-table-column label='已付款库存' width="100" prop='paid_goods_cost' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.paid_goods_cost) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='未付款库存' width="100" prop='unpaid_goods_cost' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.unpaid_goods_cost) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='绩效系数' width="80" prop='assess_ratio' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.assess_ratio }}</span>
                </template>
            </el-table-column>
            <el-table-column label='绩效' width="80" prop='reward_amount' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.reward_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='绩效合计' min-width="100" prop='total_reward_amount' align="center">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.total_reward_amount) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='毛利额浮动比例' min-width="100" prop='gross_profit_change_rate' align="center">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.gross_profit_change_rate) === 0">0%</span>
                    <span v-else>{{ Number(scope.row.gross_profit_change_rate) > 0 ? ((scope.row.gross_profit_change_rate*100).toFixed(2) + '%') : ((Math.abs(scope.row.gross_profit_change_rate)*100).toFixed(2) + '%') }}</span>
                    <i v-if="Number(scope.row.gross_profit_change_rate) < 0" class="el-icon-bottom" style="color:red"></i>
                    <i v-if="Number(scope.row.gross_profit_change_rate) > 0" class="el-icon-top" style="color:green"></i>
                </template>
            </el-table-column>
            <el-table-column label='月末货值浮动比例' min-width="110" prop='month_end_cost_change_rate' align="center">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.month_end_cost_change_rate) === 0">0%</span>
                    <span v-else>{{ Number(scope.row.month_end_cost_change_rate) > 0 ? ((scope.row.month_end_cost_change_rate*100).toFixed(2) + '%') : ((Math.abs(scope.row.month_end_cost_change_rate)*100).toFixed(2) + '%') }}</span>
                    <i v-if="Number(scope.row.month_end_cost_change_rate) < 0" class="el-icon-bottom" style="color:red"></i>
                    <i v-if="Number(scope.row.month_end_cost_change_rate) > 0" class="el-icon-top" style="color:green"></i>
                </template>
            </el-table-column>
            <el-table-column label='已付款库存浮动比例' min-width="120" prop='paid_goods_cost_change_rate' align="center">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.paid_goods_cost_change_rate) === 0">0%</span>
                    <span v-else>{{ Number(scope.row.paid_goods_cost_change_rate) > 0 ? ((scope.row.paid_goods_cost_change_rate*100).toFixed(2) + '%') : ((Math.abs(scope.row.paid_goods_cost_change_rate)*100).toFixed(2) + '%') }}</span>
                    <i v-if="Number(scope.row.paid_goods_cost_change_rate) < 0" class="el-icon-bottom" style="color:red"></i>
                    <i v-if="Number(scope.row.paid_goods_cost_change_rate) > 0" class="el-icon-top" style="color:green"></i>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import {
    GetPurchaseHistoryListByCondition,
    ExportHisAssessList, // 导出
    ExportHisAssessDetailList, // 详情导出
} from "@/api/personnelmanagement";
import {
    GetBaseDataByCodetype,
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name: "paymentReceive",
    directives: { waves },
    components: { Pagination },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
            tableKey: 0,
            total:0,
            listLoading: true, //加载loading
            listQuery:{  
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
                month:'',
                team:''  
            },
            list: [],
            teamList:[],
            loadingFlag:false,
            downloadLoading: false,
        }
    },
    created() {
        this.getList();
        this.getInfo();
    },
    methods:{
        parseTime,
        amountFormat, 
        handleFilter(){
            this.listQuery.page_no = 1;
            this.getList();
        },
        getInfo(){
            GetBaseDataByCodetype({
                codetype:'purchase_team_group'
            }).then(res => {
                if(res.data.res_status_code == 0){
                   this.teamList = res.data.res_content;  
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
            GetPurchaseHistoryListByCondition(this.listQuery).then(res => {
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
        // 单元格子颜色
        tableCellStyle({ row, column, rowIndex, columnIndex }){
            if(row.team !== '部门合计'){
                if (
                    columnIndex === 6 
                ){
                    return 'background-color: #fff2cc;'
                }else if(
                    columnIndex === 7
                ){
                    return 'background-color: #e2efda;'
                }else if(
                    columnIndex === 11 ||
                    columnIndex === 12
                ){
                    return 'background-color: #fce4d6;'  
                }else if(
                    columnIndex === 13
                ){
                    return 'background-color: #fce4d6;font-weight:700;'
                }else if(
                    columnIndex === 14 || 
                    columnIndex === 15 || 
                    columnIndex === 16 
                ){
                return 'background-color:#EBEBEB;font-weight:700;' 
                }
            }
           
        },
        // 为最后一行设置类名
        tableCellClass({ row, column, rowIndex, columnIndex }){
            if(
                columnIndex === 13 ||
                columnIndex === 14 || 
                columnIndex === 15 || 
                columnIndex === 16  
              ){
                return 'endColum';
            }
        },
        // 列颜色
        tableHeaderColor({ row, column, rowIndex, columnIndex }){
            if (
                columnIndex === 6 
            ){
                return 'background-color: #fff2cc;'
            }else if(
                columnIndex === 7
            ){
                return 'background-color: #e2efda;'
            }else if(
                columnIndex === 11 ||
                columnIndex === 12 ||
                columnIndex === 13
            ){
                return 'background-color: #fce4d6;'  
            }else if(
                columnIndex === 14 || 
                columnIndex === 15 || 
                columnIndex === 16 
            ){
                return 'background-color:#EBEBEB;'
            }
        },
        // 合并列
        objectSpanMethod({ row, column, rowIndex, columnIndex }){
            if (
                columnIndex === 13 || 
                columnIndex === 14 || 
                columnIndex === 15 || 
                columnIndex === 16     
              ) {
                const sameRoutIdList = this.list.filter(i =>i.team === row.team && i.month === row.month)  //过滤出分组相同且月份相同得数据
                const spanLength = sameRoutIdList.length;    //统计相同数据的长度 
                const firstIndex = this.list.findIndex(i =>i.team === row.team && i.month === row.month ) //找打id相同数据的第一个下标
                if (spanLength > 1) {  //如果长度大于 1 
                    if (rowIndex === firstIndex) {  
                        return {
                            rowspan: spanLength,//合并的行数
                            colspan: 1
                        }
                    } else {
                        return {
                            rowspan: 0,
                            colspan: 0
                        }
                    }
                    } else {
                        return {
                            rowspan: 1,
                            colspan: 1
                        }
                    }
                }   
            
        },
        // 跨境组设置不同得颜色
        TableRowClass({row, rowIndex}){
            if(row.team === '部门合计'){
                return 'crossGroup';
            }
        },
        handleDownload(){
            this.loadingFlag = true;
            ExportHisAssessList(this.listQuery).then(res => {
                this.loadingFlag = false;
                if(res.data.res_status_code == 0){
                    window.open(res.data.res_content);    
                }else{
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });  
                }
            })
        },
        handleDetailDownload() {
            if(!this.listQuery.month) {
                return this.$message({
                    type: "error",
                    message: "请先选择月份",
                    duration: '6000'
                });  
            }
            this.downloadLoading = true;
            ExportHisAssessDetailList(this.listQuery).then(res => {
                this.downloadLoading = false;
                if(res.data.res_status_code == 0){
                    window.open(res.data.res_content);    
                }else{
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });  
                }
                this.downloadLoading = false;
            })
        }
    }
}
</script>

<style scoped>

</style>