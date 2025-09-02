<template>
  <div :style="{background:customStyle || '#F2F3F5'}" class="custom-header">
    <span>{{ column.colDef.headerName }}</span>
    <el-tooltip
      v-if="column.colDef.remark"
      :content="column.colDef.remark"
      :disabled="!column.colDef.remark"
      effect="dark">
      <i class="el-icon-warning"></i>
    </el-tooltip>
  </div>
</template>

<script>
export default {
  name: 'CustomHeaderComponent',
  data() {
    return {
      column: {},
      customStyle: ''
    }
  },
  created() {
    this.column = this.params.column
    this.customStyle = this.column.colDef.color
  }
}
</script>
<style scoped lang="scss">
.custom-header {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  border: none; /* 取消默认的边框 */
  box-sizing: border-box;
  color: #333;
    font-size: 12px;
    padding: 0 5px;
}
.header-right {
  .custom-header {
    justify-content: flex-end;
  }
}
</style>
