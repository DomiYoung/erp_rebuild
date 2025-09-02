<template>
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view' && +type > 1"
    label-width="140px"
  >
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item
          :class="calssCom('cost_center_no')"
          label="成本中心编码"
          prop="cost_center_no"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('cost_center_no')"
            @mouseleave="mouseleaveType('cost_center_no')"
          >
            <div v-if="showFn('cost_center_no')" class="tips">
              {{ changeObj["cost_center_no"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('cost_center_no') || +type!==1 "
              v-model="formData.cost_center_no"
              placeholder="请输入成本中心编码"
              clearable
              filterable
            />

          </div>
        </el-form-item>
        <el-form-item
          :class="calssCom('cost_center_type')"
          label="成本中心类型"
          prop="cost_center_type"
        >
          <div
            class="max-width mrp-name"
            @mouseenter="mouseoverType('cost_center_type')"
            @mouseleave="mouseleaveType('cost_center_type')"
          >
            <div v-if="showFn('cost_center_type')" class="tips">
              {{ changeObj["cost_center_type"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.cost_center_type"
              :disabled="Object.keys(changeObj).includes('cost_center_type')"
              class="w100"
              clearable
              placeholder="请选择成本中心类型"
              filterable
            >
              <el-option
                v-for="item in baseInfo.cost_center_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item
          :class="calssCom('cost_center_name')"
          label="成本中心"
          prop="cost_center_name"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('cost_center_name')"
            @mouseleave="mouseleaveType('cost_center_name')"
          >
            <div v-if="showFn('cost_center_name')" class="tips">
              {{ changeObj["cost_center_name"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('cost_center_name')"
              v-model="formData.cost_center_name"
              placeholder="请输入成本中心"
              clearable
              filterable
            />

          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item
          :class="calssCom('parent_cost_center_no')"
          label="上级成本中心"
          prop="parent_cost_center_no"
        >
          <div
            class="max-width mrp-name"
            @mouseenter="mouseoverType('parent_cost_center_no')"
            @mouseleave="mouseleaveType('parent_cost_center_no')"
          >
            <div v-if="showFn('parent_cost_center_no')" class="tips">
              {{ changeObj["parent_cost_center_no"] }}
            </div>
            <el-select
              v-trim
              ref="parenCostCentertNo"
              v-model="formData.parent_cost_center_no"
              :disabled="Object.keys(changeObj).includes('parent_cost_center_no')"
              class="w100"
              clearable
              placeholder="请选择上级成本中心"
              filterable
              @change="handleBlurParenCostCentertNo($event)"
            >
              <el-option
                v-for="item in costCenterList"
                :key="item.key"
                :label="item.value"
                :value="item.key"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import { mouseoverType, mouseleaveType, filterObjKeys, getMasterBaseData, getChangeApplyCurrentFiled, getLockInfo } from '@/components/CommonMasterData/goodsFile.js'
import Api from '@/api//basicData/mainDataCostCenter.js'
import { GetBaseData } from '@/api/common'
import '@/styles/baseData/index.scss'
export default {
  name: 'CmtCostCenterDetail',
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
      costCenterList: [],
      baseInfo: {},
      redList: [], // 红色标识
      formData: {},
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      visible: {}, // 用于存储哪些字段应当显示
      before_cost_center_no: '', // 中介直
      rules: {
        cost_center_no: [{ required: true, message: '请填写成本中心编码', trigger: 'blur' }],
        cost_center_name: [{ required: true, message: '请填写成本中心', trigger: 'blur' }]
      }
    }
  },
  computed: {
    expiration_date() {
      return this.$route.query.order_id ? '' : 'width'
    },
    calssCom() {
      return function(key) {
        const class1 = this.redList.includes(key) ? 'red' : ''
        const class2 = (this.operation_type !== 'view' && Object.keys(this.changeObj).includes(key)) ? 'yellow' : ''
        return [class1, class2]
      }
    }
  },
  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        // 查看状态
        if (newVal === 'view' && (this.type === '3' || this.type === '2')) {
          this.changeObj = this.changeObjRed
        }
        // 编辑状态
        if (newVal === 'edit') {
          const { costCenterList, formData: { cost_center_no }} = this
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
          const list = costCenterList.filter(el => el.key !== cost_center_no)
          this.$set(this, 'costCenterList', list)
        }
      },
      immediate: true,
      deep: true
    }
  },
  created() {
    this.initInfo()
  },
  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getMasterBaseData,
    getChangeApplyCurrentFiled,
    getLockInfo,
    showFn(type) {
      return this.visible[type] || false
    },
    initInfo() {
      Api.GetCostCenterSelectList().then(res => {
        if (res.data.res_status_code === '0') {
          this.costCenterList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })

      /**
       * @description: 获取品牌
       * @param {*} name
       * @return {*}
       */
      GetBaseData({
        codetypes: 'cost_center_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          // 初始化数据
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    initFormData(formData) {
      const obj = {}
      getLockInfo(formData.id, 7).then(res => {
        const changeArr = res.data.res_content
        changeArr.forEach(item => {
          const key = item.value
          this.changeObjYellow[key] = item.title
        })
        if (this.applyId) {
        // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then(res => {
              this.redList = res.data.res_content.map(item => item.value)
              const changeArr = res.data.res_content
              changeArr.forEach(item => {
                const key = item.value
                obj[key] = item.current_value
                this.changeObjRed[key] = item.title
              })
              this.formatData({ ...formData, ...obj })
            })
        } else {
          this.formatData(formData)
        }
      })
    },
    formatData(data) {
      this.$set(this, 'formData', data)
      this.$set(this, 'before_cost_center_no', data.parent_cost_center_no)
      this.$emit('finish')
    },
    // 提交
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('saveCmtDetail', this.formData)
        } else {
          return false
        }
      })
    },
    handleBlurParenCostCentertNo(val) {
      const parentCostCenterName = this.costCenterList.filter(el => el.key === val)[0].value
      Api.GetCostCenterRelevanceMsg({
        parentCostCenterName,
        parentCostCenterNo: val
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          if (res_content) {
            this.$confirm(`${res_content}`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              this.$set(this, 'before_cost_center_no', val)
              this.$refs.parenCostCentertNo.blur()
            }).catch(() => {
              this.$set(this.formData, 'parent_cost_center_no', this.before_cost_center_no)
              this.$refs.parenCostCentertNo.blur()
            })
          } else {
            this.$set(this, 'before_cost_center_no', val)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    }
  }
}
</script>
