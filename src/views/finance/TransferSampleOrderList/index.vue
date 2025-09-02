<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="样品单对比" name="SampleOrderConstrast">
        <SampleOrderConstrast v-show="activeName=='SampleOrderConstrast'" :height='height-50' />
      </el-tab-pane>
      <el-tab-pane label="原单" name="SourceOrder">
        <SourceOrder v-show="activeName=='SourceOrder'" :height='height-50' />
      </el-tab-pane>
      <el-tab-pane label="转ERP下单" name="TransferOrder">
        <TransferOrder v-show="activeName=='TransferOrder'" :height='height-50'/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import SampleOrderConstrast from "./SampleOrderConstrast";
import SourceOrder from "./SourceOrder";
import TransferOrder from "./TransferOrder";
export default {
  name: 'TransferSampleOrderList',
  data () {
    return {
      activeName: "SampleOrderConstrast"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    SampleOrderConstrast,
    SourceOrder,
    TransferOrder
  },
  methods: {
    checkPermissionByMeta,
  },
  created() {
    
  },
}
</script>
<style scoped lang="scss">

</style>
