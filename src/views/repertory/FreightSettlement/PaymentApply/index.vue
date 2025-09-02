<template>
  <div class="paymentRequest">
    <el-dialog title="新建付款申请单" :visible.sync="dialogPayVisible" width="1300px" :append-to-body="true" :close-on-click-modal="false" :before-close="handleBeforeClose">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
        <el-row class="PayRow">
          <el-col :span="8">
            <el-form-item label="收款方名称" prop="payment_company">
              <el-input v-trim v-model="formdata.payment_company" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="收款账号" prop="paid_company_accountnum">
              <el-select class="w100" v-trim v-model='formdata.paid_company_accountnum' clearable filterable placeholder='选择收款账户' @change="changeFlag">
                <el-option v-for="item in paid_company_accountnumList" :key="item.value"
                  :label="item.company_body+'('+item.bank_name +')'+'【'+item.account_no+'】'" :value="item.account_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="支付日期" prop="payable_date">
              <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="formdata.payable_date" type="date" @change="changeFlag"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="付款方式" prop="paid_type">
              <el-select v-trim v-model='formdata.paid_type' class="w100" clearable filterable placeholder='选择' @change="changeFlag">
                <el-option v-for="item in paid_typeList" :key="item.value" :label="item.name" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="付款公司" prop="paid_account">
              <el-select v-trim v-model='formdata.paid_account' class="w100" clearable filterable placeholder='选择付款公司' @change="changeFlag">
                <el-option v-for="item in paid_account" :key="item.value" :label="item.name" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="付款金额" prop="payable_amount">
              <div class="flex_between_center">
                <el-input class="flex_grow" type="text" disabled placeholder="请输入付款金额" clearable v-trim v-model="formdata.payable_amount" style="width:60%" @change="changeFlag"></el-input>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="付款事由" prop="payment_description">
              <el-input type="textarea" placeholder="请输入付款事由" clearable v-trim v-model="formdata.payment_description" @change="changeFlag"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input type="textarea" placeholder="请输入备注" clearable v-trim v-model="formdata.remark" @change="changeFlag"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="附件" prop="apply_excel_url">
              <UploadFile @changeFile="changeFile" :files="formdata.apply_excel_url" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'" :maxFiles="9999"></UploadFile>
            </el-form-item>
          </el-col>
        </el-row>
        <el-table :data="formdata.detail_list" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
          <el-table-column label="账期" prop="process_month" align="left" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.process_month }}</span>
            </template>
          </el-table-column>
          <el-table-column label="发货仓库" prop="warehouse_name" align="left" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.warehouse_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="结算承运商" prop="logistics_name" align="left" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.logistics_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="结算单量" prop="statement_count" align="right" sortable>
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.statement_count) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="结算金额" prop="statement_amount" align="right" sortable>
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.statement_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="付款金额" prop="apply_pay_money" align="right" sortable>
            <template slot-scope="scope">
              <el-input type="number" :class="[scope.row.errorFlag==false?'redColor':'']" v-trim v-model="scope.row.apply_pay_money" @focus="focus($event)" @change="handlePaychange($event,scope.row)"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="备注" prop="remark" align="left" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row.remark }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div class="dialog-footer">
        <div class="flex_end_center">
          <el-button type="primary" :loading="saveLoading" @click="submitSave('formdata')">保存</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetBaseDataByCodetype,
  GetOrgBankAccountList,
  GetCurrencyRateByCode,
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, addClac } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import Pagination from "@/components/Pagination";
import Api from "@/api/repertory/freightSettlement";
export default {
  name: "PaymentApply",
  components: { UploadFile, Pagination },
  data() {
    return {
      formdata: {
        detail_list:[],
        paid_company_accountnum:"",
        payment_company:"",
        payable_date:"",
        paid_type:"1",
        paid_account:"2",
        payable_amount:"",
        payment_description:"",
        remark:"",
      },
      paid_account: [],
      payment_typelist: [],
      paid_typeList: [],
      paid_company_accountnumList: [],
      listLoading: false,
      dialogPayVisible: false,
      saveLoading:false,
      Flag:false,
      provider_id:"",
      biz_customer_id:"",
      rules: {
        payment_company: [{required: true,message: "请选择收款方",trigger: "change"}],
        paid_company_accountnum: [{required: true,message: "请选择收款账号",trigger: "change"}],
        payable_date: [{required: true,message: "请选择支付日期",trigger: "change"}],
        payment_description: [{required: true,message: "请填写付款事由",trigger: "change"}],
        paid_account:[{required: true,message: "请选择付款公司",trigger: "change"}],
        paid_type:[{required: true,message: "请选择付款方式",trigger: "change"}],
        payable_amount:[{required: true,message: "请输入付款金额",trigger: "change"}],
      }
    };
  },
  created() {
    this.getInfo();
  },
  methods: {
    amountFormat,
    parseTime,
    addClac,
    getInfo() {
      GetBaseDataByCodetype({ codetype: "paid_account" }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.paid_account = res.data.res_content; //付款公司
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "paid_type" }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.paid_typeList = res.data.res_content; //付款方式
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    getList(Ids){
      Api.GetFreightSettlementBillList({ids:Ids.join(",")}).then((res) => {
        if (res.data.res_status_code == 0) {
          this.formdata.detail_list = res.data.res_content.data_list;
          if(this.formdata.detail_list.length>0){
            this.formdata.detail_list.forEach((element)=>{
              element.apply_pay_money = element.statement_amount
            })
            this.changeTotal()
            this.$set(this.formdata,'payment_company',this.formdata.detail_list[0].provider_name) 
            this.$set(this.formdata,'paid_type',"1")
            this.$set(this.formdata,'paid_account',"2")
            this.$set(this.formdata,'payable_date',"")
            this.$set(this.formdata,'payment_description',"")
            this.$set(this.formdata,'remark',"")
            this.$set(this.formdata,'apply_excel_url',"")
            this.$set(this,'biz_customer_id',this.formdata.detail_list[0].biz_customer_id)
            this.$set(this,'provider_id',this.formdata.detail_list[0].provider_id)
            this.getBankinfo()
            this.$nextTick(()=>{
              this.$refs.formdata.clearValidate()
            })
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    getBankinfo() {
      GetOrgBankAccountList({
        corporation_type: 1,
        business_cust_id: this.provider_id,
        biz_customer_id: this.biz_customer_id
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.paid_company_accountnumList = res.data.res_content;
          if (this.paid_company_accountnumList.length > 0) {
            this.$set(this.formdata,"paid_company_accountnum",this.paid_company_accountnumList[0].account_no);
            this.$set(this.formdata,"bank_name",this.paid_company_accountnumList[0].bank_name);
          } else {
            this.$set(this.formate, "paid_company_accountnum", "");
            this.$set(this.formate, "bank_name", "");
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    //打开弹框
    handleOpen(payData) {
      let Ids = []
      payData.forEach((element)=>{
        Ids.push(element.id)
      })
      this.getList(Ids)
      this.getInfo()
      this.dialogPayVisible = true;
      this.saveLoading = false;
      this.Flag = false
    },
    // 关闭
    handleBeforeClose() {
      if (this.Flag) {
        this.$confirm("此页面已做修改，还未提交, 确认离开?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "我再想想",
          type: "warning"
        }).then(() => {
          this.dialogPayVisible = false;
        }).catch(() => {});
      }else{
        this.dialogPayVisible = false;
      }
    },
    changeFile(i) {
      this.formdata.apply_excel_url = i;
    },
    focus(e) {
      e.currentTarget.select();
    },
    //校验输入金额为正 合计付款金额 
    handlePaychange(val,item){
      if (val <= 0) {
        item.apply_pay_money = ""
      }
      this.changeFlag()
      this.changeTotal()
    },
    changeFlag() {
      if (!this.Flag) this.Flag = true;
    },
    //合计付款金额
    changeTotal(){
      let amount = 0;
      this.formdata.detail_list.forEach(element => {
        if (element.apply_pay_money)
          amount = (Number(amount) + Number(element.apply_pay_money)).toFixed(2);
      });
      this.$set(this.formdata, "payable_amount", amount);
    },
    submitSave(){
      this.$refs["formdata"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({},this.formdata)
          formdata.detail_list.forEach((element)=>{
            if(element.apply_pay_money<=0){
              this.$set(element, "errorFlag", false);
              this.$set(element, "apply_pay_money", "");
            }else{
              this.$set(element, "errorFlag", true);
            }
          })
          let flag = formdata.detail_list.every((item)=>{return item.errorFlag == true})
          if(!flag){
            return this.$message({
              type: "error",
              message: "付款金额为负数或空，请重新填写",
            });
          }
          this.saveLoading = true;
          Api.SubmitFreightSettlementBillInfo(formdata).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功！",
              });
              this.$emit('handleClose')
              this.dialogPayVisible = false;
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
            this.saveLoading = false;
          });
        }
      })  
    },
  },
};
</script>

<style lang="scss" scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
/deep/.PayRow .el-input--mini .el-input__inner {
  height: 30px;
  line-height: 30px;
}
.dialog-footer{
  margin-top: 50px;
}
/deep/.redColor .el-input__inner {
  border: 1px solid #ff3333;
}
</style>