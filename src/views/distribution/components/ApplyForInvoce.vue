<template>
  <div>
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane v-if="headType === 0||(headType === 1&&type==='jD')" label="增值税专用发票（纸质）" name="specialPaper">
        <el-form ref="specialPaperInvoiceForm" :model="specialPaperInvoiceData" :rules="specialPaperInvoiceRules" label-position="right" label-width="120px">
          <el-row class="form-main-body-class">
            <el-divider content-position="left">开票信息</el-divider>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="发票抬头" prop="company_name">
                  <el-input v-trim v-model="specialPaperInvoiceData.company_name" disabled placeholder="请输入发票抬头" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="税号" prop="duty_paragraph">
                  <el-input v-trim v-model="specialPaperInvoiceData.duty_paragraph" disabled placeholder="请输入纳税人识别号" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="开户银行" prop="deposit_bank">
                  <el-input v-trim v-model="specialPaperInvoiceData.deposit_bank" placeholder="请输入开户银行" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="企业电话" prop="company_phone">
                  <el-input v-trim v-model="specialPaperInvoiceData.company_phone" placeholder="请输入企业电话" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="企业地址" prop="company_address">
                  <el-input v-trim v-model="specialPaperInvoiceData.company_address" placeholder="请输入企业地址" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="银行帐号" prop="bank_account">
                  <el-input v-trim v-model="specialPaperInvoiceData.bank_account" placeholder="请输入银行帐号" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="开票金额" prop="paid">
                  <el-input v-trim v-model="specialPaperInvoiceData.paid" disabled placeholder="请输入开票金额" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="type==='distribution'" :gutter="20">
              <el-col :span="24">
                <el-form-item label="一般纳税人证明" prop="image_url">
                  <UploadFile :files="specialPaperInvoiceData.image_url" :accepted-files="'.jpg,.gif,.png'" :max-files="1" :is-allow="true" :disabled="true" @changeFile="changePaperImage" />
                  <div style="color:red;">提供客户开具的专票/带有一般纳税人章的营业执照/一般纳税人资格表/税务网站资格截图皆可</div>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="type==='jD'" :gutter="20">
              <el-col :span="24">
                <el-form-item label="附件" prop="Files">
                  <UploadFile :version=" 2" :files="specialPaperInvoiceData.Files" :accepted-files="'.xlsx,.xls,.doc,.docx,.pdf,.jpg,.gif,.png'" :max-files="2" :is-allow="true" :disabled="true" :del-flag="0" @changeFileList="changeFiles" />
                  <div style="color:red;">请上传后台截图和结算单</div>
                </el-form-item>
              </el-col>
            </el-row>
            <el-divider content-position="left">收件人信息</el-divider>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="姓名" prop="receiver_name">
                  <el-input v-trim v-model="specialPaperInvoiceData.receiver_name" placeholder="请输入收件人姓名" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="电话" prop="receiver_mobile">
                  <el-input v-trim v-model="specialPaperInvoiceData.receiver_mobile" placeholder="请输入收件人电话" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="地址" prop="receiver_address">
                  <el-input v-trim v-model="specialPaperInvoiceData.receiver_address" placeholder="请输入收件人地址" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="24">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim :rows="2" v-model="specialPaperInvoiceData.remark" type="textarea" placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)" maxlength="100" show-word-limit />
                </el-form-item>
              </el-col>
            </el-row>
          </el-row>
        </el-form>
      </el-tab-pane>
      <el-tab-pane v-if="type!=='jD'" label="普通发票（纸质）" name="ordinaryPaper">
        <el-form v-if="activeName === 'ordinaryPaper'" ref="ordinaryPaperInvoiceForm" :model="ordinaryPaperInvoiceData" :rules="ordinaryPaperInvoiceRules" label-position="right" label-width="100px">
          <el-row class="form-main-body-class">
            <el-divider content-position="left">开票信息</el-divider>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="发票抬头" prop="company_name">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.company_name" disabled placeholder="请输入发票抬头" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item :rules="headType === 0 ? ordinaryPaperInvoiceRules.duty_paragraph : [{ required: false }]" label="税号" prop="duty_paragraph">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.duty_paragraph" disabled placeholder="请输入纳税人识别号" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="开户银行" prop="deposit_bank">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.deposit_bank" placeholder="请输入开户银行" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="企业电话" prop="company_phone">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.company_phone" placeholder="请输入企业电话" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="企业地址" prop="company_address">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.company_address" placeholder="请输入企业地址" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="银行帐号" prop="bank_account">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.bank_account" placeholder="请输入银行帐号" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="开票金额" prop="paid">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.paid" disabled placeholder="请输入开票金额" clearable />
                </el-form-item>
              </el-col>
            </el-row>

            <el-divider content-position="left">收件人信息</el-divider>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="姓名" prop="receiver_name">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.receiver_name" placeholder="请输入收件人姓名" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="电话" prop="receiver_mobile">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.receiver_mobile" placeholder="请输入收件人电话" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="地址" prop="receiver_address">
                  <el-input v-trim v-model="ordinaryPaperInvoiceData.receiver_address" placeholder="请输入收件人地址" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="24">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim :rows="2" v-model="ordinaryPaperInvoiceData.remark" type="textarea" placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)" maxlength="100" show-word-limit />
                </el-form-item>
              </el-col>
            </el-row>

          </el-row>

        </el-form>
      </el-tab-pane>

      <el-tab-pane v-if="type!=='jD'" label="普通发票（电子）" name="ordinaryElec">
        <el-form v-if="activeName === 'ordinaryElec'" ref="ordinaryElecInvoiceForm" :model="ordinaryElecInvoiceData" :rules="ordinaryElecInvoiceRules" label-position="right" label-width="100px">
          <el-row class="form-main-body-class">
            <el-divider content-position="left">开票信息</el-divider>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="发票抬头" prop="company_name">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.company_name" disabled placeholder="请输入发票抬头" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item :rules="headType === 0 ? ordinaryElecInvoiceRules.duty_paragraph : [{ required: false }]" label="税号" prop="duty_paragraph">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.duty_paragraph" disabled placeholder="请输入纳税人识别号" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="开户银行" prop="deposit_bank">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.deposit_bank" placeholder="请输入开户银行" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="企业电话" prop="company_phone">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.company_phone" placeholder="请输入企业电话" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="企业地址" prop="company_address">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.company_address" placeholder="请输入企业地址" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="银行帐号" prop="bank_account">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.bank_account" placeholder="请输入银行帐号" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="开票金额" prop="paid">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.paid" disabled placeholder="请输入开票金额" clearable />
                </el-form-item>
              </el-col>
            </el-row>

            <el-divider content-position="left">收件人信息</el-divider>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="邮箱" prop="mailbox">
                  <el-input v-trim v-model="ordinaryElecInvoiceData.mailbox" placeholder="请输入收件邮箱" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="16">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim :rows="2" v-model="ordinaryElecInvoiceData.remark" type="textarea" placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)" maxlength="100" show-word-limit />
                </el-form-item>
              </el-col>
            </el-row>

          </el-row>

        </el-form>
      </el-tab-pane>

    </el-tabs>
  </div>
</template>

<script>
import UploadFile from '@/components/UploadFile'
import { FXAddInvoiceToCustomer } from '@/api/finance'
export default {
  name: 'ApplyForInvoce',
  components: { UploadFile },
  props: {
    invoceData: {
      type: Object,
      default: () => {}
    },
    type: {
      type: String,
      default: 'distribution'
    }
  },
  data() {
    var validateEmail = (rule, value, callback) => {
      const reg =
        /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/g
      if (value === '') {
        callback('请输入邮箱号')
      }
      if (!reg.test(value)) {
        callback(new Error('请输入正确的邮箱号'))
      } else {
        callback()
      }
    }
    return {
      dialogVisible: false,
      activeName: 'specialPaper',
      headType: null, // 抬头类型 0公司 1个人
      // 增值税专用发票（纸质）
      specialPaperInvoiceData: { image_url: '', Files: [] }, // 增值税专用发票（纸质）
      ordinaryPaperInvoiceData: {}, // 普通纸质发票
      ordinaryElecInvoiceData: {}, // 普通发票（电子）
      loading: false,
      //  增值税专用发票（纸质）校验规则
      specialPaperInvoiceRules: {
        company_name: [
          { required: true, message: '请输入发票抬头', trigger: 'blur' }
        ],
        duty_paragraph: [
          { required: true, message: '请输入纳税人识别号', trigger: 'blur' }
        ],
        // deposit_bank: [
        //   { required: true, message: '请输入开户银行', trigger: 'blur' }
        // ],
        // bank_account: [
        //   { required: true, message: '请输入银行账号', trigger: 'blur' }
        // ],
        // company_address: [
        //   { required: true, message: '请输入企业地址', trigger: 'blur' }
        // ],
        company_phone: [
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ],
        // receiver_name: [
        //   { required: true, message: '请输入收件人姓名', trigger: 'blur' }
        // ],
        // receiver_address: [
        //   { required: true, message: '请输入收件人地址', trigger: 'blur' }
        // ],
        receiver_mobile: [
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ]
        // image_url: [
        //   { required: true, message: '请上传客户申请开票截图', trigger: 'change' }
        // ]
      },
      ordinaryPaperInvoiceRules: {
        company_name: [
          { required: true, message: '请输入发票抬头', trigger: 'blur' }
        ],
        duty_paragraph: [
          { required: true, message: '请输入纳税人识别号', trigger: 'blur' }
        ],
        company_phone: [
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ],
        receiver_mobile: [
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ]
      },

      ordinaryElecInvoiceRules: {
        company_name: [
          { required: true, message: '请输入发票抬头', trigger: 'blur' }
        ],
        duty_paragraph: [
          { required: true, message: '请输入纳税人识别号', trigger: 'blur' }
        ],

        company_phone: [
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ],
        receiver_mobile: [
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ],
        mailbox: [
          { required: true, message: '邮箱不能为空', trigger: 'change' },
          { required: true, validator: validateEmail, trigger: 'blur' }
        ]
      }
    }
  },
  computed: {},
  watch: {
    headType: {
      handler(newValue, oldValue) {
        this.activeName =
          newValue === 0 || (newValue === 1 && this.type === 'jD')
            ? 'specialPaper'
            : 'ordinaryPaper'
        console.log(this.activeName)
      }
    }
  },
  created() {},
  mounted() {},
  updated() {},
  methods: {
    /**
     * @description: 右键打开弹框
     * @return {*}
     */
    handleOpen() {
      console.log('this.invoceData', this.invoceData)

      const { company_name, duty_paragraph, paid, head_type, trade_no } =
        this.invoceData

      this.headType = head_type // 抬头类型 0公司 1个人
      this.specialPaperInvoiceData = {
        ...this.specialPaperInvoiceData,
        ...{ company_name, duty_paragraph, paid, head_type, trade_no }
      }
      if (this.type === 'jD') {
        const {
          bank_account,
          deposit_bank,
          company_phone,
          company_address,
          trade_no,
          receiver_name,
          receiver_mobile,
          receiver_address
        } = this.invoceData

        this.specialPaperInvoiceData = {
          ...this.specialPaperInvoiceData,
          ...{
            bank_account,
            deposit_bank,
            company_phone,
            company_address,
            trade_no,
            receiver_name,
            receiver_mobile,
            receiver_address
          }
        }
      }
      this.ordinaryPaperInvoiceData = {
        ...this.ordinaryPaperInvoiceData,
        ...{ company_name, duty_paragraph, paid, head_type, trade_no }
      }
      this.ordinaryElecInvoiceData = {
        ...this.ordinaryElecInvoiceData,
        ...{ company_name, duty_paragraph, paid, head_type, trade_no }
      }
    },

    /**
     * @description:  上传 图片
     * @param {*} i
     * @return {*}
     */
    changePaperImage(i) {
      this.specialPaperInvoiceData.image_url = i
    },
    changeFiles(i) {
      this.specialPaperInvoiceData.Files = i
    },

    /**
     * @description: 发票申请参数格式化
     * @return {*}
     */
    getInvoiceApplyParams() {
      const formName =
        this.activeName === 'specialPaper'
          ? 'specialPaperInvoiceForm'
          : this.activeName === 'ordinaryPaper'
            ? 'ordinaryPaperInvoiceForm'
            : 'ordinaryElecInvoiceForm'
      console.log('formName: ' + formName, params, this.specialPaperInvoiceData)
      let params = {}
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.activeName === 'specialPaper') {
            // 增值税专用发票（纸质）
            params = this.specialPaperInvoiceData
            params.invoice_type = 1
          } else if (this.activeName === 'ordinaryPaper') {
            // 普通发票
            params = this.ordinaryPaperInvoiceData
            params.invoice_type = 2
          } else {
            // 电子发票
            params = this.ordinaryElecInvoiceData
            params.invoice_type = 0
          }
          console.log('params', params)
        } else {
          return false
        }
      })
      return params
    }
  }
}
</script>

