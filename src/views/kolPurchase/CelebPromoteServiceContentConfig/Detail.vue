<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/kolPurchase/CelebPromoteServiceContentConfigModule"
      @getDocumentByIdData="getDocumentByIdData"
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
              <el-form-item label="服务配置编号" prop="order_no">
                <el-input
                  v-model.trim="formdata.order_no"
                  disabled
                  clearable
                  class="filter-item w100"
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="状态" prop="status_name">
                <el-input
                  v-model.trim="formdata.status_name"
                  disabled
                  clearable
                  class="filter-item w100"
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="服务内容" prop="service_content_id">
                <ServiceContent
                  :nc-id.sync="formdata.service_content_id"
                  :nc-name.sync="formdata.service_content_name"
                  @select="selectHandle"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="供应商约束" prop="order_type">
                <el-select
                  v-model="formdata.order_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                >
                  <el-option
                    v-for="item in orderTypeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="供应商" prop="provider_id">
                <ChooseMain
                  :nc-id.sync="formdata.provider_id"
                  :is-need-filter="true"
                  :is-check-link="false"
                  :nc-name.sync="formdata.provider_name"
                  @selectAll="selectAllHandle"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="服务费率(%)" prop="service_rate">
                <el-input
                  v-model.trim="formdata.service_rate"
                  clearable
                  placeholder="请输入"
                  class="filter-item w100"
                  @input="handleInputPercentage('service_rate')"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="税率" prop="tax_group">
                <el-select
                  v-model="formdata.tax_group"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                  @change="taxRateChange"
                >
                  <el-option
                    v-for="item in taxRateList"
                    :key="item.tax_group"
                    :label="item.taxrate_name"
                    :value="item.tax_group"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="平台" prop="celebrity_platform_code">
                <el-select
                  v-model="formdata.celebrity_platform_code"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                  @change="celebrityHandle"
                >
                  <el-option
                    v-for="item in plateformCodeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="平台费率(%)" prop="platform_rate">
                <el-input
                  v-model.trim="formdata.platform_rate"
                  clearable
                  placeholder="请输入"
                  class="filter-item w100"
                  @input="handleInputPercentage('platform_rate')"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="折扣率(%)" prop="discount_rate">
                <el-input
                  v-model.trim="formdata.discount_rate"
                  clearable
                  placeholder="请输入"
                  class="filter-item w100"
                  @input="handleInputPercentage('discount_rate')"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  clearable
                  placeholder="请输入"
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
import ChooseMain from '@/components/ChooseMain' // 客商
import Api from '@/api/platformRecharge/index'
import { deepClone } from '@/utils'
import { GetBaseData, GetBaseDataInt } from '@/api/common'
import ServiceContent from '@/views/kolPurchase/components/ServiceContent' // 客商
export default {
  name: 'Detail',
  components: {
    CommonPage,
    ChooseMain,
    ServiceContent
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {
        status: 0,
        discount_rate: 100
      },
      taxRateList: [],
      type: '',
      rules: {
        service_content_id: [
          {
            required: true,
            message: '请选择服务内容',
            trigger: ['blur', 'change']
          }
        ],
        service_rate: [
          {
            required: true,
            message: '请输入服务费率',
            trigger: ['blur', 'change']
          }
        ],
        order_type: [
          {
            required: true,
            message: '请选择供应商约束',
            trigger: ['blur', 'change']
          }
        ]
      },
      baseInfo: {},
      docModel: 'CelebPromoteServiceContentConfigModule',
      flagType: +this.$route.query.type,
      plateformCodeList: [],
      orderTypeList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    deepClone,
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // 基础数据源
      GetBaseData({
        codetypes:
          'cele_plateform_code'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const { cele_plateform_code } = response.data.res_content
          this.plateformCodeList = cele_plateform_code || []
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataInt({
        codetypes:
          'celeb_service_content_order_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const { celeb_service_content_order_type } = response.data.res_content
          this.orderTypeList = celeb_service_content_order_type || []
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      Api.GetTaxList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.taxRateList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 输入框限制：只能输入数字和小数点，负数 保留两位小数
    handleInputPercentage(field) {
      const value = this.formdata[field]
      const regex = /^-?\d*(\.\d{0,2})?$/

      // 如果输入值不匹配规则，则去掉无效部分
      if (!regex.test(value)) {
        this.formdata[field] = value
          .replace(/[^\d.-]/g, '') // 移除非数字、非小数点、非负号的字符
          .replace(/(\..*?)\..*/g, '$1') // 只允许出现一个小数点
          .replace(/^-?\d+(\.\d{3,})?.*/g, (match) => match.slice(0, -1)) // 保留两位小数
      }
    },
    capitalizeFirstLetter(string) {
      return string.charAt(0).toUpperCase() + string.slice(1)
    },

    taxRateChange(val) {
      if (!val) {
        this.formdata.duty_rate = null
        return
      }
      const obj = this.taxRateList.find((v) => v.tax_group === val)
      this.formdata.duty_rate = obj.taxrate
    },

    celebrityHandle(val) {
      if (!val) {
        this.formdata.celebrity_platform_name = ''
        return
      }
      const obj = this.plateformCodeList.find((v) => v.value === val)
      this.formdata.celebrity_platform_name = obj.name
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', { ...data.formValue })
      }
    },

    selectAllHandle(item) {
      this.formdata.provider_code = item.nc_customer_no
    },

    /**
     * @description: 推广方案弹框选中数据
     * @param {type}
     * @return {type}
     */
    selectHandle(row) {
      this.$set(this.formdata, 'service_content_id', row.id)
      this.$set(this.formdata, 'service_content_name', row.goods_name)
    },

    // 处理%数据
    divideBy100AndFormat(strNum) {
      if (!strNum) return null
      const num = parseFloat(strNum) // 将字符串转换为浮点数
      return (num / 100).toFixed(4) // 除以100并保留4位小数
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
            obj.service_rate = this.divideBy100AndFormat(obj.service_rate)
            obj.platform_rate = this.divideBy100AndFormat(obj.platform_rate)
            obj.discount_rate = this.divideBy100AndFormat(obj.discount_rate)
            if (!obj.provider_id) {
              obj.provider_id = null
              obj.provider_code = null
              obj.provider_name = null
            }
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
    }
  }
}
</script>
<style lang='scss' scoped>
.brder_title {
  border-top: 1px solid rgba(170, 170, 170, 1);
  margin: 5px 0 15px 0;
}
</style>
