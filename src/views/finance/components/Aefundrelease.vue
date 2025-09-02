<template>
  <div style="margin-top:20px;">
    <el-form ref="formdata" :model="formdata" :rules="rules" class="lookDetailActive" label-position="right" label-width="100px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="收款公司" prop="receivables_company">
            <el-select :disabled="flag > 1" v-trim v-model="formdata.receivables_company" style="width:100%;" placeholder="收款公司" @change="getUsBankByReceivables($event,true)">
              <el-option v-for="item in collectionCompanyList" :key="item.code" :label="item.name" :value="item.code"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收款账户" prop="receivables_bank_no">
            <el-select :disabled="flag > 1" v-trim v-model="formdata.receivables_bank_no" style="width:100%;" placeholder="收款账户">
              <el-option v-for="item in collectionAccountList" :key="item.code" :label="item.name" :value="item.code"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="打款日期" prop="receivables_time">
            <el-date-picker :picker-options="pickerOptions0" :disabled="flag === 3" v-trim v-model="formdata.receivables_time" value-format="yyyy-MM-dd HH:mm:ss" style="width:100%;" type="datetime" placeholder="打款日期"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="打款人" prop="payer">
            <el-input :disabled="flag === 3" v-trim v-model="formdata.payer" placeholder="打款人" style="width:100%;" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="打款账户" prop="payer_no">
            <el-input :disabled="flag === 3" v-trim v-model="formdata.payer_no" placeholder="打款账户" style="width:100%;" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="币种" prop="currency_code">
            <el-select :disabled="flag === 3" v-trim v-model="formdata.currency_code" style="width:100%;" clearable placeholder="币种">
              <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="收款金额" prop="amount">
            <el-input :disabled="flag === 3" v-trim v-model="formdata.amount" placeholder="收款金额" style="width:100%;" clearable @keyup.native="handleKeyUp($event)" @change="handleClacChange" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="手续费" prop="service_fee">
            <el-input :disabled="flag === 3" v-trim v-model="formdata.service_fee" placeholder="手续费" style="width:100%;" clearable @keyup.native="handleKeyUp($event)" @change="handleClacChange" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="打款金额" prop="pay_amount">
            <el-input v-trim v-model="formdata.pay_amount" disabled placeholder="打款金额" style="width:100%;" clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="16">
          <el-form-item label="支付流水号" prop="receipts_order_no">
            <el-input :disabled="flag === 3" v-trim v-model="formdata.receipts_order_no" placeholder="支付流水号" style="width:100%;" clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="打款备注" prop="remark">
            <el-input :disabled="flag === 3" v-trim v-model="formdata.remark" placeholder="打款备注" style="width:100%;" clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="flag != 1">
        <el-col :span="8">
          <el-form-item label="建单人" prop="create_user">
            <el-input v-trim v-model="formdata.create_user" disabled placeholder="建单人" style="width:100%;" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="建单日期" prop="create_time">
            <el-date-picker v-trim v-model="formdata.create_time" disabled style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="建单日期"/>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-row>
      <el-col :span="24" class="flex_end_center">
        <el-button v-if="flag != 3" @click="handleCencel">取消</el-button>
        <el-button v-if="flag == 3 && (formdata.remit_claim_status_code==='noclaim'||formdata.remit_claim_status_code==='ready')" type="danger" @click="handleDeleteAe">删除</el-button>
        <el-button v-if="flag == 3 && (formdata.remit_claim_status_code==='noclaim'||formdata.remit_claim_status_code==='ready')" type="primary" @click="handleGoEditAe">去修改</el-button>
        <el-button v-if="flag == 3&&order_type=='0'" type="primary" @click="handleGoClaimAe">去认领</el-button>
        <el-button v-if="flag != 3" :loading="btnLoading" type="primary" @click="handleSure">保存</el-button>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { ChangeFinancePublishStatus } from '@/api/finance'
import { GetBaseDataByCodetype } from '@/api/common'
import { parseTime } from '@/utils/index'
import {
  GetUsCompanyByReceivables, // 收款公司
  GetUsBankByReceivables, // 根据收款公司请求收款账号
  AddReceivablesInfoFromFinanceV2 // 保存接口
} from '@/api/finance'
export default {
  name: 'Aefundrelease',
  props: {
    id: {
      type: Number
    },
    flag: {
      type: Number,
      default: 1 // 1 代表新增，2代表编辑，3代表查看
    },
    objData: {
      type: Object,
      default: function() {
        return {}
      }
    },
    order_type: {
      type: String,
      default: '1'
    }

  },
  data() {
    return {
      pickerOptions0: {
        disabledDate(time) {
          return time.getTime() > Date.now()// 如果没有后面的-8.64e7就是不可以选择今天的
        }
      },
      title: '新增资金认领',
      formdata: {
        receivables_bank_no: ''
      },
      rules: {
        receivables_company: [{ required: true, message: '请选择收款公司', trigger: 'change' }], // 收款公司
        receivables_bank_no: [{ required: true, message: '请选择收款账户', trigger: 'change' }], // 收款账户
        receivables_time: [{ required: true, message: '请选择打款日期', trigger: 'change' }], // 打款日期
        payer: [{ required: true, message: '请输入打款人', trigger: 'change' }], // 打款人
        payer_no: [{ required: true, message: '请输入打款账户', trigger: 'change' }], // 打款账户
        currency_code: [{ required: true, message: '请选择币种', trigger: 'change' }], // 币种
        amount: [{ required: true, message: '请输入收款金额', trigger: 'blur' }], // 收款金额
        service_fee: [{ required: true, message: '请输入手续费', trigger: 'blur' }], // 手续费
        receipts_order_no: [{ required: true, message: '请输入支付流水号', trigger: 'change' }] // 支付流水号
      },
      collectionCompanyList: [], // 收款公司
      collectionAccountList: [], // 收款账户
      currencyList: [], // 币种
      btnLoading: false
    }
  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (this.flag != 1) {
          if (newValue.finance_detail) {
            this.$set(this, 'formdata', newValue.finance_detail)
            this.$set(this.formdata, 'receivables_time', parseTime(newValue.finance_detail.receivables_time, '{y}-{m}-{d} {h}:{i}:{s}'))
            // 计算打款金额
            this.handleClacChange()
          }
        } else {
          this.$set(this, 'formdata', newValue)
          this.$nextTick(() => {
            this.$refs['formdata'].clearValidate()
          })
        }
      },
      deep: true,
      immediate: true
    },
    order_type: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          this.getUsCompanyByReceivables()
          if (this.flag != 1) {
            this.getUsBankByReceivables() // 请求收款账号
          } else {
            this.collectionAccountList = []
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    parseTime,
    getInfo() {
      // 公用请求接口
      this.requestCommon('currency', 'currencyList') // 币种
    },
    // 创建请求option
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then(res => {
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
    // 根据业务类型获取收款公司
    getUsCompanyByReceivables() {
      GetUsCompanyByReceivables({ type: this.order_type }).then(res => {
        if (res.data.res_status_code == 0) {
          this.collectionCompanyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 根据收款公司请求收款账号
    getUsBankByReceivables(type) {
      // 当收款公司改变时，清空收款账号
      if (type) {
        this.formdata.receivables_bank_no = ''
      }
      GetUsBankByReceivables({
        type: this.order_type,
        code: this.formdata.receivables_company
      }).then(res => {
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
    // 关闭弹出框
    handleCencel() {
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
      this.$emit('handleCloseByAefund', 2) // 代表需要更新列表，2直接关闭
    },
    // 删除
    handleDeleteAe() {
      this.$confirm('确定删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        ChangeFinancePublishStatus({
          id: this.id,
          action_name: 'delete'
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            // 关闭弹框
            this.$emit('handleCheckAEClose')
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    // 去修改
    handleGoEditAe() {
      this.$emit('handleGoEditAe')// 去修改
    },
    // 去认领
    handleGoClaimAe() {
      this.$emit('handleGoClaimAe')// 去修改
    },
    // 保存
    handleSure() {
      // 区分新增还是编辑
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          formdata.id = this.id
          const collectionAccountList = this.collectionAccountList
          collectionAccountList.forEach(item => {
            if (item.code == formdata.receivables_bank_no) {
              formdata.receivables_bank = item.name
            }
          })
          this.btnLoading = true
          AddReceivablesInfoFromFinanceV2(formdata).then(res => {
            this.btnLoading = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.$emit('handleCloseByAefund', 1)
              // 保存之后清空新增的数据
              this.formdata = {
                receivables_bank_no: ''
              }
              this.$nextTick(() => {
                this.$refs['formdata'].clearValidate()
              })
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
    // 计算打款金额，根据收款金额+手续费得出
    handleClacChange() {
      const amount = Number(this.formdata.amount)
      const service_fee = Number(this.formdata.service_fee)
      if (!isNaN(amount) && !isNaN(service_fee)) {
        const pay_amount = this.accAdd(amount, service_fee)
        this.$set(this.formdata, 'pay_amount', pay_amount.toFixed(2))
      }
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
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
      // return (num1*m+num2*m)/m;
      return Math.round(num1 * m + num2 * m) / m
    }
  }
}
</script>

<style scoped>
.lookDetailActive >>> .el-input.is-disabled .el-input__inner {
  color: #606266;
}
</style>
