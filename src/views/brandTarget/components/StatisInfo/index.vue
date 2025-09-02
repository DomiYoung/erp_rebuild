<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-23 10:47:55
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-03 16:58:54
-->
<template>
  <div>
    <div v-if="infoType === 0" class="statisInfo-container">
      <el-row>
        <el-col :span="9">
          <span>销售目标</span>
        </el-col>
        <el-col :span="15" align="right">
          <span>{{ number_format(parentData.target_amount, 0) }}</span>
        </el-col>
      </el-row>
      <el-row >
        <el-progress :color="parentData.completion_rate>=1?'#03bf16':'#2e8ff4'" :format="formatPrecent" :stroke-width="8" :percentage="precisePrecent"/>
      </el-row>
      <el-row>
        <el-col :span="9">
          <span>实际销售</span>
        </el-col>
        <el-col :span="15" align="right">
          <span>{{ number_format(parentData.actual_amount, 0) }}</span>
        </el-col>
      </el-row>
    </div>
    <div v-if="infoType === 1 " class="statisInfo-container">
      <el-row>
        <el-col :span="9">
          <span>销售目标</span>
        </el-col>
        <el-col :span="15" align="right">
          <a v-if="!isTotalRow" href="###" style="text-decoration:underline;color:#2e8ff4;font-size: 12px;" @click.stop.prevent="gotoSettingPage">未设置</a>
          <span v-else>未设置</span>
        </el-col>
      </el-row>
      <el-row>
        <el-progress :text-inside="false" :show-text="false" :stroke-width="8" :percentage="0"/>
      </el-row>
      <el-row>
        <el-col :span="9">
          <span>实际销售</span>
        </el-col>
        <el-col :span="15" align="right">
          <span>{{ number_format(parentData.actual_amount, 0) }}</span>
        </el-col>
      </el-row>
    </div>
    <div v-if="infoType === 2">
      <el-row class="empty-container"/>
    </div>

    <div v-if="!isDetail && rowData.hasYoyActualAmount" class="statisInfo-container" style="padding:0;height:auto;">
      <el-row >
        <el-col :span="9">
          <span>去年销售</span>
        </el-col>
        <el-col :span="15" align="right">
          <span>{{ number_format(parentData.yoy_actual_amount, 0) }}</span>
        </el-col>
      </el-row>
      <el-row >
        <el-progress :color="parentData.actual_amount>parentData.yoy_actual_amount?'#03bf16':'#2e8ff4'" :format="formatPrecent1" :stroke-width="8" :percentage="precisePrecent1"/>
      </el-row>
    </div>

    <div v-if="isGrossProfit">
      <el-row>
        <el-col :span="12">
          <span>毛利率</span>
        </el-col>
        <el-col :span="12" align="right">
          <span>{{ number_format(parentData.gross_profit*100) }}%</span>
        </el-col>
      </el-row>
      <el-row v-if="is_show_yoy">
        <el-col :span="12">
          <span>去年毛利率</span>
        </el-col>
        <el-col :span="12" align="right">
          <span>{{ number_format(parentData.yoy_gross_profit*100) }}%</span>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
import numberPrecision from 'number-precision'
import { parseTime, amountFormat, number_format } from '@/utils/index'
export default {
  name: 'StatisInfo',
  props: {
    parentData: {
      type: Object,
      default: {}
    },
    type: {
      type: [String, Number],
      default: ''
    },
    isTotalRow: {
      type: [Boolean],
      default: false
    },
    isDetail: {
      type: Boolean,
      default: false
    },
    rowData: {
      type: Object,
      default: () => {
        return { hasYoyActualAmount: true }
      }
    },
    isGrossProfit: {
      type: Boolean, // 展示毛利率
      default: false
    },
    is_show_yoy: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      infoType: '0' // 0：正常  1：有实际无目标  2：无实际无目标
    }
  },
  computed: {
    precisePrecent() {
      let completion_rate = this.parentData.completion_rate
      if (completion_rate < 0) {
        completion_rate = 0
      }
      return completion_rate > 1 ? 100 : numberPrecision.times(completion_rate, 100)
    },
    precisePrecent1() {
      let yoy_growth_rate = this.parentData.yoy_growth_rate
      if (yoy_growth_rate < 0) {
        yoy_growth_rate = 0
      }
      return yoy_growth_rate > 1 ? 100 : numberPrecision.times(yoy_growth_rate, 100)
    }
  },
  watch: {
    parentData: {
      handler: function(newVal, oldVal) {
        const { target_amount, actual_amount, data_status } = newVal
        this.infoType = data_status
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
  },
  methods: {
    amountFormat,
    number_format,
    formatPrecent() {
      const percent = numberPrecision.times(this.parentData.completion_rate, 100)
      return percent > 999.99 ? `${number_format(percent, 0, '', '')}%` : `${number_format(percent, 2, '.', '')}%`
    },
    formatPrecent1() {
      const percent = numberPrecision.times(this.parentData.yoy_growth_rate, 100)
      return `${number_format(percent, 2, '.', '')}%`
    },
    gotoSettingPage() {
      const type = this.type // 0 渠道 1 品牌 2 小组
      this.$router.push({
        name: this.type > 1 ? 'channelAndShopTargetList' : 'brandTargetApproval',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    }
  }
}
</script>
