<!--
 * @Author: etong
 * @Date: 2023-03-13 16:16:31
 * @LastEditTime: 2023-03-31 15:30:24
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\FormulaComp.vue
 * Think first, Program later
-->

<template>
  <amis-render :schema="schema" :data="data"/>
</template>

<script>
// import { InputFormula } from 'amis'
// import 'amis/dist/amis.css' // 引入 Amis 样式
// import amisRender from 'amis/lib/renderers/AmisRender'

export default {
  name: 'FormulaEditor',
  components: {
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      schema: {
        type: 'form',
        title: 'Input Formula Example',
        controls: [
          {
            type: 'input-formula',
            name: 'formula',
            label: 'Formula',
            value: '1 + 1'
          }
        ]
      },
      data: {}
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
