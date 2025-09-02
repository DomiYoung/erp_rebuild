
<template>
    <div class="app-container">
        <div class="filter-container">
            <el-date-picker type="month" placeholder='月份' :picker-options="pickerOptions" v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" :disabled="loadingFlag" :icon="loadingFlag ? 'el-icon-loading' : 'el-icon-download'" @click="handleDownload">导出</el-button>
            <el-button v-if="checkPermissionByMeta('inspectionAuditGroup',this.$route.meta.page_functions)==='9'" v-waves class="filter-item" type="primary" icon="el-icon-s-custom" @click="handleGroupCheck">小组数据审核</el-button>
            <el-button v-if="checkPermissionByMeta('inspectionAuditCaigou',this.$route.meta.page_functions)==='9'" v-waves class="filter-item" type="primary" icon="el-icon-s-check" @click="handleCaigouCheck">采购经理数据审核</el-button>
            <span style="text-decoration:underline;cursor:pointer;margin-left:10px;font-size:14px;color:#909399;" @click="handleAssessmentShop">考核仓库</span>
            <span class="filter-item" style="color:red">（考核店铺包含：所有C店，平台和代发店铺）</span>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :row-class-name="TableRowClass" :cell-class-name="tableCellClass" :data="list" :cell-style="tableCellStyle" :span-method="objectSpanMethod" :header-cell-style="tableHeaderColor" border fit stripe highlight-current-row  style="width: 100%;" :height="height" >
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
            <el-table-column label='绩效系数' width="90" prop='assess_ratio' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.assess_ratio }}</span>
                </template>
            </el-table-column>
            <el-table-column label='绩效' width="90" prop='reward_amount' align="right">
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
            <el-table-column label='月末货值浮动比例' min-width="100" prop='month_end_cost_change_rate' align="center">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.month_end_cost_change_rate) === 0">0%</span>
                    <span v-else>{{ Number(scope.row.month_end_cost_change_rate) > 0 ? ((scope.row.month_end_cost_change_rate*100).toFixed(2) + '%') : ((Math.abs(scope.row.month_end_cost_change_rate)*100).toFixed(2) + '%') }}</span>
                    <i v-if="Number(scope.row.month_end_cost_change_rate) < 0" class="el-icon-bottom" style="color:red"></i>
                    <i v-if="Number(scope.row.month_end_cost_change_rate) > 0" class="el-icon-top" style="color:green"></i>
                </template>
            </el-table-column>
            <el-table-column label='已付款库存浮动比例' min-width="110" prop='paid_goods_cost_change_rate' align="center">
                <template slot-scope="scope">
                    <span v-if="Number(scope.row.paid_goods_cost_change_rate) === 0">0%</span>
                    <span v-else>{{ Number(scope.row.paid_goods_cost_change_rate) > 0 ? ((scope.row.paid_goods_cost_change_rate*100).toFixed(2) + '%') : ((Math.abs(scope.row.paid_goods_cost_change_rate)*100).toFixed(2) + '%') }}</span>
                    <i v-if="Number(scope.row.paid_goods_cost_change_rate) < 0" class="el-icon-bottom" style="color:red"></i>
                    <i v-if="Number(scope.row.paid_goods_cost_change_rate) > 0" class="el-icon-top" style="color:green"></i>
                </template>
            </el-table-column>
        </el-table>
        <!-- 考核店铺 -->
        <el-dialog title="考核仓库" :visible.sync="dialogFormVisibleHouse" :close-on-click-modal="false" top="2vh" :append-to-body="true">
            <!--<el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddHouse">新增仓库</el-button>-->
            <el-table v-loading="listLoadingHouse" :key="2" ref="house" :data="listHouse" border fit stripe highlight-current-row style="width: 100%;" :height="500" header-cell-class-name="headerstyle"> 
                <el-table-column label='仓库编号'  prop='warehouse_no' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_no }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='仓库名'  prop='warehouse_name' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_name }}</span>
                    </template>
                </el-table-column>
            </el-table> 
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleHouse = false">关 闭</el-button>
            </div>
        </el-dialog>
        <!-- 新增店铺 
        <el-dialog title="新增仓库" :visible.sync="dialogFormVisibleAddHouse" :close-on-click-modal="false" top="2vh" width="500px" :append-to-body="true">
            <el-form ref="sendHouse" :model="formdataHouse" :rules="rulesHouse" label-position="right" label-width="120px">
                <el-form-item label="仓库" prop="warehouse_no">
                    <el-select v-trim v-model='formdataHouse.warehouse_no' clearable filterable placeholder='仓库' style="width:90%;">
                        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                        </el-option>
                    </el-select>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleAddHouse = false">关 闭</el-button>
                <el-button type="primary" @click="submitHouse">确认</el-button>
            </div>
        </el-dialog>
        -->
    </div>
</template>

<script>
import {
    GetPurchaseKpiAssess,
    ExportPurchaseKpiAssess, // 导出中
    ConfirmKpiData, // 审核
    AssessWarehouseList, // 考核仓库list
} from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name: "paymentReceive",
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data(){
        return {
            tableKey: 0,
            listLoading: true, //加载loading
            listQuery:{  
                month:''  
            },
            list: [],
            loadingFlag:false,
            pickerOptions:{
                disabledDate: (time) => {
                    var date = new Date();
                    var year = date.getFullYear();
                    var month = date.getMonth() + 1;
                    if (month >= 1 && month <= 9) {
                        month = "0" + month;
                    }
                    var currentdate = year.toString()  + month.toString();
                    var timeyear = time.getFullYear();
                    var timemonth = time.getMonth() + 1;
                    if (timemonth >= 1 && timemonth <= 9) {
                        timemonth = "0" + timemonth;
                    }
                    var timedate = timeyear.toString() + timemonth.toString();
                    return currentdate < timedate;
                }
            },
            dialogFormVisibleHouse:false,
            // dialogFormVisibleAddHouse:false,
            listLoadingHouse:false,
            listHouse:[],
            // warehouseList:[],
            // formdataHouse:{
            //    warehouse_no:'' 
            // },
            // rulesHouse:{
            //    warehouse_no:[{ required: true, message: '请选择仓库', trigger: 'change'}]
            // }
        }
    },
    created() {
        this.listQuery.month = this.getdatatime();
        this.getList();
    },
    mounted() {
    },
    methods:{
        checkPermissionByMeta,
        parseTime,
        amountFormat, 
        getdatatime(){//默认显示上个月
            let ct_month= new Date();
            let d = ct_month.getTime() - 3600 * 1000 * 24 * 30;
            let m = new Date(d).getMonth() + 1;
            let y = new Date(d).getFullYear();
            m = m < 10 ? '0' + m : m;
            return y + '-' + m;
        },
        handleFilter(){
            this.getList();
        },
        getList(){
            this.listLoading = true;
            GetPurchaseKpiAssess(this.listQuery).then(res => {
                this.listLoading = false;
                if (res.data.res_status_code == 0) {
                    this.list = res.data.res_content;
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
        // 小组数据审核
        handleGroupCheck(){
            this.handleCommonAudit(0);
        },
        // 采购经理数据审核
        handleCaigouCheck(){
            this.handleCommonAudit(1);
        },
        // 审核公用
        handleCommonAudit(audit_type){
            let { month } = this.listQuery;
            let assess_list = this.list;
            ConfirmKpiData({
                month,
                assess_list,
                audit_type
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.$message({
                        type: "success",
                        message: '审核成功'
                    }); 
                }else{
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            })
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
        // 最后两行设置不同得颜色
        TableRowClass({row, rowIndex}){
            if(row.team === '部门合计'){
                return 'crossGroup';
            }
        },
        handleDownload(){
            this.loadingFlag = true;
            ExportPurchaseKpiAssess(this.listQuery).then(res => {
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
        // 考核店铺
        handleAssessmentShop(){
            this.dialogFormVisibleHouse = true;
            this.listLoadingHouse = true;
            AssessWarehouseList().then(res => {
                this.listLoadingHouse = false;
                if(res.data.res_status_code == 0){
                    this.listHouse = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            }) 
        },
        // 新增仓库
        // handleAddHouse(){
        //     this.dialogFormVisibleAddHouse = true;   
            
        // },
        // 仓库确认按钮
        // submitHouse(){

        // },
    }
}
</script>

<style scoped>

</style>