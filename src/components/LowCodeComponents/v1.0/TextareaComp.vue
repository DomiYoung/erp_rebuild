<!--
 * @Author: etong
 * @Date: 2023-03-13 20:22:42
 * @LastEditTime: 2023-03-13 20:23:10
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\FormTextarea.vue
 * Think first, Program later
-->
<template>
  <!-- 普通输入框 -->
  <div
    :style="item.style||{}"
    :class="`form-unqiue-${item.key} ${getTextModel ? '' : 'wti-untext-box'}`"
    class="form-input-box form-item-box">
    <el-input
      v-if="!getTextModel"
      v-model.trim="val"
      :placeholder="getPlaceholder(item)"
      :disabled="getDisabled"
      :clearable="getClearableStatus(true)"
      v-bind="$attrs"
      type="text"
      v-on="$listeners"
      @blur="e => onBlur(item, e)"
      @focus="e => onFocus(item, e)">
      <template v-if="prepend" slot="prepend">{{ prepend }}</template>
      <template v-if="append" slot="append">{{ append }}</template>
    </el-input>
    <div v-else :class="exposeSpecificClass(parentKey,childFormIndex,item.key)" :style="item.textStyle||{}" class="form-input-text">
      <span v-if="prepend" class="prepend-msg">{{ prepend }}</span>
      <span class="text">{{ val || '-' }}</span>
      <span v-if="append" class="append-msg">{{ append }}</span>
    </div>
  </div>
</template>

<script>
import FormMixin from '../shared/FormMixins'

export default {
  name: 'FormTextarea',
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
