<!--
 * @Author: etong
 * @Date: 2023-03-13 15:23:25
 * @LastEditTime: 2023-03-13 20:26:18
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\ReferenceFormSelect.vue
 * Think first, Program later
-->
<template>
  <div
    :style="item.style||{}"
    :class="`form-unqiue-${item.key} ${getTextModel ? '' : 'wti-untext-box'}`"
    class="form-item-box">
    <el-select
      v-if="!getTextModel"
      v-model="val"
      :disabled="getDisabled"
      :placeholder="getSelectPlaceholder(item)"
      v-bind="$attrs"
      :clearable="getClearableStatus(false)"
      style="width:100%"
      v-on="$listeners">
      <el-option
        v-for="option in item.options"
        :key="option.value"
        :disabled="option.disabled"
        :label="option.label"
        :value="option.value"/>
    </el-select>
    <div v-else :class="exposeSpecificClass(parentKey,childFormIndex,item.key)" :style="item.textStyle||{}" class="form-input-text">{{ textModelValue || '-' }}</div>
  </div>
</template>

<script>
import FormMixin from '../shared/FormMixins'

export default {
  name: 'ReferenceFormSelect',
  components: {
  },
  directives: {
  },
  mixins: [FormMixin],
  props: {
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
