<!--
 * @Author: etong
 * @Date: 2023-03-16 16:25:14
 * @LastEditTime: 2023-05-08 19:38:31
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\DynamicParse.vue
 * Think first, Program later
-->
<template>
  <component
    :is="loadedComponent"
    v-bind="$attrs"
    v-on="$listeners"
  />
</template>

<script>

export default {
  name: 'DynamicParse',
  components: {
  },
  directives: {
  },
  props: {
    // 组件类型
    componentType: {
      type: [String, Number],
      required: true
    }
  },
  data() {
    return {
      loadedComponent: null
    }
  },
  computed: {
    /**
     * @description: 转换组件类型 从code转成 组件类型
     * @return {*}
     */
    compValue: function(ctx) {
      console.log(ctx.componentType)
      const { componentType } = ctx
      const compValue = componentType && componentType.replace(componentType[0], componentType[0].toUpperCase()) + 'Comp'
      return compValue
    }
  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  async created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.loadComponent()
  },
  destroyed() {},
  methods: {
    async loadComponent() {
      // 异步加载组件
      const component = await import(`@/components/LowCodeComponents/v1.0/${this.compValue}.vue`)
      // 将组件注册为局部组件
      this.loadedComponent = component.default || component
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
