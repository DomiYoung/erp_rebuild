<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
       <!-- <el-tab-pane label="test" name="test">
      </el-tab-pane> -->
      <el-tab-pane label="月度确认收入" name="MonthlyRecognizedIncome">
      </el-tab-pane>
      <el-tab-pane label="订单转换数据" name="OrderConversion">
      </el-tab-pane>
      <el-tab-pane label="月度收入查漏" name="MonthlyIncomeFind">
      </el-tab-pane>
      <el-tab-pane label="收入确认异常" name="IncomeFailed"></el-tab-pane>
    </el-tabs>
    <MonthlyRecognizedIncome v-show="activeName=='MonthlyRecognizedIncome'" :height='height-50'></MonthlyRecognizedIncome>
    <OrderConversion ref="OrderConversion" v-show="activeName=='OrderConversion'" :height='height-50'></OrderConversion>
    <MonthlyIncomeFind v-show="activeName=='MonthlyIncomeFind'" :height='height-50'></MonthlyIncomeFind>
    <IncomeFailed v-show="activeName=='IncomeFailed'" :height='height-50'></IncomeFailed>
    <!-- <test v-show="activeName=='test'" :height='height-50'></test> -->
  </div>
</template>

<script>
import MonthlyRecognizedIncome from './components/MonthlyRecognizedIncome'
import OrderConversion from './components/OrderConversion'
import MonthlyIncomeFind from './components/MonthlyIncomeFind'
import IncomeFailed from './components/IncomeFailed'
import test from './components/test'
export default {
  name: 'InvoiceDispose',
  data () {
    return {
      activeName: "MonthlyRecognizedIncome"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    test,
    MonthlyRecognizedIncome,
    OrderConversion,
    MonthlyIncomeFind,
    IncomeFailed
  }
}
</script>
