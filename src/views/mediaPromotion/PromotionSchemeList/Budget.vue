<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-03-27 13:31:14
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-02-26 13:40:41
-->
<template>
  <div v-if="is_show_budget" :class="[brand_code?'filter-item ml_20':'filter-item']">
    <span v-if="tip_message">{{ tip_message }}</span>
    <div v-else class="flex_between_center">
      <div class="mr_10">
        <div class="inline-block fz-13">
          预算使用进度
        </div>
        <br/>
        <div class="inline-block fz-s blue">
          {{ brand_name }}
        </div>
      </div>
      <div>
        <span v-if="project_id">{{ budgetTypeList[0].name }}</span>
        <el-select v-trim v-else v-model="formData.budget_type" filterable class="wth_100" @change="getCelebBudgetByUser">
          <el-option v-for="item in budgetTypeList" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <el-select v-trim v-model="formData.count_date" filterable class="wth_100" @change="getCelebBudgetByUser">
          <el-option v-for="item in baseInfo.budget_count_date" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <span class="ml_10">
          <span>{{ dateType }}预算总额:</span>
          <span class="red94 bold">{{ number_format(budget_amount) }}</span>
        </span>
        <span class="ml_10">
          <span>{{ dateType }}花费金额:</span>
          <span class="red94 bold">{{ number_format(used_amount) }}</span>
        </span>
        <span class="ml_10">
          <span>{{ dateType }}可用预算:</span>
          <span class="red94 bold">{{ number_format(budget_amount-used_amount) }}</span>
        </span>
      </div>
    </div>
  </div>
</template>
<script>
import Api from '@/api/mediaPromotion/promotionSchemeList'
import { GetBaseData } from '@/api/common'
import { number_format } from '@/utils/index'
export default {
  name: 'Budget',
  props: {
    brand_code: {
      type: String,
      default: ''
    },
    project_id: {
      type: [Number, String],
      default: 0
    }
  },
  data() {
    return {
      is_show_budget: 0, // 是否展示预算金额
      formData: {
        count_date: '2'
      },
      dateType: '季度',
      baseInfo: {},
      budgetTypeList: [],
      budget_amount: 0,
      used_amount: 0,
      tip_message: '',
      brand_name: ''
    }
  },
  watch: {
    'brand_code': {
      handler: 'getCelebBudgetByUser',
      immediate: true
    },
    'project_id': {
      handler: 'getCelebBudgetBase',
      immediate: true
    },
    'formData.count_date': {
      handler: function(newVal, oldVal) {
        const { budget_count_date } = this.baseInfo
        if (newVal && budget_count_date) {
          this.dateType = budget_count_date.filter(el => el.value === newVal)[0].name.substr(1)
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.$set(this.formData, 'count_date', '2') // 默认本季度
    this.getInfo()
  },
  methods: {
    number_format,
    getInfo() {
      GetBaseData({
        codetypes:
          'budget_count_date'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getCelebBudgetBase()
    },
    getCelebBudgetBase() {
      const { project_id } = this
      Api.GetCelebBudgetBase({
        project_id
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          const { budget_type_list } = res.data.res_content
          this.$set(this, 'budgetTypeList', budget_type_list || [])
          if (budget_type_list && budget_type_list.length > 0) {
            this.$set(this.formData, 'budget_type', budget_type_list[0].value)
          }
          this.getCelebBudgetByUser()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getCelebBudgetByUser() {
      const { brand_code, project_id } = this
      Api.GetCelebBudgetByUser({
        ...this.formData,
        brand_code,
        project_id
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          const { is_show_budget, budget_amount, used_amount, tip_message, brand_name } = res.data.res_content
          this.$set(this, 'is_show_budget', is_show_budget)
          this.$set(this, 'budget_amount', budget_amount)
          this.$set(this, 'used_amount', used_amount)
          this.$set(this, 'tip_message', tip_message)
          this.$set(this, 'brand_name', brand_name)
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

