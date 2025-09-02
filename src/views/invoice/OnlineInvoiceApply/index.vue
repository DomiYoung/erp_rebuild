<template>
  <div class="online-invoice-apply">
    <CommonList
      ref="commonList"
      :module-prop="invoiceBaseInfo.module"
      :doc-model-prop="invoiceBaseInfo.docModel"
      @rightMenuOperation="handleRightMenuOperation"
      @listDataReloaded="handleListDataReloaded"
    >
      <!-- 顶部操作按钮插槽 -->
      <template slot="listTopRightOprSlots">
        <el-button
          v-for="btn in topButtons"
          :key="btn.text"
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
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(slotProps.scopeRow)">
          <span>查看订单</span>
        </el-dropdown-item>
        <!--  && slotProps.scopeRow.push_nc_status -->
        <el-dropdown-item
          v-if="slotProps.scopeRow.invoice_from === '41'"
          size="mini"
          icon="el-icon-position"
          @click.native="handlePushNc(slotProps.scopeRow)"
        >
          <span>推送NC</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="slotProps.scopeRow.invoice_status_name === '草稿'"
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelOpr(slotProps.scopeRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
      </template>
      <!-- 表格中的处理 -->
      <template slot="invoice_status_name" slot-scope="scope">
        <span>
          {{ scope.row.invoice_status_name }}
          <el-tooltip
            v-if="scope.row.faild_remark && scope.row.invoice_status_name === '开票失败'"
            :content="scope.row.faild_remark"
            class="item"
            effect="dark"
            placement="top-start"
          >
            <i class="el-icon-warning fz-m"></i>
          </el-tooltip>
        </span>
      </template>
    </CommonList>

    <el-dialog
      title="申请开票"
      :visible.sync="invoiceBaseInfo.dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      width="80%"
      top="5vh"
      :before-close="handleDialogClose"
    >
      <div class="dialog-content">
        <!-- 搜索栏 -->
        <div v-if="isEditable" class="fixed-search-bar">
          <el-form :inline="true" class="search-form">
            <el-form-item label="源单类型">
              <el-select
                v-model="searchCriteria.sourceType"
                placeholder="源单类型"
                @change="handleSourceTypeChange"
              >
                <el-option
                  v-for="item in configData.sourceTypeOptions"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-form>
        </div>

        <div class="invoice-apply-container">
          <!-- 源列表容器 -->
          <div class="source-list-wrapper">
            <CommonList
              ref="sourceDocList"
              :module-prop="invoiceBaseInfo.module"
              :doc-model-prop="sourceDocModel"
              :table-height="sourceListTableHeight"
              :is-list-show-search-bar="isEditable"
              :is-list-can-edit-props="isEditable"
              :select-init="selectInit"
              @getMulitleData="handleSourceDocMultipleSelection"
              @listRowClick="handleSourceDocListRowClick"
              @onManualQuery="handleSourceDocManualQuery"
            />
          </div>

          <!-- 明列表容器 -->
          <transition name="slide-fade">
            <div
              v-if="invoiceDetails.list.length > 0"
              class="details-list-wrapper"
            >
              <CommonTable
                ref="commonTable"
                :list="invoiceDetails.list"
                :total="invoiceDetails.total"
                :field-conf="invoiceDetails.fieldConfig"
                :list-loading="invoiceDetails.loading"
                :selection="isEditable"
                :height="detailListTableHeight"
                :is-show-list-pager="false"
                @selection="handleDetailSelectionChange"
              />
            </div>
          </transition>
        </div>
      </div>

      <!-- 弹窗底部操作按钮 -->
      <span v-if="isEditable" slot="footer" class="dialog-footer">
        <el-button round @click="handleCancel">取 消</el-button>
        <el-button
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          @click="onConfirmClick"
        >确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { debounce } from 'lodash'
import waves from '@/directive/waves'
import { GetBaseData } from '@/api/common'
import commonListApi from '@/api/commonPage/commonList.js'
import { CheckCreateData, Delete } from '@/api/onlineInvoiceApply'

export default {
  name: 'OnlineInvoiceApply',
  components: {
    CommonList: () => import('@/views/commonPage/commonList'),
    CommonTable: () => import('@/components/CommonTable')
  },
  directives: { waves },

  data() {
    return {
      // 基础信息
      invoiceBaseInfo: {
        module: 'invoice',
        docModel: 'ErpaInvoiceApplication',
        dialogVisible: false
      },

      // 搜索条件
      searchCriteria: {
        sourceType: '40'
      },

      // 明细数据
      invoiceDetails: {
        loading: false,
        list: [],
        fieldConfig: {},
        total: 0
      },

      // 配据
      configData: {
        sourceTypeOptions: []
      },

      // 源单模型
      sourceDocModel: 'OnlineInvoiceOrder',

      // 表格高度
      sourceListTableHeight: '54vh',
      detailListTableHeight: '54vh',

      // 当前活动行
      modalActiveTableRow: {},

      // 提交缓存 - 用于存储最终提交的数据
      submitCache: {
        selectedDetails: [], // 存储符合接口格式的明细数据
        orderNos: new Set() // 存储选中的订单号
      },

      // 是否可以编辑
      isEditable: true,

      // 添加固定参数
      fixedParams: {} // 存储固定的查询参数
    }
  },

  computed: {
    /**
     * @description: 顶部操作按钮
     * @return {*}
     */
    topButtons() {
      return [{
        text: '申请开票',
        handler: this.handleApplyInvoice
      }]
    },

    /**
     * @description: 只有下面三种专票需要必传，其他无需必传。
     * 全电专票 增值税专用发票（纸质） 增值税专用发票（电子）
     */
    invoiceTypeCom() {
      const invoiceType = +this.formdata.invoice_type
      return (
        invoiceType === 1 ||
        invoiceType === 4 ||
        invoiceType === 7
      )
    },

    /**
     * @description: 判断是否可以编辑
     */
    canEdit() {
      return this.$route.query.canEdit || false
    }
  },

  created() {
    this.initializeSourceTypeOptions()
  },

  methods: {
    /**
     * @description: 初始化源单类型选项
     * @return {*}
     */
    async initializeSourceTypeOptions() {
      try {
        const res = await GetBaseData({ codeTypes: 'online_source_order_type' })

        if (Number(res.data.res_status_code) === 0) {
          const options = res.data.res_content['online_source_order_type'] || []
          this.$set(this.configData, 'sourceTypeOptions', options)
        }
      } catch (error) {
        this.$message.error('获取源单类型失败')
      }
    },

    /**
     * @description: 处理确认操作
     * @return {*}
     */
    onConfirmClick: debounce(function() {
      if (!this.validateSelections()) return
      this.submitInvoiceApplication(this.buildConfirmParams())
    }, 300),

    /**
     * @description: 验证选择数据
     * @return {*}
     */
    validateSelections() {
      const selectedOrdersCount = this.submitCache.orderNos.size

      if (Number(this.searchCriteria.sourceType) !== 41 && selectedOrdersCount === 0) {
        this.$message.error('请选择需要开票的订单')
        return false
      }
      return true
    },

    /**
     * @description: 提交参数
     */
    buildConfirmParams() {
      const orderNos = Array.from(this.submitCache.orderNos)
      const params = {
        InvoiceFrom: this.searchCriteria.sourceType,
        OrderNos: orderNos,
        SelectedDetails: this.submitCache.selectedDetails.filter(
          detail => orderNos.includes(detail.OrderNo)
        )
      }
      return params
    },

    /**
     * @description: 提交发票申请
     * @param {Object} params 提交参数
     */
    async submitInvoiceApplication(params) {
      try {
        const res = await CheckCreateData(params)
        if (Number(res.data.res_status_code) === 0) {
          this.handleCreateSuccess(res.data.res_content, params)
        } else {
          this.$message.error(res.data.res_message || '发票申请失败')
        }
      } catch (error) {
        this.$message.error('发票申请异常')
      }
    },

    /**
     * @description: 处理明细选择变化
     * @param {Array} selection 选择数据
     */
    handleDetailSelectionChange(selection) {
      const currentOrderNo = this.modalActiveTableRow && this.modalActiveTableRow.order_no
      if (!currentOrderNo) return

      // 修正属性名 - 使用 OrderNo
      this.submitCache.selectedDetails = this.submitCache.selectedDetails.filter(
        detail => detail.OrderNo !== currentOrderNo
      )

      if (selection.length > 0) {
        const newDetails = selection.map(item => ({
          OrderNo: currentOrderNo,
          GoodNo: item.goods_no,
          OId: item.oid,
          TId: item.tid // 使用 currentOrderNo 作为 TId
        }))

        this.submitCache.selectedDetails.push(...newDetails)
        this.submitCache.orderNos.add(currentOrderNo)
      } else {
        // 果当前订单没有选中任何明细，从 orderNos 中移除
        this.submitCache.orderNos.delete(currentOrderNo)
      }

      // 更新主表选中状态
      this.updateMainTableSelection(selection)
    },

    /**
     * @description: 处理源单类型变化
     * @param {String} val 源单类型值
     */
    handleSourceTypeChange(val) {
      this.$set(this.searchCriteria, 'sourceType', val)

      // 获取源单列表组件
      const sourceList = this.$refs.sourceDocList
      if (!sourceList) return

      // 更新源单类型，但保持其他查询条件不变
      if (sourceList.listQuery && sourceList.listQuery.Query) {
        sourceList.updateSearchForm('source_type', val)
      }

      // 初始化弹窗数据,但保留查询参数
      this.initDialogData(true)
    },

    /**
     * @description: 清空表格选中状态和相关数据
     */
    clearTableSelection() {
      if (this.$refs.sourceDocList) {
        // 使用 tableclearSelection 事件清空选中状态
        this.$refs.sourceDocList.$refs.commonTable && this.$refs.sourceDocList.$refs.commonTable.tableclearSelection()

        // 初始化列表数据
        this.$refs.sourceDocList.initCommonTable()
      }
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      if (row.lost_invoice_amount) {
        return true
      } else {
        return false
      }
    },

    /**
     * @description: 初始化弹窗数据
     * @param {Boolean} keepQuery 是否保留查询参数
     */
    initDialogData(keepQuery = false) {
      // 重置明细数据
      this.invoiceDetails = {
        loading: false,
        list: [],
        fieldConfig: {},
        total: 0
      }

      // 重置提交缓存
      this.submitCache = {
        selectedDetails: [],
        orderNos: new Set()
      }

      // 重置表格高度
      this.sourceListTableHeight = '54vh'
      this.detailListTableHeight = '54vh'

      // 清空当前活动行
      this.modalActiveTableRow = {}
      this.clearTableSelection()
    },

    /**
     * @description: 处理源单多选变化
     * @param {Array} selection 选择数据
     */
    handleSourceDocMultipleSelection(selection) {
      // 更新订单号集合
      this.updateOrderNos(selection)

      // 过滤明细数据
      this.filterSelectedDetails()

      // 处理当前显示明细
      this.handleCurrentDetails(selection)
    },

    /**
     * @description: 更新订单号集合
     * @param {Array} selection 选择数据
     */
    updateOrderNos(selection) {
      this.submitCache.orderNos.clear()
      selection.forEach(order => {
        if (order && order.order_no) {
          this.submitCache.orderNos.add(order.order_no)
        }
      })
    },

    // 推送NC
    handlePushNc(row) {
      this.$confirm('确定要推送NC吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // this.pushNc(row)
      }).catch(() => {})
    },

    /**
     * @description: 过滤明细数据
     */
    filterSelectedDetails() {
      this.submitCache.selectedDetails = this.submitCache.selectedDetails.filter(
        detail => this.submitCache.orderNos.has(detail.OrderNo)
      )
    },

    /**
     * @description: 处理当前显示明细
     * @param {Array} selection 选择数据
     */
    handleCurrentDetails(selection) {
      if (!this.modalActiveTableRow) return

      const currentOrderNo = this.modalActiveTableRow.order_no
      const isCurrentOrderSelected = selection.some(item => item.order_no === currentOrderNo)

      if (!this.$refs.commonTable) return

      if (!isCurrentOrderSelected) {
        // 当前订单未被选中,清空明细选择
        this.$refs.commonTable.tableclearSelection()
        this.submitCache.selectedDetails = this.submitCache.selectedDetails.filter(
          detail => detail.OrderNo !== currentOrderNo
        )
      }
    },

    /**
     * @description: 处理源单列表行点击
     * @param {Object} row 当前行数据
     */
    handleSourceDocListRowClick({ row }) {
      if (!row) return

      // 更新表格高度
      this.sourceListTableHeight = '25vh'
      this.detailListTableHeight = '20vh'

      // 保存当前选中的订单行
      this.modalActiveTableRow = row

      // 获取订单详情
      this.getOrderDetails(row)
    },

    /**
     * @description: 获取订单详情
     * @param {Object} row 当前行数
     * @return {*}
     */
    async getOrderDetails(row) {
      this.$set(this.invoiceDetails, 'list', [])
      this.$set(this.invoiceDetails, 'loading', true)

      try {
        const params = {
          module: 'invoice',
          params: {
            DocModel: 'OnlineInvoiceOrder',
            Query: {
              order_no: row.order_no,
              invoice_id: this.isEditable ? null : row.invoice_id
            },
            queryName: this.isEditable
              ? `Apply.GetOrderDetail.${row.order_type}`
              : 'View.GetOrderDetail',
            page_size: 10000
          }
        }

        const response = await commonListApi.GetDocumentPageList(params)

        if (response.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = response.data.res_content
          this.$set(this.invoiceDetails, 'list', data_list)
          this.$set(this.invoiceDetails, 'fieldConfig', field_conf)
          this.$set(this.invoiceDetails, 'total', total_count)
        } else {
          this.$message.error(response.data.res_message || '获取订单详情失败')
        }
      } catch (error) {
        this.$message.error('获取订单详情发生异常')
      } finally {
        this.$set(this.invoiceDetails, 'loading', false)
      }
    },

    /**
     * @description: 更新主表选中状态
     * @param {Array} detailSelection 明细选数据
     * @return {*}
     */
    updateMainTableSelection(detailSelection) {
      const sourceListComponent = this.$refs.sourceDocList
      if (!sourceListComponent || !this.modalActiveTableRow) return

      const currentOrder = this.modalActiveTableRow
      const totalDetails = this.invoiceDetails.list.length
      const selectedCount = detailSelection.length

      if (selectedCount === 0) {
        sourceListComponent.$refs.commonTable.$refs.table.toggleRowSelection(currentOrder, false)
      } else {
        sourceListComponent.$refs.commonTable.$refs.table.toggleRowSelection(currentOrder, true)

        // 设置半选状态
        if (selectedCount < totalDetails) {
          this.$nextTick(() => {
            const row = sourceListComponent.$refs.commonTable.$refs.table.bodyWrapper.querySelector(
              `tr[data-row-key="${currentOrder.order_no}"]`
            )
            if (row && row.querySelector('.el-checkbox')) {
              row.querySelector('.el-checkbox').classList.add('is-indeterminate')
            }
          })
        }
      }
    },

    /**
     * @description: 处理对话框关闭
     * @param {Function} done 回调函数
     * @return {*}
     */
    handleDialogClose(done) {
      // 直接关闭弹窗
      done()
    },

    /**
     * @description: 处理取消按钮点击
     */
    handleCancel() {
      // 关闭弹窗
      this.invoiceBaseInfo.dialogVisible = false
      // 清空源单列表的查询条件和选中状态
      if (this.$refs.sourceDocList) {
        // 清空查询条件
        this.$refs.sourceDocList.listQuery = {}
      }
      // 初始化其他数据
      this.initDialogData()
    },

    /**
     * @description: 申请开票
     */
    handleApplyInvoice() {
      this.isEditable = true
      this.searchCriteria.sourceType = '40'
      this.invoiceBaseInfo.dialogVisible = true
      this.fixedParams = {} // 清空固定参数

      // 初始化弹窗数据
      this.initDialogData()

      // 初始化源单列表的查询条件
      if (this.$refs.sourceDocList) {
        // 设置默认的查询条件
        const defaultQuery = {
          trade_time_start: (() => {
            const date = new Date()
            date.setDate(date.getDate() - 7)
            return date.toISOString().split('T')[0]
          })(),
          trade_time_end: new Date().toISOString().split('T')[0]
        }

        // 使用 updateSearchForm 方法更新每个查询条件
        Object.keys(defaultQuery).forEach(key => {
          this.$refs.sourceDocList.updateSearchForm(key, defaultQuery[key])
        })
      }
    },

    /**
     * @description: 处理右键菜单操作
     * @param {Object} row 当前行数据
     * @param {Object} operation 操作类型
     * @return {*}
     */
    handleRightMenuOperation({ row, operation }) {
      // 可以添加其他处理逻辑
    },

    /**
     * @description: 处理列表数据重新加载
     * @return {*}
     */
    handleListDataReloaded() {
      // console.log('列表数据重新加载')
      // 可以添加其他处理逻辑
    },

    /**
     * @description: 处理创建成功
     * @param {Object} content 创建成功返回的数据
     * @return {*}
     */
    handleCreateSuccess(content, params) {
      // 关闭对话框
      const order_no = params.OrderNos && params.OrderNos[0]
      this.invoiceBaseInfo.dialogVisible = false
      this.$router.push({
        path: '/invoice/OnlineInvoiceApplyDetail',
        query: {
          key: content.key,
          order_no: order_no,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath: this.$route.path,
          sourceType: this.searchCriteria.sourceType
        }
      })
    },

    /**
     * @description: 处理打开详情
     */
    handleOpenDetail(row) {
      row.invoice_from === '41' ? this.handleDetail(row)
        : this.handleOpenDialogDetail(row)
    },

    // to-无源单
    handleDetail(row) {
      this.$router.push({
        path: '/invoice/OnlineInvoiceApplyDetail',
        query: {
          id: row.id,
          type: '3',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath: this.$route.path,
          sourceType: row.invoice_from
        }
      })
    },
    /**
     * @description: 处理打开详情
     */
    handleOpenDialogDetail(row) {
      this.isEditable = false
      this.invoiceBaseInfo.dialogVisible = true
      if (this.$refs.sourceDocList) {
        // 清空查询条件
        this.$refs.sourceDocList.listQuery = {}
      }
      // 初始化弹窗数据
      this.initDialogData()

      // 存储固定参数
      this.fixedParams = {
        id: row.id,
        invoice_from: row['invoice_from']
      }

      // 获取源单类型配置
      const sourceTypeOption = this.configData.sourceTypeOptions.find(
        item => Number(item.value) === Number(row['invoice_from'])
      )

      try {
        // 解析配置
        const memoConfig = JSON.parse(sourceTypeOption.memo)

        // 构建查询参数
        const queryParams = {
          module: this.invoiceBaseInfo.module,
          params: {
            docModel: 'OnlineInvoiceOrder',
            queryName: memoConfig.view_order_list_query_name || 'View.GetOrderList',
            page_size: 1500,
            page_no: 1,
            order_by: '',
            direction: '',
            Query: {
              id: row.id
            }
          }
        }
        // 调用commonList的手动查询方法
        this.$nextTick(() => {
          if (this.$refs.sourceDocList) {
            this.$refs.sourceDocList.executeQuery(queryParams, false)
          }
        })
      } catch (error) {
        this.$message.error('处理查询参数失败')
      }
    },

    /**
     * @description: 处理删除操作
     * @param {Object} row 当前行数据
     * @return {*}
     */
    handleDelOpr(row) {
      this.$confirm('确定要删除该记录？', '删除提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        Delete({
          id: row.id
        }).then(res => {
          if (Number(res.data.res_status_code) === 0) {
            this.$message.success('删除成功')
            // 刷新列表
            this.$refs.commonList.handleFilter()
          }
        }).catch(() => {
          this.$message.error('删除失败')
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },

    /**
     * @description: 处理源单手动查询
     * @param {Object} params 查询参数
     * @param {Function} callback 回调函数
     */
    handleSourceDocManualQuery(params, callback) {
      // 提取查询参
      const queryParams = this.extractQueryParams(params)

      // 获取源单配置
      const sourceTypeConfig = this.getSourceTypeConfig()

      // 当详情的时候 不判断这些内容
      if (this.isEditable) {
        if (!sourceTypeConfig.isValid) {
          this.handleQueryError('未找到对应的源单类型配置', callback)
          return false
        }

        // 参数校验
        const validationResult = this.validateQueryParams(queryParams)
        if (!validationResult.isValid) {
          this.handleQueryError(validationResult.message, callback)
          return false
        }
      }

      // 构建查询参数
      try {
        const queryConfig = this.buildQueryConfig(sourceTypeConfig.config, params, queryParams)
        callback && callback(queryConfig)
      } catch (error) {
        this.handleQueryError('处理查询参数失败', callback)
        return false
      }
    },

    /**
     * @description: 提取查询参数
     * @param {Object} params 查询参数
     * @return {Object} 提取后的查询参数
     */
    extractQueryParams(params) {
      const paramsObj = params && params.params || {}
      const Query = paramsObj.Query || {}
      return {
        company_code: Query.company_code,
        buyer_nick: Query.buyer_nick,
        trade_time_start: Query.trade_time_start,
        trade_time_end: Query.trade_time_end
      }
    },

    /**
     * @description: 获取源单类型配置
     * @param {string} [val] - 源单类型值，如果不传则使用当前选中的sourceType
     * @return {Object} - 返回源单类型配置对象 { isValid: boolean, config: Object }
     */
    getSourceTypeConfig(val) {
      // 获取源单类型值，优先使用传入的val，否则使用当前选中的sourceType
      const sourceType = val || this.searchCriteria.sourceType

      // 查找对应的源单类型配置
      const sourceTypeOption = this.configData.sourceTypeOptions.find(
        item => Number(item.value) === Number(sourceType)
      )

      // 如果没有找到配置或没有memo属性，返回无效配置
      if (!sourceTypeOption || !sourceTypeOption.memo) {
        return {
          isValid: false,
          config: null
        }
      }

      try {
        // 解析配置
        const config = JSON.parse(sourceTypeOption.memo)
        return {
          isValid: true,
          config
        }
      } catch (error) {
        // console.error('解析源单类型配置失败:', error)
        return {
          isValid: false,
          config: null
        }
      }
    },

    /**
     * @description: 校验查询参数
     * @param {Object} params 查询参数
     * @return {Object} 校验结果
     */
    validateQueryParams({ company_code, buyer_nick, trade_time_start, trade_time_end }) {
      // 特殊源单类型校验
      if (Number(this.searchCriteria.sourceType) === 40) {
        if (!company_code || !buyer_nick) {
          return {
            isValid: false,
            message: '请选择开票主体和客户网名'
          }
        }
      }

      // 通用参数校验
      if (!trade_time_start || !trade_time_end) {
        return {
          isValid: false,
          message: '下单日期不能为空'
        }
      }

      return { isValid: true }
    },

    /**
     * @description: 构建查询配置
     * @param {Object} memoConfig 源单类型配置
     * @param {Object} params 查询参数
     * @param {Object} queryParams 提取后的查询参数
     * @return {Object} 查询配置
     */
    buildQueryConfig(memoConfig, params, queryParams) {
      const paramsObj = params && params.params || {}
      const baseQuery = {
        DocModel: 'OnlineInvoiceOrder',
        page_size: 1500,
        page_no: paramsObj.page_no || 1,
        order_by: paramsObj.order_by || '',
        direction: paramsObj.direction || '',
        Query: {
          source_type: this.searchCriteria.sourceType,
          ...(paramsObj.Query || {})
        }
      }

      // 根据编辑状态设置查询名称
      if (!this.isEditable && this.fixedParams) {
        baseQuery.queryName = memoConfig.view_order_list_query_name || 'View.GetOrderList'
        baseQuery.Query = { id: this.fixedParams.id }
      } else {
        baseQuery.queryName = memoConfig.apply_order_list_query_name || 'Apply.GetOrderList'
      }

      return {
        module: this.invoiceBaseInfo.module,
        params: baseQuery
      }
    },

    /**
     * @description: 处理查询错误
     * @param {String} message 错误消息
     * @param {Function} callback 回调函数
     * @return {Boolean} 是否处理成功
     */
    handleQueryError(message, callback) {
      this.$message.warning(message)
      if (callback) {
        callback({ loading: false })
      }
      return false
    },

    /**
     * @description: 初始化源单列表
     * @param {String} val 源单类型值
     */
    initSourceDocList(val) {
      // 获取源单列表组件
      const sourceList = this.$refs.sourceDocList
      if (!sourceList) return

      sourceList.closeListLoading()

      // 获取并解析配置
      const config = this.getSourceTypeConfig(val)
      if (!config.isValid) return

      // 构建查询参数
      const queryParams = this.buildSourceListQuery(sourceList, val, config.config)

      // 更新源单列表
      this.updateSourceList(sourceList, queryParams)
    },

    /**
     * @description: 构建源单列表查询参数
     */
    buildSourceListQuery(sourceList, val, config) {
      // 获取查询名称
      const queryName = this.isEditable
        ? (config.apply_order_list_query_name || 'Apply.GetOrderList')
        : (config.view_order_list_query_name || 'View.GetOrderList')

      // 保存当前的查询参数
      const currentQuery = sourceList.listQuery && sourceList.listQuery.Query || {}

      // 返回新的查询参数
      return {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        Query: {
          ...currentQuery,
          source_type: val
        },
        queryName
      }
    },

    /**
     * @description: 更新源单列表
     */
    updateSourceList(sourceList, queryParams) {
      // 更新列表查询参数
      sourceList.listQuery = queryParams

      // 执行查询
      sourceList.getList()
    },

    // 辅助方法
    isValidInput(row, field_code) {
      const requiredFields = {
        num: ['num', 'price'],
        price: ['num', 'price'],
        tax_rate: ['paid', 'tax_rate'],
        paid: ['paid', 'tax_rate'],
        tax: ['paid', 'tax']
      }

      const fields = requiredFields[field_code]
      if (!fields) {
        return false
      }

      return fields.every(field => {
        const value = row[field]
        return !isNaN(Number(value)) && value !== null && value !== ''
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.dialog-content {
  height: 70vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.fixed-search-bar {
  padding: 10px 0;
  flex-shrink: 0;
}

.invoice-apply-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: visible;
}

.source-list-wrapper {
  position: relative;
  margin-bottom: 10px;

  .padding-10-container.app-container {
    height: 100% !important;
    min-height: 300px;
  }

  :deep(.el-table) {
    margin-bottom: 40px;
  }

  :deep(.padding-10-container.app-container) {
    height: 100% !important;
    min-height: 300px;
  }

  :deep(.el-table__body-wrapper) {
    height: 100% !important;
  }
}

.details-list-wrapper {
  position: relative;
  margin-top: 10px;
}

// 过渡动画
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

// 确保分页器显示在正确位置
:deep(.el-pagination) {
  position: relative;
  margin: 10px 0;
}

// 表格高度控制
:deep(.el-table) {
  &.has-details {
    max-height: calc(35vh - 40px);
  }
}

</style>
