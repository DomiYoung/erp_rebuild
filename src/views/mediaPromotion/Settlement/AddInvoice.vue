// 添加发票
<template>
    <el-dialog
        title="添加发票"
        :visible.sync="dialogVisible"
        :append-to-body="true"
        :modal-append-to-body="false"
        width="800"
        >
        <div class="box newAddScheme">
            <el-form :model="dynamicValidateForm" ref="dynamicValidateForm" label-position="top" label-width="100px">
                <div class="package"  v-for="(item, index) in dynamicValidateForm.list" :key="index">
                    <div class="title">
                        <span class="bold">发票{{index + 1}}</span>
                        <span>
                            <span class="canClick" @click="handleAddInvoice">增加发票</span>
                            <span style="margin-left:20px;" class="canClick" v-if="index != 0" @click="handleDeleteInvoice(index)">删除</span>
                        </span>
                    </div>
                    <!-- 内容 -->
                    <div class="con">
                        <el-row :gutter="20">
                            <el-col :span="6">
                                <el-form-item 
                                :prop="'list.' + index + '.invoice_url'"
                                label="发票图片"
                                :rules="[
                                        {required: true, message: '请上传发票图片', trigger: 'change'}
                                    ]">
                                    <UploadFile :files="item.invoice_url" :acceptedFiles="'.jpg,.gif,.png,'" :maxFiles="1" :disabled='true' @changeFile="changeFile($event,item)"></UploadFile>
                                </el-form-item>
                            </el-col>
                            <el-col :span="18">
                                <el-row :gutter="10">
                                    <el-col :span="12">
                                        <el-form-item 
                                        :prop="'list.' + index + '.company_name'"
                                        label="开票单位"
                                        :rules="[
                                                {required: true, message: '请输入开票单位', trigger: 'blur'}
                                            ]">
                                            <el-input disabled v-trim v-model="item.company_name" clearable placeholder="开票单位"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="12">
                                        <el-form-item 
                                        :prop="'list.' + index + '.payer'"
                                        label="付款方"
                                        :rules="[
                                                {required: true, message: '请选择付款方', trigger: 'change'}
                                            ]">
                                            <el-select v-trim v-model="item.payer" clearable style="width:100%;" placeholder="请选择">
                                                <el-option
                                                    v-for="item in PayerList"
                                                    :key="item.value"
                                                    :label="item.name"
                                                    :value="item.value">
                                                </el-option>
                                            </el-select>
                                        </el-form-item>
                                    </el-col>
                                </el-row>
                                <el-row :gutter="10">
                                    <el-col :span="6">
                                        <el-form-item 
                                        :prop="'list.' + index + '.invoice_no'" 
                                        label="发票号码" 
                                        :rules="[
                                                {required: true, message: '发票号码不能为空', trigger: 'blur'},
                                                {min: 8, max: 8, message: '发票号码为8位数字值', trigger: 'blur'},
                                            ]">
                                            <el-input  @input.native="inputhandle" v-trim v-model="item.invoice_no"  clearable placeholder="8位数字"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="6">
                                        <el-form-item 
                                        :prop="'list.' + index + '.invoice_code'" 
                                        label="发票代码"
                                        :rules="[
                                                {required: true, message: '发票代码不能为空', trigger: 'blur'},
                                                {min: 10, max: 10, message: '发票代码为10位数字值', trigger: 'blur'},
                                            ]">
                                            <el-input @input.native="inputhandle" v-trim v-model="item.invoice_code" clearable placeholder="10位数字"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="6">
                                        <el-form-item 
                                        :prop="'list.' + index + '.trade_amount'" 
                                        label="发票金额"
                                        :rules="[
                                                {required: true, message: '发票金额不能为空', trigger: 'blur'}
                                            ]">
                                            <el-input v-trim v-model="item.trade_amount" @keyup.native="handleKeyUp($event)" clearable placeholder="输入金额"></el-input>
                                        </el-form-item>     
                                    </el-col>
                                    <el-col :span="6">
                                        <el-form-item 
                                        :prop="'list.' + index + '.open_time'" 
                                        label="开票日期"
                                        :rules="[
                                                {required: true, message: '开票日期不能为空', trigger: 'change'}
                                            ]">
                                            <el-date-picker
                                                v-trim v-model="item.open_time"
                                                type="date" 
                                                style="width:100%;"
                                                clearable
                                                value-format="yyyy-MM-dd"
                                                placeholder="选择日期">
                                            </el-date-picker>
                                        </el-form-item>  
                                    </el-col>
                                </el-row>
                                <el-row :gutter="10">
                                    <el-col :span="6">
                                        <el-form-item 
                                        :prop="'list.' + index + '.invoice_tax_type'" 
                                        label="发票类型"
                                        :rules="[
                                                {required: true, message: '请选择发票类型', trigger: 'change'}
                                            ]">
                                            <el-select v-trim v-model="item.invoice_tax_type" clearable style="width:100%;" placeholder="请选择">
                                                <el-option
                                                    v-for="item in invoiceTypeList"
                                                    :key="item.value"
                                                    :label="item.name"
                                                    :value="item.value">
                                                </el-option>
                                            </el-select>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="6">
                                        <el-form-item 
                                        :prop="'list.' + index + '.tax_rate'" 
                                        label="税率"
                                        :rules="[
                                                {required: true, message: '税率不能为空', trigger: 'blur'}
                                            ]">
                                            <el-input placeholder="请填写" v-trim v-model="item.tax_rate" @keyup.native="handleKeyUpCommissRate($event)">
                                                <template slot="append">%</template>
                                            </el-input>
                                        </el-form-item>
                                    </el-col>
                                </el-row>
                            </el-col>
                        </el-row>
                    </div>
                </div>
               
            </el-form>
        </div>
        <span slot="footer" class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" :loading="saveFlag" @click="handleSave">提交</el-button>
        </span>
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
    name:'AddInvoice',
    directives: { waves },
    props:{
        company_name:{
            type:String
        },
        biz_customer_id:{
           type:[String,Number] 
        } 
    },
    components:{
        UploadFile
    },
    data(){
        return {
            dialogVisible:false,
            dynamicValidateForm:{
                list:[{
                    invoice_url:'',
                    company_name:this.company_name,
                    biz_customer_id:this.biz_customer_id,
                    payer:'',
                    invoice_no:'',
                    invoice_code:'',
                    trade_amount:'',
                    open_time:'',
                    invoice_tax_type:'',
                    tax_rate:''
                }], // 每一项
            },
            PayerList:[], // 付款方
            invoiceTypeList:[], // 发票类型
            saveFlag:false,
        }
    },
    created() {
        this.getInfo();
        console.log(this.biz_customer_id);
    },
    methods: {
        parseTime,
        amountFormat,
        rideClac,
        excClac,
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
            this.handleCommonReauest('celeb_promote_invoice_receiver','PayerList'); // 付款方
            this.handleCommonReauest('invoice_type','invoiceTypeList'); // 付款方
        },
        inputhandle({target}){
            target.value = target.value.replace(/[^0-9]/g, "");
        },
        changeFile(i,item){
            this.$set(item,'invoice_url',i);;
        },
        // open 
        handleOpen(){
            this.dialogVisible = true;
            this.$nextTick(() => {
                this.$refs['dynamicValidateForm'].resetFields(); 
                this.dynamicValidateForm = {
                    list:[{
                        invoice_url:'',
                        company_name:this.company_name,
                        biz_customer_id:this.biz_customer_id,
                        payer:'',
                        invoice_no:'',
                        invoice_code:'',
                        trade_amount:'',
                        open_time:'',
                        invoice_tax_type:'',
                        tax_rate:''
                    }], // 每一项
                };
            })
            
        },
        // 增加发票
        handleAddInvoice(){
            this.dynamicValidateForm.list.push({
                invoice_url:'',
                company_name:this.company_name,
                biz_customer_id:this.biz_customer_id,
                payer:'',
                invoice_no:'',
                invoice_code:'',
                trade_amount:'',
                open_time:'',
                invoice_tax_type:'',
                tax_rate:''
            })
        },
        // 删除发票
        handleDeleteInvoice(index){
            this.dynamicValidateForm.list.splice(index,1);
        },
        // 提交
        handleSave(){
            this.$refs['dynamicValidateForm'].validate((valid) => {
                if (valid) {
                    this.saveFlag = true;
                    Api.UploadInputInvoice({
                       input_invoice_input:this.dynamicValidateForm.list
                    }).then(res => {
                        this.saveFlag = false;
                        if(res.data.res_status_code == 0){
                            this.$message({
                                type:'success',
                                message:'添加成功'
                            })
                            this.dialogVisible = false;
                            // 更新关联发票数据
                            this.$emit('handleUpdateLink');
                        }else{
                            this.$message({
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
        handleKeyUp(e) {
            let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
            if (reg.test(e.target.value)) {
                e.target.value = e.target.value.replace(reg, "$2$3$4");
            } else {
                e.target.value = "";
            }
        },
        handleKeyUpCommissRate(e) {
            let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
            if (reg.test(e.target.value)) {
                if (Number(e.target.value) <= 100) {
                e.target.value = e.target.value.replace(reg, "$2$3$4");
                } else {
                e.target.value = "";
                }
            } else {
                e.target.value = "";
            }
        },
    },
}
</script>

<style lang="scss" scoped>
.title{
    padding:10px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom:1px solid #eee;
}
.canClick {
  color: #6e8af9;
  cursor: pointer;
  font-weight: 700;
}
.con{
    padding:10px 20px;
}
.box{
    // max-height:580px;
    // overflow: auto;
}
</style>