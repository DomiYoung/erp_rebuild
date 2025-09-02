<!--
 * @Author: etong
 * @Date: 2023-03-13 15:23:12
 * @LastEditTime: 2023-03-22 16:42:46
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\InputComp.vue
 * Think first, Program later
-->
<template>
  <!-- 普通输入框 -->
  <div :style="{width: item.width || '180px'}">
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
    <div
      v-else
      :class="exposeSpecificClass(parentKey,childFormIndex,item.key)"
      :style="item.textStyle||{}"
      class="form-input-text">
      <span v-if="prepend" class="prepend-msg">{{ prepend }}</span>
      <span class="text">{{ val || '-' }}</span>
      <span v-if="append" class="append-msg">{{ append }}</span>
    </div>
  </div>
</template>

<script>
import FormMixin from '../shared/FormMixins'

export default {
  name: 'FormInput',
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
  computed: {
    // 前置符号
    prepend() {
      // 兼容性处理
      if (this.item.prepend) {
        return this.item.prepend
      } else if (this.item.prependMsg) {
        return this.item.prependMsg
      } else if (this.item.prefixMsg) {
        return this.item.prefixMsg
      } else {
        return ''
      }
    },
    // 后置符号
    append() {
      // 兼容性处理
      if (this.item.append) {
        return this.item.append
      } else if (this.item.appendMsg) {
        return this.item.appendMsg
      } else if (this.item.suffixMsg) {
        return this.item.suffixMsg
      } else {
        return ''
      }
    }
  },
  watch: {},
  created() {
  },
  mounted() {

  },
  destroyed() {},
  methods: {

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
