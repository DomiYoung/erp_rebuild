<!--
 * @Description: 低代码银行账户选择组件
 * @Author: AI Assistant  
 * @Date: 2025-01-10
-->
<template>
  <div class="form-bank-account-select">
    <el-select
      v-model="selectedValue"
      :disabled="disabled"
      :loading="loading"
      clearable
      filterable
      remote
      :remote-method="handleRemoteMethod"
      :placeholder="placeholder"
      :style="componentStyle"
      :class="componentClass"
      @change="handleChange"
      @visible-change="handleVisibleChange"
    >
      <el-option
        v-for="item in options"
        :key="item.account_no"
        :label="item.account_no + ' - ' + item.company_body"
        :value="item.account_no"
      >
        <div class="bank-account-option">
          <div class="account-no">{{ item.account_no }}</div>
          <div class="account-info">{{ item.company_body }} | {{ item.open_bank_name }}</div>
        </div>
      </el-option>
    </el-select>
  </div>
</template>

<script>
import { GetCompanyBankAccountList } from '@/api/finance/InternalTransaction'

export default {
  name: 'FormBankAccountSelect',
  inject: ['vo_info'],
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    placeholder: {
      type: String,
      default: '请选择收款账号'
    },
    componentStyle: {
      type: [String, Object],
      default: () => ({ width: '100%' })
    },
    componentClass: {
      type: [String, Array],
      default: ''
    },
    // 公司名称字段键
    companyFieldKey: {
      type: String,
      default: 'company_name'
    }
  },
  data() {
    return {
      selectedValue: this.value,
      options: [],
      allOptions: [],
      loading: false
    }
  },
  watch: {
    value(newVal) {
      this.selectedValue = newVal
    },
    selectedValue(newVal) {
      this.$emit('input', newVal)
    },
    // 监听公司名称变化，重新获取账户列表
    'vo_info': {
      handler(newVal, oldVal) {
        if (newVal && oldVal) {
          const newCompanyName = newVal[this.companyFieldKey]
          const oldCompanyName = oldVal[this.companyFieldKey]
          if (newCompanyName !== oldCompanyName) {
            this.getBankAccountList()
          }
        }
      },
      deep: true
    }
  },
  mounted() {
    this.getBankAccountList()
  },
  methods: {
    handleChange(value) {
      this.selectedValue = value
      this.$emit('change', value)
      
      // 触发选中账户的详细信息
      const selectedAccount = this.options.find(item => item.account_no === value)
      this.$emit('account-selected', selectedAccount)
    },
    handleVisibleChange(visible) {
      if (visible && this.options.length === 0) {
        this.getBankAccountList()
      }
    },
    handleRemoteMethod(query) {
      // 远程搜索暂时使用本地过滤
      if (query) {
        this.options = this.allOptions.filter(item => 
          item.account_no.toLowerCase().includes(query.toLowerCase()) ||
          item.company_body.toLowerCase().includes(query.toLowerCase())
        )
      } else {
        this.options = this.allOptions.slice()
      }
    },
    // 获取银行账户列表
    async getBankAccountList() {
      if (!this.vo_info || !this.vo_info[this.companyFieldKey]) {
        this.options = []
        return
      }
      
      this.loading = true
      try {
        const response = await GetCompanyBankAccountList({
          [this.companyFieldKey]: this.vo_info[this.companyFieldKey]
        })
        
        if (response.data.res_status_code === '0') {
          this.options = response.data.res_content.data_list || []
          this.allOptions = this.options.slice() // 保存所有选项用于本地搜索
        } else {
          this.$message.error('获取银行账户失败：' + response.data.res_message)
          this.options = []
        }
      } catch (error) {
        console.error('获取银行账户出错:', error)
        this.$message.error('获取银行账户出错')
        this.options = []
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.form-bank-account-select {
  .bank-account-option {
    .account-no {
      font-weight: bold;
      margin-bottom: 2px;
    }
    
    .account-info {
      color: #999;
      font-size: 12px;
    }
  }
}
</style> 