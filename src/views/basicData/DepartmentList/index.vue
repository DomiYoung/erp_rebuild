<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-08-30 10:01:43
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-07 15:29:22
-->
<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :row-key="rowKey"
        module-prop="erp"
        doc-model-prop="MainDataDepartment"
      />
    </div>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'

export default {
  name: 'DepartmentList',
  components: { CommonList },
  data() {
    return {
      rowKey: 'id'
    }
  }
}
</script>

