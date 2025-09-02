<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 匹配明细表格组件
 * @FilePath: src/views/finance/LaborCostMultiTab/components/tables/MatchDetailsTable.vue
-->
<template>
  <el-form ref="matchDetailsForm" :model="{ details: data }">
    <el-table
      :data="data"
      border
      show-summary
      :summary-method="getSummaryMethod"
      style="width: 100%; margin-top: 16px;"
    >
      <el-table-column prop="payment_org" label="计提主体" />
      <el-table-column prop="month" label="计提期间" />
      <el-table-column prop="cost_name" label="计提费用类型" />
      <el-table-column prop="provision_amount" label="计提金额 (元)" />
      <el-table-column prop="amount" label="支付匹配金额 (元)">
        <template slot-scope="scope">
          <el-form-item :prop="`details.${scope.$index}.amount`" :rules="amountRules" style="margin-bottom: 0;">
            <el-input-number
              v-model="scope.row.amount"
              :precision="2"
              :step="0.01"
              :min="0"
              size="small"
              placeholder="请输入金额"
              @change="handleAmountChange(scope.$index, scope.row.amount)"
            />
          </el-form-item>
        </template>
      </el-table-column>
    </el-table>
  </el-form>
</template>

<script>
export default {
  name: 'MatchDetailsTable',
  props: {
    data: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      // 金额验证规则
      amountRules: [
        {
          required: true,
          message: '支付匹配金额为必填项',
          trigger: 'blur'
        },
        {
          type: 'number',
          min: 0,
          message: '金额不能为负数',
          trigger: 'blur'
        },
        {
          validator: this.validateAmount,
          trigger: 'blur'
        }
      ]
    }
  },
  methods: {
    /**
     * 处理金额变化
     */
    handleAmountChange(index, value) {
      // 验证当前行的金额
      this.validateRowAmount(index)
      this.$emit('amount-change', { index, value })
    },

    /**
     * 验证金额的自定义规则
     */
    validateAmount(rule, value, callback) {
      if (value === null || value === undefined) {
        callback(new Error('请输入支付匹配金额'))
        return
      }

      if (typeof value !== 'number' || isNaN(value)) {
        callback(new Error('请输入有效的数字'))
        return
      }

      if (value < 0) {
        callback(new Error('金额不能为负数'))
        return
      }

      // 检查小数位数不超过2位
      const decimalPlaces = (value.toString().split('.')[1] || '').length
      if (decimalPlaces > 2) {
        callback(new Error('金额最多保留2位小数'))
        return
      }

      callback()
    },

    /**
     * 验证指定行的金额
     */
    validateRowAmount(index) {
      const row = this.data[index]
      const amount = row && row.amount
      if (amount === null || amount === undefined || amount === '') {
        this.$message.warning(`第${index + 1}行的支付匹配金额为必填项`)
        return false
      }

      if (typeof amount !== 'number' || isNaN(amount) || amount < 0) {
        this.$message.error(`第${index + 1}行的金额格式不正确`)
        return false
      }

      return true
    },

    /**
     * 验证所有行的金额
     */
    validateAllAmounts() {
      let isValid = true
      const errors = []

      this.data.forEach((_, index) => {
        if (!this.validateRowAmount(index)) {
          isValid = false
          errors.push(`第${index + 1}行`)
        }
      })

      if (!isValid) {
        this.$message.error(`以下行的金额填写有误：${errors.join('、')}`)
      }

      return isValid
    },

    /**
     * 表格合计方法
     */
    getSummaryMethod(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }

        const isNumeric = ['provision_amount', 'amount'].includes(column.property)
        if (isNumeric) {
          const values = data.map(item => Number(item[column.property]))
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr)
              return isNaN(value) ? prev : prev + curr
            }, 0).toFixed(2)
          } else {
            sums[index] = 'N/A'
          }
        } else {
          sums[index] = ''
        }
      })

      return sums
    },

    /**
     * 对外暴露的验证方法
     */
    validate() {
      return new Promise((resolve) => {
        this.$refs.matchDetailsForm.validate((valid) => {
          if (valid) {
            // 额外进行业务逻辑验证
            const businessValid = this.validateAllAmounts()
            resolve(businessValid)
          } else {
            resolve(false)
          }
        })
      })
    },

    /**
     * 清除验证状态
     */
    clearValidation() {
      this.$refs.matchDetailsForm.clearValidate()
    }
  }
}
</script>

<style scoped>
/* 表格样式优化 */
.el-table .el-table__footer-wrapper {
  background-color: #f5f7fa;
}

.el-table .el-table__footer-wrapper td {
  font-weight: bold;
  color: #303133;
}

/* 表单验证样式优化 */
.el-form-item {
  margin-bottom: 0;
}

.el-form-item.is-error .el-input-number {
  border-color: #F56C6C;
}

.el-form-item__error {
  position: static;
  margin-top: 2px;
  font-size: 12px;
}

/* 输入框样式 */
.el-input-number {
  width: 100%;
}

.el-input-number .el-input__inner {
  text-align: right;
  padding-right: 50px;
}
</style>
