<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-11-16 17:00:56
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-08-24 11:12:21
-->
<template>
  <div id="specificID" class="app-container padding-10-container">
    <el-tabs v-model="activeName" type="card">
      <el-tab-pane v-if="isShowPromotelmplementtation" label="推广执行" name="Promotelmplementtation"/>
      <el-tab-pane v-if="isShowRefundConfirm" label="带货及返佣金额" name="RefundConfirm"/>
      <el-tab-pane v-if="isShowCelebSmartPall" label="推广监测带货返佣" name="CelebSmartPall"/>
      <el-tab-pane v-if="isShowPromotionBoard" name="PromotionBoard">
        <span slot="label">
          推广看板
          <el-tooltip effect="light" placement="top">
            <div slot="content">截至今日，<span class="greenpre">绿色</span>为已发布、<span class="bluepro">蓝色</span>为待发布、<span class="red">红色</span>为超期未发布</div>
            <i class="el-icon-warning-outline"></i>
          </el-tooltip>
        </span>
      </el-tab-pane>
      <!-- <el-tab-pane v-if="isShowSmallLiveBroad" label="小直播" name="SmallLiveBroad"/> -->
      <!-- <el-tab-pane label="推广结算" name="Settlement">
                <Settlement v-show="activeName == 'Settlement'" :height="height-50"></Settlement>
            </el-tab-pane> -->
    </el-tabs>
    <keep-alive>
      <Promotelmplementtation v-if="activeName == 'Promotelmplementtation'" ref="tab" :active-name="activeName" :height="height-50"/>
      <Promotelmplementtation v-if="activeName=='SmallLiveBroad'" ref="tab2" :active-name="activeName" :height="height-50"/>
      <RefundConfirm v-if="activeName == 'RefundConfirm'" ref="tab1" :height="height-50"/>
      <PromotionBoard v-if="activeName == 'PromotionBoard'" :height="height-50"/>
      <CelebSmartPall v-if="activeName == 'CelebSmartPall'" ref="tab3" />
    </keep-alive>
  </div>
</template>

<script>
import Promotelmplementtation from './Promotelmplementtation'
import RefundConfirm from '../RefundConfirm'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import PromotionBoard from './PromotionBoard'
import CelebSmartPall from './CelebSmartPall'

export default {
  name: 'PromoteImplementation',
  components: { Promotelmplementtation, RefundConfirm, PromotionBoard, CelebSmartPall },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: '',
      isShowPromotelmplementtation: checkPermissionByMeta('promotelmplementtation', this.$route.meta.page_functions) === '9',
      isShowRefundConfirm: checkPermissionByMeta('discountCoupon', this.$route.meta.page_functions) === '9',
      isShowPromotionBoard: checkPermissionByMeta('promotionBoard', this.$route.meta.page_functions) === '9',
      isShowSmallLiveBroad: checkPermissionByMeta('talent_live', this.$route.meta.page_functions) === '9',
      isShowCelebSmartPall: checkPermissionByMeta('celebSmartPall', this.$route.meta.page_functions) === '9'
    }
  },
  watch: {
    activeName(newVal, oldVal) {
      switch (newVal) {
        case 'Promotelmplementtation':
          this.$refs.tab && this.$refs.tab.setScrollToTop(); this.$nextTick(() => {
            this.$refs.tab.resizeTable()
          })
          break
        case 'RefundConfirm':
          this.$refs.tab1 && this.$refs.tab1.setScrollToTop(); this.$nextTick(() => {
            this.$refs.tab1.resizeTable()
          })
          break
        case 'SmallLiveBroad':
          this.$refs.tab2 && this.$refs.tab2.setScrollToTop(); this.$nextTick(() => {
            this.$refs.tab2.resizeTable()
          })
          break
        case 'CelebSmartPall':
          this.$refs.tab3 && this.$refs.tab3.setScrollToTop(); this.$nextTick(() => {
            this.$refs.tab3.resizeTable()
          })
          break
        default:
          break
      }
    }
  },
  created() {
    if (this.isShowPromotelmplementtation) {
      this.activeName = 'Promotelmplementtation'
    } else if (this.isShowRefundConfirm) {
      this.activeName = 'RefundConfirm'
    } else if (this.isShowPromotionBoard) {
      this.activeName = 'PromotionBoard'
    } else if (this.isShowCelebSmartPall) {
      this.activeName = 'CelebSmartPall'
    }
  },
  methods: {
    checkPermissionByMeta
  }
}
</script>
<style lang="scss" scoped>
#specificID {
  padding: 20px;
    background-color: #ffffff !important;
}
</style>
<style  scoped>

</style>
