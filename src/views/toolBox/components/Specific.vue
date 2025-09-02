<template>
  <div>
    <div v-if="specificFieldResult&&specificFieldResult.length" class="mg_bom_10 fz-ll font-16" >
      <span v-for="(s,i) in specificFieldResult" :key="i" class="mar-10" >
        <span>总{{ s.specific_field }}:</span>
        <span>{{ amountFormat(s.specific_value) }}</span>;
      </span>
    </div>
  </div>
</template>

<script>
import { amountFormat } from '@/utils/index'

export default {
  props: {
    specificFieldResult: {
      type: Array
    }
  },
  data() {
    return {
    }
  },
  methods: {
    amountFormat
  }
}
</script>

<style lang='scss' scoped>

.font-16{
  font-size: 16px;
  // font-weight: 700;
}
.mar-10{
  margin-left: 10px;
}
</style>
