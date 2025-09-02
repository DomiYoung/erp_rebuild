<!-- 推广金额 -->
<template>
  <div class="flex_column_start alselfS col fS12">
    <div class="mgB5 minh20 flex">
      <div class="minW170 lh18">
        <span v-if="formData.platform_type_name" class="bubble_nob">{{ formData.platform_type_name }}</span>
        <span v-if="formData.purchase_type_name" class="bubble_nob mgL5 mgR15">{{ formData.purchase_type_name }}</span>
      </div>
      <span  class="fS12 colord9 bold">{{ currency }} {{ number_format(formData.cost) }}</span>
    </div>
    <div class="flex_start_center mgB5" >
      <div :class="classCom" class="fS12 bubble_blue flex hgt24 mgR20 lh23">
        <img v-if="formData.plateform_img" :src="BASE_CDN_API+formData.plateform_img" alt="" class="litterImg"/>
        <span v-if="formData.promote_type_name" class="mgL5 mgR10">{{ formData.promote_type_name }}</span>
        <span v-if="formData.has_link_name">{{ formData.has_link_name }}</span>
      </div>
      <div v-if="isZbWorkType">
        <span>保ROI&nbsp;&nbsp;</span><span class="orangeColor">{{ formData.ensure_roi }}</span>
      </div>
    </div>
    <!-- 直播 -->
    <div v-if="isZbWorkType" class="shopFlex" >

      <div class="maxh72 oHodden flex_column_start zbWorkClass">
        <div v-for="(item,index) in ProcessingDisplay" :key="index" class="mgB5 pdL10 liveCommission">
          <!-- 因为直播的这些数据都是必填项，所以不用做校验 -->
          <div class="flex hgt16 lh16">
            <!-- 佣金 -->
            <div class="wth65">
              <span>佣金</span>
              <span class="orangeColor" >{{ item.celeb_charges }}%</span>
            </div>
            <div class="wth50">
              <span>{{ formData.commission_is_invoice_name }}</span>
            </div>
            <div>
              <span>目标GMV:</span>
              <span class="orangeColor">{{ number_format(item.gmv_amount) }}w</span>
            </div>
          </div>
          <div class="flex hgt16 lh16">
            <div class="minW115">
              <span>保本数：</span>
              <span class="orangeColor mgR5">{{ number_format(item.ensure_sale_number,0) }}</span>
            </div>
            <span class="colord9">{{ is_lose_money(item.is_lose_money) }}</span>
          </div>
        </div>
      </div>

    </div>
    <!-- 目标 -->
    <div v-else class="flex_start_center mgL10">
      <div v-if="formData.rebate" class="minW80">
        <span>返利: </span>
        <span class="orangeColor">¥{{ number_format(formData.rebate) }}</span>
      </div>
      <div v-if="formData.commission_rate" class="minW80">
        <span>佣金: </span>
        <span class="orangeColor">{{ formData.commission_rate_str }}</span>
      </div>
      <div v-if="formData.commission_rate">
        <span class="orangeColor">{{ formData.commission_is_invoice_name }}</span>
      </div>
    </div>
    <div v-if="!isZbWorkType" class="pa b8 color7f">
      {{ formData.testimonials_provider_name }}
    </div>
  </div>
</template>

<script>
import {number_format } from '@/utils/index'
export default {
  name: 'PromotionAmount',
  props: {
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      formData: {},
      BASE_CDN_API: process.env.BASE_CDN_API
    }
  },
  computed: {
    // 是否是直播工作类型
    isZbWorkType() {
      return this.formData.work_type === 2 || this.formData.work_type === 3
    },

    // 是否亏本
    is_lose_money() {
      return (val) => {
        return `纯佣${val === 1 ? '亏本' : '不亏本'}`
      }
    },

    // 根据页面类型判断宽度
    classCom() {
      if (this.$route.name === 'promotionDetailsList') {
        return 'wth220'
      } else {
        return this.isZbWorkType ? 'wth150' : 'wth220'
      }
    },

    // 处理展示
    ProcessingDisplay() {
      return this.formData.goods_list.length > 2 ? this.formData.goods_list.slice(0, 2) : this.formData.goods_list
    },

    // 货币单位
    currency() {
      return this.formData.standard_currency === 'CNY' ? '¥' : '$'
    }
  },
  watch: {
    detailObj: {
      handler(newValue) {
        if (newValue) {
          this.$set(this, 'formData', this.detailObj)
        }
      },
      deep: true
    }
  },
  created() {
    this.$set(this, 'formData', this.detailObj)
  },
  methods: {
    number_format
  }
}
</script>
