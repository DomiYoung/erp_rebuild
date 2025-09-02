<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/kolPurchase/CelebKolFinanceSettlementCloseConfigModule"
      @getDocumentByIdData="getDocumentByIdData"
      @handleInitCb="handleInitCb"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="120px"
          class="form"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="关账月份" prop="close_month_date">
                <!-- 日期 -->
                <el-date-picker
                  v-model="formdata.close_month_date"
                  value-format="yyyy-MM"
                  format="yyyy-MM"
                  type="month"
                  placeholder="请选择"
                  class="filter-item w100"
                  @change="handleChangeDate"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="关账日期" prop="close_date_time">
                <el-date-picker
                  v-model="formdata.close_date_time"
                  type="datetime"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  format="yyyy-MM-dd HH:mm:ss"
                  placeholder="请选择"
                  class="filter-item w100"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  clearable
                  type="textarea"
                  placeholder="请输入"
                  :rows="2"
                  class="filter-item w100"
                />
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
import { deepClone } from '@/utils'

export default {
  name: 'Detail',
  components: {
    CommonPage
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {
        status: 0,
        close_month_date: '',
        close_date_time: '',
        remark: ''
      },
      field_conf: {},
      taxRateList: [],
      type: '',
      rules: {
        close_month_date: [
          { required: true, message: '请选择关账月份', trigger: 'blur' }
        ],
        close_date_time: [
          { required: true, message: '请选择关账日期', trigger: 'blur' }
        ]
      },
      listLoading: false,
      baseInfo: {},
      docModel: 'CelebKolFinanceSettlementCloseConfigModule',
      flagType: +this.$route.query.type
    }
  },
  created() {
  },
  methods: {
    deepClone,
    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', { ...data.formValue })
        // close_date_time 转化成日期格式‘
        this.formdata.close_date_time = this.formdata.close_date_time.includes('T')
          ? this.formdata.close_date_time.replace('T', ' ')
          : this.formdata.close_date_time
      }
    },

    // 日期改变,清空关账日期
    handleChangeDate() {
      this.$set(this.formdata, 'close_date_time', '')
    },

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            const obj = deepClone(this.formdata)
            const testFormDataCp = { ...obj }
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject(new Error('表单校验不通过'))
          }
        })
      })
    },
    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    }
  }
}
</script>
<style lang='scss' scoped>
</style>
