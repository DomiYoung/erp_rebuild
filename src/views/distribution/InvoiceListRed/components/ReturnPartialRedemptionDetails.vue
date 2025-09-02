<!-- 开票申请 -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-row class="import-opr-container row-bg">
      <el-col :span="20" class="fz-m">开票申请信息</el-col>
    </el-row>
    <el-form
      ref="ruleForm"
      :model="formdata"
      :disabled="flag === 3"
      :rules="rules"
      label-width="135px"
    >
      <el-row>
        <el-col :span="6">
          <el-form-item label="客户主体" prop="company_name">
            <el-input
              v-model="formdata.company_name"
              v-trim
              disabled
              placeholder="请输入客户主体"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="业务模块" prop="invoice_from_name">
            <el-input
              v-model="formdata.invoice_from_name"
              v-trim
              disabled
              placeholder="请输入业务模块"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="业务类型" prop="red_rush">
            <el-select
              v-model="formdata.red_rush"
              clearable
              disabled
              placeholder="请输入业务类型"
              filterable
              style="width: 100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_red_rush"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发票类型" prop="invoice_type">
            <el-select
              v-model="formdata.invoice_type"
              clearable
              disabled
              placeholder="请输入发票类型"
              filterable
              style="width: 100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="发票抬头" prop="head_name">
            <el-input
              v-model="formdata.head_name"
              v-trim
              disabled
              placeholder="请输入发票抬头"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="销方主体" prop="provider_company_name">
            <el-input
              v-model="formdata.provider_company_name"
              v-trim
              disabled
              placeholder="请输入销方主体"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="蓝票号码" prop="ref_invoice_no">
            <el-input
              v-model="formdata.ref_invoice_no"
              v-trim
              disabled
              placeholder="请输入蓝票号码"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="蓝票代码" prop="ref_invoice_code">
            <el-input
              v-model="formdata.ref_invoice_code"
              v-trim
              disabled
              placeholder="请输蓝票代码"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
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
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item label="红冲原因" prop="red_rush_remark">
            <el-select
              v-model="formdata.red_rush_remark"
              clearable
              placeholder="请选择红冲原因"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.invoice_partial_red_rush_reason"
                :key="item.value"
                :label="item.name"
                :value="item.value + ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item label="是否抵扣" prop="is_deduction">
            <el-select
              v-model="formdata.is_deduction"
              clearable
              placeholder="请选择是否抵扣"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_is_deduction"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item
            label="红字信息单号"
            prop="red_apply_no"
            :rules="[
              {
                required: formdata.is_deduction > 0,
                message: '请输入红字信息单号',
                trigger: 'blur'
              }
            ]"
          >
            <el-input
              v-model="formdata.red_apply_no"
              v-trim
              placeholder="请输入红字信息单号"
              clearable
              filterable
            />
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
        <!-- 红票的时候才显示红色通知单 -->
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item
            label="红字通知单"
            prop="red_application_form_url"
            :rules="[
              {
                required: formdata.is_deduction > 0,
                message: '上传红字通知单',
                trigger: 'change'
              }
            ]"
          >
            <UploadFile
              id="red_application_form_url"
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
    <el-row class="import-opr-container">
      <el-row class="import-opr-container row-bg">
        <el-col :span="20" class="fz-m">红冲明细选择</el-col>
      </el-row>
      <el-row v-if="flag !== 3" :gutter="10" class="import-opr-container">
        <el-col :span="14">
          <el-button
            v-waves
            class="filter-item hasIcon-btn"
            round
            type="default"
            icon="el-icon-close"
            @click="handleRemove('1')"
          >
            删除<span
              v-if="multipleRedSelection.length"
            >( {{ multipleRedSelection.length }} )</span>
          </el-button>
        </el-col>
        <el-col :span="10" class="right-opr-container flex_end">
          <el-button
            v-waves
            class="filter-item hasIcon-btn"
            round
            type="default"
            icon="el-icon-plus"
            :loading="buttonLoading"
            :disabled="buttonLoading"
            @click="reverseRedDetails"
          >
            引用红冲明细
          </el-button>
        </el-col>
      </el-row>
      <!-- 表格功能 -->
      <CommonTable
        ref="redInvoiceDetailsTable"
        :list="formdata.detail_list"
        :field-conf="{ field_list: safeRedHeaderData }"
        :list-loading="false"
        :total="total"
        :selection="flag !== 3"
        :table-class-name="'tableStyle3'"
        :cell-class-name="cellClassName"
        @getSelectionData="handleRedSelectionChange"
        @handleSelectionChangeAll="handleRedSelectionChangeAll"
      >
        <template slot="num" slot-scope="scope">
          <el-input-number
            v-show="Number(formdata.red_rush_remark) === 1 && flag !== 3"
            v-model="scope.row.num"
            v-trim
            :min="-Infinity"
            :max="0"
            :precision="0"
            :controls="false"
            class="text-right w100"
            size="mini"
            placeholder="请输入数量"
            @input="handleNumChange(scope.row)"
          />
          <span v-show="Number(formdata.red_rush_remark) !== 1 || flag === 3">{{
            scope.row.num
          }}</span>
        </template>
        <template slot="paid" slot-scope="scope">
          <el-input-number
            v-if="Number(formdata.red_rush_remark) === 4 && flag !== 3"
            v-model="scope.row.paid"
            :min="-Infinity"
            :max="0"
            :precision="2"
            :controls="false"
            class="text-right w100"
            size="mini"
            placeholder="请输入红冲金额"
            @change="handlePaidChange(scope.row)"
          />
          <span v-if="Number(formdata.red_rush_remark) !== 4 || flag === 3">{{ scope.row.paid }}</span>
        </template>
      </CommonTable>
    </el-row>
    <el-row class="import-opr-container">
      <el-row class="import-opr-container row-bg">
        <el-col :span="20" class="fz-m">关联退货订单</el-col>
      </el-row>
      <el-row v-if="flag !== 3" :gutter="10" class="import-opr-container">
        <el-col :span="14">
          <el-button
            v-waves
            class="filter-item hasIcon-btn"
            round
            type="default"
            icon="el-icon-close"
            @click="handleRemove('2')"
          >
            删除<span
              v-if="multipleReturnSelection.length"
            >( {{ multipleReturnSelection.length }} )</span>
          </el-button>
        </el-col>
        <el-col :span="10" class="right-opr-container flex_end">
          <el-button
            v-waves
            class="filter-item hasIcon-btn"
            round
            type="default"
            icon="el-icon-plus"
            :loading="buttonLoading"
            :disabled="buttonLoading"
            @click="referenceDocuments"
          >
            引用单据
          </el-button>
        </el-col>
      </el-row>

      <!-- 退货订单表格 -->
      <CommonTable
        ref="returnInvoiceDetailsTable"
        :list="formdata.LinkedTkDetails"
        :field-conf="{ field_list: safeReturnHeaderData }"
        :total="total"
        :list-loading="false"
        :selection="flag !== 3"
        :table-class-name="'tableStyle2'"
        :is-show-index="true"
        @getSelectionData="handleReturnSelectionChange"
        @handleSelectionChangeAll="handleReturnSelectionChangeAll"
      />
    </el-row>

    <UploadTemplate
      ref="importDetail"
      :template-code="templateCode"
      @submitFile="submitDetailList"
    />
    <SelectRedInvoiceDetailDialog
      ref="selectRedInvoiceDialog"
      :ingore-id-sets="ingoreIdSets"
      @confirm="handleSelectedDetails"
    />
    <SelectReturnOrderDialog
      ref="selectReturnOrderDialog"
      :query="returnQuery"
      :ingore-id-sets="ingoreReturnIdSets"
      @confirm="handleSelectedReturnOrders"
    />
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import {
  CodeDetail,
  Create,
  GetAdInvoiceAlias
} from '@/api/distributionStatement/distributionStatementTableList'
import { GetBaseDataInt } from '@/api/common'
import {
  addClac,
  number_format,
  convertStringToObj,
  exportBlob,
  deepClone,
  debounce
} from '@/utils/index'
import ApiForm from '@/api/commonPage/commonForm.js'
import { GetUserListField } from '@/api/erpCommon'
import UploadTemplate from '@/components/UploadTemplate'
import SelectRedInvoiceDetailDialog from './SelectRedInvoiceDetailDialog.vue'
import SelectReturnOrderDialog from './SelectReturnOrderDialog.vue'
import CommonTable from '@/components/CommonTable'
import { INVOICE_TYPES, OPERATION_CONFIGS } from './constants'

/**
 * @typedef {Object} FormData
 * @property {Array} detail_list - 关联明细列表
 * @property {Array} LinkedTkDetails - 退货订单列表
 * @property {string} company_name - 公司名称
 * @property {string} invoice_type - 发票类型
 * @property {string} red_rush - 红冲标识
 * @property {string} head_name - 发票抬头
 * @property {string} provider_company_name - 销方主体
 * @property {string} ref_invoice_no - 蓝票号码
 * @property {string} ref_invoice_code - 蓝票代码
 * @property {string} ref_invoice_date - 蓝票日期
 * @property {string} red_rush_remark - 红冲原因
 * @property {string} is_deduction - 是否抵扣
 * @property {string} red_apply_no - 红字信息单号
 * @property {string} red_application_form_url - 红字通知单
 * @property {string} duty_paragraph - 税号
 * @property {number} trade_amount - 交易金额
 * @property {number} notax_amount - 不含税金额
 * @property {number} tax - 税额
 */

export default {
  name: 'ReturnPartialRedemptionDetails',
  components: {
    UploadFile,
    UploadTemplate,
    SelectRedInvoiceDetailDialog,
    SelectReturnOrderDialog,
    CommonTable
  },
  directives: {
    waves
  },

  props: {
    objData: {
      type: Object,
      default: () => ({})
    },
    // eslint-disable-next-line
    FlowForm: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    // 添加防抖处理
    this.debouncedHandleValueChange = debounce(this.handleValueChange, 300)

    return {
      /** @type {FormData} */
      formdata: {
        detail_list: [],
        LinkedTkDetails: [],
        company_name: '',
        invoice_type: '',
        red_rush: '',
        head_name: '',
        provider_company_name: '',
        ref_invoice_no: '',
        ref_invoice_code: '',
        ref_invoice_date: '',
        red_rush_remark: '',
        is_deduction: '',
        red_apply_no: '',
        red_application_form_url: '',
        duty_paragraph: '',
        trade_amount: 0,
        notax_amount: 0,
        tax: 0,
        red_confirm_id: ''
      },
      baseInfo: {
        erpa_customer_invoice_type: [],
        erpa_customer_invoice_red_rush: [],
        invoice_partial_red_rush_reason: [],
        erpa_customer_invoice_is_deduction: []
      },
      templateCode: '',
      isAdvertising: false,
      isCanDel: false,
      isShowTableAddBtn: false,
      flag: +this.$route.query.type,
      rules: {
        red_rush_remark: [
          { required: true, message: '请选择红冲原因', trigger: 'change' }
        ],
        is_deduction: [
          { required: true, message: '请选择是否抵扣', trigger: 'change' }
        ],
        red_apply_no: [
          {
            required: true,
            validator: this.validateRedApplyNo,
            trigger: 'blur'
          }
        ],
        detail_list: {
          type: 'array',
          defaultField: {
            type: 'object',
            fields: {
              num: [
                {
                  required: true,
                  message: '请输入数量',
                  trigger: ['blur', 'change']
                }
              ]
            }
          }
        }
      },
      multipleRedSelection: [], // 红冲明细选择
      multipleReturnSelection: [], // 退货订单选择
      exportFlag: false,
      invoiceAliasList: [],
      total: 0,
      tableRules: {
        goods_name: [{ required: true, message: '填写开票内容' }],
        tax_classification_code: [
          { required: true, message: '填写商税收类编码' }
        ],
        tax_rate: [{ required: true, message: '请填写税率' }],
        tax: [{ required: true, message: '请填写税额' }],
        notax_amount: [{ required: true, message: '请填写不含税金额' }],
        paid: [{ required: true, message: '请填写税合计' }]
      },
      loading: {
        submitReview: false,
        detail: false
      },
      redInvoiceDetails: [], // 存可选的红冲明细数据
      returnQuery: {}, // 退货订单查询参数
      safeRedHeaderData: [], // 红冲明细表头
      safeReturnHeaderData: [], // 退货订单表头
      invoiceTypes: INVOICE_TYPES,
      operationConfigs: OPERATION_CONFIGS,
      buttonLoading: true // 添加按钮 loading 状态控制
    }
  },
  computed: {
    /**
     *   只有下面三种专票需要必传，其他无需必传。 全电专票 增值税专用发票纸质） 增值专用票（电子）
     */
    isSpecialInvoice() {
      return [1, 4, 7].includes(+this.formdata.invoice_type)
    },

    safeDetailList() {
      return Array.isArray(this.formdata.detail_list)
        ? this.formdata.detail_list.filter(Boolean)
        : []
    },

    /**
     * 退货订单列表
     */
    returnOrderList() {
      return this.formdata &&
        this.formdata.LinkedTkDetails &&
        Array.isArray(this.formdata.LinkedTkDetails)
        ? this.formdata.LinkedTkDetails
        : []
    },

    /**
     * 监听已选择的红冲明细ID集
     * @returns {Array} 已选择的明细ID数组
     */
    ingoreIdSets() {
      const ids = new Set()
      if (Array.isArray(this.safeDetailList)) {
        this.safeDetailList.forEach(item => {
          if (item && item.line_no) {
            ids.add(item.line_no)
          }
        })
      }
      return Array.from(ids)
    },

    ingoreReturnIdSets() {
      return this.returnOrderList.map(item => item.id) // 提取id值
    },

    /**
     * @description 计算表单是否有效
     * @returns {boolean}
     */
    isFormValid() {
      return (
        this.formdata.detail_list &&
        this.formdata.detail_list.length > 0 &&
        this.formdata.LinkedTkDetails &&
        this.formdata.LinkedTkDetails.length > 0
      )
    }
  },
  watch: {
    'formdata.red_rush_remark': {
      handler(newVal) {
        // 当切换红冲原因时，恢复原始值
        if (this.formdata.detail_list && this.formdata.detail_list.length) {
          this.formdata.detail_list.forEach(item => {
            if (item) {
              // 恢复原始金额
              this.$set(item, 'paid', item.original_paid)
              // 恢复原始数量
              this.$set(item, 'num', item.original_num)
              // 恢复原始税额和不含税金额
              this.$set(item, 'tax', item.original_tax)
              this.$set(item, 'notax_amount', item.original_notax_amount)

              // 如果是金额红冲（类型4），则重新计算税额和不含税金额
              if (Number(newVal) === 4) {
                this.updateTaxAndNotaxAmount(item)
              }
            }
          })
        }
      },
      immediate: true
    }
  },
  created() {
    if (this.flag === 3 && this.$route.query.id) {
      this.getFormDetail()
    } else {
      this.initData()
    }
  },
  mounted() {
    this.$nextTick(async() => {
      await this.initData()
    })
  },
  methods: {
    addClac,
    number_format,
    exportBlob,
    convertStringToObj,
    deepClone,

    /**
     * @description: 请求详情
     * @param {type}
     * @return {type}
     */
    getFormDetail() {
      this.loading = true
      CodeDetail({ id: this.$route.query.id })
        .then(response => {
          if (+response.data.res_status_code === 0) {
            this.$set(this, 'formdata', response.data.res_content)
            // 红冲明细选择detail_list
            this.$set(this.formdata, 'detail_list', response.data.res_content.detail_list)
            // 退货订单linkedTkDetails
            this.$set(this.formdata, 'LinkedTkDetails', response.data.res_content.linkedTkDetails)
            this.$forceUpdate()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .finally(() => {
          // 无论 Promise 状态如何都会被执行
          this.loading = false
        })
    },

    /**
     * @description 获取表头字段列表
     * @param {string} method - API方法名
     * @returns {Promise<Array>} 字段列表
     */
    async fetchFieldList(method) {
      const { data } = await GetUserListField({ function_method: method })

      if (Number(data.res_status_code) !== 0) {
        throw new Error(data.res_message)
      }

      return data.res_content.field_list
    },

    /**
     * @description 获取表头信息
     */
    async getFieldList() {
      try {
        const [redHeaderData, returnHeaderData] = await Promise.all([
          this.fetchFieldList('Partial.WriteOff.Apply.GetInvoiceDetail'),
          this.fetchFieldList('Partial.WriteOff.Apply.Relation.GetOrderList')
        ])

        // 使用 Vue.set 更新响应式数据
        this.$set(this, 'safeRedHeaderData', redHeaderData || [])
        this.$set(this, 'safeReturnHeaderData', returnHeaderData || [])

        // 只使用 reloadColumn 方法
      } catch (error) {
        console.error('获取表头数据失败:', error)
        this.$message.error(error.message || '获取表头信息失败')
      }
    },

    /**
     * @description: 税额，不含税金额互触发
     * @param {string} field_code - 字段代
     * @param {Object} row - 数据
     * @return {*}
     */
    changeHandle(field_code, row) {
      if (!row.paid) return

      // 使用原始值进行计算，不强制格式化
      if (field_code === 'tax') {
        row.notax_amount = row.paid - row.tax
      }
      if (field_code === 'notax_amount') {
        row.tax = row.paid - row.notax_amount
      }
    },

    /**
     * @description: 上传图片
     * @param {string} i - 图片路
     * @return {*}
     */
    changeImageUrl(i) {
      this.formdata.prove_image_url = i
    },

    /**
     * @description: 选中输入框内容
     * @param {Event} event - 事件对象
     * @return {*}
     */
    focus(event) {
      event.target.select()
    },

    /**
     * @description: 红字通知单
     * @param {string} i - 图片路径
     * @return {*}
     */
    changeImageRedUrl(i) {
      this.formdata.red_application_form_url = i
    },

    /**
     * @description: 退货明细列表多选
     * @param {Array} val 选中的行数据
     * @return {*}
     */
    handleReturnSelectionChange(val) {
      this.multipleReturnSelection = val
    },

    /**
     * @description: 红冲明细选
     * @param {Array} val 选的行数据
     * @return {*}
     */
    handleRedSelectionChange(val) {
      this.multipleRedSelection = val
    },

    /**
     * @description: 全选
     * @param {Array} val 选中的行数据
     * @return {*}
     */
    handleRedSelectionChangeAll(val) {
      this.multipleRedSelection = val
    },

    /**
     * @description: 全选
     * @param {Array} val 选中的行数据
     * @return {*}
     */
    handleReturnSelectionChangeAll(val) {
      this.multipleReturnSelection = val
    },

    /**
     * @description 删除选中的明细或退货订单
     * @param {'1' | '2'} type - 操作类型: '1'-红冲明细, '2'-退货订单
     * @return {*}
     */
    async handleRemove(type) {
      try {
        const config = this.getOperationConfig(type)
        if (!config.selection.length) {
          return this.$message.warning(`请选择要删除的${config.message}`)
        }

        await this.confirmDelete(config.message)
        await this.removeSelectedItems(config)
      } catch (error) {
        if (error !== 'cancel') {
          this.$message.error('删除失败')
        }
      }
    },

    /**
     * @description 确认删除操作
     * @param {string} message - 删除提示信
     * @returns {Promise} 确认结果
     */
    confirmDelete(message) {
      return this.$confirm(`确认删除选中${message}?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
    },

    /**
     * @description 移除选中项
     * @param {Object} config - 操作配置
     */
    removeSelectedItems(config) {
      const selectedIds = config.selection.map(item => item.id || item.line_no)
      const targetList = this.formdata[config.listKey]

      // 过滤掉选中的项
      const filteredList = targetList.filter(
        item => !selectedIds.includes(item.id || item.line_no)
      )

      // 更新列表
      this.$set(this.formdata, config.listKey, filteredList)

      // 清空选择
      if (config.type === '1') {
        this.multipleRedSelection = []
      } else {
        this.multipleReturnSelection = []
      }

      this.$message.success('删除成功')
    },

    /**
     * @description 获取操作配置
     * @param {'1' | '2'} type - 操作类型
     * @returns {Object} 操作配置对象
     */
    getOperationConfig(type) {
      const configs = {
        '1': {
          type: '1',
          message: '红冲明细',
          selection: this.multipleRedSelection,
          listKey: 'detail_list'
        },
        '2': {
          type: '2',
          message: '退货订单',
          selection: this.multipleReturnSelection,
          listKey: 'LinkedTkDetails'
        }
      }
      return configs[type] || {}
    },

    /**
     * @description 统一错误处理
     * @param {Error} error - 错误对象
     * @param {string} customMessage - 自定义错误消息
     */
    handleError(error, customMessage = '操作失败') {
      console.error(error)
      this.$message.error((error && error.message) || customMessage)
    },

    /**
     * @description 获取详情
     */
    async getDetail() {
      if (this.flag === 3) {
        return
      }
      try {
        const { id, operation_type, IsPartial } = this.$route.query
        if (!id) {
          throw new Error('缺少必要数据')
        }

        const params = {
          id,
          invoiceFrom: 'HP',
          OperationType: operation_type,
          IsPartial
        }

        const response = await Create(params)
        if (!response || !response.data) {
          throw new Error('接口返回数据异常')
        }

        const { res_status_code, res_content, res_message } = response.data
        if (Number(res_status_code) !== 0) {
          throw new Error(res_message || '获取详情失败')
        }

        this.updateFormData(res_content)
      } catch (error) {
        this.handleError(error, '取详情失败')
      } finally {
        this.$emit('closeLoading', false)
      }
    },

    /**
     * @description 更新表单数据
     * @param {Object} data - 新数据
     */
    updateFormData(data) {
      const currentRemark = this.formdata.red_rush_remark
      this.formdata = {
        ...this.formdata,
        ...data,
        red_rush_remark: currentRemark || data.red_rush_remark,
        trade_amount: this.number_format(data.trade_amount),
        notax_amount: this.number_format(data.notax_amount),
        tax: this.number_format(data.tax)
      }
      this.buttonLoading = false // 获取数据完成后，关闭按钮 loading
      this.$nextTick(() => {
        if (this.$refs.ruleForm) {
          this.$refs.ruleForm.clearValidate()
        }
      })
    },

    /**
     * @description: 获取下拉数据源
     * @return {*}
     */
    async getInfo() {
      try {
        const [baseData, aliasData] = await Promise.all([
          GetBaseDataInt({
            codetypes:
              'agency_cust_type,erpa_customer_invoice_red_rush,erpa_customer_invoice_is_deduction,invoice_partial_red_rush_reason,erpa_customer_invoice_type'
          }),
          GetAdInvoiceAlias()
        ])

        if (Number(baseData.data.res_status_code) === 0) {
          this.baseInfo = baseData.data.res_content
        } else {
          throw new Error(baseData.data.res_message)
        }

        if (Number(aliasData.data.res_status_code) === 0) {
          this.invoiceAliasList = aliasData.data.res_content
        }

        const backPath = this.$route.query.backPath || ''
        this.isAdvertising = backPath.includes('AdvertisingDetailList')
      } catch (error) {
        this.$message.error(error.message || '获取基础数据失败')
        this.$emit('closeLoading', false)
      }
    },

    /**
     * @description: 初始化数据
     * @return {*}
     */
    async initData() {
      try {
        this.$emit('openSubmitReviewLoading', true)

        // 并行加载数据
        await Promise.all([
          this.getFieldList(),
          this.getInfo(),
          this.getDetail()
        ])
      } catch (error) {
        this.$message.error('初始化组件失败')
      } finally {
        this.$emit('closeSubmitReviewLoading', false)
        this.$emit('closeLoading', false)
      }
    },

    /**
     * @description: 处理选择的红冲明细
     * @param {Array} selectedRows 选中的明细行
     */
    handleSelectedDetails(selectedRows) {
      this.$set(
        this.formdata,
        'detail_list',
        [...this.formdata.detail_list, ...selectedRows].map(item => ({
          ...item,
          original_paid: item.paid || 0, // 确保有默认值
          original_num: item.num || 0, // 确保有默认值
          original_tax: item.tax || 0, // 保存原始税额
          original_notax_amount: item.notax_amount || 0, // 保存原始不含税金额
          paid: item.paid || 0, // 确保当前值也有默认值
          num: item.num || 0, // 确保当前值也有默认值
          tax: item.tax || 0, // 保持原始税额
          notax_amount: item.notax_amount || 0 // 保持原始不含税金额
        }))
      )
    },

    /**
     * @description: 重置红冲明细数据
     */
    resetRedInvoiceDetails() {
      // 重置为原始数据
      this.getDetail()
    },

    /**
     * @description: 打开红冲明细弹窗
     * @return {*}
     */
    reverseRedDetails() {
      this.$refs.selectRedInvoiceDialog.open(this.ingoreIdSets)
    },

    /**
     * @description: 引用单据
     * @return {*}
     */
    referenceDocuments() {
      // 1. 定义需要复制的字段映射
      const fieldsToCopy = {
        invoice_from_name: 'invoice_from_name',
        company_name: 'company_name',
        provider_company_name: 'provider_company_name',
        provider_company_code: 'provider_company_code'
      }

      // 2. 使用 Object.assign 批量更新查询参数
      this.returnQuery = Object.assign(
        {},
        this.returnQuery,
        Object.keys(fieldsToCopy).reduce((acc, key) => {
          if (this.formdata[key]) {
            // 只复制存在的值
            acc[key] = this.formdata[key]
          }
          return acc
        }, {})
      )

      // 3. 打开弹窗
      this.$refs.selectReturnOrderDialog.open()
    },

    /**
     * @description: 处理选择的退货订单
     * @param {Array} selectedRows 选中的订单明细
     */
    handleSelectedReturnOrders(selectedRows) {
      this.$set(this.formdata, 'LinkedTkDetails', [
        ...this.formdata.LinkedTkDetails,
        ...selectedRows
      ])
    },

    /**
     * @description 处理文件上传提交
     * @param {Object} fileData 上传的文件数据
     */
    submitDetailList(fileData) {
      try {
        if (!fileData) {
          throw new Error('上传文件数据无效')
        }
        // 处理文件上传逻辑
        this.$message.success('文件上传成功')
      } catch (error) {
        console.error('文件上传失败:', error)
        this.$message.error(error.message || '文件上传失败')
      }
    },

    /**
     * @description 处理数量变更，优化性能和内存使用
     * @param {Object} row - 表格行数据对象
     */
    handleNumChange(row) {
      if (!row) return
      const { num, original_num, price } = row

      // 使用 Number 转换并保留原始输入值
      const inputValue = Number(num)
      const maxValue = Math.abs(original_num || 0)

      // 验证入值
      if (Math.abs(inputValue) > maxValue) {
        this.$message.error('红冲数量大于剩余可红冲数量，请检查!')

        // 立即更新数据
        this.$nextTick(() => {
          // 恢复原始值
          this.$set(row, 'num', original_num)
          // 更新关联的金额
          const paid = this.number_format(
            original_num * (Number(price) || 0),
            2
          )
          this.$set(row, 'paid', paid)
          // 更新税额和不含税金额
          this.updateTaxAndNotaxAmount(row)
        })
        return
      }

      // 如果输入合法，更新关联的金额
      const paid = this.number_format(inputValue * (Number(price) || 0), 2)
      this.$set(row, 'paid', paid)

      // 更新税额和不含税金额
      this.$nextTick(() => {
        this.updateTaxAndNotaxAmount(row)
      })
    },

    /**
     * @description 处理红冲金额变更，优化性能和内存使用
     * @param {Object} row - 表格行数据对象
     */
    handlePaidChange(row) {
      if (!row) return
      const { paid, original_paid } = row

      // 1. 使用 Number 优化性能
      const inputValue = Number(paid)

      // 2. 提前处理无效输入
      if (isNaN(inputValue)) {
        this.$set(row, 'paid', original_paid)
        return
      }

      // 3. 使用常量缓存计算结果
      const maxValue = Math.abs(original_paid || 0)
      const absInputValue = Math.abs(inputValue)

      // 4. 验证输入值
      if (absInputValue > maxValue) {
        this.$message.error('红冲金额大于余可红冲金额，请检查!')
        // 立即更新数据
        this.$nextTick(() => {
          // 恢复原始值
          this.$set(row, 'paid', original_paid)
          // 恢复原始税额和不含税金额
          this.$set(row, 'tax', row.original_tax)
          this.$set(row, 'notax_amount', row.original_notax_amount)
        })
        return
      }

      // 5. 如果输入合法，更新税额和不含税金额
      this.$nextTick(() => {
        this.updateTaxAndNotaxAmount(row)
      })
    },

    /**
     * @description 优化税额和不含税金额计算
     * @param {Object} row - 行数据对象
     */
    updateTaxAndNotaxAmount(row) {
      if (!row) return

      // 1. 使用 Number 优化性能
      const paid = Math.abs(Number(row.paid) || 0)
      const taxRate = Number(row.tax_rate) || 0

      // 2. 计算不含税金额和税额
      const notaxAmount = Number((paid / (1 + taxRate)).toFixed(2))
      const tax = Number((paid - notaxAmount).toFixed(2))

      // 3. 批量更新以减少重绘
      const updates = {
        tax: -Math.abs(tax), // 确保是负数
        notax_amount: -Math.abs(notaxAmount) // 确保是负数
      }

      // 4. 一次性更新多个属性
      Object.entries(updates).forEach(([key, value]) => {
        this.$set(row, key, value)
      })
    },

    /**
     * @description: form必填校验
     * @param {*} i
     * @return {*}
     */
    formValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['ruleForm'].validate(valid => {
          if (valid) {
            resolve()
          } else {
            reject()
          }
        })
      })
    },

    /**
     * @description: 设置单元格样式
     * @param {Object} row - 行数据对象
     * @param {Object} column - 列数据对象
     * @param {Number} rowIndex - 行索引
     * @param {Number} columnIndex - 列索引
     * @return {String} - 单元格样式类名
     */
    cellClassName({ row, column: { property }, rowIndex, columnIndex }) {
      // 1:数量 4:金额
      // eslint-disable-next-line eqeqeq
      if (this.flag !== 3 && (
        // eslint-disable-next-line eqeqeq
        (property == 'num' && Number(this.formdata.red_rush_remark) === 1) ||
        // eslint-disable-next-line eqeqeq
        (property == 'paid' && Number(this.formdata.red_rush_remark) === 4)
      )) {
        return 'inputCell'
      }
    },

    /**
     * @description：保存
     * @param {type} 1:保存 2:提交
     * @return {type}
     */
    submitForm(type) {
      Promise.all([this.formValidate()]).then(res => {
        // 避免统一身份认证存在空格导致流程出错
        this.formdata.duty_paragraph = this.formdata.duty_paragraph.replace(
          /\s+/g,
          ''
        )
        var data = {}
        data = Object.assign({}, this.formdata)
        data['id'] = 0
        data['OperationType'] = '2'
        data['is_refund'] = 2
        const params = {
          docModel: 'ErpaInvoiceApplication',
          formData: JSON.stringify({ ...data }),
          flowForm: {
            invoiceFrom: 'HP'
          }
        }
        Object.keys(this.FlowForm).length > 0 &&
          this.$set(params, 'FlowForm', this.FlowForm)
        const paramsObj = {
          module: 'invoice',
          params: { ...params }
        }
        this.$emit('openSubmitSaveLoading', true)
        ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](
          paramsObj
        )
          .then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('successCallback')
            } else if (+response.data.res_status_code === 99099) {
              // 不到上级审批人，调用选择部门组件
              this.$emit('DepIdFunc')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
          .finally(() => {
            this.$emit('closeSubmitSaveLoading', false)
          })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.goodDetail {
  margin-top: 10px;
}

.text-right {
  float: right;
}

.mg_right_10 {
  margin-left: 10px;
}

.my-input-sc {
  display: inline-block;
  height: 26px;
  line-height: 26px;
  background-color: #ffffff;
  background-image: none;
  border-radius: 4px;
  border: 1px solid #dcdfe6;
  box-sizing: border-box;
  color: #606266;
  font-size: inherit;
  outline: none;
  padding: 0 8px;
  transition: border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
  width: 100%;
  overflow: hidden;
  margin-bottom: -3px;
}

.uxgrid /deep/.elx-table.elx-editable .elx-body--column,
.elx-table.elx-editable .elx-body--column.col--actived {
  /deep/.el-input__inner {
    border: 1px solid #f56c6c !important;
  }
}

.list {
  display: flex;
  align-items: center;
  margin: -10px 0 10px 0;
}

.import-opr-container {
  margin-bottom: 10px;
}

.full-width {
  width: 100%;
}
</style>
