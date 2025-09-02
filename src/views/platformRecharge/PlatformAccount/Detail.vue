<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/platformRecharge/PlatformAccountModule"
      @getDocumentByIdData="getDocumentByIdData">
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" :disabled="flagType === 3" label-width="110px" class="form">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="平台账户编号" prop="plateform_account_no">
                <el-input v-model.trim="formdata.plateform_account_no" disabled clearable placeholder="待生成"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="状态" prop="status">
                <el-select
                  v-model="formdata.status"
                  filterable
                  clearable
                  disabled
                  placeholder="待生成"
                  style="width:100%"
                  class="filter-item"
                >
                  <el-option v-for="item in baseInfo.celeb_plateform_recharge_status" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="系统账户" prop="system_account_no">
                <ChooseSystemAccount :nc-id="formdata.system_account_no" :is-check-link="false" :nc-name="formdata.system_account_name" type-com="PlatformAccount" @select="selectHandle"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="投放工具" prop="tool_name">
                <el-input v-model.trim="formdata.tool_name" disabled clearable placeholder="关联系统账户"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="供应商" prop="provider_name">
                <el-input v-model.trim="formdata.provider_name" disabled clearable placeholder="关联系统账户" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="品牌" prop="brand_name">
                <el-input v-model.trim="formdata.brand_name" disabled clearable placeholder="关联系统账户"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="平台账户id" prop="plateform_account_id">
                <el-input v-model.trim="formdata.plateform_account_id" clearable placeholder="请输入"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="平台账户名" prop="plateform_account_name">
                <el-input v-model.trim="formdata.plateform_account_name" clearable placeholder="请输入"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item :rules="(formdata.account_type === '3' && formdata.brand_code !== 'B3675') ? rules.spu_no : [{required: false}]" label="相关SPU" prop="spu_no">
                <SpuChooseModule :nc-id.sync="formdata.spu_no" :nc-name.sync="formdata.spu_name" :brand-name.sync="formdata.brand_name" :brand-code.sync="formdata.brand_code" @select="selectSpuHandle"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="投放形式" prop="put_type">
                <el-select
                  v-model="formdata.put_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width:100%"
                >
                  <el-option v-for="item in baseInfo.celeb_plateform_recharge_put_type" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="平台账户余额" prop="balance">
                <el-input v-model.trim="formdata.balance" disabled clearable placeholder="待生成"/>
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
import waves from '@/directive/waves' // Waves directive
import { GetBaseData } from '@/api/common'
import ChooseSystemAccount from '../component/ChooseSystemAccount' // 管理系统账户
import SpuChooseModule from './components/SpuChooseModule' // 关联spu
export default {
  name: 'PlatformAccountDetail',
  components: {
    CommonPage,
    ChooseSystemAccount,
    SpuChooseModule
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {},
      rules: {
        system_account_no: [{ required: true, message: '请选择系统账户', trigger: ['blur', 'change'] }],
        plateform_account_id: [{ required: true, message: '请输入平台账户id', trigger: ['blur', 'change'] }],
        plateform_account_name: [{ required: true, message: '请输入平台账户名', trigger: ['blur', 'change'] }],
        spu_no: [{ required: true, message: '请选择相关SPU', trigger: ['blur', 'change'] }],
        put_type: [{ required: true, message: '请选择投放形式', trigger: ['blur', 'change'] }]
      },
      docModel: 'PlatformAccountModule',
      flagType: +this.$route.query.type,
      baseInfo: {}
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    /**
    * @description: 下拉数据
    * @param {type}
    * @return {type}
    */
    getInfo() {
      GetBaseData({
        codetypes: 'celeb_plateform_recharge_put_type,celeb_plateform_recharge_status'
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
    },

    /**
    * @description: spu选择
    * @param {type}
    * @return {type}
    */
    selectSpuHandle(val) {
      const { spu_no, spu_name } = val
      this.$set(this.formdata, 'spu_no', spu_no)
      this.$set(this.formdata, 'spu_name', spu_name)
    },

    /**
    * @description: 系统平台选择
    * @param {type}
    * @return {type}
    */
    selectHandle(val) {
      const { system_account_name, system_account_no, account_type, brand_name, brand_code, provider_name, tool_name, provider_no, tool_no } = val
      this.$set(this.formdata, 'system_account_no', system_account_no)
      this.$set(this.formdata, 'system_account_name', system_account_name)
      this.$set(this.formdata, 'brand_name', brand_name)
      this.$set(this.formdata, 'brand_code', brand_code)
      this.$set(this.formdata, 'provider_name', provider_name)
      this.$set(this.formdata, 'tool_name', tool_name)
      this.$set(this.formdata, 'tool_no', tool_no)
      this.$set(this.formdata, 'provider_no', provider_no)
      this.$set(this.formdata, 'account_type', account_type)
      this.$set(this.formdata, 'spu_no', '')
      this.$set(this.formdata, 'spu_name', '')
    },

    /**
    * @description: 详情接口数据
    * @param {type}
    * @return {type}
    */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
      }
    },

    /**
    * @description: 表格验证
    * @param {*}
    * @return {*}
    */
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
