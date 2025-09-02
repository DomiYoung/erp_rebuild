<template>
  <div class="flex text-right lh20">
    <div class="label">
      {{ label }}
    </div>
    <div class="value">
      {{ value }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'LabelValue',
  props: {
    label: {
      type: String,
      default: ''
    },
    value: {
      type: [String, Number],
      default: ''
    }
  }
}
</script>

<style lang='scss' scoped>
.label {
  flex: 1.5;
  text-align: right;
  margin-right: 20px;
}
.value {
  flex: 1;
  text-align: left;
  font-size: 12px;
  color: #F57723;
}
</style>
