<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="订单" name="CurrencyConversionNew">
      </el-tab-pane>
      <el-tab-pane label="退款单" name="RefundOrder">
      </el-tab-pane>
    </el-tabs>
    <CurrencyConversionNew v-show="activeName=='CurrencyConversionNew'" :height='height-50'></CurrencyConversionNew>
    <RefundOrder ref="RefundOrder" v-show="activeName=='RefundOrder'" :height='height-50'></RefundOrder>
  </div>
</template>

<script>
import CurrencyConversionNew from './components/CurrencyConversionNew'
import RefundOrder from './components/RefundOrder'
export default {
  name: 'currencyConversion',
  data () {
    return {
      activeName: "CurrencyConversionNew"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    CurrencyConversionNew,
    RefundOrder,
  }
}
</script>
