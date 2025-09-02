
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formData"
      :is-custom-back-path="true"
      :module-prop="module"
      :doc-model-prop="docModel"
      custom-back-path="/finance/CreditApplyList"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formTopLeftBtnSlots">
        <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="returnPage">返回</el-button>
        <tag
          v-if="operation_type === 'view' "
          :scene="changeType()[1]"
        >{{ changeType()[0] }}</tag
        >
        <span
          v-if="operation_type != 'view' "
          class="statusColor"
        >编辑中</span
        >
        <el-button
          v-if="
            operation_type === 'view' &&
              (+formData.status === 0 )
          "
          class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
          type="primary"
          @click="editForm"
        >编辑</el-button
        >
        <el-button
          v-if="
            operation_type === 'view' &&
              +formData.status === 0
          "
          :loading="checkLoading"
          class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
          type="primary"
          @click="onSubmitCheck"
        >提交审批</el-button
        >
        <el-button
          v-if="operation_type != 'view'"
          :loading="
          submitLoading"
          size="mini"
          type="primary"
          class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
          @click="handleSubmit()"
        >保存</el-button
        >
        <el-button
          v-if="operation_type != 'view'"
          :loading="submitReviewLoading"
          class="
                  filter-item
                  save-btn
                  has-icon-btn
                  primary-btn"
          type="primary"
          size="mini"
          @click="onSaveAndSubmitCheck"
        >保存并提交审批</el-button
        >
      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :model="formData" :rules="rules" :disabled="operation_type==='view'" label-width="140px">
          <el-row>
            <el-col :span="8">
              <el-form-item label="申请人" class="is-required">
                <el-input :value="formData.create_user_name||userinfo.user_name" disabled/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="16">
              <el-form-item label="主体公司" prop="arrOrg">
                <el-select
                  v-trim
                  v-model="formData.arrOrg"
                  filterable
                  multiple
                  placeholder="请选择主体公司"
                  style="width: 100%;"
                >
                  <el-option v-for="item in ProvidercompanyList" :key="item.value" :label="item.describe" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="客户主体" prop="company_id">
                <el-select
                  v-trim
                  v-model="formData.company_id"
                  :remote-method="remoteCompany"
                  filterable
                  remote
                  placeholder="请选择客户主体"
                  style="width: 100%;"
                  @change="changeCompany">
                  <el-option v-for="item in companyList" :key="item.id" :label="item.name" :value="item.id"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="法定代表人" prop="juridical_person">
                <el-input v-model="formData.juridical_person" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row v-if="formData.name_type===1">
            <el-col :span="8">
              <el-form-item
                :rules="formData.name_type===1?[
                  { required: true, validator: validateId, trigger: 'blur' },

                ]:[]"
                label="身份证号"
                prop="idcard">
                <el-input v-model="formData.idcard" />
              </el-form-item>
            </el-col>

          </el-row>

          <el-row>
            <el-col :span="8">
              <el-form-item label="实际控人" prop="actual_controller">
                <el-input v-model="formData.actual_controller" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="注册资本" prop="registered_capital">
                <el-input-number
                  v-trim
                  :controls="false"
                  :min="0"
                  v-model="formData.registered_capital"
                  class="text-left"
                  style="width:100%"/>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="8">
              <el-form-item label="授信金额" prop="amount">
                <el-input-number
                  v-trim
                  :controls="false"
                  :min="0"
                  v-model="formData.amount"
                  class="text-left"
                  style="width:100%"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="币种" prop="currency">
                <el-select v-model="formData.currency" placeholder="请选择" style="width:100%">
                  <el-option
                    v-for="item in baseInfo.currency"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"/>
                </el-select>

              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="16">
              <el-form-item label="关联店铺">
                <el-select
                  v-trim
                  v-model="formData.shop_no"
                  :remote-method="remoteShop"
                  filterable
                  remote
                  placeholder="请选择关联店铺"
                  style="width: 100%;"
                  @change="changeShop">
                  <el-option v-for="item in shopList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="16">
              <el-form-item label="授信有效期" prop="creditDate">
                <el-date-picker
                  v-model="formData.creditDate"
                  clearable
                  value-format="yyyy-MM-dd"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">

              <el-form-item prop="accounting_period_type">
                <template slot="label">
                  <span>账期</span>
                  <el-tooltip
                    placement="top">
                    <div slot="content">月结方式发货口径：<br/>
                      本月内所有发货的订单，次月要求完成回款<br/>月结方式到票口径：<br/>
                      本月内所有到票的订单，次月要求完成回款（发货到开票的环节，不做约束）<br/>
                      单笔方式发货口径：<br/>每笔订单按发货时间开始计算回款账期，账期按未回款且发货最早的订单来算 <br/>
                      单笔方式到票口径：<br/>
                      每笔订单按到票时间开始计算回款账期，账期按未回款且到票最早的订单来算
                    </div>
                    <i class="el-icon-question"></i>
                  </el-tooltip>
                </template>
                <el-select
                  v-trim
                  v-model="formData.accounting_period_type"
                  filterable
                  placeholder="请选择账期类型"
                  style="width:100%"
                >
                  <el-option v-for="item in baseInfo.accounting_period_type" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>

              </el-form-item>

            </el-col>
            <el-col :span="4" class="special-item">
              <el-form-item
                :rules="arrSingleType.includes(formData.accounting_period_type)?[
                  { required: true, message: '请输入天数', trigger: 'blur' },

                ]:[]"
                label="账期天"
                prop="accounting_period_day">
                <el-input-number
                  v-trim
                  :controls="false"
                  :min="0"
                  v-model="formData.accounting_period_day"
                  class="text-left"
                  placeholder="请输入"
                  style="width:100%"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :span="4" class="special-item day_type">
              <el-form-item
                :rules="arrSingleType.includes(formData.accounting_period_type)?[
                  { required: true, message: '请选择', trigger: 'blur' },

                ]:[]"
                label="账期天类型"
                prop="accounting_period_day_type">
                <el-select
                  v-model="formData.accounting_period_day_type"

                  placeholder="请选择"
                  style="width:100%">
                  <el-option
                    v-for="item in baseInfo.accounting_period_day_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"/>
                </el-select>
              </el-form-item>

            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="历史应收账款" prop="historical_accounts_receivable">
                <el-input-number
                  v-trim
                  :controls="false"
                  v-model="formData.historical_accounts_receivable"
                  class="text-left"
                  style="width:100%"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="逾期应收账款" prop="overdue_accounts_receivable">
                <el-input-number
                  v-trim
                  :controls="false"
                  :min="0"
                  v-model="formData.overdue_accounts_receivable"
                  class="text-left"
                  style="width:100%"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="16">
              <el-form-item label="备注" prop="remark">
                <el-input v-trim v-model="formData.remark" :rows="3" type="textarea" maxlength="500" show-word-limit placeholder="请填写备注" clearable />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="16">
              <el-form-item label="附件上传" class="upload-item">
                <UploadFile
                  id="logo"
                  :is-allow="operation_type!=='view'"
                  :files="formData.appendixList"
                  :accepted-files="'.jpg,.gif,.png,.pdf,.doc'"
                  :max-files="9999"
                  :version="2"
                  @changeFileList="changeFiles"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </commonpage>
  </div>
</template>

<script>
import '@/styles/purchaseSettlement/index.scss'
import waves from '@/directive/waves' // Waves directive
import CommonPage from '@/views/commonPage/commonForm'
import FormApis from '@/api/commonPage/commonForm.js'
import {
  GetProvidercompany, GetFXOrderList
} from '@/api/financeChapter2'
import lowCodeApiList from '@/api/commonPage/commonList'
import { mapGetters } from 'vuex'
import {
  GetBaseData, GetBaseDataInt
} from '@/api/common'
import { deepClone } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'CreditApplyDetail',
  components: {
    CommonPage,
    UploadFile
  },
  directives: { waves },
  data() {
    var validateId = (rule, value, callback) => {
      const reg = /(^\d{8}(0\d|10|11|12)([0-2]\d|30|31)\d{3}$)|(^\d{6}(18|19|20)\d{2}(0\d|10|11|12)([0-2]\d|30|31)\d{3}(\d|X|x)$)/g
      if (value === '') {
        callback(new Error('请输入身份证号'))
      } else if (!reg.test(value)) {
        callback(new Error('请输入正确的身份证号'))
      } else {
        callback()
      }
    }
    return {
      validateId,
      BASE_CDN_API: process.env.BASE_CDN_API,
      operation_type: 'view',
      formData: {
        status: 0,
        creditDate: null,
        idcard: null,
        juridical_person: null,
        accounting_period_type: null,
        arrOrg: [],
        currency: '',
        fileAdress: process.env.BASE_CDN_API,
        appendixList: [],
        accounting_period_day: null,
        accounting_period_day_type: null
      },
      docModel: 'QuotaApplication',
      module: 'nc',
      queryName: 'QuotaApplication',
      loading: false,
      baseInfo: {},
      periodDayType: '',
      nameType: null,
      shopList: [],
      periodDayTypeOptions: [{
        value: '1',
        label: '自然日'
      }, {
        value: '2',
        label: '工作日'
      }],
      arrSingleType: [3, 5],
      ProvidercompanyList: [], // 主体公司
      companyList: [], // 客户主体
      rules: {
        user_name: [{ required: true, message: '请填写用户名称', trigger: 'blur' }],
        juridical_person: [{ required: true, message: '请填写法定代表人', trigger: 'blur' }],
        company_id: [{ required: true, message: '请填写客户主体', trigger: 'blur' }],
        arrOrg: [{ required: true, message: '请填写主体公司', trigger: 'blur' }],
        actual_controller: [{ required: true, message: '请填写实际控人', trigger: 'blur' }],
        registered_capital: [{ required: true, message: '请填写注册资本', trigger: 'blur' }],
        amount: [{ required: true, message: '请填写授信金额', trigger: 'blur' }],
        currency: [{ required: true, message: '请选择币种', trigger: 'blur' }],
        creditDate: [{ required: true, message: '请填写授信有效期', trigger: 'blur' }],
        accounting_period_type: [{ required: true, message: '请选择账期', trigger: 'blur' }],
        overdue_accounts_receivable: [{ required: true, message: '请输入逾期应收账款', trigger: 'blur' }],
        historical_accounts_receivable: [{ required: true, message: '请输入历史应收账款', trigger: 'blur' }]

      },
      checkLoading: false,
      submitLoading: false,
      submitReviewLoading: false

    }
  },
  computed: {
    ...mapGetters(['userinfo'])
  },
  async  created() {
    const { type, master_id, renewal } = this.$route.query
    if (Number(type) === 1) {
      this.operation_type = 'edit'
    }
    await this.getBaseInfo()
    if (renewal) {
      this.operation_type = 'edit'
      if (master_id) {
        this.getCreditDetail()
        this.getOverdueAccounts()
      }
    }
  },

  methods: {
    changeFiles(i) {
      this.formData.appendixList = i
    },
    getDocumentByIdData(data) {
      if (data) {
        this.loading = true
        // this.$set(this, 'formData', Object.assign(this.formData, data.formValue))
        this.formData = { ...this.formData, ... data.formValue }
        this.formatData()
        this.$nextTick(() => {
          this.loading = !this.formData.id
          this.checkLoading = false
          this.revokeLoading = false
          this.operateLoading = false
          this.submitLoading = false
        })
      }
    },

    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formData)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    },

    // 保存
    handleSubmit() {
      Promise.all([this.slotsFormValidate()]).then((res) => {
        this.formatFormData()
        this.slotsformdata = deepClone(this.formData)
        const formInstance = this.$refs['commonPage']
        this.submitLoading = true
        formInstance.onSubmit({
          successFn: this.callback
        })
      }).catch(err => {
        console.log('err', err)
        return err
      })
    },
    callback() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/finance/CreditApplyList',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
      return
    },
    formatAccountingName() {
      const objType = this.baseInfo.accounting_period_type.find(item => this.formData.accounting_period_type === item.value) || {}
      const objDayType = this.baseInfo.accounting_period_day_type.find(item => this.formData.accounting_period_day_type === item.value)
      console.log(111, this.formData.accounting_period_type, this.arrSingleType)
      if (!this.arrSingleType.includes(this.formData.accounting_period_type)) {
        this.formData.accounting_period_type_name = objType.name
      } else {
        this.formData.accounting_period_type_name = `${objType.name}${this.formData.accounting_period_day >= 0 ? this.formData.accounting_period_day : ''}${objDayType ? objDayType.name : ''} `
      }
    },
    onSaveAndSubmitCheck() {
      Promise.all([this.slotsFormValidate()]).then((res) => {
        this.formData.Action = 1
        this.formatAccountingName()
        this.formatFormData('submit')
        this.slotsformdata = deepClone(this.formData)
        const formInstance = this.$refs['commonPage']
        this.submitReviewLoading = true
        formInstance.onSubmit({
          successFn: this.callback
        })
      }).catch(err => {
        console.log('err', err)
        return err
      })
    },
    onSubmitCheck() {
      Promise.all([this.slotsFormValidate()]).then((res) => {
        this.formatAccountingName()
        this.formatFormData()
        this.formData.Action = 1
        this.slotsformdata = deepClone(this.formData)
        const formInstance = this.$refs['commonPage']
        this.checkLoading = true
        formInstance.onSubmit({
          successFn: this.callback
        })
      }).catch(err => {
        console.log('err', err)
        return err
      })
    },
    // 获取历史应收账款
    getHistoricalAccounts() {
      const queryParams = {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        IsExamine: 0,
        modular_key: 'fx_manual_order_apply',
        client_order: '',
        company_id: this.formData.company_id,
        settlement_type: 1,
        trade_statusList: '30,40,50,60'
      } // 搜索条件
      GetFXOrderList(queryParams).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.sum_data = response.data.res_content.sum_data
          const count = response.data.res_content.sum_data.un_received_amount_total
          this.$set(this.formData, 'historical_accounts_receivable', count)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 店铺远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteShop(query) {
      if (query) {
        this.GetShopList(query)
      } else {
        this.shopList = []
      }
    },
    GetShopList(query) {
      let params = {}
      params = Object.assign({}, {
        docModel: 'DropDownList',
        queryName: 'shop_tbl',
        query: {
          'name': query
        },
        'page_size': 50,
        'page_no': 1
      })
      const paramsData = {
        module: 'nc',
        params: { ...params }
      }
      lowCodeApiList.GetList({
        ...paramsData }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeCompany() {
      this.getHistoricalAccounts()
      const arr = this.companyList.filter(item => item.id === this.formData.company_id)
      if (arr) {
        const obj = arr[0]
        this.formData.archive_code = obj.code
        this.formData.archive_name = obj.name
        this.formData.juridical_person = obj.legal_person_name
        this.$set(this.formData, 'idcard', obj.legal_person_id_card)
        this.formData.name_type = obj.name_type
      }
    },
    changeShop() {
      const arr = this.shopList.filter(item => item.value === this.formData.shop_no)
      if (arr) {
        const obj = arr[0]
        this.formData.shop_name = obj.name
      }
    },
    /**
     * @description: 公司远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyList(query)
      } else {
        this.companyList = []
      }
    },
    GetCompanyList(query) {
      let params = {}
      params = Object.assign({}, {
        docModel: 'DropDownList',
        queryName: 'erpa_company_archive',
        query: {
          'name': query
        },
        page_size: 50,
        page_no: 1
      })
      const paramsData = {
        module: 'nc',
        params: { ...params }
      }
      lowCodeApiList.GetList({
        ...paramsData }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.companyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getBaseInfo() {
      const codetype = 'quota_shop_tbl,currency'
      GetProvidercompany().then((response) => {
        if (response.data.res_status_code === '0') {
          this.ProvidercompanyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseData({
        codetypes:
        codetype
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = { ...this.baseInfo, ... response.data.res_content }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataInt({
        codetypes:
          'accounting_period_day_type,accounting_period_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = { ...this.baseInfo, ... response.data.res_content }
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    formatData(type) {
      if (type !== 'credit') {
        this.formData.creditDate = [this.formData.start_time, this.formData.end_time]
      }
      this.$nextTick(() => {
        this.$set(this.formData, 'arrOrg', this.formData.org_code.split(','))
      })
      this.remoteShop(this.formData.shop_name)
      this.remoteCompany(this.formData.archive_name)
      if (this.$route.query.master_id && this.formData.company_id) {
        this.getHistoricalAccounts()
      }
    },
    getCreditDetail() {
      const queryData = {
        'docModel': 'Quota',
        'queryName': 'Quota',
        'id': this.$route.query.master_id
      }
      const params = {
        module: 'nc',
        params: { ...queryData }
      }
      this.detailLoading = true
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.formData = { ...this.formData, ...res.data.res_content.info }
          this.formData.id = 0
          this.formData.status = 0
          this.formatData('credit')
        } else {
          this.detailLoading = false
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取逾期
    getOverdueAccounts() {
      const queryData = {
        'docModel': 'QuotaLate',
        'queryName': 'QuotaLateAmount',
        'id': this.$route.query.master_id
      }
      const params = {
        module: 'nc',
        params: { ...queryData }
      }
      this.detailLoading = true
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.formData.overdue_accounts_receivable = res.data.res_content.info.amount_payable
        } else {
          this.detailLoading = false
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    formatFormData(type) {
      if (this.formData.creditDate && this.formData.creditDate.length > 0) {
        this.formData.start_time = this.formData.creditDate[0]
        this.formData.end_time = this.formData.creditDate[1]
      }
      this.formData.org_code = this.formData.arrOrg.join(',')
      if (type === 'submit') {
        const arrOrgList = this.ProvidercompanyList.filter(item => this.formData.arrOrg.includes(item.value))
        const org_name = arrOrgList.map(item => item.describe)
        this.formData.org_name = org_name.join(',')
      }
    },
    changeType() {
      const returnVal = []
      const status_name = this.formData.status_name || '草稿'
      const status_style = this.formData.status_style || 'start'
      returnVal.push(status_name)
      returnVal.push(status_style)
      return returnVal
    },
    editForm() {
      this.operation_type = 'edit'
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    returnPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'creditApplyList',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    }
  }
}

</script>
<style lang="scss" scoped>
.special-item{
  padding-right:0 !important
  ::v-deep .el-form-item {
    label{
      display:none
    }
    .el-form-item__content{
      margin-left:0 !important
    }
  }
}
.day_type{
  padding-right:0 !important
}
.statusColor {
            color: #FF9501
          }
</style>
