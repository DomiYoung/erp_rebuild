<!-- 月度账务列表-申请付款 -->
<template>
  <div>
    <!-- 申请付款 -->
    <el-dialog :title="applyPaymentFormdata.applyPaymentTitle" :visible.sync="dialogApplyPaymentVisible" :append-to-body="true" :close-on-click-modal="false" width="1200px">
      <el-form v-loading="applyPaymentLoading" ref="applyPaymentForm" :rules="applyPaymentrules" :model="applyPaymentFormdata" label-position="right" label-width="100px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="店铺名称" prop='shop_name'>
              <el-input type="text" placeholder="店铺名称" v-trim v-model="applyPaymentFormdata.shop_name" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="收款账号" prop='company_fund_id'>
              <el-select v-trim v-model="applyPaymentFormdata.company_fund_id" clearable filterable placeholder="请选择收款账号" remote :remote-method="remoteMethod" :loading="companyFundLoading" style="width:100%;">
                <el-option v-for="item in companyFundList" :key="item.id" :label="item.company_body" :value="item.id">
                  <span>{{item.company_body}}</span>
                  <span v-if="item.account_no">（{{item.account_no}}）</span>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="付款日期" prop="payable_date">
              <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="applyPaymentFormdata.payable_date" type="date" style="width:100%;" placeholder="请选择付款日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="付款方式" prop="paid_type">
              <el-select v-trim v-model="applyPaymentFormdata.paid_type" clearable filterable placeholder="请选择付款方式" style="width:100%;">
                <el-option v-for="item in paidTypeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="付款公司" prop="paid_account">
              <el-select v-trim v-model="applyPaymentFormdata.paid_account" clearable filterable placeholder="请选择付款公司" style="width:100%;">
                <el-option v-for="item in paidAccountList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="币种" prop="currency_code">
              <el-select v-trim v-model="applyPaymentFormdata.currency_code" clearable filterable placeholder="请选择币种" @change="handleCurrencyChange" style="width:100%;">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="付款金额" prop="payable_amount">
              <el-input type="text" placeholder="请选择付款金额" v-trim v-model="applyPaymentFormdata.payable_amount" disabled style="width:70%;"/>
              <span v-if="applyPaymentFormdata.currency_code !=='CNY'">{{applyPaymentFormdata.currencyRate}}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="付款事由" prop="payment_description">
              <el-input type="textarea" :rows="3" placeholder="请输入付款事由" v-trim v-model="applyPaymentFormdata.payment_description">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input type="textarea" :rows="3" placeholder="请输入备注" v-trim v-model="applyPaymentFormdata.remark">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="附件" prop="invoice_img_url">
              <UploadFile :files="applyPaymentFormdata.invoice_img_url" :filenames="applyPaymentFormdata.invoice_img_name" :acceptedFiles="'.xlsx,.pdf'" :maxFiles="9999" :disabled='true' @changeFile="changeApplyPaymentFile" @changeFileName="changeApplyPaymentName"></UploadFile>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogApplyPaymentVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApplyPaymentConfirm" :loading="applyPaymentBtnLoading">提交</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetMonthlySettlementTrackingList4Cshop, PlatformPaymentUpload, ReGenerateReport, DownLoadReport, AddFinalSettlementReport, GetApplyPayment, SaveApplyPayment, GetPaymentAccount, ContrastPaymentAccount,GetCurrencyRateByShopNo } from "@/api/finance";
import { GetShopByUser, GetBaseDataByCodetype, GetCurrencyRateByCode } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import _ from 'lodash';
export default {
  name: "MonthlyAccountApplyPayment",
  components: { UploadFile },
  directives: { waves },
  props: {
    row: {
      type: Object
    }
  },
  data() {
    return {
      companyFundList: [],
      paidTypeList: [],
      paidAccountList: [],
      currencyList: [],
      dialogApplyPaymentVisible: false, // 申请付款
      applyPaymentLoading: false,
      applyPaymentBtnLoading: false,
      applyPaymentFormdata: {
        shop_name: "",
        is_payment: "",
        company_fund_id: "",
        payable_date: "",
        paid_type: "",
        paid_account: "",
        currency_code: "",
        payable_amount: "",
        payment_description: "",
        remark: ""
      },
      applyPaymentrules: {
        company_fund_id: [{required: true, message: '请选择收款账号', trigger: 'change'}],
        payable_date: [{required: true, message: '请选择付款日期', trigger: 'change'}],
        paid_type: [{required: true, message: '请选择付款方式', trigger: 'change'}],
        paid_account: [{required: true, message: '请选择付款公司', trigger: 'change'}],
        currency_code: [{required: true, message: '请选择币种', trigger: 'change'}],
        payment_description: [{required: true, message: '请输入付款事由', trigger: 'blur'}],
      },
      companyFundLoading: false, // 收款账号
    }
  },
  created() {
    // 获取信息
    this.getInfo();
  },
  methods: {
    getInfo() {
      // 结算类型
      GetBaseDataByCodetype({codetype: "shop_clearing_type"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.settlement_type = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 付款方式
      GetBaseDataByCodetype({codetype: "paid_type"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.paidTypeList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 付款公司
      GetBaseDataByCodetype({codetype: "paid_account_kol"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.paidAccountList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 币种
      GetBaseDataByCodetype({codetype: "currency"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 获取汇率
    async getCurrencyRate(val) {
      return await GetCurrencyRateByShopNo({currency_code: val, shop_no:this.applyPaymentFormdata.shop_no }).then(res => {
        if (res.data.res_status_code == 0) {
          return res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 计算付款金额
    caclPayableAmount() {
      let amount = (this.applyPaymentFormdata.currencyRate * this.applyPaymentFormdata.payable_amount).toFixed(2);
      this.$set(this.applyPaymentFormdata, 'payable_amount', amount);
    },
    // 币种change
    async handleCurrencyChange(val) {
      if(val == 'CNY') return;
      let currencyRate = await this.getCurrencyRate(val);
      this.$set(this.applyPaymentFormdata, 'currencyRate', currencyRate?currencyRate:'无可用汇率');
      this.$set(this.applyPaymentFormdata, 'payable_amount', currencyRate?(this.applyPaymentFormdata.payable_amount_rmb/currencyRate).toFixed(2):this.applyPaymentFormdata.payable_amount_rmb);
      this.$forceUpdate();
    },
    // 申请付款获取详情
    async getApplyPaymentDetail(row) {
      return await GetApplyPayment({id: row.id, settlement_period: row.settlement_period}).then(res => {
        if (res.data.res_status_code == 0) {
          return res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 申请付款
    async handleVisible() {
      this.applyPaymentBtnLoading = false;
      this.dialogApplyPaymentVisible = true;
      this.applyPaymentLoading = true;
      this.applyPaymentFormdata = await this.getApplyPaymentDetail(this.row);
      this.applyPaymentLoading = false;
      this.applyPaymentFormdata.id = this.row.id;
      this.applyPaymentFormdata.shop_no = this.row.shop_no;
      this.applyPaymentFormdata.shop_name = this.row.shop_name;
      this.applyPaymentFormdata.settlement_period = this.row.settlement_period.split('-');
      this.applyPaymentFormdata.currencyRate = this.applyPaymentFormdata.rate;
      
      let applyPaymentTitleMonth = `${this.applyPaymentFormdata.settlement_period[0]}年${this.applyPaymentFormdata.settlement_period[1]}月`;
      this.$set(this.applyPaymentFormdata, 'applyPaymentTitle', `${this.applyPaymentFormdata.shop_name}——${applyPaymentTitleMonth}结算申请付款`);
      this.$set(this.applyPaymentFormdata, 'company_fund_id', '');
      this.$set(this.applyPaymentFormdata, 'paid_account', this.paidAccountList[0].value)
      // this.$nextTick(() => {
      //   this.$refs.applyPaymentForm.resetFields();
      // })
    },
    // 申请付款提交确认
    submitApplyPaymentConfirm() {
      this.$refs.applyPaymentForm.validate(valid => {
        if(valid) {
          this.applyPaymentBtnLoading = true;
          let data = {
            shop_no: this.applyPaymentFormdata.shop_no,
            settlement_period: this.applyPaymentFormdata.settlement_period.join('-'),
            company_fund_id: this.applyPaymentFormdata.company_fund_id
          }
          ContrastPaymentAccount(data).then(res => {
            if (res.data.res_status_code == 0) {
              if(res.data.res_content && res.data.res_content.payment_company) {
                this.$confirm('当前收款账号与上次使用账户('+res.data.res_content.payment_company+')不同,确认使用此收款账号？', '确认', {
                  confirmButtonText: '确定',
                  cancelButtonText: '取消',
                  type: 'warning'
                }).then(() => {
                  this.submitApplyPayment();
                }).catch(() => {
                  this.applyPaymentBtnLoading = false;
                  this.$message({
                    type: 'info',
                    message: '已取消操作'
                  });          
                });
              }else {
                this.submitApplyPayment();
              }
            } else {
              this.applyPaymentBtnLoading = false;
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 申请付款提交
    submitApplyPayment() {
      SaveApplyPayment(this.applyPaymentFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.applyPaymentBtnLoading = false;
          this.dialogApplyPaymentVisible = false;
          this.$emit('getList');
          this.$emit('getDetail');
          this.$message({
            type: "success",
            message: '保存成功'
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 申请付款changefile
    changeApplyPaymentFile(i) {
      this.applyPaymentFormdata.invoice_img_url = i;
    },
    changeApplyPaymentName(i) {
      this.applyPaymentFormdata.invoice_img_name = i;
    },
    remoteDebounce: _.debounce(function (query) {
      GetPaymentAccount({company_body: query}).then(response => {
        if (response.data.res_status_code == 0) {
          this.companyFundList = response.data.res_content;
          this.companyFundLoading = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }, 600),
    remoteMethod(query) {
      if (query !== '') {
        this.companyFundLoading = true;
        this.remoteDebounce(query);
      } else {
        this.companyFundList = [];
      }
    },
  }
}
</script>