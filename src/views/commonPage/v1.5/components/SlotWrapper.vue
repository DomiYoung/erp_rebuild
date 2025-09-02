<template>
  <div class="slot-wrapper">
    <!-- 优先级1: 父组件传递的插槽 -->
    <slot v-if="hasParentSlot" :name="slotName" v-bind="slotProps">
    </slot>

    <!-- 优先级2: JSON配置的插槽 -->
    <SlotRenderer
      v-else-if="hasJsonSlot"
      :slot-config="jsonSlotConfig"
      :slot-props="slotProps"
      :context-data="contextData"
      @slot-event="$emit('slot-event', $event)"
    />

    <!-- 优先级3: 默认内容 -->
    <slot v-else name="default">
    </slot>
  </div>
</template>

<script>
import SlotRenderer from '@/components/LowCodeComponents/v1.5/core/SlotRenderer.vue'

export default {
  name: 'SlotWrapper',

  components: {
    SlotRenderer
  },

  props: {
    // 插槽名称
    slotName: {
      type: String,
      required: true
    },

    // 传递给插槽的属性
    slotProps: {
      type: Object,
      default: () => ({})
    },

    // 配置数据
    configData: {
      type: Object,
      default: () => ({})
    },

    // 上下文数据
    contextData: {
      type: Object,
      default: () => ({})
    },

    // 插槽类型（form/list/multiTab）
    slotType: {
      type: String,
      default: 'form'
    }
  },

  computed: {
    // 检查父组件是否传递了该插槽
    hasParentSlot() {
      return !!(this.$parent.$slots[this.slotName] || this.$parent.$scopedSlots[this.slotName])
    },

    // 检查JSON配置中是否定义了插槽
    hasJsonSlot() {
      const slotConfigs = this.getSlotConfigs()
      return !!(slotConfigs[this.slotName] || (slotConfigs.custom && slotConfigs.custom[this.slotName]))
    },

    // 获取JSON插槽配置
    jsonSlotConfig() {
      const slotConfigs = this.getSlotConfigs()
      return slotConfigs[this.slotName] || (slotConfigs.custom && slotConfigs.custom[this.slotName]) || null
    }
  },

  methods: {
    // 获取对应类型的插槽配置
    getSlotConfigs() {
      if (!this.configData || !this.configData.slotConfigs) {
        return {}
      }
      return this.configData.slotConfigs[this.slotType] || {}
    }
  }
}
</script>

<style lang="scss" scoped>
.slot-wrapper {
  display: contents; // 不影响布局
}
</style>
