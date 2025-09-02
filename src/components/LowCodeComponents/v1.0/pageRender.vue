<!--
 * @Author: etong
 * @Date: 2023-03-14 13:18:10
 * @LastEditTime: 2023-04-06 10:42:21
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\pageRender.vue
 * Think first, Program later
-->
<template>
  <component
    :is="viewTypeValue"
    :comp-config="component_list2"
    :data="compSourceDataList"
  />
</template>

<script>
// import FormVo from './voviews/form.vue'
// import TableVo from './voviews/table.vue'
export default {
  name: 'Template',
  components: {
    // FormVo,
    // TableVo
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
    viewTypeValue() {
      return this.viewsObj.get(this.view_type + '')
    }

  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    console.log('this$route.params', this.$route)
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  destroyed() {},
  methods: {
    /**
     * @description: 获取列表的配置 包括查询条件 按钮组
     * @return {*}
     */
    getConfig() {
      // const { component_list } = res_content
      // this.component_list = component_list // 将组件配置项赋值进去
    },
    /**
     * @description: 获取列表数据源
     * @return {*}
     */
    getDataSource() {

    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
