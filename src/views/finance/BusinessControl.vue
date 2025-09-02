<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="仓库" name="first">
        <BusWarehouseTab :height="height-50"/>
      </el-tab-pane>
      <el-tab-pane label="店铺仓库业务模式" name="second">
        <BusShopHouseTab :height="height-50"/>
      </el-tab-pane>
      <el-tab-pane label="业务模式定义" name="third">
        <BusModelDefinedTab :height="height-50"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import BusWarehouseTab from './components/BusWarehouseTab'
import BusShopHouseTab from './components/BusShopHouseTab'
import BusModelDefinedTab from './components/BusModelDefinedTab'
export default {
  name: 'BusinessControl',
  components: { BusWarehouseTab, BusShopHouseTab, BusModelDefinedTab },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'first'
    }
  },
  methods: {
    handleClick(tab, event) {

    }
  }
}
</script>
