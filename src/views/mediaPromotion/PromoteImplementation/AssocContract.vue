<template>
    <el-dialog title="合同和结算公司" :close-on-click-modal="true" :visible.sync="dialogFormVisible"  :append-to-body="true" width="800px">
        <div class="linkinfo">
            <el-table
                class="advSystem"
                :data="list"
                v-loading="loadingList"
                border
                :header-cell-style="{background:'#f6f7fa'}"
                style="width: 100%">
                <el-table-column
                    prop="nick_name"
                    label="昵称"
                    align="left"
                    >
                    <template slot-scope="scope">
                        <span>{{scope.row.nick_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                    prop="plateform_icon"
                    label="平台及形式"
                    align="left"
                    >
                    <template slot-scope="scope">
                        <div class="goodsdistopLeft">
                            <img class="image" :src="BASE_CDN_API+scope.row.plateform_icon" alt="">
                            <span class="bold vm">{{scope.row.work_name}}—{{scope.row.promote_type_name}}</span>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column
                    prop="publish_time"
                    label="时间"
                    align="center"
                    >
                    <template slot-scope="scope">
                        <span>{{scope.row.publish_time}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                    prop="cost"
                    label="推广金额"
                    align="right"
                    >
                    <template slot-scope="scope">
                        <span>{{scope.row.cost}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                    prop="contract_cost"
                    label="合同金额"
                    align="center"
                    >
                    <template slot-scope="scope">
                        <el-input :disabled="contractELinkFlag" @keyup.native="handleInputContract($event,scope.row.cost)" type="text" v-trim v-model="scope.row.contract_cost"></el-input>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <div class="editForm">
            <el-form style="margin-top:20px;" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="left" label-width="100px">   
                <el-form-item label="合同号" prop="contract_no">
                    <el-input :disabled="!can_edit" v-trim v-model="ruleForm.contract_no" type="text" placeholder="填入合同号" style="width:300px"></el-input>
                </el-form-item>  
                <el-form-item label="结算公司" prop="company_id">
                    <el-select :disabled="!can_edit" v-trim v-model='ruleForm.company_id' placeholder="请选择结算公司" style="width:300px" class="filter-item">
                        <el-option v-for="item in clearingCompany" :key="item.id" :label="item.name" :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item> 
                <el-form-item label="首款比例" prop="first_pay_rate">
                    <el-input style="width:180px"  @keyup.native="handleKeyUpCommissRate($event)" :disabled="contractELinkFlag" v-trim v-model="ruleForm.first_pay_rate" placeholder="首款比例">
                        <template slot="append">%</template>
                    </el-input>
                    <span class='rateSpan fz-s'><i style="font-size:14px;margin-right:5px;" class="el-icon-warning"></i>投放前支付全部填100%,投放后支付全部填0%</span> 
                </el-form-item>
            </el-form> 
        </div>
        <span slot="footer" class="dialog-footer">
            <div class="footLine">
                <span class="red fz-s" >(只能关联审核通过的合同和结算公司)</span>
                <div>
                    <el-button @click="dialogFormVisible = false">取 消</el-button>
                    <el-button type="primary" :loading="saveLoading" @click="handleSure">确 定</el-button>
                </div>
            </div>
        </span>
    </el-dialog>
</template>    
<script>
import Api from "@/api/mediaPromotion/promoteImplementation"
import {CheckContractNo} from "@/api/media";// 校验合同号
import { parseTime, amountFormat } from "@/utils/index";
export default {
    name:'AssocContract',
    props:{
        package_ids:{
            type:[String,Number]
        },
        hr_ids:{
            type:[String,Number],
            default:''
        },
        contractELinkFlag:{
            type:Boolean,
            default:false
        }
    },
    data(){
        var validatecontract = (rule, value, callback) => {
            if (this.ruleForm.contract_no) {
                CheckContractNo({ contract_no: this.ruleForm.contract_no }).then(
                response => {
                    if (response.data.res_status_code == 0) {
                        callback();
                    } else {
                        callback(new Error(response.data.res_message));
                    }
                }
                );
            } else {
                callback();
            }
        };
        return {
            BASE_CDN_API:process.env.BASE_CDN_API,
            dialogFormVisible:false,
            ruleForm:{
                contract_no:'', // 合同单号
                company_id:'',
                first_pay_rate:'', // 首款比例
            },
            can_edit:true, // 是否能编辑
            rules:{
                contract_no: [
                    {required: true,message: '请填入合同号', trigger: "blur"},
                    { validator: validatecontract, trigger: "blur" }
                ],
                company_id:[
                    {required: true,message: '请选择结算公司', trigger: "change"},
                ],
                first_pay_rate:[
                    {required: true,message: '请填写首款比例', trigger: "blur"},
                ]     
            },
            saveLoading:false,
            clearingCompany:[], // 结算公司
            list:[], // 上部分记录数据
            loadingList:false,
        }
    },
    methods:{
        parseTime,
        amountFormat,
        handleOpen(){
           this.dialogFormVisible = true;
        },
        // 确定按钮
        handleSure(){
            this.$refs['ruleForm'].validate((valid) => {
                if (valid) {
                    this.saveLoading = true;
                    let {contract_no,company_id,first_pay_rate} = this.ruleForm;
                    Api.SetPackageContractNo({
                        package_ids:this.package_ids,
                        celeb_ids:this.hr_ids,
                        contract_no,
                        company_id,
                        first_pay_rate,
                        work_list:this.list
                    }).then(res => {
                        this.saveLoading = false;
                        if(res.data.res_status_code == 0){
                            this.$message({
                                type:'success',
                                message:'关联成功！'
                            })
                            this.dialogFormVisible = false;
                            this.$emit('handleEmitList');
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
        // 输入佣金比例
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
        // 输入合同金额不能大于推广金额
        handleInputContract(e,cost){
            let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
            if (reg.test(e.target.value)) {
                if (Number(e.target.value) <= Number(cost)) {
                    e.target.value = e.target.value.replace(reg, "$2$3$4");
                } else {
                    e.target.value = "";
                }
            } else {
                e.target.value = "";
            }
        },
    },
    watch:{
        dialogFormVisible(newValue,oldValue){
            if(newValue){
                this.clearingCompany = [];
                this.loadingList = true;
                Api.GetWillSetContractWorkList({
                    package_ids:this.package_ids
                }).then(res => {
                    this.loadingList = false;
                    if(res.data.res_status_code == 0){
                        this.$refs['ruleForm'].resetFields();
                        this.list = res.data.res_content.work_list;
                        this.ruleForm.contract_no = res.data.res_content.contract_no || '';
                        this.ruleForm.company_id = res.data.res_content.company_id || '';
                        this.ruleForm.first_pay_rate = res.data.res_content.first_pay_rate;
                        this.can_edit = res.data.res_content.can_edit; // true合同金额和结算公司可以进行编辑,false首款比例则不能进行编辑
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                })
                // 请求结算公司
                Api.GetArchiveCompany({
                    hr_ids:this.hr_ids
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        this.clearingCompany = res.data.res_content.company_list;
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        })
                    }
                })

            }
        }    
    }
}
</script>
 
<style scoped lang="scss">
.errTitle{
  font-weight: 700;
}
.errcontent{
  margin-top:10px;
}
.goodsdistopLeft{
    padding:2px 5px;
    display: inline-block;
    background:#f2f2f2;
    border-radius:8px;
    .image{
        width:20px;
        height:20px;
        vertical-align: middle;
    }
}
.footLine{
    display: flex;
    justify-content: space-between;
}
.rateSpan{
    vertical-align: bottom;
    color:#a8a8a8;
    margin-left:15px;
}
/deep/ .advSystem .el-input.is-disabled .el-input__inner{
    text-align: right;
}
/deep/ .editForm .el-form-item--mini .el-form-item__label{
    line-height: 28px !important;
}
/deep/ .advSystem .el-input--mini .el-input__inner{
    text-align: right;
}
</style>
