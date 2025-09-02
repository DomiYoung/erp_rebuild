<!--
 * @Author: etong
 * @Date: 2022-02-22 13:21:41
 * @LastEditTime: 2022-03-14 15:39:09
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\mediaPromotion\PromotionSchemeList\index.vue
 * Think first, Program later
-->
<template>
  <div class="app-container allmeadia promotionSchemeList padding-tabs">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="推广方案审批" name="PromotionCheckList">
        <PromotionCheckList v-show="activeName=='PromotionCheckList'" ref="PromotionCheckList" :height="height-50" />
      </el-tab-pane>
      <el-tab-pane label="红人审批" name="RedManCheckList">
        <keep-alive>
          <RedManCheckList v-if="activeName=='RedManCheckList'" ref="RedManCheckList" :height="height-50" />
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>

</template>

<script>
import '@/styles/mediaPromotion/index.css'
import PromotionCheckList from './PromotionCheckList'
import RedManCheckList from './RedManCheckList'
export default {
  name: 'PromotionSchemeList',
  components: {
    PromotionCheckList,
    RedManCheckList
  },
  data() {
    return {
      activeName: 'PromotionCheckList',
      height: 750
    }
  },
  watch: {
    activeName(newVal, oldVal) {
      switch (newVal) {
        case 'PromotionCheckList':
          this.$refs.PromotionCheckList.setScrollToTop()
          break
        case 'RedManCheckList':
          this.$nextTick(() => {
            this.$refs.RedManCheckList && this.$refs.RedManCheckList.setScrollToTop()
          })
          break
        default:
          break
      }
    }
  },
  created() {
    const { fromToDoList = false } = this.$route.query
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
    // 从审批待办过来默认为红人审批
    if (fromToDoList) {
      this.activeName = 'RedManCheckList'
    }
  },
  mounted() {},
  methods: {
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.$refs[this.activeName].resizeTable()
      })
    }
  }
}
</script>
