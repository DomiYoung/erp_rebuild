<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-08-30 10:11:29
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-05 19:38:38
-->
<template>
  <div>
    <CommonMasterData
      :business-type="7"
      is-component="CmtCostCenterDetail"
      doc-model="MainDataCostCenter"
      query-name="GetCostCenterList"
      back-path-map="/basicData/erp/commonList/mainDataCostCenter"
      modular-key="product_material_mrp_jjflow"
      obj-name="成本中心"
      log-table="cost_center_tbl" />
  </div>
</template>

<script>
import CommonMasterData from '@/components/CommonMasterData'
export default {
  name: 'MaterialDetail',
  components: {
    CommonMasterData
  },
  data() {
    return {

    }
  }
}
</script>
