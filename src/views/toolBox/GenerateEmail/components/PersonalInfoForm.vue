<template>
  <el-card class="form-card" shadow="hover">
    <div slot="header" class="card-header">
      <div class="card-header-icon">
        <i class="el-icon-user"></i>
      </div>
      <div class="card-header-text">
        <span class="card-title">个人信息</span>
      </div>
    </div>
    <el-form :model="localSignature" label-width="80px" class="custom-form">
      <el-form-item label="中文姓名">
        <el-input
          v-model="localSignature.nameChinese"
          placeholder="请输入您的中文姓名"
          prefix-icon="el-icon-user"
          size="medium"
          clearable
          @input="handleInput('nameChinese', $event)"
        />
      </el-form-item>
      <el-form-item label="英文姓名">
        <el-input
          v-model="localSignature.nameEnglish"
          placeholder="请输入您的英文姓名，如：DomiYoung"
          prefix-icon="el-icon-user"
          size="medium"
          clearable
          @input="handleInput('nameEnglish', $event)"
        />
      </el-form-item>
      <el-form-item label="中文职位">
        <el-input
          v-model="localSignature.titleChinese"
          type="textarea"
          placeholder="请输入您的中文职位名称，如：信息技术中心 / 前端工程师"
          :rows="2"
          resize="none"
          size="medium"
          clearable
          @input="handleInput('titleChinese', $event)"
        />
      </el-form-item>
      <el-form-item label="英文职位">
        <el-input
          v-model="localSignature.titleEnglish"
          type="textarea"
          placeholder="请输入您的英文职位名称，如：IT Center"
          :rows="2"
          resize="none"
          size="medium"
          clearable
          @input="handleInput('titleEnglish', $event)"
        />
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script>
export default {
  name: 'PersonalInfoForm',
  props: {
    signature: {
      type: Object,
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
