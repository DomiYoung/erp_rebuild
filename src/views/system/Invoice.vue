<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="待开票" name="StayOpenInvoice">
      </el-tab-pane>
      <el-tab-pane label="已开票" name="HasOpenInvoice">
      </el-tab-pane>
      <el-tab-pane label="已驳回" name="RejectOpenInvoice">
      </el-tab-pane>
    </el-tabs>
    <StayOpenInvoice v-show="activeName=='StayOpenInvoice'" :height='height-50'></StayOpenInvoice>
    <HasOpenInvoice v-show="activeName=='HasOpenInvoice'" :height='height-50'></HasOpenInvoice>
    <RejectOpenInvoice v-show="activeName=='RejectOpenInvoice'" :height='height-50'></RejectOpenInvoice>
  </div>
</template>

<script>
import StayOpenInvoice from './components/StayOpenInvoice'
import HasOpenInvoice from './components/HasOpenInvoice'
import RejectOpenInvoice from './components/RejectOpenInvoice'
export default {
  name: 'InvoiceIn',
  data () {
    return {
      activeName: "StayOpenInvoice"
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
    RejectOpenInvoice
  }
}
</script>
