<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-25 16:24:41
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-21 18:47:59
 * @FilePath: \oak\src\views\kolPurchase\components\PromoteCooperationContent.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 推广合作内容 -->
<template>
  <div class="flex_column_start minht alselfS col">
    <div class="hgt21 lh17 mgB5" >
      <el-tooltip
        effect="light"
        placement="right-start"
      >
        <div slot="content">
          <span @click="handleCopy" class="pointer go_blue">复制</span>
        </div>
        <span >
          <span class="fS12 pointer" @click="detailHandle">{{ formData.work_no }}</span>
        </span>
      </el-tooltip>
      
      <span class="fS12 mgL15 fontW">{{
        formData.publish_time
      }}</span>
      <!-- 直播测算表 -->
      <span v-if="formData.calculate_url && isShow" class="calculation_table mgL20 fS12" @click="templateDown(formData.calculate_url)">直播测算表</span>
    </div>
    <div class="mgB6 pdR10 ">
      <div v-if="!isZbWorkType && (purpose_type_name_str || formData.cooperation_type_name)" class="bgc block line2 shop_title2 fS12 pdL2">
        <el-tooltip
          :open-delay="500"
          :disabled="purpose_type_name_str.length < 30 || formData.cooperation_type_name.length <4"
          class="item"
          effect="dark"
          placement="right-start"
        >
          <div slot="content">
            {{ purpose_type_name_str }}&nbsp;&nbsp;/&nbsp;&nbsp;{{ formData.cooperation_type_name }}
          </div>

          <span >
            {{ purpose_type_name_str }}<span v-if="purpose_type_name_str && formData.cooperation_type_name" class="mgL5 mgR5">/</span>{{ formData.cooperation_type_name }}
          </span>
        </el-tooltip>
      </div>
      <div v-if="isZbWorkType" class="block line2 fS12 lh12 hgt24 pdT5">
        <span>{{ formData.provider_name }}</span>
      </div>
    </div>

    <el-tooltip
      :open-delay="500"
      class="item"
      effect="dark"
      placement="top-end"
    >
      <div slot="content">
        <div v-for="(item,index) in formData.goods_list" :key="index" class="mgB5 ">
          <div class="flex">
            <div :class="{ 'wth300': isZbWorkType}" class="mgR20 flex1 ">
              <span :class="{ fontW: isZbWorkType}">{{
                item.goods_name
              }}</span
              ><br />
              <span v-if="isZbWorkType">{{ item.price_system }}</span>
            </div>
            <div v-if="isZbWorkType" class="flex1 wth400">
              <div class="flex">
                <!-- 佣金 -->
                <div class="wth65">
                  <span>佣金</span>
                  <span class="orangeColor" >{{ item.celeb_charges }}%</span>
                </div>
                <div class="wth50">
                  <span>{{ formData.commission_is_invoice_name }}</span>
                </div>
                <div class="minW150">
                  <span>目标GMV:</span>
                  <span class="orangeColor">{{ number_format(item.gmv_amount) }}w</span>
                </div>
              </div>
              <div class="flex">
                <div class="minW115">
                  <span>保本数：</span>
                  <span class="orangeColor mgR10">{{ number_format(item.ensure_sale_number,0) }}</span>
                </div>
                <span >{{ is_lose_money(item.is_lose_money) }}</span>
              </div>
            </div>
          </div>
          <div v-if="isZbWorkType" :class="[[formData.goods_list.length-1].includes(index) ? '' : 'border-bottom']"></div>
        </div>
      </div>
      <div :class="[isZbWorkType ? 'maxh72 zbWorkClass' : 'maxh60']" class="fS12 oHodden flex_column_start">
        <div v-for="(item,index) in ProcessingDisplay" :key="index" :class="[isZbWorkType ? 'mgB4 liveCommission' : 'mgB2']">
          <span :class="{ fontW: isZbWorkType }" class="line1 hgt16 lh16">{{
            item.goods_name
          }}</span>
          <span v-if="isZbWorkType" class="line1 hgt16 lh16">{{ item.price_system }}</span>
        </div>
      </div>
    </el-tooltip>
  </div>
</template>

<script>
import {number_format } from '@/utils/index'
export default {
  name: 'PromoteCooperationContent',
  props: {
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      formData: {},
      baseInfo: {}
    }
  },
  computed: {
    // 是否是直播类型
    isZbWorkType() {
      return this.formData.work_type === 2 || this.formData.work_type === 3
    },

    // 处理显示的商品列表
    ProcessingDisplay() {
      const maxItems = this.isZbWorkType ? 2 : 3
      return (this.formData.goods_list.length > maxItems) ? this.formData.goods_list.slice(0, maxItems) : this.formData.goods_list
    },

    // 将合作目的中的，更改为+
    purpose_type_name_str() {
      return this.formData.purpose_type_name_str.replace(/,/g, '+')
    },

    // 是否亏本
    is_lose_money() {
      return (val) => {
        return `纯佣${val === 1 ? '亏本' : '不亏本'}`
      }
    },

    isShow() {
      return ['PromotionDetailsApproval', 'PromotionPlanApplicantDetails'].includes(this.$route.name)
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
    number_format,
    // 直播测试模板下载
    templateDown(url) {
      window.open(url)
    },
    detailHandle() {
      this.$emit('detailHandle', this.formData)
    },
    // 详情内复制订单号
    handleCopy() {
      const input = document.createElement('input')
      input.setAttribute('id', 'copyInput')
      input.setAttribute('value', this.formData.work_no)
      document.getElementsByTagName('body')[0].appendChild(input)
      document.getElementById('copyInput').select()
      if (document.execCommand('Copy')) {
        this.$message({
          type: 'success',
          message: '复制成功'
        })
      }
      document.getElementById('copyInput').remove()
    }
  }
}
</script>
<style lang='scss' scoped>
.border-bottom {
    border-bottom: 0.5px solid #eee;
  }
</style>
