<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="线下收款跟踪" name="PaymentSource">
      </el-tab-pane>
      <el-tab-pane label="收款发布" name="PaymentReleased">
      </el-tab-pane>
    </el-tabs>
    <PaymentSource v-show="activeName=='PaymentSource'" :height='height-50'></PaymentSource>
    <PaymentReleased ref="PaymentReleased" v-show="activeName=='PaymentReleased'" :height='height-50'></PaymentReleased>
  </div>
</template>

<script>
import PaymentSource from './components/PaymentSource'
import PaymentReleased from './components/PaymentReleased'
export default {
  name: 'paymentSource',
  data () {
    return {
      activeName: "PaymentSource"
    }
  },
  props: {
    height: {
      type: Number,
      default: process.env.BASE_HEIGHT
    }
  },
  components: {
    PaymentSource,
    PaymentReleased,
  }
}
</script>
