<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="基础费率" name="BasicRate">
        <BasicRate v-show="activeName=='BasicRate'" :height="height-50"/>
      </el-tab-pane>
      <el-tab-pane label="折扣费率" name="DiscountRate">
        <keep-alive>
          <DiscountRate v-if="activeName=='DiscountRate'" :height="height-50"/>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="差异系数" name="DifFactor">
        <keep-alive>
          <DifFactor v-if="activeName=='DifFactor'" :height="height-50"/>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="收款方绑定" name="BindPayee">
        <keep-alive>
          <BindPayee v-if="activeName=='BindPayee'" :height="height-50"/>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="物流供应商" name="NcFreightProviderTableList">
        <keep-alive>
          <NcFreightProviderTableList v-if="activeName=='NcFreightProviderTableList'" :height="height-50"/>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="结算税率" name="NcFreightProviderTaxRateTableList">
        <keep-alive>
          <NcFreightProviderTaxRateTableList v-if="activeName=='NcFreightProviderTaxRateTableList'" :height="height-50"/>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>

</template>

<script>
import BasicRate from './BasicRate'
import DiscountRate from './DiscountRate'
import DifFactor from './DifFactor'
import BindPayee from './BindPayee'
import NcFreightProviderTableList from './NcFreightProviderTableList'
import NcFreightProviderTaxRateTableList from './NcFreightProviderTaxRateTableList'
export default {
  name: 'SettlementParameter',
  components: {
    BasicRate, DiscountRate, DifFactor, BindPayee, NcFreightProviderTableList, NcFreightProviderTaxRateTableList
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'BasicRate'
    }
  }
}
</script>
