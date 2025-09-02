<template>
  <div class="paymentRequest">
    <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
      <img v-if="formdata.pay_status==0&&operationType=='look'" class="payIcon" src="../../../assets/word/nopay.png"/>
      <img v-if="formdata.pay_status==1&&operationType=='look'" class="payIcon" src="../../../assets/word/paid.png"/>
      <el-row>
        <el-col v-if="operationType=='look'" :span="6">
          <el-form-item label="付款单号" prop="payment_no">
            <el-input v-trim v-model="formdata.payment_no" disabled/>
          </el-form-item>
        </el-col>
        <el-col v-if="operationType=='look'" :span="6">
          <el-form-item label="付款单类型" prop="payment_type">
            <el-select v-trim v-model="formdata.payment_type" disabled clearable filterable placeholder="单据类型">
              <el-option v-for="item in payment_typelist" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="供应商" prop="payment_company">
            <el-input v-trim v-model="formdata.payment_company" disabled/>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="收款账号" prop="company_fund_id">
            <el-select
              v-trim
              v-model="formdata.company_fund_id"
              :disabled="operationType=='edit'?false:true"
              class="w100"
              clearable
              filterable
              placeholder="选择收款账号"
              @change="changeSKAccount">
              <el-option
                v-for="item in company_fund"
                :key="item.value"
                :label="item.company_body+'('+item.open_bank_name + item.bank_branch_name +')'+'【'+item.account_no+'】'"
                :value="item.id"/>
            </el-select>
            <!-- <span v-if="operationType=='look'"> {{formdata.payment_company+'('+formdata.paid_company_bank +')'+'【'+formdata.paid_company_accountnum+'】'}}</span> -->
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="付款日期" prop="payable_date">
            <el-date-picker v-trim :disabled="operationType=='edit'?false:true" v-model="formdata.payable_date" value-format="yyyy-MM-dd" type="date" @change="changeFlag"/>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="付款方式" prop="paid_type">
            <el-select
              v-trim
              v-model="formdata.paid_type"
              :disabled="operationType!=='edit' || canEdit"
              class="w100"
              clearable
              filterable
              placeholder="选择付款方式"
              @change="changeFlag">
              <el-option v-for="item in paid_type" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="付款公司" prop="paid_account">
            <el-select
              v-trim
              v-model="formdata.paid_account"
              :disabled="operationType=='edit'?false:true"
              class="w100"
              clearable
              filterable
              placeholder="选择付款公司"
              @change="changeCompany">
              <el-option v-for="item in paid_account" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="付款金额(原币)" prop="payable_amount">
            <div class="flex_between_center">
              <el-input v-trim v-model="formdata.payable_amount" class="flex_grow" type="text" disabled placeholder="请输入…" clearable style="width:60%" @change="changeFlag"/>
              <el-select v-trim v-model="formdata.currency_code" style="width:90px" disabled clearable filterable placeholder="选择币种">
                <el-option v-for="item in currency" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </div>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="汇率" prop="currency_rate">
            <div class="flex_between_center">
              <el-input v-trim :disabled="operationType=='edit'?false:true" v-model="formdata.currency_rate" type="text" placeholder="请输入…" clearable @change="changeFlag"/>
              <el-button :disabled="operationType=='edit'?false:true" style="width:90px" class="el-icon-refresh" @click="getCurrencyRate"/>
            </div>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="付款金额(￥)" prop="payable_amount">
            <span class="fz-s">{{ amountFormat((formdata.payable_amount*formdata.currency_rate).toFixed(2)) }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="付款用途" prop="payment_purpose">
            <el-input :disabled="operationType=='edit'?false:true" v-model.trim="formdata.payment_purpose" placeholder="请输入付款用途，不超过36个字符" clearable/>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="付款事由" prop="payment_description">
            <el-input v-trim :disabled="operationType=='edit'?false:true" v-model="formdata.payment_description" type="textarea" placeholder="请输入…" clearable @change="changeFlag"/>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input v-trim :disabled="operationType=='edit'?false:true" v-model="formdata.remark" type="textarea" placeholder="请输入…" clearable @change="changeFlag"/>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="附件" prop="invoice_img_url">
            <!-- todo 附件名称的字段 -->
            <UploadFile :files="formdata.invoice_img_url" :filenames="formdata.invoice_img_name" :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'" :max-files="9999" :disabled="true" :is-allow="operationType=='edit'?true:false" @changeFile="changeFile" @changeFileName="changeFileName"/>
          </el-form-item>
        </el-col>

      </el-row>
      <el-row>
        <el-table
          ref="table"
          :key="1"
          :data="detailList"
          :show-summary="summary"
          :summary-method="getSummaries"
          :height="300"
          class="tableStyle2"
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle2">
          <el-table-column label="操作" align="center" width="70">
            <template slot-scope="scope">
              <i v-if="operationType=='edit'&&scope.row.business_no" class="el-icon-delete addcolor" @click="handleDelete(scope.$index,scope.row)"></i>
            </template>
          </el-table-column>
          <el-table-column label="源单单号" prop="business_no" width="150" align="left">
            <template slot-scope="scope">
              <span v-if="scope.row.business_id">{{ scope.row.business_no }}</span>
              <el-input v-if="!scope.row.business_id" placeholder="请选择源单单号" disabled type="text">
                <el-button slot="append" icon="el-icon-more" @click.native="openModel"/>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="源单类型" prop="order_type" width="120" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.order_type }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="供应商简称" width="150" prop="payment_company" align="left">
            <template slot-scope="scope">
              <span v-if="scope.row.business_id">{{ formdata.payment_company }}</span>
            </template>
          </el-table-column>
          <el-table-column label="币种" width="80" prop="currency_code" align="left">
            <template slot-scope="scope">
              <span v-if="scope.row.business_id">{{ formdata.currency_code }}</span>
            </template>
          </el-table-column>
          <el-table-column label="总金额" width="80" prop="business_amount" align="right">
            <template slot-scope="scope">
              <span v-if="scope.row.business_id">{{ amountFormat(scope.row.business_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="税额" width="80" prop="tax_amount" align="right">
            <template slot-scope="scope">
              <span v-if="scope.row.business_id">{{ amountFormat(scope.row.tax_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="已付款" width="100" prop="paid_amount" align="right">
            <template slot-scope="scope">
              <span v-if="scope.row.business_id">{{ amountFormat(scope.row.paid_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="未付款" width="100" prop="unpaid_amount" align="right">
            <template slot-scope="scope">
              <span v-if="scope.row.business_id">{{ amountFormat(scope.row.unpaid_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="本次申请金额" width="130" prop="request_amount" align="center">
            <template slot-scope="scope">
              <el-input v-trim v-if="scope.row.business_id" v-model="scope.row.request_amount" :disabled="operationType=='edit'?false:true" type="text" @change="changeAmount"/>
            </template>
          </el-table-column>
          <el-table-column label="备注" min-width="120" prop="remark" align="left">
            <template slot-scope="scope">
              <el-popover v-if="operationType=='edit'&&scope.row.business_id" placement="top" width="200" trigger="click">
                <el-input v-trim v-model="scope.row.remark" type="textarea"/>
                <i slot="reference" class="el-icon-edit"></i>
              </el-popover>
              <span v-if="operationType=='look'&&scope.row.business_id">{{ scope.row.remark }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-row>
      <el-row v-if="operationType=='look'" style="margin:10px 0 0 0">
        <el-col :span="6">
          <el-form-item label="建单人" prop="create_user_name">
            <el-input v-trim v-model="formdata.create_user_name" type="text" disabled placeholder="请输入…" clearable style="width:100%"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="建单日期" prop="create_time">
            <el-date-picker v-trim v-model="formdata.create_time" value-format="yyyy-MM-dd hh:mm:ss" disabled type="datetime"/>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="选择源单" width="1300px">
      <div class="filter-container">
        <el-select v-trim v-model="listQuery.lading_fee_type" class="filter-item" clearable filterable placeholder="费用类型">
          <el-option v-for="item in lading_fee_type" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="至" start-placeholder="建单日期" end-placeholder="建单日期"/>
        <el-input v-trim v-model="listQuery.lading_bill_no" placeholder="运单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
        <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :row-key="getRowKeys"
        :data="list"
        :height="500"
        class="tableStyle2"
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange">
        <el-table-column :reserve-selection="true" type="selection" width="35"/>
        <el-table-column label="运单号" prop="lading_bill_no" align="left" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.lading_bill_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="供应商简称" prop="logistics_company" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.logistics_company }}</span>
          </template>
        </el-table-column>
        <el-table-column label="费用类型" prop="lading_fee_name" align="left" width="100">
          <template slot-scope="scope">
            <div class="feeDiv">
              <span :style="{...feeSpan,'backgroundColor':colors[scope.row.lading_fee_type],'padding':'0px 10px'}" class="feeSpan">{{ scope.row.lading_fee_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="相关采购单号" prop="related_purchase_no" align="left" width="140">
          <template slot-scope="scope">
            <el-popover placement="left" width="350" trigger="hover">
              <el-row :gutter="20">
                <el-col v-for="(item,index) in scope.row.related_purchase_no.split(';')" :key="index" :span="12">{{ item }}</el-col>
              </el-row>
              <span v-if="scope.row.related_purchase_no" slot="reference" class="primarycolor cp"> ({{ scope.row.related_purchase_no.split(';').length }}){{ scope.row.related_purchase_no.split(';')[0] }}</span>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column label="币种" prop="currency_code" align="left" width="50">
          <template slot-scope="scope">
            <span>{{ scope.row.currency_code }}</span>
          </template>
        </el-table-column>
        <el-table-column label="实际金额" prop="actual_total_trans_fee" align="left" width="70">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.actual_total_trans_fee) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="已付款" prop="paid_amount" align="left">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.paid_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="本次付款金额" prop="request_amount" align="left">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.request_amount" type="text" @change="changeFlag"/>
          </template>
        </el-table-column>
        <el-table-column label="应付月份" prop="payable_month" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.payable_month }}</span>
          </template>
        </el-table-column>
        <el-table-column label="建单员" prop="create_user_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="建单日期" prop="create_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <div slot="footer" class="dialog-footer flex_between_center">

        <el-checkbox v-trim v-model="isAgainAdd">确定后继续添加</el-checkbox>
        <div>
          <el-button type="default" @click="dialogTableVisible=false">取消</el-button>
          <el-button type="primary" @click="submitLadingBill">保存</el-button>

        </div>
      </div>
    </el-dialog>
    <div class="dialog-footer pd10_0">
      <div class="flex_end_center">
        <el-button v-if="operationType=='edit'" type="primary" @click="submitSave('formdata')">保存</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import {
  RequestPaymentForm,
  GetLadingBillList,
  SavePaymentRequest4Lading
} from '@/api/stockcontrol'
import {
  GetBaseDataByCodetype,
  GetOrgBankAccountList,
  GetCurrencyRateByCode
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, getStrLength } from '@/utils/index'
import SupplierTemplate from '../components/SupplierTemplate'
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination'
export default {
  name: 'PaymentRequest',
  components: { SupplierTemplate, UploadFile, Pagination },
  props: {
    // 操作类型 ‘edit’ ‘look’
    operationType: {
      type: String
    },
    // 费用单list
    paymentList: {
      type: Array,
      default: function() {
        return []
      }
    },
    // 付款单Object
    paymentId: {
      type: [String, Number]
    },
    // 是否展示
    isShow: {
      type: Boolean
    },
    detailObj: {
      type: Object
    }
  },

  data() {
    return {
      canEdit: true,
      formdata: {},
      paid_account: [],
      payment_typelist: [],
      paid_type: [],
      currency: [],
      company_fund: [],
      listLoading: false,
      list: [],
      tableKey: 0,
      total: 0,
      business_nos: [],
      dialogTableVisible: false,
      lading_fee_type: [
        { label: '全部', value: 6 },
        { label: '国际运费', value: 0 },
        { label: '国内运费', value: 1 },
        { label: '国际其他费', value: 2 },
        { label: '国内报关费', value: 3 },
        { label: '国内其他费', value: 4 },
        { label: '关税', value: 5 }
      ],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      detailList: [],
      field_conf: {},
      multilpeSelection: [],
      colors: [
        '#d08651',
        '#bc5d9d',
        '#6157c1',
        '#7691c9',
        '#a2cbcb',
        '#7e59b9'
      ],
      feeSpan: {
        color: '#fff',
        display: 'inline-block',
        height: '20px',
        lineHeight: '20px',
        background: '#ccc',
        borderRadius: '100px'
      },
      summary: true,
      isAgainAdd: false,
      Flag: false,
      rules: {
        provider_id: [
          {
            required: true,
            message: '请选择供应商',
            trigger: 'change'
          }
        ],
        company_fund_id: [
          {
            required: true,
            message: '请选择收款账号',
            trigger: 'change'
          }
        ],
        payable_date: [
          {
            required: true,
            message: '请选择付款日期',
            trigger: 'change'
          }
        ],
        currency_code: [
          {
            required: true,
            message: '请选择币种',
            trigger: 'change'
          }
        ],
        payable_amount: [
          {
            required: true,
            message: '请填写付款原币',
            trigger: 'change'
          }
        ],
        payment_description: [
          {
            required: true,
            message: '请填写付款事由',
            trigger: 'change'
          }
        ],
        payment_purpose: [
          {
            validator: this.checkLength,
            trigger: 'blur'
          }
        ]
      } // 表单规则
    }
  },
  watch: {
    isShow(newVal, oldVal) {
      this.Flag = false
      if (newVal) {
        const business_no = []
        this.paymentList.forEach(element => {
          business_no.push(element.id)
        })
        this.business_no = business_no
        if (this.operationType == 'edit') {
          this.getPaymentList()
        } else {
          this.formdata = this.detailObj
          this.detailList = this.detailObj.detail_list
        }
      }
    },
    Flag(newVal, oldVal) {
      if (newVal) {
        this.$emit('changeFlag', newVal)
      }
    }
  },
  created() {
    this.getInfo()
    const business_no = []
    this.paymentList.forEach(element => {
      business_no.push(element.id)
    })
    this.business_no = business_no
    if (this.operationType == 'edit') {
      this.getPaymentList()
    } else {
      this.formdata = this.detailObj
      this.detailList = this.detailObj.lading_bill_list
    }
  },
  methods: {
    getStrLength,
    checkLength(rule, value, callback) {
      if (value && this.getStrLength(value) > 36) {
        callback(new Error('输入长度不超过36个字符'))
      } else {
        callback()
      }
    },
    //! 清空校验
    handleClearCheck() {
      this.$refs['formdata'].clearValidate()
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'paid_account' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.paid_account = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'paid_type' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.paid_type = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'currency' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.currency = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'payment_form_type' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.payment_typelist = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    getBankinfo() {
      GetOrgBankAccountList({
        corporation_type: 1,
        business_cust_id: this.formdata.provider_id,
        biz_customer_id: this.formdata.biz_customer_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.company_fund = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getPaymentList() {
      RequestPaymentForm({
        payment_type: '4',
        business_nos: this.business_no.join(',')
      }).then(res => {
        if (res.data.res_status_code == 0) {
          if (res.data.res_content.company_fund_id == 0) {
            res.data.res_content.company_fund_id = ''
          }
          this.formdata = res.data.res_content
          this.detailList = res.data.res_content.detail_list
          this.setPayType(res.data.res_content)
          this.getCurrencyRate()
          if (this.operationType == 'edit') {
            this.detailList.push({
              business_id: ''
            })
          }
          this.getBankinfo()
          this.$nextTick(() => {
            this.handleClearCheck() // 去掉校验
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    setPayType(params) {
      const { lading_fee_type, paid_account, currency_code, swift_code } = params
      // Set default value
      this.$set(this.formdata, 'paid_type', '')
      this.canEdit = false // By default, cannot edit

      const typeMapping = {
        '5': { paid_type: '6', canEdit: true },
        '002': { paid_type: '1', canEdit: true },
        '011': { paid_type: '1', canEdit: true },
        'nonCNY': { paid_type: '5', canEdit: true },
        'swift': { paid_type: '5', canEdit: true },
        'default': { paid_type: '4', canEdit: false }
      }

      let condition = 'default'
      if (lading_fee_type === '5') {
        condition = '5'
      } else if (paid_account === '002' || paid_account === '011') {
        condition = paid_account
      } else if (currency_code !== 'CNY') {
        condition = 'nonCNY'
      } else if (swift_code) {
        condition = 'swift'
      }

      this.$set(this.formdata, 'paid_type', typeMapping[condition].paid_type)
      this.canEdit = typeMapping[condition].canEdit

      // Checks for currency_code and swift_code

      // If no conditions are met, set paid_type to a default or leave as it is
    },

    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.create_time_start = this.listQuery.time1[0]
        listQuery.create_time_end = this.listQuery.time1[0]
      } else {
        listQuery.create_time_start = ''
        listQuery.create_time_end = ''
      }
      const ignore_lading_ids = []
      const detail_list = Object.assign([], this.detailList)
      detail_list.pop()
      detail_list.forEach(element => {
        ignore_lading_ids.push(element.id)
      })
      listQuery.ignore_lading_ids = ignore_lading_ids.join(',')
      GetLadingBillList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 多选
    handleSelectionChange(val) {
      this.multilpeSelection = val
      if (val.length) {
        val.forEach(row => {
          if (this.$refs.table) this.$refs.table.toggleRowSelection(row, true)
        })
      } else {
        if (this.$refs.table) this.$refs.table.clearSelection()
      }
    },
    getRowKeys(row) {
      return row.id
    },
    changeFile(i) {
      this.formdata.invoice_img_url = i
    },
    changeFileName(i) {
      this.formdata.invoice_img_name = i
    },

    handleDelete(i, item) {
      this.detailList.splice(i, 1)
      this.changeAmount() //! 计算从里面带出来的更新付款金额
      this.changeFlag()
    },
    changeAmount() {
      let amount = 0
      this.detailList.forEach(element => {
        if (element.request_amount) { amount = (Number(amount) + Number(element.request_amount)).toFixed(2) }
      })
      this.$set(this.formdata, 'payable_amount', amount)
      this.changeFlag()
    },
    openModel() {
      this.dialogTableVisible = true
      this.$set(
        this.listQuery,
        'logistics_company_cust_id',
        this.formdata.provider_id
      )
      this.$set(this.listQuery, 'currency_code', this.formdata.currency_code)
      // this.handleSelectionChange(this.detailList);
      this.getList()
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 选择源单 关闭弹框
    submitLadingBill() {
      this.detailList.pop()
      this.multilpeSelection.forEach(element => {
        const obj = {}
        obj.business_no = element.lading_bill_no
        obj.payment_type = '4'
        obj.provider_name = element.logistics_company
        obj.currency_code = element.currency_code
        obj.business_amount = element.actual_total_trans_fee
        obj.tax_amount = element.tax_amount
        obj.unpaid_amount = element.unpaid_amount
        obj.paid_amount = element.paid_amount
        obj.request_amount = element.request_amount
        obj.business_id = element.id
        obj.id = element.id
        obj.order_type = element.order_type
        this.detailList.push(obj)
      })
      this.detailList.push({
        business_id: ''
      })
      if (this.isAgainAdd) {
        this.handleSelectionChange([])
        this.getList()
      } else {
        this.handleSelectionChange([])
        this.dialogTableVisible = false
      }
      this.changeAmount() //! 计算从里面带出来的更新付款金额
      this.changeFlag()
    },
    submitSave(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          const detail_list = Object.assign([], this.detailList)
          detail_list.pop()
          formdata.detail_list = detail_list
          formdata.is_payment = '0'
          SavePaymentRequest4Lading(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '提交成功'
              })
              this.Flag = false
              this.$emit('closeDialog')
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
    // 选择币种引起汇率计算
    getCurrencyRate() {
      if (!this.formdata.currency_code) {
        return
      }
      GetCurrencyRateByCode({
        currency_code: this.formdata.currency_code
      }).then(res => {
        if (res.data.res_status_code == 0) {
          const rate = res.data.res_content
          this.$set(this.formdata, 'currency_rate', rate) // 汇率
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['business_amount'] = data.map(item =>
        Number(item['business_amount'])
      )
      values['paid_amount'] = data.map(item => Number(item['paid_amount']))
      values['unpaid_amount'] = data.map(item => Number(item['unpaid_amount']))
      values['request_amount'] = data.map(item =>
        Number(item['request_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          case 'business_amount':
            sums[index] = this.sum(values['business_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'paid_amount':
            sums[index] = this.sum(values['paid_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'unpaid_amount':
            sums[index] = this.sum(values['unpaid_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'request_amount':
            sums[index] = this.sum(values['request_amount'])
            sums[index] = this.amountFormat(sums[index])
            break

          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    changeFlag() {
      if (!this.Flag) this.Flag = true
    },
    changeCompany() {
      if (!this.Flag) this.Flag = true
      this.setPayType(this.formdata)
    },
    changeSKAccount() {
      const { company_fund_id } = this.formdata
      this.company_fund.forEach(item => {
        if (item.id === company_fund_id) {
          this.$set(this.formdata, 'swift_code', item.swift_code)
        }
      })
      this.setPayType(this.formdata)
    },
    amountFormat,
    parseTime
  }
}
</script>

<style scoped>
.selectFee1 >>> .el-input__inner {
  color: #fff;
  background: #d08651;
}
.selectFee2 >>> .el-input__inner {
  color: #fff;
  background: #bc5d9d;
}
.selectFee3 >>> .el-input__inner {
  color: #fff;
  background: #6157c1;
}
.selectFee4 >>> .el-input__inner {
  color: #fff;
  background: #7691c9;
}
.selectFee5 >>> .el-input__inner {
  color: #fff;
  background: #a2cbcb;
}
.selectFee6 >>> .el-input__inner {
  color: #fff;
  background: #7e59b9;
}
.feeSpan {
  padding: 0 10px;
}
.paymentRequest {
  position: relative;
}
.payIcon {
  position: absolute;
  width: 60px;
  height: 60px;
  left: 120px;
  top: -50px;
}
</style>
