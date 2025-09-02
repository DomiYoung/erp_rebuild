<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="余额" name="Balance"/>
      <el-tab-pane label="明细" name="Detailed"/>
    </el-tabs>
    <Detailed v-show="activeName=='Detailed'" :height="height-50"/>
    <Balance v-show="activeName=='Balance'" :height="height-50" @handleLook="handleLook"/>
  </div>
</template>

<script>
import Balance from './Balance'
import Detailed from './Detailed'
export default {
  name: 'IcomeExpendList',
  components: {
    Balance,
    Detailed
  },
  props: {
    height: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      activeName: 'Balance',
      BalanceForm: {}
    }
  },
  methods: {
    handleLook() {
      this.activeName = 'Detailed'
    }
  }
}
</script>
