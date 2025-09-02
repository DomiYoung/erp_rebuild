<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="客户编码对照" name="ClientCode">
      </el-tab-pane>
      <el-tab-pane label="仓库编码对照" name="WarehouseCode">
      </el-tab-pane>
    </el-tabs>
    <ClientCode v-show="activeName=='ClientCode'" :height='height-50'></ClientCode>
    <WarehouseCode v-show="activeName=='WarehouseCode'" :height='height-50'></WarehouseCode>
  </div>
</template>

<script>
import ClientCode from './components/ClientCode'
import WarehouseCode from './components/WarehouseCode'
export default {
  name: 'FinanceCode',
  data () {
    return {
      activeName: "ClientCode"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    ClientCode,
    WarehouseCode,
  }
}
</script>
