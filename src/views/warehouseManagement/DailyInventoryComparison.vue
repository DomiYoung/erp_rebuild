<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="库存变动明细异常处理" name="WarehouseChangeDetail"/>
      <el-tab-pane label="保宏仓库存对比" name="DailyInventoryComparison"/>
    </el-tabs>
    <DailyInventoryComparison v-show="activeName=='DailyInventoryComparison'" ref="DailyInventoryComparison" :height="height-50"/>
    <WarehouseChangeDetail v-show="activeName=='WarehouseChangeDetail'" :height="height-50"/>
  </div>
</template>

<script>
import DailyInventoryComparison from './components/DailyInventoryComparison'
import WarehouseChangeDetail from './components/WarehouseChangeDetail'
export default {
  name: 'DailyInventoryComparisons',
  components: {
    DailyInventoryComparison,
    WarehouseChangeDetail
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'WarehouseChangeDetail'
    }
  }
}
</script>
