<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="退款不退货" name="RefundNotReturn">
      </el-tab-pane>
      <el-tab-pane label="退货入库" name="ReturnStorage">
      </el-tab-pane>
    </el-tabs>
    <RefundNotReturn v-show="activeName=='RefundNotReturn'" :height='height-50'></RefundNotReturn>
    <ReturnStorage v-show="activeName=='ReturnStorage'" :height='height-50'></ReturnStorage>
  </div>
</template>

<script>
import RefundNotReturn from './components/RefundNotReturn'
import ReturnStorage from './components/ReturnStorage'
export default {
  name: 'refundAndToWarehouse',
  data () {
    return {
      activeName: "RefundNotReturn"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    RefundNotReturn,
    ReturnStorage
  }
}
</script>
