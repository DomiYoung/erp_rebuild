<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-09-25 17:22:55
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-20 16:55:23
 * @FilePath: \oak\src\views\brandTarget\components\SwitchBase\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="switch">
    <el-switch
      v-model="internalValue"
      :width="94"
      :active-value="0"
      :inactive-value="1"
      class="switchCom"
      active-color="#4D939F"
      inactive-color="#13C19F"
      active-text="财务预算"
      inactive-text="业务预测"
      @change="switchHandle"
    />
  </div>
</template>
<script>
export default {
  name: 'SwitchBase',
  data() {
    return {
      internalValue: this.value
    }
  },
  props: {
    value: {
      type: Number,
      default: 1
    }
  },
  watch: {
    value(newVal) {
      this.internalValue = newVal;
    },
    internalValue(newVal) {
      this.$emit('input', newVal);
    }
  },
  methods: {
    switchHandle() {
      this.$emit('switch', this.internalValue)
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.switchCom {
  .el-switch__label--left{
    position: relative;
    left: 86px;
    color: #fff;
    z-index: -1111;
  }
  .el-switch__label--right{
    position: relative;
    right: 86px;
    color: #fff;
    z-index: -1111;
  }
  .el-switch__label.is-active{
    z-index: 1111;
    color: #fff;
  }

  .el-switch__label--left{
    position: relative;
    left: 86px;
    color: #fff;
    z-index: -1111;
  }
  .el-switch__label--right{
    position: relative;
    right: 86px;
    color: #fff;
    z-index: -1111;
  }
  .el-switch__label--right.is-active{
    z-index: 1111;
    color: #fff !important;
  }
  .el-switch__label--left.is-active{
    z-index: 1111;
    color: #9c9c9c !important;
  }
  .el-switch__core {
  padding: 11px 0px;
  }
  .el-switch.is-checked .el-switch__core::after {
      left: 100%;
      margin-left: -18px;
  }
  .el-switch__core:after {
  top: 3px;
  }
  .el-switch__label * {
    color: #fff;
  }
}

</style>
