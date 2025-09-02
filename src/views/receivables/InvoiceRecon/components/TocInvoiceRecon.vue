<template>
  <div class="order-reconciliation">
    <!-- 顶部操作区 -->
    <div class="operation-area">
      <CommonList
        ref="commonList"
        :module-prop="module"
        :doc-model-prop="docModel"
        :table-height="tableHeight"
        @onManualQuery="handleManualQuery"
      >
        <template slot="listTopRightOprSlots" slot-scope="scopeData">
          <el-button
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            round
            type="primary"
            icon="el-icon-plus"
            @click="handleToBPushNC(scopeData)"
          >
            toc推送NC
          </el-button>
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
    </div>
  </div>
</template>

<script>
/* eslint-disable */
import CommonList from '@/views/commonPage/commonList/index.vue'
import waves from '@/directive/waves'
import commonListApi from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable/index.vue'
import BottomPopover from '@/components/BottomPopover/index.vue'
import { UpdateInvoiceUnRelatedBusiness, ManualMatchData, PushToCInvoiceToNc } from '@/api/receivables/invoiceRecon.js'
import { EexcuteDataSource } from '@/api/system'
import debounce from 'lodash/debounce'
import throttle from 'lodash/throttle'

// 常量配置
const DEFAULT_BOTTOM_POPOVER_HEIGHT = 400
const DEFAULT_CLIENT_HEIGHT = 560
const THROTTLE_DELAY = 300
const DEBOUNCE_DELAY = 200
const DATA_SOURCE = {
  SHOP: 'tms_shop_tbl',
  BRAND: 'GetNormalBrandListForRemote'
}

// 初始表单状态
const initialFormState = {
  order_type: 'toB',
  invoice_no: '',
  oak_amount: null,
  oak_tax_amount: null,
  detailList: []
}

// 表单校验规则
const formRules = {
  account_type: [{ required: true, message: '请选择对账类型', trigger: 'change' }],
  invoice_no: [{ required: true, message: '请输入发票号码', trigger: 'blur' }],
  invoice_amount: [{ required: true, message: '请输入发票金额', trigger: 'blur' }],
  invoice_tax: [{ required: true, message: '请输入发票税额', trigger: 'blur' }],
  order_no: [{ required: true, message: '请输入订单号', trigger: 'blur' }],
  shop: [{ required: true, message: '请输入店铺', trigger: 'blur' }],
  brand: [{ required: true, message: '请输入品牌', trigger: 'blur' }]
}

/**
 * 发票对账单据重组Tab组件
 * @component BillReconTab
 */
export default {
  name: 'TocInvoiceRecon',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  directives: {
    waves
  },
  data() {
    return {
      docModel: 'TocInvoiceRecon',
      module: 'nc',
      bottomPopoverHeight: 0,
      isBottomPopoverVisible: false,
      commonListHeight: 0,
      currentRowId: null,
      activeTabRow: null,
      detailsList: [],
      detailsFieldConf: {},
      isDetailsListLoading: false,
      isManualMatchDialogVisible: false,
      manualMatchLoading: false,
      selectedRows: [],
      shopOptions: [],
      brandOptions: [],
      shopLoading: false,
      brandLoading: false,
      tableDataValid: true,
      clientHeight: DEFAULT_CLIENT_HEIGHT,
      // 表单配置
      manualMatchForm: { ...initialFormState },
      manualMatchRules: formRules
    }
  },
  computed: {
    tableHeight() {
      return this.isBottomPopoverVisible
        ? `calc(100vh - ${this.bottomPopoverHeight + 180}px)`
        : `${this.commonListHeight}px`
    },
    leftDetailTableProps() {
      return {
        list: this.detailsList,
        offsetY: this.clientHeight - 40,
        height: this.bottomPopoverHeight - 140,
        total: this.detailsList.length,
        fieldConf: this.detailsFieldConf || {},
        listLoading: this.isDetailsListLoading,
        selection: true,
        scrollY: true,
        scrollX: true,
        isShowListPager: false
      }
    },
    contextMenuItems() {
      return [
        { text: '手动匹配', icon: 'el-icon-edit-outline', handler: this.handleManualMatch },
        { text: '无需关联', icon: 'el-icon-delete', handler: this.handleNoRelated }
      ]
    },
    filteredContextMenuItems() {
      return (scopeRow) => {
        if (!scopeRow) return []
        const isUnrelated = Number(scopeRow.is_related_business) === 0
        const isManualRelated = Number(scopeRow.related_type) === 2
        return this.contextMenuItems.filter(() => isUnrelated || isManualRelated)
      }
    }
  },
  activated() {
    this.$nextTick(this.resizeTable)
  },
  mounted() {
    this.$nextTick(this.resizeTable)
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {

    /**
     * 推送发票到NC
     * @returns {void}
     */
    async handleToBPushNC(data) {
      const { scopeData: { listQueryDatas }} = data || {}
      try {
        await this.$confirm('确认将发票推送到NC吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        await this.processApiRequest({
          apiCall: PushToCInvoiceToNc,
          params: { ...listQueryDatas },
          successMsg: '推送成功',
          errorMsg: '推送失败'
        })
      } catch (err) {
        // 用户取消或操作失败，不做处理
      }
    },

    /**
     * 处理API请求的通用方法
     * @param {Object} options - 请求配置项
     * @param {Function} options.apiCall - API调用函数
     * @param {Object} options.params - 请求参数
     * @param {string} options.successMsg - 成功消息
     * @param {string} options.errorMsg - 错误消息
     * @returns {Promise} 请求结果Promise
     */
    async processApiRequest({ apiCall, params, successMsg, errorMsg }) {
      try {
        const res = await apiCall(params)
        if (res && res.data && res.data.res_status_code === '0') {
          this.$message.success(successMsg)
          if (this.$refs.commonList) {
            this.$refs.commonList.getList()
          }
          return res
        }
        throw new Error((res && res.data && res.data.res_message) || errorMsg)
      } catch (err) {
        this.$message.error(err.message || errorMsg)
        throw err
      }
    },

    /**
     * 重置详情状态
     * @returns {void}
     */
    resetDetailState() {
      Object.assign(this, {
        currentRowId: null,
        activeTabRow: null,
        detailsList: [],
        detailsFieldConf: {},
        isBottomPopoverVisible: false
      })
    },

    /**
     * 处理手动查询
     * @param {Object} params - 查询参数
     * @returns {void}
     */
    handleManualQuery(params) {
      if (params && params.params && params.params.Query) {
        Object.entries(params.params.Query).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            params.params.Query[key] = value.join(',')
          }
        })
      }

      this.resetDetailState()

      if (typeof params === 'object' && typeof arguments[1] === 'function') {
        arguments[1](params)
      }
    },

    /**
     * 自适应表格高度，添加防抖
     * @type {Function}
     */
    resizeTable: debounce(function() {
      const commonList = this.$refs.commonList
      if (!commonList) return

      const commonTable = commonList.$refs.commonTable
      if (!commonTable) return

      const table = commonTable.$refs.table
      if (!table || !table.$el) return

      const offsetTop = table.$el.getBoundingClientRect().top
      this.commonListHeight = window.innerHeight - offsetTop - 95
    }, DEBOUNCE_DELAY)

  }
}
</script>

<style lang="scss" scoped>
.order-reconciliation {
  position: relative;
  height: 100%;
  background: #f5f7fa;

  // 顶部操作区
  .operation-area {
    background: #fff;
    padding: 0px;
    margin-bottom: 12px;
    border-radius: 4px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);

    .el-button {
      margin-left: 8px;
    }
  }

  // 主表格区域
  .main-table-wrapper {
    background: #fff;
    padding: 0;
    margin-bottom: 12px;
    border-radius: 4px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);

    .el-table {
      // 表头样式
      .el-table__header-wrapper {
        th {
          background-color: #f5f7fa;
          color: #606266;
          font-weight: 500;
          height: 44px;
          padding: 8px 0;
        }
      }

      // 表格行样式
      .el-table__row {
        td {
          padding: 8px 0;
          height: 44px;
        }

        &:hover {
          background-color: #f5f7fa;
        }

        &.selected-row {
          background-color: #e6f2ff;
        }
      }
    }
  }

  // 底部明细区域
  .detail-area {
    background: #fff;
    border-radius: 4px 4px 0 0;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);

    .detail-header {
      padding: 10px;
      border-bottom: 1px solid #ebeef5;
      display: flex;
      align-items: center;
      justify-content: space-between;

      h3 {
        margin: 0;
        font-size: 16px;
        font-weight: 500;
        color: #303133;
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 12px;
      }
    }
  }
}

// 弹窗样式优化
.el-dialog {
  border-radius: 8px;

  .el-dialog__header {
    padding: 0 10px 0;
    border-bottom: 1px solid #ebeef5;
    margin: 0;

    .el-dialog__title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }

  .el-dialog__body {
    padding: 20px;
  }

  .el-dialog__footer {
    padding: 16px 20px;
    border-top: 1px solid #ebeef5;
    background: #f5f7fa;
    border-radius: 0 0 8px 8px;
  }
}

// 表单样式优化
.manual-match-form {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 24px;

  .el-form-item {
    margin-bottom: 0;
    margin-right: 0;
    flex-shrink: 0;

    &.full-width {
      width: 100%;
      margin-top: 20px;
    }

    .el-form-item__content {
      .el-input,
      .el-select,
      .el-input-number {
        width: 100%;
      }
    }
  }

  // 表格样式优化
  .el-table {
    border: 1px solid #ebeef5;
    border-radius: 4px;

    th {
      background-color: #f5f7fa;
      color: #606266;
      font-weight: 500;
      height: 44px;
      padding: 8px;
    }

    td {
      padding: 8px;
      height: 44px;
    }

    .operation-buttons {
      display: flex;
      justify-content: center;
      gap: 12px;

      .el-button {
        padding: 0;
        margin: 0;

        &.delete-btn {
          color: #f56c6c;
          &:hover {
            color: #ff4949;
          }
        }

        &.add-btn {
          color: #409EFF;
          &:hover {
            color: #66b1ff;
          }
        }

        i {
          font-size: 16px;
          vertical-align: middle;
        }
      }
    }
  }
}

// 底部弹窗样式优化
:deep(.bottom-popover) {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2000;
  background: #fff;
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px 8px 0 0;

  .resize-bar {
    height: 4px;
    background: #f5f7fa;
    cursor: ns-resize;
    border-radius: 8px 8px 0 0;

    &:hover {
      background: #e4e7ed;
    }
  }

  .popover-content {
    padding: 20px;
  }
}

// 按钮样式统一
.el-button {
  &.primary-btn {
    background: #409EFF;
    border-color: #409EFF;

    &:hover {
      background: #66b1ff;
      border-color: #66b1ff;
    }
  }

  &.hasIcon-btn {
    i {
      margin-right: 4px;
    }
  }
}

.el-tabs__header {
  margin: 0 !important;
}

</style>
