<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-08-30 10:01:43
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-07 15:30:16
-->
<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :row-key="rowKey"
        module-prop="erp"
        doc-model-prop="MainDataCostCenter"
      />
    </div>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'

export default {
  name: 'MainDataCostCenter',
  components: { CommonList, CommonTable },
  data() {
    return {
      rowKey: 'id'
    }
  }
}
</script>

