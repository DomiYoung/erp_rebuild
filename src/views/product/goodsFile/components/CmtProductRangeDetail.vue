<template>
  <!-- 产品系列详情组件 -->
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view' && type === '2'"
    label-width="100px"
  >
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('brand_code') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('brand_code')
              ? 'yellow'
              : ''
          ]"
          label="货品品牌"
          prop="brand_code"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('brand_code')"
            @mouseleave="mouseleaveType('brand_code')"
          >
            <div v-if="show_brand_code" class="tips">
              {{ changeObj["brand_code"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.brand_code"
              :remote-method="remoteBrand"
              :disabled="Object.keys(changeObj).includes('brand_code')||total"
              clearable
              placeholder="品牌"
              remote
              filterable
              class="yellow-border"
              @change="changeBrand"
            >
              <el-option
                v-for="item in brandList"
                :key="item.brand_code"
                :label="item.brand_name"
                :value="item.brand_code"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('status') ? 'red' : '',
          ]"
          label="状态"
        >
          <div
            class="max-width wh180"
            @mouseenter="mouseoverType('status')"
            @mouseleave="mouseleaveType('status')"
          >
            <div v-if="show_status" class="tips">
              {{ changeObj["status"] }}
            </div>
            <el-input
              v-trim
              v-model="objFormStatus[formData.status]"
              placeholder=""
              clearable
              filterable
              disabled
              class="wh180"
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('series_no') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('series_no')
              ? 'yellow'
              : ''
          ]"
          label="系列编号"
          prop="series_no"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('series_no')"
            @mouseleave="mouseleaveType('series_no')"
          >
            <div v-if="show_series_no" class="tips">
              {{ changeObj["series_no"] }}
            </div>
            <el-input
              v-trim
              v-model="formData.series_no"
              :disabled="Object.keys(changeObj).includes('series_no')"
              placeholder="请输入系列编号"
              clearable
              filterable

            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="数据来源">
          <el-input
            v-trim
            v-model="formData.data_source_name"
            placeholder=""
            clearable
            filterable
            disabled

          />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="来源编号" prop="source_no">
          <el-input
            v-trim
            v-model="formData.source_no"
            placeholder=""
            clearable
            filterable
            disabled

          />
        </el-form-item>
      </el-col>
    </el-row>
    <el-row class="common-flex">
      <el-col :span="18">
        <el-form-item
          :class="[
            redList.includes('series_name') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('series_name')
              ? 'yellow'
              : ''
          ]"
          label="系列名称"
          prop="series_name"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('series_name')"
            @mouseleave="mouseleaveType('series_name')"
          >
            <div v-if="show_series_name" class="tips">
              {{ changeObj["series_name"] }}
            </div>
            <el-input
              v-trim
              v-model="formData.series_name"
              :disabled="Object.keys(changeObj).includes('series_name')"
              placeholder="请输入系列名称"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="18">
        <el-form-item
          :class="[
            redList.includes('remark') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('remark')
              ? 'yellow'
              : ''
          ]"
          label="备注"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('remark')"
            @mouseleave="mouseleaveType('remark')"
          >
            <div v-if="show_remark" class="tips">
              {{ changeObj["remark"] }}
            </div>
            <el-input
              v-trim
              v-model="formData.remark"
              :disabled="Object.keys(changeObj).includes('remark')"
              placeholder="请输入备注"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <span v-show="false"> {{ changeObj }}</span>
    </el-row>
  </el-form>
</template>
<script>
import { GetBrandList } from '@/api/common'
import {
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
    origin: {
      type: Boolean,
      default: false
    },
    applyId: {
      type: [String, Number],
      default: ''
    },
    // 产品系列-关联sku数量
    total: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      brandList: [],
      initBrandList: [],
      submitLoading: false,
      submitReviewLoading: false,
      redList: [], // 红色标识
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      objFormStatus: {
        10: '禁用',
        20: '草稿',
        30: '审批中',
        40: '正常'
      },
      formData: {
        data_source_name: 'OAK',
        source_no: '',
        status: 20,
        brand_name: '',
        data_source: 0
      },
      show_brand_code: false,
      show_series_no: false,
      show_series_name: false,
      show_remark: false,
      show_status: false,
      rules: {
        brand_code: [
          { required: true, message: '请填写货品品牌', trigger: 'blur' }
        ],
        series_no: [
          { required: true, message: '请填写系列编号', trigger: 'blur' }
        ],
        series_name: [
          { required: true, message: '请填写系列名称', trigger: 'blur' }
        ]
      }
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
  methods: {
    changeBrand() {
      if (!this.formData.brand_code) {
        this.brandList = []
      } else {
        const findItem = this.initBrandList.find(
          item => item.brand_code === this.formData.brand_code
        )
        if (findItem) {
          this.formData.brand_name = findItem.brand_name
        }
      }
    },
    // 鼠标移入
    mouseoverType(str) {
      if (
        Object.keys(this.changeObj).includes(str)
      ) {
        if (str === 'status' && !this.applyId) {
          return
        }

        const flag = 'show_' + str
        this[flag] = true
      }
    },
    // 鼠标离开
    mouseleaveType(str) {
      const flag = 'show_' + str
      this[flag] = false
    },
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
            // 根据变更字段更新
            this.formData = { ...formData, ...obj }
            this.getBrandName(this.formData.brand_code)
            this.$emit('finish')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.formData = formData
        this.remoteBrand(formData.brand_name)
      }
    },
    // 去除当前变更单字段
    filterObjKeys(obj, keys) {
      return Object.keys(obj).reduce((newData, key) => {
        if (!keys.includes(key)) {
          newData[key] = obj[key]
        }
        return newData
      }, {})
    },
    getLockInfo(formData) {
      // 锁定字段
      GetChangeApplyEditFiled({
        business_id: formData.id,
        business_type: 2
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

    // 提交
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('saveCmtPdSeries', this.formData)
        } else {
          return false
        }
      })
    },
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },
    // 根据品牌code获取对应名称
    getBrandName(brand_code) {
      GetBrandList({ brand_code: brand_code, is_use: false }).then(res => {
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
    /**
     * @description: 获取品牌
     * @param {*} name
     * @return {*}
     */
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false, status: 40 }).then(res => {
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
::v-deep .el-select{
  width:100%
}
.common-waring-area {
  margin-bottom: 22px;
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
.red {
  ::v-deep .el-form-item__label {
    color: red;
  }
}
.red{
  .tips{
     background: red;
  }
}

.yellow {
  ::v-deep .el-input--mini {
    border-color: #f59a23;
    & .el-input__inner {
      border-color: #f59a23;
    }
  }
}
.max-width {
  width: 100%;
}

</style>
