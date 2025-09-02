<template>
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view' && +type === 3"
    label-width="140px"
  >
    <el-row :gutter="10">
      <el-col :span="6">
        <el-form-item label="部门ID">
          <span class="spanbg">{{ formData.department_id }}</span>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="部门名称">
          <span class="spanbg">{{ formData.name }}</span>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="上级部门">
          <span class="spanbg">{{ formData.parent_department_name }}</span>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="部门负责人">
          <span class="spanbg">{{ formData.leader_user_name }}</span>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="6">
        <el-form-item
          :class="calssCom('cost_center_no')"
          label="成本中心"
          prop="cost_center_no"
        >
          <div
            class="max-width mrp-name"
            @mouseenter="mouseoverType('cost_center_no')"
            @mouseleave="mouseleaveType('cost_center_no')"
          >
            <div v-if="showFn('cost_center_no')" class="tips">
              {{ changeObj["cost_center_no"] }}
            </div>
            <el-select
              v-trim
              ref="specNo"
              v-model="formData.cost_center_no"
              :disabled="Object.keys(changeObj).includes('cost_center_no')"
              class="w100"
              clearable
              placeholder="请选择成本中心"
              filterable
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
export default {
  name: 'CmtDepartmentDetail',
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
      redList: [], // 红色标识
      formData: {},
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      visible: {}, // 用于存储哪些字段应当显示
      rules: {
        cost_center_no: [
          { required: true, message: '请填写物料名称', trigger: 'blur' }
        ]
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
    showFn(type, status) {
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
    },
    initFormData(formData) {
      const obj = {}
      getLockInfo(formData.id, 6).then(res => {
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
              // 根据变更字段更新
              this.formData = { ...formData, ...obj }
              this.$emit('finish')
            })
        } else {
          this.formData = formData
          this.$emit('finish')
        }
      })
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
    }
  }
}
</script>
