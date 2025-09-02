<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-12-19 17:53:00
 * @LastEditors: your name
 * @LastEditTime: 2023-11-24 10:39:09
 * @FilePath: \oak\src\views\product\ClassifyManage.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container padding-10-container">
    <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="财务分类" name="FinanceClassify">
        <FinanceClassify v-if="activeName=='FinanceClassify'" ref="FinanceClassify"/>
      </el-tab-pane>
      <el-tab-pane label="业务分类" name="BusinessClassification">
        <BusinessClassification v-if="activeName=='BusinessClassification'" ref="BusinessClassification"/>
      </el-tab-pane>
      <el-tab-pane label="采购分类" name="ProcurementClassification">
        <ProcurementClassification v-if="activeName=='ProcurementClassification'" ref="ProcurementClassification"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import BusinessClassify from './components/BusinessClassify'
import BusinessClassification from './components/BusinessClassification'
import ProcurementClassification from './components/ProcurementClassification'
import FinanceClassify from './components/FinanceClassify'
export default {
  name: 'BrandFiles',
  components: { BusinessClassify, FinanceClassify, BusinessClassification,ProcurementClassification },
  props: {},
  data() {
    return {
      activeName: 'BusinessClassification'
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    handleClick(tab, event) {
      this.$refs[tab.name] && this.$refs[tab.name].resizeTable()
    }
  }
}
</script>
