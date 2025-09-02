<template>
  <!-- 日期选择框 -->
  <div
    :style="item.style||{}"
    class="form-item-box">
    <el-date-picker
      v-if="!getTextModel"
      v-model="val"
      :disabled="getDisabled"
      :placeholder="getPlaceholder(item)"
      :picker-options="item.pickerOptions ? handlerDate(item.pickerOptions) : () => false"
      :clearable="getClearableStatus(true)"
      v-bind="$attrs"
      class="form-date-item"
      type="date"
      style="width: 100%"
      value-format="yyyy-MM-dd"
      v-on="$listeners"
      @blur="e => onBlur(item, e)"
      @focus="e => onFocus(item, e)"/>
    <div
      v-else
      :class="exposeSpecificClass(parentKey,childFormIndex,item.key)"
      :style="item.textStyle||{}"
      class="form-input-text">{{ val || '-' }}</div>
  </div>
</template>

<script>
import FormMixin from '../shared/FormMixins'

export default {
  name: 'FormDatePicker',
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
