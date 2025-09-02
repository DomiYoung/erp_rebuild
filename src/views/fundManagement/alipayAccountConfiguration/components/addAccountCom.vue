<template>
  <div>
    <el-dialog
      v-if="visible"
      :title="`${operationType === 'add' ? '新增' : '编辑'}支付宝账号`"
      :visible.sync="visible"
      :close-on-click-modal="false"
      :append-to-body="true"
      :before-close="resetForm"
      width="500px"
    >
      <el-form
        ref="formData"
        :model="formData"
        :rules="rules"
        label-width="100px"
        label-position="right"
      >
        <el-form-item label="店铺" prop="shop_no">
          <el-select
            v-model="formData.shop_no"
            :remote-method="
              (query) => {
                remoteMethod(query, 'GetShopListForRemote', 'shopList');
              }
            "
            :disabled="operationType === 'edit'"
            filterable
            remote
            clearable
            placeholder="请选择"
            class="filter-item w100"
          >
            <el-option
              v-for="item in shopList"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="主体" prop="company_code">
          <el-select
            v-model="formData.company_code"
            clearable
            class="filter-item w100"
            placeholder="请选择"
            filterable
            @change="companyHandle"
          >
            <el-option v-for="item in companyList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="支付宝账号" prop="user_id">
          <el-input v-model="formData.user_id" class="filter-item" clearable placeholder="请输入" /></el-input>
        </el-form-item>
        <el-form-item label="商户号" prop="mch_id">
          <el-input v-model="formData.mch_id" class="filter-item" clearable placeholder="请输入" /></el-input>
        </el-form-item>
        <el-form-item label="数据来源" prop="platform_type">
          <el-select v-model="formData.platform_type" v-trim class="filter-item w100" clearable placeholder="请选择平台">
            <el-option v-for="item in baseInfo.alipay_platform_type" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="账号属性" prop="account_type">
          <el-select v-model="formData.account_type" v-trim class="filter-item w100" clearable placeholder="请选择平台">
            <el-option v-for="item in baseInfo.account_type" :key="item.value" :label="item.name" :value="+item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="境内境外" prop="is_domestic_bank">
          <el-select v-model="formData.is_domestic_bank" v-trim class="filter-item w100" clearable placeholder="请选择">
            <el-option v-for="item in baseInfo.is_domestic_bank" :key="item.value" :label="item.name" :value="+item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="币种" prop="currency">
          <el-select v-model="formData.currency" v-trim class="filter-item w100" clearable placeholder="请选择">
            <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="resetForm">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitDepartment()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { EexcuteDataSource } from '@/api/system'
import { GetBaseData } from '@/api/common'
import { debounce } from 'lodash'
import {
  GetCompanyList // 远程搜索
} from '@/api/distributionStatement/distributionStatementTableList'
export default {
  name: 'AddAccountCom',
  props: {
    operationType: {
      type: String,
      default: ''
    },
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      formData: {
        shop_no: '',
        company_code: '',
        user_id: '',
        mch_id: '',
        platform_type: '',
        account_type: 0
      },
      submitLoading: false,
      shopList: [],
      baseInfo: {},
      visible: false,
      rules: {
        shop_no: [{ required: true, message: '请选择店铺', trigger: 'change' }],
        company_code: [{ required: true, message: '请选择主体', trigger: 'change' }],
        user_id: [{ required: true, message: '请输入支付宝账号', trigger: 'blur' }],
        platform_type: [{ required: true, message: '请选择数据来源', trigger: 'change' }],
        is_domestic_bank: [{ required: true, message: '请选择境内境外', trigger: 'change' }],
        currency: [{ required: true, message: '请选择币种', trigger: 'change' }]
      },
      companyList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    /**
     * @description: 清空表单
     */
    resetForm() {
      this.$nextTick(() => {
        this.$refs.formData.resetFields()
        this.shopList = []
      })
      this.submitLoading = false
      this.visible = false
    },

    /**
     * @description: 打开弹框，编辑做数据回显 新增时清空表单
     */
    openHandle() {
      this.visible = true
      this.$nextTick(() => {
        if (this.operationType === 'edit') {
          this.formData = this.detailObj
          this.shopList = [{
            strKey: this.formData.shop_name,
            strValue: this.formData.shop_no
          }]
        } else if (this.operationType === 'add') {
          this.$refs['formData'].clearValidate()
          this.$refs['formData'].resetFields()
          this.formData = {
            shop_no: '',
            company_code: '',
            user_id: '',
            mch_id: '',
            platform_type: ''
          }
        }
      })
    },

    /**
     * @description: 初始化下拉数据源
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'alipay_platform_type,account_type,is_domestic_bank,currency'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 主体下拉数据源
      GetCompanyList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 保存必填校验
     */
    submitDepartment() {
      this.$refs['formData'].validate(valid => {
        if (valid) {
          this.submitLoading = true
          this.$emit('submit', this.formData)
        }
      })
    },

    /**
     * @description: 店铺远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethod(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this.shopList = []
      }
    },

    GetGoodsList: debounce(async function(query, codeName, list) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        this.$message({
          type: 'error',
          message: '店铺获取数据异常'
        })
      }
    }, 500),

    /**
       * @description: 获取主体对应name
       */
    companyHandle() {
      if (this.formData.company_code) {
        const obj = this.companyList.find(v => v.code === this.formData.company_code)
        this.formData.company_name = obj.name
      } else {
        this.formData.company_name = ''
      }
    }
  }
}
</script>
