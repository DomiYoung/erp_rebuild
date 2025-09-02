<template>
  <div v-if="recordData!==null" class="sale-container">
    <el-row v-if="wdt_spec_no!=='总计'">
      <el-progress :color="'#2e8ff4'" :format="formatPrecent" :stroke-width="8" :percentage="precisePrecent"/>
    </el-row>
    <el-row>
      <el-col :span="10">
        <span>实际销售额</span>
      </el-col>
      <el-col :span="14" align="right">
        <span>{{ number_format(recordData.actual_amount, 0) }}</span>
      </el-col>
    </el-row>
    <el-row>
      <el-col v-if="monthType!=='month_LTD'" :span="10" align="right">
        <span>{{ recordData.is_first_month?'首月销售':'环比' }}</span>
      </el-col>
      <el-col v-if="monthType!=='month_LTD'" :span="14" align="right">
        <span v-if="!recordData.is_first_month" :class="isGreenOrRed(recordData.mom_amount_rate)">{{ recordData.mom_amount_rate | ratio }}</span>
      </el-col>
    </el-row>
    <div v-if="!isDetail">
      <el-row>
        <el-col :span="10">
          <span>实际销售量</span>
        </el-col>
        <el-col :span="14" align="right">
          <span >{{ number_format(recordData.sales_num, 0) }}</span>
        </el-col>
      </el-row>
      <el-row>
        <el-col v-if="monthType!=='month_LTD'" :span="10" align="right">
          <span>{{ recordData.is_first_month?'首月销售':'环比' }}</span>
        </el-col>
        <el-col v-if="monthType!=='month_LTD'" :span="14" align="right">
          <span v-if="!recordData.is_first_month" :class="isGreenOrRed(recordData.mom_num_rate)">{{ recordData.mom_num_rate | ratio }}</span>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
import numberPrecision from 'number-precision'
import { amountFormat, number_format } from '@/utils/index'
export default {
  name: 'GoodsSalesStatisticsInfo',
  filters: {
    ratio(val) {
      const ratio = numberPrecision.times(val, 100)
      return `${number_format(ratio, 2)}%`
    }
  },
  props: {
    recordData: {
      type: Object,
      default: () => {}
    },
    monthType: {
      type: String,
      default: '',
      reqiure: true
    },
    wdt_spec_no: {
      type: String,
      default: '',
      reqiure: true
    },
    isDetail: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {

    }
  },
  computed: {
    precisePrecent() {
      if (!this.recordData) return
      return this.recordData.amount_rate > 1 ? 100 : numberPrecision.times(this.recordData.amount_rate, 100)
    }
  },
  methods: {
    amountFormat,
    number_format,
    formatPrecent() {
      const percent = numberPrecision.times(this.recordData.amount_rate, 100)
      return percent > 999.99 ? `${number_format(percent, 0, '', '')}%` : `${number_format(percent, 2, '.', '')}%`
    },
    isGreenOrRed(val) {
      return (val > 0 ? 'redColor' : 'greenColor')
    }
  }
}
</script>

<style lang="scss" scoped> 
.sale-container{
  .el-progress {
    .el-progress__text {
      width: 39%;
      text-align: right;
      font-size: 12px!important;
    }
    .el-progress-bar {
      width: 92%;
      .el-progress-bar__inner {
        text-align: right;
      }
    }
  }
}
.redColor {
  color: red;
}
.greenColor {
  color: #4AD15E;
}
</style>
