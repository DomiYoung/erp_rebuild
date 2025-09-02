<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-08-20 09:50:33
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-02-26 10:43:08
-->
<template>
  <div
    v-loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-row type="flex" align="middle">
            <el-button
              v-waves
              v-show="flag < 3"
              :loading="saveLoading"
              size="mini"
              class="primary-btn"
              type="primary"
              @click="savePrepaymentOrder()"
            >保存并提交</el-button
            >
            <el-button
              v-show="flag < 3"
              type="default"
              class="hasIcon-btn color333"
              icon="el-icon-close"
              @click="closeCurrentPage"
            >取消</el-button
            >
          </el-row>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row>
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form
                ref="ruleForm"
                :model="formdata"
                :rules="rules"
                label-width="120px"
                class="common-height"
              >
                <div
                  :style="
                    visible
                      ? {
                        height:
                          'calc(100vh - ' +
                          (bottomPopoverHeight + 150) +
                          'px)',
                        'overflow-y': 'scroll',
                        'overflow-x': 'hidden',
                      }
                      : ''
                  "
                  class="pd10"
                >
                  <el-row class="form-main-body-class">
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="付款单号">
                          <span class="spanbg">{{ formdata.payment_no }}</span>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="单据状态">
                          <span class="spanbg">{{
                            formdata.request_status_name
                          }}</span>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="供应商名称">
                          <span class="spanbg">{{
                            formdata.provider_name
                          }}</span>
                        </el-form-item>
                      </el-col>
                      <el-col :span="4">
                        <el-form-item label="客商属性" label-width="80px">
                          <el-select
                            v-model="formdata.customer_type"
                            disabled
                            placeholder="请选择客商属性"
                            class="w100"
                          >
                            <el-option
                              v-for="item in baseInfo.biz_customer_type"
                              :key="item.value"
                              :label="item.name"
                              :value="item.value"
                            />
                          </el-select>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="单据类型">
                          <span class="spanbg">{{
                            formdata.payment_name
                          }}</span>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="付款方式" prop="paid_type">
                          <el-select
                            v-trim
                            v-model="formdata.paid_type"
                            :disabled="canEdit"
                            placeholder="请选择付款方式"
                            class="w100"
                          >
                            <el-option
                              v-for="item in baseInfo.paid_type"
                              :key="item.value"
                              :label="item.name"
                              :value="item.value"
                            />
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="12">
                        <el-form-item label="收款账号" prop="company_fund_id">
                          <el-select
                            v-trim
                            v-model="formdata.company_fund_id"
                            clearable
                            filterable
                            placeholder="请选择收款账号"
                            remote
                            style="width: 100%"
                            @change="changeSKAccount"
                          >
                            <el-option
                              v-for="item in companyFundList"
                              :key="item.id"
                              :label="
                                item.company_body +
                                  '(' +
                                  item.open_bank_name +
                                  item.bank_branch_name +
                                  ')' +
                                  '【' +
                                  item.account_no +
                                  '】'
                              "
                              :value="item.id"
                            />
                          </el-select>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="付款公司">
                          <el-select
                            v-trim
                            v-model="formdata.paid_account"
                            :disabled="feeApplicationShow"
                            placeholder="请选择付款公司"
                            class="w100"
                            clearable
                            filterable
                            @change="changeCompany"
                          >
                            <el-option
                              v-for="item in baseInfo.paid_account_kol"
                              :key="item.value"
                              :label="item.name"
                              :value="item.value"
                            />
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item
                          :prop="
                            modular_key == 'RedManSettlement'
                              ? ''
                              : 'currency_code'
                          "
                          label="币种"
                        >
                          <el-select
                            v-trim
                            v-if="modular_key == 'AdSettlementList'"
                            v-model="formdata.currency_code"
                            class="w100"
                            clearable
                            placeholder="请选择"
                          >
                            <el-option
                              v-for="item in baseInfo.currency"
                              :key="item.value"
                              :label="item.name"
                              :value="item.value"
                            />
                          </el-select>
                          <span v-else class="spanbg">{{
                            formdata.currency_name
                          }}</span>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="汇率" prop="currency_rate">
                          <el-input
                            v-trim
                            :disabled="feeApplicationShow"
                            v-model="formdata.currency_rate"
                            placeholder="请填写"
                            clearable
                            style="width: 85%"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="期望最晚支付日期" prop="payable_date" label-width="140px">
                          <el-date-picker
                            v-trim
                            v-model="formdata.payable_date"
                            :picker-options="pickerOptions"
                            type="date"
                            placeholder="请输入"
                            value-format="yyyy-MM-dd"
                            class="w100"
                          />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="18">
                        <el-form-item label="付款用途" prop="payment_purpose" label-width="140px">
                          <el-tooltip
                            :disabled="
                              formdata.payment_purpose != '' ||
                                formdata.payment_purpose != null
                                ? true
                                : false
                            "
                            :content="`${formdata.payment_purpose}`"
                            effect="dark"
                            placement="top"
                          >
                            <el-input
                              v-model.trim="formdata.payment_purpose"
                              clearable
                              placeholder="对应银行流水摘要,让收款方知悉用途,请按需填写(不超过36个字符)"
                            />
                          </el-tooltip>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="预计到票日期" prop="arrival_date">
                          <el-date-picker
                            v-trim
                            v-model="formdata.arrival_date"
                            type="date"
                            placeholder="请输入"
                            value-format="yyyy-MM-dd"
                            class="w100"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="18">
                        <el-form-item
                          label="付款事由"
                          prop="payment_description"
                        >
                          <el-tooltip
                            :disabled="
                              formdata.payment_description != '' ||
                                formdata.payment_description != null
                                ? true
                                : false
                            "
                            :content="`${formdata.payment_description}`"
                            effect="dark"
                            placement="top"
                          >
                            <el-input
                              v-trim
                              v-model="formdata.payment_description"
                              :rows="1"
                              clearable
                              type="textarea"
                            />
                          </el-tooltip>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item
                          v-if="formdata.customer_type === 1"
                          label="税额"
                          prop="tax_amount"
                        >
                          <el-input
                            v-trim
                            v-model="formdata.tax_amount"
                            placeholder="请填写"
                            clearable
                            oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3').replace(/^\./g, '')"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="18">
                        <el-form-item label="备注" prop="remark">
                          <el-input
                            v-trim
                            v-model="formdata.remark"
                            :rows="1"
                            clearable
                            type="textarea"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item
                          v-if="formdata.customer_type === 1"
                          label="实际支付金额"
                          prop="untax_payable_amount"
                        >
                          <el-input
                            v-trim
                            v-model="formdata.untax_payable_amount"
                            disabled
                            placeholder="请填写"
                            clearable
                          />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="18">
                        <el-form-item label="附件" prop="file_list">
                          <UploadFile
                            id="logo2"
                            :is-allow="flag < 3"
                            :version="2"
                            :files.sync="formdata.file_list"
                            :max-files="9999"
                            :disabled="true"
                            class="uploadClas"
                            @changeFileList="uploadFile"
                          />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row class="mg_bom_10">
                      <!-- 查看状态 以及 完善状态时不可修改 -->
                      <el-row>
                        <el-col :span="14">
                          <el-button
                            v-waves
                            :disabled="multipleSelection.length == 0"
                            class="filter-item"
                            round
                            type="default"
                            icon="el-icon-close"
                            @click="handleBatchDel"
                          >删除
                            <span
                              v-if="multipleSelection.length"
                            >( {{ multipleSelection.length }} )</span
                            >
                          </el-button>
                          <el-button
                            v-waves
                            v-if="feeApplicationShow"
                            class="filter-item hasIcon-btn"
                            round
                            type="default"
                            icon="el-icon-plus"
                            @click="feeApplicationOrderHandle()"
                          >引用费用申请单</el-button
                          >
                        </el-col>
                        <el-col :span="10" class="text-right">
                          <el-button
                            v-waves
                            v-if="!feeApplicationShow"
                            class="filter-item hasIcon-btn"
                            round
                            type="default"
                            icon="el-icon-plus"
                            @click="referenceOrder()"
                          >引用单据</el-button
                          >
                        </el-col>
                      </el-row>
                    </el-row>
                  </el-row>
                  <el-table
                    v-loading="listLoading"
                    v-if="formdata.detail_list"
                    id="goodDetail"
                    ref="table1"
                    :key="999"
                    :data="formdata.detail_list"
                    :cell-class-name="cellClassName"
                    :summary-method="getSummary"
                    :header-cell-class-name="headerCellClass"
                    class="tableStyle3"
                    border
                    fit
                    stripe
                    highlight-current-row
                    show-summary
                    @cell-click="handleCellClick"
                    @header-click="handleHeaderClick"
                    @selection-change="handleSelectionChange"
                  >
                    <el-table-column
                      type="selection"
                      align="center"
                      width="30"
                    />
                    <el-table-column
                      label="行号"
                      align="center"
                      width="50"
                      type="index"
                      prop="index"
                    />
                    <el-table-column
                      label="源单类型"
                      prop="src_order_type_name"
                      align="left"
                      width="100"
                    />
                    <el-table-column
                      label="源单单号-行号"
                      prop="business_no"
                      align="left"
                      width="150"
                    >
                      <template slot-scope="scope">
                        <span>{{ businessNoCom(scope.row) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      label="相关单号"
                      prop="correlation_no"
                      align="left"
                      width="100"
                    />
                    <!-- 新增字段 -->
                    <el-table-column
                      label="付款性质"
                      prop="pay_property_name"
                      align="left"
                      width="100"
                    />
                    <el-table-column
                      label="费用编码"
                      prop="goods_no"
                      align="left"
                      width="100"
                    />
                    <el-table-column
                      label="费用类型"
                      prop="goods_name"
                      align="left"
                      width="150"
                    />
                    <el-table-column
                      label="品牌"
                      prop="brand_name"
                      align="left"
                      width="200"
                    />
                    <el-table-column
                      label="店铺"
                      prop="shop_name"
                      align="left"
                      width="200"
                    />
                    <!-- 截至 -->
                    <el-table-column
                      :show-overflow-tooltip="true"
                      label="备注"
                      prop="remark"
                      align="left"
                    >
                      <template slot-scope="scope">
                        <el-input
                          v-trim
                          v-model="scope.row.remark"
                          @focus="focus($event)"
                        />
                      </template>
                    </el-table-column>
                    <el-table-column
                      label="源单金额"
                      prop="src_order_amount"
                      align="right"
                      width="100"
                    >
                      <template slot-scope="scope">
                        <span>{{
                          number_format(scope.row.src_order_amount)
                        }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      label="未申请付款"
                      prop="unpaid_amount"
                      align="right"
                      width="100"
                    >
                      <template slot-scope="scope">
                        <span>{{
                          number_format(scope.row.unpaid_amount)
                        }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="request_amount"
                      align="right"
                      width="120"
                    >
                      <template slot="header" slot-scope="scope">
                        <span class="addcolor">*</span>
                        <span>本次申请金额</span>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item
                          ref="request_amount"
                          :prop="
                            'detail_list.' + scope.$index + '.request_amount'
                          "
                          :rules="[
                            {
                              required: true,
                              message: '请输入',
                              trigger: ['blur', 'change'],
                            },
                          ]"
                          :show-message="false"
                          :label-width="'0'"
                        >
                          <el-input-number
                            v-trim
                            :precision="2"
                            v-model="scope.row.request_amount"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            @focus="focus($event)"
                            @change="
                              handleRequestAmountChange(
                                $event,
                                scope.row,
                                scope.$index
                              )
                            "
                          />
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <!-- 新增字段 -->
                    <el-table-column
                      label="税率"
                      prop="tax_rate_name"
                      align="left"
                      width="60"
                    />
                    <!-- 截至 -->
                  </el-table>
                  <div class="dialog-footer color7f fz-m">
                    <span>付款总金额</span>
                    <span class="orangeColor fz-ll">
                      {{ number_format(request_amount_total) }}</span
                      >
                    <span> {{ formdata.currency_code }}</span>
                  </div>
                </div>
              </el-form>
              <BottomPopover
                v-if="visible"
                ref="BottomPopover"
                :visible.sync="visible"
                :height.sync="bottomPopoverHeight"
                :client-height.sync="clientHeight"
              >
                <div slot="header">
                  <el-tabs
                    v-trim
                    v-model="activeTabName"
                    class="topTab"
                    type="border-card"
                  >
                    <el-tab-pane label="源单详情" name="businessDetails" />
                  </el-tabs>
                </div>
                <div slot="body" class="table-wrapper">
                  <CommonTable
                    ref="commonTable"
                    :list="detailsList"
                    :offset-y="clientHeight - 80"
                    :height="bottomPopoverHeight - 30"
                    :total="detailTotal"
                    :table-key="activeTabName"
                    :field-conf-method="detailsFieldFnMethod"
                    :list-loading="detailsListLoading"
                    :summary-method="getDetailSummary"
                    :selection="false"
                  />
                </div>
              </BottomPopover>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
    <!-- 引用单据 -->
    <ReferenceOrderList
      v-if="modular_key == 'RedManSettlement'"
      ref="referenceOrderList"
      :detail-query="detailQuery"
      :modular="'RedManSettlement'"
      @getOrderData="redGetOrderData"
    />
    <AddOrder
      v-else-if="modular_key == 'AdSettlementList'"
      ref="addOrder"
      :filter_query="detailQuery"
      :order-type="'AdSettlementPayment'"
      @getOrderData="adGetOrderData"
    />
    <!-- 费用申请单——付款单 -->
    <FeeApplicationOrder
      ref="FeeApplicationOrder"
      :detail-query="detailQuery"
      @select="FeeApplicationHandle"
    />
  </div>
</template>

<script>
import {
  GetApplyPayment,
  SaveApplyPayment,
  GetPaymentAccount,
  ReferenceMonthlyDocuments,
  AdGetApplyPayment,
  AdSaveApplyPayment,
  ConfirmRefrenceAndGetDetailData,
  GetPromoteDetailInfo,
  GetExpenseApplyPayment,
  GetExpenseApplyReferenceData,
  SavePayment
} from '@/api/finance'
import { GetBaseData } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import {
  number_format,
  parseTime,
  addClac,
  deepClone,
  getStrLength
} from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import ReferenceOrderList from '../PaymentOrderDetail/ReferenceOrderList'
import Approvedepartment from '@/components/Approvedepartment'
import { getCurrencyRateByCode } from '@/utils/purchaseSettlement'
import '@/styles/purchaseSettlement/index.scss'
import { debounce } from 'lodash'
import AddOrder from './AddOrder'
import FeeApplicationOrder from './FeeApplicationOrder'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'CreatePayment',
  directives: { waves },
  components: {
    UploadFile,
    ReferenceOrderList,
    Approvedepartment,
    AddOrder,
    BottomPopover,
    CommonTable,
    FeeApplicationOrder
  },
  data() {
    return {
      canEdit: false,
      flag: this.$route.query.type || this.$route.query.flag, // 1 新增 2 修改 3 查看
      backPath: this.$route.query.backPath || this.$route.query.backUrl,
      modular_key: '', // 业务模块key
      formdata: {},
      loading: false,
      saveLoading: false,
      listLoading: false,
      baseInfo: {},
      apiList: {
        RedManSettlement: GetApplyPayment
      },
      saveApiList: {
        RedManSettlement: SaveApplyPayment,
        AdSettlementList: AdSaveApplyPayment
      },
      multipleSelection: [],
      company_fund: [],
      request_amount_total: 0,
      companyFundLoading: false,
      companyFundList: [],
      detailQuery: {}, // 引用单据查询条件
      detailsList: [],
      activeTabName: 'businessDetails',
      visible: false,
      bottomPopoverHeight: 250,
      clientHeight: 680,
      detailTotal: 0,
      detailsListLoading: false,
      detailsFieldFnMethod:
        'ERPAssistant.Api.Controllers.AdPaymentOrderController.GetApplyPayment',
      business_id: undefined,
      detailApiList: {
        businessDetails: GetPromoteDetailInfo
      },
      rules: {
        paid_type: [
          { required: true, message: '请选择付款方式', trigger: 'change' }
        ],
        company_fund_id: [
          { required: true, message: '请选择收款账号', trigger: 'change' }
        ],
        currency_code: [
          { required: true, message: '请选择币种', trigger: 'change' }
        ],
        currency_rate: [
          { required: true, message: '请选择汇率', trigger: 'change' }
        ],
        payable_date: [
          { required: true, message: '请选择计划付款时间', trigger: 'change' }
        ],
        payment_purpose: [
          {
            validator: this.checkLength,
            trigger: 'blur'
          }
        ],
        tax_amount: [
          { required: true, message: '税额是必填的', trigger: 'blur' }
        ],
        payment_description: [
          { required: true, message: '内部审批事由说明，必填', trigger: 'blur' }
        ]
      },
      // 费用申请单
      feeApplicationShow: false,
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7
        }
      },
      FlowForm: {}
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    businessNoCom() {
      return function(row) {
        return row.business_line_num
          ? `${row.business_no}-${row.business_line_num}`
          : row.business_no
      }
    }
  },
  watch: {
    // 监听列表数据，添加唯一值
    'formdata.detail_list': {
      handler: function(newVal) {
        if (this.flag < 3) {
          this.detailAttrCode()
        }
      },
      deep: true // 深度监听
    },
    business_id: {
      handler: function(newVal) {
        if (newVal) {
          this.getDetailList()
        }
      },
      deep: true // 深度监听
    },

    'formdata.tax_amount': {
      immediate: true,
      handler(newVal) {
        if (this.formdata.customer_type === 1) {
          this.formdata.untax_payable_amount =
            this.request_amount_total - newVal
        }
      }
    },

    request_amount_total: {
      immediate: true,
      handler(newVal) {
        if (this.formdata.customer_type === 1) {
          this.formdata.untax_payable_amount =
            newVal - this.formdata.tax_amount
        }
      }
    }
  },
  created() {
    if (this.backPath.indexOf('monthlyAccountingList') >= 0) {
      this.modular_key = 'RedManSettlement'
      this.getDetail()
    } else if (this.backPath.indexOf('AdSettlementList') >= 0) {
      this.modular_key = 'AdSettlementList'
      this.initOrder()
    } else if (this.backPath.indexOf('ExpenseApplicationDetailModule') >= 0) {
      this.modular_key = 'ExpenseApplicationDetailModule'
      this.feeApplicationShow = true
      this.getExpenseApplyPayment()
    }
    this.getInfo()
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    deepClone,
    getStrLength,
    checkLength(rule, value, callback) {
      if (
        this.formdata.customer_type === 1 &&
        (!value || value.trim() === '')
      ) {
        callback(new Error('付款用途是必填的'))
      } else if (value && this.getStrLength(value) > 36) {
        callback(new Error('输入长度不能超过36个字符'))
      } else {
        callback()
      }
    },
    getInfo() {
      const params = {
        codetypes: 'paid_type,currency,biz_customer_type'
      }
      if (!this.feeApplicationShow) {
        params.codetypes =
          'paid_type,paid_account_kol,currency,biz_customer_type'
      }
      GetBaseData(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          // 遍历biz_customer_type数组，并将每个对象的value属性转为整数
          this.baseInfo.biz_customer_type.forEach((item) => {
            item.value = parseInt(item.value)
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取费用申请单详情
    getExpenseApplyPayment() {
      const { businessId } = this.$route.query
      GetExpenseApplyPayment({ ids: businessId }).then(async(res) => {
        if (res.data.res_status_code === '0') {
          const info = res.data.res_content
          info.payable_date = this.parseTime(info.payable_date)
          info.arrival_date = this.parseTime(info.arrival_date)
          !info.payment_no ? (info.payment_no = '待生成') : ''
          !info.company_fund_id ? (info.company_fund_id = null) : ''
          !info.request_status ? (info.request_status_name = '草稿') : ''
          this.formdata = deepClone(info)
          // 处理付款公司
          if (this.formdata.paid_account && this.formdata.paid_account_name) {
            const list = [
              {
                name: this.formdata.paid_account_name,
                value: this.formdata.paid_account
              }
            ]
            this.$set(this.baseInfo, 'paid_account_kol', list)
          }
          this.setPayType(this.formdata)
          this.changeRate()
          this.remoteDebounce(this.formdata.provider_name)
          this.$set(this.formdata, 'detail_list', info.detail_list)
          this.$nextTick(() => {
            this.$refs.ruleForm.clearValidate()
          })
        }
      })
    },
    async getDetail() {
      const listQuery = Object.assign(
        {},
        JSON.parse(localStorage.getItem(this.$route.name))
      )
      // this.loading = true
      await this.apiList[this.modular_key](listQuery).then(async(res) => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const info = res.data.res_content
          info.payable_date = this.parseTime(info.payable_date)
          info.arrival_date = this.parseTime(info.arrival_date)
          !info.payment_no ? (info.payment_no = '待生成') : ''
          !info.company_fund_id ? (info.company_fund_id = null) : ''
          !info.request_status ? (info.request_status_name = '草稿') : ''
          !info.paid_account
            ? (info.paid_account = this.baseInfo.paid_account_kol[0].value)
            : ''
          this.formdata = deepClone(info)
          this.setPayType(this.formdata)

          this.changeRate(this.formdata)
          this.remoteDebounce(this.formdata.payment_company)

          this.$nextTick(() => {
            this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 初始化广告付款单据
    initOrder() {
      const { businessId } = this.$route.query
      AdGetApplyPayment({ ids: businessId }).then(async(res) => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const info = res.data.res_content
          info.payable_date = this.parseTime(info.payable_date)
          info.arrival_date = this.parseTime(info.arrival_date)
          !info.payment_no ? (info.payment_no = '待生成') : ''
          !info.company_fund_id ? (info.company_fund_id = null) : ''
          !info.request_status ? (info.request_status_name = '草稿') : ''

          this.formdata = deepClone(info)
          this.setPayType(this.formdata)
          this.changeRate()
          this.formdata.biz_customer_id && this.remoteInitOrderDebounce(this.formdata.biz_customer_id)
          this.$nextTick(() => {
            this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取广告源单详情明细列表
    getDetailList() {
      this.detailsListLoading = true
      this.detailApiList[this.activeTabName]({
        business_id: this.business_id
      }).then((response) => {
        this.detailsListLoading = false
        if (response.data.res_status_code === '0') {
          this.detailsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },
    // 删除明细行数据
    handleBatchDel() {
      if (this.multipleSelection.length <= 0) {
        return
      }
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.$index == item.$index) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'detail_list', list)
        })
        .catch((err) => {
          console.log(err)
        })
    },
    // 引用费用申请单
    feeApplicationOrderHandle() {
      this.detailQuery.provider_name = this.formdata.provider_name // 供应商
      this.detailQuery.payment_company_no = this.formdata.payment_company_no
      this.detailQuery.payment_company_name = this.formdata.paid_account_name
      this.detailQuery.currency = this.formdata.currency_code
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        const filter_list =
          this.formdata.detail_list &&
          this.formdata.detail_list.map((item) => item.business_id)
        this.detailQuery.ids = filter_list.join(',') || ''
      } else {
        this.detailQuery.ids = ''
      }
      this.$nextTick(() => {
        this.$refs.FeeApplicationOrder.handleOpen()
      })
    },
    FeeApplicationHandle(list) {
      if (list.length < 1) return false
      // 调用接口
      const citeList = deepClone(list)
      const ids = citeList.map((element) => element.id).join(',')
      const query = { ids }
      GetExpenseApplyReferenceData(query).then((res) => {
        if (res.data.res_status_code === '0') {
          const detail_list = res.data.res_content
          const cpData = [...this.formdata.detail_list, ...detail_list]
          this.$set(this.formdata, 'detail_list', cpData)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 引用单据
    referenceOrder() {
      if (this.modular_key == 'RedManSettlement') {
        this.detailQuery.provider_id = this.formdata.provider_id
        this.detailQuery.provider_name = this.formdata.provider_name
        const idList = []
        this.formdata.detail_list &&
          this.formdata.detail_list.forEach((element) => {
            idList.push(element.business_no)
          })
        this.detailQuery.ids = idList.join(',')
        this.$nextTick(() => {
          this.$refs.referenceOrderList.open()
        })
      } else if (this.modular_key == 'AdSettlementList') {
        const filter_list =
          this.formdata.detail_list &&
          this.formdata.detail_list.map((item) => item.business_id)
        this.detailQuery = {
          provider_id: this.formdata.provider_id,
          provider_name: this.formdata.provider_name,
          business_ids: filter_list.join(',') || ''
        }
        this.$refs.addOrder && this.$refs.addOrder.handleOpen()
      }
    },
    // 红人付款引用传过来的值
    redGetOrderData(list, type) {
      if (list.length < 1) return
      const citeList = deepClone(list)
      const ids = citeList.map((element) => element.id).join(',')
      const query = { ids }
      // 区分引用单据是直播对账单和电商对账单
      if (type === 'MonthlyAccountingList') {
        query.payment_type = 1
      } else if (type === 'LiveBilling') {
        query.payment_type = 2
      }
      ReferenceMonthlyDocuments(query).then((res) => {
        if (res.data.res_status_code === '0') {
          const detail_list = res.data.res_content
          const cpData = [...this.formdata.detail_list, ...detail_list]
          this.$set(this.formdata, 'detail_list', cpData)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 广告付款引用过来的值
    adGetOrderData(list) {
      if (list.length < 1) return false
      const ids_list = list.map((item) => item.id) || []
      const filter_list =
        this.formdata.detail_list &&
        this.formdata.detail_list.map((item) => item.business_id)
      const params = {
        ids: ids_list.join(',') || '',
        business_ids: filter_list.join(',') || ''
      }
      ConfirmRefrenceAndGetDetailData({ ...params }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const detail_list = res.data.res_content
          const copyData = deepClone(this.formdata)
          copyData.detail_list = [...this.formdata.detail_list, ...detail_list]
          this.$set(this, 'formdata', copyData)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleRequestAmountChange(val, item, index) {
      if (this.modular_key == 'RedManSettlement') {
        if (item.invoice_status === 0) {
          // 未开票时，本次申请金额不能>未申请付款
          if (val > item.unpaid_amount) {
            item.request_amount = ''
          }
        } else {
          // 已开票时，可支付最大金额 = 已开票金额 - 已付款金额
          item.canPaidAmount = item.invoice_amount - item.paid_amount
          if (item.canPaidAmount >= item.unpaid_amount) {
            // 则本次申请金额不能>未申请付款
            if (val > item.unpaid_amount) {
              item.request_amount = ''
            }
          } else if (item.canPaidAmount < item.unpaid_amount) {
            // 开票金额<未申请付款时
            // 则本次申请金额不能>开票金额
            if (val > item.canPaidAmount) {
              this.$message({
                type: 'warning',
                message: '本次申请金额不能大于开票金额'
              })
              item.request_amount = ''
            }
          }
        }
      }
      if (this.modular_key === 'AdSettlementList') {
        if (val > item.unpaid_amount) {
          item.request_amount = undefined
        }
      }
      // 费用申单
      if (this.modular_key === 'ExpenseApplicationDetailModule') {
        if (val < 0) {
          item.request_amount = ''
        }
        if (val > item.unpaid_amount) {
          this.$nextTick(() => {
            item.request_amount = item.unpaid_amount
          })
        }
      }
    },
    // 根据币种更新汇率
    changeRate() {
      if (this.formdata.currency_code) {
        getCurrencyRateByCode({
          currency_code: this.formdata.currency_code
        }).then((data) => {
          this.$set(this.formdata, 'currency_rate', data)
        })
      }
    },
    // company_id: this.formdata.provider_id
    remoteDebounce: debounce(function(query) {
      GetPaymentAccount({ company_body: query }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.companyFundList = response.data.res_content
          this.companyFundLoading = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }, 600),

    remoteInitOrderDebounce: debounce(function(query) {
      GetPaymentAccount({ company_id: query }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.companyFundList = response.data.res_content
          this.companyFundLoading = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }, 600),
    
    remoteMethod(query) {
      if (query !== '') {
        this.companyFundLoading = true
        this.remoteDebounce(query)
      } else {
        this.companyFundList = []
      }
    },
    savePrepaymentOrder() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          const formdata = deepClone(this.formdata)
          let isZeroFlag = true
          if (formdata.detail_list.length < 1) {
            return this.$message({
              type: 'warning',
              message: '请至少选择保存一条明细数据'
            })
          } else {
            if (this.modular_key == 'RedManSettlement') {
              formdata.detail_list.forEach((element) => {
                if (element.request_amount === 0) {
                  isZeroFlag = false
                }
              })
            }
            if (this.modular_key === 'ExpenseApplicationDetailModule') {
              this.formdata['detail_list'].forEach((item, index) => {
                item.line_num = index + 1
              })
            }
          }
          if (!isZeroFlag) {
            return this.$message({
              type: 'warning',
              message: '本次申请金额不能为0'
            })
          }
          if (this.request_amount_total <= 0) {
            return this.$message({
              type: 'warning',
              message: '本次付款总金额需大于0'
            })
          }

          if (
            this.formdata.customer_type === 1 &&
            this.formdata.untax_payable_amount < 0
          ) {
            return this.$message({
              type: 'warning',
              message: '实际支付金额金额需大于0'
            })
          }
          this.$refs.approvedepartment.getDepartmentList()
        }
      })
    },
    DepIdFunc(data) {
      this.$set(this.formdata, 'department_id', data)
      this.$set(this.FlowForm, 'department_id', data)
      this.saveSumbit()
    },
    saveSumbit() {
      const formdata = deepClone(this.formdata)
      formdata.payable_amount = this.request_amount_total
      formdata.tax_amount = parseFloat(formdata.tax_amount) // 税额改成浮点型
      if (this.modular_key === 'AdSettlementList') {
        formdata.payment_rmb_amount =
          formdata.payable_amount * formdata.currency_rate
      }
      this.saveLoading = true
      if (this.feeApplicationShow) {
        const params = {
          docModel: 'ErpaPaymentRequest',
          formData: JSON.stringify({ ...formdata })
        }
        // 若其他参数为空则不传递
        Object.keys(this.FlowForm).length > 0 &&
          this.$set(params, 'FlowForm', this.FlowForm)
        // 保留，后续中台审批需要
        // const paramsObj = {
        //   module: 'tms',
        //   params: { ...params }
        // }
        // Apis['SaveDocumentAndSubmitApproval'](paramsObj).then(response => {
        SavePayment({ ...params })
          .then((response) => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.closeCurrentPage()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
          .finally(() => {
            this.saveLoading = false
          })
      } else {
        this.saveApiList[this.modular_key](formdata).then((res) => {
          this.saveLoading = false
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.closeCurrentPage()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 合计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['request_amount'] = data.map((item) =>
        Number(item['request_amount'])
      )
      values['unpaid_amount'] = data.map((item) =>
        Number(item['unpaid_amount'])
      )
      values['src_order_amount'] = data.map((item) =>
        Number(item['src_order_amount'])
      )
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'request_amount':
            this.$set(
              this,
              'request_amount_total',
              this.sum(values['request_amount'])
            )
            sums[index] = this.number_format(this.request_amount_total)
            break
          case 'hr_offers_amount':
            sums[index] = this.sum(values['hr_offers_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'src_order_amount':
            sums[index] = this.sum(values['src_order_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    // 源单详情明细列表合计
    getDetailSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['promote_amount'] = data.map((item) =>
        Number(item['promote_amount'])
      )
      values['hr_offers_amount'] = data.map((item) =>
        Number(item['hr_offers_amount'])
      )
      values['com_profit_amount'] = data.map((item) =>
        Number(item['com_profit_amount'])
      )
      values['income_amount'] = data.map((item) =>
        Number(item['income_amount'])
      )
      values['expend_amount'] = data.map((item) =>
        Number(item['expend_amount'])
      )
      values['hr_service_amount'] = data.map((item) =>
        Number(item['hr_service_amount'])
      )
      values['invoice_amount'] = data.map((item) =>
        Number(item['invoice_amount'])
      )
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'promote_amount':
            sums[index] = this.sum(values['promote_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_offers_amount':
            sums[index] = this.sum(values['hr_offers_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'com_profit_amount':
            sums[index] = this.sum(values['com_profit_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'income_amount':
            sums[index] = this.sum(values['income_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'expend_amount':
            sums[index] = this.sum(values['expend_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_service_amount':
            sums[index] = this.sum(values['hr_service_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'invoice_amount':
            sums[index] = this.sum(values['invoice_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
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
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        this.flag < 3 &&
        (column.property == 'request_amount' || column.property == 'remark')
      ) {
        return 'inputCell'
      }
      if (this.flag == 1 && column.property == 'unpaid_amount') {
        return 'cp'
      }
    },
    headerCellClass({ row, column, rowIndex, columnIndex }) {
      if (this.flag == 1 && column.property == 'request_amount') {
        return 'cp headerstyle2'
      } else {
        return 'headerstyle2'
      }
    },
    handleCellClick(row, column) {
      if (this.flag == 1 && column.property == 'unpaid_amount') {
        if (row.src_order_type == 30) {
          this.$set(row, 'request_amount', -row.unpaid_amount)
        } else {
          this.$set(row, 'request_amount', row.unpaid_amount)
        }
      }
      // 广告付款单点击显示明细列表
      if (this.modular_key == 'AdSettlementList') {
        this.business_id = row.business_id
        this.visible = true
      } else if (this.visible == true) {
        this.visible = false
      }
    },
    handleHeaderClick(column) {
      if (this.flag == 1 && column.property == 'request_amount') {
        this.formdata.detail_list.forEach((item) => {
          if (item.src_order_type == 30) {
            this.$set(item, 'request_amount', -item.unpaid_amount)
          } else {
            this.$set(item, 'request_amount', item.unpaid_amount)
          }
        })
      }
    },
    // 选中事件
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 明细列表添加唯一值
    detailAttrCode() {
      this.formdata.detail_list &&
        this.formdata.detail_list.forEach((item, index) => {
          item['$index'] = index
        })
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      const pathType =
        this.modular_key === 'RedManSettlement' ? 'name' : 'path'
      if (this.backPath) {
        this.$router.push({
          [pathType]: this.backPath,
          query: {
            t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    },
    changeCompany() {
      this.setPayType(this.formdata)
    },
    changeSKAccount() {
      const { company_fund_id } = this.formdata
      this.companyFundList.forEach((item) => {
        if (item.id === company_fund_id) {
          this.$set(this.formdata, 'swift_code', item.swift_code)
          if (['ExpenseApplicationDetailModule','AdSettlementList'].includes(this.modular_key)) {
            this.$set(this.formdata, 'paid_bank_name', item.open_bank_name)
            this.$set(this.formdata,'paid_company_accountnum',item.account_no)
            this.$set(this.formdata,'paid_company_bank',item.bank_branch_name)
            this.$set(this.formdata,'payment_company',item.acc_name)
          }
        }
      })
      this.setPayType(this.formdata)
    },

    /**
     * 设置付款方式
     * @param {Object} params - 参数对象
     * @param {number} params.loading_fee_type - 费用单类型
     * @param {string} params.paid_account - 付款主体
     * @param {string} params.currency_code - 币种
     */
    setPayType(params) {
      // 1. 【费用单列表】 费用单类型为 关税，loading_fee_type = 5,   付款方式     只能【自动扣款】
      // 2. 付款主体为香港芳星、香港其然(org_code = 002),   付款方式     只能【网银】
      // 3. 付款主体不为香港芳星、香港其然(org_code !=002),且币种不为人民币(currency_code !='CNY') ,付款方式是【购付汇】；
      // 4. 付款主体不为香港芳星、香港其然(org_code !=002),且币种为人民币(currency_code ='CNY') ,  且swift_code不为空，付款方式是【购付汇】
      // 5. 付款主体不为香港芳星、香港其然(org_code !=002),  且swift_code为空，付款方式 默认 【银企直联】 下拉框不禁用
      // 6. 广告结算单新建广告付款单时，界面现在默认付款方式是网银，需要修改为默认付款方式为：银企直联 下拉框不禁用
      const { loading_fee_type, paid_account, currency_code } = params
      const typeMapping = {
        '5': { paid_type: '6', canEdit: true }, // 关税，自动扣款
        '011': { paid_type: '1', canEdit: true },
        '002': { paid_type: '1', canEdit: true }, // 香港芳星、香港其然，网银
        'nonCNY': { paid_type: '5', canEdit: true }, // 非人民币，购付汇
        'adSettlementList': { paid_type: '4', canEdit: false } // 广告付款单，银企直联
      }

      let condition = 'default'
      if (loading_fee_type === '5') {
        condition = '5'
      } else if (paid_account === '002' || paid_account === '011') {
        condition = '002'
      } else if (currency_code !== 'CNY') {
        condition = 'nonCNY'
      } else if (this.modular_key === 'AdSettlementList') {
        condition = 'adSettlementList'
      }

      if (condition !== 'default') {
        this.$set(this.formdata, 'paid_type', '')
        this.canEdit = false // 默认不可编辑
        this.$set(this.formdata, 'paid_type', typeMapping[condition].paid_type)
        this.canEdit = typeMapping[condition].canEdit
      } else {
        // 如果没有匹配的条件，可以在这里设置默认行为
      }
    }
  }
}
</script>
