<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="站内推广费导入" name="StationPromotionFeeImport">
        <StationPromotionFeeImport v-show="activeName=='StationPromotionFeeImport'" :height='height-70' />
      </el-tab-pane>
      <el-tab-pane label="站外推广费导入" name="OffSitePromotionCost">
        <OffSitePromotionCost v-show="activeName=='OffSitePromotionCost'" :height='height-70' />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import OffSitePromotionCost from './OffSitePromotionCost';
import StationPromotionFeeImport from './StationPromotionFeeImport';
export default {
  name: 'IntroductionOfPromotionFee',
  data () {
    return {
      activeName: "StationPromotionFeeImport"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    OffSitePromotionCost,
    StationPromotionFeeImport,
  },
  methods: {
  },
  created() {
    
  },
}
</script>
<style scoped lang="scss">
</style>
