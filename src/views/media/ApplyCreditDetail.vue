<!--
 * @Descripttion: 广告商授信详情
 * @Author: etong
 * @Date: 2022-03-23 17:10:26
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-06-04 14:55:03
-->
<template>
  <div v-loading="loading">
    <!-- :slot-del-ids="[1,2]" -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      module-prop="hr"
      doc-model-prop="VendorCreditList"
      custom-back-path="/hr/commonList/advertising/VendorCreditList"
      @getDocumentByIdData="getDocumentByIdData"
      @handleInitCb="handleInitCb"
    >
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="80px">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="客商" prop="customer_name">
                <ChooseMain :nc-id.sync="formdata.biz_customer_id" :is-can-edit="false" :nc-name.sync="formdata.name" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="授信模式" prop="credit_type">
                <el-select v-trim v-model="formdata.credit_type" :disabled="flagType==3" clearable filterable placeholder="授信模式" class="w100" @change="handleChangeCreditType($event)">
                  <el-option v-for="item in baseInfoInt.credit_type" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item v-if="formdata.credit_type==2" class="rateData2" label="授信时长" prop="credit_month">
                <el-input-number v-trim v-model="formdata.credit_month" :disabled="flagType==3" :precision="0" :controls="false" :min="1" placeholder="授信时长" style="width:90%" clearable class="inputRate text-left" />
                <span class="rateAppend">月</span>
              </el-form-item>
              <el-form-item v-else label="授信金额" prop="credit_amount">
                <el-input-number v-trim v-model="formdata.credit_amount" :disabled="flagType==3" :precision="2" :controls="false" :min="0.01" placeholder="授信金额" clearable class="w100 text-left" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="截止日期" prop="end_time">
                <el-date-picker v-trim v-model="formdata.end_time" :picker-options="pickerOptions" :disabled="flagType==3" clearable type="date" placeholder="截止日期" format="yyyy-MM-dd" value-format="yyyy-MM-dd 23:59:59"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="申请理由" prop="remark">
                <el-input v-trim v-model="formdata.remark" :rows="3" :disabled="flagType==3" type="textarea" clearable />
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
import { GetBaseDataInt } from '@/api/common'
import { deepClone } from '@/utils/index'
import ChooseMain from '@/components/ChooseMain' // 客商

export default {
  name: 'ApplyCreditDetail',
  components: {
    CommonPage,
    ChooseMain
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      flagType: this.$route.query.type,
      formdata: {},
      loading: false,
      baseInfoInt: {},
      pickerOptions: {
        disabledDate: time => {
          return time.getTime() < Date.now()
        }
      },
      rules: {
        credit_type: [{ required: true, message: '请选择授信模式', trigger: ['change', 'blur'] }],
        credit_month: [{ required: true, message: '请输入授信时长', trigger: 'blur' }],
        credit_amount: [{ required: true, message: '请输入授信金额', trigger: 'blur' }],
        end_time: [{ required: true, message: '请选择截止日期', trigger: ['change', 'blur'] }],
        remark: [{ required: true, message: '请输入申请理由', trigger: 'blur' }]
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
      await GetBaseDataInt({ codetypes: 'credit_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.$set(this, 'formdata', deepClone(data.formValue))
        this.loading = true
        this.$nextTick(() => {
          this.loading = !this.formdata.id
        })
      }
    },
    handleInitCb(data) {
      if (+this.flagType === 1) {
        const storageData = Object.assign({}, JSON.parse(localStorage.getItem(this.$route.name)))
        this.$set(this.formdata, 'vendor_id', storageData.vendor_id)
        this.$set(this.formdata, 'biz_customer_id', storageData.biz_customer_id)
        this.$set(this.formdata, 'name', storageData.company_name)
        this.$set(this.formdata, 'audit_status', 0)
        data.formValue = this.formdata
      }
    },
    handleChangeCreditType(val) {
      if (val == 1) {
        this.$set(this.formdata, 'credit_amount', undefined)
      } else {
        this.$set(this.formdata, 'credit_month', undefined)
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
            if (testFormDataCp.credit_type == 1) {
              testFormDataCp.credit_month = 0
            } else {
              testFormDataCp.credit_amount = 0
            }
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
<style lang='scss' scoped>

</style>
