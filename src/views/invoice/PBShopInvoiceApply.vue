<template>
  <div>
    <CommonList
ref="commonList"
:module-prop="module"
:doc-model-prop="docModel"
@rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button
type="primary"
round
class="filter-item primary-btn hasIcon-btn"
icon="el-icon-plus"
@click.native="importBillHandler">导入对账单</el-button>
      </template>
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button
:loading="sendLoading"
type="primary"
round
class="filter-item primary-btn hasIcon-btn"
icon="el-icon-s-promotion"
@click.native="sendInvoiceHandler(multipleData.scopeData)">推送发票对账</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item 
          v-if="shouldShowApplyButton" 
          size="mini" 
          icon="el-icon-delete" 
          @click.native="applyHandler(activeTableRow)"
        >
          <span>申请开票</span>
        </el-dropdown-item>
        <el-dropdown-item
size="mini"
v-if="activeTableRow.platform_code === 'JD' || activeTableRow.invoice_status < 1"
icon="el-icon-delete"
@click.native="startDocReconHandle(activeTableRow)">
          <span>执行对账</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="viewDetailHandle(activeTableRow)">
          <span>查看对账详情</span>
        </el-dropdown-item>
        <el-dropdown-item
v-if="activeTableRow.invoice_status < 1"
size="mini"
icon="el-icon-delete"
@click.native="handleDelOpr(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <SettlementDialog
      ref="SettlementDialog"
      query-name="GetPBShopUploadFileList"
      @handleSubmit="refreshListHandler" />
  </div>
</template>
<script>
import { Create, DeleteDocRecon, StartDocRecon } from '@/api/PBShopInvoiceApply/index'
import CommonList from '@/views/commonPage/commonList'
import SettlementDialog from '@/components/SettlementDialog' // 查看明细
import waves from '@/directive/waves' // Waves directive
import { mapActions } from 'vuex'

export default {
  name: 'PBShopInvoiceApplyList',
  components: {
    CommonList,
    SettlementDialog
  },
  directives: {
    waves
  },
  data() {
    return {
      docModel: 'PBShopInvoiceApply',
      module: 'recon',
      loading: false, // 申请开票loading
      sendLoading: false, // 推送发票对账loading
      activeTableRow: {}
    }
  },
  computed: {
    shouldShowApplyButton() {
      const { invoice_status, platform_code, recon_status } = this.activeTableRow;
      
      // 基本条件：invoice_status 为 0 时显示
      const basicCondition = invoice_status === 0;
      
      // 特殊条件：如果 platform_code 为 "TM" 且 recon_status 为 0，则不显示
      const specialCondition = !(platform_code === 'TM' && recon_status === 0);
      
      return basicCondition && specialCondition;
    }
  },
  methods: {
    ...mapActions('invoice', ['setInvoiceApplicationData']),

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
      this.$confirm('确定要删除这条对账单吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true;
        DeleteDocRecon({ id }).then(response => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.refreshListHandler()
          } else {
            this.showErrorMessage()
          }
        }).catch(this.showErrorMessage)
          .finally(() => {
            this.loading = false
          })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });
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
     * @description: 开票申请详情
     * @param {Object} resContent - 包含开票申请详情的数据。
     * @return {void}
     */
    viewInvoiceApplicationDetails(params) {
      const { id, invoice_status, platform_code } = params

      const { t: parentT } = this.$route.query
      const query = {
        id,
        t: Date.now(),
        type: 1,
        parent_t: parentT,
        platform_code,
        invoice_status,
        backPath: 'PBShopInvoiceApply'
      }

      this.$router.push({
        path: 'PBkpApplyDetail',
        query
      })
    },

    /**
     * 查看对账详情
     */
    viewDetailHandle() {
      this.$router.push({
        path: 'PBShopInvoiceApplyDetail',
        query: {
          id: this.activeTableRow.id
        }
      })
    },

    /**
     * 处理申请生成发票的操作。
     * @param {Object} data - 包含要处理的项目以生成发票的数据。
     * @returns {void}
     */
    applyHandler({ id, invoice_status, platform_code }) {
      this.viewInvoiceApplicationDetails({ id, invoice_status, platform_code })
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
          isOffline: 0,
          invoiceFrom: data[0].platform_code // 假设所有选中的数据都来自同一个平台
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

