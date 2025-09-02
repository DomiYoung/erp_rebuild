<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 匹配明细弹窗组件
 * @FilePath: src/views/finance/LaborCostMultiTab/components/dialogs/MatchDetailsDialog.vue
-->
<template>
  <el-dialog
    title="匹配明细"
    :visible.sync="dialogVisible"
    width="70%"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="handleCancel"
  >
    <!-- 头部信息 -->
    <div class="dialog-header-desc">
      <el-descriptions :column="3" border size="small">
        <el-descriptions-item label="业务类型">
          {{ matchData.business_type || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="支付金额 (元)">
          {{ matchData.payment_amount || '0.00' }}
        </el-descriptions-item>
        <el-descriptions-item label="差异金额 (元)">
          <span
            :class="{ 'difference-negative': parseFloat(matchData.differenceAmount || 0) < 0 }"
            :style="{ color: parseFloat(matchData.differenceAmount || 0) < 0 ? '#F56C6C' : 'inherit' }"
          >
            {{ matchData.differenceAmount || '0.00' }}
          </span>
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <!-- 明细表格 -->
    <MatchDetailsTable
      ref="matchDetailsTable"
      :data="matchData.detail_list"
      @amount-change="handleAmountChange"
    />

    <div slot="footer" class="dialog-footer">
      <el-button @click="handleCancel">取消</el-button>
      <el-button
        type="primary"
        :loading="loading"
        @click="handleSave"
      >
        确定
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
import MatchDetailsTable from '../tables/MatchDetailsTable.vue'

export default {
  name: 'MatchDetailsDialog',
  components: {
    MatchDetailsTable
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    },
    matchData: {
      type: Object,
      default: () => ({
        header: {},
        details: []
      })
    }
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible
      },
      set(value) {
        if (!value) {
          this.handleCancel()
        }
      }
    }
  },

  watch: {
    visible(newVal) {
      if (newVal && this.$refs.matchDetailsTable) {
        // 对话框打开时清除之前的验证状态
        this.$nextTick(() => {
          this.$refs.matchDetailsTable.clearValidation()
        })
      }
    }
  },
  methods: {
    /**
     * 处理金额变化
     */
    handleAmountChange(changeData) {
      // changeData 包含 { index, value }
      this.calculateDifference()
    },

    /**
     * 计算差异金额
     */
    calculateDifference() {
      const totalMatchedAmount = this.matchData.detail_list.reduce(
        (sum, item) => sum + (item.amount || 0),
        0
      )
      const difference = this.matchData.payment_amount - totalMatchedAmount

      // 更新差异金额
      this.$set(this.matchData, 'differenceAmount', difference.toFixed(2))
    },

    /**
     * 处理保存
     */
    async handleSave() {
      try {
        // 验证表格数据
        const isValid = await this.$refs.matchDetailsTable.validate()
        if (!isValid) {
          this.$message.warning('请检查并修正表格中的错误信息')
          return
        }

        // 检查是否有未填写的必填字段
        const hasEmptyAmount = this.matchData.detail_list.some(item =>
          item.amount === null || item.amount === undefined || item.amount === ''
        )

        if (hasEmptyAmount) {
          this.$message.warning('请填写所有行的支付匹配金额')
          return
        }

        this.$emit('save', { ...this.matchData })
      } catch (error) {
        console.error('Validation error:', error)
        this.$message.error('数据验证失败，请检查输入内容')
      }
    },

    /**
     * 处理取消
     */
    handleCancel() {
      // 清除验证状态
      if (this.$refs.matchDetailsTable) {
        this.$refs.matchDetailsTable.clearValidation()
      }
      this.$emit('cancel')
    }
  }
}
</script>

<style scoped>
.dialog-header-desc {
  margin-bottom: 16px;
}

.dialog-footer {
  text-align: right;
}

.difference-negative {
  color: #F56C6C;
  font-weight: bold;
}

/* 描述列表样式优化 */
.el-descriptions {
  margin-bottom: 20px;
}

.el-descriptions .el-descriptions-item__label {
  font-weight: bold;
  color: #606266;
}
</style>
