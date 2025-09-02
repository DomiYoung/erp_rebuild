<template>
  <div>
    <el-dialog title="申请单信息" @close="handleClose" top="5vh" :visible.sync="dialogVisible" width="80%" :append-to-body="true" :close-on-click-modal="false">
      <el-form class="ruleForm" :model="formate" ref="formate" :rules="rules" label-position="right" label-width="110px">
        <!-- 多条 -->
        <div class="top">
          <el-table ref="multipleTable" v-loading="listLoading" :key="tableKey" :data="formate.detail_list" border fit stripe highlight-current-row style="width: 100%;" :height="230" header-cell-class-name="headerstyle">
            <el-table-column label='收货单号/快递单号'  prop='business_no' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.business_no}}</span>
              </template>
            </el-table-column>
            <el-table-column label='承运商'  prop='logistics_company' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.logistics_company}}</span>
              </template>
            </el-table-column>
            <el-table-column label='申请金额' prop='request_amount' align="center">
              <template slot-scope="scope">
                <el-input type="text" disabled @keyup.native="handleKeyUp($event)" @blur="handleInput(scope.row,scope.$index)" v-trim v-model="scope.row.request_amount"></el-input>
              </template>
            </el-table-column>
            <el-table-column label='备注'  prop='remark' align="center">
              <template slot-scope="scope">
                <el-input type="textarea" v-trim v-model="scope.row.remark" :row="2"></el-input>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="bottom">
          <el-row>
            <el-col :span="6">
              <el-form-item label='申请部门' prop='dept_id'>
                <el-select v-trim v-model='formate.dept_id' clearable filterable style="width:100%;" placeholder='通过业务在钉钉/飞书内的所在部门，会默认第一个，可下拉选择'>
                  <el-option v-for="item in deptList" :key="item.member_id" :label="item.member_name" :value="item.member_id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="承运商" prop="provider_name">
                <el-input placeholder="自动带出承运商信息" disabled v-trim v-model="formate.provider_name" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="付款币种" prop="currency_code">
                <el-select placeholder="自动带出付款币种" disabled v-trim v-model='formate.currency_code' style="width:100%;">
                  <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="运费总额" prop="payable_amount">
                <el-input placeholder="自动计算运费总额" disabled v-trim v-model="formate.payable_amount" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="付款公司" prop="paid_account">
                <el-select placeholder="会默认上海缙嘉为付款公司" v-trim v-model='formate.paid_account' style="width:100%;">
                  <el-option v-for="item in paid_accountList" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="付款方式" prop="paid_type">
                <el-select placeholder="会默认网银转帐" v-trim v-model='formate.paid_type' style="width:100%;">
                  <el-option v-for="item in paidList" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="付款日期" prop="payable_date">
                <el-date-picker type="date" placeholder='请选择付款日期' v-trim v-model='formate.payable_date' style="width:100%;" value-format="yyyy-MM-dd"></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="6" v-if="freightFlag ==='small'">
              <el-form-item label="是否垫付" prop="is_payment">
                <el-select placeholder="是否垫付" v-trim v-model='formate.is_payment' style="width:100%;" @change="handleAdvancesChange">
                  <el-option v-for="item in advancesTypeList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="收款方" prop="company_fund_id" v-if="formate.is_payment === '0'">
                <el-select @change="handchangePayCompany" placeholder="默认显示最近一条收款方记录" v-trim v-model='formate.company_fund_id' style="width:100%;">
                  <el-option v-for="item in payment_companyList" :key="item.id" :label="item.company_body" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="收款方" prop="payment_company" v-else>
                <el-input placeholder="收款方" v-trim v-model="formate.payment_company" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="收款账号" prop="account_no">
                <el-input placeholder="根据收款方显示收款账号" :disabled="formate.is_payment === '0'" v-trim v-model="formate.account_no" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="收款开户行" prop="bank_name">
                <el-input placeholder="根据收款方显示收款开户行" :disabled="formate.is_payment === '0'" v-trim v-model="formate.bank_name" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="收款银行地址" prop="bank_address">
                <el-input placeholder="根据收款方显示收款银行地址" :disabled="formate.is_payment === '0'" v-trim v-model="formate.bank_address" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="收款方地址" prop="company_address">
                <el-input placeholder="根据收款方显示收款方地址" :disabled="formate.is_payment === '0'" v-trim v-model="formate.company_address" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label-width="130px" label="收款SWIFTCODE" prop="swift_code">
                <el-input placeholder="根据收款方显示收款SWIFT CODE" :disabled="formate.is_payment === '0'" v-trim v-model="formate.swift_code" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="付款事由" prop="payment_description">
                <el-input type="textarea" :rows="3" v-trim v-model="formate.payment_description" placeholder="请输入付款事由" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input type="textarea" :rows="3" v-trim v-model="formate.remark" placeholder="请输入备注" style="width:100%;"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="上传附件" prop="invoice_img_url">
              <UploadFile :files="formate.invoice_img_url" :filenames="formate.invoice_img_name" id="logo" :maxFiles="9999" :disabled='true' @changeFile="changeCompact" @changeFileName="changeFileNameLook"></UploadFile>
            </el-form-item>
          </el-row>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="flagDis" @click="handleSave">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  RequestPaymentForm,
  SavePaymentRequest4Lading, // 保存得接口
} from "@/api/stockcontrol";
import {
  GetBaseDataByCodetype,
  GetHongrenOrgListByHrid, // 收款方
  GetOrgBankAccountList, // 收款方下拉接口
  GetUserDingDept,
  GetBankAccountInfo // 收款方change接口
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
export default {
  name: "PayApplyLS",
  components: { Pagination, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    openPayApply: {
      type: Boolean,
      required: true
    },
    payment_type: {
      type: String,
      required: true
    }, // 每个页面得标识，传值不同（如红人是‘5’）
    business_nos: {
      type: String,
      required: true
    }, // 业务单号用逗号分隔
    freightFlag: {
      type: String,
      required: true
    } // 区分大小运费，显示不同字段
  },
  data() {
    var validatePayableDate = (rule, value, callback) => {
      if (this.freightFlag ==='small' && value === '') {
        callback(new Error('请选择付款日期'));
      } else {
        callback();
      }
    };
    return {
      applyList: [],
      payTypeList: [], // 付款类型
      paid_accountList: [], // 付款公司
      paidList: [], // 付款方式
      currencyList: [], // 付款币种
      payment_companyList:[], // 付款方请求接口下拉
      listLoading: false,
      tableKey: 0,
      dialogVisible: false,
      flagDis: false,
      _company_fund_id: '', // 收款方
      _account_no: '', // 收款账号
      _bank_name: '', // 开户行
      _bank_address: '', // 收款银行地址
      _company_address: '', // 收款方地址
      _swift_code: '', // 收款SWIFTCODE
      formate: {
        detail_list: []
      },
      rules: {
        company_fund_id: [
          { required: true, message: "请选择收款方", trigger: "change" }
        ],
        payment_company: [
          { required: true, message: "请输入收款方", trigger: "blur" }
        ],
        payment_description: [
          { required: true, message: "请填写付款事由", trigger: "change" }
        ],
        dept_id:[
          { required: true, message: "请选择申请部门", trigger: "change" }
        ],
        payable_date: [
          { required: this.freightFlag ==='small' ? true : false,  validator: validatePayableDate, trigger: 'blur' }
        ]
      },
      deptList: [],
      advancesTypeList: [
        { label: '否', value: '0' },
        { label: '是', value: '1' }
      ], // 是否垫付list
    };
  },
  methods: {
    parseTime,
    amountFormat,
    changeCompact(i) {
      this.formate.invoice_img_url = i;
    },
    changeFileNameLook(i){
      this.formate.invoice_img_name = i;
    },
    handleKeyUp(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
    },
    async getInfo() {
      // 付款类型
      await this.handleGetBaseDataByCodetype("pay_type", "payTypeList");
      // 付款公司
      await this.handleGetBaseDataByCodetype(
        "paid_account",
        "paid_accountList"
      );
      // 付款方式
      await this.handleGetBaseDataByCodetype("paid_type", "paidList");
      // 币种
      await this.handleGetBaseDataByCodetype("currency", "currencyList");
      await GetUserDingDept().then(res => {
        if (res.data.res_status_code == 0) {
          this.deptList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code == 0) {
          this[obj] = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 是否垫付change
    handleAdvancesChange(val) {
      if(val === '0') {
        this.$set(this.formate, 'company_fund_id', this._company_fund_id);
        this.$set(this.formate, 'account_no', this._account_no);
        this.$set(this.formate, 'bank_name', this._bank_name);
        this.$set(this.formate, 'bank_address', this._bank_address);
        this.$set(this.formate, 'company_address', this._company_address);
        this.$set(this.formate, 'swift_code', this._swift_code);
      }else {
        this.$set(this.formate, 'payment_company', '');
        this.$set(this.formate, 'account_no', '');
        this.$set(this.formate, 'bank_name', '');
        this.$set(this.formate, 'bank_address', '');
        this.$set(this.formate, 'company_address', '');
        this.$set(this.formate, 'swift_code', '');
      }
    },
    // 付款总额根据申请金额进行计算
    handleInput(row, index) {
      if (Number(row.business_amount) < Number(row.request_amount)) {
        this.$set(row, "request_amount", row.business_amount);
        this.$message({
          type: "error",
          message: "当前行的申请金额不能超过其限制金额，请重新输入"
        });
      }
      let list = this.formate.detail_list;
      let sum = 0;
      let flag = false;
      list.forEach(item => {
        sum += Number(item.request_amount);
      });
      this.formate.payable_amount = Number(Number(sum).toFixed(2));
      if (isNaN(this.formate.payable_amount)) {
        this.formate.payable_amount = 0;
      }
    },
    handleClose() {
      // 关闭模态框
      this.$emit("closePayApply", false);
    },
    //!收款方change
    handchangePayCompany(){
      GetBankAccountInfo({
        id:this.formate.company_fund_id
      }).then(res => {
        if(res.data.res_status_code == 0){
          let obj = res.data.res_content; 
          this.$set(this.formate,'bank_name',obj.bank_name);
          this.$set(this.formate,'account_no',obj.account_no);
          this.$set(this.formate,'company_address',obj.company_address);
          this.$set(this.formate,'bank_address',obj.bank_address);
          this.$set(this.formate,'swift_code',obj.swift_code);
          // 暂存收款信息内容（改变是否垫付回显）
          this._account_no = this.formate.account_no; // 收款账号
          this._bank_name = this.formate.bank_name; // 开户行
          this._bank_address = this.formate.bank_address; // 收款银行地址
          this._company_address = this.formate.company_address; // 收款方地址
          this._swift_code = this.formate.swift_code; // 收款SWIFTCODE
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
      
    },
    //!收款方change接口
    // 回显得接口
    async handleRequestPaymentForm() {
      await RequestPaymentForm({
        payment_type: this.payment_type,
        business_nos: this.business_nos
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let obj = res.data.res_content;
          this.formate.detail_list = obj.detail_list;
          // 应付日期取今天的日期
          // this.formate.payable_date = this.parseTime(Date.now(), "{y}-{m}-{d}");
          this.$set(this.formate,'payable_date',''); // 不默认
          if(this.deptList.length >= 1){
            this.$set(this.formate,'dept_id',this.deptList[0].member_id);
          }
          this.$set(this.formate,'payment_description',''); // 付款说明
          this.$set(this.formate,'remark',''); // 备注
          this.$set(this.formate,'provider_name',obj.provider_name);
          this.$set(this.formate,'currency_code',obj.currency_code);
          this.$set(this.formate,'payable_amount',obj.payable_amount);
          this.$set(this.formate,'paid_account',obj.paid_account);
          this.$set(this.formate,'paid_type',obj.paid_type);
          this.$set(this.formate,'invoice_img_url',obj.invoice_img_url);
          this.$set(this.formate,'invoice_img_name',obj.invoice_img_name);
          this.$set(this.formate,'payment_type',obj.payment_type);
          this.$set(this.formate,'business_nos',obj.business_nos);
          this.$set(this.formate,'provider_id',obj.provider_id);
          this.$set(this.formate,'biz_customer_id',obj.biz_customer_id);
          this.$set(this.formate,'invoice_no',obj.invoice_no);
          this.$set(this.formate, 'is_payment', '0'); // 是否垫付默认选否
          GetOrgBankAccountList({
            corporation_type:1,
            business_cust_id:obj.provider_id,
            biz_customer_id:obj.biz_customer_id
          }).then(res => {
            if(res.data.res_status_code == 0){
              this.payment_companyList = res.data.res_content || []; 
              
              if(obj.company_fund_id == 0){
                this.$set(this.formate,'company_fund_id',''); // 收款方
              }else{
                this.$set(this.formate,'company_fund_id',obj.company_fund_id); // 收款方
                 //根据收款方请求其他5个值
                this.handchangePayCompany();
                this.$refs["formate"].clearValidate();

                // 暂存收款信息内容（改变是否垫付回显）
                this._company_fund_id = this.formate.company_fund_id; // 收款方
                
              }
            }else{
              this.$message({
                type:'error',
                message:res.data.res_message
              })
            }
          })
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 提交
    handleSave() {
      this.$refs["formate"].validate(valid => {
        if (valid) {
          let objData = Object.assign({}, this.formate);
          let list = objData.detail_list;
          let flag = false;
          list.forEach(item => {
            let pay_type = item.pay_type;
            let request_amount = item.request_amount;
            if (!pay_type || !request_amount) {
              flag = true;
            }
          });
          if (flag) {
            return this.$message({
              type: "error",
              message: "请完善明细表格申请金额和付款类型！"
            });
          }
          // 申请部门需要循环传入name值给后端
          this.deptList.forEach(item => {
            if(item.member_id == this.formate.dept_id){
               objData.apply_dept = item.member_name;
            }
          })
          this.flagDis = true;
          SavePaymentRequest4Lading(objData).then(res => {
            this.flagDis = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功！"
              });
              this.$emit("closePayApply", false, true);
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    }
  },
  watch: {
    async openPayApply(newValue, oldValue) {
      this.dialogVisible = newValue;
      if (this.dialogVisible) {
        await this.getInfo();
        await this.handleRequestPaymentForm();
        //   this.handleGetHongrenOrgListByHrid();
      }
    }
  }
};
</script>
<style scoped>
.top {
  border-bottom: 1px solid #dcdfe6;
}
.bottom {
  margin-top: 10px;
}
</style>