<!-- CustomTooltip.vue -->
<template>
  <div class="custom-tooltip ">
    <!-- 审批过程 -->
    <div class="fontW mgB10" >审批过程</div>
    <div class="flex_column_start minht col fS13 lh20">
      <div v-for="(item,index) in list" :key="index">
        <span>{{ item }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CustomTooltip',
  data() {
    return {
      params: null,
      list: []
    }
  },
  created() {
    this.list = this.params.data.appval_rute_list
  }
}
</script>

<style lang="scss" scoped>
.custom-tooltip {
  padding: 10px;
  background-color: #f9f9f9;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-shadow: 3px 3px 3px rgba(0,0,0,0.2);
}
</style>
