<template>
  <div>
    <CommonMasterData
      is-component="CmtMaterialDetail"
      doc-model="ProductMaterialMrp"
      query-name="GetProductMaterialMrp"
      back-path-map="materialList"
      modular-key="product_material_mrp_jjflow"
      obj-name="物料"
      log-table="product_material_mrp_tbl" />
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
