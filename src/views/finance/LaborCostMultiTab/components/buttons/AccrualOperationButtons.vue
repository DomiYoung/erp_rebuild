<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 计提汇总操作按钮组件
 * @FilePath: src/views/finance/LaborCostMultiTab/components/buttons/AccrualOperationButtons.vue
-->
<template>
  <div class="accrual-operation-buttons">
    <el-button
      class="filter-item primary-btn hasIcon-btn"
      type="primary"
      round
      icon="el-icon-s-data"
      @click="handleCreateEstimate"
    >
      成本预估
    </el-button>
    <el-button
      class="filter-item primary-btn hasIcon-btn"
      type="primary"
      round
      icon="el-icon-s-promotion"
      :loading="loadingStates.pushLoading"
      @click="handlePushToNc"
    >
      推送预估及冲销
    </el-button>
  </div>
</template>

<script>
export default {
  name: 'AccrualOperationButtons',
  props: {
    loadingStates: {
      type: Object,
      default: () => ({
        pushLoading: false,
        estimationLoading: false
      })
    }
  },
  methods: {
    /**
     * 处理成本预估点击
     */
    handleCreateEstimate() {
      this.$emit('create-estimate')
    },

    /**
     * 处理推送到NC点击
     */
    handlePushToNc() {
      this.$emit('push-to-nc')
    }
  }
}
</script>

<style scoped>
.accrual-operation-buttons {
  display: flex;
  gap: 10px;
}

.filter-item {
  margin-right: 10px;
}

.primary-btn {
  background-color: #409EFF;
  border-color: #409EFF;
}

.hasIcon-btn {
  padding: 10px 20px;
}
</style>
