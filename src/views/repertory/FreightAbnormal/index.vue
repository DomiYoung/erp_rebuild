<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="重量异常" name="WeightAbnormal">
        <WeightAbnormal v-show="activeName=='WeightAbnormal'" :height="height-50"/>
      </el-tab-pane>
      <el-tab-pane label="费率异常" name="RateAbnormal">
        <keep-alive>
          <RateAbnormal v-show="activeName=='RateAbnormal'" :height="height-50"/>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import RateAbnormal from './RateAbnormal'
import WeightAbnormal from './WeightAbnormal'
export default {
  name: 'FreightAbnormal',
  components: {
    RateAbnormal, WeightAbnormal
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'WeightAbnormal'
    }
  }
}
</script>
