<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="待开票" name="StayOpenInvoiceDisp">
      </el-tab-pane>
      <el-tab-pane label="已开票" name="HasOpenInvoiceDisp">
      </el-tab-pane>
    </el-tabs>
    <StayOpenInvoice v-show="activeName=='StayOpenInvoiceDisp'" :height='height-50'></StayOpenInvoice>
    <HasOpenInvoice ref="HasOpenInvoiceDisp" v-show="activeName=='HasOpenInvoiceDisp'" :height='height-50'></HasOpenInvoice>
  </div>
</template>

<script>
import StayOpenInvoice from './components/StayOpenInvoice'
import HasOpenInvoice from './components/HasOpenInvoice'
export default {
  name: 'InvoiceDispose',
  data () {
    return {
      activeName: "StayOpenInvoiceDisp"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    StayOpenInvoice,
    HasOpenInvoice,
  }
}
</script>
