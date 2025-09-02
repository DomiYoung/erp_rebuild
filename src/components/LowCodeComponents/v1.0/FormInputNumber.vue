<!--
 * @Description: 低代码数字输入组件（支持自动计算）
 * @Author: AI Assistant  
 * @Date: 2025-01-10
-->
<template>
  <div class="form-input-number">
    <el-input-number
      v-model="inputValue"
      :disabled="disabled"
      :precision="precision"
      :controls="controls"
      :min="min"
      :max="max"
      :placeholder="placeholder"
      :style="componentStyle"
      :class="componentClass"
      @change="handleChange"
      @blur="handleBlur"
      @focus="handleFocus"
    />
    <span v-if="showCalculatedHint && calculatedValue !== null" class="calculated-hint">
      (建议: {{ calculatedValue.toFixed(precision) }})
    </span>
  </div>
</template>

<script>
export default {
  name: 'FormInputNumber',
  inject: ['vo_info'],
  props: {
    value: {
      type: [Number, String],
      default: 0
    },
    disabled: {
      type: Boolean,
      default: false
    },
    precision: {
      type: Number,
      default: 2
    },
    controls: {
      type: Boolean,
      default: false
    },
    min: {
      type: Number,
      default: null
    },
    max: {
      type: Number,
      default: null
    },
    placeholder: {
      type: String,
      default: '请输入金额'
    },
    componentStyle: {
      type: [String, Object],
      default: () => ({ width: '100%' })
    },
    componentClass: {
      type: [String, Array],
      default: ''
    },
    // 自动计算配置
    autoCalculate: {
      type: Object,
      default: null
      // 格式: { sourceFields: ['field1', 'field2'], operation: 'subtract' }
    },
    // 是否显示计算建议
    showCalculatedHint: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      inputValue: this.value,
      calculatedValue: null
    }
  },
  watch: {
    value(newVal) {
      this.inputValue = newVal
    },
    inputValue(newVal) {
      this.$emit('input', newVal)
    },
    // 监听vo_info变化进行自动计算
    'vo_info': {
      handler() {
        this.performAutoCalculate()
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this.performAutoCalculate()
  },
  methods: {
    handleChange(value) {
      this.inputValue = value
      this.$emit('change', value)
    },
    handleBlur(event) {
      this.$emit('blur', event)
    },
    handleFocus(event) {
      this.$emit('focus', event)
    },
    // 执行自动计算
    performAutoCalculate() {
      if (!this.autoCalculate || !this.vo_info) {
        return
      }
      
      const { sourceFields, operation } = this.autoCalculate
      if (!sourceFields || sourceFields.length < 2) {
        return
      }
      
      const values = sourceFields.map(field => {
        return parseFloat(this.vo_info[field]) || 0
      })
      
      let result = 0
      switch (operation) {
        case 'subtract':
          result = values[0] - values[1]
          break
        case 'add':
          result = values.reduce((sum, val) => sum + val, 0)
          break
        case 'multiply':
          result = values.reduce((product, val) => product * val, 1)
          break
        case 'divide':
          result = values[1] !== 0 ? values[0] / values[1] : 0
          break
        default:
          result = 0
      }
      
      this.calculatedValue = result
      
      // 如果当前值为空或0，自动设置计算结果
      if (!this.inputValue || this.inputValue === 0) {
        this.inputValue = result > 0 ? result : 0
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.form-input-number {
  position: relative;
  
  .el-input-number {
    width: 100%;
    
    /deep/ .el-input__inner {
      text-align: left;
    }
  }
  
  .calculated-hint {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 12px;
    color: #909399;
    pointer-events: none;
    z-index: 10;
    background: white;
    padding: 0 4px;
  }
}
</style> 