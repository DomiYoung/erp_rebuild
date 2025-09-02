<template>
  <div>
    <CommonTable
      ref="CommonTable"
      :list="detail_list"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :total="0"
    />

  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
export default {
  name: 'OrderDetail',
  components: {
    CommonTable
  },
  props: {
    detail_list: {
      type: Array,
      default: () => []
    },
    fieldConf: {
      type: Object,
      default: () => {}
    },
    listLoading: {
      type: Boolean,
      default: false
    }
  }
}
</script>
