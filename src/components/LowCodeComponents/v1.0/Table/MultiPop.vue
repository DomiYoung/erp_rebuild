<template>
  <el-popover
    :width="popoverWidth(filterBoolObj(scope.row[item.field_code]))"
    popper-class="nickname-tooltip-container"
    placement="right"
    trigger="click">
    <table class="custome-show-tip-table">
      <template v-for="(temp, index) in filterBoolObj(scope.row[item.field_code])">
        <tr v-if="shouldShowRow(index, filterBoolObj(scope.row[item.field_code]))" :key="index">
          <td v-for="n in 4" :key="n">
            {{ getCellContent(index, n, filterBoolObj(scope.row[item.field_code])) }}
          </td>
        </tr>
      </template>
    </table>
    <span slot="reference" class="primarycolor cp">
      {{ getPopoverLabel(filterBoolObj(scope.row[item.field_code])) }}
    </span>
  </el-popover>
</template>
<script>

export default {
  name: 'MultiPop',
  components: {
  },
  directives: {
  },
  props: {
  },
  data() {
    return {

    }
  },
  computed: {
    popoverWidth() {
      return (filteredList) => filteredList.length > 1 ? '600' : '150'
    },
    shouldShowRow() {
      return (index, filteredList) => filteredList.length > 4 && index % 4 === 0
    },
    getCellContent() {
      return (rowIndex, columnIndex, filteredList) => {
        const index = rowIndex + columnIndex - 1
        return index ? filteredList[index] : ''
      }
    },
    getPopoverLabel() {
      return (filteredList) => {
        const count = filteredList.length
        return (count > 1 ? (`${count}`) : '') + (filteredList[0] || '全部')
      }
    }
  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
