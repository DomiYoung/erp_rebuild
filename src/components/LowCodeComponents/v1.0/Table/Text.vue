<!--
 * @Author: etong
 * @Date: 2023-03-24 16:05:56
 * @LastEditTime: 2023-04-26 17:33:17
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\Table\Text.vue
 * Think first, Program later
-->
<template>
  <span> {{ formattedValue(item, scopeRow) }}</span>
</template>

<script>

export default {
  name: 'TextComp',
  components: {
  },
  directives: {
  },
  props: {
    item: {
      type: Object,
      default: () => ({})
    },
    scopeRow: {
      type: Object,
      required: true
    }
  },
  data() {
    return {

    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
  },
  destroyed() {},
  methods: {
    formattedValue(item, scopeRow) {
      const value = scopeRow && scopeRow[item.field_code]
      const formatMap = {
        number: () => this.number_format(value),
        int: () => this.number_format(value, 0),
        int4: () => this.number_format(value, 4),
        int6: () => this.number_format(value, 6),
        int8: () => this.number_format(value, 8),
        datetime: () => this.parseTime(value, '{y}-{m}-{d}'),
        time: () => this.parseTime(value),
        percent: () => (value ? this.formatFloat(value) + '%' : '0%')
      }

      const formatter = formatMap[item.field_type] || (() => value)
      return formatter()
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
