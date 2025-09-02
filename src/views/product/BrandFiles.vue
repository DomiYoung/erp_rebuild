<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="商品列表" name="BrandFilesCompon">
        <BrandFilesCompon :height="height-50"/>
      </el-tab-pane>
      <el-tab-pane label="出库仓设置未匹配" name="DeliveryNoMatch">
        <DeliveryNoMatch :height="height-50"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import BrandFilesCompon from './components/BrandFilesCompon'
import DeliveryNoMatch from './components/DeliveryNoMatch'
export default {
  name: 'BrandFiles',
  components: { BrandFilesCompon, DeliveryNoMatch },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'BrandFilesCompon'
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    handleClick(tab, event) {

    }
  }
}
</script>
