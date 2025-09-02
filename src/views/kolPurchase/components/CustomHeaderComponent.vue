<template>
  <div :class="isClass ? 'flex_center_center w100' : ''">
    <div v-if="column.colDef.field === 'ExpertInformation'">
      <el-checkbox v-model="checkModel" @change="selectAll" />
      <span class="fS12 mgL10">{{ column.colDef.headerName }}</span>
    </div>
    <span v-else class="fS12 ">{{ column.colDef.headerName }}</span>
  </div>
</template>

<script>
export default {
  name: 'CustomHeaderComponent',
  data() {
    return {
      column: {},
      checkModel: false
    }
  },
  computed: {
    isClass() {
      const arr = ['ApprovalButton', 'ExecName']
      return arr.includes(this.column.colDef.field)
    }
  },
  created() {
    this.column = this.params.column
  },
  methods: {
    selectAll() {
      this.params.context.componentParent.handleSelectAll(this.checkModel)
    }
  }
}
</script>
<style scoped lang="scss">

</style>
