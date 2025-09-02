<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 人力成本支付确认标签页组件
 * @FilePath: src/views/finance/LaborCostMultiTab/components/PaymentConfirmTab.vue
-->
<template>
  <div class="payment-confirm-tab">
    <CommonList
      ref="paymentConfirmList"
      :doc-model-prop="config.docModel"
      :module-prop="config.module"
      :custom-json="config.modelCode"
    >
      <!-- 顶部操作按钮插槽 -->
      <template slot="listTopRightOprSlots">
        <PaymentOperationButtons
          :loading-states="loadingStates"
          @get-transaction-flow="handleGetTransactionFlow"
          @push-to-nc="handlePushToNc"
        />
      </template>

      <!-- 表格操作列插槽 -->
      <template slot="match_type" slot-scope="{ row }">
        <el-link type="text" @click="handleViewMatchDetails(row)">
          {{ row.match_type }}
        </el-link>
      </template>

      <!-- 表格操作列插槽 -->
      <template slot="contextMenuListSlots" slot-scope="{ scopeRow }">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleDeleteMatchDetails(scopeRow)">
          <span>删除</span>
        </el-dropdown-item>
      </template>

      <!-- 自定义弹窗插槽 -->
      <template slot="listCustomeSlot">
        <MatchDetailsDialog
          :visible="matchDialog.visible"
          :loading="matchDialog.loading"
          :match-data="matchDialog.data"
          @save="handleMatchDetailsSave"
          @cancel="handleMatchDetailsCancel"
        />
      </template>
    </CommonList>
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList/index.vue'
import PaymentOperationButtons from './buttons/PaymentOperationButtons.vue'
import MatchDetailsDialog from './dialogs/MatchDetailsDialog.vue'
import { paymentConfirmMixin } from '../mixins/paymentConfirmMixin'
import { getTransactionFlow, pushToNc, getMatchDetails, DeleteMatchDetails, saveMatchDetails } from '@/api/finance/laborCostApi'

export default {
  name: 'PaymentConfirmTab',
  components: {
    CommonList,
    PaymentOperationButtons,
    MatchDetailsDialog
  },
  mixins: [paymentConfirmMixin],
  data() {
    return {
      config: {
        modelCode: 'LaborCostsConfirm',
        docModel: 'LaborCosts',
        module: 'nc'
      },
      loadingStates: {
        pushNcLoading: false,
        transactionFlowLoading: false
      },
      matchDialog: {
        visible: false,
        loading: false,
        data: {
          header: {},
          details: []
        }
      }
    }
  },
  methods: {
    /**
     * 处理获取交易流水
     */
    handleGetTransactionFlow() {
      getTransactionFlow().then(res => {
        const { res_message, res_status_code } = res.data
        if (Number(res_status_code) === 0) {
          this.$message.success('获取成功')
          this.refreshList()
        } else {
          this.$message.error(res_message)
        }
      })
    },

    /**
     * 处理推送到NC
     */
    handlePushToNc() {
      pushToNc().then(res => {
        const { res_message, res_status_code } = res.data
        if (Number(res_status_code) === 0) {
          this.$message.success('推送成功')
          this.refreshList()
        } else {
          this.$message.error(res_message)
        }
      })
    },

    /**
     * 处理查看匹配明细
     */
    handleViewMatchDetails(row) {
      this.$set(this.matchDialog, 'visible', true)
      getMatchDetails({ id: row.id }).then(res => {
        const { res_content, res_message, res_status_code } = res.data
        if (Number(res_status_code) === 0) {
          this.$set(this.matchDialog, 'data', res_content)
        } else {
          this.$message.error(res_message)
        }
      })
    },

    /**
     * 处理匹配明细保存
     */
    handleMatchDetailsSave(matchData) {
      this.saveMatchDetails(matchData)
    },

    /**
     * 处理匹配明细取消
     */
    handleMatchDetailsCancel() {
      this.$set(this.matchDialog, 'visible', false)
    },

    /**
     * 获取选中数据
     */
    getSelectedData() {
      return this.$refs.paymentConfirmList && this.$refs.paymentConfirmList.multipleData || []
    },

    /**
     * 刷新列表
     */
    refreshList() {
      if (this.$refs.paymentConfirmList) {
        this.$refs.paymentConfirmList.getList()
      }
    },

    /**
     * 处理删除匹配明细
     * @param {Object} row 行数据
     */
    handleDeleteMatchDetails(scopeRow) {
      console.log('scopeRow', scopeRow)
      this.$confirm('确定要删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteMatchDetails({ id: scopeRow.id }).then(res => {
          const { res_message, res_status_code } = res.data
          if (Number(res_status_code) === 0) {
            this.$message.success('删除成功')
            this.refreshList()
          } else {
            this.$message.error(res_message)
          }
        })
      }).catch(() => {})
    },

    /**
     * 保存明细
     */
    saveMatchDetails() {
      saveMatchDetails(this.matchDialog.data).then(res => {
        const { res_message, res_status_code } = res.data
        if (Number(res_status_code) === 0) {
          this.$message.success('保存成功')
          this.refreshList()
          this.$set(this.matchDialog, 'visible', false)
        } else {
          this.$message.error(res_message)
        }
      })
    }
  }
}
</script>

<style scoped>
.payment-confirm-tab {
  height: 100%;
}
</style>
