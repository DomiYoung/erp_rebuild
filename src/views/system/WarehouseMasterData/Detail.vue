<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-09-06 10:41:22
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2024-07-26 10:18:28
 * @FilePath: \oak\src\views\finance\merchantBankAccount\Detail.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <CommonMasterData
      :is-can-copy="false"
      is-component="WarehouseMasterDataComponent"
      doc-model="Warehouse"
      query-name="Warehouse"
      back-path-map="/system/warehouseMasterData"
      modular-key="warehouse_jjflow"
      obj-name="仓库管理主数据"
      log-table="warehouse_tbl"/>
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

