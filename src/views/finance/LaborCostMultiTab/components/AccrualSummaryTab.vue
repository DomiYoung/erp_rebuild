<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 人力成本计提汇总标签页组件
 * @FilePath: src/views/finance/LaborCostMultiTab/components/AccrualSummaryTab.vue
-->
<template>
  <div class="accrual-summary-tab">
    <CommonList
      ref="accrualSummaryList"
      :doc-model-prop="config.docModel"
      :module-prop="config.module"
      :custom-json="config.modelCode"
    >
      <!-- 顶部操作按钮插槽 -->
      <template slot="listTopRightOprSlots">
        <AccrualOperationButtons
          :loading-states="loadingStates"
          @create-estimate="handleCreateEstimate"
          @push-to-nc="handlePushToNc"
        />
      </template>

      <!-- 自定义弹窗插槽 -->
      <template slot="listCustomeSlot">
        <EstimationDialog
          :visible="estimationDialog.visible"
          :loading="estimationDialog.loading"
          :form-data="estimationDialog.formData"
          :rules="estimationDialog.rules"
          @submit="handleEstimationSubmit"
          @cancel="handleEstimationCancel"
        />
      </template>
    </CommonList>
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList/index.vue'
import AccrualOperationButtons from './buttons/AccrualOperationButtons.vue'
import EstimationDialog from './dialogs/EstimationDialog.vue'
import { accrualSummaryMixin } from '../mixins/accrualSummaryMixin'
import { createEstimateLaborCost, pushToNcData, GetCostTypeList } from '@/api/finance/laborCostApi.js'

export default {
  name: 'AccrualSummaryTab',
  components: {
    CommonList,
    AccrualOperationButtons,
    EstimationDialog
  },
  mixins: [accrualSummaryMixin],
  data() {
    return {
      config: {
        modelCode: 'LaborCosts',
        docModel: 'LaborCosts',
        module: 'nc'
      },
      loadingStates: {
        pushLoading: false,
        estimationLoading: false
      },
      estimationDialog: {
        visible: false,
        loading: false,
        formData: {
          period: ''
        },
        rules: {
          period: [
            { required: true, message: '请选择会计期间', trigger: 'change' }
          ]
        }
      },
      goodsTypeOptions: []
    }
  },
  methods: {
    /**
     * 处理成本预估
     */
    handleCreateEstimate() {
      this.openEstimationDialog()
    },

    /**
     * 处理推送到NC
     */
    handlePushToNc() {
      const selectedData = this.getSelectedData()
      this.pushToNcDataAction(selectedData)
    },

    /**
     * 处理预估提交
     */
    handleEstimationSubmit(formData) {
      const selectedData = this.getSelectedData()
      this.submitEstimation(formData, selectedData)
    },

    /**
     * 处理预估取消
     */
    handleEstimationCancel() {
      this.closeEstimationDialog()
    },

    /**
     * 获取选中数据
     */
    getSelectedData() {
      return this.$refs.accrualSummaryList && this.$refs.accrualSummaryList.multipleData || []
    },

    /**
     * 刷新列表
     */
    refreshList() {
      if (this.$refs.accrualSummaryList) {
        this.$refs.accrualSummaryList.getList()
      }
    },

    /**
     * 推送到NC
     */
    pushToNcDataAction() {
      this.loadingStates.pushLoading = true
      console.log(this.$refs['accrualSummaryList'].listQuery)
      pushToNcData({
        ...this.$refs['accrualSummaryList'].listQuery
      }).then((res) => {
        const { res_message, res_status_code } = res.data
        if (Number(res_status_code) === 0) {
          this.$message.success('推送成功')
          this.refreshList()
        } else {
          this.$message.error(res_message)
        }
      }).catch(() => {
        this.loadingStates.pushLoading = false
      })
    },

    /**
     * 打开成本预估弹窗
     */
    openEstimationDialog() {
      this.estimationDialog.visible = true
    },

    /**
     * 关闭成本预估弹窗
     */
    closeEstimationDialog() {
      this.estimationDialog.visible = false
      this.estimationDialog.formData.period = ''
    },

    /*
     * 成本预估
     * @param data
     */
    submitEstimation(data) {
      createEstimateLaborCost(data).then((res) => {
        const { res_message, res_status_code } = res.data
        if (Number(res_status_code) === 0) {
          this.$message.success('成本预估成功')
          this.closeEstimationDialog()
          this.refreshList()
        } else {
          this.$message.error(res_message)
        }
      }).catch(() => {
        this.closeEstimationDialog()
      })
    },

    /**
     * 获取成本中心类型
     */
    getGoodsTypeOptions() {
      GetCostTypeList({
        name: this.$refs['accrualSummaryList'].listQuery.cost_center
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.goodsTypeOptions = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.accrual-summary-tab {
  height: 100%;
}
</style>
