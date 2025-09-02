<template>
  <el-card class="form-card" shadow="hover">
    <div slot="header" class="card-header">
      <div class="card-header-icon">
        <i class="el-icon-phone"></i>
      </div>
      <div class="card-header-text">
        <span class="card-title">联系方式</span>
      </div>
    </div>
    <el-form :model="localSignature" label-width="100px" class="custom-form">
      <el-form-item label="电话号码">
        <el-input
          v-model="localSignature.phoneNumber"
          placeholder="请输入您的手机或固话号码，如：13916782506"
          prefix-icon="el-icon-mobile-phone"
          size="medium"
          clearable
          @input="handleInput('phoneNumber', $event)"
        >
          <el-select slot="prepend" :value="localSignature.phoneCode" style="width: 120px;" placeholder="区号" @change="handleInput('phoneCode', $event)">
            <el-option
              v-for="option in phoneCodeOptions"
              :key="option.code"
              :label="`${option.code} ${option.country}`"
              :value="option.code"
            />
          </el-select>
        </el-input>
      </el-form-item>
      <el-form-item label="公司网址">
        <el-input
          v-model="localSignature.website"
          placeholder="请输入公司官方网址，如：www.shjinjia.com.cn"
          prefix-icon="el-icon-link"
          size="medium"
          clearable
          @input="handleInput('website', $event)"
        />
      </el-form-item>
      <el-form-item label="邮箱地址">
        <el-input v-model="localSignature.emailUser" placeholder="请输入邮箱用户名，如：yangtao" prefix-icon="el-icon-message" size="medium" clearable @input="handleInput('emailUser', $event)">
          <el-select slot="append" :value="localSignature.emailDomain" style="width: 120px;" placeholder="选择域名" @change="handleInput('emailDomain', $event)">
            <el-option
              v-for="domain in domainOptions"
              :key="domain"
              :label="domain"
              :value="domain"
            />
          </el-select>
        </el-input>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script>
export default {
  name: 'ContactForm',
  props: {
    signature: {
      type: Object,
      required: true
    },
    phoneCodeOptions: {
      type: Array,
      required: true
    },
    domainOptions: {
      type: Array,
      required: true
    }
  },
  computed: {
    localSignature: {
      get() {
        return this.signature
      },
      set(value) {
        this.$emit('update:signature', value)
      }
    }
  },
  methods: {
    handleInput(field, value) {
      const updatedSignature = { ...this.signature, [field]: value }
      this.$emit('update:signature', updatedSignature)
    }
  }
}
</script>
