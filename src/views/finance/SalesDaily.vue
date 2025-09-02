<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="出库日报" name="OutstoreDaily">
      </el-tab-pane>
      <el-tab-pane label="收入日报" name="IncomeDaily">
      </el-tab-pane>
    </el-tabs>
    <OutstoreDaily v-show="activeName=='OutstoreDaily'" :height='height-50'></OutstoreDaily>
    <IncomeDaily v-show="activeName=='IncomeDaily'" :height='height-50'></IncomeDaily>
  </div>
</template>
<script>
import OutstoreDaily from './components/OutstoreDaily';
import IncomeDaily from './components/IncomeDaily';
export default {
  name: 'listOut',
  data () {
    return {
      activeName: "OutstoreDaily"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    OutstoreDaily,
    IncomeDaily,
  },
}
</script>
<style scoped lang="scss">

</style>
