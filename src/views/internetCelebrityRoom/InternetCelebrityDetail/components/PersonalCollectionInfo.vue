<template>
  <!-- 个人收款信息 -->
  <div :loading="listLoading">
    <el-dialog
      :title="operateType == 0 ? '添加个人收款信息' : '编辑个人收款信息'"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="10vh"
      width="30%"
    >
      <el-form
        ref="formPaper"
        :rules="rules"
        :model="formPaper"
        :label-width="isOverseas ? '150px' : '100px'"
        label-position="right"
      >
        <el-form-item label="收款方式" prop="receivales_type">
          <el-select
            v-trim
            v-model="formPaper.receivales_type"
            class="w100"
            clearable
            filterable
            placeholder="请选择收款方式"
            @change="receivalesTypeChange"
          >
            <el-option
              v-for="item in baseInfo['celeb_payment_type']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="收款人姓名" prop="real_name">
          <el-input
            v-trim
            v-model="formPaper.real_name"
           :disabled="+operateType === 1 && !isOverseas"
            placeholder="请输入收款人姓名"
            clearable
          />
        </el-form-item>
        <!-- isOverseas = true 海外 正则校验 -->
        <el-form-item v-if="isOverseas" label="SSN/EIN" prop="id_code" :rules="[]">
          <el-input
            v-trim
            v-model="formPaper.id_code"
            placeholder="请输入SSN/EIN"
            @blur="validateInputField"
            clearable
          />
        </el-form-item>
        <!-- isOverseas = false 大陆 -->
        <el-form-item v-else label="身份证号" prop="id_code" :rules="rules.id_code">
          <el-input
            v-trim
            v-model="formPaper.id_code"
            :disabled="+operateType === 1"
            placeholder="请输入身份证号"
            clearable
          />
        </el-form-item>
        <!-- 手机号和邮箱二者必填其一 -->
        <el-form-item label="手机号" prop="tel" :rules="formPaper.email && isOverseas ? [] : rules.tel">
          <el-input
            v-trim
            v-model="formPaper.tel"
            placeholder="请输入手机号"
            clearable
          />
        </el-form-item>
        <el-form-item label="邮箱" prop="email" :rules="formPaper.tel ? [] : isOverseas ? rules.email : []">
          <el-input
            v-trim
            v-model="formPaper.email"
            placeholder="请输入邮箱"
            clearable
          />
        </el-form-item>
        <el-form-item label="币种" prop="currency">
          <el-select
            v-trim
            v-model="formPaper.currency"
            class="w100"
            clearable
            filterable
            placeholder="请选择币种"
          >
            <el-option
              v-for="item in baseInfo['currency']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item  :label="formPaper.receivales_type === '30' ? 'Account Number' : '收款账户'" prop="account">
          <el-input
            v-trim
            v-model="formPaper.account"
            :placeholder="`请输入${formPaper.receivales_type === '30'? 'Account Number' : '收款账户'}`"
            clearable
          />
        </el-form-item>
        <el-form-item v-if="formPaper.receivales_type === '30'" label="Bank Name" prop="bank_name">
          <el-input
            v-trim
            v-model="formPaper.bank_name"
            placeholder="请输入Bank Name"
            clearable
          />
        </el-form-item>
        <el-form-item v-if="['10','30'].includes(formPaper.receivales_type)" :label="formPaper.receivales_type === '30' ? 'Routing Number' : '开户行'" prop="account_bank" >
          <el-input
            v-trim
            v-model="formPaper.account_bank"
            :placeholder="`请输入${formPaper.receivales_type === '30'? 'Routing Number' : '开户行'}`"
            clearable
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button
          :loading="btnLoading"
          type="primary"
          @click="submitSave()"
        >保存</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetCelebrityReceivablesInfo,
  SaveCelebrityReceivables
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import { GetBaseData } from '@/api/common'
export default {
  name: 'PersonalCollectionInfo',
  components: {},
  props: {
    celebrityId: {
      type: Number || String,
      default: 0
    }
  },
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
    const validateId = (rule, value, callback) => {
      const mainlandReg = /(^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$)|(^[1-9]\d{5}\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{2}$)/g; // 大陆身份证正则
      const hongkongReg = /^[A-Z]{1,2}\d{6}\([\dA]\)$/; // 香港身份证正则
      const macauReg = /^[1|5|7]\d{6}\(\d\)$/; // 澳门身份证正则
      const taiwanReg = /^[A-Z][0-9]{9}$/; // 台湾身份证正则

      if (!value) {
        callback(new Error('请输入身份证号'));
      } else if (
        !(
          mainlandReg.test(value) ||
          hongkongReg.test(value) ||
          macauReg.test(value) ||
          taiwanReg.test(value)
        )
      ) {
        callback(new Error('请输入正确的身份证号'));
      } else {
        callback();
      }
    };
    return {
      dialogFormVisible: false,
      baseInfo: {},
      formPaper: {},
      btnLoading: false,
      operateType: 0, // 0 添加个人收款信息, 1编辑个人收款信息
      listLoading: false,
      isOverseas: false,
      rules: {
        receivales_type: [{ required: true, message: '请选择收款方式', trigger: 'change' }],
        real_name: [{ required: true, message: '请输入收款人姓名', trigger: 'change' }],
        id_code: [{ required: true, validator: validateId, trigger: 'change' }],
        tel: [{ required: true, validator: validatePhone, trigger: 'change' }],
        email: [{ required: true, message: '请输入邮箱', trigger: 'change' }],
        account: [{ required: true, message: '请输入收款账号(Account Number)', trigger: 'change' }],
        account_bank: [{ required: true, message: '请输入开户行(Routing Number)', trigger: 'change' }],
        bank_name: [{ required: true, message: '请输入Bank Name', trigger: 'change' }]

      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
      await GetBaseData({
        codetypes: 'celeb_payment_type,currency'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 输入时校验
    validateInput() {
      const ssnPattern = /^[0-9]{3}-[0-9]{2}-[0-9]{4}$/;  // SSN 格式：XXX-XX-XXXX
      const einPattern = /^[0-9]{2}-[0-9]{7}$/;  // EIN 格式：XX-XXXXXXX

      // 清空错误信息
      this.errorMessage = '';

      // 校验输入是否符合SSN或EIN格式
      if (this.formPaper.id_code) {
        if (this.formPaper.id_code.match(ssnPattern) || this.formPaper.id_code.match(einPattern)) {
          this.errorMessage = '';  // 格式正确，清除错误信息
        } else {
          this.errorMessage = '请输入正确的SSN或EIN格式';  // 格式不正确，显示错误信息
        }
      }
    },
    handleDiaOpen(operateObj, operateType) {
      this.$set(this, 'operateType', operateType)
      this.dialogFormVisible = true
      if (+operateType === 0) {
        const formPaper = {
          receivales_type: '',
          real_name: '',
          id_code: '',
          tel: '',
          account: '',
          account_bank: '',
          currency: ''
        }
        this.$set(this, 'formPaper', formPaper)
        this.$nextTick(() => {
          this.$refs['formPaper'].clearValidate()
        })
      } else {
        this.$nextTick(() => {
          this.getFormData(operateObj)
        })
      }
    },
    getFormData(val) {
      this.listLoading = true
      GetCelebrityReceivablesInfo({
        ...val
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          const formPaper = response.data.res_content
          this.$set(this, 'formPaper', formPaper)
          this.isOverseas = this.baseInfo['celeb_payment_type'].find(item => item.value === formPaper.receivales_type).style_label === '海外'
          this.$nextTick(() => {
            this.$refs['formPaper'].clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitSave() {
      this.$refs['formPaper'].validate(valid => {
        if (valid) {
          const obj = Object.assign(this.formPaper, {
            celebrity_id: this.celebrityId
          })
          this.btnLoading = true
          SaveCelebrityReceivables(obj).then(response => {
            this.btnLoading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.$parent.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },

    // 收款方式改变
    receivalesTypeChange(val) {
      // 根据val在baseInfo['celeb_payment_type']中判断对应的style_label=海外 则isOverseas = true
      this.isOverseas = this.baseInfo['celeb_payment_type'].find(item => item.value === val).style_label === '海外'
    },

    // 校验身份证号
    validateInputField() {
      const isValid = this.validateInput(this.formPaper.id_code);
      if (!isValid) {
        this.$message.error('请输入正确的SSN(xxx-xx-xxxx)或EIN(xx-xxxxxxx)格式');
        this.formPaper.id_code = ''
      }
    },

    validateInput(value) {
      const ssnPattern = /^\d{3}-\d{2}-\d{4}$/; // SSN pattern
      const einPattern = /^\d{2}-\d{7}$/; // EIN pattern

      // Check if the input matches either SSN or EIN
      return ssnPattern.test(value) || einPattern.test(value);
    }
  }
}
</script>

<style lang="scss" scoped></style>
