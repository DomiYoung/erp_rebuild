<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogVisible"
    :close-on-click-modal="false"
    :append-to-body="true"
    width="25%"
  >
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="100px"
      label-position="right"
    >
      <el-form-item label="联系人姓名" prop="contacts_name">
        <el-input v-model="form.contacts_name" v-trim placeholder="请输入联系人姓名" />
      </el-form-item>
      <el-form-item label="性别" prop="contacts_sex">
        <el-select
          v-model="form.contacts_sex"
          clearable
          filterable
          style="width: 100%;"
          placeholder="性别"
          class="filter-item"
        >
          <el-option
            v-for="item in baseInfo['sex']"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="联系人电话" prop="contacts_phone">
        <el-input v-model="form.contacts_phone" v-trim placeholder="请输入联系人电话" />
      </el-form-item>
      <el-form-item label="单位名称" prop="contacts_unit_name">
        <el-input v-model="form.contacts_unit_name" v-trim placeholder="请输入单位名称" />
      </el-form-item>
      <el-form-item label="职务" prop="contacts_post">
        <el-input v-model="form.contacts_post" v-trim placeholder="请输入职务" />
      </el-form-item>
      <el-form-item label="微信" prop="wechat_no">
        <el-input v-model="form.wechat_no" v-trim placeholder="请输入微信" />
      </el-form-item>
      <el-form-item label="QQ" prop="contacts_qq">
        <el-input v-model="form.contacts_qq" v-trim placeholder="请输入QQ" />
      </el-form-item>
      <el-form-item label="电子邮箱" prop="contacts_email">
        <el-input v-model="form.contacts_email" v-trim placeholder="请输入电子邮箱" />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="submitForm">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { GetBaseDataInt } from '@/api/common'
export default {
  name: 'SellerContactDialog',
  data() {
    var validatePhone = (rule, value, callback) => {
      const reg = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/
      if (!value) {
        callback(new Error('请输入手机号'))
      } else if (!reg.test(value) && !this.isOverseas) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    var validateEmail = (rule, value, callback) => {
      if (value) {
        const reg = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/g
        if (!reg.test(value)) {
          callback(new Error('请输入正确的邮箱号'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    return {
      dialogVisible: false,
      form: {
        contacts_name: '',
        contacts_sex: '',
        contacts_phone: '',
        contacts_unit_name: '',
        contacts_post: '',
        wechat_no: '',
        contacts_qq: '',
        contacts_email: ''
      },
      baseInfo: {},
      title: '',
      rules: {
        contacts_name: [
          { required: true, message: '请输入联系人姓名', trigger: 'blur' }
        ],
        contacts_phone: [{ required: true, validator: validatePhone, trigger: 'change' }],
        contacts_email: [{ required: false, validator: validateEmail, trigger: 'blur' }]
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    // 获取基础数据
    async getInfo() {
      await GetBaseDataInt({
        codetypes:
          'sex'
      }).then((response) => {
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
    handleOpen(type, row) {
      this.dialogVisible = true
      this.title = type === 'add' ? '添加联系人' : '编辑联系人'
      if (type === 'add') {
        this.form = {
          contacts_name: '',
          contacts_sex: '',
          contacts_phone: '',
          contacts_unit_name: '',
          contacts_post: '',
          wechat_no: '',
          contacts_qq: '',
          contacts_email: ''
        }
      } else if (type === 'edit' && row) {
        this.form = { ...row }
      }
    },
    submitForm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.$emit('submit', { ...this.form })
          this.dialogVisible = false
        }
      })
    }
  }
}
</script>
