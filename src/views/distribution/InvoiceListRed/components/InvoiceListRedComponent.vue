<!-- 发票列表详情 -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-row class="import-opr-container row-bg">
      <el-col :span="20">发票信息</el-col>
    </el-row>
    <el-form ref="ruleForm" :model="formdata" :rules="rules" :disabled="orderFlag===3" class="pd10" label-width="135px">
      <el-row>
        <el-col :span="6">
          <el-form-item label="客户主体" prop="company_name">
            <el-input v-model="formdata.company_name" v-trim disabled placeholder="请输入客户主体" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="客户名称" prop="buyer_nick">
            <el-input v-model="formdata.buyer_nick" v-trim disabled placeholder="请输入客户名称" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="账户属性" prop="head_type">
            <el-select v-model="formdata.head_type" clearable disabled placeholder="请输入账户属性" filterable style="width:100%">
              <el-option v-for="item in baseInfo.agency_cust_type" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="业务类型" prop="red_rush">
            <el-select v-model="formdata.red_rush" clearable disabled placeholder="请输入业务类型" filterable style="width:100%">
              <el-option v-for="item in baseInfo.erpa_customer_invoice_red_rush" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="6">
          <el-form-item label="发票类型" prop="invoice_type">
            <el-select v-model="formdata.invoice_type" clearable disabled placeholder="请输入发票类型" filterable style="width:100%">
              <el-option v-for="item in baseInfo.erpa_customer_invoice_type" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="销方主体" prop="provider_company_name">
            <el-input v-model="formdata.provider_company_name" v-trim disabled placeholder="请输入销方主体" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="发票抬头" prop="head_name">
            <el-input v-model="formdata.head_name" v-trim disabled placeholder="请输入发票抬头" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :rules="formdata.invoice_type !== 3 ? rules.duty_paragraph : [{ required: false }]" label="社会统一信用代码" prop="duty_paragraph">
            <el-input v-model="formdata.duty_paragraph" v-trim disabled placeholder="请输入社会统一信用代码" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="注册地址" prop="company_address">
            <el-input v-model="formdata.company_address" v-trim disabled placeholder="请输入注册地址" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="联系方式" prop="company_phone">
            <el-input v-model="formdata.company_phone" v-trim disabled placeholder="请输入联系方式" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="账户名称" prop="account_name">
            <el-input v-model="formdata.account_name" v-trim disabled placeholder="请输入账户名称" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="开户行" prop="deposit_bank">
            <el-input v-model="formdata.deposit_bank" v-trim disabled placeholder="请输入开户行" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="账号" prop="bank_account">
            <el-input v-model="formdata.bank_account" v-trim disabled placeholder="请输入账号" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="邮箱地址" prop="mailbox">
            <el-input v-model="formdata.mailbox" v-trim disabled placeholder="请输入邮箱地址" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="价税合计" prop="trade_amount">
            <el-input v-model="formdata.trade_amount" v-trim disabled placeholder="请输入价税合计" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="不含税金额" prop="notax_amount">
            <el-input v-model="formdata.notax_amount" v-trim disabled placeholder="请输入不含税金额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="税额" prop="tax">
            <el-input v-model="formdata.tax" v-trim disabled placeholder="请输入税额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1 && formdata.ref_invoice_id > 0" :span="6">
          <!-- 开红票且关联蓝票的场景下，显示且必填，否则不显示 -->
          <el-form-item label="是否退票" prop="is_refund">
            <el-select v-model="formdata.is_refund" disabled clearable placeholder="请选择是否退票" filterable style="width:100%">
              <el-option v-for="item in baseInfo.erpa_customer_invoice_is_refund" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>

      </el-row>
      <el-row v-if="formdata.red_rush == 1">
        <el-col :span="6">
          <el-form-item label="蓝票号码" prop="ref_invoice_no">
            <el-input v-model="formdata.ref_invoice_no" v-trim disabled placeholder="请输入蓝票号码" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="蓝票代码" prop="ref_invoice_code">
            <el-input v-model="formdata.ref_invoice_code" v-trim disabled placeholder="请输入蓝票代码" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="蓝票日期" prop="ref_invoice_date">
            <el-date-picker
              v-model="formdata.ref_invoice_date"
              v-trim
              disabled
              type="date"
              placeholder="请选择蓝票日期"
              style="width:100%;"
              value-format="yyyy-MM-dd"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col v-if="formdata.red_rush != 1 && operationType !== '2'" :span="12">
          <el-form-item :label="label" :rules="operationType ? rules.remark : [{ required: false }]" prop="remark">
            <el-input
              v-model="formdata.remark"
              v-trim
              :rows="3"
              :placeholder="placeholder"
              clearable
              filterable
              type="textarea"
            />
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item label="红冲原因" prop="red_rush_remark">
            <el-select v-model="formdata.red_rush_remark" clearable placeholder="请选择红冲原因" filterable style="width:100%">
              <el-option v-for="item in baseInfo.invoice_red_rush_reason" :key="item.value" :label="item.name" :value="item.value+''" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item label="是否抵扣" prop="is_deduction">
            <el-select v-model="formdata.is_deduction" clearable placeholder="请选择是否抵扣" filterable style="width:100%">
              <el-option v-for="item in baseInfo.erpa_customer_invoice_is_deduction" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item
            label="红字信息单号"
            prop="red_apply_no"
            :rules="[
              { required: formdata.is_deduction > 0, message: '请输入红字信息单号', trigger: 'blur' },
            ]"
          >
            <el-input v-model="formdata.red_apply_no" v-trim placeholder="请输入红字信息单号" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item
            label="uuid"
            prop="red_confirm_id"
            :rules="[
              {
                required: formdata.is_deduction > 0,
                message: '请输入uuid',
                trigger: 'blur'
              }
            ]"
          >
            <el-input
              v-model="formdata.red_confirm_id"
              v-trim
              placeholder="请输入uuid"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>

      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item :rules="invoiceTypeCom? rules.prove_image_url : [{ required: false }]" label="一般纳税人证明" prop="prove_image_url">
            <UploadFile
              id="prove_image_url"
              :is-allow="orderFlag !== 3"
              :files="formdata.prove_image_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeImageUrl"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :rules="formdata.is_deduction ? rules.red_application_form_url : [{ required: false }]" label="红字通知单" prop="red_application_form_url">
            <UploadFile
              id="red_application_form_url"
              :is-allow="orderFlag !== 3"
              :files="formdata.red_application_form_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeImageRedUrl"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-row class="import-opr-container row-bg">
      <el-col :span="20">发票明细</el-col>
    </el-row>

    <el-row class="mg_bom_10">
      <el-col :span="24">
        <el-table
          id="goodDetail"
          ref="table"
          :key="999"
          :data="formdata.detail_list"
          :summary-method="summaryMethod"
          class="tableStyle3 goodDetail"
          border
          max-height="500"
          fit
          stripe
          highlight-current-row
          show-summary
        >
          <el-table-column type="index" width="40" />
          <el-table-column label="开票内容" prop="goods_name" align="left" />
          <el-table-column label="商品税收分类编码" width="200" prop="tax_classification_code" align="left" />
          <el-table-column label="数量" width="60" prop="num" align="right" />
          <el-table-column :formatter="numberFormat" width="80" label="单价" prop="price" align="right" />
          <el-table-column label="税率%" prop="tax_rate" width="80" align="right" />
          <el-table-column :formatter="numberFormat" width="70" label="税额" prop="tax" align="right" />
          <el-table-column label="不含税金额" prop="notax_amount" width="100" align="right" />
          <el-table-column :formatter="numberFormat" label="价税合计" width="80" prop="paid" align="right" />
        </el-table>
      </el-col>
    </el-row>

  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import {
  Create // 申请开票/申请线下开票
} from '@/api/distributionStatement/distributionStatementTableList'
import { GetBaseDataInt } from '@/api/common'
import { addClac, number_format } from '@/utils/index'
import ApiForm from '@/api/commonPage/commonForm.js'
export default {
  name: 'InvoiceApplicationComponent',
  components: {
    UploadFile
  },
  directives: {
    waves
  },

  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }

  },
  data() {
    return {
      formdata: {
        detail_list: []
      },
      // 开票渠道入口mapple
      baseConfig: {
        '001': { invoiceFromName: '分销', invoiceFromValue: 'FX' },
        '002': { invoiceFromName: '广告', invoiceFromValue: 'ADV' },
        '003': { invoiceFromName: '红票', invoiceFromValue: 'HP' }
      },
      baseConfigOPT: {
        '1': { operationTypeName: '红票 作废（当月发票）', operationTypeValue: '1' },
        '2': { operationTypeName: '红票 红冲（跨月发票）', operationTypeValue: '2' }
      },
      baseInfo: {},
      placeholder: '',
      label: '',

      operationType: this.$route.query.operation_type,
      rules: {
        // duty_paragraph: [
        //   {
        //     required: true,
        //     message: '社会统一信用代码不能为空',
        //     trigger: 'blur'
        //   }
        // ],

        is_refund: [
          {
            required: true,
            message: '请选择是否退票',
            trigger: 'change'
          }
        ],
        remark: [
          {
            required: true,
            message: '请输入原因',
            trigger: 'blur'
          }
        ],
        red_application_form_url: [
          {
            required: true,
            message: '请上传红字通知单',
            trigger: 'blur'
          }
        ],
        prove_image_url: [
          {
            required: true,
            message: '请上传一般纳税人证明',
            trigger: 'blur'
          }
        ],
        is_deduction: [
          {
            required: true,
            message: '请选择是否抵扣',
            trigger: 'blur'
          }
        ],
        red_rush_remark: [
          {
            required: true,
            message: '请选择红冲原因',
            trigger: ['change', 'blur']
          }
        ]
      }
    }
  },
  computed: {
    /**
     *  发票类型为增值税发票，这些选项必填
     * 电话
     * 地址
     * 银行账户
     * 注册地址
     * 开户行
     * 统一社会信用代码
     */
    specialInvoiceRules() {
      return [
        {
          required: !!(+this.formdata.invoice_type === 1 || +this.formdata.invoice_type === 4 || +this.formdata.invoice_type === 5),
          message: '不能为空',
          trigger: 'blur'
        }
      ]
    },

    /**
 *   普票规则
 *   统一社会信用代码，抬头 必填
 */
    ordinaryInvoiceRules() {
      return [
        {
          required: !!(+this.formdata.invoice_type === 0 || +this.formdata.invoice_type === 2 || +this.formdata.invoice_type === 6),
          message: '不能为空',
          trigger: 'blur'
        }
      ]
    },

    /**
 *   只有下面三种专票需要必传，其他无需必传。 全电专票 增值税专用发票（纸质） 增值税专用发票（电子）
 */
    invoiceTypeCom() {
      return +this.formdata.invoice_type === 1 || +this.formdata.invoice_type === 4 || +this.formdata.invoice_type === 7
    }

  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = Object.assign({}, list)
            this.isReturnAticket()
          }
        }
      },
      deep: true,
      immediate: true
    }

  },
  created() {
    if (this.orderFlag !== 3 && this.$route.query.id) this.getDetail()
    this.init()
    this.getInfo()
  },
  mounted() {},
  methods: {
    addClac,
    number_format,
    init() {
      this.label = this.operationType ? (this.operationType === '1' ? '作废原因' : '红冲原因') : '备注'
      this.placeholder = `请输入${this.label}`
    },

    /**
     * @description: 上传图片
     * @param {*} i
     * @return {*}
     */
    changeImageUrl(i) {
      this.formdata.prove_image_url = i
    },

    changeImageRedUrl(i) {
      this.formdata.red_application_form_url = i
    },

    /**
       * @description: 获取详情,查询申请开票/线下开票
       * @param {type}
       * @return {type}
       */
    getDetail() {
      const { id, invoice_type, operation_type } = this.$route.query
      const params = {
        id,
        invoiceFrom: this.baseConfig[invoice_type].invoiceFromValue,
        OperationType: this.baseConfigOPT[operation_type].operationTypeValue
      }
      Create(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.formdata = Object.assign({}, list)
          this.isReturnAticket()
          // 格式化 价税合计 不含税金额 税额 为两位小数
          this.formdata.trade_amount = number_format(this.formdata.trade_amount)
          this.formdata.notax_amount = number_format(this.formdata.notax_amount)
          this.formdata.tax = number_format(this.formdata.tax)
          this.$emit('closeLoading', false) // 关闭详情loading
          this.$nextTick(() => {
            this.$refs['ruleForm'].clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 作废逻辑处理
    isReturnAticket() {
      this.formdata.is_refund = this.operationType === '1' ? 1 : 2
    },

    /**
       * @description: 获取下拉数据源
       * @return {*}
       */
    getInfo() {
      GetBaseDataInt({ codetypes: 'agency_cust_type,erpa_customer_invoice_red_rush,erpa_customer_invoice_type,erpa_customer_invoice_is_refund,erpa_customer_invoice_is_deduction,invoice_red_rush_reason' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 合计
     * @param {*} param
     * @return {*}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const values = this.getValues(data)
      const sums = columns.reduce((prev, column, index) => {
        if (index === 0) {
          prev[index] = '合计'
          return prev
        }
        const property = column.property
        prev[index] = (property in values) ? this.sum(values[property]) : ''
        if (index === 3) {
          // 数量保留整数
          prev[index] = prev[index] ? this.number_format(prev[index], 0) : ''
        } else {
          prev[index] = prev[index] ? this.number_format(prev[index]) : ''
        }
        return prev
      }, [])
      return sums
    },

    getValues(data) {
      const keys = ['num', 'paid']
      const values = {}
      keys.forEach(key => {
        values[key] = data.map(item => Number(item[key]))
      })
      return values
    },

    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },

    /**
       * @description：保存
       * @param {type}
       * @return {type}
       */

    submitForm(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          // 避免统一身份认证存在空格导致流程出错
          this.formdata.duty_paragraph = this.formdata.duty_paragraph.replace(/\s+/g, '')
          var data = {}
          const { invoice_type } = this.$route.query
          data = Object.assign({}, this.formdata)
          const params = {
            docModel: 'ErpaInvoiceApplication',
            formData: JSON.stringify({ ...data }),
            flowForm: { invoiceFrom: this.baseConfig[invoice_type].invoiceFromValue }
          }
          const paramsObj = {
            module: 'invoice',
            params: { ...params }
          }
          this.$emit('openSubmitReviewLoading', true)
          ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](paramsObj).then(response => {
            this.$emit('closeSubmitReviewLoading', false)
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('successCallback')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },

    numberFormat(row, column) {
      const properties = {
        paid: row.paid,
        tax: row.tax,
        price: row.price
      }
      if (column.property in properties) {
        if (column.property === 'price') {
          return properties[column.property] !== null ? number_format(properties[column.property], 4) : ''
        } else {
          return properties[column.property] !== null ? number_format(properties[column.property]) : ''
        }
      }
    }

  }
}

</script>

<style lang="scss" scoped>
.goodDetail{
  margin-top: 10px;
}

</style>
