<template>
  <!-- spu系列详情组件 -->
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view'&& type === '2'"
    label-width="120px"
  >
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('brand_name') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('brand_name')
              ? 'yellow'
              : ''
          ]"
          label="品牌名称"
          prop="brand_name"
          status
        >
          <div
            class="special-item"
            @mouseenter="mouseoverType('brand_name')"
            @mouseleave="mouseleaveType('brand_name')"
          >
            <div v-if="show_brand_name" class="tips">{{ changeObj["brand_name"] }}</div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('brand_name')"
              v-model="formData.brand_name"
              placeholder="请输入品牌名称"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('brand_short_name') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('brand_short_name')
              ? 'yellow'
              : ''
          ]"
          label="品牌缩写"
          prop="brand_short_name"
        >
          <div
            class="special-item"
            @mouseenter="mouseoverType('brand_short_name')"
            @mouseleave="mouseleaveType('brand_short_name')"
          >
            <div v-if="show_brand_short_name" class="tips">
              {{ changeObj["brand_short_name"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('brand_short_name')"
              v-model="formData.brand_short_name"
              placeholder="请输入品牌缩写"
              clearable
              filterable
            />

          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('brand_type') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('brand_type')
              ? 'yellow'
              : ''
          ]"
          label="品牌类别"
          prop="brand_type"
        >
          <div
            class="special-item "
            @mouseenter="mouseoverType('brand_type')"
            @mouseleave="mouseleaveType('brand_type')"
          >
            <div v-if="show_brand_type" class="tips">
              {{ changeObj["brand_type"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.brand_type"
              :disabled="Object.keys(changeObj).includes('brand_type')"
              clearable
              placeholder="请选择"
              filterable
              @change="brandTypeHandle"

            >
              <el-option
                v-for="item in baseInfo.brand_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
    </el-col></el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('is_private') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('is_private')
              ? 'yellow'
              : ''
          ]"
          label="是否自有品牌"
          prop="is_private"
        >
          <div
            class="special-item "
            @mouseenter="mouseoverType('is_private')"
            @mouseleave="mouseleaveType('is_private')"
          >
            <div v-if="show_is_private" class="tips">
              {{ changeObj["is_private"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.is_private"
              disabled
              clearable
              placeholder="请选择"
              filterable

            >
              <el-option
                v-for="item in baseInfo.is_private_brand"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('is_internal') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('is_internal')
              ? 'yellow'
              : ''
          ]"
          label="是否内部品牌"
          prop="is_internal"
        >
          <div
            class="special-item "
            @mouseenter="mouseoverType('is_internal')"
            @mouseleave="mouseleaveType('is_internal')"
          >
            <div v-if="show_is_internal" class="tips">
              {{ changeObj["is_internal"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.is_internal"
              :disabled="Object.keys(changeObj).includes('is_internal')"
              clearable
              placeholder="请选择"
              filterable

            >
              <el-option
                v-for="item in baseInfo.is_internal_brand"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('is_exclusive_agency') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('is_exclusive_agency')
              ? 'yellow'
              : ''
          ]"
          label="是否独家代理"
          prop="is_exclusive_agency"
        >
          <div
            class="special-item "
            @mouseenter="mouseoverType('is_exclusive_agency')"
            @mouseleave="mouseleaveType('is_exclusive_agency')"
          >
            <div v-if="show_is_exclusive_agency" class="tips">
              {{ changeObj["is_exclusive_agency"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.is_exclusive_agency"
              :disabled="Object.keys(changeObj).includes('is_exclusive_agency')"
              clearable
              placeholder="请选择"
              filterable

            >
              <el-option
                v-for="item in baseInfo.is_exclusive_agency"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('country') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('country')
              ? 'yellow'
              : ''
          ]"
          label="所属国家"
          prop="country"
        >
          <div
            class="special-item "
            @mouseenter="mouseoverType('country')"
            @mouseleave="mouseleaveType('country')"
          >
            <div v-if="show_country" class="tips">
              {{ changeObj["country"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.country"
              :disabled="Object.keys(changeObj).includes('country')"
              clearable
              placeholder="请选择"
              filterable

            >
              <el-option
                v-for="item in baseInfo.country"
                :key="item.value"
                :label="item.name"
                :value="item.name"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('currency_code') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('currency_code')
              ? 'yellow'
              : ''
          ]"
          label="币种"
          prop="currency_code"
        >
          <div
            class="special-item"
            @mouseenter="mouseoverType('currency_code')"
            @mouseleave="mouseleaveType('currency_code')"
          >
            <div v-if="show_currency_code" class="tips">
              {{ changeObj["currency_code"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.currency_code"
              :disabled="Object.keys(changeObj).includes('currency_code')"
              clearable
              placeholder="请选择"
              filterable

            >
              <el-option
                v-for="item in baseInfo.currency"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import { GetBaseData, GetBrandList, GetBaseDataInt } from '@/api/common'

import {
  SetSPU,
  GetSpuNo,
  GetChangeApplyCurrentFiled,
  GetChangeApplyEditFiled
} from '@/api/product'
export default {
  name: 'ProductRangeDetail',
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    operation_type: {
      type: [String],
      default: ''
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      brandList: [],
      redList: [], // 红色标识
      changeObj: {}, // 锁定字段
      changeObjRed: {},
      changeObjYellow: {},
      submitLoading: false,
      submitReviewLoading: false,
      formData: {
        data_source_name: 'OAK',
        source_no: '',
        data_source: 0,
        brand_name: '',
        brand_short_name: '',
        status_name: '草稿'
      },
      status: '草稿',
      baseInfo: {},
      spuNoList: [], // spu编码列表
      iconShow: false,
      show_brand_code: false,
      show_nc_brand_no: false,
      show_brand_short_name: false,
      show_brand_name: false,
      show_wdt_brand_no: false,
      show_is_private: false,
      show_is_internal: false,
      show_is_exclusive_agency: false,
      show_country: false,
      show_currency_code: false,
      show_is_instalments: false,
      show_brand_type: false,
      show_payment_days: false,
      show_last_pay_rate: false,
      show_finance_brand_no: false,
      show_first_pay_rate: false,
      rules: {
        brand_name: [
          { required: true, message: '请填写品牌名称', trigger: 'blur' }
        ],
        is_internal: [{ required: true, message: '请选择是否内部品牌', trigger: 'blur' }],
        is_private: [{ required: true, message: '请选择是否自由品牌', trigger: 'blur' }],
        is_exclusive_agency: [{ required: true, message: '请选择是否独家代理', trigger: 'blur' }],
        brand_type: [
          { required: true, message: '请选择品牌类别', trigger: 'blur' }
        ],
        brand_short_name: [
          { required: true, message: '请填写品牌缩写', trigger: 'blur' }
        ]
      }
    }
  },
  computed: {
    // 单据状态为正常
    isFormNormal() {
      return this.formData.status === 40
    }
  },
  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
        }
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.initInfo()
  },

  methods: {
    async initFormData(formData) {
      const obj = {}
      await this.getLockInfo(formData)
      if (this.applyId) {
        // 查询当前变更字段
        GetChangeApplyCurrentFiled({
          id: this.applyId
        }).then(response => {
          if (response.data.res_status_code === '0') {
            this.redList = response.data.res_content.map(item => item.value)
            const changeArr = response.data.res_content
            changeArr.forEach(item => {
              const key = item.value
              obj[key] = item.current_value
              this.changeObjRed[key] = item.title
            })
            this.formData = { ...formData, ...obj }
            this.$emit('finish')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.formData = { ...this.formData, ...formData }
        this.$emit('finish')
      }
    },
    filterObjKeys(obj, keys) {
      return Object.keys(obj).reduce((newData, key) => {
        if (!keys.includes(key)) {
          newData[key] = obj[key]
        }
        return newData
      }, {})
    },
    brandTypeHandle(val) {
      this.formData.is_private = val === 'D' ? 'Y' : 'N'
    },
    getLockInfo(formData) {
      // 锁定字段
      GetChangeApplyEditFiled({
        business_id: formData.id,
        business_type: 3
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const changeArr = response.data.res_content
          changeArr.forEach(item => {
            const key = item.value
            this.changeObjYellow[key] = item.title
          })
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 初始化数据，请求接口
    initInfo() {
      GetBaseData({
        codetypes: 'is_internal_brand,is_private_brand,brand_type,is_instalments,is_exclusive_agency,country,currency'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'baseInfo', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 鼠标移入
    mouseoverType(str) {
      if (
        Object.keys(this.changeObj).includes(str)
      ) {
        const flag = 'show_' + str
        this[flag] = true
      }
    },
    // 鼠标离开
    mouseleaveType(str) {
      const flag = 'show_' + str
      this[flag] = false
    },
    changeSpuNo() {
      if (!this.formData.before_spu_no) {
        this.spuNoList = []
      }
    },
    // 删除，禁用
    SetSPU() {
      SetSPU({ status: this.formData.before_spu_no }).then(res => {
        if (res.data.res_status_code === '0') {
          // this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 提交
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('saveCmtBrand', this.formData)
        } else {
          return false
        }
      })
    },
    /**
     * @description: 获取品牌
     * @param {*} name
     * @return {*}
     */
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false }).then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
          this.initBrandList = [...this.brandList]
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    remoteSpuNo(query) {
      if (query) {
        this.getSpuNo(query)
      } else {
        this.brandList = []
      }
    },
    /**
     * @description: 获取上代spu编码
     * @param {*} name
     * @return {*}
     */
    getSpuNo(spu_no) {
      GetSpuNo({ spu_no }).then(res => {
        if (res.data.res_status_code === '0') {
          this.spuNoList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
::v-deep .el-form-item__content {
  display: flex;
  align-items: center;
}
::v-deep .el-icon-warning {
  display: none;
  line-height: 28px;
}

::v-deep .el-input-group__prepend {
  background: none;
  border: none;
  padding-right: 0;
  padding-left: 10px;
  color: #606266;
}
::v-deep .el-input-group--prepend {
  .el-input__inner {
    border: none;
    padding-left: 5px;
  }
}

::v-deep .el-form-item.is-error .el-input-group {
  border-color: #f56c6c;
}
::v-deep .el-form-item__content .el-input-group {
  border: 1px solid #ebeef5;
}
.common-waring-area {
  margin-bottom: 22px;
}
.special-item,
.width-max {
  width: 100%;
  ::v-deep .el-select{
    width:100%
  }
  ::v-deep .el-input-number{
    width:100%
  }
}
.spu-tips {
  word-break: break-all;
  padding-left: 10px;
  color: #008080;
  font-size: 12px;
  display: flex;
  align-items: flex-end;
  height: 27px;
}
.tips-title {
  padding-right: 5px;
  font-size: 17px;
  min-width: 78px;
}
.flex {
  display: flex;
}
//XX正在修改中以及变更单-变更字段红色标识
.red {
  ::v-deep .el-form-item__label {
    color: red;
  }
    .tips{
     background: red;
  }
}
.tips {
  color: WHITE;
  font-size: 12px;
  line-height: 1;
  background: #f59a23;
  padding-top: 4px;
  position: absolute;
  bottom: 100%;
  left: 0;
}
.yellow {
  ::v-deep .el-input--mini {
    border-color: #f59a23;
    & .el-input__inner {
      border-color: #f59a23;
    }
  }
}
</style>
