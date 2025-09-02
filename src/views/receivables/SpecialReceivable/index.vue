<template>
  <div class="order-reconciliation">
    <CommonList
      ref="commonList"
      :module-prop="module"
      :doc-model-prop="docModel"
      :table-height="isBottomPopoverVisible?'calc(100vh - '+(bottomPopoverHeight+190)+'px)': commonListHeight + 'px'"
      @listRowClick="handleListRowClick"
      @rightMenuOperation="handleRightMenuOperation"
      @listDataReloaded="handleListDataReloaded"
      @handleGetListCb="handleGetListCb"
      @onManualQuery="handleManualQuery"
    >
      <template slot="listTopRightOprSlots">
        <el-button
          v-for="btn in topButtons"
          :key="btn.type"
          v-waves
          :disabled="btn.disabled"
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          @click="btn.handler"
        >
          {{ btn.text }}
        </el-button>
      </template>

      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button
          class="filter-item"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handlePush(multipleData.scopeData)"
        >推送记账</el-button>
        <el-button
          round
          type="primary"
          class="filter-item"
          @click="handleAllocation(multipleData.scopeData)"
        >执行分配</el-button>

      </template>

      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item
          v-for="item in filteredContextMenuItems(slotProps.scopeRow)"
          :key="item.text"
          size="mini"
          :icon="item.icon"
          @click.native="item.handler(slotProps)"
        >
          <span>{{ item.text }}</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <BottomPopover
      v-if="isBottomPopoverVisible"
      ref="bottomPopover"
      :visible.sync="isBottomPopoverVisible"
      :height.sync="bottomPopoverHeight"
      :client-height.sync="clientHeight"
    >
      <template slot="body">
        <el-row :gutter="6">
          <el-col :span="24">
            <div class="table-wrapper">
              <div class="detail-header">
                <h3>分配明细</h3>
                <el-button
                  round
                  type="default"
                  class="filter-item"
                  size="small"
                  :disabled="selectedDetailData.length === 0"
                  @click="handleDetailDelete()"
                >
                  删除{{ selectedDetailData.length > 0 ? `(${selectedDetailData.length})` : '' }}
                </el-button>
              </div>
              <CommonTable
                v-bind="leftDetailTableProps"
                @getSelectionData="handleDetailSelectionChange"
              />
            </div>
          </el-col>
        </el-row>
      </template>
    </BottomPopover>
    <el-dialog
      :visible.sync="isChangeBrandDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="修改大额退款金额"
      width="30%"
      @closed="handleDialogClosed"
    >
      <el-form
        ref="changeBrandForm"
        v-loading="changeBrandLoading"
        :model="changeBrandForm"
        :rules="changeBrandRules"
      >
        <el-form-item label="大额退款金额：" prop="large_refunds">
          <el-input-number
            v-model="changeBrandForm.large_refunds"
            placeholder="请输入大额退款金额"
            :precision="2"
            style="width: 220px;"
            controls-position="right"
            :controls="false"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          size="small"
          round
          type="default"
          class="filter-item hasIcon-btn"
          :disabled="changeBrandLoading"
          @click="isChangeBrandDialogVisible = false"
        >
          取消
        </el-button>
        <el-button
          size="small"
          round
          type="primary"
          class="filter-item primary-btn hasIcon-btn"
          :loading="changeBrandLoading"
          @click="saveChangeLargeRefundAmount"
        >
          保存
        </el-button>
      </span>
    </el-dialog>

    <UploadTemplate
      ref="uploadTemplate"
      :max-files="1"
      template-code="SpecialReceivableImport"
      @submitFile="submitFile"
    />
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import CommonList from '@/views/commonPage/commonList'
import UploadTemplate from '@/components/UploadTemplate'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import commonListApi from '@/api/commonPage/commonList.js'
import { SyncReserve, Push, Allocation, UpdatelargeRefunds, Import, Delete, DeleteDetail } from '@/api/receivables/specialReceivable'
import commonFormApi from '@/api/commonPage/commonForm'
import { number_format } from '@/utils/index'

export default {
  name: 'SpecialReceivable',
  components: {
    CommonList,
    CommonTable,
    BottomPopover,
    UploadTemplate
  },
  directives: {
    waves
  },
  data() {
    return {
      module: 'recon',
      docModel: 'SpecialReceivable',
      bottomPopoverHeight: 390,
      clientHeight: 560,
      detailsList: [],
      detailsFieldConf: {},
      isDetailsListLoading: false,
      isBottomPopoverVisible: false,
      total: 0,
      multipleSelection: [],
      currentRowId: null,
      activeTabRow: {},
      commonListHeight: 0,
      currentRemarkRow: null,
      amountSummaryLoading: false,
      activeTableRow: null,
      isChangeBrandDialogVisible: false,
      changeBrandForm: {
        large_refunds: undefined,
        id: null
      },
      changeBrandRules: {
        large_refunds: [
          { required: true, message: '请输入大额退款金额', trigger: 'blur' },
          { type: 'number', message: '金额必须为数字', trigger: 'blur' }
        ]
      },
      brandOptions: [],
      changeBrandLoading: false,
      detailActiveTableRow: {}, // 明细行
      uploadFormdata: {
        file_path: ''
      },
      uploadLoading: false,
      selectedDetailData: [] // 选中的详情数据
    }
  },
  computed: {
    ...mapState({
      channelOptions: (state) => state.common.channelOptions,
      shopOptions: (state) => state.common.shopOptions,
      reconciliationStatusOptions: (state) => state.common.reconciliationStatusOptions,
      accountPeriodOptions: (state) => state.common.accountPeriodOptions
    }),
    /**
       * 顶部按钮
       */
    topButtons() {
      return [
        { type: 'syncReserve', text: '同步备用金', handler: this.handleSyncReserve },
        { type: 'push', text: '推送记账', handler: this.handlePush },
        { type: 'allocation', text: '执行分配', handler: this.handleAllocation },
        { type: 'import', text: '导入', handler: this.handleImport }
      ]
    },
    /**
       * 右键菜单项
       * @returns {Array} 菜单项
       */
    contextMenuItems() {
      return [
        { text: '编辑大额退款', icon: 'el-icon-edit-outline', handler: this.handleChangeLargeRefundAmount },
        { text: '删除', icon: 'el-icon-delete', handler: this.handleDelete }
      ]
    },
    /**
       * 过滤后的右键菜单项
       * @param {Object} scopeRow 行数据
       * @returns {Array} 过滤后的菜单项
       */
    filteredContextMenuItems() {
      return (scopeRow) => {
        return this.contextMenuItems.filter(item => this.checkContextMenuItemVisibility(item, scopeRow))
      }
    },
    /**
       * 详情表格右键菜单项
       * @returns {Array} 菜单项
       */
    detailContextMenuItems() {
      return [
        { text: '删除', icon: 'el-icon-delete', handler: this.handleDetailDelete }
      ]
    },
    /**
       * 发送账单表单项
       * @returns {Array} 表单项
       */
    formItems() {
      return [
        { label: '店铺', prop: 'shop', placeholder: '请选择店铺', options: this.shopOptions },
        { label: '账期', prop: 'accountPeriod', placeholder: '请选择账期', options: this.accountPeriodOptions }
      ]
    },

    /**
       * 左侧明细表格配置
       * @returns {Object} 表格配置
       */
    leftDetailTableProps() {
      return {
        list: this.detailsList || [],
        offsetY: this.clientHeight - 40,
        height: this.bottomPopoverHeight - 90,
        total: this.detailsList.length || 0,
        fieldConf: this.detailsFieldConf || {},
        listLoading: this.isDetailsListLoading,
        selection: true,
        scrollY: true,
        scrollX: true,
        isShowListPager: false
      }
    }
  },
  watch: {
    currentPeriod: {
      handler(newVal) {
        if (newVal) {
          // 更新 listQuery 中的 period
          this.$set(this.listQuery, 'period', newVal)
        }
      },
      immediate: true
    }
  },
  created() {
    this.initCachedData()
    this.fetchShopOptions()
    this.fetchAccountPeriodOptions()
    this.getCurrentPeriod()
  },
  activated() {
    // 进入缓存页面时，重新计算表格高度
    this.$nextTick(() => {
      this.resizeTable()
    })
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {
    number_format,
    ...mapActions(['fetchShopOptions', 'fetchAccountPeriodOptions']),
    /**
       * 初始化缓数据
       */
    initCachedData() {
      this.detailsList = []
      this.detailsFieldConf = {}
      this.selectedDetailData = []
    },

    /**
       * 右侧菜单操作
       * @param {Object} row 数据
       */
    handleRightMenuOperation({ row }) {
      // 只有在row存在的情下才更新
      if (row) {
        this.activeTabRow = row
        this.currentRowId = row.id
      }
    },

    /**
       * 列表数据重新加载
       */
    handleListDataReloaded() {
      // 重置有相关数据
      this.initCachedData()
      this.currentRowId = null
      this.isBottomPopoverVisible = false // 隐藏底部弹窗
      this.detailsList = []
      this.detailsFieldConf = {}
      this.selectedDetails = []
      this.activeTabRow = null // 重置当前选中行

      // 调用 CommonList 组件的 reloadData 方法刷新列表
      if (this.$refs.commonList) {
        this.$refs.commonList.getList()
      }
    },

    /**
       * 获取详情列表
       * @param {Object} row 数据
       * @param {String} detailType 对账类型
       */
    getDetailList({ id }, detailType) {
      if (!id) {
        return
      }

      this.isDetailsListLoading = true
      const params = {
        module: this.module,
        params: {
          DocModel: this.docModel,
          QueryName: 'SpecialReceivableGetDetailList',
          Query: { master_id: id },
          page_size: 1000,
          page_no: 1
        }
      }

      commonListApi.GetDocumentPageList(params).then((response) => {
        const { res_content, res_status_code, res_message } = response.data
        if (res_status_code === '0') {
          const { field_conf, data_list } = res_content
          const detailsFieldConf = Array.isArray(field_conf) ? { field_list: field_conf } : field_conf
          const detailsList = data_list

          this.detailsFieldConf = detailsFieldConf
          this.detailsList = detailsList
          // 用 Vue.set 更新缓存据
        } else {
          this.$message.error(res_message)
        }
      }).catch((error) => {
        console.error('获取详情列表失败:', error)
      }).finally(() => {
        this.isDetailsListLoading = false
      })
    },

    /**
       * 自适应高度
       */
    resizeTable() {
      // 自适应高度的逻辑
      this.$nextTick(() => {
        const table = this.$refs.commonList && this.$refs.commonList.$refs.commonTable && this.$refs.commonList.$refs.commonTable.$refs.table.$el
        const offsetTop = table.getBoundingClientRect().top
        this.commonListHeight = window.innerHeight - offsetTop - 95
      })
    },

    /**
       * 理搜索事件
       */
    handleSearch() {
      // 重置所有相关数据
      this.initCachedData()
      this.currentRowId = null
      this.isBottomPopoverVisible = false // 隐藏底部弹窗
      this.detailsList = []
      this.detailsFieldConf = {}
    },

    /**
       * 处理列表数据查询回调
       * @param {Object} data 列表数据
       * @param {Object} params 查询参数
       */
    handleGetListCb(data, params) {
      // 重置所有相关数据
      this.initCachedData()
      this.currentRowId = null
      this.isBottomPopoverVisible = false
      this.detailsList = []
      this.detailsFieldConf = {}
      this.selectedDetails = []
      this.activeTabRow = null
    },

    /**
       * 获取当前账期
       */
    getCurrentPeriod() {
      const params = {
        docModel: 'BillRecon',
        queryName: 'GetCurrentPeriod'
      }

      commonFormApi.GetDocumentById({
        module: 'recon',
        params
      }).then((response) => {
        const { res_content, res_status_code } = response.data

        if (res_status_code === '0' && res_content.info) {
          this.currentPeriod = res_content.info.value

          this.$nextTick(() => {
            if (this.$refs.commonList) {
              // 只更新搜索表单的值，不触发查询
              this.$refs.commonList.updateSearchForm('period', this.currentPeriod)
            }
          })
        }
      }).catch(error => {
        console.error('获取当前账期失败:', error)
      })
    },

    /**
       * 列表��点击
       * @param {Object} row 数据
       */
    handleListRowClick({ row }) {
      this.isBottomPopoverVisible = true
      this.activeTabRow = row
      this.currentRowId = row.id
      this.getDetailList(row)
    },

    /**
       * 检查右键菜单项是否应该显示
       * @param {Object} item 菜单项
       * @param {Object} row 行数据
       * @returns {Boolean} 是否显示
       */
    checkContextMenuItemVisibility(item, row) {
      // 如果row为undefined或null，返回false
      if (!row) {
        return false
      }

      switch (item.text) {
      case '删除':
        // 只有不等于推送成功的可以删除。
        return Number(row.status) !== 4
      case '编辑大额退款':
        // 只有未分配的能编辑
        return Number(row.status) === 0
      default:
        return true
      }
    },

    /**
       * 处理手动查询
       * @param {Object} params 查询参数
       */
    handleManualQuery(params) {
      // 处理查询参数中的数组,转换为逗号分隔的字符串
      if (params && params.params && params.params.Query) {
        const query = params.params.Query
        Object.keys(query).forEach(key => {
          if (Array.isArray(query[key])) {
            query[key] = query[key].join(',')
          }
        })
      }

      // 重置相关数据
      this.initCachedData()
      this.currentRowId = null
      this.isBottomPopoverVisible = false
      this.detailsList = []
      this.detailsFieldConf = {}

      // 不要直接调用 getList，而是使用回调函数
      if (typeof params === 'object' && typeof arguments[1] === 'function') {
        // 如果有回调函数，调用它并传入处理后的参数
        arguments[1](params)
      }
    },

    /**
       * 同步备用金
       */
    handleSyncReserve() {
      SyncReserve().then((response) => {
        const { res_message, res_status_code } = response.data
        if (res_status_code === '0') {
          this.$message.success(res_message)
          this.handleListDataReloaded()
        } else {
          this.$message.error(res_message)
        }
      })
    },

    /**
       * 推送记账
       */
    handlePush(row) {
      // 如果是多选,提取id 传入
      let params = {
        ids: []
      }
      if (Array.isArray(row)) {
        const ids = row.map(item => item.id)
        params = { ids }
      }
      Push(params).then((response) => {
        const { res_message, res_status_code } = response.data
        if (res_status_code === '0') {
          this.$message.success(res_message)
          this.handleListDataReloaded()
        } else {
          this.$message.error(res_message)
        }
      })
    },

    /**
       * 执行分配
       */
    handleAllocation(row) {
      // 需要二次确认
      this.$confirm('确定执行分配吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        let params = {
          ids: []
        }
        if (Array.isArray(row)) {
          const ids = row.map(item => item.id)
          params = { ids }
        }
        Allocation(params).then((response) => {
          console.log(response)
        })
      }).catch(() => {
        this.$message.info('已取消操作')
      })
    },

    /**
       * 编辑大额退款
       * @param {Object} slotProps 行数据
       */
    handleChangeLargeRefundAmount(slotProps) {
      const { scopeRow } = slotProps
      // 清空表单
      this.$refs.changeBrandForm && this.$refs.changeBrandForm.resetFields()

      // 初始化表单数据
      this.$nextTick(() => {
        this.changeBrandForm = {
          // 如果是数字类型就直接使用，否则转换为数字或默认为0
          large_refunds: typeof scopeRow.large_refunds === 'number'
            ? Number(scopeRow.large_refunds)
            : (Number(scopeRow.large_refunds) || 0),
          id: scopeRow.id
        }

        // 打开弹窗
        this.isChangeBrandDialogVisible = true
      })
    },

    /**
       * 保存大额退款
       */
    saveChangeLargeRefundAmount() {
      this.$refs.changeBrandForm.validate(valid => {
        if (!valid) {
          return
        }

        // 二次确认
        this.$confirm('确认修改大额退款金额？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.changeBrandLoading = true
          const params = {
            id: this.changeBrandForm.id,
            large_refunds: this.changeBrandForm.large_refunds
          }

          UpdatelargeRefunds(params)
            .then(response => {
              const { res_message, res_status_code } = response.data
              if (res_status_code === '0') {
                this.$message.success(res_message || '保存成功')
                this.isChangeBrandDialogVisible = false
                // 刷新列表
                this.handleListDataReloaded()
              } else {
                this.$message.error(res_message || '保存失败')
              }
            })
            .catch(error => {
              console.error('保存大额退款失败:', error)
              this.$message.error('保存失败，请重试')
            })
            .finally(() => {
              this.changeBrandLoading = false
            })
        }).catch(() => {
          this.$message.info('已取消修改')
        })
      })
    },

    /**
       * 关闭弹窗时的处理
       */
    handleDialogClosed() {
      this.$refs.changeBrandForm && this.$refs.changeBrandForm.resetFields()
      this.changeBrandForm = {
        large_refunds: undefined,
        id: null
      }
    },

    /**
       * 删除
       */
    handleDelete() {
      this.$confirm('确定删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        Delete({ ids: [this.currentRowId] }).then((response) => {
          const { res_message, res_status_code } = response.data
          if (res_status_code === '0') {
            this.$message.success(res_message || '删除成功')
            this.handleListDataReloaded()
          } else {
            this.$message.error(res_message || '删除失败')
          }
        })
      })
    },

    /**
       * 处理详情表格选择变化
       * @param {Array} selectedData 选中的数据
       */
    handleDetailSelectionChange(selectedData) {
      this.selectedDetailData = selectedData
    },

    /**
       * 删除详情记录
       * @param {Object} slotProps 行数据（可选，如果没有传参则使用选中的数据）
       */
    handleDetailDelete(slotProps = null) {
      let idsToDelete = []
      let confirmMessage = ''

      if (slotProps && slotProps.scopeRow) {
        // 如果传入了特定行数据，删除该行
        idsToDelete = [slotProps.scopeRow.id]
        confirmMessage = '确定删除这条分配明细吗？'
      } else if (this.selectedDetailData && this.selectedDetailData.length > 0) {
        // 如果没有传入特定行，使用选中的数据
        idsToDelete = this.selectedDetailData.map(item => item.id)
        confirmMessage = `确定删除选中的 ${idsToDelete.length} 条分配明细吗？`
      } else {
        this.$message.warning('请先选择要删除的数据')
        return
      }

      this.$confirm(confirmMessage, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 这里需要调用详情删除的API，假设使用相同的Delete方法
        DeleteDetail({ ids: idsToDelete, masterId: this.currentRowId }).then((response) => {
          const { res_message, res_status_code } = response.data
          if (res_status_code === '0') {
            this.$message.success(res_message || '删除成功')
            // 清空选中数据
            this.selectedDetailData = []
            // 重新获取详情列表而不是重新加载整个页面
            this.getDetailList(this.activeTabRow)
          } else {
            this.$message.error(res_message || '删除失败')
          }
        }).catch((error) => {
          console.error('删除详情失败:', error)
          this.$message.error('删除失败，请重试')
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },

    /**
     * 导入
     */
    handleImport() {
      this.$set(this.uploadFormdata, 'file_path', '')
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * 导入
     * @param {String} path 文件路径
     * @param {String} fileName 文件名
     */
    submitFile(path) {
      this.$set(this.uploadFormdata, 'file_path', path)
      this.uploadLoading = true
      Import(this.uploadFormdata)
        .then(res => {
          this.uploadLoading = false
          if (+res.data.res_status_code === 0) {
            if (res.data.res_message) {
              this.$message({
                type: 'warning',
                message: res.data.res_message
              })
            } else {
              this.handleListDataReloaded()
              this.$message({
                type: 'success',
                message: '导入成功'
              })
            }
            this.$refs.uploadTemplate.handleClose()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    }
  }
}
</script>

  <style lang="scss" scoped>
  .order-reconciliation {
    height: calc(100vh - 100px);
    .el-alert {
      flex-shrink: 0;
    }

    .table-wrapper {
      overflow: hidden;
    }

    h3 {
      margin: 10px 6px;
    }

    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 10px 0;

      h3 {
        margin: 0;
        flex: 1;
      }
    }

    ::v-deep {
      .highlight-row,
      .highlight-row td,
      .el-table__body tr.highlight-row.el-table__row--striped td,
      .el-table__body tr.highlight-row.current-row td,
      .el-table__body tr.highlight-row:hover > td,
      .elx-table .elx-body--row.highlight-row.row--stripe {
        background-color: #b9d0cf !important;
      }

      .el-table--striped .el-table__body tr.el-table__row--striped.highlight-row td {
        background-color: #b9d0cf !important;
      }

      .el-table__body tr.current-row > td,
      .el-table__body tr.hover-row > td {
        background-color: #b9d0cf !important;
      }
    }

    .amount-summary {
      padding: 10px 20px;
      background-color: #fff;
      border-radius: 4px;

      .el-row {
        margin-left: 0 !important;
        margin-right: 0 !important;
      }

      .summary-item {
        text-align: right;
        white-space: nowrap;
        padding: 0 10px;

        .label {
          color: #606266;
          margin-right: 8px;
        }

        .value {
          font-size: 16px;
          font-weight: bold;
          color: #409EFF;
          min-width: 60px;
          display: inline-block;
        }
      }
    }

    .bottom-popover-main {
      padding: 10px;
      background-color: #fff;
    }
  }

  </style>

