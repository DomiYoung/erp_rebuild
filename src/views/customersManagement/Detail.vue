<template>
  <div>
    <CommonMasterData
      :is-can-disable="false"
      :is-can-restore="false"
      is-component="Customer"
      doc-model="CompanyArchive"
      query-name="CompanyArchive"
      obj-name="客商一览"
      log-table="erpa_company_archive"
      modular-key="company_archive_jjflow"
      back-path-map="customersManagementList"/>
  </div>
</template>

<script>
import CommonMasterData from '@/components/CommonMasterData'
export default {
  name: 'CustomersManagementDetail',
  components: {
    CommonMasterData
  },
  data() {
    return {

    }
  }
}
</script>
