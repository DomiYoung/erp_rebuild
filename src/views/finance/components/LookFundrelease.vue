<template>
  <div style="margin-top:20px;">
    <div class="lookTop">
      <el-row>
        <el-col :span="9" class="fcol">
          <div class="pp">
            <span class="blod">流水号：</span>
            <span>{{ finance_detail.receipts_order_no }}</span>
          </div>
          <div class="flex_between_center pp">
            <div>
              <span class="blod">打款金额：</span>
              <span>{{ amountFormat(accAdd(Number(finance_detail.amount),Number(finance_detail.service_fee))) }} {{ finance_detail.currency_name }}</span>
            </div>
            <div>
              <span class="blod">到账金额：</span>
              <span>{{ amountFormat(finance_detail.amount) }}</span>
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
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
              <span class="blod">打款人/账号：</span>
              <el-tooltip :content="`${finance_detail.payer} / ${finance_detail.payer_no}`" class="item" effect="dark" placement="top-start">
                <span>{{ finance_detail.payer }} / {{ finance_detail.payer_no }}</span>
              </el-tooltip>
              <el-tooltip placement="top">
                <div slot="content">
                  <div v-for="(item,index) in finance_detail.payer_bank_list" :key="index">
                    <span>{{ item.account_name }}({{ item.account_no }})</span>
                  </div>
                </div>
                <span v-if="finance_detail.non_normal === 1" style="display:inline-block;margin-left:10px;color:#f56c6c">异常({{ finance_detail.payer_bank_list.length }})</span>
              </el-tooltip>
            </div>
          </div>
          <div class="pp">
            <span class="blod">收款银行账户：</span>
            <span>{{ finance_detail.receivables_bank }}</span>
          </div>
        </el-col>

        <el-col :span="6" class="tcol pp">
          <div class="sysClaim">
            <div class="blod">{{ finance_detail.claim_user }}认领[{{ finance_detail.match_level }}]：</div>
            <div>{{ parseTime(finance_detail.claimed_time) }}</div>
          </div>
          <div class="sysStatus">
            <div>
              <span v-if="finance_detail.remit_claim_status_code === 'refused'" style="color:#bf6199">认领驳回</span>
              <span v-else-if="finance_detail.remit_claim_status_code === 'tocheck'" style="color:#86a2d6">待审核入账</span>
              <span v-else-if="finance_detail.remit_claim_status_code === 'checked'" style="color:#7dc6d2">已入账</span>
            </div>
            <div v-if="finance_detail.remit_claim_status_code === 'refused'" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
              <el-tooltip :content="finance_detail.reject_reason ? finance_detail.reject_reason : '无'" class="item" effect="dark" placement="top-start">
                <span style="font-size:12px;">
                  原因：{{ finance_detail.reject_reason ? finance_detail.reject_reason : '无' }}
                </span>
              </el-tooltip>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="lookbuilder">
      <el-row>
        <el-col :span="18">
          <el-col :span="6">
            <span class="blod">建单员：</span>
            <span>{{ finance_detail.create_user }}</span>
          </el-col>
          <el-col :span="6">
            <span class="blod">建单日期：</span>
            <span>{{ parseTime(finance_detail.create_time) }}</span>
          </el-col>
          <el-col v-if="finance_detail.remit_claim_status_code !== 'tocheck'" :span="6">
            <span class="blod">财务审核人：</span>
            <span>{{ finance_detail.check_user }}</span>
          </el-col>
          <el-col v-if="finance_detail.remit_claim_status_code !== 'tocheck'" :span="6">
            <span class="blod">财务审核日期：</span>
            <span>{{ parseTime(finance_detail.check_time) }}</span>
          </el-col>
        </el-col>
        <el-col :span="6" style="text-align:right;">
          <el-popover
            v-trim v-model="visibleBackAudit"
            placement="left"
            width="400"
            trigger="manual"
            @show="handleBackAuditShow">
            <div>
              <p style="font-weight:700" class="mg_10_0">资金认领反审核</p>
              <div v-for="(item,index) in pushed_orders" :show="pushed_orders&&pushed_orders.length>0" :key="index" class="mg_10_0">
                <span class="addcolor block">{{ item }} 已推送旺店通</span>
              </div>
              <el-form ref="backAudit" :model="backAudit" label-width="0px">
                <el-form-item :rules="[{ required: true, message: '请填写原因', trigger: 'blur' }]" label="" prop="reject_reason">
                  <el-input
                    :rows="3"
                    v-trim v-model="backAudit.reject_reason"
                    type="textarea"
                    placeholder="请填写原因"
                    style="width:100%;"/>
                </el-form-item>
                <el-form-item style="text-align:right">
                  <el-button :loading="btnFlag1" type="primary" @click="backAuditSave('backAudit')">确定</el-button>
                </el-form-item>
              </el-form>
            </div>
            <el-button v-show="finance_detail.remit_claim_status_code === 'checked' && checkPermissionByMeta('audit',this.$route.meta.page_functions)=='9' " slot="reference" type="danger" @click="visibleBackAudit = !visibleBackAudit">反审核并取消认领</el-button>
          </el-popover>
          <el-button v-if="finance_detail.remit_claim_status_code === 'tocheck'" @click="handleSkip">跳过</el-button>
          <el-popover
            v-trim v-model="visibleAudit"
            placement="left"
            width="400"
            trigger="manual"
            @show="handlecheckAuditShow">
            <div>
              <p style="font-weight:700">资金认领审核</p>
              <el-form ref="checkAudit" :model="checkAudit" label-width="0px">
                <el-form-item label="" prop="reject_reason">
                  <el-input
                    :rows="3"
                    v-trim v-model="checkAudit.reject_reason"
                    type="textarea"
                    placeholder="请填写原因"
                    style="width:100%;"/>
                </el-form-item>
                <el-form-item style="text-align:right">
                  <el-button :loading="btnFlag2" @click="rejectAuditSave('checkAudit')">审核驳回</el-button>
                  <el-button :loading="btnFlag2" type="primary" @click="checkAuditSave('checkAudit')">审核通过</el-button>
                </el-form-item>
              </el-form>
            </div>
            <!-- tocheck -->
            <el-button v-show="finance_detail.remit_claim_status_code === 'tocheck' && checkPermissionByMeta('audit',this.$route.meta.page_functions)=='9'" slot="reference" type="primary" @click="visibleAudit = !visibleAudit">审核</el-button>
          </el-popover>

        </el-col>
      </el-row>
    </div>
    <!-- 线下收款信息 -->
    <div class="lookTab">
      <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
        <el-tab-pane :label="`线下收款（${payment_info.pay_no}）`" name="first">
          <el-form ref="payment_info" :model="payment_info" class="lookDetailActive" label-position="right" label-width="120px">
            <el-row>
              <el-col :span="8">
                <el-form-item label="客户网名" prop="seller_nickname">
                  <el-input v-trim v-model="payment_info.seller_nickname" placeholder="客户网名" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="客户主体" prop="customer_company">
                  <el-input v-trim v-model="payment_info.customer_company" placeholder="客户网名" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="打款账号" prop="pay_name_account">
                  <el-input v-trim v-model="payment_info.pay_name_account" placeholder="打款账号" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="收款方" prop="receive_name">
                  <el-input v-trim v-model="payment_info.receive_name" placeholder="收款方" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="收款账户" prop="receive_account">
                  <el-input v-trim v-model="payment_info.receive_account" placeholder="收款账户" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="币种" prop="pay_currency">
                  <el-input v-trim v-model="payment_info.pay_currency" placeholder="币种" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="打款金额" prop="pay_price">
                  <el-input v-trim v-model="payment_info.pay_price" placeholder="打款金额" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="打款日期" prop="pay_time">
                  <el-date-picker v-trim v-model="payment_info.pay_time" style="width:100%;" type="date" disabled placeholder="打款日期"/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="支付凭证/流水号" prop="receipts_order_no">
                  <el-input v-trim v-model="payment_info.receipts_order_no" placeholder="支付凭证/流水号" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="16">
                <el-form-item label="备注" prop="remark">
                  <el-input :rows="1" v-trim v-model="payment_info.remark" placeholder="备注" type="textarea" style="width:100%;" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <el-table ref="tableClaim" :summary-method="getSummaries" :data="payment_info.paymentDetail" :height="230" show-summary border fit stripe highlight-current-row style="width: 100%;">
            <el-table-column
              type="index"
              width="50"/>
            <el-table-column label="收款类型" width="100" prop="pay_type_name" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.pay_type_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="源单单号" width="140" prop="src_order_no" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.src_order_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="源单类型" width="110" prop="src_order_type" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.src_order_type }}</span>
              </template>
            </el-table-column>
            <el-table-column label="币种" width="100" prop="currency_code" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.currency_code }}</span>
              </template>
            </el-table-column>
            <el-table-column label="订单金额" width="120" prop="order_amount" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.order_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="已入账金额" width="100" prop="checked_amount" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.checked_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="待入账金额" width="100" prop="not_checked_amount" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.not_checked_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="未收金额" width="100" prop="not_paid_amount" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.not_paid_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="本次收款金额" width="100" prop="this_amount" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.this_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="备注" min-width="120" prop="remark" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.remark }}</span>
              </template>
            </el-table-column>
          </el-table>
          <el-row style="margin-top:20px;">
            <el-col :span="18">
              <el-col :span="6">
                <span class="blod">建单员：</span>
                <span>{{ payment_info.create_user }}</span>
              </el-col>
              <el-col :span="6">
                <span class="blod">建单日期：</span>
                <span>{{ parseTime(payment_info.create_time) }}</span>
              </el-col>
            </el-col>
          </el-row>
        </el-tab-pane>
        <el-tab-pane v-if="attach&&attach.file_list" :label="`附件（${attach.file_list.length+1}）`" name="second">
          <div>
            <el-row :gutter="20">
              <el-col :span="12">
                <div class="encloseImg">
                  <el-image :preview-src-list="[`${BASE_CDN_API}${attach.url}`]" :src="`${BASE_CDN_API}${attach.url}`" :z-index="3000" fit="scale-down"/>
                </div>
              </el-col>
              <el-col :span="12">
                <el-table ref="tableEnclosure" :data="attach.file_list" :height="200" border fit style="width: 100%;">
                  <el-table-column label="文件" min-width="120" prop="file_name" align="center">
                    <template slot-scope="scope">
                      <img
                        :src="
                          scope.row.file_type === 'pdf' ? pdf:
                          ((scope.row.file_type === 'xls' || scope.row.file_type === 'xlsx') ? xls:
                          ((scope.row.file_type === 'doc' || scope.row.file_type === 'docx') ? doc:
                          errorimage))
                        "
                        style="width:24px;height:24px;vertical-align:sub;"
                      />
                      <a :href="`${BASE_CDN_API}${scope.row.url}`" :download="scope.row.file_name">{{ scope.row.file_name }}</a>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
            </el-row>
          </div>
        </el-tab-pane>
        <el-tab-pane v-for="(item,index) in contract_list" :key="item.contract_no" :label="`销售合同（${item.contract_no}）`" :name="`contract${index}`">
          <div>
            <iframe :src="`${BASE_CDN_API}${item.url}`" width="100%" height="580px"></iframe>
          </div>
        </el-tab-pane>
        <el-tab-pane v-for="(item,index) in pay_contract_list" :key="item.contract_no" :label="`打款合同（${item.contract_no}）`" :name="`paycontract${index}`">
          <div>
            <iframe :src="`${BASE_CDN_API}${item.url}`" width="100%" height="580px"></iframe>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import { ChangeFinancePublishStatus } from '@/api/finance'
import { parseTime, amountFormat } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'LookFundrelease',
  props: {
    objData: {
      type: Object,
      default: function() {
        return {}
      }
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      id: null,
      pdf: require('../../../assets/word/pdf.png'),
      doc: require('../../../assets/word/doc.png'),
      xls: require('../../../assets/word/excel.png'),
      errorimage: require('../../../assets/word/word.png'),
      activeName: 'first',
      finance_detail: {}, // 最上面信息
      payment_info: {}, // 线下收款信息
      attach: {}, // 附件
      contract_list: [], // 合同列表
      pay_contract_list: [], // 打款合同列表
      backAudit: {
        reject_reason: '' // 反审核认领原因
      },
      checkAudit: {
        reject_reason: '' // 审核认领得原因
      },
      visibleBackAudit: false, // 反审核
      visibleAudit: false, // 审核驳回
      btnFlag1: false, // 资金认领反审核1
      btnFlag2: false, // 资金认领审核2
      pushed_orders: []
    }
  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        this.id = newValue.id
        this.finance_detail = newValue.finance_detail // 最上面信息
        this.payment_info = newValue.payment_info // 线下收款信息
        this.pushed_orders = newValue.pushed_orders // 已推送订单号
        this.attach = newValue.payment_info.attach // 附件
        this.contract_list = newValue.payment_info.contract_list || [] // 銷售合同列表
        this.pay_contract_list = newValue.payment_info.pay_contract_list || [] // 打款合同列表
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    parseTime,
    amountFormat,
    checkPermissionByMeta,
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
            id: this.id,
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
              this.$emit('handleCheckClose')
              // 需要刷新列表
              this.$emit('handleReferList')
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
    // 审核与驳回进行清空数据
    handlecheckAuditShow() {
      this.$nextTick(() => {
        this.$refs['checkAudit'].resetFields()
      })
    },
    // 审核确定
    checkAuditSave(formName) {
      this.handleCheckAuditCommon('check', '审核通过')
    },
    // 审核驳回通用
    handleCheckAuditCommon(type, text) {
      this.btnFlag2 = true
      ChangeFinancePublishStatus({
        id: this.id,
        action_name: type,
        remark: this.checkAudit.reject_reason
      }).then(res => {
        this.btnFlag2 = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: text
          })
          // 关闭弹框
          this.visibleAudit = false
          this.$emit('handleCheckClose')
          this.$emit('handleReferList')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 驳回确定
    rejectAuditSave(formName) {
      if (!this.checkAudit.reject_reason) {
        return this.$message({
          type: 'error',
          message: '请先填写驳回原因'
        })
      }
      this.handleCheckAuditCommon('reject', '驳回成功')
    },
    // 跳过直接到下一条数据
    handleSkip() {
      this.$emit('handleSkip')
    },
    // 点击某个tab
    handleClick() {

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
      // return (num1*m+num2*m)/m;
      return Math.round(num1 * m + num2 * m) / m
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
    }, // 单页合计金额
    // 表格统计处理
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const dataii = JSON.parse(JSON.stringify(data))
      values['order_amount'] = dataii.map((item, index) => {
        return Number(item['order_amount'])
      })
      values['checked_amount'] = dataii.map(item =>
        Number(item['checked_amount'])
      )
      values['not_checked_amount'] = dataii.map(item =>
        Number(item['not_checked_amount'])
      )
      values['not_paid_amount'] = dataii.map(item => Number(item['not_paid_amount']))
      values['this_amount'] = dataii.map(item => Number(item['this_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'order_amount':
            sums[index] = this.sum(values['order_amount'])
            sums[index] = this.amountFormat(sums[index].toFixed(2))
            break
          case 'checked_amount':
            sums[index] = this.sum(values['checked_amount'])
            sums[index] = this.amountFormat(sums[index].toFixed(2))
            break
          case 'not_checked_amount':
            sums[index] = this.sum(values['not_checked_amount'])
            sums[index] = this.amountFormat(sums[index].toFixed(2))
            break
          case 'not_paid_amount':
            sums[index] = this.sum(values['not_paid_amount'])
            sums[index] = this.amountFormat(sums[index].toFixed(2))
            break
          case 'this_amount':
            sums[index] = this.sum(values['this_amount'])
            sums[index] = this.amountFormat(sums[index].toFixed(2))
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    }
  }
}
</script>

<style scoped>
    .lookTop .fcol{
       border:1px solid #d7d7d7;
    }
    .lookTop .fcol>div:nth-child(1),.lookTop .fcol>div:nth-child(2){
        border-bottom:1px solid #d7d7d7;
    }
    .lookTop .scol{
       border:1px solid #d7d7d7;
       border-left:none;
    }
    .lookTop .scol>div:nth-child(1),.lookTop .scol>div:nth-child(2){
        border-bottom:1px solid #d7d7d7;
    }
    .lookTop .tcol{
        border:1px solid #d7d7d7;
        border-left:none;
        height:100px;
    }
    .pp{
        padding:8px 10px;
    }
    .blod{
        font-weight:700
    }
    .sysClaim{
        padding-bottom:5px;
        border-bottom:1px solid #d7d7d7;
    }
    .lookbuilder{
        margin-top:20px;
    }
    .sysStatus{
        margin-top:5px;
        font-size:18px;
    }
    .lookTab{
        margin-top:20px;
    }
    .encloseImg{
        width:100%;
        border:1px solid #d7d7d7;
        padding:20px;
    }
    .encloseImg>>>img{
        height:500px;
    }
    .lookDetailActive >>> .el-input.is-disabled .el-input__inner {
        color: #606266;
    }
</style>
