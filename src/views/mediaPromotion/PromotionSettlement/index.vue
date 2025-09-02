<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-06-29 12:00:33
 * @LastEditors: your name
 * @LastEditTime: 2022-03-11 13:43:18
-->
<template>
  <div class="app-container padding-tabs">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="推广费" name="Settlement"/>
      <el-tab-pane label="结算申请处理" name="PromotionSettlementApply"/>
      <Settlement v-show="activeName == 'Settlement'" ref="Settlement" :height="height-50"/>
      <PromotionSettlementApply v-show="activeName == 'PromotionSettlementApply'" ref="PromotionSettlementApply" />
    </el-tabs>
  </div>
</template>

<script>
import Settlement from '../Settlement'
import PromotionSettlementApply from './PromotionSettlementApply'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'PromotionSettlement',
  components: { Settlement, PromotionSettlementApply },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'Settlement'
    }
  },
  watch: {
    activeName(newVal, oldVal) {
      switch (newVal) {
        case 'Settlement':
          this.$refs.Settlement.setScrollToTop()
          break
        case 'PromotionSettlementApply':
          this.$refs.PromotionSettlementApply.setScrollToTop()
          break
        default:
          break
      }
      // this.$refs.tab&&this.$refs.tab.
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    checkPermissionByMeta,
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.$refs[this.activeName].resizeTable()
      })
    }
  }
}
</script>
