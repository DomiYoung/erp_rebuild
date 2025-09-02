<template>
  <div class="price_home color7f mgR5">
    <div class="label fS12">
      {{ label }}
    </div>
    <div class="value fS14">
      ¥{{ number_format(value) }}
    </div>
  </div>
</template>

<script>
import {number_format } from '@/utils/index'
export default {
  name: 'PriceCom',
  props: {
    label: {
      type: String,
      default: ''
    },
    value: {
      type: [String, Number],
      default: ''
    }
  },
  methods: {
    number_format
  }
}
</script>

<style lang='scss' scoped>
.price_home {
  line-height: 20px;
  border: 1px solid #cfd9e1;
  text-align: center;
  align-self: center;
  display: flex;
}
.label {
  padding: 0 5px;
  background: #f2f2f3;
}
.value {
  border-left: 1px solid #cfd9e1;
  padding: 0 5px;
  color: #a30014;
}
</style>
