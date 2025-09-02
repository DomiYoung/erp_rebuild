<!-- CustomTooltip.vue -->
<template>
  <div class="custom-tooltip ">
    <!-- 推荐理由 -->
    <div class="flex_column_start col fS13 lh20">
      <span :style="{ 'white-space': 'pre-wrap' }" v-html="params.data.remark">
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReasonsTooltip',
  data() {
    return {
    }
  },
}
</script>

<style lang="scss" scoped>
.custom-tooltip {
  max-width: 600px;
  padding: 10px;
  background-color: #f9f9f9;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-shadow: 3px 3px 3px rgba(0,0,0,0.2);
}
</style>
