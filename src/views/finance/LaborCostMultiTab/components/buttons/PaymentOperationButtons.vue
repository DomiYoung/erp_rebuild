<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 支付确认操作按钮组件
 * @FilePath: src/views/finance/LaborCostMultiTab/components/buttons/PaymentOperationButtons.vue
-->
<template>
  <div class="payment-operation-buttons">
    <el-button
      class="filter-item primary-btn hasIcon-btn"
      type="primary"
      round
      icon="el-icon-finished"
      :loading="loadingStates.transactionFlowLoading"
      @click="handleGetTransactionFlow"
    >
      流水获取
    </el-button>
    <el-button
      class="filter-item primary-btn hasIcon-btn"
      type="primary"
      round
      icon="el-icon-s-promotion"
      :loading="loadingStates.pushNcLoading"
      @click="handlePushToNc"
    >
      推送NC
    </el-button>
  </div>
</template>

<script>
export default {
  name: 'PaymentOperationButtons',
  props: {
    loadingStates: {
      type: Object,
      default: () => ({
        pushNcLoading: false,
        transactionFlowLoading: false
      })
    }
  },
  methods: {
    /**
     * 处理获取交易流水点击
     */
    handleGetTransactionFlow() {
      this.$emit('get-transaction-flow')
    },

    /**
     * 处理推送NC点击
     */
    handlePushToNc() {
      this.$emit('push-to-nc')
    }
  }
}
</script>

<style scoped>
.payment-operation-buttons {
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
