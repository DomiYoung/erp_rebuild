<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-06-06 10:43:42
 * @LastEditors: WangQi
 * @LastEditTime: 2022-08-24 11:20:35
-->
<template>
  <!-- 广告商开票 -->
  <el-dialog
    :close-on-click-modal="false"
    :visible.sync="dialogVisibleInvoice"
    :append-to-body="true"
    title="申请开票"
    width="700px">
    <el-alert title="注：请仔细核对发票信息的准确性，以免发票红冲！" class="mg_bom_20" type="warning" show-icon />
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane
        v-if="paperInvoiceFormData.agency_type === 'domestic'"
        label="增值税专用发票(纸质)"
        name="paper">
        <el-form
          ref="paperInvoiceForm"
          :model="paperInvoiceFormData"
          :rules="paperInvoiceRules"
          label-position="right"
          label-width="120px">
          <el-form-item label="发票明细">
            <el-select
              v-trim
              v-model="paperInvoiceFormData.ads_type_value"
              disabled
              clearable
              filterable
              placeholder="请选择广告类型"
              class="w100">
              <el-option v-for="item in baseInfo.ads_type" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="推广号总金额" prop="sum_promote_amount">
            <el-input
              v-trim
              v-model="paperInvoiceFormData.sum_promote_amount"
              placeholder="推广号总金额"
              disabled
              clearable />
          </el-form-item>
          <el-form-item label="发票抬头" prop="head_name">
            <el-input v-trim v-model="paperInvoiceFormData.head_name" disabled placeholder="请输入发票抬头" clearable />
          </el-form-item>
          <el-form-item label="税号" prop="duty_paragraph">
            <el-input v-trim v-model="paperInvoiceFormData.duty_paragraph" placeholder="请输入纳税人识别号" clearable />
          </el-form-item>
          <el-form-item label="开户银行" prop="deposit_bank">
            <el-input v-trim v-model="paperInvoiceFormData.deposit_bank" placeholder="请输入开户银行" clearable />
          </el-form-item>
          <el-form-item label="银行帐号" prop="bank_account">
            <el-input v-trim v-model="paperInvoiceFormData.bank_account" placeholder="请输入银行帐号" clearable />
          </el-form-item>
          <el-form-item label="企业地址" prop="company_address">
            <el-input v-trim v-model="paperInvoiceFormData.company_address" placeholder="请输入企业地址" clearable />
          </el-form-item>
          <el-form-item label="企业电话" prop="company_phone">
            <el-input v-trim v-model="paperInvoiceFormData.company_phone" placeholder="请输入企业电话" clearable />
          </el-form-item>
          <el-form-item label="开票资料" prop="image_url">
            <UploadFile
              :files="paperInvoiceFormData.image_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="100"
              :is-allow="true"
              :disabled="true"
              @changeFile="changePaperImage" />
            <el-popover placement="top-start" width="500" trigger="click">
              <img
                :src="BASE_CDN_API+'/erpapi/Uploads/20200325/开票资料图示_d84afb56-5c89-448d-9792-fc8fc0d11140.png'"
                style="width:100%"
                alt=""/>
              <div slot="reference" style="color:red;" class="underline cp">请上传客户申请开票资料，便于财务验证开票信息，图示</div>
            </el-popover>
          </el-form-item>
          <el-form-item label="收件人姓名" prop="receiver_name">
            <el-input v-trim v-model="paperInvoiceFormData.receiver_name" placeholder="请输入收件人姓名" clearable />
          </el-form-item>
          <el-form-item label="收件人地址" prop="receiver_address">
            <el-input v-trim v-model="paperInvoiceFormData.receiver_address" placeholder="请输入收件人地址" clearable />
          </el-form-item>
          <el-form-item label="收件人电话" prop="receiver_mobile">
            <el-input v-trim v-model="paperInvoiceFormData.receiver_mobile" placeholder="请输入收件人电话" clearable />
          </el-form-item>
          <el-form-item label="一般纳税人证明" prop="prove_image_url">
            <UploadFile
              :files="paperInvoiceFormData.prove_image_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="100"
              :is-allow="true"
              :disabled="true"
              @changeFile="changeProveImageUrl" />
            <el-popover placement="top-start" width="700" trigger="click">
              <img
                :src="BASE_CDN_API+'/erpapi/Uploads/20191228/微信图片_20191228173305_989d9abf-3e2a-42a9-87a2-37887deaca13.png'"
                style="width:100%"
                alt=""/>
              <div slot="reference" style="color:red;" class="underline cp">请上传一般纳税人的证明，图示</div>
            </el-popover>
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input
              v-trim
              :rows="4"
              v-model="paperInvoiceFormData.remark"
              type="textarea"
              placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)"
              maxlength="100"
              show-word-limit />
          </el-form-item>
        </el-form>
      </el-tab-pane>
      <el-tab-pane
        v-if="paperInvoiceFormData.agency_type === 'domestic'"
        label="普通发票(纸质)"
        name="regular">
        <el-form
          ref="regularInvoiceForm"
          :model="regularInvoiceFormData"
          :rules="regularInvoiceRules"
          label-position="right"
          label-width="120px">
          <el-form-item label="发票明细">
            <el-select
              v-trim
              v-model="regularInvoiceFormData.ads_type_value"
              disabled
              clearable
              filterable
              placeholder="请选择广告类型"
              class="w100">
              <el-option v-for="item in baseInfo.ads_type" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="推广号总金额" prop="sum_promote_amount">
            <el-input
              v-trim
              v-model="regularInvoiceFormData.sum_promote_amount"
              placeholder="推广号总金额"
              disabled
              clearable />
          </el-form-item>
          <el-form-item label="发票抬头" prop="head_name">
            <el-input v-trim v-model="regularInvoiceFormData.head_name" disabled placeholder="请输入发票抬头" clearable />
          </el-form-item>
          <div v-if="regularInvoiceFormData.head_type === '1'">
            <el-form-item label="税号" prop="duty_paragraph">
              <el-input v-trim v-model="regularInvoiceFormData.duty_paragraph" placeholder="请输入纳税人识别号" clearable />
            </el-form-item>
            <el-form-item label="开户银行" prop="deposit_bank">
              <el-input v-trim v-model="regularInvoiceFormData.deposit_bank" placeholder="请输入开户银行" clearable />
            </el-form-item>
            <el-form-item label="银行帐号" prop="bank_account">
              <el-input v-trim v-model="regularInvoiceFormData.bank_account" placeholder="请输入银行帐号" clearable />
            </el-form-item>
            <el-form-item label="企业地址" prop="company_address">
              <el-input v-trim v-model="regularInvoiceFormData.company_address" placeholder="请输入企业地址" clearable />
            </el-form-item>
            <el-form-item label="企业电话" prop="company_phone">
              <el-input v-trim v-model="regularInvoiceFormData.company_phone" placeholder="请输入企业电话" clearable />
            </el-form-item>
          </div>
          <el-form-item label="开票资料" prop="image_url">
            <UploadFile
              :files="regularInvoiceFormData.image_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="100"
              :is-allow="true"
              :disabled="true"
              @changeFile="changeRegularImage" />
            <el-popover placement="top-start" width="500" trigger="click">
              <img
                :src="BASE_CDN_API+'erpapi/Uploads/20200325/开票资料图示_d84afb56-5c89-448d-9792-fc8fc0d11140.png'"
                style="width:100%"
                alt=""/>
              <div slot="reference" style="color:red;" class="underline cp">请上传客户申请开票资料，便于财务验证开票信息，图示</div>
            </el-popover>
          </el-form-item>
          <el-form-item label="收件人姓名" prop="receiver_name">
            <el-input v-trim v-model="regularInvoiceFormData.receiver_name" placeholder="请输入收件人姓名" clearable />
          </el-form-item>
          <el-form-item label="收件人地址" prop="receiver_address">
            <el-input v-trim v-model="regularInvoiceFormData.receiver_address" placeholder="请输入收件人地址" clearable />
          </el-form-item>
          <el-form-item label="收件人电话" prop="receiver_mobile">
            <el-input v-trim v-model="regularInvoiceFormData.receiver_mobile" placeholder="请输入收件人电话" clearable />
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input
              v-trim
              :rows="4"
              v-model="regularInvoiceFormData.remark"
              type="textarea"
              placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)"
              maxlength="100"
              show-word-limit />
          </el-form-item>
        </el-form>
      </el-tab-pane>
      <el-tab-pane
        v-if="invoiceFormData.agency_type === 'oversea'"
        label="INVOICE形式发票(电子)"
        name="invoice">
        <el-form
          ref="InvoiceForm"
          :model="invoiceFormData"
          :rules="InvoiceRules"
          label-position="right"
          label-width="130px">
          <el-form-item label="INVOICE模板" prop="invoice_template">
            <el-select
              v-trim
              v-model="invoiceFormData.invoice_template"
              clearable
              filterable
              placeholder="请选择INVOICE模板"
              class="w100">
              <el-option v-for="item in baseInfo.ad_invoice_template" :key="item.value" :label="item.name" :value="+item.value" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="invoiceFormData.invoice_template==1" label="币种">
            <el-input v-trim v-model="invoiceFormData.currency_value" placeholder="币种" disabled clearable />
          </el-form-item>
          <el-form-item label="推广号原币总金额" prop="sum_promote_amount">
            <el-input
              v-trim
              v-model="invoiceFormData.sum_promote_amount"
              placeholder="推广号原币总金额"
              disabled
              clearable />
          </el-form-item>
          <el-form-item label="发票明细金额" prop="ads_type">
            <div v-for="(item,i) in invoiceFormData.detail_list" :key="i" class="inline-block w100">
              <el-row :gutter="5">
                <el-col :span="8">
                  <el-form-item :prop="'detail_list.' + i +'.goods_name'" :rules="InvoiceRules.goods_name" label="">
                    <el-input v-trim v-model="item.goods_name" placeholder="请输入发票明细" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item :prop="'detail_list.' + i +'.paid'" :rules="InvoiceRules.paid" label="">
                    <el-input-number v-trim :controls="false" :min="0" v-model="item.paid" class="w100 text-left" placeholder="请输入发票金额" />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-button size="mini" type="primary" @click="addDetail(item,i)">+</el-button>
                  <el-button
                    v-if="invoiceFormData.detail_list.length>1"
                    size="mini"
                    type="danger"
                    @click="subDetail(item,i)">-</el-button>
                </el-col>
              </el-row>
              <span style="color:red;">发票明细金额需与广告推广金额一致</span>
            </div>
          </el-form-item>
          <div v-if="invoiceFormData.invoice_template==1">
            <el-form-item label="发票抬头" prop="head_name">
              <el-input v-trim v-model="invoiceFormData.head_name" placeholder="请输入发票抬头" clearable />
            </el-form-item>
            <el-form-item label="发票地址" prop="receiver_address">
              <el-input v-trim v-model="invoiceFormData.receiver_address" placeholder="请输入发票地址" clearable />
            </el-form-item>
            <el-form-item label="客户电话" prop="receiver_mobile">
              <el-input v-trim v-model="invoiceFormData.receiver_mobile" placeholder="请输入客户电话" clearable />
            </el-form-item>
            <el-form-item label="客户邮箱" prop="mailbox">
              <el-input v-trim v-model="invoiceFormData.mailbox" placeholder="请输入接收电子发票的邮箱" clearable />
            </el-form-item>
            <el-form-item label="业务员联系电话" prop="bussiness_mobile">
              <el-input v-trim v-model="invoiceFormData.bussiness_mobile" placeholder="请输入业务员联系电话" clearable />
            </el-form-item>
            <el-form-item label="业务员邮箱" prop="bussiness_mailbox">
              <el-input v-trim v-model="invoiceFormData.bussiness_mailbox" placeholder="请输入接收业务员邮箱" clearable />
            </el-form-item>
          </div>
          <el-form-item label="开票资料" prop="image_url">
            <UploadFile
              :files="invoiceFormData.image_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="100"
              :is-allow="true"
              :disabled="true"
              @changeFile="changeInvoiceImage" />
            <el-popover placement="top-start" width="500" trigger="click">
              <img
                :src="BASE_CDN_API+'erpapi/Uploads/20200325/开票资料图示_d84afb56-5c89-448d-9792-fc8fc0d11140.png'"
                style="width:100%"
                alt=""/>
              <div slot="reference" style="color:red;" class="underline cp">请上传客户申请开票资料，便于财务验证开票信息，图示</div>
            </el-popover>
          </el-form-item>
        </el-form>
      </el-tab-pane>

    </el-tabs>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisibleInvoice = false">取消</el-button>
      <el-button :loading="applyBtnLoading" type="primary" @click="submitInvoiceApply()">申请开票</el-button>
    </div>
  </el-dialog>
</template>
<script>
import UploadFile from '@/components/UploadFile'
import Api from '@/api/advertising/adProject'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves'
export default {
  name: 'ApplyInvoice',
  components: {
    UploadFile
  },
  directives: {
    waves
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      activeName: '',
      dialogVisibleInvoice: false,
      invoiceFormData: {},
      paperInvoiceFormData: {},
      regularInvoiceFormData: {},
      baseInfo: {},
      applyBtnLoading: false,
      paperInvoiceRules: {
        head_name: [{
          required: true,
          message: '请输入发票抬头',
          trigger: 'blur'
        }],
        duty_paragraph: [{
          required: true,
          message: '请输入纳税人识别号',
          trigger: 'blur'
        }],
        deposit_bank: [{
          required: true,
          message: '请输入开户银行',
          trigger: 'blur'
        }],
        bank_account: [{
          required: true,
          message: '请输入银行账号',
          trigger: 'blur'
        }],
        company_address: [{
          required: true,
          message: '请输入企业地址',
          trigger: 'blur'
        }],
        company_phone: [{
          required: true,
          message: '请输入企业电话',
          trigger: 'blur'
        }],
        receiver_name: [{
          required: true,
          message: '请输入收件人姓名',
          trigger: 'blur'
        }],
        receiver_address: [{
          required: true,
          message: '请输入收件人地址',
          trigger: 'blur'
        }],
        receiver_mobile: [{
          required: true,
          message: '请输入收件人电话',
          trigger: 'blur'
        }],
        image_url: [{
          required: true,
          message: '请上传客户申请开票资料',
          trigger: 'change'
        }],
        prove_image_url: [{
          required: true,
          message: '请上传一般纳税人证明',
          trigger: 'change'
        }]
      },
      regularInvoiceRules: {
        head_name: [{
          required: true,
          message: '请输入发票抬头',
          trigger: 'blur'
        }],
        duty_paragraph: [{
          required: true,
          message: '请输入纳税人识别号',
          trigger: 'blur'
        }],
        receiver_name: [{
          required: true,
          message: '请输入收件人姓名',
          trigger: 'blur'
        }],
        receiver_address: [{
          required: true,
          message: '请输入收件人地址',
          trigger: 'blur'
        }],
        receiver_mobile: [{
          required: true,
          message: '请输入收件人电话',
          trigger: 'blur'
        }],
        image_url: [{
          required: true,
          message: '请上传客户申请开票资料',
          trigger: 'change'
        }]
      },
      InvoiceRules: {
        invoice_template: [{
          required: true,
          message: '请选择INVOICE模板',
          trigger: 'blur'
        }],
        rate: [{
          required: true,
          message: '请输入汇率',
          trigger: 'blur'
        }],
        head_name: [{
          required: true,
          message: '请输入发票抬头',
          trigger: 'blur'
        }],
        receiver_name: [{
          required: true,
          message: '请输入收件人姓名',
          trigger: 'blur'
        }],
        receiver_address: [{
          required: true,
          message: '请输入发票地址',
          trigger: 'blur'
        }],
        receiver_mobile: [{
          required: true,
          message: '请输入客户电话',
          trigger: 'blur'
        }],
        mailbox: [{
          required: true,
          message: '请输入客户邮箱',
          trigger: 'blur'
        }],
        bussiness_mobile: [{
          required: true,
          message: '请输入业务员联系电话',
          trigger: 'blur'
        }],
        bussiness_mailbox: [{
          required: true,
          message: '请输入业务员邮箱',
          trigger: 'blur'
        }],
        goods_name: [{
          required: true,
          message: '请输入发票明细',
          trigger: 'blur'
        }],
        paid: [{
          required: true,
          message: '请输入发票金额',
          trigger: 'blur'
        }],
        image_url: [{
          required: true,
          message: '请上传客户申请开票资料',
          trigger: 'change'
        }],
        prove_image_url: [{
          required: true,
          message: '请上传一般纳税人证明',
          trigger: 'change'
        }]
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      GetBaseData({
        codetypes:
          'ads_type,ad_invoice_template'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 申请开票
    addInvoiceToHrOwner(ids) {
      Api.GetInvoiceCustomerInfoByHeadName({
        ids: ids
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.dialogVisibleInvoice = true
          const res_content = res.data.res_content
          res_content.ids = ids
          if (res_content.agency_type === 'oversea') {
            this.activeName = 'invoice'
            this.invoiceFormData = Object.assign({}, res_content)
            this.$set(this.invoiceFormData, 'invoice_template', 1)
            this.$set(this.invoiceFormData, 'detail_list', [{
              goods_name: '',
              paid: undefined
            }])
            this.$set(this, 'paperInvoiceFormData', {})
            this.$set(this, 'regularInvoiceFormData', {})
          } else {
            this.$set(this, 'invoiceFormData', {})
            this.paperInvoiceFormData = Object.assign({}, res_content)
            this.regularInvoiceFormData = Object.assign({}, res_content)
            if (res_content.name_type === 0) {
              this.activeName = 'paper'
            } else {
              this.activeName = 'regular'
            }
            //  取抬头类型与之前head_type字段相反
            let head_type = 0
            if (res_content.name_type === 0) {
              head_type = 1
            } else {
              head_type = 0
            }
            this.$set(this.regularInvoiceFormData, 'head_type', head_type)
          }
          this.$nextTick(() => {
            this.$refs['paperInvoiceForm'] && this.$refs['paperInvoiceForm'].clearValidate()
            this.$refs['regularInvoiceForm'] && this.$refs['regularInvoiceForm'].clearValidate()
            this.$refs['InvoiceForm'] && this.$refs['InvoiceForm'].clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    addDetail() {
      const formdata = {
        goods_name: '',
        paid: undefined
      }
      this.invoiceFormData.detail_list.push(formdata)
    },
    subDetail(item, i) {
      this.invoiceFormData.detail_list.splice(i, 1)
    },
    changeHeadType() {
      this.$refs['paperInvoiceForm'].clearValidate()
    },
    changePaperImage(i) {
      this.paperInvoiceFormData.image_url = i
    },
    changeProveImageUrl(i) {
      this.paperInvoiceFormData.prove_image_url = i
    },
    changeInvoiceImage(i) {
      this.invoiceFormData.image_url = i
    },
    changeRegularImage(i) {
      this.regularInvoiceFormData.image_url = i
    },
    submitInvoiceApply() {
      let ref = ''
      let formdata = {}
      if (this.activeName === 'paper') {
        ref = 'paperInvoiceForm'
        formdata = this.paperInvoiceFormData
        formdata.invoice_type = 1
      } else if (this.activeName === 'regular') {
        ref = 'regularInvoiceForm'
        formdata = this.regularInvoiceFormData
        formdata.invoice_type = 2
      } else if (this.activeName === 'invoice') {
        ref = 'InvoiceForm'
        formdata = this.invoiceFormData
        let amount = 0
        formdata.detail_list.forEach(element => {
          amount = amount + Number(element.paid)
        })
        if (amount !== Number(formdata.sum_promote_amount)) {
          this.$message({
            type: 'error',
            message: '发票明细金额应与推广号总金额一致'
          })
          return false
        }
        formdata.invoice_type = 3
      }

      this.$refs[ref].validate(valid => {
        if (valid) {
          this.applyBtnLoading = true
          Api.AddInvoiceToHrOwner(formdata).then(response => {
            if (response.data.res_status_code === '0') {
              this.dialogVisibleInvoice = false
              this.$message({
                type: 'success',
                message: '发票已申请，若需要修改/删除开票信息，请至发票管理内操作'
              })
              this.$emit('refreshList')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
            this.applyBtnLoading = false
          })
        } else {
          return false
        }
      })
    }
  }
}
</script>
