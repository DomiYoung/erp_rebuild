<template>
  <div>
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      title="申请单信息"
      width="80%"
      @close="handleClose">
      <el-form
        ref="formate"
        :model="formate"
        :rules="rules"
        class="ruleForm"
        label-position="right"
        label-width="120px">
        <!-- 多条 -->
        <div class="top">
          <el-table
            v-loading="listLoading"
            ref="multipleTable"
            :key="tableKey"
            :data="formate.detail_list"
            :height="formate.currency_code !='CNY' ? 231:230"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            header-cell-class-name="headerstyle">
            <el-table-column label="原单号" width="180" prop="business_no" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.business_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="单据信息" prop="business_info" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.business_info }}</span>
              </template>
            </el-table-column>
            <el-table-column label="限制金额" width="110" prop="business_amount" align="right">
              <template slot-scope="scope">
                <span>{{ scope.row.business_amount }}</span>
              </template>
            </el-table-column>
            <el-table-column label="付款描述" width="240" prop="business_abstract" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.business_abstract" :row="2" type="textarea" />
              </template>
            </el-table-column>
            <el-table-column label="付款类型" width="120" prop="pay_type" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.pay_type" placeholder="请选择">
                  <el-option v-for="item in payTypeList" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="申请金额" width="140" prop="request_amount" align="center">
              <template slot-scope="scope">
                <el-input
                  v-trim v-model="scope.row.request_amount"
                  type="text"
                  @keyup.native="handleKeyUp($event)"
                  @input="handleInput" />
              </template>
            </el-table-column>
            <el-table-column
              v-if="formate.currency_code !='CNY'"
              label="申请金额（RMB）"
              width="140"
              prop="request_rmb_amount"
              align="center">
              <template slot-scope="scope">
                <el-input
                  v-trim v-model="scope.row.request_rmb_amount"
                  type="text"
                  @keyup.native="handleKeyUp($event)"
                  @input="handleInputRequest" />
              </template>
            </el-table-column>
            <el-table-column label="备注" width="200" prop="remark" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.remark" :row="2" type="textarea" />
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="bottom">
          <el-row>
            <el-col :span="8">
              <el-form-item label="付款单描述" prop="payment_description">
                <el-input v-trim v-model="formate.payment_description" placeholder="请输入付款单描述" style="width:100%;" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <!-- 默认上个月 -->
              <el-form-item label="结算月份" prop="clearing_month">
                <el-date-picker
                  v-trim v-model="formate.clearing_month"
                  type="month"
                  placeholder="请选择结算月份"
                  style="width:100%;"
                  value-format="yyyy-MM" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="回款比例" prop="receivable_ratio">
                <el-input v-trim v-model="formate.receivable_ratio" disabled style="width:100%;" />
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 隐藏业务表id -->
          <el-row>
            <el-col :span="8">
              <el-form-item label="未付/申请总额" prop="payable_amount">
                <el-input v-trim v-model="formate.payable_amount" disabled placeholder="请输入未付/申请总额" style="width:100%;" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申请类型" prop="payment_type">
                <el-select v-trim v-model="formate.payment_type" placeholder="请选择申请类型" style="width:100%;">
                  <el-option v-for="item in applyList" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="付款方式" prop="paid_type">
                <el-select v-trim v-model="formate.paid_type" placeholder="请选择付款方式" style="width:100%;">
                  <el-option v-for="item in paidList" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="付款公司" prop="paid_account">
                <el-select v-trim v-model="formate.paid_account" placeholder="请选择付款公司" style="width:100%;">
                  <el-option
                    v-for="item in paid_accountList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="付款币种" prop="currency_code">
                <el-select
                  v-trim v-model="formate.currency_code"
                  placeholder="请选择付款币种"
                  style="width:100%;"
                  @change="changeCurrency">
                  <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申请部门" prop="apply_dept">
                <el-input v-trim v-model="formate.apply_dept" placeholder="请输入申请部门" style="width:100%;" />
              </el-form-item>
            </el-col>
          </el-row>
          <!--汇率以及申请金额RMB-->
          <el-row v-if="formate.currency_code !='CNY'">
            <el-col :span="8">
              <el-form-item label="汇率" prop="currency_rate">
                <el-input
                  v-trim v-model="formate.currency_rate"
                  placeholder="请输入汇率"
                  style="width:100%;"
                  @keyup.native="handleKeyUpRate($event)"
                  @blur="handleCalcRate" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申请总额RMB" prop="payment_rmb_amount">
                <el-input
                  v-trim v-model="formate.payment_rmb_amount"
                  disabeld
                  placeholder="请输入申请总额RMB"
                  disabled
                  style="width:100%;" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="应付日期" prop="payable_date">
                <el-date-picker
                  v-trim v-model="formate.payable_date"
                  type="date"
                  placeholder="请选择支付日期"
                  style="width:100%;"
                  value-format="yyyy-MM-dd" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <!-- payment_company -->
              <el-form-item label="收款方" prop="provider_id">
                <el-select
                  v-trim v-model="formate.provider_id"
                  placeholder="请选择收款方"
                  style="width:100%;"
                  @change="handleCompanyList">
                  <el-option v-for="item in payment_companyList" :key="item.id" :label="item.name" :value="item.id" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="收款方账号" prop="paid_company_accountnum">
                <el-select v-trim v-model="formate.paid_company_accountnum" placeholder="请选择收款方账号" style="width:100%;">
                  <el-option
                    v-for="item in paid_company_accountnumList"
                    :key="item.account_no+item.bank_name"
                    :label="item.bank_name+'('+item.account_no+')'"
                    :value="item.account_no" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="申请备注" prop="remark">
                <el-input v-trim v-model="formate.remark" :rows="3" type="textarea" style="width:100%;" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="发票状态" prop="already_invoiced">
                <el-select v-trim v-model="formate.already_invoiced" disabled style="width:100%;">
                  <el-option
                    v-for="item in already_invoicedList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="发票" prop="invoice_img_url">
                <span
                  style="text-decoration:underline;color:blue;cursor:pointer;"
                  @click="handleInvoiceLook(formate.invoice_img_url)">查看发票</span>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button :disabled="flagDis" type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 查看发票 -->
    <el-dialog :visible.sync="dialogVisibleInvoice" :append-to-body="true" title="查看发票" width="700px;">
      <UploadFile
        id="logo"
        :files="invoice_url"
        :accepted-files="'.jpg,.gif,.png,.pdf,.doc'"
        :max-files="9999"
        :disabled="true"
        :is-allow="false" />
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoice = false">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  RequestPaymentForm,
  SavePaymentRequest // 保存得接口
} from '@/api/media'
import {
  GetBaseDataByCodetype,
  GetHongrenOrgListByHrid, // 收款方
  GetOrgBankAccountList // 收款方账号
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import {
  parseTime,
  amountFormat
} from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
export default {
  name: 'PayRequest',
  components: {
    Pagination,
    UploadFile
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    openPayRequest: {
      type: Boolean,
      required: true
    }, // 打开模态框
    payment_type: {
      type: String,
      required: true
    }, // 每个页面得标识，传值不同（如红人是‘5’）
    business_nos: {
      type: String,
      required: true
    }, // 业务单号用逗号分隔
    hr_id: {
      type: Number
    } // 收款方
  },
  data() {
    return {
      flagDis: false, // 确定按钮
      payTypeList: [], // 付款类型
      applyList: [], // 申请类型
      paidList: [], // 付款方式
      currencyList: [], // 付款币种
      payment_companyList: [], // 收款方
      paid_company_accountnumList: [], // 根据收款方得选择来请求
      paid_accountList: [], // 付款公司
      dialogVisible: false,
      listLoading: false,
      tableKey: 1,
      formate: {
        payment_description: '', // 付款单描述
        receivable_ratio: '', // 回款比例
        clearing_month: '', // 结算月份
        payable_amount: '', // 申请总额
        payment_type: '', // 申请类型
        paid_type: '', // 付款方式
        provider_id: '', // 收款id
        paid_account: '', // 付款公司
        currency_code: 'CNY', // 付款币种
        currency_rate: '1', // 付款币种
        apply_dept: '', // 申请部门
        payable_date: '', // 应付日期
        payment_company: '', // 收款方
        paid_company_accountnum: '', // 收款方账号
        invoice_img_url: '', // 发票
        remark: '', // 备注
        detail_list: [],
        already_invoiced: '', //! 发票状态
        payment_rmb_amount: '' // 申请总额RMB
      },
      rules: {
        payment_description: [{
          required: true,
          message: '请输入付款单描述',
          trigger: 'blur'
        }],
        payment_type: [{
          required: true,
          message: '请选择申请类型',
          trigger: 'change'
        }],
        paid_type: [{
          required: true,
          message: '请选择付款方式',
          trigger: 'change'
        }],
        paid_account: [{
          required: true,
          message: '请选择付款公司',
          trigger: 'change'
        }],
        currency_code: [{
          required: true,
          message: '请选择付款币种',
          trigger: 'change'
        }],
        apply_dept: [{
          required: true,
          message: '请输入申请部门',
          trigger: 'change'
        }],
        payable_date: [{
          required: true,
          message: '请选择应付日期',
          trigger: 'change'
        }],
        clearing_month: [{
          required: true,
          message: '请选择结算月份',
          trigger: 'change'
        }],
        provider_id: [{
          required: true,
          message: '请选择收款方',
          trigger: 'change'
        }],
        paid_company_accountnum: [{
          required: true,
          message: '请选择收款方账号',
          trigger: 'change'
        }],
        remark: [{
          required: true,
          message: '请输入申请备注',
          trigger: 'blur'
        }],
        currency_rate: [{
          required: true,
          message: '请输入汇率',
          trigger: 'blur'
        }]
      },
      dialogVisibleInvoice: false, // 查看发票
      invoice_url: '', // 查看发票
      already_invoicedList: [{
        name: '未收票',
        value: 0
      },
      {
        name: '部分收票',
        value: 1
      },
      {
        name: '已收票',
        value: 2
      }
      ]
    }
  },
  watch: {
    async openPayRequest(newValue, oldValue) {
      this.dialogVisible = newValue
      if (this.dialogVisible) {
        await this.getInfo()
        await this.handleRequestPaymentForm()
        this.handleGetHongrenOrgListByHrid()
      }
    }
  },
  methods: {
    parseTime,
    amountFormat,
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    handleKeyUpRate(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,4}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 申请金额计算总金额
    handleInput(val) {
      const list = this.formate.detail_list
      let sum = 0
      let sumRMB = 0
      list.forEach(item => {
        sum += Number(item.request_amount)
        if (this.formate.currency_code === 'CNY') {
          this.$set(
            item,
            'request_rmb_amount',
            item.request_amount
          )
        }
        sumRMB += Number(item.request_rmb_amount)
      })
      this.formate.payable_amount = Number(Number(sum).toFixed(2))
      this.formate.payment_rmb_amount = Number(Number(sumRMB).toFixed(2))
      if (isNaN(this.formate.payable_amount)) {
        this.formate.payable_amount = 0
      }
    },
    // 根据申请金额RMB计算申请总额RMB
    handleInputRequest(val) {
      const list = this.formate.detail_list
      let sum = 0
      const currency_rate = Number(this.formate.currency_rate)
      list.forEach(item => {
        sum += Number(item.request_rmb_amount)
        // 计算当前行的申请金额=申请金额RMB/汇率
        if (!isNaN(currency_rate)) {
          this.$set(
            item,
            'request_amount',
            (item.request_rmb_amount / currency_rate).toFixed(2)
          )
          this.handleInput() // 更新申请总额
        }
      })
      this.formate.payment_rmb_amount = Number(Number(sum).toFixed(2))
      if (isNaN(this.formate.payment_rmb_amount)) {
        this.formate.payment_rmb_amount = 0
      }
    },
    // 当修改汇率后计算申请金额=每一行的申请金额RMB/汇率
    handleCalcRate(val) {
      const list = this.formate.detail_list
      const currency_rate = Number(this.formate.currency_rate)
      list.forEach(item => {
        if (!isNaN(currency_rate)) {
          this.$set(
            item,
            'request_amount',
            (item.request_rmb_amount / currency_rate).toFixed(2)
          )
          this.handleInput() // 更新申请总额
        }
      })
    },
    async getInfo() {
      // 付款类型
      await this.handleGetBaseDataByCodetype('pay_type', 'payTypeList')
      // 申请类型
      await this.handleGetBaseDataByCodetype('payment_form_type', 'applyList')
      // 付款方式
      await this.handleGetBaseDataByCodetype('paid_type', 'paidList')
      // 币种
      await this.handleGetBaseDataByCodetype('currency', 'currencyList')
      await this.handleGetBaseDataByCodetype(
        'paid_account_kol',
        'paid_accountList'
      )
    },
    // 收款方
    handleGetHongrenOrgListByHrid() {
      GetHongrenOrgListByHrid({
        hr_id: this.hr_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.payment_companyList = res.data.res_content
          this.formate.provider_id = this.payment_companyList[0].id
          this.handleCompanyList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({
        codetype
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击查看发票
    handleInvoiceLook(url) {
      this.dialogVisibleInvoice = true
      this.$nextTick(() => {
        this.invoice_url = url
      })
    },
    // 回显得接口
    async handleRequestPaymentForm() {
      await RequestPaymentForm({
        payment_type: this.payment_type,
        business_nos: this.business_nos
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formate = res.data.res_content
          // 应付日期取今天的日期
          this.formate.payable_date = this.parseTime(Date.now(), '{y}-{m}-{d}')
          const date = new Date()
          let year = date.getFullYear()
          let month = date.getMonth()
          if (month == 0) {
            year = year - 1
            month = 12
          } else if (month < 10) {
            month = '0' + month
          }
          this.formate.clearing_month = year + '-' + month
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 修改币种,更新汇率以及价格
    changeCurrency(val) {
      if (val === 'CNY') {
        this.formate.currency_rate = 1
        this.handleCalcRate()
      }
    },
    // 根据收款方请求收款账号
    handleCompanyList() {
      this.handleGetOrgBankAccountList(this.formate.provider_id)
    },
    // 收款方账号请求接口
    handleGetOrgBankAccountList(id) {
      this.paid_company_accountnumList = []
      this.payment_companyList.forEach(element => {
        if (id == element.id) {
          this.$set(this.formate, 'biz_customer_id', element.biz_customer_id)
        }
      })
      GetOrgBankAccountList({
        business_cust_id: id,
        corporation_type: 1,
        biz_customer_id: this.formate.biz_customer_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.paid_company_accountnumList = res.data.res_content
          if (this.paid_company_accountnumList.length > 0) {
            this.$set(
              this.formate,
              'paid_company_accountnum',
              this.paid_company_accountnumList[0].account_no
            )
          } else {
            this.$set(this.formate, 'paid_company_accountnum', '')
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 关闭弹框
    handleClose() {
      // 关闭模态框
      this.$emit('closePayRequest', false)
    },
    // 点击确定接口
    handleSave() {
      this.$refs['formate'].validate(valid => {
        if (valid) {
          this.flagDis = true
          const objData = Object.assign({}, this.formate)
          const list = objData.detail_list
          let flag = false
          list.forEach(item => {
            const business_abstract = item.business_abstract
            const pay_type = item.pay_type
            const request_amount = item.request_amount
            if (
              business_abstract == '' ||
                pay_type == '' ||
                request_amount === ''
            ) {
              flag = true
            }
          })
          if (flag) {
            return this.$message({
              type: 'error',
              message: '请完善明细表格中必填项！'
            })
          }
          this.payment_companyList.forEach(a => {
            if (a.id == objData.provider_id) {
              objData.payment_company = a.name
              objData.provider_id = a.id + ''
            }
          })
          SavePaymentRequest(objData).then(res => {
            this.flagDis = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.$emit('closePayRequest', false, true)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    }

  }
}

</script>
<style scoped>
  .top {
    border-bottom: 1px solid #dcdfe6;
  }

  .bottom {
    margin-top: 10px;
  }

</style>
