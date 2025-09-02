<template>
  <!-- 批量修改 -->
  <div>
    <p class="bold fz-l">批量修改{{ titleName }}</p>
    <el-form
      ref="form"
      :model="formdata"
      label-position="left"
      label-width="0px"
    >
      <el-form-item v-if="editCode == 'cost_category'" :rules="[{ required: true, message: `${titleName}必填`, trigger: 'change' }]" prop="cost_category">
        <el-input
          v-trim v-model="formdata.cost_category"
          clearable
          placeholder="费用类别"
        />
      </el-form-item>
      <el-form-item
        v-if="editCode == 'subject_description'"
        :rules="[{ required: true, message: `${titleName}必填`, trigger: 'change' }]"
        prop="subject_description"
      >
        <el-input
          v-trim v-model="formdata.subject_description"
          clearable
          placeholder="项目"
        />
      </el-form-item>
      <el-form-item
        v-if="editCode == 'remark'"
        prop="remark"
      >
        <el-input
          v-trim v-model="formdata.remark"
          clearable
          placeholder="备注"
        />
      </el-form-item>
      <el-form-item
        v-if="editCode == 'cost_amount'"
        :rules="[{ required: true, message: `${titleName}必填`, trigger: 'change' }]"
        prop="cost_amount"
      >
        <el-input-number
          :controls="false"
          :precision="2"
          :min="0"
          v-trim v-model="formdata.cost_amount"
          style="width:100%;"
          clearable
          placeholder="分配金额"
        />
      </el-form-item>
      <el-form-item
        v-if="editCode == 'business_date'"
        :rules="[{ required: true, message: `${titleName}必填`, trigger: 'change' }]"
        prop="business_date"
      >
        <el-date-picker
          v-trim v-model="formdata.business_date"
          clearable
          type="date"
          placeholder="垫付日期"
          style="width:100%;"
          value-format="yyyy-MM-dd"
          format="yyyy-MM-dd"/>
      </el-form-item>
      <el-form-item
        v-if="editCode == 'clearing_month'"
        :rules="[{ required: true, message: `${titleName}必填`, trigger: 'change' }]"
        prop="clearing_month"
      >
        <el-date-picker
          v-trim v-model="formdata.clearing_month"
          clearable
          type="month"
          placeholder="计入账期"
          style="width:100%;"
          value-format="yyyy-MM"
          format="yyyy-MM"/>
      </el-form-item>
      <el-form-item
        v-if="editCode == 'paid_type'"
        :rules="[{ required: true, message: `${titleName}必填`, trigger: 'change' }]"
        prop="paid_type"
      >
        <el-select
          v-trim v-model="formdata.paid_type"
          placeholder="支付方式"
          style="width:100%"
          size="mini"
          filterable
          clearable
        >
          <el-option
            v-for="item in baseInfo.cost_allocation_pay_type"
            :key="item.value"
            :label="item.name"
            :value="item.value"/>
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="text-right">
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="submitApply()">确定</el-button>
    </div>
  </div>
</template>

<script>
import { deepClone, parseTime } from '@/utils/index'
const myDate = new Date()
const lastMonth = new Date(myDate.getFullYear(), myDate.getMonth() - 1, myDate.getDate())// 上个月
export default {
  name: 'BatchModify',
  props: {
    titleName: {
      type: [String],
      default: ''
    },
    editCode: {
      type: [String],
      default: ''
    },
    baseInfo: {
      type: [Object]
    }
  },
  data() {
    return {
      formdata: {
        business_date: '',
        cost_category: '',
        subject_description: '',
        cost_amount: undefined,
        paid_type: '',
        clearing_month: '',
        // clearing_month: parseTime(lastMonth, '{y}-{m}'),
        remark: ''
      },
      loading: false
    }
  },
  mounted() {},
  methods: {
    deepClone,
    parseTime,
    handleClose() {
      this.$emit('handleClose', this.editCode)
    },
    submitApply() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          for (const key in this.formdata) {
            if (!this.formdata[key]) delete this.formdata[key]
          }
          this.$emit('handleClose', this.editCode)
          this.$emit('handleBatchEdit', this.formdata)
        }
      })
    },
    reset() {
      this.editCode == 'remark' && this.$set(this.formdata, 'remark', '')
      this.$refs['form'].resetFields()
    }
  }
}
</script>
