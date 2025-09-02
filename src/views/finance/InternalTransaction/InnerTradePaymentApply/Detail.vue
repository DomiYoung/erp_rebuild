<!--
 * @Descripttion: 内部交易付款申请详情
 * @Author: AI Assistant
 * @Date: 2025-01-10
 * @LastEditors: AI Assistant
 * @LastEditTime: 2025-01-10
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      custom-back-path="/nc/commonList/finance/InnerTradePaymentApply"
      :slots-form-data="formdata"
      module-prop="nc"
      doc-model-prop="InnerTradePaymentApply"
      @getDocumentByIdData="getDocumentByIdData"
      @handleInitCb="handleInitCb"
    >
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="140px">
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="申请单号" prop="apply_no">
                <el-input v-model="formdata.apply_no" v-trim :disabled="true" placeholder="系统自动生成" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="公司主体" prop="company_name">
                <el-input v-model="formdata.company_name" v-trim :disabled="true" placeholder="公司主体" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="内部供应商" prop="provider_name">
                <el-input v-model="formdata.provider_name" v-trim :disabled="true" placeholder="内部供应商" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="应付总金额" prop="amount">
                <el-input v-model="formdata.amount" v-trim :disabled="true" placeholder="应付总金额" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="期望支付时间" prop="expected_payment_data">
                <el-date-picker
                  v-model="formdata.expected_payment_data"
                  v-trim
                  :disabled="flagType==3"
                  type="date"
                  placeholder="期望支付时间"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="收款账号" prop="receivables_account">
                <el-select
                  v-model="formdata.receivables_account"
                  v-trim
                  :disabled="flagType==3"
                  :loading="bankAccountLoading"
                  clearable
                  filterable
                  remote
                  :remote-method="getBankAccountList"
                  placeholder="请选择收款账号"
                  style="width: 100%"
                  @change="handleAccountChange"
                >
                  <el-option
                    v-for="item in bankAccountOptions"
                    :key="item.account_no"
                    :label="item.account_name"
                    :value="item.account_no"
                  >
                    <div>
                      <div style="font-weight: bold;">{{ item.account_name }}</div>
                      <div style="color: #999; font-size: 12px;">{{ item.account_no }}</div>
                    </div>
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="已预付金额(元)" prop="amount_prepaid">
                <el-input-number
                  v-model="formdata.amount_prepaid"
                  :disabled="flagType==3"
                  :precision="2"
                  :controls="false"
                  :min="0"
                  placeholder="请输入已预付金额"
                  style="width: 100%"
                  @change="handlePrepaidAmountChange"
                />
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="本次申请金额(元)" prop="amount_application">
                <div class="application-amount-container">
                  <el-input-number
                    v-model="formdata.amount_application"
                    :disabled="flagType==3"
                    :precision="2"
                    :controls="false"
                    :min="0"
                    :max="maxApplicationAmount"
                    placeholder="自动计算或手动输入"
                    style="width: 100%"
                    @change="handleAmountChange"
                  />
                  <div v-if="autoCalculatedAmount > 0 && formdata.amount_application !== autoCalculatedAmount" class="auto-calculated-hint">
                    建议金额: {{ autoCalculatedAmount.toFixed(2) }} 元
                  </div>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="应付期间" prop="period_list">
                <el-input v-model="formdata.period_list" v-trim :disabled="true" placeholder="应付期间" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="24">
              <el-form-item label="结算单号" prop="settlement_no_list">
                <el-input v-model="formdata.settlement_no_list" v-trim :disabled="true" type="textarea" :rows="2" placeholder="结算单号" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="24">
              <el-form-item label="附件" prop="file_list">
                <UploadFile
                  v-if="!flagType || flagType != 3"
                  :files="formdata.file_list"
                  :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'"
                  :max-files="10"
                  @changeFile="handleFileChange"
                />
                <div v-else>
                  <span v-if="!formdata.file_list || formdata.file_list.length === 0">暂无附件</span>
                  <div v-else>
                    <el-tag
                      v-for="file in formdata.file_list"
                      :key="file.id"
                      type="info"
                      style="margin-right: 8px; margin-bottom: 8px;"
                    >
                      {{ file.file_name }}
                    </el-tag>
                  </div>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </CommonPage>
  </div>
</template>

<script>
import CommonPage from '@/views/commonPage/commonForm'
import UploadFile from '@/components/UploadFile'
import { deepClone } from '@/utils/index'
import { GetCompanyBankAccountList } from '@/api/finance/InternalTransaction'

export default {
  name: 'InnerTradePaymentApplyDetail',
  components: {
    CommonPage,
    UploadFile
  },
  data() {
    return {
      flagType: this.$route.query.type,
      formdata: {
        apply_no: '',
        company_name: '',
        provider_name: '',
        amount: '',
        expected_payment_data: '',
        receivables_account: '',
        amount_prepaid: 0,
        amount_application: 0,
        settlement_no_list: '',
        period_list: '',
        file_list: []
      },
      loading: false,
      bankAccountLoading: false,
      bankAccountOptions: [],
      selectedBankAccount: null,
      rules: {
        expected_payment_data: [{ required: true, message: '请选择期望支付时间', trigger: ['change', 'blur'] }],
        receivables_account: [{ required: true, message: '请选择收款账号', trigger: ['change', 'blur'] }],
        amount_application: [{ required: true, message: '请输入本次申请金额', trigger: 'blur' }]
      }
    }
  },
  computed: {
    // 自动计算的申请金额
    autoCalculatedAmount() {
      const total = parseFloat(this.formdata.amount) || 0
      const prepaid = parseFloat(this.formdata.amount_prepaid) || 0
      const calculated = total - prepaid
      return calculated > 0 ? calculated : 0
    },
    // 最大申请金额
    maxApplicationAmount() {
      const total = parseFloat(this.formdata.amount) || 0
      const prepaid = parseFloat(this.formdata.amount_prepaid) || 0
      return Math.max(0, total - prepaid)
    }
  },
  watch: {
    // 监听应付总金额和已预付金额变化，自动计算申请金额
    'formdata.amount': {
      handler() {
        this.autoCalculateAmount()
      }
    },
    'formdata.amount_prepaid': {
      handler() {
        this.autoCalculateAmount()
      }
    }
  },
  created() {
    this.initFormData()
  },
  methods: {
    // 初始化表单数据
    initFormData() {
      // 如果是新增，可以从路由参数获取一些预设值
      if (+this.flagType === 1) {
        const storageData = Object.assign({}, JSON.parse(localStorage.getItem(this.$route.name) || '{}'))
        this.$set(this.formdata, 'company_name', storageData.company_name || '')
        this.$set(this.formdata, 'provider_name', storageData.provider_name || '')
      }
    },

    // 获取单据详情数据
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.$set(this, 'formdata', deepClone(data.formValue))
        this.loading = true
        this.$nextTick(() => {
          this.loading = false
        })
        // 如果有provider信息，获取银行账户
        if (this.formdata.company_name) {
          this.getBankAccountList('')
        }
      }
    },

    // 初始化回调
    handleInitCb(data) {
      if (+this.flagType === 1) {
        data.formValue = this.formdata
        // 自动计算申请金额
        this.autoCalculateAmount()
      }
    },

    // 自动计算申请金额
    autoCalculateAmount() {
      const calculated = this.autoCalculatedAmount

      // 总是自动设置为计算结果（用户可以手动修改）
      this.$set(this.formdata, 'amount_application', calculated)
    },

    // 预付金额变化处理
    handlePrepaidAmountChange(value) {
      // 当预付金额改变时，重新计算申请金额
      this.autoCalculateAmount()
    },

    // 申请金额变化处理
    handleAmountChange(value) {
      const maxAmount = this.maxApplicationAmount
      if (value > maxAmount) {
        this.$message.warning(`申请金额不能超过可申请金额 ${maxAmount.toFixed(2)} 元`)
        this.$set(this.formdata, 'amount_application', maxAmount)
      }
    },

    // 获取银行账户列表
    async getBankAccountList(query) {
      if (!this.formdata.company_name) {
        this.bankAccountOptions = []
        return
      }

      this.bankAccountLoading = true
      try {
        const response = await GetCompanyBankAccountList({
          company_name: this.formdata.provider_name
        })

        if (response.data.res_status_code === '0') {
          const rawData = response.data.res_content.data_list || []
          // 转换数据格式以符合低代码组件要求
          this.bankAccountOptions = rawData.map(item => ({
            key: `${item.company_body} | ${item.open_bank_name}`, // 显示文本
            keyName: item.account_no, // 实际值
            ...item // 保留原始数据
          }))
        } else {
          this.$message.error('获取银行账户失败：' + response.data.res_message)
          this.bankAccountOptions = []
        }
      } catch (error) {
        console.error('获取银行账户出错:', error)
        this.$message.error('获取银行账户出错')
        this.bankAccountOptions = []
      } finally {
        this.bankAccountLoading = false
      }
    },

    // 账户选择变化处理
    handleAccountChange(value) {
      const selectedAccount = this.bankAccountOptions.find(item => item.keyName === value)
      this.selectedBankAccount = selectedAccount
    },

    // 文件变化处理
    handleFileChange(files) {
      this.$set(this.formdata, 'file_list', files)
    },

    // 表单验证
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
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
    }
  }
}
</script>

<style lang='scss' scoped>
.el-input-number {
  /deep/ .el-input__inner {
    text-align: left;
  }
}

.application-amount-container {
  position: relative;
}

.auto-calculated-hint {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.2;
}

.auto-calculated-hint::before {
  content: "💡 ";
  color: #E6A23C;
}
</style>
