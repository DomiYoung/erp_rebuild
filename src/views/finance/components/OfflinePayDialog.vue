<template>
  <div class="pay-container">
    <el-form
      v-if="payment_info"
      ref="payment_info"
      :model="payment_info"
      :rules="rules1"
      label-position="right"
      class="Offlinedetail"
      label-width="120px">
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="旺店通店铺" prop="shop_name">
            <span>{{ payment_info.shop_name }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户网名" prop="seller_nickname">
            <span>{{ payment_info.seller_nickname }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户主体" prop="customer_company">
            <span>{{ payment_info.customer_company }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="打款金额" class="payInfo" prop="pay_price">
            <span v-if="flag===3" style="width:130px">{{ number_format(payment_info.pay_price) }}</span>
            <!-- <el-input v-else type="number" placeholder="打款金额" @keyup.native="handleKeyUp($event)"
              v-trim v-model="payment_info.pay_price" style="width:130px">
            </el-input> -->
            <el-input-number
              v-trim
              v-else
              :precision="2"
              :min="0"
              v-model="payment_info.pay_price"
              :controls="false"
              placeholder="打款金额"
              class="inputNum"
              style="width:130px"
              size="mini"
              @focus="focus($event)"/>
            <el-select
              v-trim
              v-model="payment_info.pay_currency"
              disabled
              style="width:130px;margin-left:20px"
              clearable
              placeholder="币种">
              <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="可使用余额" prop="balance">
            <span>{{ payment_info.balance?number_format(payment_info.balance):payment_info.balance }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="打款人" prop="pay_man">
            <template>
              <el-tooltip :disabled="payment_info.pay_bank_info!==null && payment_info.pay_bank_info!==undefined && payment_info.pay_bank_info.length>0?false:true" placement="top">
                <div slot="content">
                  <div v-for="(item,index) in payment_info.pay_bank_info" :key="index">
                    <span>{{ item.account_name }}{{ item.account_no?'('+item.account_no+')':"" }}</span>
                  </div>
                </div>
                <el-input v-trim :disabled="flag === 3" :placeholder="payment_info.pay_bank_info!==null && payment_info.pay_bank_info!==undefined && payment_info.pay_bank_info.length>0?'已有'+payment_info.pay_bank_info.length+'个账户，可填写新打款人':'请填写打款人'" v-model="payment_info.pay_man"/>
              </el-tooltip>
            </template>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="收款方" prop="receive_company_id">
            <el-select
              v-trim
              v-model="payment_info.receive_company_id"
              :disabled="flag === 3"
              style="width:100%;"
              placeholder="收款方"
              @change="handleAccountByCompany($event,true)">
              <el-option v-for="item in collectionCompanyList" :key="item.code" :label="item.name" :value="item.code"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收款账户" prop="receive_fund_id">
            <el-select
              v-trim
              v-model="payment_info.receive_fund_id"
              :disabled="flag === 3"
              style="width:100%;"
              placeholder="收款账户">
              <el-option v-for="item in collectionAccountList" :key="item.code" :label="item.name" :value="item.code"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="打款日期" prop="pay_time">
            <el-date-picker
              v-trim
              v-model="payment_info.pay_time"
              :disabled="flag === 3"
              style="width:100%;"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="选择打款时间"/>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="16">
          <el-form-item label="备注" prop="remark">
            <el-input v-trim :disabled="flag===3" v-model="payment_info.remark " type="text" placeholder="备注"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="支付凭证/流水号" prop="receipts_order_no">
            <span v-if="flag===3">{{ payment_info.receipts_order_no }}</span>
            <el-input v-trim v-else v-model="payment_info.receipts_order_no" type="number" placeholder="流水号"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="5">
          <el-form-item class="formCol" label="打款截图：" prop="url">
            <UploadFile
              id="logo1"
              :is-allow="flag !== 3"
              :files="payment_info.url"
              :accepted-files="'.png,.jpg,.gif'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeFile1"/>
          </el-form-item>
        </el-col>
        <el-col :span="13">
          <el-form-item class="formCol" prop="file_url">
            <span slot="label">其他附件：</span>
            <UploadFile
              id="logo2"
              :is-allow="flag !== 3"
              :files="payment_info.file_url"
              :max-files="9999"
              :disabled="true"
              class="uploadClas"
              @changeFile="changeFile2"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <div class="downImg"><img v-if="payment_info.receipts_order_img" :src="payment_info.receipts_order_img" />
          </div>
        </el-col>
      </el-row>
    </el-form>
    <el-table
      v-loading="loadingCla"
      ref="table"
      :key="3"
      :data="payment_detail"
      :height="230"
      :summary-method="getSummaries"
      :row-class-name="tableRowClassName"
      border
      fit
      stripe
      highlight-current-row
      max-height="230"
      class="Offlinedetail"
      style="width: 100%;margin-bottom:20px"
      header-cell-class-name="headerstyle"
      show-summary
      @cell-click="canEditRemark">
      <el-table-column label=" " type="index" align="left" width="40"/>
      <el-table-column v-if="flag !== 3" width="35" align="left">
        <template slot-scope="scope">
          <span
            v-if="scope.$index != payment_detail.length - 1 && scope.$index != 0 "
            class="el-icon-delete"
            style="color:#f56c6c;cursor:pointer;font-size:18px"
            @click="handleDelete(scope.$index, scope.row)"></span>
        </template>
      </el-table-column>
      <el-table-column label="收款类型" width="150" prop="pay_type_name" align="left">
        <template slot-scope="scope">
          <el-select
            v-trim
            v-if="!scope.row.pay_type_name"
            :disabled="scope.row.disabled"
            v-model="scope.row.pay_type_code"
            style="width:130px;"
            clearable
            filterable
            placeholder="请选择收款类型"
            @change="handleReceiptChange(scope.row,scope.$index)">
            <el-option v-for="item in receiveList" :key="item.code" :label="item.name" :value="item.code"/>
          </el-select>
          <span v-if="scope.row.pay_type_name">{{ scope.row.pay_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="源单单号" width="180px" prop="src_order_no" align="left">
        <template slot-scope="scope">
          <span v-if="flag === 3?true:(!scope.row.showInput)">{{ scope.row.src_order_no }}</span>
          <el-input
            v-trim
            v-if="scope.row.showInput"
            v-model="scope.row.src_order_no"
            :class="[scope.row.isRed==true?'orderClass':'']"
            placeholder="源单单号"
            clearable
            filterable
            @change="handleChangeList(scope.row,scope.$index)" />
        </template>
      </el-table-column>
      <el-table-column label="源单类型" width="85px" prop="src_order_type" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.src_order_type }}</span>
        </template>
      </el-table-column>
      <el-table-column label="币种" width="50px" prop="currency_code" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.currency_code }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单金额" width="90px" prop="order_amount" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.order_amount?number_format(scope.row.order_amount):scope.row.order_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="已入账金额" width="90px" prop="checked_amount" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.checked_amount?number_format(scope.row.checked_amount):scope.row.checked_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="待入账金额" width="90px" prop="not_checked_amount" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.not_checked_amount?number_format(scope.row.not_checked_amount):scope.row.not_checked_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="未收金额" width="90px" prop="not_paid_amount" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.not_paid_amount?number_format(scope.row.not_paid_amount):scope.row.not_paid_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="本次收款金额" width="180px" prop="this_amount" align="right">
        <template slot-scope="scope">
          <el-input
            v-trim
            v-if="flag === 3?true:(scope.$index != payment_detail.length - 1)"
            :disabled=" flag === 3?true:(scope.row.pay_type_code=='REF01')"
            :placeholder="scope.row.pay_type_code=='SAL10'?'余额请输入负数':'收款金额'"
            v-model="scope.row.this_amount"
            type="number"
            @focus="focus($event)"
            @change="handlePaychange($event,scope.row)"/>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="备注" prop="remark" align="left">
        <template slot-scope="scope">
          <div width="9%">
            <el-popover
              v-trim
              v-model="scope.row.visibleRemark"
              placement="right"
              width="400"
              trigger="manual"
              @show="handleShowRemark(scope.row.remark,scope.row.remark_pic)">
              <div style="margin-bottom:10px;">请填写备注</div>
              <div>
                <el-form :model="ruleFormRemark" :ref="'ruleFormRemark'+scope.$index" label-width="70px" class="demo-ruleForm">
                  <el-form-item label="备注" prop="remark">
                    <el-input v-trim :disabled="flag == 3" :rows="3" v-model="ruleFormRemark.remark" type="textarea"/>
                  </el-form-item>
                  <el-form-item
                    v-if="scope.row.pay_type_code == 'SAL12' || scope.row.pay_type_code == 'SAL09'"
                    :rules="[{ required: true, message: '请上传附件', trigger: 'change' }]"
                    label="附件"
                    prop="remark_pic">
                    <UploadFile
                      id="logo3"
                      :files="ruleFormRemark.remark_pic"
                      :is-allow="flag !== 3"
                      :max-files="9999"
                      :disabled="true"
                      @changeFile="changeFile3"/>
                  </el-form-item>
                  <el-form-item>
                    <el-button size="mini" @click="handleCancelRemark(scope.row)">取消</el-button>
                    <el-button type="primary" size="mini" @click="handleSaveRemark(scope.row,'ruleFormRemark'+scope.$index)">确定
                    </el-button>
                  </el-form-item>
                </el-form>
              </div>
              <div v-show="flag === 3?true:(scope.$index != payment_detail.length - 1)" slot="reference" class="txtflow">
                <i :style="{'color':(scope.row.pay_type_code == 'SAL12' || scope.row.pay_type_code == 'SAL09'?'#ff3333':'#606266')}" class="el-icon-edit" ></i>
                <span>{{ scope.row.remark }}</span>
              </div>
            </el-popover>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <!-- 图片识别弹框  -->
    <el-dialog :visible.sync="dialogVisibleImg" append-to-body width="1100px">
      <VueCroper :option-img="optionImg" @handleCancel="handleCancel" @orderNo="orderNo" @orderImg="orderImg"/>
    </el-dialog>

    <div v-if="payment_info && payment_info.remit_claim_status!=='noclaim' && flag===3" class="lookTop">
      <el-row>
        <el-col :span="9" class="fcol">
          <div class="pp">
            <span class="blod">流水号：</span>
            <span>{{ finance_detail.receipts_order_no }}</span>
          </div>
          <div class="flex_between_center pp">
            <div>
              <span class="blod">打款金额：</span>
              <span>{{ finance_detail.pay_amount }}</span>
            </div>
            <div>
              <span class="blod">到账金额：</span>

              <span>{{ number_format(finance_detail.amount) }}</span>
            </div>
          </div>
          <div class="pp">
            <span class="blod">打款备注：</span>
            <span>{{ finance_detail.remark }}</span>
          </div>
        </el-col>
        <el-col :span="9" class="scol">
          <div class="flex_between_center pp">
            <div>
              <span class="blod">打款日期：</span>
              <span>{{ parseTime(finance_detail.receivables_time) }}</span>
            </div>
            <div>
              <span class="blod">等待时间：</span>
              <span>{{ finance_detail.waited_time }}</span>
            </div>
          </div>
          <div class="pp">
            <span class="blod">打款人/账号：</span>
            <span>{{ finance_detail.payer }}</span>
            <span v-if="finance_detail.payer_no">/</span>
            <span>{{ finance_detail.payer_no }}</span>
          </div>
          <div class="pp">
            <span class="blod">收款银行账户：</span>
            <span>{{ finance_detail.receivables_bank }}</span>
          </div>
        </el-col>

        <el-col :span="6" class="tcol pp">
          <div class="sysClaim">
            <div class="blod">{{ finance_detail.claim_user }}认领：[{{ finance_detail.match_level }}]</div>
            <div>{{ parseTime(finance_detail.claimed_time) }}</div>
          </div>
          <div class="sysStatus">
            <div v-if="payment_info.remit_claim_status === 'refused'">
              <p style="color:#bf6199;margin:0">认领驳回</p>
              <p style="font-size:14px;">原因：{{ finance_detail.reject_reason ? finance_detail.reject_reason : '无' }}</p>
            </div>
            <span v-else-if="payment_info.remit_claim_status === 'tocheck'" style="color:#86a2d6">待入账</span>
            <span v-else-if="payment_info.remit_claim_status === 'checked'" style="color:#7dc6d2">已入账</span>
            <el-popover v-trim v-model="visibleBackAudit" placement="left" width="400" trigger="manual" @show="handleBackAuditShow">
              <div>
                <p style="font-weight:700" class="mg_10_0">资金认领反审核</p>
                <div v-for="(item,index) in pushed_orders" :show="pushed_orders&&pushed_orders.length>0" :key="index" class="mg_10_0">
                  <span class="addcolor block">{{ item }} 已推送旺店通</span>
                </div>
                <el-form ref="backAudit" :model="backAudit" label-width="0px">
                  <el-form-item :rules="[{ required: true, message: '请填写原因', trigger: 'blur' }]" label="" prop="reject_reason">
                    <el-input v-trim :rows="3" v-model="backAudit.reject_reason" type="textarea" placeholder="请填写原因" style="width:100%;"/>
                  </el-form-item>
                  <el-form-item class="text-right">
                    <el-button :loading="btnFlag1" type="primary" @click="backAuditSave('backAudit')">确定</el-button>
                  </el-form-item>
                </el-form>
              </div>
              <el-button v-show="payment_info.remit_claim_status === 'checked' && checkPermissionByMeta('audit',this.$route.meta.page_functions)=='9'" slot="reference" style="margin-left: 10px;" type="danger" @click="visibleBackAudit = !visibleBackAudit">反审核并取消认领</el-button>
            </el-popover>
          </div>
        </el-col>
      </el-row>
    </div>
    <div v-if="payment_info" :class="flag!==1?'foot-flex':''">
      <div v-if="flag != 1" class="lookbuilder">
        <el-row>
          <el-col :span="18">
            <el-col :span="9">
              <div>
                <span class="blod">建单人：</span>
                <span>{{ payment_info.create_user }}</span>
              </div>
              <div>
                <span class="blod">建单日期：</span>
                <span>{{ parseTime(payment_info.create_time) }}</span>
              </div>
            </el-col>
            <el-col v-if="payment_info.remit_claim_status!=='noclaim' && flag===3" :span="9">
              <div>
                <span class="blod">财务审核人：</span>
                <span>{{ finance_detail.check_user }}</span>
              </div>
              <div>
                <span class="blod">财务审核日期：</span>
                <span>{{ parseTime(finance_detail.check_time) }}</span>
              </div>
            </el-col>
          </el-col>
        </el-row>
      </div>
      <el-row>
        <el-col :span="24" class="flex_end_center">
          <el-button v-if="flag != 3" @click="handleCencel">取消</el-button>
          <el-button v-if="flag == 3 && payment_info.remit_claim_status === 'tocheck'" @click="handleCencelClaims(id)">
            取消认领
          </el-button>
          <el-button
            v-if="flag == 3 && payment_info.remit_claim_status !== 'tocheck' && payment_info.remit_claim_status !== 'checked' "
            type="danger"
            @click="handleDeleteAe">删除</el-button>
          <el-button
            v-if="flag == 3 && payment_info.remit_claim_status !== 'tocheck' && payment_info.remit_claim_status !== 'checked'"
            type="primary"
            @click="handleGoEditAe">去修改</el-button>
          <el-button
            v-if="flag == 3 && payment_info.remit_claim_status !== 'tocheck' && payment_info.remit_claim_status !== 'checked'"
            type="primary"
            @click="handleGoClaimAe">去认领</el-button>
          <el-button v-if="flag != 3" :loading="btnLoading" type="primary" @click="handleSure('payment_info')">保存
          </el-button>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import VueCroper from '@/components/VueCroper'
import { parseTime, number_format, addClac } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import { GetBaseDataByCodetype } from '@/api/common'
import {
  GetReceiveCompanyDDL, // 收款账号
  GetUsBankDDL, // 根据收款公司请求收款账号
  GetReceiveType, // 收款类型
  GetTextFromImg, // 图片识别
  UploadBase64Img, // 上传截图
  GetPaymentDetailForNew, // 源单单号
  SaveRemit, // 保存
  ChangeFinancePublishStatus // 反审核
} from '@/api/finance'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'OfflinePayDialog',
  components: {
    UploadFile,
    VueCroper
  },
  props: {
    id: {
      type: Number
    },
    flag: {
      type: Number,
      default: 1 // 1代表新增，2代表编辑，3代表查看
    },
    objData: {
      type: Object,
      default: function() {
        return {}
      }
    }
  },
  data() {
    var checkPrice = (rule, value, callback) => {
      if (value === '') {
        return callback(new Error('请填写打款金额或选择币种'))
      } else if (this.payment_info.pay_currency == '') {
        return callback(new Error('请填写打款金额或选择币种'))
      } else {
        callback()
      }
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      dialogVisible: true,
      loadingCla: false, // tableLoading
      dialogVisibleImg: false, // 图片识别
      payment_info: {
        receive_account: '',
        receive_company_id: ''
      },
      payment_detail: [],
      finance_detail: {}, // 底部信息
      title: '创建线下收款',
      collectionCompanyList: [], // 收款公司
      collectionAccountList: [], // 收款账户
      currencyList: [], // 币种
      payList: [],
      rules1: {
        seller_nickname: [
          {
            required: true,
            message: '请填写客户网名',
            trigger: 'change'
          }
        ],
        customer_company: [
          {
            required: true,
            message: '请填写客户主体',
            trigger: 'change'
          }
        ],
        receive_company_id: [
          {
            required: true,
            message: '请选择收款方',
            trigger: 'change'
          }
        ],
        receive_fund_id: [
          {
            required: true,
            message: '请选择收款账户',
            trigger: 'change'
          }
        ],
        pay_price: [
          {
            validator: checkPrice,
            trigger: 'blur'
          }
        ],
        pay_time: [
          {
            required: true,
            message: '请选择打款日期',
            trigger: 'change'
          }
        ],
        url: [
          {
            required: true,
            message: '请选择打款截图',
            trigger: 'change'
          }
        ]
      },
      receiveList: [], // 收款类型
      disabledN: false, //
      showInput: false,
      showUpload: false, // 是否显示上传
      detailList: {}, // 根据源单单号获取的list
      ruleFormRemark: {
        remark: '', // 备注
        remark_pic: '' // 备注附件
      }, // 添加备注
      remitSubmit: true,
      account: '', // 打款账户信息
      diaVisibleRemark: false, // 备注信息
      isShowBankinfo: false, // 打款账户list
      order_no: '', // 源单单号
      isRed: false,
      errorTxt: false, // 验证收款金额
      btnLoading: false, // 按钮loading
      optionImg: '',
      isAsk: true, // 请求源单单号接口,
      backAudit: {
        reject_reason: '' // 反审核认领原因
      },
      visibleBackAudit: false, // 反审核
      btnFlag1: false,
      pushed_orders: [],
      totalAmount: 0
    }
  },
  computed: {},
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          this.claimId = newValue.id
          this.$set(this, 'payment_info', newValue.payment_info)
          this.pushed_orders = newValue.pushed_orders // 已推送订单号
        }
        if (this.payment_info) {
          this.$set(this, 'payment_detail', this.payment_info.paymentDetail)
          // 当打款金额为0时，设置打款金额为空
          if (this.payment_info.pay_price === 0) {
            this.payment_info.pay_price = ''
          }
          var amounts = 0
          this.payment_detail.forEach((item, index) => {
            if (index == 0) {
              this.$set(this, 'order_no', item.src_order_no)
              this.getInfo()
            }
            // 当收款金额为空时，设置收款金额 = 未收金额
            if (item.this_amount === 0) {
              this.$set(item, 'this_amount', item.not_paid_amount)
            }
            // 新增时打款金额 = 本次收款金额合计
            if (this.flag == 1) {
              if (item.this_amount) {
                amounts += Number(item.this_amount)
              }
              this.payment_info.pay_price = amounts.toFixed(2)
            }
            this.$set(item, 'visibleRemark', false)
            // 除销售金额、销售退款类型外 值都为空
            if (
              item.pay_type_code !== 'SAL00' &&
              item.pay_type_code !== 'REF01'
            ) {
              item.src_order_type = ''
              item.currency_code = ''
              item.order_amount = ''
              item.checked_amount = ''
              item.not_checked_amount = ''
              item.not_paid_amount = ''
            }
            if (item.remark_pic !== null && item.remark_pic !== undefined) {
              this.$set(this.ruleFormRemark, 'remark_pic', item.remark_pic)
            }
          })
          this.$nextTick(() => {
            this.$refs.table.doLayout()
            this.$refs.payment_info.clearValidate()
          })
          if (this.flag != 1) {
            this.finance_detail = newValue.finance_detail
            // 附件信息
            this.$set(this.payment_info, 'url', this.payment_info.attach.url)
            this.payment_info.attach.file_list.forEach((item) => {
              this.payment_info.file_url = item.url
            })
          }
          // 请求收款账号
          this.handleAccountByCompany()
          // 计算打款金额
          this.handleClacChange()
          // 表格最后插入空白行
          if (this.flag !== 3) {
            this.getReceiveList()
            this.payment_detail.push({ pay_type_name: '' })
          }
        }
      },
      immediate: true
    }
  },
  methods: {
    parseTime,
    number_format,
    addClac,
    checkPermissionByMeta,
    // 创建请求option
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then((res) => {
        if (res.data.res_status_code == 0) {
          this[list] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleClose() {
      this.dialogVisible = false
    },
    handleOpenLookFundse() {
      this.dialogVisible = true
    },
    handleDelete(index, row) {
      this.payment_detail.splice(index, 1)
    },
    // 打款金额为正
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 校验本次收款金额
    handlePaychange(val, item) {
      if (val == 0) {
        val = ''
      }
      if (item.pay_type_code === 'SAL00' || item.pay_type_code === 'SAL11') {
        const reg = /^(\.*)(\d+)(\.?)(\d{0,4}).*$/g
        if (reg.test(val)) {
          item.this_amount = val.replace(reg, '$2$3$4')
        } else {
          item.this_amount = ''
        }
      }
      // 销售金额类型 本次收款金额小于未收金额
      if (item.pay_type_code === 'SAL00') {
        if (item.this_amount > item.not_paid_amount) {
          item.this_amount = ''
        }
      }
      if (item.pay_type_code === 'SAL10') {
        if (val >= 0 || Math.abs(val) > this.payment_info.balance) {
          item.this_amount = ''
        }
      }
    },
    focus(e) {
      e.currentTarget.select()
    },
    getInfo() {
      // 收款公司
      GetReceiveCompanyDDL({ order_no: this.order_no }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.collectionCompanyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 公用请求接口
      this.requestCommon('currency', 'currencyList') // 币种
    },
    // 根据收款公司请求收款账号
    handleAccountByCompany(type) {
      // 当收款公司改变时，清空收款账号
      if (type) {
        this.payment_info.receive_fund_id = ''
      }
      GetUsBankDDL({
        code: this.payment_info.receive_company_id,
        order_no: this.order_no
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.collectionAccountList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取收款类型
    getReceiveList() {
      GetReceiveType().then((res) => {
        if (res.data.res_status_code == 0) {
          this.receiveList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 收款类型
    handleReceiptChange(item, index) {
      item.disabled = true
      item.visibleRemark = false
      const len = this.payment_detail.length - 1
      this.payment_detail.splice(len, 1, item)
      if (item.pay_type_code == 'SAL10' || item.pay_type_code == 'SAL11') {
        item.showInput = false
      } else {
        item.showInput = true
      }
      this.payment_detail.push({ pay_type_name: '' })
    },
    // 源单单号
    handleChangeList(item, index) {
      const pay_type = item.pay_type_code
      const order = item.src_order_no
      const customer_biz_id = this.payment_info.biz_customer_id
      const shop_no = this.payment_info.shop_no
      const customer_id = this.payment_info.customer_id
      const pay_currency = this.payment_info.pay_currency

      // 验证源单单号是否存在
      if (order) {
        var str1 = ''
        var str2 = ''
        var orderList1 = []
        var orderList2 = []
        const arrs1 = this.payment_detail.filter((el) => {
          return el.pay_type_code == 'SAL00'
        })
        const arrs2 = this.payment_detail.filter((el) => {
          return el.pay_type_code == 'REF01'
        })
        if (arrs1.length > 1 || arrs2.length > 1) {
          arrs1.forEach((row, index) => {
            str1 += row.src_order_no + ','
          })
          arrs2.forEach((row, index) => {
            str2 += row.src_order_no + ','
          })
          str1 = str1.substring(0, str1.length - 1)
          str2 = str2.substring(0, str2.length - 1)
          orderList1 = str1.split(',')
          orderList2 = str2.split(',')
          if (new Set(orderList1).size !== orderList1.length || new Set(orderList2).size !== orderList2.length) {
            this.$set(item, 'isRed', true)
            this.$set(item, 'src_order_no', '')
            this.$set(item, 'src_order_type', '')
            this.$set(item, 'currency_code', '')
            this.$set(item, 'order_amount', '')
            this.$set(item, 'checked_amount', '')
            this.$set(item, 'not_checked_amount', '')
            this.$set(item, 'not_paid_amount', '')
            this.$set(item, 'this_amount', '')
            this.isAsk = false
            this.$message({
              type: 'error',
              message: '不能创建相同的销售单'
            })
          } else {
            this.$set(item, 'isRed', false)
            this.isAsk = true
          }
        }
        if (this.isAsk == true) {
          GetPaymentDetailForNew({
            pay_type: pay_type,
            order: order,
            biz_customer_id: customer_biz_id,
            shop_no: shop_no,
            customer_id: customer_id,
            currency_code: pay_currency
          }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.detailList = res.data.res_content.detail
              this.$set(item, 'isRed', false)
              this.$set(item, 'src_order_type', this.detailList.src_order_type)
              this.$set(item, 'currency_code', this.detailList.currency_code)
              this.$set(item, 'order_amount', this.detailList.order_amount)
              this.$set(item, 'checked_amount', this.detailList.checked_amount)
              this.$set(
                item,
                'not_checked_amount',
                this.detailList.not_checked_amount
              )
              this.$set(
                item,
                'not_paid_amount',
                this.detailList.not_paid_amount
              )
              this.$set(item, 'remark', this.detailList.remark)
              // 销售退款的本次收款金额=订单金额
              if (item.pay_type_code == 'REF01') {
                this.$set(item, 'this_amount', item.order_amount)
              }
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
              this.$set(item, 'isRed', true)
              this.$set(item, 'src_order_type', '')
              this.$set(item, 'currency_code', '')
              this.$set(item, 'order_amount', '')
              this.$set(item, 'checked_amount', '')
              this.$set(item, 'not_checked_amount', '')
              this.$set(item, 'not_paid_amount', '')
              this.$set(item, 'this_amount', '')
            }
          })
        }
      } else {
        this.$set(item, 'isRed', true)
        this.$set(item, 'src_order_type', '')
        this.$set(item, 'currency_code', '')
        this.$set(item, 'order_amount', '')
        this.$set(item, 'checked_amount', '')
        this.$set(item, 'not_checked_amount', '')
        this.$set(item, 'not_paid_amount', '')
        this.$set(item, 'this_amount', '')
      }
    },
    clearOrderNo(arrs) {},

    // 打款截图 附件
    changeFile1(i) {
      this.$set(this.payment_info, 'url', i)
      this.$refs['payment_info'].validateField('url')
      if (this.payment_info.url) {
        this.optionImg =
          this.BASE_CDN_API + this.payment_info.url
        this.dialogVisibleImg = true
      } else {
        this.dialogVisibleImg = false
      }
    },
    changeFile2(i) {
      this.$set(this.payment_info, 'file_url', i)
    },
    changeFile3(i) {
      this.$set(this.ruleFormRemark, 'remark_pic', i)
    },
    // 取消备注
    handleCancel() {
      this.dialogVisibleImg = false
    },
    // 保存流水号 打款截图
    orderNo(data) {
      this.dialogVisibleImg = false
      this.$set(this.payment_info, 'receipts_order_no', data)
    },
    orderImg(data) {
      this.$set(this.payment_info, 'receipts_order_img', data)
    },
    tableRowClassName({ row, rowIndex }) {
      row.index = rowIndex
    },
    canEditRemark(row, column) {
      if (column.property == 'remark' && row.visibleRemark != undefined) {
        row.visibleRemark = !row.visibleRemark
        this.payment_detail.forEach((item, index) => {
          if (index != row.index && item.visibleRemark == true) {
            this.$set(item, 'visibleRemark', false)
          }
        })
      }
    },
    // 反审核按钮显示前进行清空数据
    handleBackAuditShow() {
      this.$nextTick(() => {
        this.$refs['backAudit'].resetFields()
      })
    },
    // 反审核确定
    backAuditSave(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.btnFlag1 = true
          ChangeFinancePublishStatus({
            id: this.finance_detail.id,
            action_name: 'check_cancel',
            remark: this.backAudit.reject_reason
          }).then(res => {
            this.btnFlag1 = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '反审核成功'
              })
              // 关闭弹框
              this.visibleBackAudit = false
              this.$emit('handleCloseByAefund', 1)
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
    },
    // 保存备注
    handleSaveRemark(row, formRef) {
      if (row.pay_type_code == 'SAL09' || row.pay_type_code == 'SAL12') {
        this.$refs[formRef].validate((valid) => {
          if (valid) {
            this.diaVisibleRemark = true
          } else {
            this.diaVisibleRemark = false
            return false
          }
        })
      } else {
        this.diaVisibleRemark = true
      }
      if (this.diaVisibleRemark == true) {
        this.$set(row, 'remark', this.ruleFormRemark.remark)
        this.$set(row, 'remark_pic', this.ruleFormRemark.remark_pic)
        this.$set(row, 'visibleRemark', false)
      }
    },
    // 显示触发
    handleShowRemark(remark, remark_pic) {
      this.ruleFormRemark.remark = remark
      this.ruleFormRemark.remark_pic = remark_pic
    },
    // 取消备注弹框
    handleCancelRemark(row) {
      this.$set(row, 'visibleRemark', false)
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
    // 表格合计
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const dataii = JSON.parse(JSON.stringify(data))
      values['order_amount'] = dataii.map((item, index) => {
        return Number(item['order_amount'])
      })
      values['checked_amount'] = dataii.map((item) =>
        Number(item['checked_amount'])
      )
      values['not_checked_amount'] = dataii.map((item) =>
        Number(item['not_checked_amount'])
      )
      values['not_paid_amount'] = dataii.map((item) =>
        Number(item['not_paid_amount'])
      )
      values['this_amount'] = dataii.map((item) => Number(item['this_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'order_amount':
            sums[index] = this.sum(values['order_amount'])
            sums[index] = this.number_format(sums[index].toFixed(2))
            break
          case 'checked_amount':
            sums[index] = this.sum(values['checked_amount'])
            sums[index] = this.number_format(sums[index].toFixed(2))
            break
          case 'not_checked_amount':
            sums[index] = this.sum(values['not_checked_amount'])
            sums[index] = this.number_format(sums[index].toFixed(2))
            break
          case 'not_paid_amount':
            sums[index] = this.sum(values['not_paid_amount'])
            sums[index] = this.number_format(sums[index].toFixed(2))
            break
          case 'this_amount':
            this.totalAmount = this.sum(values['this_amount'])
            sums[index] = this.number_format(this.totalAmount.toFixed(2))
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    // 关闭弹框
    handleCencel() {
      // 关闭弹框清空一次
      this.payment_info = {}
      this.$nextTick(() => {
        this.$refs['payment_info'].resetFields()
        this.payment_detail.forEach((item, index) => {
          if (item.visibleRemark == true) {
            this.$set(item, 'visibleRemark', false)
          }
        })
      })
      this.$emit('handleCloseByAefund', 2) // 1代表刷新列表，2直接关闭
    },
    // 删除
    handleDeleteAe() {
      this.$emit('handleDeleteAe') // 去删除
    },
    // 去修改
    handleGoEditAe() {
      this.$emit('handleGoEditAe') // 去修改
    },
    // 取消认领
    handleCencelClaims(id) {
      this.$emit('handleCencelClaims', id)
    },
    // 去认领
    handleGoClaimAe() {
      this.$emit('handleGoClaimAe') // 去认领
    },
    // 保存
    handleSure() {
      this.$refs['payment_info'].validate((valid) => {
        if (valid) {
          // 表格数据不为空
          this.payment_info.attach = {}
          this.payment_info.attach.url = this.payment_info.url
          const payment_info = Object.assign({}, this.payment_info)
          const payment_detail = [...this.payment_detail]
          payment_detail.splice(payment_detail.length - 1, 1)
          let file_list = payment_info.file_url
          delete payment_info.url
          delete payment_info.file_url
          // 处理file_list为空数组
          if (file_list !== '' && file_list !== undefined) {
            file_list = file_list.split(',')
            const upload_file_list = []
            file_list.forEach((element) => {
              upload_file_list.push({ url: element })
            })
            payment_info.attach.file_list = upload_file_list
          } else {
            payment_info.attach.file_list = []
          }
          payment_detail.forEach((item) => {
            this.$set(item, 'visibleRemark', false)
            if (item.this_amount !== '' && item.this_amount !== undefined) {
              this.errorTxt = false
              if (
                item.pay_type_code == 'SAL12' ||
                item.pay_type_code == 'SAL09'
              ) {
                if (item.remark_pic !== null && item.remark_pic !== undefined) {
                  this.remitSubmit = true
                } else {
                  this.remitSubmit = false
                  this.$message({
                    type: 'error',
                    message: '请上传备注附件'
                  })
                }
              } else if (
                item.pay_type_code == 'REF01' ||
                item.pay_type_code == 'SAL00'
              ) {
                if (
                  item.src_order_no !== '' &&
                  item.src_order_no !== undefined
                ) {
                  this.remitSubmit = true
                } else {
                  this.remitSubmit = false
                  this.$message({
                    type: 'error',
                    message: '请输入源单单号'
                  })
                }
              }
              if (item.isRed !== undefined && item.isRed !== null) {
                if (item.isRed == false) {
                  this.remitSubmit = true
                } else if (item.isRed == true) {
                  this.remitSubmit = false
                  this.$message({
                    type: 'error',
                    message: '请输入正确的源单单号'
                  })
                }
              }
            } else {
              this.remitSubmit = false
              this.errorTxt = true
            }
          })
          if (this.errorTxt == true) {
            this.$message({
              type: 'error',
              message: '本次收款金额不能为空'
            })
          }
          if (this.remitSubmit == true) {
            if (
              Number(payment_info.pay_price.toFixed(2)) == Number(this.totalAmount.toFixed(2))
            ) {
              payment_info.paymentDetail = payment_detail
              this.btnLoading = true
              SaveRemit({ id: this.id, payment_info: payment_info }).then(
                (res) => {
                  this.btnLoading = false
                  if (res.data.res_status_code == 0) {
                    this.$message({
                      type: 'success',
                      message: '保存成功！'
                    })
                    this.payment_info = {}
                    // 保存后清空一次
                    this.$nextTick(() => {
                      this.$refs['payment_info'].resetFields()
                    })
                    this.$emit('handleCloseByAefund', 1)
                  } else {
                    this.$message({
                      type: 'error',
                      message: res.data.res_message
                    })
                  }
                }
              )
            } else {
              this.$message({
                message: '请确认打款金额=本次收款金额'
              })
            }
          }
        } else {
          return false
        }
      })
    },
    // 底部信息的打款金额，根据收款金额+手续费计算得出
    handleClacChange() {
      const amount = Number(this.finance_detail.amount)
      const service_fee = Number(this.finance_detail.service_fee)
      if (!isNaN(amount) && !isNaN(service_fee)) {
        const pay_amount = this.accAdd(amount, service_fee)
        this.$set(this.finance_detail, 'pay_amount', pay_amount.toFixed(2))
      }
    },
    // 浮点数求和
    accAdd(num1, num2) {
      var r1, r2, m
      try {
        r1 = num1.toString().split('.')[1].length
      } catch (e) {
        r1 = 0
      }
      try {
        r2 = num2.toString().split('.')[1].length
      } catch (e) {
        r2 = 0
      }
      m = Math.pow(10, Math.max(r1, r2))
      return Math.round(num1 * m + num2 * m) / m
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
.lookTop {
  margin-top: 20px;
}
.lookTop .fcol {
  border: 1px solid #d7d7d7;
}
.lookTop .fcol > div:nth-child(1),
.lookTop .fcol > div:nth-child(2) {
  border-bottom: 1px solid #d7d7d7;
}
.lookTop .fcol > div:nth-child(2) {
  line-height: 20px;
  height: 56px;
}
.lookTop .scol {
  border: 1px solid #d7d7d7;
  border-left: none;
}
.lookTop .scol > div:nth-child(1),
.lookTop .scol > div:nth-child(2) {
  border-bottom: 1px solid #d7d7d7;
}
.lookTop .scol > div:nth-child(2) {
  line-height: 20px;
  height: 56px;
}
.lookTop .tcol {
  border: 1px solid #d7d7d7;
  border-left: none;
  height: 123px;
}
.pp {
  padding: 8px 10px;
}
.blod {
  font-weight: 700;
}
.sysClaim {
  padding-bottom: 5px;
  border-bottom: 1px solid #d7d7d7;
}
.lookbuilder {
  width: 900px;
}
.sysStatus {
  margin-top: 10px;
  font-size: 18px;
}
.lookTab {
  margin-top: 20px;
}
.encloseImg {
  width: 100%;
  border: 1px solid #d7d7d7;
  padding: 20px;
}
/deep/.encloseImg img {
  height: 500px;
}
.downImg {
  display: flex;
  width: 300px;
  max-width: 300px;
  max-height: 100px;
}
.downImg img {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  flex-shrink: 0;
}
.downImg img[src="http://cdn.upyun.mallimg.shjinjia.com.cn/"],.downImg img:not([src])
{
  display: none;
}
/deep/.orderClass .el-input__inner {
  border: 1px solid #ff3333;
}
.formCol {
  display: flex;
  flex-direction: column;
  padding-left: 40px;
}
/deep/.formCol .el-form-item__label {
  text-align: left;
}
/deep/.formCol .el-form-item__content {
  margin-left: 0px !important;
}
/deep/.payInfo .el-form-item__content {
  display: flex;
  justify-content: space-between;
}
.pay-container {
  width: 1260px;
}
.foot-flex {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
/deep/.Offlinedetail .el-input.is-disabled .el-input__inner {
  color: #333;
}
.txtflow{
  display: flex;
  align-items: center;
}
.txtflow span{
  display: inline-block;
  width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  -o-text-overflow: ellipsis;
  white-space:nowrap;
  margin-left: 5px;
}
</style>
