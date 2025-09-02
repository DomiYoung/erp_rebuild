<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/platformRecharge/CelebTempInvoiceSettlementModule"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="120px"
          class="form"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="结算单号" prop="settlement_no">
                <el-input
                  v-model.trim="formdata.settlement_no"
                  disabled
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单据状态" prop="status">
                <el-select
                  v-model="formdata.status"
                  filterable
                  disabled
                  clearable
                  placeholder="草稿"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_platform_settlement_status"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="部门" prop="department_id">
                <el-select
                  v-model="formdata.department_id"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in departmentList"
                    :key="+item.id"
                    :label="item.name"
                    :value="+item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单据类型" prop="order_type">
                <el-select
                  v-model="formdata.order_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                  @change="changePlatformHandle"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_platform_settlement_order_type"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="供应商" prop="provider_id">
                <ChooseMain
                  :nc-id.sync="formdata.provider_id"
                  :is-need-filter="true"
                  :is-check-link="false"
                  :nc-name.sync="formdata.provider_name"
                  @select="provideNoSelectHandle"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="币种" prop="currency">
                <el-select
                  v-model="formdata.currency"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  @change="changeOfConditionsHandle"
                >
                  <el-option
                    v-for="item in baseInfo.currency"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="付款公司" prop="payment_company_id">
                <el-select
                  ref="document"
                  v-model="formdata.payment_company_id"
                  :remote-method="remoteCompany"
                  remote
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  placeholder="请选择"
                  filterable
                  @change="companyHandle"
                >
                  <el-option
                    v-for="item in subjectOrCustomersList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  type="textarea"
                  placeholder="请填写备注，不超过500个字符"
                  maxlength="500"
                  clearable
                  autosize
                  show-word-limit
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <h4>结算明细信息</h4>
        <el-row v-if="flagType !== 3" class="mg_bom_10">
          <el-col :span="14">
            <el-button
              v-waves
              :disabled="!multipleSelection.length"
              class="filter-item"
              round
              type="default"
              icon="el-icon-close"
              @click="handleRemove(multipleSelection,'SettlementTempDetailList','1')"
            >删除
              <span
                v-if="multipleSelection.length"
              >( {{ multipleSelection.length }} )</span>
            </el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocumentsHandle()"
            >引用明细</el-button>
          </el-col>
        </el-row>
        <el-form
          ref="tableSlots"
          :model="formdata"
          :show-message="false"
          :rules="rules"
          label-width="0px"
        >
          <CommonTable
            ref="table"
            :height="200"
            :list="formdata.SettlementTempDetailList"
            :total="0"
            :list-loading="listLoading1"
            :selection="flagType !== 3"
            field-conf-method="Jinjia.CELEB.API.GetCelebSettlementDetailPageList.PageList"
            @getSelectionData="getSelectionData"
          >
            <!-- 本次开票金额 -->
            <template slot="apply_invoice_amount" slot-scope="scope">
              <span v-if="flagType === 3">{{
                amountFormat(scope.row.apply_invoice_amount)
              }}</span>
              <el-form-item
                v-else
                :prop="'SettlementTempDetailList.' + scope.index + '.apply_invoice_amount'"
                :rules="rules.apply_invoice_amount"
              >
                <el-input-number
                  v-model="scope.row.apply_invoice_amount"
                  v-trim
                  :precision="2"
                  :controls="false"
                  class="text-right w100"
                  size="mini"
                  @focus="focus($event)"
                  @change="inputHandle(scope.row)"
                />
              </el-form-item>
            </template>
          </CommonTable>
          <!-- 税务发票明细 -->
          <h4>税务发票明细</h4>
          <el-row v-if="flagType !== 3" class="mg_bom_10">
            <el-col :span="14">
              <el-button
                v-waves
                :disabled="!multipleSelectionInvoice.length"
                class="filter-item"
                round
                type="default"
                icon="el-icon-close"
                @click="handleRemove(multipleSelectionInvoice,'SettlementInvoiceDetailList','2')"
              >删除
                <span
                  v-if="multipleSelectionInvoice.length"
                >( {{ multipleSelectionInvoice.length }} )</span>
              </el-button>
              <el-button
                v-waves
                class="filter-item hasIcon-btn"
                round
                type="default"
                icon="el-icon-plus"
                @click="uploadInvoiceHandle"
              >上传发票</el-button>
              <el-button
                v-waves
                class="filter-item hasIcon-btn"
                round
                type="default"
                @click="automaticallyVerifyInvoicesHandle"
              >自动核销发票</el-button>
            </el-col>
          </el-row>
          <CommonTable
            ref="table"
            :height="200"
            :list="formdata.SettlementInvoiceDetailList"
            :total="0"
            :list-loading="listLoading2"
            :selection="flagType !== 3"
            field-conf-method="Jinjia.CELEB.API.GetCelebSettlementInvoiceDetailPageList.PageList"
            @getSelectionData="getSelectionInvoiceData"
          />
        </el-form>
        <!-- 发票税额展示 -->
        <div v-if="formdata.SettlementInvoiceDetailList || formdata.SettlementInvoiceDetailList" class="InvoiceTaxCalculation flex_column_start">

          <div v-for="(item,index) in invoiceTaxCalculation" :key="index" class="flex_start_center fz-13">
            <div class="writing">{{ item.name }}</div>
            <div v-for="(val,idx) in item.list" :key="idx" class="flex">
              <div class="flex ml_05">
                <div class="mt_10 fz-13 color7f">{{ val.name }}</div>
                <div class="fz-13 orangeColor ml_05">{{ number_format(val.value) }}</div>
              </div>
              <div v-if="idx === 0" class="mt_10 ml_05 mr_05">
                <span> - </span>
              </div>
              <div v-if="idx === 1" class="mt_10 ml_05 mr_05">
                <span> = </span>
              </div>
            </div>
          </div>
        </div>
      </template>
    </CommonPage>
    <!-- 选择系统账户 -->
    <ReferenceDocuments
      ref="ReferenceDocuments"
      @select="selectHandle"
    />
    <!-- 上传 -->
    <UploadInvoice
      ref="UploadInvoice"
      @submitFile="submitFile"
    />
    <!-- kol机构型弹框 -->
    <MultipleSelectPop
      ref="MultipleSelectPop"
      :dialog-title="'选择机构型明细'"
      :search-fields="searchFields"
      :api-config="apiConfig"
      :base-data-types="baseDataTypes"
      :initial-query="initialQuery"
      @select="selectHandle"
    />
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import { amountFormat, deepClone, number_format } from '@/utils/index'
import ChooseMain from '@/components/ChooseMain' // 客商
import Api from '@/api/platformRecharge/index'
import { debounce } from 'lodash'
import ReferenceDocuments from './component/ReferenceDocuments'
import UploadInvoice from './component/UploadInvoice'
import commonMixin from '@/utils/mixins/commonMixin.js'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'

export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    ChooseMain,
    ReferenceDocuments,
    UploadInvoice,
    MultipleSelectPop
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        order_type: 0,
        payment_company_id: '',
        currency: 'CNY',
        currency_name: '人民币',
        SettlementTempDetailList: [],
        SettlementInvoiceDetailList: [],
        DeleteSettlementInvoiceDetailIdList: [],
        DeleteSettlementDetailIdList: []
      },
      multipleSelection: [],
      multipleSelectionInvoice: [],
      subjectOrCustomersList: [],
      departmentList: [],
      rules: {
        department_id: [
          {
            required: true,
            message: '请选择部门',
            trigger: ['blur', 'change']
          }
        ],
        order_type: [
          {
            required: true,
            message: '请选择单据类型',
            trigger: ['blur', 'change']
          }
        ],
        provider_id: [
          {
            required: true,
            message: '请选择供应商',
            trigger: ['blur', 'change']
          }
        ],
        currency: [
          {
            required: true,
            message: '请选择币种',
            trigger: ['blur', 'change']
          }
        ],
        payment_company_id: [
          {
            required: true,
            message: '请选择付款公司',
            trigger: ['blur', 'change']
          }
        ],
        apply_invoice_amount: [
          {
            required: true,
            message: '请输入本次开票金额',
            trigger: ['blur', 'change']
          }
        ]
      },
      module: 'celeb',
      docModel: 'CelebTempInvoiceSettlementModule',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading1: false,
      listLoading2: false,
      total: 0,
      provider_id_before: '',
      provider_name_before: '',
      payment_company_id_before: '',
      currency_before: '',
      deleteIds: [], // 明细列表删除i
      type: '',
      invoiceTaxCalculation: [],
      searchFields: [
        { prop: 'brand_code', label: '品牌', type: 'select', remote: true, remoteMethod: 'GetBrandListForRemote', remoteList: 'brandList' },
        { prop: 'esTrxNum', label: '入库单号', type: 'input', remote: false, disabled: false },
        { prop: 'nick_name', label: '红人平台昵称', type: 'input', remote: false, disabled: false },
        { prop: 'work_no', label: '推广单号', type: 'input', remote: false, disabled: false },
        { prop: 'create_user_name', label: '创建人', type: 'input', remote: false, disabled: false }
      ],
      apiConfig: {
        docModel: 'CelebTempInvoiceSettlementModule',
        queryName: 'GetCelebSettlementKolDetailReferencePageList'
      },
      baseDataTypes: 'PriceStatusEnum',
      initialQuery: {},
      temp_detail_ids: [] // 用于存储temp_detail_id数组
    }
  },
  watch: {
    // 监听付款公司id变化，变化后将之前的值赋给payment_company_id_before
    'formdata.payment_company_id': {
      handler(newVal, oldVal) {
        this.payment_company_id_before = oldVal
      },
      immediate: true
    },
    // 监听货币变化
    'formdata.currency': {
      handler(newVal, oldVal) {
        this.currency_before = oldVal
      },
      immediate: true
    },
    // 监听结算明细数据变化
    'formdata.SettlementTempDetailList': {
      handler(newVal, oldVal) {
        newVal && this.invoiceTaxCalculationHandle()
      },
      deep: true
    },
    // 监听税务发票明细数据变化
    'formdata.SettlementInvoiceDetailList': {
      handler(newVal, oldVal) {
        newVal && this.invoiceTaxCalculationHandle()
      },
      deep: true
    }
  },
  created() {
    this.getInfo()
    this.invoiceDataHandle()
  },
  methods: {
    amountFormat,
    deepClone,
    number_format,

    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    // 税务发票明细多选
    getSelectionInvoiceData(data) {
      this.multipleSelectionInvoice = data
    },

    /**
     * @description: 明细表格处理
     * @param {type}row：当前行数据
     */
    inputHandle(row) {
      const { apply_invoice_amount, not_invoiced_amount } = row
      // 当not_invoiced_amount为正数时，apply_invoice_amount不能大于not_invoiced_amount
      // 当not_invoiced_amount为负数时，apply_invoice_amount不能小于not_invoiced_amount
      if (apply_invoice_amount < 0) {
        if (apply_invoice_amount < not_invoiced_amount) {
          row.apply_invoice_amount = ''
          return this.$message.error('本次开票金额不能小于未开票金额')
        }
      } else {
        if (apply_invoice_amount > not_invoiced_amount) {
          row.apply_invoice_amount = ''
          return this.$message.error('本次开票金额不能大于未开票金额')
        }
      }
    },

    // 币种切换
    changeOfConditionsHandle(val) {
      this.detailListClear(
        val,
        '货币',
        'currency',
        'currency_before'
      )
    },

    // 单据类型切换，二次提示，清空掉结算明细，税务发票
    changePlatformHandle() {
      // 如果明细没有数据，不提示
      const { SettlementTempDetailList, SettlementInvoiceDetailList } = this.formdata
      if (SettlementTempDetailList.length === 0 && SettlementInvoiceDetailList.length === 0) {
        return
      }
      this.$confirm('更改单据类型后会清空现有的结算明细和税务发票，是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.deleteldHandle()
          this.$set(this.formdata, 'SettlementTempDetailList', [])
          this.$set(this.formdata, 'SettlementInvoiceDetailList', [])
          this.invoiceDataHandle()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
        .finally(() => {
          this.$refs.document.blur()
        })
    },
    /**
     * @description: 选择付款公司后的数据处理
     * @param {type}
     * @return {type}
     */
    companyHandle(val) {
      const findItem = this.subjectOrCustomersList.find(
        (item) => item.id === this.formdata.payment_company_id
      )
      // 获取公司名
      if (findItem) {
        this.formdata.payment_company_name = findItem.name
      }
      // 记录当前选择付款公司数据，提醒弹框取消后需要复原原数据
      this.detailListClear(
        val,
        '付款公司',
        'payment_company_id',
        'payment_company_id_before'
      )
    },

    /**
     * @description: 选择供应商后的数据处理
     * @param {type}
     * @return {type}
     */
    provideNoSelectHandle() {
      const { provider_id, provider_name } = this.formdata
      // 记录当前选择供应商数据，提醒弹框取消后需要复原原数据
      this.$set(this, 'provider_id_before', provider_id)
      this.$set(this, 'provider_name_before', provider_name)
      this.detailListClear(
        null,
        '供应商',
        'provider_id',
        'provider_id_before',
        'provider_name',
        'provider_name_before'
      )
    },

    /**
     * @description:  单据类型切换清空明细
     * @param {type} val：当前值; title:提醒标题; key:字段编码, key_before:旧字段编码, key_name:字段名, key_name_before:旧字段名
     * @return {type}
     */
    detailListClear(val, title, key, key_before, key_name, key_name_before) {
      const { SettlementTempDetailList, SettlementInvoiceDetailList } = this.formdata
      if (SettlementTempDetailList.length === 0 && SettlementInvoiceDetailList.length === 0) return
      this.$confirm(`您更改${title}后会清空现有的明细列表，是否继续`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then((done) => {
          // 获取删除ids
          this.deleteldHandle()
          if (val) {
            this.$set(this, key_before, val)
          } else {
            this.$set(this, key_before, this.formdata[key])
            this.$set(this, key_name_before, this.formdata[key_name])
          }
          this.$set(this.formdata, 'SettlementTempDetailList', [])
          this.$set(this.formdata, 'SettlementInvoiceDetailList', [])
          this.invoiceDataHandle()
        })
        .catch(() => {
          this.$set(this.formdata, key, this[key_before])
          if (key_name) {
            this.$set(this.formdata, key_name, this[key_name_before])
          }

          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
        .finally(() => {
          this.$refs.document.blur()
        })
    },

    /**
     * @description: 提醒框切换导致的明细表删除，需要记录ids
     * @param {type}
     * @return {type}
     */
    deleteldHandle() {
      const { SettlementTempDetailList, DeleteSettlementDetailIdList, DeleteSettlementInvoiceDetailIdList, SettlementInvoiceDetailList } = this.formdata
      if (SettlementTempDetailList.length > 0) {
        SettlementTempDetailList.forEach((item) => {
          if (item.id !== 0) {
            DeleteSettlementDetailIdList.push(item.id)
          }
        })
      }
      if (SettlementInvoiceDetailList.length > 0) {
        SettlementInvoiceDetailList.forEach((item) => {
          if (item.id !== 0) {
            DeleteSettlementInvoiceDetailIdList.push(item.id)
          }
        })
      }
    },
    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'celeb_platform_settlement_status,celeb_platform_settlement_order_type,currency'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formdata,
              'department_id',
              this.departmentList[0].id
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 引用系统账户选择确认弹框
     * @param {*} query
     * @return {*}
     */
    selectHandle(data) {
      const list = [...this.formdata.SettlementTempDetailList, ...data]
      this.$set(this.formdata, 'SettlementTempDetailList', list)
    },

    /**
     * @description: 附件出来
     * @param {type}
     * @return {type}
     */
    getFilesListData(data) {
      this.$set(this.formdata, 'file_list', data.formValue.file_list)
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', { ...data.formValue })
        // 明细获取
        this.getDetailList('CelebTempInvoiceSettlementModule', 'GetCelebSettlementDetailPageList', 'SettlementTempDetailList')
        this.getDetailList('CelebTempInvoiceSettlementModule', 'GetCelebSettlementInvoiceDetailPageList', 'SettlementInvoiceDetailList')

        // 公司主体回显处理
        this.subjectOrCustomersList = [
          {
            id: this.formdata.payment_company_id,
            name: this.formdata.payment_company_name
          }
        ]

        // 删除字段不存在的话需要自己赋值
        if (!this.formdata.DeleteSettlementDetailIdList) {
          this.$set(this.formdata, 'DeleteSettlementDetailIdList', [])
        }
        if (!this.formdata.DeleteSettlementInvoiceDetailIdList) {
          this.$set(this.formdata, 'DeleteSettlementInvoiceDetailIdList', [])
        }
      }
    },

    /**
     * @description: 获取发票详情
     * @param {type}
     * @return {type}
     */
    async getDetailList(docModel, queryName, listName) {
      const params = {
        module: 'celeb',
        docModel,
        queryName,
        Query: {
          settlement_id: this.$route.query.id
        }
      }
      this.listLoading1 = true
      this.listLoading2 = true
      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list } = res
        this.$set(this.formdata, listName, data_list)
        listName === 'SettlementTempDetailList' ? this.listLoading1 = false : this.listLoading2 = false
        // 当listName === 'SettlementTempDetailList'。获取到temp_detail_id数组存起来
        if (listName === 'SettlementTempDetailList') {
          this.temp_detail_ids = data_list.map(item => item.temp_detail_id)
        }
      }
    },

    // 弹框过滤
    filterMethod() {
      const uniqueFilter = []
      // 过滤已经选择的数据
      if (this.formdata.SettlementTempDetailList && this.formdata.SettlementTempDetailList.length > 0) {
        this.formdata.SettlementTempDetailList.forEach((item) => {
          uniqueFilter.push(item.temp_detail_id)
        })
        const filter = uniqueFilter.concat(this.temp_detail_ids)
        // 去重
        const list = [...new Set(filter)]
        const temp_detail_ids = list.join(',')
        this.initialQuery.not_ids = temp_detail_ids
      } else {
        this.initialQuery.not_ids = this.temp_detail_ids.length ? this.temp_detail_ids.join(',') : ''
      }
    },

    /**
     * @description:  打开引用系统账户弹框
     * @param {type}
     * @return {type}
     */
    referenceDocumentsHandle() {
      if (!(this.formdata.provider_id && this.formdata.currency && this.formdata.payment_company_id)) {
        return this.$message.error('请先选择供应商、付款公司、币种！')
      }
      const {
        provider_id,
        payment_company_id,
        currency
      } = this.formdata

      if (this.formdata.order_type === 1) {
        this.filterMethod()
        this.initialQuery.payment_company_id = payment_company_id
        this.initialQuery.provider_id = provider_id
        this.$refs.MultipleSelectPop.handleOpen()
        return
      }

      const uniqueFilter = []
      // 过滤已经选择的数据
      this.formdata.SettlementTempDetailList.forEach((item) => {
        uniqueFilter.push(item.temp_detail_id)
      })
      const filter = uniqueFilter.concat(this.temp_detail_ids)
      // 去重
      const list = [...new Set(filter)]
      // 弹框默认初始值
      const detailObj = {
        provider_id,
        payment_company_id,
        currency,
        list
      }
      this.$refs.ReferenceDocuments.handleOpen(detailObj)
    },

    /**
     * @description: 页面假删除
     */
    handleRemove(selectList, listName, type) {
      this.formdata[listName].forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = selectList.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr, listName, type)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     */
    listRowDel(indexArr, listName, type) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata[listName]
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(index) < 0) {
              newList.push(element)
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                if (type === '1') {
                  element.id && this.formdata.DeleteSettlementDetailIdList.push(element.id)
                } else {
                  element.id && this.formdata.DeleteSettlementInvoiceDetailIdList.push(element.id)
                }
              }
            }
          })
          if (type === '1') {
            this.$set(this.formdata, 'SettlementTempDetailList', newList)
            this.filterMethod()
          } else {
            this.$set(this.formdata, 'SettlementInvoiceDetailList', newList)
          }
          this.$message({
            type: 'success',
            message: '删除成功'
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            if (this.formdata.SettlementTempDetailList.length === 0) {
              this.$message.error('请至少选择保存一条结算明细信息数据')
              return false
            }
            if (this.formdata.SettlementInvoiceDetailList.length === 0) {
              this.$message.error('请至少选择保存一条税务发票明细数据')
              return false
            }
            // 复制的时候，处理明细表格id=0
            if (
              this.formdata.SettlementTempDetailList.length > 0 &&
              (this.flagType === 4 || this.flagType === 1)
            ) {
              this.formdata.SettlementTempDetailList.forEach((item) => {
                item.id = 0
              })
            }
            const testFormDataCp = { ...this.formdata }
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject(new Error('表单校验不通过'))
          }
        })
      })
    },

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            const testTableDataCp = Object.assign([], this.formdata['SettlementTempDetailList'])
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject(new Error('明细校验不通过'))
          }
        })
      })
    },

    /**
     * @description: 公司主体搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    /**
     * @description: 远程搜索方法
     * @param {*} query
     * @return {*}
     */
    GetCompanyCode: debounce(async function(query) {
      try {
        const res = await Api.GetCompanyListByUser({ name: query })
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        this.$message({
          type: 'error',
          message: err
        })
      }
    }, 500),

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    },

    uploadInvoiceHandle() {
      if (!(this.formdata.payment_company_id && this.formdata.provider_id)) {
        return this.$message.error('请先选择供应商，付款公司！')
      }
      this.$refs.UploadInvoice.handleOpen(this.formdata, this.formdata.SettlementInvoiceDetailList)
    },

    automaticallyVerifyInvoicesHandle() {
      // 判断两个表格数据是否存在
      if (this.formdata.SettlementInvoiceDetailList.length === 0) {
        return this.$message.error('请至少上传一张发票再使用自动核销功能')
      }
      if (this.formdata.SettlementTempDetailList.length === 0) {
        return this.$message.error('请至少选择一条明细再使用自动核销功能')
      }
      // deepClone克隆数组并去除掉数组中的id字段
      const list1 = deepClone(this.formdata.SettlementTempDetailList)
      list1.forEach((item) => {
        delete item.id
      })

      const params = {
        settlementInvoiceDetailList: this.formdata.SettlementInvoiceDetailList,
        settlementTempDetailList: list1
      }
      Api.AutoAllocationInvoice(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '自动核销成功'
          })
          const { settlementTempDetailList } = res.data.res_content
          const list = this.dataMerge(settlementTempDetailList)
          this.$set(this.formdata, 'SettlementTempDetailList', list)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // settlementTempDetailList 和 formdata.SettlementTempDetailList根据temp_detail_id进行比对，
    // 将formdata.SettlementTempDetailList相同的数据合并，并且按照settlementTempDetailList的下标排序
    dataMerge(settlementTempDetailList) {
      // 合并数据
      const mergedData = settlementTempDetailList.map(item => {
        // 在 formdata 中找到与 item.temp_detail_id 对应的对象
        const match = this.formdata.SettlementTempDetailList.find(detail => detail.temp_detail_id === item.temp_detail_id)

        // 如果找到了匹配项，则返回合并后的对象，否则返回原来的 item
        return match ? { ...match, ...item } : item
      })
      return mergedData
    },
    /**
     * @description: 导入确认按钮
     * @param {type}
     * @return {type}
     */
    submitFile(data) {
      // 将data和formdata.SettlementInvoiceDetailList合并，并去重
      const list = [...this.formdata.SettlementInvoiceDetailList, ...data]
      const newList = this.unique(list)
      this.$set(this.formdata, 'SettlementInvoiceDetailList', newList)
    },

    unique(arr) {
      const res = new Map()
      return arr.filter((a) => !res.has(a.invoice_no) && res.set(a.invoice_no, 1))
    },

    // 发票税额计算
    /*
      发票:本次开票金额-发票金额(含税)=差异
      税额:单据税额-发票税额=差异
           单据税额 = 本次开票金额 / (1 + 税率) * 税率
    */
    invoiceTaxCalculationHandle() {
      const { SettlementTempDetailList, SettlementInvoiceDetailList } = this.formdata
      if (!SettlementTempDetailList || !SettlementInvoiceDetailList) return
      if (SettlementTempDetailList.length === 0 || SettlementInvoiceDetailList.length === 0) return
      const invoice = {
        name: '发票',
        list: [
          {
            name: '开票金额（含税）',
            value: SettlementTempDetailList.reduce((total, item) => total + item.apply_invoice_amount, 0)
          },
          {
            name: '发票金额',
            value: SettlementInvoiceDetailList.reduce((total, item) => total + item.invoice_amount, 0)
          },
          {
            name: '差异',
            value: SettlementTempDetailList.reduce((total, item) => total + item.apply_invoice_amount, 0) - SettlementInvoiceDetailList.reduce((total, item) => total + item.invoice_amount, 0)
          }
        ]
      }
      const tax = {
        name: '税额',
        list: [
          {
            name: '单据税额',
            value: SettlementTempDetailList.reduce((total, item) => total + item.apply_invoice_amount / (1 + item.tax_rate) * item.tax_rate, 0)
          },
          {
            name: '发票税额',
            value: SettlementInvoiceDetailList.reduce((total, item) => total + item.tax_amount, 0)
          },
          {
            name: '差异',
            value: SettlementTempDetailList.reduce((total, item) => total + item.apply_invoice_amount / (1 + item.tax_rate) * item.tax_rate, 0) - SettlementInvoiceDetailList.reduce((total, item) => total + item.tax_amount, 0)
          }
        ]
      }
      this.invoiceTaxCalculation = [invoice, tax]
    },
    invoiceDataHandle() {
      const list = [{
        name: '发票',
        list: [
          {
            name: '未开票金额(含税)',
            value: 0
          },
          {
            name: '发票金额',
            value: 0
          },
          {
            name: '差异',
            value: 0
          }
        ]
      },
      {
        name: '税额',
        list: [
          {
            name: '单据税额',
            value: 0
          },
          {
            name: '发票税额',
            value: 0
          },
          {
            name: '差异',
            value: 0
          }
        ]
      }]
      this.invoiceTaxCalculation = list
    }

  }
}
</script>
<style lang='scss' scoped>
.InvoiceTaxCalculation {
  font-size: 12px;
  margin-top: 15px;
  margin-bottom: 15px;
  width: 50%;
  border: 1px solid #ebeef5;
  .writing {
    writing-mode: vertical-lr;
    padding: 5px 2px;
    background-color: #ff9501;
    color: white;
    letter-spacing: 5px;
  }
}
// 第一个元素，下边框样式
.InvoiceTaxCalculation > div:first-child {
  border-bottom: 1px solid #ebeef5;
}
</style>
