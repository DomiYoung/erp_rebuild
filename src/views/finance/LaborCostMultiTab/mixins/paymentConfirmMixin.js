/**
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 支付确认业务逻辑混入
 * @FilePath: src/views/finance/LaborCostMultiTab/mixins/paymentConfirmMixin.js
 */

export const paymentConfirmMixin = {
  methods: {
    /**
     * 获取交易流水
     */
    async getTransactionFlow(selectedData) {
      try {
        if (!selectedData || selectedData.length === 0) {
          this.$message.warning('请选择要获取流水的数据')
          return
        }

        this.loadingStates.transactionFlowLoading = true
        this.$message.info('正在获取交易流水数据...')

        // 这里应该调用实际的API
        // const result = await this.$api.getTransactionFlow(params)

        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000))

        this.$message.success('交易流水获取成功！')
        this.refreshList()
      } catch (error) {
        this.$message.error('获取交易流水失败: ' + (error.message || '未知错误'))
      } finally {
        this.loadingStates.transactionFlowLoading = false
      }
    },

    /**
     * 推送到NC系统
     */
    async pushToNc(selectedData) {
      try {
        if (!selectedData || selectedData.length === 0) {
          this.$message.warning('请选择要推送的数据')
          return
        }

        await this.$confirm(`确定要推送选中的 ${selectedData.length} 条数据到NC系统吗？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        this.loadingStates.pushNcLoading = true

        // 这里应该调用实际的API
        // const result = await this.$api.pushToNc({
        //   ids: selectedData.map(item => item.id)
        // })

        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1500))

        this.$message.success('推送NC成功！')
        this.refreshList()
      } catch (error) {
        if (error !== 'cancel') {
          this.$message.error('推送NC失败: ' + (error.message || '未知错误'))
        }
      } finally {
        this.loadingStates.pushNcLoading = false
      }
    },

    /**
     * 查看匹配明细
     */
    async viewMatchDetails(row) {
      try {
        this.matchDialog.loading = true

        // 这里应该调用实际的API获取匹配明细
        // const result = await this.$api.getMatchDetails({ id: row.id })

        // 模拟API数据 - 根据截图中的实际数据结构
        const mockData = {
          id: row.id,
          business_type: '工资',
          payment_amount: 2501797.00,
          detail_list: [
            {
              id: 1,
              payment_org: '上海锦佳科技有限公司',
              month: '2025-04',
              cost_name: '综合工资（含各类津补贴等）',
              provision_amount: 2500145.32,
              amount: 2500145.32
            },
            {
              id: 2,
              payment_org: '上海锦佳科技有限公司',
              month: '2025-04',
              cost_name: '经济补偿金',
              provision_amount: 1652.32,
              amount: 1652.32
            }
          ]
        }

        // 计算差异金额
        const totalMatchedAmount = mockData.detail_list.reduce((sum, item) => sum + (item.amount || 0), 0)
        const difference = mockData.payment_amount - totalMatchedAmount

        this.matchDialog.data = {
          header: {
            ...mockData,
            differenceAmount: difference.toFixed(2)
          },
          details: mockData.detail_list
        }

        this.matchDialog.visible = true
      } catch (error) {
        this.$message.error(error.message || '获取明细失败')
      } finally {
        this.matchDialog.loading = false
      }
    },

    /**
     * 保存匹配明细
     */
    async saveMatchDetails(matchData) {
      try {
        this.matchDialog.loading = true

        // 这里应该调用实际的API
        // const result = await this.$api.saveMatchDetails({
        //   id: matchData.header.id,
        //   detail_list: matchData.details.map(item => ({
        //     id: item.id,
        //     amount: item.amount
        //   }))
        // })

        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000))

        this.$message.success('保存成功！')
        this.closeMatchDetailsDialog()
        this.refreshList()
      } catch (error) {
        this.$message.error(error.message || '保存失败')
      } finally {
        this.matchDialog.loading = false
      }
    },

    /**
     * 关闭匹配明细弹窗
     */
    closeMatchDetailsDialog() {
      this.matchDialog.visible = false
    }
  }
}
