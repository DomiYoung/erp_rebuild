<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" :tabs-query="tabsQuery" />
  </div>
</template>
<script>
import { Create, DeleteDocRecon, StartDocRecon } from '@/api/PBShopInvoiceApply/index'
import CommonList from '@/views/commonPage/commonList'
import SettlementDialog from '@/components/SettlementDialog' // 查看明细
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'PBShopInvoiceApplyDetailList',
  components: {
    CommonList,
    SettlementDialog
  },
  directives: {
    waves
  },
  data() {
    return {
      docModel: 'PBShopInvoiceApplyDetail',
      module: 'recon',
      loading: false, // 申请开票loading
      sendLoading: false, // 推送发票对账loading
      activeTableRow: {},
      tabsQuery: {}
    }
  },
  created() {
    const { id } = this.$route.query
    this.tabsQuery = { id }
  },
  methods: {
    /**
     * @description: 右键菜单操作
     * @param {Object} data - 包含右键菜单操作的数据。
     * @return {*}
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 删除对账单
     * @param {Object} data - 包含要删除的对账单数据。
     * @return {*}
     */
    handleDelOpr({ id }) {
      DeleteDocRecon({ id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.refreshListHandler()
        } else {
          this.showErrorMessage()
        }
      }).catch(this.showErrorMessage)
        .finally(() => {
          this.loading = false
        })
    },

    /**
   * @description: 执行对账
   * @return {*}
   */
    startDocReconHandle({ id, platform_code }) {
      const params = {
        id,
        platform_code
      }
      StartDocRecon(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.refreshListHandler()
        } else {
          this.showErrorMessage()
        }
      }).catch(this.showErrorMessage)
        .finally(() => {
          this.loading = false
        })
    },

    /**
   * 查看对账详情
   */
    viewDetailHandle() {
      this.$router.push({
        name: 'PBShopInvoiceApplyDetail',
        query: {
          id: this.activeTableRow.id
        }
      })
    },

    /**
   * 处理申请生成发票的操作。
   * @param {Array} data - 包含要处理的项目以生成发票的数据。
   * @returns {void}
   */
    applyHandler({ id, invoice_status, platform_code }) {
      this.loading = true
      const params = {
        id,
        isOffline: 0,
        invoiceFrom: platform_code
      }
      Create(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.refreshListHandler()
        } else {
          this.showErrorMessage()
        }
      }).catch(this.showErrorMessage)
        .finally(() => {
          this.loading = false
        })
    },

    /**
   * @description: 显示错误信息
   * @return {*}
   */
    showErrorMessage() {
      this.$message({
        type: 'error',
        message: '操作失败，请重试'
      })
    },

    /**
   * @description: 导入对账单
   */
    importBillHandler() {
      this.$refs.SettlementDialog && this.$refs.SettlementDialog.handleOpen()
    },

    /**
   * @description: 刷新列表
   * @return {*}
   */
    refreshListHandler() {
      this.$refs.commonList && this.$refs.commonList.getList()
    },

    /**
   * @description: 推送发票对账
   * @param {Array} data - 包含要处理的项目以生成发票的数据。
   */
    sendInvoiceHandler(data) {
      if (data.some(item => item.invoice_status > 0)) {
        this.$message({
          type: 'error',
          message: '该结算单已开票，不能再次开票！'
        })
        return
      } else {
        const ids = data.map(item => item.id).join(',')
        this.loading = true
        const params = {
          id: ids,
          isOffline,
          invoiceFrom
        }
        Create(params).then(response => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
            this.$refs['commonList'].handleFilter()
            this.errorList = response.data.res_content
            this.dialogDetailVisible = true
          } else {
            this.showErrorMessage()
          }
        }).catch(this.showErrorMessage)
          .finally(() => {
            this.loading = false
          })
      }
    }
  }
}
</script>
