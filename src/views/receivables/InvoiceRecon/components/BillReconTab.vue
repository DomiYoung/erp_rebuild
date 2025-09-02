<template>
  <div class="order-reconciliation">
    <!-- 顶部操作区 -->
    <div class="operation-area">
      <CommonList
        ref="commonList"
        :module-prop="module"
        :doc-model-prop="docModel"
        :table-height="isBottomPopoverVisible ? 'calc(100vh - '+(bottomPopoverHeight+180)+'px)' : commonListHeight + 'px'"
        @getMulitleData="handleMultipleSelection"
        @listRowClick="handleListRowClick"
        @rightMenuOperation="handleRightMenuOperation"
        @listDataReloaded="handleListDataReloaded"
        @handleGetListCb="handleGetListCb"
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
            toB推送NC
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

    <!-- 底部明细区域 -->
    <BottomPopover
      ref="bottomPopover"
      :visible.sync="isBottomPopoverVisible"
      :height.sync="bottomPopoverHeight"
      :client-height.sync="clientHeight"
    >
      <template slot="body">
        <div class="detail-area">
          <div class="detail-header">
            <h3>分配明细</h3>
            <div class="header-actions">
              <!-- 可以添加操作按钮 -->
            </div>
          </div>
          <div class="detail-content">
            <CommonTable v-bind="leftDetailTableProps" />
          </div>
        </div>
      </template>
    </BottomPopover>

    <!-- 手动匹配弹窗 -->
    <el-dialog
      :visible.sync="isManualMatchDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="手动匹配业务信息"
      width="60%"
      @closed="handleManualMatchDialogClosed"
    >
      <el-form
        ref="manualMatchForm"
        v-loading="manualMatchLoading"
        :model="manualMatchForm"
        :rules="manualMatchRules"
        class="manual-match-form"
        label-width="80px"
        inline
      >
        <el-form-item prop="order_type" label="对账类型">
          <el-select
            v-model="manualMatchForm.order_type"
            placeholder="请选择对账类型"
            style="width: 160px;"
          >
            <el-option
              v-for="item in invoiceTypeList"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="invoice_no" label="发票号码" style="text-align: right;">
          <el-input
            v-model="manualMatchForm.invoice_no"
            placeholder="发票号码"
            style="width: 180px;"

            disabled
          />
        </el-form-item>
        <el-form-item prop="oak_amount" label="发票金额">
          <el-input-number
            v-model="manualMatchForm.oak_amount"
            :precision="2"
            :controls="false"
            placeholder="发票金额"
            style="width: 160px;text-align: right;"
            disabled
            :formatter="value => formatThousands(value)"
            :parser="value => value.replace(/,/g, '')"
          />
        </el-form-item>
        <el-form-item prop="oak_tax_amount" label="发票税额">
          <el-input-number
            v-model="manualMatchForm.oak_tax_amount"
            :precision="2"
            :controls="false"
            placeholder="发票税额"
            style="width: 160px;text-align: right;"
            disabled
            :formatter="value => formatThousands(value)"
            :parser="value => value.replace(/,/g, '')"
          />
        </el-form-item>
        <el-form-item class="full-width">
          <el-table
            :data="manualMatchForm.detailList"
            border
            style="width: 100%"
            height="200px"
          >
            <el-table-column
              prop="order_no"
              label="订单号(说明)"
              min-width="180"
            >
              <template slot-scope="scope">
                <el-input
                  v-model="manualMatchForm.detailList[scope.$index].order_no"
                  placeholder="请输入订单号或说明"
                  @change="validateTableData"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="invoice_amount"
              label="开票金额(含税)"
              min-width="120"
            >
              <template slot-scope="scope">
                <el-input-number
                  v-model="manualMatchForm.detailList[scope.$index].invoice_amount"
                  :precision="2"
                  :controls="false"
                  placeholder="请输入开票金额"
                  style="width: 100%"
                  :formatter="value => formatThousands(value)"
                  :parser="value => value.replace(/,/g, '')"
                  @change="validateTableData"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="tax_amount"
              label="开票税额"
              min-width="120"
            >
              <template slot-scope="scope">
                <el-input-number
                  v-model="manualMatchForm.detailList[scope.$index].tax_amount"
                  :precision="2"
                  :controls="false"
                  placeholder="请输入开票税额"
                  style="width: 100%"
                  :formatter="value => formatThousands(value)"
                  :parser="value => value.replace(/,/g, '')"
                  @change="validateTableData"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="shop_no"
              label="店铺"
              min-width="200"
            >
              <template slot-scope="scope">
                <el-select
                  v-model="manualMatchForm.detailList[scope.$index].shop_no"
                  filterable
                  remote
                  placeholder="请选择店铺"
                  :remote-method="remoteShopSearch"
                  :loading="shopLoading"
                  style="width: 100%"
                  @change="validateTableData"
                >
                  <el-option
                    v-for="item in shopOptions"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column
              prop="brand_code"
              label="品牌"
              min-width="120"
            >
              <template slot-scope="scope">
                <el-select
                  v-model="manualMatchForm.detailList[scope.$index].brand_code"
                  filterable
                  remote
                  placeholder="请选择品牌"
                  :remote-method="remoteBrandSearch"
                  :loading="brandLoading"
                  style="width: 100%"
                  @change="validateTableData"
                >
                  <el-option
                    v-for="item in brandOptions"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column
              fixed="right"
              label="操作"
              width="100"
            >
              <template slot-scope="scope">
                <div class="operation-buttons">
                  <el-button
                    type="text"
                    size="mini"
                    class="delete-btn"
                    @click="handleRemoveRow(scope.$index)"
                  >
                    <i class="el-icon-delete"></i>
                  </el-button>
                  <el-button
                    type="text"
                    size="mini"
                    class="add-btn"
                    @click="handleAddRow(scope.$index)"
                  >
                    <i class="el-icon-circle-plus-outline"></i>
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          size="small"
          round
          class="filter-item hasIcon-btn"
          :disabled="manualMatchLoading"
          @click="isManualMatchDialogVisible = false"
        >
          取消
        </el-button>
        <el-button
          size="small"
          round
          type="primary"
          class="filter-item primary-btn hasIcon-btn"
          :loading="manualMatchLoading"
          @click="saveManualMatch"
        >
          确定
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList/index.vue'
import waves from '@/directive/waves'
import commonListApi from '@/api/commonPage/commonList.js'
import BottomPopover from '@/components/BottomPopover/index.vue'
import CommonTable from '@/components/CommonTable/index.vue'
import { UpdateInvoiceUnRelatedBusiness, ManualMatchData, PushToBInvoiceToNc } from '@/api/receivables/invoiceRecon.js'
import { EexcuteDataSource } from '@/api/system'
import debounce from 'lodash/debounce'
import throttle from 'lodash/throttle'

/**
 * 发票对账单据重组Tab组件 - 使用领域驱动设计思想组织代码
 * @component BillReconTab
 */
export default {
  name: 'BillReconTab',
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
      // 基础配置
      docModel: 'InvoiceRecon',
      module: 'nc',

      // 布局相关状态
      bottomPopoverHeight: 0,
      isBottomPopoverVisible: false,
      commonListHeight: 0,
      clientHeight: 560,

      // 当前选中行信息
      currentRowId: null,
      activeTabRow: null,
      selectedRows: [],

      // 详情数据
      detailsList: [],
      detailsFieldConf: {},
      isDetailsListLoading: false,

      // 手动匹配状态
      isManualMatchDialogVisible: false,
      manualMatchLoading: false,
      manualMatchForm: this._createInitialManualMatchForm(),

      // 表单验证规则
      manualMatchRules: {
        order_type: [{ required: true, message: '请选择对账类型', trigger: 'change' }],
        invoice_no: [{ required: true, message: '请输入发票号码', trigger: 'blur' }],
        oak_amount: [{ required: true, message: '请输入发票金额', trigger: 'blur' }],
        oak_tax_amount: [{ required: true, message: '请输入发票税额', trigger: 'blur' }]
      },

      // 远程搜索相关
      shopOptions: [],
      brandOptions: [],
      shopLoading: false,
      brandLoading: false,

      // 表格数据验证
      tableDataValid: true,

      // 发票类型列表
      invoiceTypeList: []
    }
  },
  computed: {
    /**
     * 左侧明细表格配置
     * @returns {Object} 表格配置属性对象
     */
    leftDetailTableProps() {
      const list = this.detailsList || []
      const height = this.bottomPopoverHeight - 140
      const offsetY = this.clientHeight - 40

      return {
        list,
        offsetY,
        height,
        total: list.length,
        fieldConf: this.detailsFieldConf || {},
        listLoading: this.isDetailsListLoading,
        selection: true,
        scrollY: true,
        scrollX: true,
        isShowListPager: false
      }
    },

    /**
     * 右键菜单项配置
     * @returns {Array<Object>} 菜单项配置数组
     */
    contextMenuItems() {
      return [
        { text: '手动匹配', icon: 'el-icon-edit-outline', handler: this.handleManualMatch },
        { text: '无需关联', icon: 'el-icon-delete', handler: this.handleNoRelated }
      ]
    },

    /**
     * 根据行数据过滤右键菜单项
     * @returns {Function} 过滤函数
     */
    filteredContextMenuItems() {
      return (scopeRow) => {
        return this.contextMenuItems.filter(item => this._checkContextMenuItemVisibility(item, scopeRow))
      }
    },

    /**
     * 表单是否有明细表格数据
     * @returns {boolean} 是否有明细数据
     */
    hasDetailData() {
      return Array.isArray(this.manualMatchForm.detailList) && this.manualMatchForm.detailList.length > 0
    }
  },

  /**
   * 生命周期钩子：组件激活
   */
  activated() {
    this.$nextTick(this._resizeTable)
  },

  /**
   * 生命周期钩子：组件挂载
   */
  mounted() {
    this.$nextTick(this._resizeTable)
    window.addEventListener('resize', this._resizeTable)
  },

  /**
   * 生命周期钩子：组件销毁前
   */
  beforeDestroy() {
    window.removeEventListener('resize', this._resizeTable)
  },

  methods: {
    // ========================
    // = 公共方法（组件API）=
    // ========================

    /**
     * 处理无需关联操作
     * @public
     */
    handleNoRelated() {
      this.$confirm('确认将此发票设置为无需关联吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this._processApiRequest({
          apiCall: UpdateInvoiceUnRelatedBusiness,
          params: { id: this.currentRowId },
          successMsg: '操作成功',
          errorMsg: '操作失败'
        })
      }).catch(() => {
        // 取消操作，不做任何处理
      })
    },

    /**
     * 推送发票到NC
     * @public
     */
    handleToBPushNC(data) {
      const { scopeData: { listQueryDatas }} = data || {}

      this.$confirm('确认将发票推送到NC吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this._processApiRequest({
          apiCall: PushToBInvoiceToNc,
          params: { ...listQueryDatas },
          successMsg: '推送成功',
          errorMsg: '推送失败'
        })
      }).catch(() => {
        // 取消操作，不做任何处理
      })
    },

    /**
     * 处理多选事件
     * @public
     * @param {Array} data - 选中的数据
     */
    handleMultipleSelection(data) {
      this.selectedRows = data || []
    },

    /**
     * 处理列表行点击事件
     * @public
     * @param {Object} data - 行数据
     */
    handleListRowClick(data) {
      const { row } = data || {}
      if (!row || !row.id) {
        this.$message.error('无效的数据')
        return
      }

      // 如果点击的是同一行，且底部弹窗已经显示，则不重复加载
      if (this.currentRowId === row.id && this.isBottomPopoverVisible) {
        return
      }

      // 更新状态
      this.currentRowId = row.id
      this.activeTabRow = row
      this.bottomPopoverHeight = Math.min(window.innerHeight * 0.4, 400)
      this.isBottomPopoverVisible = true

      // 获取详情数据
      this._fetchDetailList(row.id)
    },

    /**
     * 处理右键菜单操作
     * @public
     * @param {Object} data - 操作数据
     */
    handleRightMenuOperation(data) {
      // 实现右键菜单操作的处理逻辑
    },

    /**
     * 处理列表数据重新加载事件
     * @public
     * @param {Object} data - 列表数据
     */
    handleListDataReloaded(data) {
      // 实现列表数据重新加载的处理逻辑
    },

    /**
     * 处理获取列表回调
     * @public
     * @param {Object} data - 回调数据
     */
    handleGetListCb(data) {
      // 实现获取列表回调的处理逻辑
    },

    /**
     * 处理手动查询
     * @public
     * @param {Object} params - 查询参数
     */
    handleManualQuery(params, callback) {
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
      this._resetDetailState()

      // 调用回调函数（如果存在）
      if (typeof callback === 'function') {
        callback(params)
      }
    },

    /**
     * 处理手动匹配
     * @public
     * @param {Object} options - 参数选项
     * @param {Object} options.scopeRow - 行作用域数据
     */
    handleManualMatch({ scopeRow }) {
      this.isManualMatchDialogVisible = true
      this.manualMatchLoading = true
      this._getInvoiceTypeList() // 获取发票类型列表
      this._initManualMatchForm(scopeRow)
        .then(formData => {
          this.manualMatchForm = formData
        })
        .catch(error => {
          this.$message.error(error.message || '初始化表单失败')
        })
        .finally(() => {
          this.manualMatchLoading = false
        })
    },

    /**
     * 保存手动匹配
     * @public
     */
    saveManualMatch() {
      this.$refs.manualMatchForm.validate(valid => {
        if (!valid) {
          this.$message.error('请填写完整的表单信息')
          return
        }

        // 验证明细表格
        if (!this._validateTableData()) {
          this.$message.error('请完善明细表格中的所有必填项')
          return
        }

        this.manualMatchLoading = true

        const params = { ...this.manualMatchForm }

        ManualMatchData(params)
          .then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message.success('保存成功')
              this.isManualMatchDialogVisible = false
              // 重新加载列表
              if (this.$refs.commonList && this.$refs.commonList.getList) {
                this.$refs.commonList.getList()
              }
            } else {
              this.$message.error(res.data.res_message || '保存失败')
            }
          })
          .catch(err => {
            this.$message.error(err.res_message || '保存失败')
          })
          .finally(() => {
            this.manualMatchLoading = false
          })
      })
    },

    /**
     * 处理删除行
     * @public
     * @param {number} index - 行索引
     */
    handleRemoveRow(index) {
      // 至少保留一行
      if (this.manualMatchForm.detailList.length > 1) {
        this.manualMatchForm.detailList.splice(index, 1)
      } else {
        this.$message.warning('至少需要保留一条明细数据')
      }
    },

    /**
     * 处理添加行
     * @public
     */
    handleAddRow() {
      this.manualMatchForm.detailList.push(this._createEmptyDetailRow())
    },

    /**
     * 手动匹配对话框关闭事件处理
     * @public
     */
    handleManualMatchDialogClosed() {
      this.$refs.manualMatchForm.resetFields()
      this.manualMatchForm = this._createInitialManualMatchForm()
    },

    /**
     * 格式化千分位
     * @public
     * @param {number|null} num - 需要格式化的数字
     * @returns {string} 格式化后的字符串
     */
    formatThousands(num) {
      if (num === null || num === undefined) return ''
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    },

    /**
     * 远程搜索店铺
     * @public
     * @type {Function}
     */
    remoteShopSearch: throttle(function(query) {
      if (!query) {
        this.shopOptions = []
        return
      }

      this.shopLoading = true
      this._fetchRemoteOptions({
        dataSourceCode: 'shop_tbl',
        keywordValue: query,
        loading: 'shopLoading',
        options: 'shopOptions',
        errorMsg: '获取店铺数据失败'
      })
    }, 300),

    /**
     * 远程搜索品牌
     * @public
     * @type {Function}
     */
    remoteBrandSearch: throttle(function(query) {
      if (!query) {
        this.brandOptions = []
        return
      }

      this.brandLoading = true
      this._fetchRemoteOptions({
        dataSourceCode: 'GetBrandDropDownList',
        keywordValue: query,
        loading: 'brandLoading',
        options: 'brandOptions',
        errorMsg: '获取品牌数据失败'
      })
    }, 300),

    /**
     * 验证表格数据
     * @public
     * @returns {boolean} 验证结果
     */
    validateTableData() {
      return this._validateTableData()
    },

    // ========================
    // = 私有方法（内部实现）=
    // ========================

    /**
     * 创建初始表单数据
     * @private
     * @returns {Object} 初始表单数据
     */
    _createInitialManualMatchForm() {
      return {
        id: '',
        order_type: 'ToB',
        invoice_no: '',
        oak_amount: null,
        oak_tax_amount: null,
        detailList: [this._createEmptyDetailRow()]
      }
    },

    /**
     * 创建空的明细行
     * @private
     * @returns {Object} 空明细行对象
     */
    _createEmptyDetailRow() {
      return {
        order_no: '',
        invoice_amount: null,
        tax_amount: null,
        shop_no: '',
        brand_code: ''
      }
    },

    /**
     * 处理API请求
     * @private
     * @param {Object} options - 请求配置项
     * @param {Function} options.apiCall - API调用函数
     * @param {Object} options.params - 请求参数
     * @param {string} options.successMsg - 成功消息
     * @param {string} options.errorMsg - 错误消息
     * @returns {Promise} 请求结果Promise
     */
    _processApiRequest({ apiCall, params, successMsg, errorMsg }) {
      return apiCall(params)
        .then(res => {
          const data = res && res.data || {}
          const res_status_code = data.res_status_code
          const res_message = data.res_message

          if (res_status_code === '0') {
            this.$message.success(successMsg)
            // 刷新列表
            if (this.$refs.commonList && this.$refs.commonList.getList) {
              this.$refs.commonList.getList()
            }
            return res
          }

          throw new Error(res_message || errorMsg)
        })
        .catch(err => {
          this.$message.error(err.message || errorMsg)
          return Promise.reject(err)
        })
    },

    /**
     * 获取远程下拉选项
     * @private
     * @param {Object} config - 配置项
     * @param {string} config.dataSourceCode - 数据源编码
     * @param {string} config.keywordValue - 关键词值
     * @param {string} config.loading - 加载状态变量名
     * @param {string} config.options - 选项变量名
     * @param {string} config.errorMsg - 错误提示信息
     */
    _fetchRemoteOptions({ dataSourceCode, keywordValue, loading, options, errorMsg }) {
      EexcuteDataSource({
        data_source_code: dataSourceCode,
        keyword_value: keywordValue
      })
        .then(response => {
          const data = response && response.data || {}
          const res_status_code = data.res_status_code
          const res_content = data.res_content || []
          const res_message = data.res_message

          if (+res_status_code === 0) {
            this[options] = res_content
          } else {
            this.$message.error(res_message || errorMsg)
          }
        })
        .catch(error => {
          console.error(`${errorMsg}:`, error)
          this.$message.error(errorMsg)
        })
        .finally(() => {
          this[loading] = false
        })
    },

    /**
     * 重置详情状态
     * @private
     */
    _resetDetailState() {
      this.currentRowId = null
      this.activeTabRow = null
      this.detailsList = []
      this.detailsFieldConf = {}
      this.isBottomPopoverVisible = false
    },

    /**
     * 获取详情列表
     * @private
     * @param {string|number} id - 记录ID
     * @returns {Promise} 请求结果Promise
     */
    _fetchDetailList(id) {
      if (!id) {
        return Promise.reject(new Error('ID is required'))
      }

      this.isDetailsListLoading = true

      const params = {
        module: this.module,
        params: {
          DocModel: this.docModel,
          QueryName: 'GetInvoiceReconDetailList',
          Query: { id },
          page_size: 1000,
          page_no: 1
        }
      }

      return commonListApi.GetDocumentPageList(params)
        .then(response => {
          if (!response || !response.data) {
            throw new Error('Invalid response data')
          }

          const { res_content, res_status_code, res_message } = response.data

          if (res_status_code !== '0' || !res_content) {
            throw new Error(res_message || '获取数据失败')
          }

          const { field_conf, data_list } = res_content

          if (!field_conf) {
            throw new Error('Invalid field configuration')
          }

          // 批量更新状态，减少重绘
          this.detailsFieldConf = Array.isArray(field_conf) ? { field_list: field_conf } : field_conf
          this.detailsList = Array.isArray(data_list) ? data_list : []

          // 只在成功加载数据后执行一次布局更新
          this.$nextTick(this._resizeTable)

          return this.detailsList
        })
        .catch(error => {
          console.error('获取详情列表失败:', error)
          this.$message.error(error.message || '加载明细数据失败')
          this._resetDetailState()
          return Promise.reject(error)
        })
        .finally(() => {
          this.isDetailsListLoading = false
        })
    },

    /**
     * 自适应表格高度，添加防抖
     * @private
     * @type {Function}
     */
    _resizeTable: debounce(function() {
      const commonList = this.$refs.commonList
      if (!commonList) return

      const commonTable = commonList.$refs.commonTable
      if (!commonTable) return

      const table = commonTable.$refs.table
      if (!table) return

      const el = table.$el
      if (!el) return

      const offsetTop = el.getBoundingClientRect().top
      this.commonListHeight = window.innerHeight - offsetTop - 95
    }, 200),

    /**
     * 初始化手动匹配表单
     * @private
     * @param {Object|null} scopeRow - 行数据，可选
     * @returns {Promise<Object>} 初始化的表单数据Promise
     */
    _initManualMatchForm(scopeRow) {
      if (!scopeRow) {
        return Promise.resolve(this._createInitialManualMatchForm())
      }

      const params = {
        module: this.module,
        params: {
          DocModel: this.docModel,
          QueryName: 'GetInvoiceManualDetailList',
          Query: { id: scopeRow.id },
          page_size: 1000,
          page_no: 1
        }
      }

      console.log(scopeRow)

      return commonListApi.GetDocumentPageList(params)
        .then(response => {
          const data = response && response.data || {}
          const res_content = data.res_content || {}
          const res_status_code = data.res_status_code
          const res_message = data.res_message

          if (res_status_code !== '0' || !res_content) {
            throw new Error(res_message || '获取数据失败')
          }

          const data_list = res_content.data_list || []
          console.log('scopeRow', scopeRow)
          return {
            id: scopeRow.id || '',
            order_type: scopeRow.order_type || 'ToB',
            invoice_no: scopeRow.invoice_no || '',
            oak_amount: scopeRow.oak_amount || null,
            oak_tax_amount: scopeRow.oak_tax_amount || null,
            detailList: Array.isArray(data_list) && data_list.length > 0
              ? data_list
              : [this._createEmptyDetailRow()]
          }
        })
        .catch(error => {
          console.error('获取详情列表失败:', error)
          // 发生错误时返回带有空明细列表的表单
          return {
            id: scopeRow.id || '',
            order_type: scopeRow.order_type || 'ToB',
            invoice_no: scopeRow.invoice_no || '',
            oak_amount: scopeRow.oak_amount || null,
            oak_tax_amount: scopeRow.oak_tax_amount || null,
            detailList: [this._createEmptyDetailRow()]
          }
        })
    },

    /**
     * 验证表格数据
     * @private
     * @returns {boolean} 验证结果
     */
    _validateTableData() {
      const detailList = this.manualMatchForm && this.manualMatchForm.detailList

      if (!Array.isArray(detailList) || detailList.length === 0) {
        return false
      }

      return detailList.every(row => (
        row.order_no &&
        row.invoice_amount !== null &&
        row.tax_amount !== null &&
        row.shop_no &&
        row.brand_code
      ))
    },

    /**
     * 检查右键菜单项是否应该显示
     * @private
     * @param {Object} item - 菜单项
     * @param {Object} row - 行数据
     * @returns {boolean} 是否显示
     */
    _checkContextMenuItemVisibility(item, row) {
      // 如果row为undefined或null，返回false
      if (!row) {
        return false
      }

      const isUnrelated = Number(row.is_related_business) === 0
      const isManualRelated = Number(row.related_type) === 2
      const isManualMatch = Number(row.is_match) !== 0
      const shouldShow = (isUnrelated || isManualRelated) && isManualMatch

      switch (item.text) {
      // 右键按钮，发票[是否关联业务="否"]or[关联方式=手工]的发票行，点击右键显示该按钮
      case '手动匹配':
      case '无需关联':
        return shouldShow
      default:
        return true
      }
    },

    /**
     * 获取发票类型列表
     * @private
     * @returns {Promise<Array>} 发票类型列表Promise
     */
    _getInvoiceTypeList() {
      EexcuteDataSource({
        data_source_code: 'tobc_invoice_order_type',
        keyword_value: ''
      })
        .then(response => {
          const data = response && response.data || {}
          const res_content = data.res_content || []
          this.invoiceTypeList = res_content
        })
    }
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

// 在Vue 2中使用深度选择器
/deep/ .full-width {
  width: 100%;

  .el-form-item__content {
    width: 100%;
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

      .el-form-item__content {
        width: 100%;
      }
    }

    .el-form-item__content {
      .el-input,
      .el-select,
      .el-input-number {
        width: 100%;
      }
    }
  }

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
/deep/ .bottom-popover {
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
