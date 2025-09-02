<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-09-06 10:41:22
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-06-20 17:58:57
 * @FilePath: \oak\src\views\finance\merchantBankAccount\Detail.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <CommonMasterData
      is-component="ShopManagementMasterDataComponent"
      doc-model="Shop"
      query-name="GetShop"
      back-path-map="/system/ShopManagementMasterData"
      modular-key="shop_jjflow"
      obj-name="店铺主数据"
      log-table="shop_tbl"/>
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

