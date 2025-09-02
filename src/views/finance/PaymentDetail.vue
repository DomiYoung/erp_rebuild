<template>
  <div>
    <el-row style="padding:20px">
      <el-col :span="24">
        <el-card shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>付款单明细</span>
          </div>
          <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="130px">
            <el-table ref="table" :data="formdata.detail_list" border fit stripe highlight-current-row style="width: 100%;margin:0 0 20px 0" header-cell-class-name="headerstyle">
              <el-table-column label="原单号" prop="business_no" width="200" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.business_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="单据信息" prop="business_info" width="260" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.business_info }}</span>
                </template>
              </el-table-column>
              <el-table-column label="限制金额" prop="business_amount" width="140" align="center">
                <template slot-scope="scope">
                  <span>{{ number_format(scope.row.business_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="付款描述" prop="business_abstract" width="240" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.business_abstract }}</span>
                </template>
              </el-table-column>
              <el-table-column label="付款类型" prop="pay_type" width="220" align="center">
                <template slot-scope="scope">
                  <el-select v-trim v-model="scope.row.pay_type" disabled placeholder="请选择">
                    <el-option
                      v-for="item in payTypeList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"/>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="申请金额" prop="request_amount" width="140" align="center">
                <template slot-scope="scope">
                  <span>{{ number_format(scope.row.request_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="备注" prop="remark" min-width="220" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.remark }}</span>
                </template>
              </el-table-column>
            </el-table>
            <el-row>
              <el-col :span="6">
                <el-form-item label="付款单描述" prop="payment_description">
                  <el-input v-trim v-model="formdata.payment_description" placeholder="付款单描述" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="申请类型" prop="payment_type">
                  <el-select v-trim v-model="formdata.payment_type" :loading="selectLoading1" disabled clearable placeholder="申请类型" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in payment_typeList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="付款币种" prop="currency_code">
                  <el-select v-trim v-model="formdata.currency_code" disabled placeholder="付款币种" style="width:100%;">
                    <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="申请总额" prop="payable_amount">
                  <el-input v-trim v-model="formdata.payable_amount" placeholder="申请总额" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="付款账户" prop="paid_account">
                  <el-select v-trim v-model="formdata.paid_account" :loading="selectLoading4" disabled clearable placeholder="付款账户" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in paid_accountList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="付款方式" prop="paid_type">
                  <el-select v-trim v-model="formdata.paid_type" :loading="selectLoading5" disabled clearable placeholder="付款方式" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in pay_company_styleList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收款方公司" prop="payment_company">
                  <el-input v-trim v-model="formdata.payment_company" placeholder="收款方公司" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收款方账号" prop="paid_company_accountnum">
                  <el-select v-trim v-model="formdata.paid_company_accountnum" disabled placeholder="请选择收款方账号" style="width:100%;">
                    <el-option v-for="item in paid_company_accountnumList" :key="item.account_no+item.bank_name" :label="item.bank_name" :value="item.account_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收款方开户行" prop="paid_company_bank">
                  <el-input v-trim v-model="formdata.paid_company_bank" placeholder="收款方开户行" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="应付日期" prop="payable_date">
                  <el-date-picker v-trim v-model="formdata.payable_date" type="date" disabled placeholder="应付日期" value-format="yyyy-MM-dd" style="width: 100%;"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="实付日期" prop="payment_date">
                  <el-date-picker v-trim v-model="formdata.payment_date" type="date" disabled placeholder="实付日期" value-format="yyyy-MM-dd" style="width: 100%;"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="申请部门" prop="apply_dept">
                  <el-input v-trim v-model="formdata.apply_dept" placeholder="申请部门" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="付款状态" prop="pay_status">
                  <el-select v-trim v-model="formdata.pay_status" disabled clearable placeholder="付款方式" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in pay_status" :key="item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="钉钉/飞书申请号" prop="ding_code">
                  <el-input v-trim v-model="formdata.ding_code" placeholder="钉钉/飞书申请号" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收票状态" prop="already_invoiced">
                  <el-select v-trim v-model="formdata.already_invoiced" disabled clearable placeholder="收票状态" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in already_invoicedList" :key="item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="formdata.remark" type="textarea" placeholder="备注" disabled autosize/>
                </el-form-item>
              </el-col>
            </el-row>
            <div class="detail_bottom">
              <el-col :span="24" class="pd20_0 flex_center_center ">
                <back :t="parent_t" link="paymentList" />
                <!-- <el-button type="primary" style="margin: 0 0 0 30px;" class="floatright" @click="submitForm('ruleForm')">提交</el-button> -->
              </el-col>
            </div>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import { PaymentRequestDetail } from '@/api/finance'
import { GetBaseDataByCodetype, GetOrgBankAccountList } from '@/api/common'
import { parseTime, number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import Back from '@/components/Back'
export default {
  name: 'PaymentDetail',
  directives: { waves },
  components: { Back },
  data() {
    return {
      formdata: {
        payment_description: '',
        payment_type: '',
        currency_code: '',
        payable_amount: '',
        paid_account: '',
        pay_company_style: '',
        payment_company: '',
        pay_company_accountnum: '',
        pay_company_bank: '',
        payable_date: '',
        payment_date: '',
        apply_dept: '',
        pay_status: '',
        ding_code: '',
        already_invoiced: '',
        remark: ''
      },
      type: 'create', // 操作类型
      parent_t: this.$route.query.parent_t,
      rules: {}, // 表单规则
      selectLoading1: true,
      payment_typeList: '',
      selectLoading4: true,
      paid_accountList: '',
      selectLoading5: true,
      pay_company_styleList: '',
      pay_status: [
        {
          label: '未付款',
          value: 0
        },
        {
          label: '已付款',
          value: 1
        }
      ],
      already_invoicedList: [
        {
          label: '未收票',
          value: 0
        },
        {
          label: '部分收票',
          value: 1
        },
        {
          label: '已收票',
          value: 2
        }
      ],
      payTypeList: [], // 付款类型
      currencyList: [], // 付款币种
      paid_company_accountnumList: [] // 收款方账号
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    if (this.$route.query.id) {
      this.id = this.$route.query.id
      this.getDetail()
    }
  },
  methods: {
    getDetail() {
      PaymentRequestDetail({
        id: this.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content
            this.handleGetAccountNo()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取收款方账号
    handleGetAccountNo() {
      this.paid_company_accountnumList = []
      GetOrgBankAccountList({ business_cust_id: this.formdata.provider_id, corporation_type: 1 }).then(res => {
        if (res.data.res_status_code == 0) {
          this.paid_company_accountnumList = res.data.res_content
          if (this.paid_company_accountnumList.length === 1) {
            this.formdata.paid_company_accountnum = this.paid_company_accountnumList[0].account_no
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'pay_type' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.payTypeList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({ codetype: 'payment_form_type' }).then(
        response => {
          this.selectLoading1 = false
          if (response.data.res_status_code == 0) {
            this.payment_typeList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({ codetype: 'paid_account' }).then(response => {
        this.selectLoading4 = false
        if (response.data.res_status_code == 0) {
          this.paid_accountList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'paid_type' }).then(response => {
        this.selectLoading5 = false
        if (response.data.res_status_code == 0) {
          this.pay_company_styleList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var data = {}
          data = this.formdata
          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              data.then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.$store.dispatch('delView', this.$route)
                  this.$router.push({
                    name: '',
                    query: {
                      t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                    }
                  })
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    number_format
  }
}
// {"search":[{"type":"input","placeholder":"付款单描述","model":"payment_description","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"提单付款单","model":"payment_type","data":"payment_typeList","func":"GetBaseDataByCodetype","label":"name","value":"value"},{"type":"input","placeholder":"币种","model":"currency_code"},{"model":"payable_amount","placeholder":"申请总额","type":"input"},{"type":"select","placeholder":"付款账户","model":"paid_account","data":"paid_accountList","func":"GetBaseDataByCodetype","label":"name","value":"value"},{"type":"select","placeholder":"付款方式","model":"pay_company_style","data":"pay_company_styleList","func":"GetBaseDataByCodetype","label":"name","value":"value"},{"type":"input","placeholder":"收款方公司","model":"payment_company"},{"type":"input","placeholder":"收款方账号","model":"pay_company_accountnum"},{"type":"input","placeholder":"收款方开户行","model":"pay_company_bank"},{"type":"datepicker","placeholder":"应付日期","model":"payable_date"},{"type":"datepicker","placeholder":"实付日期","model":"payment_date"},{"type":"input","placeholder":"申请部门","model":"apply_dept"},{"type":"input","placeholder":"付款状态","model":"pay_status"},{"placeholder":"钉钉/飞书申请号","type":"input","model":"ding_code"},{"type":"checkbox","placeholder":"是否已开票","model":"already_invoiced","false_label":"0","true_label":"1"},{"type":"input","placeholder":"备注","model":"remark"}],"table":[],"name":"paymentDetail","file":"finance","saveport":"","getport":"PaymentRequestDetail","getparam":"id","link":"","title":"付款单明细"}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
</style>

