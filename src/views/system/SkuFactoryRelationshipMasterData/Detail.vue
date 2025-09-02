<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-09-06 10:41:22
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-01-22 11:05:25
 * @FilePath: \oak\src\views\finance\merchantBankAccount\Detail.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <CommonMasterData
      is-component="SkuFactoryRelationshipMasterDataComponent"
      doc-model="MapleMaterialFactory"
      :is-show-submit-review-btn="false"
      query-name="GetMapleMaterialFactory"
      back-path-map="/system/skuFactoryRelationshipMasterData"
      modular-key="maple_material_factory_jjflow"
      obj-name="SKU工厂关系主数据"
      log-table="maple_material_factory_tbl"
    />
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

