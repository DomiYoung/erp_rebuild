/**
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 计提汇总业务逻辑混入
 * @FilePath: src/views/finance/LaborCostMultiTab/mixins/accrualSummaryMixin.js
 */

export const accrualSummaryMixin = {
  methods: {
    /**
     * 打开预估弹窗
     */
    openEstimationDialog() {
      this.estimationDialog.formData.period = ''
      this.estimationDialog.visible = true
    },

    /**
     * 关闭预估弹窗
     */
    closeEstimationDialog() {
      this.estimationDialog.visible = false
    },

    /**
     * 提交成本预估
     */
    async submitEstimation(formData, selectedData) {
      try {
        this.estimationDialog.loading = true

        // 这里应该调用实际的API
        // const result = await this.$api.createEstimate({
        //   period: formData.period,
        //   ids: selectedData.map(item => item.id)
        // })

        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000))

        this.$message.success('成本预估任务已成功创建！')
        this.closeEstimationDialog()
        this.refreshList()
      } catch (error) {
        this.$message.error(error.message || '操作失败')
      } finally {
        this.estimationDialog.loading = false
      }
    },

    /**
     * 推送数据到NC系统
     */
    async pushToNcData(selectedData) {
      try {
        if (!selectedData || selectedData.length === 0) {
          this.$message.warning('请选择要推送的数据')
          return
        }

        await this.$confirm(`确定要推送选中的 ${selectedData.length} 条数据吗？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        this.loadingStates.pushLoading = true

        // 这里应该调用实际的API
        // const result = await this.$api.pushToNcData({
        //   ids: selectedData.map(item => item.id)
        // })

        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1500))

        this.$message.success('推送成功！')
        this.refreshList()
      } catch (error) {
        if (error !== 'cancel') {
          this.$message.error('推送操作失败: ' + (error.message || '未知错误'))
        }
      } finally {
        this.loadingStates.pushLoading = false
      }
    }
  }
}
