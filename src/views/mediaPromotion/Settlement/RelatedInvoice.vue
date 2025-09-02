// 关联发票
<template>
    <div>
        <el-drawer
        :title="bill_status != 3 ? '关联发票':'查看详情'"
        :visible.sync="drawer"
        :append-to-body="true"
        :modal-append-to-body="false"
        size="50%"
        direction="rtl"
        class="allmeadia"
        :before-close="handleClose">
            <div class="box" v-loading="loading">
                <!-- 结算信息 -->
                <p class="fz-m bold">结算信息</p>
                <div class="settleInfo">{{objData.company_name}}</div>
                <el-table
                    class="tableSRevised"
                    :data="objData.invoice_package"
                    border
                    :span-method="arraySpanMethod"
                    :header-cell-style="{background:'#f2f2f2'}"
                    style="width: 100%">
                    <el-table-column
                        prop="contract_no"
                        label="合同ID"
                        align="left"
                        >
                        <template slot-scope="scope">
                            <span>{{scope.row.contract_no}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="celeb_nickname"
                        label="红人"
                        align="left"
                        >
                        <template slot-scope="scope">
                            <span>{{scope.row.celeb_nickname}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="pay_type"
                        label="付款类型"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{scope.row.pay_type}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="payable"
                        label="应付"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.payable)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="settle_status"
                        label="结算状态"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span v-if="scope.row.settle_status === 0">未付</span>
                            <span v-if="scope.row.settle_status === 1">已付</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="not_invoiced_amount"
                        label="需补发票金额"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.not_invoiced_amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="invoice_status"
                        label="发票状态"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.invoice_status === 0" type="warning">未关联</el-tag>
                            <el-tag v-if="scope.row.invoice_status === 1" type="warning">部分关联</el-tag>
                            <el-tag v-if="scope.row.invoice_status === 2" type="success">已关联</el-tag>
                            
                        </template>
                    </el-table-column>
                </el-table>   
                <!-- 已关联发票 -->
                <p class="fz-m bold">已关联发票</p>
                <el-table
                    :data="objData.used_invoice"
                    border
                    :header-cell-style="{background:'#f2f2f2'}"
                    style="width: 100%">
                    <el-table-column
                        prop="company_name"
                        label="开票单位"
                        align="left"
                        width="240"
                        >
                        <template slot-scope="scope">
                            <span>{{scope.row.company_name}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="invoice_no"
                        label="发票号码"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{scope.row.invoice_no}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="open_time"
                        label="开票时间"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{parseTime(scope.row.open_time,'{y}-{m}-{d}')}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="trade_amount"
                        label="发票金额"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.trade_amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="used_amount"
                        label="使用额度"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.used_amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="left_amount"
                        label="可用额度"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.left_amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        label=""
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span class="canClick" @click="handleLookDetail(scope.row.id)">查看详情</span>
                        </template>
                    </el-table-column>
                </el-table> 
                <el-divider></el-divider>
                <!-- 关联发票 -->
                <p>
                    <span class="bold fz-m">关联发票</span>
                    <span style="margin-left:30px;" class="canClick" v-if="bill_status != 3" @click="handleAddInvoice">添加发票</span>
                </p>
                <el-table
                    :data="objData.not_used_invoice"
                    border
                    @selection-change="handleSelectionChange"
                    :header-cell-style="{background:'#f2f2f2'}"
                    style="width: 100%">
                    <el-table-column
                        v-if="diff_amount !== 0"
                        type="selection"
                        width="40">
                    </el-table-column>
                    <el-table-column
                        prop="company_name"
                        label="开票单位"
                        align="left"
                        width="240"
                        >
                        <template slot-scope="scope">
                            <span>{{scope.row.company_name}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="invoice_no"
                        label="发票号码"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{scope.row.invoice_no}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="open_time"
                        label="开票时间"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{parseTime(scope.row.open_time,'{y}-{m}-{d}')}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="trade_amount"
                        label="发票金额"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.trade_amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="used_amount"
                        label="使用额度"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.used_amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        prop="left_amount"
                        label="可用额度"
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span>{{amountFormat(scope.row.left_amount)}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column
                        label=""
                        align="center"
                        >
                        <template slot-scope="scope">
                            <span class="canClick" @click="handleLookDetail(scope.row.id)">查看详情</span>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="btnPay">
                    <div class="red94">
                        <span v-if="objData.diff_amount > 0">还需要补足{{amountFormat(objData.diff_amount)}}元发票</span>
                    </div>
                    <div>
                        <el-button v-waves class="filter-item" @click="drawer=false">取消</el-button>
                        <el-button v-if="bill_status != 3" :disabled="objData.diff_amount > 0" v-waves class="filter-item" type="primary" :loading="saveFlag" @click="handleSure">保存</el-button>
                    </div>
                </div>
            </div>
        </el-drawer>
        <!-- 添加发票 -->
        <AddInvoice :company_name="objData.company_name" :biz_customer_id="objData.biz_customer_id" ref="AddInvoice" @handleUpdateLink="handleUpdateLink"></AddInvoice>
        <!-- 发票详情 -->
        <InvoiceDetail :invoice_id="invoice_id" ref="InvoiceDetail"></InvoiceDetail>
    </div>
</template>

<script>
import "@/styles/mediaPromotion/index.css";
import Api from "@/api/mediaPromotion/settlement";
import { parseTime, amountFormat, rideClac, excClac,addClac,subClac } from "@/utils/index";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import AddInvoice from "./AddInvoice"; // 添加发票
import InvoiceDetail from "./InvoiceDetail"; // 发票详情
export default {
    name:'RelatedInvoice',
    directives: { waves },
    props:{
        height:{
            type:Number
        },
        package_ids:{
            type:[String,Number]
        },
        bill_status:{
            type:[String,Number]
        } // 发票状态
    },
    components:{
        AddInvoice,
        InvoiceDetail
    },
    data(){
        return {
            loading:false,
            drawer:false,
            saveFlag:false,
            spanArr: [],
            position: "",
            objData:{}, // 获取付款信息
            linkInvoice:[], // 补足的发票
            invoice_id:'', // 发票id  用于查看详情使用
            diff_amount:'', // 记录差额发票
        }
    },
    methods:{
        parseTime,
        amountFormat,
        rideClac,
        excClac,
        addClac,
        subClac,
        // 关闭之前
        handleClose(){
            this.drawer = false; 
        },
        // 打开
        handleOpen(){
            this.drawer = true;
        },
        // 获取付款信息
        handleGetPayInfo(){
            this.loading = true;
            Api.GetInvoiceRelData({
                package_ids:this.package_ids
            }).then(res => {
                this.loading = false;
                if(res.data.res_status_code == 0){
                    this.objData = res.data.res_content;
                    this.diff_amount = this.objData.diff_amount; // 记录差额发票
                    this.rowspan();
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // 保存
        handleSure(){
            this.saveFlag = true;
            let invoice_ids = (this.linkInvoice.map(item => item.id)).join(',');
            Api.RelInvoiceToPromote({
                package_ids:this.package_ids,
                invoice_ids
            }).then(res => {
                this.saveFlag = false;
                if(res.data.res_status_code == 0){
                    this.$message({
                        type:'success',
                        message:'保存成功'
                    })
                    this.handleClose();
                    //刷新列表数据
                    this.$emit('handleUpdateList');
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // 添加发票
        handleAddInvoice(){
            this.$refs.AddInvoice.handleOpen();
        },
        // 查看详情
        handleLookDetail(invoice_id){
            this.invoice_id = invoice_id;
            this.$nextTick(() => {
                this.$refs.InvoiceDetail.handleOpen();
            })  
            
        },
        // 新增发票后更新关联发票信息
        handleUpdateLink(){
            this.handleGetPayInfo();
        },
        //!关联发票多选操作补足的差额发票减去可用额度<=0 则通过不显示
        handleSelectionChange(objList){
            this.linkInvoice = objList;
            this.$set(this.objData,'diff_amount',this.diff_amount);
            if(this.linkInvoice.length > 0){
                    // 总的可用额度
                let allCount = 0;
                this.linkInvoice.forEach(item => {
                    allCount = this.addClac(Number(item.left_amount),Number(allCount));
                })
                console.log('勾选的金额',allCount);
                this.$set(this.objData,'diff_amount',this.subClac(Number(this.diff_amount),allCount));
                console.log(this.objData.diff_amount);
            }else{
                this.$set(this.objData,'diff_amount',this.diff_amount);
            }
        },
        //获取相同的行数
        rowspan() {
            //每次调用清空数据
            this.spanArr = [];
            this.position = 0;
            this.objData.invoice_package.forEach((item, index) => {
                if (index === 0) {
                    this.spanArr.push(1);
                    this.position = 0;
                } else {
                    if (this.objData.invoice_package[index].contract_no === this.objData.invoice_package[index - 1].contract_no) {
                        this.spanArr[this.position] += 1;
                        this.spanArr.push(0);
                    } else {
                        this.spanArr.push(1);
                        this.position = index;
                    }
                }
            });
        },
        // 合并行
        arraySpanMethod({ row, column, rowIndex, columnIndex }) {
            if (column.property === "contract_no") {
                    const _row = this.spanArr[rowIndex];
                    const _col = _row > 0 ? 1 : 0; 
                return {
                    rowspan: _row,
                    colspan: _col
                };
            }
        },
    },
    watch:{
        drawer(newValue,oldValue){
            if(newValue){
               this.handleGetPayInfo(); 
            }    
        }
    }
}
</script>
<style lang="scss" scoped>
.box{
    padding:0 20px 20px 20px;
    font-size:12px;
}
.settleInfo{
    padding:10px 20px;
    background: #f2f2f2;
} 
.canClick {
  color: #6e8af9;
  cursor: pointer;
  font-weight: 700;
}
.btnPay{
    margin-top:20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.red94{
    color:#f56c6c; 
} 
</style>