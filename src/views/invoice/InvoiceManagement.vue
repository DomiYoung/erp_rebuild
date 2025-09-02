<!--
 * @Author: yangtao yangtao@shjinjia.com.cn
 * @Date: 2024-01-26 11:45:05
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-01-26 17:57:10
 * @FilePath: \oak\src\views\invoice\InvoiceManagement.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="销项发票" name="OutputInvoice">
        <OutputInvoice v-show="activeName=='OutputInvoice'" ref="OutputInvoice"/>
      </el-tab-pane>
      <el-tab-pane label="退票页面" name="RefundInvoice">
        <RefundInvoice v-show="activeName=='RefundInvoice'" ref="RefundInvoice" />
      </el-tab-pane>
      <el-tab-pane label="开票趋势图" name="InvoiceStatistics">
        <InvoiceStatistics v-if="activeName=='InvoiceStatistics'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import OutputInvoice from './components/OutputInvoice'
import RefundInvoice from './components/RefundInvoice'
import InvoiceStatistics from './components/InvoiceStatistics'
export default {
  name: 'InvoiceManagement',
  components: { OutputInvoice, RefundInvoice, InvoiceStatistics },
  data() {
    return {
      activeName: 'OutputInvoice'
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    handleClick(tab, event) {
      this.$refs[tab.name] && tab.index < 2 && this.$refs[tab.name].resizeTable()
    }
  }
}
</script>
