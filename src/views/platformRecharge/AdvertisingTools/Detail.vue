<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/platformRecharge/AdvertisingToolsModule"
      @getDocumentByIdData="getDocumentByIdData">
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" :disabled="flagType === 3" label-width="110px" class="form">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="投放工具编码" prop="tool_no">
                <el-input v-model.trim="formdata.tool_no" disabled clearable placeholder="待生成"/>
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
            <el-col :span="6">
              <el-form-item label="投放工具名称" prop="tool_name">
                <el-input v-model.trim="formdata.tool_name" clearable placeholder="待生成"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="账户类型" prop="account_type">
                <el-select
                  v-model="formdata.account_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width:100%"
                >
                  <el-option v-for="item in baseInfo.celeb_plateform_recharge_account_type" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="关联费用类型" prop="cost_code">
                <ChooseMold :nc-id="formdata.cost_code" :nc-name="formdata.cost_type_name" @select="selectHandle"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="费用分类" prop="cost_type">
                <el-input v-model.trim="formdata.cost_type" disabled clearable placeholder="关联费用分类" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input v-model.trim="formdata.remark" clearable placeholder="备注"/>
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
import ChooseMold from './components/ChooseMold' // 客商
export default {
  name: 'Detail',
  components: {
    CommonPage,
    ChooseMold
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {},
      rules: {
        account_type: [{ required: true, message: '请选择账户类型', trigger: ['blur', 'change'] }],
        cost_code: [{ required: true, message: '请选择关联费用类型', trigger: ['blur', 'change'] }],
        tool_name: [{ required: true, message: '请输入投放工具名称', trigger: ['blur', 'change'] }]
      },
      docModel: 'AdvertisingToolsModule',
      flagType: +this.$route.query.type,
      baseInfo: {},
      list: []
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
        codetypes: 'celeb_plateform_recharge_account_type,celeb_plateform_recharge_status,currency'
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
   * @description: 客商选择
   * @param {type}
   * @return {type}
   */
    selectHandle(data) {
      const { cost_code, cost_type_name, cost_type } = data
      this.$set(this.formdata, 'cost_code', cost_code)
      this.$set(this.formdata, 'cost_type_name', cost_type_name)
      this.$set(this.formdata, 'cost_type', cost_type)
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
