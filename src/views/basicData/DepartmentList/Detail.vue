<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-08-30 10:11:29
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-05 19:38:27
-->
<template>
  <div>
    <CommonMasterData
      :is-can-restore="false"
      :is-can-disable="false"
      :business-type="6"
      is-component="CmtDepartmentDetail"
      doc-model="MainDataDepartment"
      query-name="GetDepartmentList"
      back-path-map="/basicData/erp/commonList/departmentList"
      modular-key="department_jjflow"
      obj-name="部门"
      log-table="erpa_department_tbl" />
  </div>
</template>

<script>
import CommonMasterData from '@/components/CommonMasterData'
export default {
  name: 'DepartmentDetail',
  components: {
    CommonMasterData
  },
  data() {
    return {

    }
  }
}
</script>
