<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-23 10:47:55
 * @LastEditors: WangQi
 * @LastEditTime: 2022-06-29 15:33:51
-->
<template>
  <div>
    <div class="statisInfo-container statistic-container">
      <el-row>
        <el-col :span="4">
          <span>{{ queryYear }}</span>
        </el-col>
        <el-col :span="8">
          <span :style="{background:currentBgColor,width:currentWidth+'%'}" class="progressCls"></span>
        </el-col>
        <el-col :span="12" align="right">
          <span>{{ parentData.actual_amount!=0?number_format(parentData.actual_amount):null }}</span>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24" align="right">
          <span :style="{opacity:topOpacity}">
            <span>同比</span><span class="inline-block ml_05">{{ number_format(parentData.mom_amount_rate*100) }}%</span>
          </span>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="4">
          <span>{{ queryYear-1 }}</span>
        </el-col>
        <el-col :span="8">
          <span :style="{background:lastBgColor,width:lastWidth+'%'}" class="progressCls"></span>
        </el-col>
        <el-col :span="12" align="right">
          <span>{{ parentData.mom_actual_amount!=0?number_format(parentData.mom_actual_amount):null }}</span>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script>
import { number_format } from '@/utils/index'
export default {
  name: 'SalesStatistic',
  props: {
    parentData: {
      type: Object,
      default: () => {
        return { }
      }
    },
    queryYear: {
      type: [String, Number],
      default: ''
    }
  },
  computed: {
    // 当今年金额超过去年的金额或者去年无数据时第一行为绿色，反之为蓝色
    currentBgColor() {
      return this.parentData.mom_amount_rate >= 0 ? '#03bf16' : '#2e8ff4'
    },
    // 第三行去年金额始终为炭灰色，无数据时为浅灰色
    lastBgColor() {  
      return this.parentData.mom_actual_amount === 0 ? '#ebeef5' : '#7f7f7f'
    },
    // 当今年比去年少，占比计算：今年/去年
    currentWidth() {
      const amountPercent = this.parentData.actual_amount / this.parentData.mom_actual_amount
      return this.parentData.mom_amount_rate >= 0 ? 100
        : parseFloat(amountPercent * 100)
    },
    // 当去年比今年少，占比计算：去年 /今年
    lastWidth() {
      let amountPercent = this.parentData.mom_actual_amount / this.parentData.actual_amount
      if (amountPercent > 1) {
        amountPercent = 1
      }
      return this.parentData.mom_amount_rate <= 0 ? 100 : parseFloat(amountPercent * 100)
    },
    topOpacity() {
      return this.parentData.mom_actual_amount === 0 ? 0 : 1
    }
  },
  methods: {
    number_format
  }
}
</script>
<style lang="scss" scoped>
.progressCls{
  display: inline-block;
  height: 8px;
  border-radius: 100px;
  overflow: hidden;
  position: relative;
  vertical-align: middle;
}
</style>
