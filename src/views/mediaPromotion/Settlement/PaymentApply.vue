// 付款申请
<template>
  <div>
    <el-drawer
      :title="draweTitle"
      :visible.sync="drawer"
      :before-close="handleClose"
      size="60%"
      direction="rtl"
      class="allmeadia"
      append-to-body
    >
      <el-form
        ref="ruleForm1"
        :model="dataObj"
        label-position="top"
        label-width="100px"
      >
        <!-- 结算信息 -->
        <div
          v-loading="loading"
          v-if="!isNext"
          class="box lookpayApply"
        >
          <div
            v-for="(item,index) in dataObj.settlement_head"
            :key="index"
            class="package"
          >
            <div class="packTitle">
              <span>合同编号:{{ item.contract_no }}</span>
              <span class="ml20">
                红人：{{ item.nick_name }}
                <el-tag
                  v-if="item.celeb_type == 1"
                  type="danger"
                >{{ item.celeb_type_name }}</el-tag>
                <el-tag
                  v-if="item.celeb_type == 2"
                  type="success"
                >{{ item.celeb_type_name }}</el-tag>
                <el-tag
                  v-if="item.celeb_type == 3"
                  type="warning"
                >{{ item.celeb_type_name }}</el-tag>
              </span>
              <span class="ml20">付款主体:{{ item.pay_company_name }}</span>
            </div>
            <div class="packCon">
              <div class="con1">
                <div
                  v-for="(a,ai) in item.workDetails"
                  :key="ai"
                  class="workLog"
                >
                  <div class="log1 flexC plr20">
                    <span>{{ a.work_no }}</span>
                  </div>
                  <div class="log2 flexC plr20">
                    <div>
                      <img
                        :src="BASE_CDN_API+a.plateform_icon"
                        class="image"
                        alt=""
                      />
                      <span class="vm">{{ a.work_name }}—{{ a.promote_type_name }}</span>
                    </div>
                  </div>
                  <div class="log3 flexC plr20">
                    <span>{{ a.goods_name_list }}</span>
                  </div>
                  <div class="log4 flexC plr20">
                    <span>{{ a.status_name }}</span>
                  </div>
                </div>
              </div>
              <!-- <div class="con2 flexC plr20">
                              <div class="tc">
                                  <div>合作金额</div>
                                  <div class="fz-m bold">￥{{amountFormat(item.cooperation_money)}}</div>
                                  <div v-if="item.commission_money > 0">包含佣金￥{{amountFormat(item.commission_money)}}</div>
                              </div>
                          </div> -->
              <div class="con3 flexC plr20">
                <div class="tc">
                  <div>应付</div>
                  <div class="red94 fz-m bold">
                    <span v-if="item.can_watch_cost">￥{{ amountFormat(item.payable) }} </span>
                    <span v-else>****</span>
                  </div>
                  <!-- <div v-if="item.commission_money > 0">包含佣金￥{{amountFormat(item.commission_money)}}</div> -->
                </div>
              </div>
              <div class="con4 flexC plr20">
                <div class="tc">
                  <div>未付</div>
                  <div class="red94 fz-m bold">
                    <span v-if="item.can_watch_cost">￥{{ amountFormat(item.unpay_money) }} </span>
                    <span v-else>****</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="packBom newAddScheme">
              <div v-for="(record,index) in item.workPayableList" :key="index">
                <el-row :gutter="10">
                  <el-col :span="4">
                    <el-form-item
                      :label="index > 0 ? '' : '付款类型'"
                      prop="pay_type"
                    >
                      <el-input
                        v-trim
                        v-model="record.pay_type"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="3">
                    <el-form-item
                      :label="index > 0 ? '' : '付款比例'"
                      prop="pay_rate"
                    >
                      <!-- <el-input-number
                        v-trim
                        v-model="record.pay_rate"
                        :disabled="record.pay_type !== '推广费首款'"
                        :controls="false"
                        :min="0"
                        :max="100"
                        style="width:80%;"
                        @blur="onCalcAmount(record, item)"
                      /> % -->
                      <el-input
                        v-model="record.pay_rate"
                        :disabled="record.pay_type !== '推广费首款'"
                        style="width:80%;"
                        @blur="onCalcAmount(record, item)"
                      /> %
                    </el-form-item>
                  </el-col>
                  <el-col :span="3">
                    <el-form-item
                      :label="index > 0 ? '' : '申请付款金额'"
                      prop="apply_pay_amount"
                    >
                      <el-input
                        v-trim
                        v-model="record.apply_pay_amount"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <!-- <el-col :span="4">
                                    <el-form-item label="结算月份" prop="settlement_month">
                                        <el-date-picker type="month" style="width:100%;" v-trim v-model='record.settlement_month' value-format="yyyy-MM"></el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="4">
                                    <el-form-item label="付款方式" prop="paid_type">
                                        <el-select v-trim v-model='record.paid_type' style="width:100%;">
                                            <el-option v-for="item in payMethods" :key="item.value" :label="item.name" :value="item.value">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col> -->
                  <el-col :span="14">
                    <el-form-item
                      :label="index > 0 ? '' : '申请备注'"
                      prop="pay_remark"
                    >
                      <el-input
                        v-trim
                        :rows="1"
                        v-model="record.pay_remark"
                        type="textarea"
                        placeholder="选填"
                        style="width:100%;"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </div>
          </div>
          <!-- 本次结算信息 -->
          <div class="currentPayInfo">
            <p class="bold fz-m">本次结算信息</p>
            <el-form
              ref="ruleForm2"
              :model="dataObj"
              label-position="top"
              label-width="100px"
            >
              <el-row :gutter="10">
                <el-col :span="8">
                  <el-form-item
                    label="结算公司"
                    prop="biz_customer_name"
                  >
                    <el-input
                      v-trim
                      v-model="dataObj.biz_customer_name"
                      disabled
                    />
                  </el-form-item>
                </el-col>
                <el-col
                  :span="16"
                  style="margin-top:40px"
                >
                  <span
                    v-if="!dataObj.company_body"
                    class="red94"
                  >
                    (需要维护结算公司账户信息!)
                    <span
                      class="blue"
                      style="cursor:pointer;"
                      @click="handleGoToEdit"
                    >>去编辑</span>
                  </span>
                </el-col>
              </el-row>
              <el-row :gutter="10">
                <el-col :span="8">
                  <el-form-item
                    label="收款账户"
                    prop="account_no"
                  >
                    <el-select
                      v-trim
                      v-model="dataObj.account_no"
                      style="width:100%"
                      filterable
                      placeholder="收款账户"
                      @change="handleReceiptChange">
                      <el-option
                        v-for="item in dataObj.company_account_list"
                        :key="item.id"
                        :label="item.account_no"
                        :value="item.account_no"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="收款账户名"
                    prop="company_body"
                  >
                    <el-input
                      v-trim
                      v-model="dataObj.company_body"
                      disabled
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="开户行"
                    prop="bank_name"
                  >
                    <el-input
                      v-trim
                      v-model="dataObj.bank_name"
                      disabled
                    />
                  </el-form-item>
                </el-col>
                <el-col v-if="dataObj.is_platform_recharge>0" :span="8">
                  <el-form-item
                    label="平台账户名"
                    prop="platform_account"
                  >
                    <el-select
                      v-trim
                      v-model="dataObj.platform_account"
                      style="width:100%"
                      filterable
                      placeholder="平台账户名"
                    >
                      <el-option
                        v-for="item in dataObj.hr_organ_platform_list"
                        :key="item.id"
                        :label="item.platform_account"
                        :value="item.platform_account"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col v-if="dataObj.is_need_paymentcode>0" :span="8">
                  <el-form-item
                    :rules="[{ required: true, message: '请输入汇款码', trigger: ['blur','change'] },{
                      validator: checkLength,
                      trigger: 'blur'
                    }]"
                    label="汇款码"
                    prop="payment_code"
                  >
                    <el-input
                      v-trim
                      v-model="dataObj.payment_code"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
            <!-- 表格合同 -->
            <el-table
              v-if="showTable"
              ref="advSystem"
              :data="dataObj.settlement_detail"
              :summary-method="getSummaries"
              :header-cell-style="{background:'#f6f7fa'}"
              class="advSystem"
              border
              show-summary
              style="width: 100%"
            >
              <el-table-column
                label=" "
                type="index"
                width="50"
              />
              <el-table-column
                prop="contract_no"
                label="推广号"
                align="left"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.contract_no }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="nick_name"
                label="红人"
                align="left"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.nick_name }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="pay_type"
                label="付款类型"
                align="center"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.pay_type }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="payable_money"
                label="结算金额"
                align="right"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.can_watch_cost?amountFormat(scope.row.payable_money):'****' }}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <!-- 结算使用发票 -->
          <div class="useInvoice">
            <p class="bold fz-m">结算使用发票</p>
            <el-table
              :data="dataObj.invoice_list"
              :header-cell-style="{background:'#f6f7fa'}"
              border
              style="width: 100%"
            >
              <el-table-column
                prop="company_name"
                label="开票单位"
                align="left"
                width="260"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.company_name }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="invoice_no"
                label="发票号码"
                align="center"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.invoice_no }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="open_time"
                label="开票时间"
                align="center"
              >
                <template slot-scope="scope">
                  <span>{{ parseTime(scope.row.open_time,'{y}-{m}-{d}') }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="trade_amount"
                label="发票金额"
                align="center"
              >
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.trade_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="used_amount"
                label="使用额度"
                align="center"
              >
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.used_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="left_amount"
                label="可用额度"
                align="center"
              >
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.left_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop=""
                label=""
                align="center"
              >
                <template slot-scope="scope">
                  <span
                    class="canClick"
                    @click="handleLookDetail(scope.row.id)"
                  >查看详情</span>
                </template>
              </el-table-column>
            </el-table>
          </div>

        </div>
        <!-- 红人收款信息 -->
        <div v-else class="box app-container">
          <el-table
            ref="table"
            :key="2"
            :data="dataObj.celebrity_receivales_list"
            :max-height="500"
            style="border-bottom:0"
            class="tableStyle2"
            border
            fit
            highlight-current-row
            header-cell-class-name="headerstyle2"
            @row-click="handleRowClick"
            @current-change="handleSelectionChange">
            <el-table-column label="选择" width="70" align="center">
              <template slot-scope="scope">
                <el-radio v-trim v-model="checked" :label="scope.row.id">{{ "" }}</el-radio>
              </template>
            </el-table-column>
            <el-table-column label="红人昵称" prop="celebrity_name" align="left" width="120" show-overflow-tooltip/>
            <el-table-column label="收款方式" prop="receivales_type_name" align="left" width="80"/>
            <el-table-column label="真实姓名" prop="real_name" align="left" width="80"/>
            <el-table-column label="身份证号" prop="id_code" align="left" width="160"/>
            <el-table-column :show-overflow-tooltip="true" label="手机号" prop="tel" align="left" width="100"/>
            <el-table-column label="收款账号" prop="account" align="left" min-width="200"/>
            <el-table-column label="开户行" prop="account_bank" align="left" min-width="220">
              <template slot-scope="scope">
                <span v-if="scope.row.receivales_type === '10'">{{ scope.row.account_bank }}</span>
              </template>
            </el-table-column>
          </el-table>
          <div class="right-align"><a @click="handleOpenDetail()">修改红人收款信息</a></div>
        </div>
        <div class="btn btnpack">
          <div>
            <el-button v-if="!isNext" @click="drawer=false">取消</el-button>
            <el-button v-if="isNext" @click="handlePrev">上一步</el-button>
            <!-- 不是第三方的提交 -->
            <el-button
              v-if="dataObj.company_body && dataObj.is_third_party == 0 && !isNext"
              :loading="saveFlag"
              type="primary"
              @click="handleSure"
            >提交</el-button>
            <!-- 是第三方的提交 -->
            <el-button
              v-if="dataObj.company_body && dataObj.is_third_party == 1 && isNext"
              :loading="saveFlag"
              type="primary"
              @click="handleSure"
            >提交</el-button>
            <el-button
              v-if="dataObj.company_body && dataObj.is_third_party == 1 && !isNext"
              type="primary"
              @click="handleNext"
            >下一步</el-button>
          </div>
        </div>
      </el-form>
      <!-- 发票详情 -->
      <InvoiceDetail
        ref="InvoiceDetail"
        :invoice_id="invoice_id"
      />
    </el-drawer>
  </div>
</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/settlement'
import {
  parseTime,
  amountFormat,
  rideClac,
  excClac,
  number_format,
  getStrLength
} from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import InvoiceDetail from './InvoiceDetail' // 发票详情
import waves from '@/directive/waves' // Waves directive
import { cloneDeep } from 'lodash'
export default {
  name: 'PaymentApply',
  directives: { waves },
  components: {
    InvoiceDetail
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    settlement_ids: {
      type: [String, Number]
    },
    celeb_id: {
      type: [String, Number]

    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      loading: false,
      drawer: false,
      dataObj: {}, // 返回得数据
      rules: {
        real_name: [{ required: true, message: '请填写真实姓名', trigger: 'blur' }],
        receivales_type: [{ required: true, message: '请选择收款方式', trigger: 'change' }],
        id_code: [
          { required: true, message: '请填写身份证号', trigger: 'blur' }
          // { validator: function (rule, value, callback) {
          //   if (value.length != 18) {
          //     callback(new Error('身份证号不正确'));
          //   }else { callback(); }
          // } },
        ],
        tel: [
          { required: true, message: '请填写手机号', trigger: 'blur' },
          { validator: (rule, value, callback) => {
            if (/^1[0123456789]\d{9}$/.test(value)) {
              callback()
            } else {
              callback(new Error('手机号不正确'))
            }
          } }
        ],
        account: [{ required: true, message: '请填写收款账号', trigger: 'blur' }],
        account_bank: [{ required: true, message: '请填写开户行', trigger: 'blur' }],
        payment_code: [
          { required: true, message: '请填写汇款码', trigger: 'blur' },
          {
            validator: this.checkLength,
            trigger: 'blur'
          }
        ]
      },
      payMethods: [],
      receivaleList: [], // 动态收款方式下拉列表
      receivaleAllList: [], // 收款方式
      saveFlag: false,
      invoice_id: '', // 发票id
      showTable: true,
      draweTitle: '确认结算信息',
      isNext: false,
      checked: null, // 单选
      currentSelectItem: {}
    }
  },
  watch: {
    drawer(newValue, oldValue) {
      if (newValue) {
        this.loading = true
        this.isNext = false
        Api.GetPaySettleAccountList({
          settlement_ids: this.settlement_ids
        }).then((res) => {
          this.loading = false
          if (res.data.res_status_code == 0) {
            this.dataObj = res.data.res_content
            // 处理付款比例，付款方式，结算月份
            const time = this.parseTime(
              new Date(new Date().getTime()),
              '{y}-{m}'
            )
            this.dataObj.settlement_head.forEach((item) => {
              //    this.$set(item,'settlement_month',time);
              //    this.$set(item,'paid_type',this.payMethods[0].value);
              item.workPayableList.forEach((record, index) => {
                // this.$set(record, 'pay_rate', record.pay_rate * 100)
                if (record.pay_rate === 0) {
                  this.$set(record, 'pay_rate', '') // 设置为 ''
                } else {
                  this.$set(record, 'pay_rate', record.pay_rate * 100)
                }
                this.$set(record, '$pay_rate', record.pay_rate) // copy值备用
                //    this.onCalcAmount(record, item);
              })
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    }
  },
  created() {
    this.handleCommonReauest('paid_type', 'payMethods')
    this.handleCommonReauest('celeb_payment_type', 'receivaleAllList')
  },
  methods: {
    getStrLength,
    parseTime,
    amountFormat,
    rideClac,
    excClac,
    number_format,
    checkLength(rule, value, callback) {
      if (value && this.getStrLength(value) > 36) {
        callback(new Error('输入长度不能超过36个字符'))
      } else {
        callback()
      }
    },
    // 开户行下拉选择变动
    handleReceiptChange() {
      this.dataObj.company_account_list.forEach((item, index) => {
        if (item.account_no === this.dataObj.account_no) {
          this.$set(this.dataObj, 'company_body', item.company_body)
          this.$set(this.dataObj, 'bank_name', item.bank_name)
        }
      })
      if (this.dataObj.is_platform_recharge > 0) {
        Api.GetHrOrganPlatform({
          account_no: this.dataObj.account_no
        }).then((res) => {
          if (+res.data.res_status_code === 0) {
            const { res_content } = res.data
            this.$set(this.dataObj, 'hr_organ_platform_list', res.data.res_content)
            this.$set(this.dataObj, 'platform_account', res_content[0]['platform_account'])
          } else {
            return this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then((response) => {
        if (response.data.res_status_code == 0) {
          this[strList] = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 关闭之前
    handleClose() {
      this.drawer = false
    },
    // 打开
    handleOpen() {
      this.drawer = true
    },
    // 推广首费的时候 根据比例计算付款金额
    onCalcAmount(row, item) {
      const regex = /^(?:[1-9]\d*|0)(?:\.\d{1,2})?$/

      if (row.pay_rate !== '' && row.pay_rate !== null) {
        if (!regex.test(row.pay_rate) || row.pay_rate < 0) {
          this.$message({
            type: 'error',
            message: '请输入一个在0到100之间的正整数或两位小数！'
          })
          row.pay_rate = '' // 将其设置为空字符串
          // return // 提前结束函数的执行
        } else if (row.pay_rate > 100) {
          row.pay_rate = 100 // 设置为100
        }
      }
      if (row.pay_rate === '0') {
        this.$nextTick(() => {
          this.$set(row, 'pay_rate', row.$pay_rate)
        })
        this.$message({
          type: 'error',
          message: '付款比例不能为0！'
        })
      }
      this.$set(item, '_amount', 0)
      this.showTable = false
      this.$set(
        row,
        'apply_pay_amount',
        ((row.pay_rate / 100) * item.sign_amount).toFixed(2)
      )

      // 计算付款金额之和 给合同table的结算金额
      item.workPayableList.forEach((record) => {
        item._amount += Number(record.apply_pay_amount)
      })
      this.dataObj.settlement_detail.forEach((settlement, i) => {
        this.dataObj.settlement_head.forEach((head, j) => {
          if (settlement.package_id === item.package_id) {
            this.$set(settlement, 'payable_money', item._amount)
            return settlement
          }
        })
      })
      this.showTable = true
    },
    // 提交
    handleSure() {
      const promises = ['1', '2'].map(num => this.validateListForm(num))
      Promise.all(promises).then(() => {
        const formdata = cloneDeep(this.dataObj)
        if (formdata.is_third_party === 1 && (!this.checked)) {
          return this.$message({
            type: 'error',
            message: '确认红人收款信息不可为空'
          })
        }
        formdata.celebrity_receivales_list = [this.currentSelectItem]
        formdata.celebrity_receivales_list[0].celebrity_receivalesInfo_list = cloneDeep(this.dataObj.celebrity_receivales_list)
        formdata.settlement_head.forEach((item) => {
          item.workPayableList.forEach((record, index) => {
            this.$set(record, 'pay_rate', record.pay_rate / 100)
          })
        })
        this.saveFlag = true
        Api.SubmitPaymentInfo({
          ...formdata
        }).then((res) => {
          this.saveFlag = false
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '提交成功！'
            })
            this.drawer = false
            this.$emit('handleUpdateList')
          } else {
            return this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },

    // 校验表单
    validateListForm(operateType) {
      return new Promise((resolve, reject) => {
        const ruleListForm = this.$refs['ruleForm' + operateType]
        if (ruleListForm) {
          ruleListForm.validate(valid => {
            if (valid) {
              resolve()
            } else {
              reject({
                valid: false,
                message: '表格校验不通过'
              })
            }
          })
        } else {
          resolve()
        }
      })
    },

    // 下一步
    handleNext() {
      this.draweTitle = '确认红人收款信息'
      this.isNext = true
      this.getKolSettleDetail()
    },
    // 上一步
    handlePrev() {
      this.draweTitle = '确认结算信息'
      this.isNext = false
      // this.getSettleDetail()
    },
    // 合计
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['payable_money'] = data.map((item) =>
        Number(item['payable_money'])
      )
      const flag = data.every(obj => obj.can_watch_cost === false)
      columns.forEach((column, index) => {
        if (index === 2) {
          sums[index] = '总计：'
          return
        }
        if (column.property == 'payable_money') {
          sums[index] = this.sum(values['payable_money']) / 1000000
          this.dataObj.total_payable_mongy = sums[index]
          sums[index] = !flag ? this.number_format(sums[index]) : '****'
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr * 1000000
        } else {
          return prev
        }
      }, 0)
    },
    // 维护红人结算公司跳转
    handleGoToEdit() {
      this.drawer = false
      this.$router.push({
        name: 'starOnlineInfo',
        query: {
          activeName: 'RedOrganization',
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },
    // 查看详情
    handleLookDetail(invoice_id) {
      this.invoice_id = invoice_id
      this.$nextTick(() => {
        this.$refs.InvoiceDetail.handleOpen()
      })
    },
    // 获取结算详情
    getSettleDetail() {
      // this.loading = true
      Api.GetPaySettleAccountList({
        settlement_ids: this.settlement_ids
      }).then((res) => {
        // this.loading = false
        if (res.data.res_status_code == 0) {
          this.dataObj = res.data.res_content
          this.dataObj.settlement_head.forEach((item) => {
            item.workPayableList.forEach((record, index) => {
              this.$set(record, 'pay_rate', record.pay_rate * 100)
              this.$set(record, '$pay_rate', record.pay_rate) // copy值备用
            })
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取红人结算信息详情
    getKolSettleDetail() {
      this.loading = true
      // 红人id
      let idList = [], ids = ''
      this.dataObj.settlement_head.forEach(item => {
        idList.push(item.celeb_id)
      })
      ids = idList.join(',')
      Api.GetCelebrityReceivables({ ids: ids }).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.dataObj.celebrity_receivales_list = res.data.res_content[0].celebrity_receivalesInfo_list
          this.checked = this.dataObj.celebrity_receivales_list[0].id
          this.currentSelectItem = this.dataObj.celebrity_receivales_list[0]
          // 处理默认选中，填充值
          /* this.dataObj.celebrity_receivales_list.forEach((item, index) => {
            if (item.receivales_type) {
              const currentList = [...item.celebrity_receivalesInfo_list]
              this.getreceivaleList(currentList)
              const currentArr = currentList.filter(itemList => itemList.receivales_type === item.receivales_type)
              this.getAccountList(currentArr)
              if (currentArr.length > 0) {
                // 套娃
                currentArr[0].celebrity_receivalesInfo_list = _.cloneDeep(currentList)
                this.$set(this.dataObj.celebrity_receivales_list, index, currentArr[0])
              }
            }
          }) */
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleRowClick(row) {
      this.checked = row.id
    },
    handleSelectionChange(row) {
      this.currentSelectItem = row
    },
    // 去重方法
    unique(arr1) {
      const res = new Map()
      return arr1.filter((a) => !res.has(a.value) && res.set(a.value, 1))
    },

    /**
        * @description: 打开红人详情
        * @param {*} row
        * @return {*}
        */
    handleOpenDetail() {
      this.drawer = false
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: this.celeb_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'internetCelebrityLibrary'
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.red94 {
  color: #f56c6c;
}
.flexC {
  display: flex;
  align-items: center;
  justify-content: center;
}
.tc {
  text-align: center;
}
.vm {
  vertical-align: middle;
}
.ml20 {
  margin-left: 20px;
}
.plr20 {
  padding: 5px 20px;
}
.box {
  font-size: 12px;
  padding-bottom: 20px;
  height: 85vh;
  overflow: auto;
  .package {
    .packTitle {
      padding: 15px 20px;
      background: #f2f2f2;
    }
    .packCon {
      display: flex;
      align-items: stretch;
      border-bottom: 1px solid #eee;
      .con1 {
        flex: 5;
        .workLog {
          display: flex;
          border-bottom: 1px solid #eee;
          &:last-child {
            border-bottom: none;
          }
          .log1 {
            flex: 2;
          }
          .log2 {
            flex: 2;
            border-left: 1px solid #eee;
            .image {
              width: 20px;
              height: 20px;
              vertical-align: middle;
              margin-right: 2px;
            }
          }
          .log3 {
            border-left: 1px solid #eee;
            flex: 3;
            min-height: 55px;
            line-height: 1.5;
          }
          .log4 {
            border-left: 1px solid #eee;
            flex: 1;
          }
        }
      }
      .con2 {
        flex: 1;
        border-left: 1px solid #eee;
      }
      .con3 {
        flex: 1;
        border-left: 1px solid #eee;
      }
      .con4 {
        flex: 1;
        border-left: 1px solid #eee;
      }
    }
    .packBom {
      padding: 10px 20px 0 20px;
    }
  }
  .currentPayInfo {
    border-top: 1px solid #eee;
    padding: 10px 20px;
  }
  .useInvoice {
    border-top: 1px solid #eee;
    padding: 10px 20px;
  }
}
.canClick {
  color: #6e8af9;
  cursor: pointer;
  font-weight: 700;
}
.btnpack {
  padding: 0 20px;
  // display: flex;
  // justify-content: space-between;
  // align-items: center;
  // .textpack{
  //     color:#f56c6c;
  // }
}
/deep/ .lookpayApply .el-input.is-disabled .el-input__inner {
  color: #606266;
  text-align: left !important;
}
/deep/.el-input-number.is-without-controls .el-input__inner {
  text-align: left !important;
}
</style>

<style lang="scss" scoped>
/deep/.tableStyle3 .el-table__body tr.stripe_color td {
  background-color: #fff;
}
/deep/.tableStyle3 .el-input__inner {
  border: 1px solid #ccc;
  background-color: #fff;
}
.info_color {
  color: #909399;
}
.dange_color {
  color: #F56C6C;
}
.warning_color {
  color: #E6A23C;
}
.success_color {
  color: #67C23A;
}
// /deep/.y_is_error .el-input__inner {
//   border-color: #F56C6C !important;
// }

.right-align {
    text-align: right;
    padding-top: 10px;
    padding-bottom: 10px;
    font-size: 14px;
    color: #008080;  /* 蓝色 */
}

</style>
