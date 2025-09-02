<template>
  <div class="order-reconciliation">
    <el-alert
      title="由于数据量过大，每次最多只能查询一万条数据！！！"
      type="warning"
      :closable="false"
    />
    <!-- 修改金额汇总显示区域的布局 -->
    <div v-loading="amountSummaryLoading" class="amount-summary">
      <el-row type="flex" justify="end">
        <el-col :span="4">
          <div class="summary-item">
            <span class="label">本期账单汇总金额：</span>
            <span class="value">{{ number_format(amountSummary.share_amount) || 0.00 }}</span>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="summary-item">
            <span class="label">对账成功数：</span>
            <span class="value">{{ amountSummary.success_count || 0 }}</span>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="summary-item">
            <span class="label">对账失败数：</span>
            <span class="value">{{ amountSummary.fail_count || 0 }}</span>
          </div>
        </el-col>
      </el-row>
    </div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :doc-model-prop="docModel"
      :table-height="isBottomPopoverVisible?'calc(100vh - '+(bottomPopoverHeight+180)+'px)': commonListHeight + 'px'"
      @getMulitleData="handleMultipleSelection"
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
          @click="handleReconciliation(btn.type)"
        >
          {{ btn.text }}
        </el-button>
      </template>

      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button
          v-for="btn in multipleButtons"
          :key="btn.text"
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          @click="btn.handler(multipleData)"
        >
          {{ btn.text }}
        </el-button>
      </template>

      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item
          v-for="item in filteredContextMenuItems"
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
          <el-col :span="16">
            <div class="table-wrapper">
              <h3>单据明细</h3>
              <CommonTable
                ref="leftDetailCommonTable"
                v-bind="leftDetailTableProps"
                @getSelectionData="handleLeftDetailSelection"
                @handleSelectionChangeAll="handleLeftDetailSelection"
                @rightMenuOperation="orderDetailsRightMenuOperation"
                @rowClick="handleLeftDetailRowClick"
              />
              <Contextmenu
                v-if="showBrandAdjustMenu"
                ref="leftDetailMenu"
                :offset-x="0"
                :offset-y="0"
              >
                <div slot="menuList">
                  <el-dropdown-item
                    size="mini"
                    icon="el-icon-document"
                    @click.native="changeBrand(detailActiveTableRow)"
                  >
                    <span>调整品牌</span>
                  </el-dropdown-item>
                </div>
              </Contextmenu>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="table-wrapper">
              <h3>账单明细</h3>
              <CommonTable
                ref="rightDetailCommonTable"
                v-bind="rightDetailTableProps"
                @getSelectionData="handleRightDetailSelection"
                @handleSelectionChangeAll="handleRightDetailSelection"
                @rowClick="handleRightDetailRowClick"
              />
            </div>
          </el-col>
        </el-row>
      </template>
    </BottomPopover>
    <el-dialog
      :visible.sync="isSendBillDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="发送账单"
      width="60%"
    >
      <el-form
        ref="sendBillForm"
        v-loading="isSendBillLoading"
        :rules="sendBillRules"
        :model="sendBillFormData"
      >
        <el-row :gutter="20">
          <el-col v-for="item in formItems" :key="item.prop" :span="12">
            <el-form-item :label="item.label" :prop="item.prop">
              <el-select
                v-model="sendBillFormData[item.prop]"
                :placeholder="item.placeholder"
                :options="item.options"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="isSendBillDialogVisible = false">取消</el-button>
        <el-button :loading="isSendBillBtnLoading" type="primary" @click="handleSubmitSendBill">
          确定
        </el-button>
      </span>
    </el-dialog>
    <!-- 添加新的弹窗用于编辑备注 -->
    <el-dialog
      :visible.sync="isRemarkDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="备注"
      width="30%"
    >
      <el-form ref="remarkForm" :model="remarkForm" :rules="remarkRules">
        <el-form-item label="" prop="remark">
          <el-input
            v-model="remarkForm.remark"
            type="textarea"
            :rows="4"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          size="small"
          round
          type="default"
          class="filter-item hasIcon-btn"
          @click="isRemarkDialogVisible = false"
        >取消</el-button>
        <el-button
          size="small"
          round
          type="primary"
          class="filter-item primary-btn hasIcon-btn"
          @click="saveRemark"
        >保存</el-button>
      </span>
    </el-dialog>
    <el-dialog
      :visible.sync="isChangeBrandDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="调整品牌"
      width="30%"
    >
      <el-form
        ref="changeBrandForm"
        v-loading="changeBrandLoading"
        :model="changeBrandForm"
        :rules="changeBrandRules"
      >
        <el-form-item label="品牌调整为：" prop="brand_code">
          <el-select
            v-model="changeBrandForm.brand_code"
            placeholder="请选择品牌"
            filterable
            :remote="true"
            :remote-method="(query)=> {getAjaxOptions(query)}"
          >
            <el-option
              v-for="item in brandOptions"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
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
          @click="saveChangeBrand"
        >
          保存
        </el-button>
      </span>
    </el-dialog>
    <!-- 更新oms侧数据 弹窗 -->
    <el-dialog
      :visible.sync="isUpdateUkDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="更新oms侧数据"
      width="30%"
    >
      <el-form
        ref="updateUkForm"
        :model="updateUkForm"
        :rules="updateUkRules"
      >
        <el-form-item label="开始时间" prop="startTime">
          <el-date-picker
            v-model="updateUkForm.startTime"
            type="datetime"
            placeholder="请选择开始时间"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            :picker-options="{
              disabledDate(time) {
                return time.getTime() > Date.now()
              }
            }"
            style="width: 220px"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          size="small"
          round
          type="default"
          class="filter-item hasIcon-btn"
          @click="isUpdateUkDialogVisible = false"
        >
          取消
        </el-button>
        <el-button
          size="small"
          round
          type="primary"
          class="filter-item primary-btn hasIcon-btn"
          @click="handleUpdateUk"
        >
          确定
        </el-button>
      </span>
    </el-dialog>
    <!-- 更新tk单据 弹窗 -->
    <el-dialog
      :visible.sync="isUpdateTkDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="更新tk单据"
      width="30%"
    >
      <el-form
        ref="updateTkForm"
        :model="updateTkForm"
        :rules="updateTkRules"
      >
        <el-form-item label="开始时间" prop="startTime">
          <el-date-picker
            v-model="updateTkForm.startTime"
            type="datetime"
            placeholder="请选择开始时间"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            :picker-options="{
              disabledDate(time) {
                return time.getTime() > Date.now()
              }
            }"
            style="width: 220px"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          size="small"
          round
          type="default"
          class="filter-item hasIcon-btn"
          @click="isUpdateTkDialogVisible = false"
        >
          取消
        </el-button>
        <el-button
          size="small"
          round
          type="primary"
          class="filter-item primary-btn hasIcon-btn"
          @click="handleUpdateTk"
        >
          确定
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import commonListApi from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import { ConfirmMatch, ManualRecon, SetRemark, SetBrand, RunToday, UpdateTK } from '@/api/receivables/orderReconciliation'
import commonFormApi from '@/api/commonPage/commonForm'
import { number_format } from '@/utils/index'
import {
  EexcuteDataSource
} from '@/api/system'

export default {
  name: 'OrderReconciliation',
  components: {
    CommonList,
    CommonTable,
    BottomPopover,
    Contextmenu
  },
  directives: {
    waves
  },
  data() {
    return {
      module: 'recon',
      docModel: 'BillRecon',
      isSendBillDialogVisible: false,
      sendBillFormData: {
        channel: '',
        shop: '',
        reconciliationStatus: '',
        accountPeriod: ''
      },
      isSendBillLoading: false,
      isSendBillBtnLoading: false,
      sendBillRules: {
        channel: [{ required: true, message: '请选择渠道', trigger: 'change' }],
        reconciliationStatus: [{ required: true, message: '请选择对账状态', trigger: 'change' }],
        accountPeriod: [{ required: true, message: '请选择账期', trigger: 'change' }]
      },
      bottomPopoverHeight: 520,
      clientHeight: 680,
      detailsList: [],
      detailsFieldConf: {},
      isDetailsListLoading: false,
      activeTabName: 'orderDetails',
      cachedData: {
        orderDetails: {
          detailsList: [],
          detailsFieldConf: {},
          selectedDetails: []
        },
        reconciliationDetails: {
          detailsList: [],
          detailsFieldConf: {},
          selectedDetails: []
        }
      },
      isBottomPopoverVisible: false,
      selectedDetails: [],
      total: 0,
      multipleSelection: [],
      currentRowId: null,
      activeTabRow: {},
      commonListHeight: 0,
      isRemarkDialogVisible: false,
      remarkForm: {
        remark: ''
      },
      remarkRules: {
        // remark: [
        //   { required: true, message: '请输入备注', trigger: 'blur' }
        // ]
      },
      currentRemarkRow: null,
      amountSummary: {
        reconciled: 0,
        unreconciled: 0,
        partialReconciled: 0
      },
      amountSummaryLoading: false,
      activeTableRow: null,
      isChangeBrandDialogVisible: false,
      changeBrandForm: {
        brand_code: ''
      },
      changeBrandRules: {
        brand_code: [{ required: true, message: '请选择品牌', trigger: 'change' }]
      },
      brandOptions: [],
      changeBrandLoading: false,
      detailActiveTableRow: {}, // 明细行
      // 更新oms侧数据
      isUpdateUkDialogVisible: false,
      updateUkForm: {
        startTime: ''
      },
      updateUkRules: {
        startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }]
      },
      // 更新tk单据
      isUpdateTkDialogVisible: false,
      updateTkForm: {
        startTime: ''
      },
      updateTkRules: {
        startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }]
      }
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
     * @returns {Array} 按钮
     */
    topButtons() {
      const leftSelectedCount = this.cachedData.orderDetails && this.cachedData.orderDetails.selectedDetails
        ? this.cachedData.orderDetails.selectedDetails.length
        : 0
      const rightSelectedCount = this.cachedData.reconciliationDetails && this.cachedData.reconciliationDetails.selectedDetails
        ? this.cachedData.reconciliationDetails.selectedDetails.length
        : 0
      const isDisabled = leftSelectedCount === 0 && rightSelectedCount === 0

      return [
        { text: '明细完全对账', type: 3, disabled: isDisabled },
        { text: '明细临时对账', type: 4, disabled: isDisabled },
        { text: '更新tk单据', type: 6, disabled: false },
        { text: '更新oms侧数据', type: 5, disabled: false }
      ]
    },
    /**
     * 多选按钮
     * @returns {Array} 按钮
     */
    multipleButtons() {
      return [
        // { text: '生成应收成本', handler: this.handleGenerateReceivableCost },
        { text: '完全对账', handler: () => this.handleReconciliation(1) },
        { text: '临时对账', handler: () => this.handleReconciliation(2) }
      ]
    },
    /**
     * 右键菜单项
     * @returns {Array} 菜单项
     */
    contextMenuItems() {
      return [
        { text: '调整为完全核销', icon: 'el-icon-download', handler: this.handleAdjustToFullWriteOff },
        { text: '增加备注', icon: 'el-icon-edit-outline', handler: this.handleAddRemark }
      ]
    },
    /**
     * 发送账单表单项
     * @returns {Array} 表单项
     */
    formItems() {
      return [
        { label: '渠道', prop: 'channel', placeholder: '请选择渠道', options: this.channelOptions },
        { label: '店铺', prop: 'shop', placeholder: '请选择店铺', options: this.shopOptions },
        { label: '对账状态', prop: 'reconciliationStatus', placeholder: '请选择对账状态', options: this.reconciliationStatusOptions },
        { label: '账期', prop: 'accountPeriod', placeholder: '请选择账期', options: this.accountPeriodOptions }
      ]
    },
    /**
     * 左侧明细表格配置
     * @returns {Object} 表格配置
     */
    leftDetailTableProps() {
      return {
        list: this.cachedData.orderDetails.detailsList || [],
        offsetY: this.clientHeight - 80,
        height: this.bottomPopoverHeight - 150,
        total: this.cachedData.orderDetails.detailsList ? this.cachedData.orderDetails.detailsList.length : 0,
        tableKey: 'orderDetails',
        fieldConf: this.cachedData.orderDetails.detailsFieldConf || {},
        listLoading: this.isDetailsListLoading,
        selection: true,
        scrollY: true,
        scrollX: true,
        isShowListPager: false
      }
    },
    /**
     * 右侧账单明细表格配置
     * @returns {Object} 表格配置
     */
    rightDetailTableProps() {
      const reconciliationDetails = this.cachedData.reconciliationDetails || {}
      const detailsList = reconciliationDetails.detailsList || []
      const detailsFieldConf = reconciliationDetails.detailsFieldConf || {}

      return {
        list: detailsList,
        offsetY: this.clientHeight - 80,
        height: this.bottomPopoverHeight - 150,
        total: detailsList.length,
        tableKey: 'reconciliationDetails',
        fieldConf: detailsFieldConf,
        listLoading: this.isDetailsListLoading,
        selection: true,
        scrollY: true,
        scrollX: true,
        isShowListPager: false
      }
    },
    /**
     * 是否显示调整品牌菜单
     * 1. 当行存在
     * 2. 当前行状态为0 未生成应收
     * 3. 当前行账期等于当前账期
     * 4. 当前行商品编码为空或等于JCWL11111111
     * @returns {Boolean}
     */
    showBrandAdjustMenu() {
      return this.detailActiveTableRow &&
             Number(this.detailActiveTableRow.flow_status) !== 2 &&
             Number(this.detailActiveTableRow.flow_status) !== 9 &&
             this.detailActiveTableRow.period === this.currentPeriod &&
             (!this.detailActiveTableRow.goods_no ||
              this.detailActiveTableRow.goods_no === '' ||
              this.detailActiveTableRow.goods_no === 'JCWL11111111')
    },
    /**
     * 过滤后的右键菜单项
     * @param {Object} row 当前行数据
     * @returns {Array} 过滤后的菜单项
     */
    filteredContextMenuItems() {
      if (!this.activeTabRow) {
        return []
      }
      return this.contextMenuItems.filter(item =>
        this.checkContextMenuItemVisibility(item, this.activeTabRow)
      )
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
    this.fetchChannelOptions()
    this.fetchShopOptions()
    this.fetchReconciliationStatusOptions()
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
    ...mapActions(['fetchChannelOptions', 'fetchShopOptions', 'fetchReconciliationStatusOptions', 'fetchAccountPeriodOptions']),
    /**
     * 初始化缓数据
     */
    initCachedData() {
      this.cachedData = {
        orderDetails: {
          detailsList: [],
          detailsFieldConf: {},
          selectedDetails: []
        },
        reconciliationDetails: {
          detailsList: [],
          detailsFieldConf: {},
          selectedDetails: []
        }
      }
    },
    /**
     * 多选
     * @param {Array} data 多选数据
     */
    handleMultipleSelection(data) {
      this.multipleSelection = data
    },

    /**
     * 对账
     * @param {Number} type 对账类型
     *  1: 匹配对账
     *  2: 临时对账
     *  3: 完全对账
     *  4: 批量对账
     *  6: 运行今日对账
     *  5: 更新oms侧数据
     */
    handleReconciliation(type) {
      const { leftDetailIds, rightDetailIds, isInvalid } = this.getReconciliationData(type)

      if (type === 5) {
        this.runToday()
        return
      } else if (type === 6) {
        this.updateUk()
        return
      }

      if (isInvalid) {
        this.$message.warning('只能对"未核销"状态的数据进行对账操作')
        return
      }

      this.confirmAndReconcile(type, leftDetailIds, rightDetailIds)
    },

    /**
     * 更新oms侧数据 - 打开弹窗
     */
    runToday() {
      this.isUpdateUkDialogVisible = true
      this.$nextTick(() => {
        if (this.$refs.updateUkForm) {
          this.$refs.updateUkForm.clearValidate()
        }
      })
    },

    /**
     * 更新oms侧数据 - 提交
     */
    handleUpdateUk() {
      if (!this.$refs.updateUkForm) return
      this.$refs.updateUkForm.validate((valid) => {
        if (valid) {
          // 确保时间格式正确传递，避免时区问题
          const rawTime = this.updateUkForm.startTime
          // 使用moment.js确保时间格式一致性，避免时区转换问题
          const formattedTime = this.$moment(rawTime).format('YYYY-MM-DD HH:mm:ss')

          RunToday({
            startTime: formattedTime
          }).then((response) => {
            if (response.data.res_status_code === '0') {
              this.$message.success(response.data.res_message)
              this.isUpdateUkDialogVisible = false
              this.handleListDataReloaded()
            } else {
              this.$message.error(response.data.res_message)
            }
          }).catch(() => {
            this.$message.error('更新失败，请重试')
          })
        }
      })
    },

    /**
     * 更新tk单据 - 打开弹窗
     */
    updateUk() {
      this.isUpdateTkDialogVisible = true
      this.$nextTick(() => {
        if (this.$refs.updateTkForm) {
          this.$refs.updateTkForm.clearValidate()
        }
      })
    },

    /**
     * 更新tk单据 - 提交
     */
    handleUpdateTk() {
      if (!this.$refs.updateTkForm) return
      this.$refs.updateTkForm.validate((valid) => {
        if (valid) {
          // 确保时间格式正确传递，避免时区问题
          const rawTime = this.updateTkForm.startTime
          // 使用moment.js确保时间格式一致性，避免时区转换问题
          const formattedTime = this.$moment(rawTime).format('YYYY-MM-DD HH:mm:ss')

          UpdateTK({
            startTime: formattedTime
          }).then((response) => {
            if (response.data.res_status_code === '0') {
              this.$message.success(response.data.res_message)
              this.isUpdateTkDialogVisible = false
              this.handleListDataReloaded()
            } else {
              this.$message.error(response.data.res_message)
            }
          }).catch(() => {
            this.$message.error('更新失败，请重试')
          })
        }
      })
    },

    /**
     * 获取对账数据
     * @param {Number} type 对账类型
     * @returns {Object} 对账数据
     */
    getReconciliationData(type) {
      const leftDetailIds = this.getFilteredDetailIds('orderDetails')
      const rightDetailIds = this.getFilteredDetailIds('reconciliationDetails')
      const isInvalid = this.checkInvalidSelection('orderDetails') || this.checkInvalidSelection('reconciliationDetails')

      return { leftDetailIds, rightDetailIds, isInvalid }
    },

    /**
     * 获取对账数据
     * @param {String} detailType 对账类型
     * @returns {Array} 对账数据
     */
    getFilteredDetailIds(detailType) {
      return this.cachedData[detailType] && this.cachedData[detailType].selectedDetails
        ? this.cachedData[detailType].selectedDetails.filter((item) => item.match_status === 1).map((item) => item.id)
        : []
    },

    /**
     * 检查是否存在无效数据
     * @param {String} detailType 对账类型
     * @returns {Boolean} 是否存在效数据
     */
    checkInvalidSelection(detailType) {
      return this.cachedData[detailType] && this.cachedData[detailType].selectedDetails
        ? this.cachedData[detailType].selectedDetails.some((item) => item.match_status !== 1)
        : false
    },

    /**
     * 确执行对账
     * @param {Number} type 对账类型
     * @param {Array} leftDetailIds 左侧对账数据
     * @param {Array} rightDetailIds 右侧对账数据
     */
    confirmAndReconcile(type, leftDetailIds, rightDetailIds) {
      const params = {
        ids: type < 3 ? this.multipleSelection.map((item) => item.id) : [this.activeTabRow.id],
        left_detailIds: type > 2 ? leftDetailIds : [],
        right_detailIds: type > 2 ? rightDetailIds : [],
        match_status: type === 1 || type === 3 ? 3 : 2
      }

      const confirmMessage = type === 1 || type === 3 ? '确定将所选数据完全对账吗？' : '确定将所选数据临时对账吗？'

      this.$confirm(confirmMessage, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.performReconciliation(params)
      }).catch(() => {
        this.$message.info('已取消作')
      })
    },

    /**
     * 执行对账
     * @param {Object} params 对账参数
     */
    performReconciliation(params) {
      ManualRecon(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$message.success(response.data.res_message)
          // this.handleListDataReloaded()
        } else {
          this.$message.error(response.data.res_message)
        }
      }).catch(() => {
        this.$message.error('对账作失败，请重试')
      })
    },

    /**
     * 左侧明细选择
     * @param {Array} val 选择数据
     */
    handleLeftDetailSelection(val) {
      this.updateDetailSelection('orderDetails', val)
    },

    /**
     * 右明细选择
     * @param {Array} val 选择数据
     */
    handleRightDetailSelection(val) {
      this.updateDetailSelection('reconciliationDetails', val)
    },

    /**
     * 更新明细选择
     * @param {String} detailType 对账类型
     * @param {Array} val 选择数据
     */
    updateDetailSelection(detailType, val) {
      this.cachedData[detailType].selectedDetails = val
      this.$forceUpdate()
    },

    /**
     * 调整为完全核销
     * @param {Object} data 数据
     */
    handleAdjustToFullWriteOff(data) {
      const params = { id: this.activeTabRow.id }
      this.$confirm('确定��调整为完全核销吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        ConfirmMatch(params).then((response) => {
          if (response.data.res_status_code === '0') {
            this.$message.success(response.data.res_message)
            // this.handleListDataReloaded()
          } else {
            this.$message.error(response.data.res_message)
          }
        }).catch((error) => {
          console.error('ConfirmMatch调整失败:', error)
          this.$message.error('调整失败，请重试')
        })
      }).catch(() => {
        this.$message.info('已取消操作')
      })
    },

    /**
     * 增加备注
     * @param {Object} data 数据
     */
    handleAddRemark(data) {
      this.isRemarkDialogVisible = true
      const { remark } = this.activeTabRow
      this.remarkForm.remark = remark || ''
      this.$nextTick(() => {
        this.$refs.remarkForm.clearValidate()
      })
    },

    /**
     * 存备注
     */
    saveRemark() {
      this.$refs.remarkForm.validate((valid) => {
        if (valid) {
          if (!this.activeTabRow) {
            this.$message.error('未找到当前行数据')
            return
          }

          const params = {
            id: this.activeTabRow.id,
            remark: this.remarkForm.remark
          }

          SetRemark(params).then((response) => {
            const { res_message, res_status_code } = response.data
            if (res_status_code === '0') {
              this.$message.success('备注保存成功')
              this.isRemarkDialogVisible = false
              // this.handleListDataReloaded() // 使用修改后的方法来刷新列表
            } else {
              this.$message.error(res_message || '备注保存失败')
            }
          }).catch((error) => {
            console.error('SetRemark备注保存失败:', error)
            this.$message.error('备注保存失败，请重试')
          })
        } else {
          return false
        }
      })
    },

    /**
     * 生成应收成本
     * @param {Array} multipleData 多数据
     */
    handleGenerateReceivableCost(multipleData) {
      // Implement generate receivable cost logic
    },

    /**
     * 列表行点击
     * @param {Object} row 数据
     */
    handleListRowClick({ row }) {
      this.isBottomPopoverVisible = true
      this.activeTabRow = row
      this.currentRowId = row.id

      this.cachedData = {
        orderDetails: {},
        reconciliationDetails: {}
      }

      // 同时获取左右两侧的数据
      this.getDetailList(row, 'orderDetails')
      this.getDetailList(row, 'reconciliationDetails')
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

      // 调用 CommonList 组��的 reloadData 方法刷新列表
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
          QueryName: detailType === 'orderDetails' ? 'GetLeftList' : 'GetRightList',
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

          // 使用 Vue.set 更新缓存据
          this.$set(this.cachedData[detailType], 'detailsList', detailsList)
          this.$set(this.cachedData[detailType], 'detailsFieldConf', detailsFieldConf)
          this.$set(this.cachedData[detailType], 'selectedDetails', [])

          this.$nextTick(() => {
            const tableRef = detailType === 'orderDetails' ? 'leftDetailCommonTable' : 'rightDetailCommonTable'
            if (this.$refs[tableRef]) {
              this.$refs[tableRef].doLayout()
              this.$refs[tableRef].tableclearSelection()
            }
          })
        } else {
          this.$message.error(res_message)
        }
      }).catch((error) => {
        console.error(`获取${detailType === 'orderDetails' ? '左侧' : '右侧'}详情列表失败:`, error)
        this.$message.error(`获取${detailType === 'orderDetails' ? '左侧' : '右侧'}详情列表失败，请重试`)
      }).finally(() => {
        this.isDetailsListLoading = false
      })
    },

    /**
     * 恢复选择
     */
    restoreSelections() {
      if (this.$refs.leftDetailCommonTable && this.selectedDetails.length > 0) {
        this.$nextTick(() => {
          this.selectedDetails.forEach((selectedRow) => {
            const row = this.cachedData.orderDetails.detailsList.find((r) => r.id === selectedRow.id)
            if (row) {
              this.$refs.leftDetailCommonTable.toggleRowSelection(row, true)
            }
          })
        })
      }
      if (this.$refs.rightDetailCommonTable && this.selectedDetails.length > 0) {
        this.$nextTick(() => {
          this.selectedDetails.forEach((selectedRow) => {
            const row = this.cachedData.reconciliationDetails.detailsList.find((r) => r.id === selectedRow.id)
            if (row) {
              this.$refs.rightDetailCommonTable.toggleRowSelection(row, true)
            }
          })
        })
      }
    },

    /**
     * 发送账单
     */
    handleSubmitSendBill() {
      this.$refs.sendBillForm.validate((valid) => {
        if (valid) {
          this.isSendBillBtnLoading = true
          this.$message.success('发送账单成功')
          this.isSendBillDialogVisible = false
          this.isSendBillBtnLoading = false
        } else {
          return false
        }
      })
    },

    /**
     * 左侧明细点击
     * @param {Object} row 数据
     */
    handleLeftDetailRowClick({ row }) {
      this.highlightRelatedRows({ row }, 'orderDetails', 'reconciliationDetails')
    },

    /**
     * 右侧明细行点击
     * @param {Object} row 数据
     */
    handleRightDetailRowClick({ row }) {
      this.highlightRelatedRows({ row }, 'reconciliationDetails', 'orderDetails')
    },

    /**
     * 高亮相关行
     * @param {Object} rowData 数据
     * @param {String} clickedSide 点击侧
     * @param {String} otherSide 其他侧
     */
    highlightRelatedRows({ row }, clickedSide, otherSide) {
      // 1. 先清除所有高亮状态，确保所有行都被重置
      this.clearAllHighlights()

      // 2. 如果没有有效的数据或mapping_id为0，直接返回
      if (!row || !row.mapping_id || Number(row.mapping_id) === 0) {
        return
      }

      // 3. 获取两侧的所有行数据
      const clickedSideRows = this.cachedData[clickedSide].detailsList || []
      const otherSideRows = this.cachedData[otherSide].detailsList || []

      this.$nextTick(() => {
        // 高亮点击侧相关行
        clickedSideRows.forEach((r, index) => {
          if (r.mapping_id && Number(r.mapping_id) !== 0 && r.mapping_id === row.mapping_id) {
            this.highlightRow(clickedSide, index)
          }
        })

        // 高亮另一侧相关行
        otherSideRows.forEach((r, index) => {
          if (r.mapping_id && Number(r.mapping_id) !== 0 && r.mapping_id === row.mapping_id) {
            this.highlightRow(otherSide, index)
          }
        })
      })
    },

    /**
     * 清除所有高亮
     */
    clearAllHighlights() {
      ['leftDetailCommonTable', 'rightDetailCommonTable'].forEach((tableRef) => {
        if (this.$refs[tableRef]) {
          const table = this.$refs[tableRef].$el
          // 确保获取所有行，包括可能被缓存的行
          const allRows = table.querySelectorAll('.el-table__row')
          allRows.forEach((row) => {
            row.classList.remove('highlight-row')
            // 移除所有可能的高亮相关类
            row.classList.remove('current-row')
            row.classList.remove('hover-row')
          })
        }
      })
    },

    /**
     * 高亮指定行
     * @param {String} side 表格侧（'orderDetails' 或 'reconciliationDetails'）
     * @param {Number} index 行索引
     */
    highlightRow(side, index) {
      const tableRef = side === 'orderDetails' ? 'leftDetailCommonTable' : 'rightDetailCommonTable'
      if (this.$refs[tableRef]) {
        const table = this.$refs[tableRef].$el
        const rows = table.querySelectorAll('.el-table__row')
        if (rows[index]) {
          // 确保先移除其他高亮状态
          rows[index].classList.remove('current-row')
          rows[index].classList.remove('hover-row')
          // 添加我们的高亮类
          rows[index].classList.add('highlight-row')
        }
      }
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
     * 处理搜索事件
     */
    handleSearch() {
      // 重置所有相关数据
      this.initCachedData()
      this.currentRowId = null
      this.isBottomPopoverVisible = false // 隐藏底部弹窗
      this.detailsList = []
      this.detailsFieldConf = {}
      this.selectedDetails = []
      this.activeTabRow = null // 重置当前选中行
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
     * @description 获取金额总
     * @param {Object} params 查询参数
     */
    getAmountSummary(params = null) {
      this.amountSummaryLoading = true

      // 如果没有传入参数,则使用当前列表的查询参数

      const requestParams = {
        module: 'recon',
        params: {
          docModel: 'BillRecon',
          queryName: 'GetTotal',
          Query: params['Query'] || {} // 如果是从列表查询传入的参数,直接使用 Query
        }
      }

      return commonFormApi.GetDocumentById(requestParams).then((response) => {
        const { res_content, res_status_code, res_message } = response.data
        if (res_status_code === '0') {
          this.amountSummary = res_content['info'] || {}
        } else {
          this.$message.error(res_message || '获取汇总数据失败')
        }
      }).catch((error) => {
        console.error('获取汇总数据失败:', error)
        this.$message.error('获取汇总数据失败')
      }).finally(() => {
        this.amountSummaryLoading = false
      })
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
        console.error('获取当前账���失败:', error)
      })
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
      case '调整为完全核销':
        // 只有在未完全核销的状态下才显示
        return Number(row.match_status) === 2
      case '增加备注':
        // 始终显示备注选项
        return true
      default:
        return true
      }
    },

    /**
     * 处理手动查询
     * @param {Object} params 查询参数
     * @param {Function} callback 回调函数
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
      this.initCachedData()
      this.currentRowId = null
      this.isBottomPopoverVisible = false
      this.detailsList = []
      this.detailsFieldConf = {}
      this.selectedDetails = []
      this.activeTabRow = null

      // 获取汇总数据
      if (params && params.params) {
        this.getAmountSummary(params.params)
      }

      // 返回处理后的参数
      callback && callback(params)
    },

    /**
     * 处理单据明细行右键菜单操作
     * @param {Object} childProps 右键菜单参数
     */
    orderDetailsRightMenuOperation(childProps) {
      const { row, column, event } = childProps
      // 阻止默认的右键单
      event.preventDefault()

      this.detailActiveTableRow = row
      this.$refs.leftDetailMenu.openMenu(row, column, event)
      const { brand_code, brand_short_name } = row
      this.getAjaxOptions(brand_short_name, brand_code)
    },

    /**
     * 获取品牌列表
     * @param {String} query 查询参数
     */
    getAjaxOptions(query, brand_code) {
      if (!query) return // 修改判断条件，允许只有 brand_code 的情况

      EexcuteDataSource({
        data_source_code: 'GetBrandListForRemote',
        keyword_value: query || ''
      }).then(response => {
        const { res_content, res_status_code } = response.data
        if (res_status_code === '0') {
          this.brandOptions = res_content || []
          // 如果有 brand_code，立即设置它
          if (brand_code) {
            this.$set(this.changeBrandForm, 'brand_code', brand_code)
          }
        }
      }).catch(() => {
        this.$message.error('获取品牌列表失败')
      })
    },

    /**
     * 调整品牌
     * @param {Object} row 当前行数据
     */
    changeBrand(row) {
      if (!row) return

      // 先打开弹窗
      this.isChangeBrandDialogVisible = true

      // 清空表单并设置默认���
      this.$nextTick(() => {
        if (this.$refs.changeBrandForm) {
          this.$refs.changeBrandForm.clearValidate()

          // 如果有默认值，直接调用 getAjaxOptions
          if (row.brand_code) {
            // 直接传入 brand_code，不需要查询关键字
            this.getAjaxOptions(null, row.brand_code)
          } else {
            // 如果没有默认值，则清空
            this.$set(this.changeBrandForm, 'brand_code', '')
          }
        }
      })
    },

    /**
     * 保存调整品牌
     */
    saveChangeBrand() {
      this.$refs.changeBrandForm.validate(valid => {
        if (!valid) return

        const params = {
          detailIds: [this.detailActiveTableRow.id],
          brand_code: this.changeBrandForm.brand_code
        }

        this.changeBrandLoading = true

        // 调用修改品牌接口
        SetBrand(params).then(response => {
          const { res_status_code, res_message } = response.data
          if (res_status_code === '0') {
            this.$message.success('品牌调整成功')
            this.isChangeBrandDialogVisible = false

            // 刷新当前行所在的明细列表
            if (this.currentRowId) {
              this.getDetailList({ id: this.currentRowId }, 'orderDetails')
            }
          } else {
            this.$message.error(res_message || '品牌调整失败')
          }
        }).catch(() => {
          this.$message.error('品牌调整失败')
        }).finally(() => {
          this.changeBrandLoading = false
        })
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
}

.app-container.padding-10-container {
  padding-top: 0px!important;
}
</style>

