// 发票详情
<template>
    <el-dialog
        title="发票详情"
        :visible.sync="dialogVisible"
        :append-to-body="true"
        :modal-append-to-body="false"
        width="700"
        >
        <div class="box newAddScheme" v-loading="invoiceLoading || linkLoading">
            <div class="boxTitle">
                <el-form :model="invoiceData" ref="invoiceData" label-position="top" label-width="100px">
                    <el-row :gutter="20">
                        <el-col :span="6">
                            <el-form-item prop="" label="发票图片">
                                <UploadFile :isAllow="false" :files="invoiceData.invoice_url" :acceptedFiles="'.jpg,.gif,.png,'" :maxFiles="1" :disabled='true'></UploadFile>
                            </el-form-item>
                        </el-col>
                        <el-col :span="18">
                            <el-row :gutter="10">
                                <el-col :span="12">
                                    <el-form-item prop="company_name" label="开票单位">
                                        <el-input v-trim v-model="invoiceData.company_name" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item prop="payer" label="付款方">
                                        <el-input v-trim v-model="invoiceData.payer" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row :gutter="10">
                                <el-col :span="6">
                                    <el-form-item prop="invoice_no" label="发票号码">
                                        <el-input v-trim v-model="invoiceData.invoice_no" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item prop="invoice_code" label="发票代码">
                                        <el-input v-trim v-model="invoiceData.invoice_code" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item prop="trade_amount" label="发票金额">
                                        <el-input v-trim v-model="invoiceData.trade_amount" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item prop="open_time" label="开票日期">
                                        <el-input v-trim v-model="invoiceData.open_time" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row :gutter="10">
                                <el-col :span="6">
                                    <el-form-item prop="invoice_tax_type" label="发票类型">
                                        <el-input v-trim v-model="invoiceData.invoice_tax_type" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item prop="tax_rate" label="税率">
                                        <el-input v-trim v-model="invoiceData.tax_rate" disabled>
                                            <template slot="append">%</template>
                                        </el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item prop="left_amount" label="可用额度">
                                        <el-input v-trim v-model="invoiceData.left_amount" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-col> 
                    </el-row>  
                </el-form>
            </div>
            <!-- 关联推广 -->
            <div class="boxCon" v-if="linkData.length > 0">
                <p class="bold">关联推广</p>
                <!-- 表头 -->
                <div class="conTitle">
                    <div class="t1 bold ptb">推广ID</div>
                    <div class="t2 bold ptb">平台/形式</div>
                    <div class="t3 bold ptb">投放时间</div>
                    <div class="t4 bold ptb">推广应付合计</div>
                    <div class="t5 bold ptb">佣金应付合计</div>
                </div>
                <!-- 内容 -->
                <div class="package" v-for="item in linkData" :key="item.contract_no">
                    <div class="packTitle">
                        <div>
                            <span>合同编号：{{item.contract_no}}</span>
                            <span class="ml20">红人：{{item.celeb_nickname}}</span>
                        </div>
                        <div>创建人：{{item.create_user}}</div>
                    </div>
                    <div class="workLog" v-for="a in item.reled_work" :key="a.work_no">
                        <div class="con1 ptb5">
                            {{a.work_no}}
                        </div>
                        <div class="con2 ptb5">
                            <img class="image" :src="BASE_CDN_API+a.plateform_icon" alt="">
                            <span class="vm">{{a.work_type_name}}—{{a.promote_type}}</span>
                        </div>
                        <div class="con3 ptb5">{{a.publish_time}}</div>
                        <div class="con4 ptb5 fz-m">￥{{amountFormat(a.promote_payable)}}</div>
                        <div class="con5 ptb5 fz-m">￥{{amountFormat(a.commission_payable)}}</div>
                    </div>
                </div>
            </div>
            
        </div>
        <div class="detailBtn">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="dialogVisible = false">确定</el-button>
        </div>
    </el-dialog>
</template>    

<script>
import "@/styles/mediaPromotion/index.css";
import Api from "@/api/mediaPromotion/settlement";
import { parseTime, amountFormat, rideClac, excClac } from "@/utils/index";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import UploadFile from "@/components/UploadFile";
export default {
    name:'InvoiceDetail',
    directives: { waves },
    props:{
        invoice_id:{
           type:[String,Number]
        } 
    },
    components:{
        UploadFile
    },
    data(){
        return {
           BASE_CDN_API:process.env.BASE_CDN_API,
           dialogVisible:false,
           invoiceData:{}, // 发票数据
           linkData:[], // 关联推广数据
           invoiceLoading:false, // 发票loading
           linkLoading:false, // 关联loading 
        }
    },
    methods:{
        parseTime,
        amountFormat,
        rideClac,
        excClac, 
        handleOpen(){
            this.dialogVisible = true;
            this.handleInvoiceData();
            this.handleLinkData();
        },
        // 请求详情上面的数据
        handleInvoiceData(){
            this.invoiceLoading = true;
            Api.ShowInputInvoiceDetail({
                invoice_id:this.invoice_id
            }).then(res => {
                this.invoiceLoading = false;
                if(res.data.res_status_code == 0){
                    this.invoiceData = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // 请求详情下面关联推广数据
        handleLinkData(){
            this.linkLoading = true;
            Api.GetInvoiceReledPackage({
               invoice_id:this.invoice_id     
            }).then(res => {
                this.linkLoading = false;
                if(res.data.res_status_code == 0){
                    this.linkData = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },

    }
}
</script>


<style lang="scss" scoped>
.box{
    
} 
.ptb{
    padding:10px 20px;
}
.ptb5{
    padding:5px 20px;
}
.ml20{
    margin-left:20px;
}
.boxTitle{
    padding:0 20px 20px 20px;
    border-bottom:1px solid #ccc;
} 
.ble{
    border-left:1px solid #eee;
}
.vm{
    vertical-align: middle;
}
.fxlc{
    display: flex;
    align-items: center;
    justify-content: center;
}
.boxCon{
    padding:0 20px 20px 20px;
    font-size: 12px;
    .conTitle{
        display: flex;
        div{
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        background: #f2f2f2;
    }
    .package{
        margin-top:5px;
        .packTitle{
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding:10px 20px;
            background: #f2f2f2;
        }
        .workLog{
            display: flex;
            align-items: stretch;
            div{
                flex:1;
                display: flex;
                align-items: center;
                justify-content: center;
                border-left:1px solid #eee;
                border-bottom:1px solid #eee;
            }
            .con2{
                .image{
                    width:20px;
                    height:20px;
                    vertical-align: middle;
                }
            }
            .con5{
                border-right:1px solid #eee;
            }
        }
    }
}
.detailBtn{
    text-align: right;
    padding:10px 20px;
}
</style>