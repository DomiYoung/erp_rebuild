<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :doc-model-prop="docModel"
    >
      <template slot="tax_rate" slot-scope="slotProps">
        <span>{{ taxRate(slotProps.row.tax_rate) }}</span>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'CelebKolStorageDetailModule',
  components: {
    CommonList
  },
  props: {},
  data() {
    return {
      module: 'celeb',
      docModel: 'CelebKolStorageDetailModule'
    }
  },
  computed: {
    taxRate() {
      return value => {
        // 处理成%显示
        return value ? value * 100 + '%' : ''
      }
    }
  },
  methods: {
  }
}
</script>
