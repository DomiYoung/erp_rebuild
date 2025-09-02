<!--
 * @Descripttion: 备用金打款详情
 * @Author: etong
 * @Date: 2022-04-28 10:46:59
 * @LastEditors: your name
 * @LastEditTime: 2023-01-12 13:36:18
-->
<template>
  <div v-loading="detailLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col
:xs="24"
:sm="24"
:md="24"
:lg="19"
:xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <el-button
size="mini"
class="hasIcon-btn color333"
type="default"
icon="el-icon-back"
@click="closeCurrentPage">返回</el-button>
                  <el-button
v-if="+flagType == 3&&formdata.is_paid==0"
icon="el-icon-edit"
size="mini"
class="hasIcon-btn primary-btn"
type="primary"
@click="handleEdit(2)">去编辑</el-button>
                  <el-button
v-if="+flagType == 3&&formdata.is_paid==0"
size="mini"
class="hasIcon-btn primary-btn"
type="primary"
@click="openRemarkDialog">打款标记</el-button>
                  <el-button
v-if="+flagType == 3&&formdata.is_paid==4"
size="mini"
class="hasIcon-btn primary-btn"
type="primary"
@click="openCancelRemarkDialog">解除标记</el-button>
                  <el-button
v-if="+flagType == 3&&(formdata.is_paid === 0||formdata.is_paid === 4)"
icon="el-icon-edit"
size="mini"
class="hasIcon-btn primary-btn"
type="primary"
@click="handleAlipayTransList()">手动确认打款</el-button>
                  <el-button
v-waves
v-if="+flagType<3"
:loading="saveLoading"
size="mini"
class="primary-btn"
type="primary"
@click="handleSave()">保存</el-button>
                </el-col>
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card class="pd10">
          <el-row class="flex_between_stretch fw">
            <el-col
:xs="24"
:sm="24"
:md="24"
:lg="19"
:xl="19">
              <el-form
ref="ruleForm"
:model="formdata"
:rules="rules"
class="pd10"
label-width="110px">
                <el-row :gutter="20">
                  <el-col :span="6">
                    <el-form-item label="类型" prop="source_type">
                      <el-select
v-trim
v-model="formdata.source_type"
:disabled="flagType== 3"
class="filter-item w100"
clearable
placeholder="请选择"
@change="handleChangeSourceType($event)">
                        <el-option
v-for="item in baseInfoInt.petty_cash_source_type"
:key="item.value + item.name"
:label="item.name"
:value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="打款方式" prop="remittance_mode">
                      <el-select
v-trim
v-model="formdata.remittance_mode"
:disabled="flagType== 3||formdata.source_type===0"
class="filter-item w100"
clearable
placeholder="请选择"
@change="changeRemittanceMode">
                        <el-option
v-for="item in baseInfoInt.petty_cash_remittance_base_status"
:key="item.value + item.name"
:label="item.name"
:value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6" class="hasTipMsg">
                    <el-form-item label="原始单号" prop="src_tid">
                      <div class="flex_between_center">
                        <el-input
                          v-model.trim="formdata.src_tid"
                          disabled
                          class="flex_grow"
                          clearable />
                        <el-button
                          :disabled="flagType== 3 ||formdata.source_type===0"
                          icon="el-icon-more"
                          style="padding: 7px 5px;"
                          @click="referenceDocuments"/>
                      </div>
                      <div v-if="formdata.trade_no" class="fz-s addcolor">
                        <span>JY:{{ number_format(formdata.totalmny) }}元;</span>
                        <span>还剩{{ number_format(formdata.balance_amount) }}元</span>
                      </div>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="店铺名称" prop="shop_name">
                      <el-input v-model.trim="formdata.shop_name" disabled clearable />
                    </el-form-item>
                  </el-col>

                </el-row>
                <el-row :gutter="20">
                  <el-col :span="6" class="hasTipMsg">
                    <el-form-item label="支付宝订单号/交易号" prop="wangwang_id">
                      <el-input
                        v-model.trim="formdata.wangwang_id"
                        :disabled="flagType== 3||(formdata.source_type===1&&formdata.remittance_mode===0)"
                        clearable
                        @change="handleChangeWangwangId"/>
                      <div
                        v-if="formdata.is_record && formdata.wangwang_id"
                        class="fz-s addcolor cp"
                        @click="showRecordDetailDialog(1,'wangwang_id','wangwang_id')">此订单号/交易号曾已记录！</div>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="款项类型" prop="payment_type">
                      <el-select
                        v-model.trim="formdata.payment_type"
                        :disabled="flagType == 3"
                        clearable
                        filterable
                        placeholder="款项类型"
                        class="w100"
                        @change="handleChangeMasterPaymentType"
                      >
                        <el-option
v-for="item in baseInfoInt.petty_cash_payment_type"
:key="item.value"
:label="item.name"
:value="item.value" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6" class="hasTipMsg">
                    <el-form-item label="支付宝账号" prop="alipay_account_no">
                      <el-input
                        v-model.trim="formdata.alipay_account_no"
                        :disabled="flagType== 3||(formdata.source_type===1&&formdata.remittance_mode===1)"
                        placeholder="请填写"
                        clearable
                        @change="handleChangeAlipayNo"/>
                      <div
                        v-if="formdata.account_record && formdata.alipay_account_no"
                        class="fz-s addcolor cp"
                        @click="showRecordDetailDialog(2,'alipay_no','alipay_account_no')">此支付宝账号曾已记录！</div>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="账户真实姓名" prop="cust_real_name">
                      <el-input
                        v-model.trim="formdata.cust_real_name"
                        :disabled="flagType== 3||(formdata.source_type===1&&formdata.remittance_mode===1)"
                        placeholder="请填写"
                        clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="20">
                  <el-col :span="6">
                    <el-form-item label="付款公司" prop="paid_company">
                      <el-select
                        v-trim
                        v-model="formdata.paid_company"
                        :disabled="flagType== 3 || !!formdata.trade_no"
                        class="filter-item w100"
                        clearable
                        placeholder="请选择">
                        <el-option
                          v-for="item in baseInfo.petty_cash_remittance_company"
                          :key="item.value + item.name"
                          :label="item.name"
                          :value="item.value.toString()"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="金额" prop="paid_amount">
                      <el-input-number
v-trim
v-model="formdata.paid_amount"
:min="formdata.payment_type==1?0:-9999999"
:precision="2"
:controls="false"
:disabled="flagType==3"
:placeholder="formdata.payment_type==1?'金额请填正数':'金额请填负数'"
clearable
class="w100 text-left" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="备注" prop="remark">
                      <el-input
v-model.trim="formdata.remark"
:disabled="flagType == 3"
placeholder="请填写"
class="w100" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row v-if="(formdata.is_record && formdata.wangwang_id) || (formdata.account_record && formdata.alipay_account_no)" :gutter="20">
                  <el-col :span="6">
                    <el-form-item label="其他付款账号" prop="other_alipay_no">
                      <el-select
v-trim
v-model="formdata.other_alipay_no"
:disabled="flagType== 3||formdata.is_company_no===1"
:remote-method="remoteMethod"
remote
allow-create
class="w100"
filterable
clearable
placeholder="填写方式：账号姓名-账号">
                        <el-option
v-for="item in alipayList"
:key="item.other_alipay_no"
:label="item.other_alipay_no"
:value="item.other_alipay_no"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6" style="margin-left: 110px;">
                    <el-checkbox
v-model.trim="formdata.is_company_no"
:true-label="1"
:disabled="flagType== 3"
:false-label="0">仍使用芳星账号给���户付款</el-checkbox>
                  </el-col>
                </el-row>
                <el-row :gutter="20">
                  <el-col>
                    <el-form-item label="上传截图" prop="image_url">
                      <UploadFile
                        :files="formdata.image_url"
                        :is-allow="flagType!=3"
                        :disabled="flagType == 3"
                        :max-files="999"
                        :accepted-files="'.jpg,.png,'"
                        @changeFile="uploadFile"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-tabs
v-trim
v-if="formdata.is_paid===1"
v-model="activeTab"
@tab-click="handleClick">
                  <el-tab-pane label="金额明细" name="AmountDetailList"/>
                  <el-tab-pane label="打款凭证" name="AlipayDetailList"/>
                  <el-tab-pane label="流水明细" name="ExportDetailList"/>
                </el-tabs>
                <el-row v-if="flagType!=3" class="mg_bom_10 flex_between_center">
                  <el-col :span="14">
                    <el-button
v-waves
:disabled="!multipleSelection.length"
class="filter-item"
round
type="default"
icon="el-icon-close"
@click="handleBatchDel()">删除
                      <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                    </el-button>
                  </el-col>
                  <el-col :span="10" class="text-right">
                    <el-button
v-waves
:disabled="formdata.paid_amount===undefined || isSameAmountTotal"
class="filter-item hasIcon-btn primary-btn"
round
type="primary"
icon="el-icon-plus"
@click="addOrder()">新增</el-button>
                    <el-button
v-waves
:disabled="!formdata.trade_no"
class="filter-item hasIcon-btn"
round
type="default"
icon="el-icon-plus"
@click="referenceDocuments()">引用单据</el-button>
                  </el-col>
                </el-row>
                <div v-if="activeTab==='AmountDetailList'">
                  <CommonTable
                    ref="commonTable2"
                    :list="formdata.detail_list1"
                    :total="0"
                    :field-conf-method="function_method1"
                    :list-loading="detailsListLoading"
                    :summary-method="summaryMethod"
                    :selection="+flagType != 3"
                    :cell-class-name="cellClassName"
                    :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
                    @getSelectionData="getSelectionData"
                    @handleSelectionChangeAll="handleSelectionChangeAll"
                  >
                    <template slot="payment_type" slot-scope="scope">
                      <span v-if="+flagType==3 || scope.row.refund_no">{{ scope.row.payment_type_name }}</span>
                      <el-form-item
                        v-else
                        :prop="'detail_list1.'+scope.index+'.payment_type'"
                        :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                        :show-message="false"
                        :label-width="'0'">
                        <el-select
                          v-model.trim="scope.row.payment_type"
                          clearable
                          filterable
                          placeholder="款项类型"
                          class="w100"
                          @change="changeCurrentRowPaymentType(scope.row)"
                        >
                          <el-option
v-for="item in baseInfoInt.petty_cash_payment_type"
:key="item.value"
:label="item.name"
:value="item.value" />
                        </el-select>
                      </el-form-item>
                    </template>
                    <template slot="paid_amount" slot-scope="scope">
                      <span v-if="+flagType==3 || scope.row.refund_no">{{ number_format(scope.row.paid_amount) }}</span>
                      <el-form-item
                        v-else
                        :prop="'detail_list1.'+scope.index+'.paid_amount'"
                        :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                        :show-message="false"
                        :label-width="'0'">
                        <el-input-number
:precision="2"
v-model.trim="scope.row.paid_amount"
:min="scope.row.payment_type==1?0:-9999999"
:controls="false"
:placeholder="scope.row.payment_type==1?'金额请填正数':'金额请填负数'"
class="inputNum w100 text-right"
size="mini"
@focus="focus($event)" />
                      </el-form-item>
                    </template>
                    <template slot="paid_type" slot-scope="scope">
                      <span v-if="+flagType==3">{{ scope.row.paid_type_name }}</span>
                      <el-form-item
                        v-else
                        :prop="'detail_list1.'+scope.index+'.paid_type'"
                        :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                        :show-message="false"
                        :label-width="'0'">
                        <el-select
                          v-model.trim="scope.row.paid_type"
                          clearable
                          filterable
                          placeholder="打款类型"
                          class="w100"
                        >
                          <el-option
v-for="item in baseInfoInt.petty_cash_paid_type"
:key="item.value"
:label="item.name"
:value="item.value" />
                        </el-select>
                      </el-form-item>
                    </template>
                    <template slot="reason" slot-scope="scope">
                      <span v-if="+flagType==3">{{ scope.row.reason }}</span>
                      <el-form-item
                        v-else
                        :prop="'detail_list1.'+scope.index+'.reason'"
                        :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                        :show-message="false"
                        :label-width="'0'">
                        <el-input v-model.trim="scope.row.reason" clear="w100" @focus="focus($event)" />
                      </el-form-item>
                    </template>
                  </CommonTable>
                </div>
                <div v-if="activeTab==='AlipayDetailList'" class="lookTop">
                  <el-row v-for="(item,index) in formdata.detail_list2" :key="index">
                    <el-col :span="10" class="fcol">
                      <div class="pp">
                        <span class="blod">流水号：</span>
                        <el-tooltip
:disabled="item.finance_num.split(',').length<2"
:content="item.finance_num"
effect="light"
placement="top">
                          <span>({{ item.finance_num.split(',').length }}){{ item.finance_num.split(',')[0] }}</span>
                        </el-tooltip>
                      </div>
                      <div class="pp">
                        <span class="blod">打款金额：</span>
                        <span>{{ number_format(item.income) }}</span>
                      </div>
                      <div class="pp">
                        <span class="blod">确认打款信息人员：</span>
                        <span>{{ item.confirm_user_name }}</span>
                      </div>
                    </el-col>
                    <el-col :span="10" class="scol">
                      <div class="flex_between_center pp">
                        <div>
                          <span class="blod">打款时间：</span>
                          <span>{{ parseTime(item.timestamp) }}</span>
                        </div>
                        <div>
                          <span class="blod">确认时间：</span>
                          <span>{{ parseTime(item.confirm_paid_time) }}</span>
                        </div>
                      </div>
                      <div class="pp">
                        <div v-if="!item.batch_name">
                          <span v-if="formdata.remittance_mode==0">
                            <span class="blod">真实姓名/账号：</span>
                            <span>{{ item.reciprocal_account_name }}</span>
                          </span>
                          <span v-else>
                            <span class="blod">客户网名：</span>
                            <span>{{ item.wangwang_id }}</span>
                          </span>
                        </div>
                      </div>
                      <div class="pp">
                        <span class="blod">收款银行账户：</span>
                        <span>{{ item.bank_account }}</span>
                      </div>
                    </el-col>
                    <el-col :span="4" class="tcol pp">
                      <div class="sysClaim">
                        <div class="blod">
                          <span>【{{ item.manual_confirm_name }}】</span>
                          <span v-if="item.batch_name">【{{ item.batch_name }}】</span>
                        </div>
                        <div>{{ parseTime(item.confirm_paid_time) }}</div>
                      </div>
                      <div class="sysStatus" style="color:#7dc6d2">
                        {{ item.paid_status }}
                      </div>
                    </el-col>
                  </el-row>
                </div>
                <div v-if="activeTab==='ExportDetailList'">
                  <CommonTable
                    ref="commonTable3"
                    :list-loading="detailsListLoading"
                    :field-conf-method="function_method3"
                    :list="formdata.detail_list3"
                    :summary-method="null"
                    :total="0"
                  />
                </div>
              </el-form>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <AddOrder ref="addOrder" :filter_query="filter_query" @getOrderData="getOrderData" />
      <HandleClaimAplay ref="handleClaimAplay" @checkedOrderData="getDetail" />
      <el-dialog
:visible.sync="dialogTableVisible"
:append-to-body="true"
:close-on-click-modal="false"
title="记录详情"
width="600px">
        <CommonTable
          ref="commonTable4"
          :list-loading="recordListLoading"
          :field-conf-method="detail_function_method"
          :list="recordList"
          :summary-method="null"
          :total="detailTotal"
          :height="500"
        />
      </el-dialog>
      <el-dialog
        :visible.sync="dialogFormVisible"
        :rules="remarkRules"
        title="打款标记"
        append-to-body
        width="400px"
      >
        <el-form ref="remarkForm" :model="form">
          <el-form-item
            :rules="{
              required: true,
              message: '请输入标记理由',
              trigger: 'blur',
            }"
            label-width="100px"
            label="标记理由"
            prop="paid_reason"
          >
            <el-input
              :rows="4"
              v-model="form.paid_reason"
              type="textarea"
              placeholder="请输入标记理由"
            />
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="resetForm">取 消</el-button>
          <el-button :loading="btnRemarkLoading" type="primary" @click="setRemark">确 定</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import AddOrder from './AddOrder'
import HandleClaimAplay from './HandleClaimAplay'
import waves from '@/directive/waves' // Waves directive
import { number_format, deepClone, addClac, parseTime } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import FormApis from '@/api/commonPage/commonForm.js'
import SearchApis from '@/api/commonPage/commonList.js'
import { GetBaseDataInt, GetBaseData } from '@/api/common'
import Api from '@/api/pettyCashRemittance'
export default {
  name: 'PettyCashRemittanceDetail',
  components: {
    CommonTable,
    AddOrder,
    UploadFile,
    HandleClaimAplay
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    var validatetradeNo = (rule, value, callback) => {
      if (!value && this.formdata.source_type === 1) {
        callback(new Error('请填写订单编号'))
      } else {
        callback()
      }
    }
    var validateAlipayAccountNo = (rule, value, callback) => {
      const numRule = /[0-9a-zA-Z]{11}/
      const includeRule = value && value.indexOf('-')
      const emailRule = /^[A-Za-z0-9]+([_.][A-Za-z0-9]+)*@([A-Za-z0-9-]+\.)+[A-Za-z]{2,6}$/
      const noBlockValue = value && value.replace(/\s/g, '') // 去除字符串中所有的空格
      if (!noBlockValue && this.formdata.remittance_mode === 0 && this.formdata.source_type === 1) {
        callback(new Error('请填写支付宝账号'))
      } else if (!numRule.test(noBlockValue) && includeRule < 0 && !emailRule.test(noBlockValue)) {
        callback(new Error('请填写11位数字、邮箱或者含有-的支付宝账号'))
      } else {
        callback()
      }
    }
    var validatecustRealName = (rule, value, callback) => {
      if (!value && this.formdata.remittance_mode === 0 && this.formdata.source_type === 1) {
        callback(new Error('请填写账户真实姓名'))
      } else {
        callback()
      }
    }
    var validatewangwangId = (rule, value, callback) => {
      if (!value && this.formdata.source_type === 1 && this.formdata.remittance_mode === 1) {
        callback(new Error('请填写订单号/交易号'))
      } else {
        callback()
      }
    }
    var validateAlipayNo = (rule, value, callback) => {
      if (!value && !this.formdata.is_company_no) {
        callback(new Error('请填写其他付款账号或仍使用芳星账号给客户付款'))
      } else {
        callback()
      }
    }
    var validateMode = (rule, value, callback) => {
      if ((value === null || value === undefined || value === '') && this.formdata.source_type === 1) {
        callback(new Error('请选择是否原路退回'))
      } else {
        callback()
      }
    }
    return {
      flagType: this.$route.query.type,
      detailId: this.$route.query.id,
      module: 'nc',
      formdata: {
        detail_list1: [],
        detail_list2: [],
        detail_list3: [],
        paid_amount: 0
      },
      remarkRules: {
        paid_reason: [{ required: true, message: '请输入标记理由', trigger: 'change' }]
      },
      form: { paid_reason: '' },
      dialogFormVisible: false,
      btnRemarkLoading: false,
      cRkDialogVisible: false,
      del_list: [],
      function_method1: 'PettyCashRemittance.erp_refunds_tbl_edit.GetPageList',
      function_method3: 'PettyCashRemittanceExport.alipay_csv_tbl.GetPageList',
      detail_function_method: 'PettyCashRemittance.no.GetPageList',
      saveLoading: false,
      detailLoading: false,
      detailsListLoading: false,
      multipleSelection: [],
      filter_query: {},
      docModel: 'PettyCashRemittance',
      paidAmountTotal: 0,
      baseInfoInt: {},
      baseInfo: {},
      alipayList: [],
      activeTab: 'AmountDetailList',
      dialogTableVisible: false,
      recordList: [],
      recordListLoading: false,
      detailTotal: 0,
      rules: {
        trade_no: [{ validator: validatetradeNo, trigger: 'change' }],
        wangwang_id: [{ validator: validatewangwangId, trigger: 'blur' }],
        source_type: [{ required: true, message: '请选择类型', trigger: 'change' }],
        paid_company: [{ required: true, message: '请选择付款公司', trigger: 'change' }],
        remittance_mode: [{ validator: validateMode, trigger: 'change' }],
        other_alipay_no: [{ validator: validateAlipayNo, trigger: 'change' }],
        alipay_account_no: [{ validator: validateAlipayAccountNo, trigger: 'blur' }],
        cust_real_name: [{ validator: validatecustRealName, trigger: 'blur' }],
        payment_type: [{ required: true, message: '请选择款项类型', trigger: 'change' }],
        paid_amount: [{ required: true, message: '请填写金额', trigger: 'blur' }]
      }
    }
  },
  computed: {
    isSameAmountTotal() {
      if (this.formdata.paid_amount !== undefined) {
        return Number(this.formdata.paid_amount.toFixed(2)) === Number(this.paidAmountTotal.toFixed(2))
      }
      return false
    }
  },
  created() {
    this.getInfo()
    if (this.flagType > 1) {
      this.detailId && this.getDetail()
    } else {
      this.initOrder()
    }
  },
  methods: {
    number_format,
    deepClone,
    addClac,
    parseTime,
    /**
     * @description: 改变打款模式
     * @return {void}
     */
    changeRemittanceMode() {
      if (this.formdata.remittance_mode === 0) {
        this.$set(this.formdata, 'wangwang_id', undefined)
      }
      if (this.formdata.remittance_mode === 1) {
        this.$set(this.formdata, 'alipay_account_no', undefined)
        this.$set(this.formdata, 'cust_real_name', undefined)
      }
    },
    /**
     * @description: 重置打款标记表单
     * @return {void}
     */
    resetForm() {
      this.$refs['remarkForm'].clearValidate() // 清除验证
      this.$refs['remarkForm'].resetFields() // 重置表单
      this.dialogFormVisible = false
    },
    getInfo() {
      GetBaseDataInt({
        codetypes: 'petty_cash_source_type,petty_cash_remittance_base_status,petty_cash_paid_type,petty_cash_payment_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes: 'petty_cash_remittance_company'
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
    /**
     * @description: 打标
     * @return {void}
     */
    setRemark() {
      this.$refs['remarkForm'].validate((valid) => {
        if (valid) {
          this.SetPettyCashStatus('remark')
        } else {
          return false
        }
      })
    },
    /**
     * @description: 设置打标状态
     * @param {string} flag 标记类型
     * @return {void}
     */
    SetPettyCashStatus(flag) {
      const { id, is_paid } = this.formdata
      const params = { id, is_paid }
      if (flag === 'remark') {
        params.paid_reason = this.form.paid_reason
        this.btnRemarkLoading = true
      } else {
        this.btnCRkLoading = true
      }
      Api.SetPettyCashStatus({ ...params }).then(res => {
        if (res.data.res_status_code === '0') {
          if (flag === 'remark') {
            this.btnRemarkLoading = false
            this.resetForm()
            this.$message.success('标记成功!')
          } else {
            this.btnCRkLoading = false
            this.cRkDialogVisible = false
            this.$message.success('解除标记成功!')
          }
          this.getDetail()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 打开打标弹框
     * @return {void}
     */
    openRemarkDialog() {
      this.dialogFormVisible = true
    },
    /**
     * @description: 打开解除标记弹框
     * @return {void}
     */
    openCancelRemarkDialog() {
      this.$confirm(`确定解除标记?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(() => {
        this.SetPettyCashStatus('cancelRemark')
      })
    },
    /**
     * @description: 初始化订单
     * @return {void}
     */
    initOrder() {
      const formdata = {
        source_type: 1,
        remittance_mode: 0,
        paid_amount: undefined,
        payment_type: 1,
        detail_list1: [],
        detail_list2: [],
        detail_list3: []
      }
      this.$set(this, 'formdata', formdata)
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate()
      })
    },
    /**
     * @description: 获取详情
     * @return {void}
     */
    getDetail() {
      const queryData = {
        DocModel: this.docModel,
        id: this.detailId,
        queryName: this.docModel
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailLoading = true
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.detailLoading = false
          this.formdata = res.data.res_content.info
          this.formdata.trade_no && this.getAmountByTradeNo()
          this.handleChangeWangwangId(this.formdata.wangwang_id)
          this.handleChangeAlipayNo(this.formdata.alipay_account_no)
          this.getDetailList(1)
          if (this.formdata.is_paid === 1) {
            this.getDetailList(2)
            this.getDetailList(3)
          }
          this.$nextTick(() => {
            this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取详情列表
     * @param {number} type 类型
     * @return {void}
     */
    getDetailList(type) {
      const queryData = {
        DocModel: this.docModel,
        Query: {
          id: this.detailId
        },
        queryName: type === 1 ? 'GetPettyCashTKDetailList' : (type === 2 ? 'PettyCashReferenceAlipayVoucherList' : 'PettyCashReferenceAlipayTransList'),
        page_size: 99999,
        page_no: 1
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailsListLoading = true
      SearchApis.GetDocumentPageList({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list } = res.data.res_content
          this.$set(this.formdata, ['detail_list' + type], [])
          this.$nextTick(() => {
            this.$set(this.formdata, ['detail_list' + type], data_list)
            this.$forceUpdate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.detailsListLoading = false
      })
    },
    /**
     * @description: 根据JY单获取JY单金额及剩余金额
     * @return {void}
     */
    getAmountByTradeNo() {
      Api.GetTradeInfoByTradeNo({ trade_no: this.formdata.trade_no, id: this.formdata.id }).then(response => {
        if (+response.data.res_status_code === 0) {
          const res_content = response.data.res_content
          this.$set(this.formdata, 'totalmny', res_content.totalmny)
          this.$set(this.formdata, 'balance_amount', res_content.balance_amount)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 来源类型变更
     * @param {number} val 来源类型
     * @return {void}
     */
    handleChangeSourceType(val) {
      console.log(11, val)
      if (val === 0) {
        this.clearJYOrderData()
      }
    },

    /**
     * @description: 主收款类型变更 
     * @param {number} value 收款类型
     * @return {void}
     */
    handleChangeMasterPaymentType(value) {
      if (value === 2) { // 假设2代表"收款"
        this.$set(this.formdata, 'alipay_account_no', 'jinjia111@shjinjia.com.cn')
        this.$set(this.formdata, 'cust_real_name', '无锡芳星')
      } else {
        // 如果不是收款,清空这两个字段
        this.$set(this.formdata, 'alipay_account_no', '')
        this.$set(this.formdata, 'cust_real_name', '')
      }
      
      // 清空金额,保持原有逻辑
      this.$set(this.formdata, 'paid_amount', undefined)
    },

    /**
     * @description: 远程搜索
     * @param {string} query 搜索内容
     * @return {void}
     */
    remoteMethod(query) {
      const queryData = {
        DocModel: this.docModel,
        Query: {
          alipay_no: query
        },
        queryName: 'PettyCashReferenceOtherAlipayNoList'
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      if (query !== '') {
        SearchApis.GetList({
          ...params
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$set(this, 'alipayList', res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    /**
     * @description: 新增
     * @return {void}
     */
    addOrder() {
      const detail_list1 = [...this.formdata.detail_list1]
      const detailPaidAmountTotal = Number(this.paidAmountTotal.toFixed(2)) // 明细列表总金额分配
      const paidAmount = this.formdata.paid_amount ? this.formdata.paid_amount.toFixed(2) : 0 // 收(付)款总金额
      detail_list1.push({
        paid_amount: paidAmount - detailPaidAmountTotal,
        payment_type: detailPaidAmountTotal < paidAmount ? 1 : 2,
        is_reference: '否',
        paid_type: 7
      })
      this.$nextTick(() => {
        this.$set(this.formdata, 'detail_list1', detail_list1)
        this.$forceUpdate()
      })
    },
    /**
     * @description: 打开引用弹框
     * @return {void}
     */
    referenceDocuments() {
      const filter_list = this.formdata.detail_list1 && this.formdata.detail_list1.map(item => item.refund_no)
      this.filter_query = {
        src_tid: this.formdata.src_tid,
        id: this.formdata.id || 0,
        refund_list: filter_list && filter_list.join(',') || ''
      }
      this.$refs.addOrder && this.$refs.addOrder.handleOpen()
    },
    /**
     * @description: 引用单据回调事件
     * @param {array} citeList 引用列表
     * @param {object} referenceData 引用数据
     * @return {void}
     */
    getOrderData(citeList, referenceData) {
      // 情况一：JY单删除，清空详情的JY单号和相应信息并清空明细列表，无下一步操作
      // 情况二：选择无虚引用tk单, 清空明细列表，无下一步操作
      // 情况三：勾选tk单，JY改变时清空明细列表
      // 情况四：勾选tk单，JY未改变时，只替换金额分配数据

      let detail_list1 = [] // 详情明细列表
      let allList = [] // 详情明细列表+已引用列表
      const newCiteList = [] // 已引用tk单列表
      let initRefundList = [] // 详情tk单列表
      if (!referenceData.trade_no) {
        this.clearJYOrderData()
        return
      } else {
        // 情况二
        if (referenceData.is_quote === 1) {
          this.getJYOrderData(referenceData)
          this.saveDelIds()
          return this.$set(this.formdata, 'detail_list1', [])
        }
        // 情况四：JY单相同时
        if (referenceData.trade_no === this.formdata.trade_no) {
          detail_list1 = [...this.formdata.detail_list1]
          initRefundList = detail_list1.filter(item => item.refund_no).map(item => item.refund_no)
        }
        // 情况三：jy单不同时，清空详情明细列表数据并记录删除list
        else {
          this.saveDelIds()
        }
        this.getJYOrderData(referenceData)
      }
      const newRefundList = citeList.filter(item => item.refund_no).map(item => item.refund_no)
      if (initRefundList && initRefundList.length > 0) {
        allList = [...initRefundList, ...newRefundList]
      } else {
        allList = newRefundList
      }
      Api.DistributionAmount({
        refund_nos: allList.join(','),
        trade_no: referenceData.trade_no,
        id: Number(this.detailId) || 0
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content
          if (initRefundList && initRefundList.length > 0) {
            detail_list1.forEach(i => {
              list.forEach(j => {
                if (i.refund_no === j.refund_no) { i.paid_amount = j.paid_amount } // 明细列表已有tk单，替换已有tk单号数据的金额分配，
              })
            })
          }
          // push勾选的tk单数据
          citeList.forEach(i => {
            list.forEach(j => {
              if (i.refund_no === j.refund_no) {
                newCiteList.push(j)
              }
            })
          })
          this.$nextTick(() => {
            this.$set(this.formdata, 'detail_list1', [...detail_list1, ...newCiteList])
            this.$forceUpdate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.$forceUpdate()
    },
    /**
     * @description: 明细列表勾选
     * @param {array} data 勾选数据
     * @return {void}
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 全选
     * @param {array} data 勾选数据
     * @return {void}
     */
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 删除明细行数据
     * @return {void}
     */
    handleBatchDel() {
      this.formdata.detail_list1.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    /**
     * @description: 删除明细行数据
     * @param {array} indexList 删除索引列表
     * @return {void}
     */
    listRowDel(indexList) {
      const _list = deepClone(this.formdata.detail_list1)
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const newArr = []
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            } else {
              if (item.id) {
                this.del_list.push(item.id)
              }
            }
          })
          this.$set(this.formdata, 'detail_list1', [])
          this.$set(this.formdata, 'detail_list1', newArr)
          this.$refs.commonTable.tableclearSelection()
        })
        .catch(() => {

        })
    },
    /**
     * @description: 客户网名变更
     * @param {string} val 客户网名
     * @return {void}
     */
    handleChangeWangwangId(val) {
      if (!val) return
      Api.CheckNickNameRecord({ wangwang_id: val, id: this.formdata.id || 0 }).then(res => {
        if (res.data.res_status_code === '0') {
          if (res.data.res_content) {
            this.$set(this.formdata, 'is_record', true)
          } else {
            this.$set(this.formdata, 'is_record', false)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 支付宝账号变更
     * @param {string} val 支付宝账号
     * @return {void}
     */
    handleChangeAlipayNo(val) {
      if (!val) return
      Api.CheckAccountRecord({ alipay_no: val, id: this.formdata.id || 0 }).then(res => {
        if (res.data.res_status_code === '0') {
          if (res.data.res_content) {
            this.$set(this.formdata, 'account_record', true)
          } else {
            this.$set(this.formdata, 'account_record', false)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 显示记录详情弹框
     * @param {string} type 类型
     * @param {string} param 参数
     * @param {string} paramVal 参数值
     * @return {void}
     */
    showRecordDetailDialog(type, param, paramVal) {
      this.dialogTableVisible = true
      Api[type === 1 ? 'GetPettyListByWangWangId' : 'GetPettyListByAlipayNo']({
        [param]: this.formdata[paramVal],
        id: this.formdata.id || 0
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(this, 'recordList', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 切换款项类型，清空分配金额
     * @param {object} row 行数据
     * @return {void}
     */
    changeCurrentRowPaymentType(row) {
      this.$set(row, 'paid_amount', undefined)
    },
    /**
     * @description: 清空明细列表及JY单相关信息
     * @return {void}
     */
    clearJYOrderData() {
      this.saveDelIds()
      this.$set(this.formdata, 'detail_list1', [])
      this.$set(this.formdata, 'trade_no', undefined)
      this.$set(this.formdata, 'shop_name', undefined)
      this.$set(this.formdata, 'shop_no', undefined)
      this.$set(this.formdata, 'paid_company', undefined)
      this.$set(this.formdata, 'wangwang_id', undefined)
      this.$set(this.formdata, 'totalmny', 0)
      this.$set(this.formdata, 'balance_amount', 0)
      this.$set(this.formdata, 'warehouse_no', undefined)
    },
    /**
     * @description: 获取JY单数据
     * @param {object} referenceData 引用数据
     * @return {void}
     */
    getJYOrderData(referenceData) {
      this.$set(this.formdata, 'trade_no', referenceData.trade_no)
      this.$set(this.formdata, 'src_tid', referenceData.src_tid)
      this.$set(this.formdata, 'shop_name', referenceData.shop_name)
      this.$set(this.formdata, 'shop_no', referenceData.shop_no)
      this.$set(this.formdata, 'paid_company', referenceData.paid_company_no)
      // this.$set(this.formdata, 'wangwang_id', referenceData.wangwang_id)
      this.$set(this.formdata, 'totalmny', referenceData.totalmny)
      this.$set(this.formdata, 'balance_amount', referenceData.balance_amount)
      this.$set(this.formdata, 'warehouse_no', referenceData.warehouse_no)
      this.handleChangeWangwangId(this.formdata.wangwang_id)
    },
    /**
     * @description: 存储被删除明细id
     * @return {void}
     */
    saveDelIds() {
      this.flagType > 1 && this.formdata.detail_list1 && this.formdata.detail_list1.forEach(item => {
        if (item.id) {
          this.del_list.push(item.id)
        }
      })
    },
    /**
     * @description: 保存
     * @return {void}
     */
    handleSave() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          // 正整数则需效验手机号格式
          var regPhone = /^[0-9]*[1-9][0-9]*$/
          if (regPhone.test(this.formdata.alipay_account_no)) {
            if (!/^1[3456789]\d{9}$/.test(this.formdata.alipay_account_no)) {
              return this.$message.warning('请输入正确格式的支付宝账号')
            }
          }
          const detail_list = [...this.formdata.detail_list1]
          if (detail_list.length < 1) {
            return this.$message.warning('请至少引用一条明细数据')
          }
          if (!this.isSameAmountTotal) {
            return this.$message.warning('明细列表金额分配合计与打款金额需保持一致')
          }

          const delete_ids = this.del_list.length > 0 ? [...new Set(this.del_list)].join(',') : ''
          const formdata = deepClone(this.formdata)
          delete formdata.detail_list1
          delete formdata.detail_list2
          delete formdata.detail_list3
          const formData = {
            docModel: this.docModel,
            'formData': JSON.stringify({ ...formdata, ...{ detail_list: detail_list, delete_ids }})
          }
          const params = {
            module: this.module,
            params: { ...formData }
          }
          this.saveLoading = true
          FormApis.SaveDocument(params).then(res => {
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
      })
    },
    /**
     * @description: 上传图片
     * @param {string} i 图片路径
     * @return {void}
     */
    uploadFile(i) {
      this.$set(this.formdata, 'image_url', i)
    },
    /**
     * @description: 关闭页面
     * @return {void}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.$route.query.backPath,
        query: {
          t: +new Date()
        }
      })
    },
    /**
     * @description: 编辑/查看
     * @param {string} type 类型
     * @param {string} Id 数据id
     * @return {void}
     */
    handleEdit(type, Id) {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id: id || Id,
          type: type,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },
    /**
     * @description: 打开手动认领弹框
     * @return {void}
     */
    handleAlipayTransList() {
      this.$refs.handleClaimAplay.handleOpen(this.formdata)
    },
    /**
     * @description: 加载中
     * @return {void}
     */
    handleClick() {
      this.$set(this, 'detailsListLoading', true)
      setTimeout(() => {
        this.$set(this, 'detailsListLoading', false)
      }, 500)
    },
    /**
     * @description: 选中输入框内容
     * @param {object} event 事件对象
     * @return {void}
     */
    focus(event) {
      event.currentTarget.select()
    },
    /**
     * @description: 单元格样式
     * @param {object} param 参数
     * @return {void}
     */
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flagType < 3 && (
        (column.property === 'paid_amount' && !row.refund_no) ||
        (column.property === 'payment_type' && !row.refund_no) ||
        column.property === 'paid_type' ||
        column.property === 'reason'
      )) {
        return 'inputCell'
      }
    },
    /**
     * @description: 合计
     * @param {object} param 参数
     * @return {void}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['paid_amount'] = data.map(item => Number(item['paid_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'paid_amount':
            this.paidAmountTotal = this.sum(values['paid_amount'])
            sums[index] = this.number_format(this.paidAmountTotal)
            break
          default:
            break
        }
      })
      return sums
    },
    /**
     * @description: 合计
     * @param {array} val 数组
     * @return {void}
     */
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    }

  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
/deep/.hasTipMsg {
  .el-form-item--mini.el-form-item{
    margin-bottom: 0;
  }
}
.lookTop {
  font-size: 14px;
}
.lookTop .fcol {
  border: 1px solid #d7d7d7;
}
.lookTop .fcol > div:nth-child(1),
.lookTop .fcol > div:nth-child(2) {
  border-bottom: 1px solid #d7d7d7;
}
.lookTop .scol {
  border: 1px solid #d7d7d7;
  border-left: none;
}
.lookTop .scol > div:nth-child(1),
.lookTop .scol > div:nth-child(2) {
  border-bottom: 1px solid #d7d7d7;
}
.lookTop .scol > div:nth-child(2),.lookTop .fcol > div:nth-child(2) {
  line-height: 20px;
  height: 37px;
}
.lookTop .tcol {
  border: 1px solid #d7d7d7;
  border-left: none;
  height: 104px;
}
.pp {
  padding: 8px 10px;
}
.sysClaim{
  padding-bottom:5px;
  border-bottom:1px solid #d7d7d7;
}
.sysStatus{
  margin-top:10px;
  font-size:18px;
}
</style>