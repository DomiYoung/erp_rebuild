<!--
 * @Author: etong
 * @Date: 2021-07-02 15:33:50
 * @LastEditTime: 2024-06-24 17:59:30
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\views\commonPage\commonList\index.vue
 * Think first, Program later
-->
<template>
  <div class="app-container padding-10-container">
    <JJSearch
      v-if="isListShowSearchBar && !isShowSelection && localSearchConfig && Object.keys(localSearchConfig).length > 0"
      ref="commonListSearch"
      v-model.trim="listQuery"
      :search-config="localSearchConfig"
      :model-code="modelCode"
      :export-loading="exportLoading"
      :is-from-other-detail="isFromOtherDetail"
      :is-show-search-btn-details-by-tabs="true"
      @setDefaultValueCallBack="setDefaultValueCallBack"
      @clearQuery="clearQuery"
      @handleFilter="handleFilter"
      @handleExport="handleExport"
    >
      <template slot="listTopRightOprSlots">
        <div class="button-container">
          <!-- 优先级1: 父组件传递的插槽 -->
          <slot
            v-if="hasSlot('listTopRightOprSlots')"
            :scopeData="listTopRightOprSlotsData"
            name="listTopRightOprSlots"
          ></slot>
          <!-- 优先级2: JSON配置的插槽 -->
          <SlotRenderer
            v-else-if="hasJsonSlot('listTopRightOprSlots')"
            :slot-config="getJsonSlotConfig('listTopRightOprSlots')"
            :slot-props="{ scopeData: listTopRightOprSlotsData }"
            :context-data="getEnhancedContextData()"
            @slot-event="handleSlotEvent"
          />
        </div>
      </template>
      <template slot="customSearchHeader">
        <!-- 优先级1: 父组件传递的插槽 -->
        <slot
          v-if="hasSlot('customSearchHeader')"
          :scopeData="listTopRightOprSlotsData"
          name="customSearchHeader"
        ></slot>
        <!-- 优先级2: JSON配置的插槽 -->
        <SlotRenderer
          v-else-if="hasJsonSlot('customSearchHeader')"
          :slot-config="getJsonSlotConfig('customSearchHeader')"
          :slot-props="{ scopeData: listTopRightOprSlotsData }"
          :context-data="getEnhancedContextData()"
          @slot-event="handleSlotEvent"
        />
      </template>
    </JJSearch>
    <slot v-if="hasSlot('tableCustomeList')" name="tableCustomeList">
    </slot>
    <template v-else>
      <slot v-if="hasSlot('listContentSlot')" name="listContentSlot">
      </slot>
      <SlotRenderer
        v-else-if="hasJsonSlot('listContentSlot')"
        :slot-config="getJsonSlotConfig('listContentSlot')"
        :slot-props="{}"
        :context-data="getEnhancedContextData()"
        @slot-event="handleSlotEvent"
      />
      <el-row v-if="isShowSelection" type="flex" align="middle">
        <el-col :span="24" class="listChoose-floatHeader-container">
          <div class="left-choose-container">
            <i class="el-icon-close cp" @click="closeFloatHeader"></i>
          </div>
          <span class="choose-text-container">已选择 {{ multipleData.length }} 项</span>

          <div class="opr-button-container">
            <slot :scopeData="multipleData" name="multipleListTopBtns">
              <el-button
                v-for="(item,index) in listTopOperationBtnList"
                :key="item.label+'_'+index"
                v-preventReClick
                v-waves
                v-bind="item"
                class="filter-item hasIcon-btn"
                round
                @click="listTopOprBtnClickFn(item)"
              >{{ '创建'+item.downstreamName }}</el-button>
            </slot>
            <slot name="oprMultipleTopBtns"></slot>
          </div>
        </el-col>
      </el-row>
      <slot v-if="hasSlot('tableListSlots')" name="tableListSlots">
      </slot>
      <template v-else>
        <CommonTable
          ref="commonTable"
          :list="list"
          :total="total"
          :select-init="selectInit"
          :selection="isListCanEdit"
          :field-conf="fieldConf"
          :list-loading="listLoading"
          :is-show-list-pager="isShowListPager"
          :height="height ||resizeHeight || tableHeight"
          :row-key="rowKey"
          :list-query="listQuery"
          :summary-method="summaryMethod"
          :cell-class-name="cellClassName"
          :table-class-name="tableClassName"
          :header-cell-class-name="headerCellClassName"
          @getSelectionData="getSelectionData"
          @handleSelectionChangeAll="handleSelectionChangeAll"
          @refresh="getList"
          @rowClick="rowClick"
          @rightMenuOperation="rightMenuOperation"
        >
          <template v-if="commonModelData && commonModelData.orderStatusCode" :slot="commonModelData.orderStatusCode" slot-scope="slotProps">
            <tag :scene="slotProps.row[commonModelData.orderStatusCode + '_style']">{{ slotProps.row[commonModelData.orderStatusCode + '_name'] }}</tag>
          </template>
          <template v-for="column in slotColumns" :slot="column.field_code" slot-scope="slotProps">
            <div :key="column.field_code">
              <!-- 优先级1: 父组件传递的字段插槽 -->
              <slot v-if="hasSlot(column.field_code)" :name="column.field_code" :row="slotProps.row"></slot>
              <!-- 优先级2: JSON配置的字段插槽 -->
              <SlotRenderer
                v-else-if="hasJsonSlot(column.field_code)"
                :slot-config="getJsonSlotConfig(column.field_code)"
                :slot-props="{ row: slotProps.row, column: column }"
                :context-data="configData"
                @slot-event="handleSlotEvent"
              />
              <!-- 优先级3: 使用字段的slotConfig配置 -->
              <SlotRenderer
                v-else-if="column.slotConfig && column.slotConfig.isSlot"
                :slot-config="column.slotConfig"
                :slot-props="{ row: slotProps.row, column: column }"
                :context-data="configData"
                @slot-event="handleSlotEvent"
              />
              <!-- 默认显示 -->
              <span v-else>{{ slotProps.row[column.field_code] }}</span>
            </div>
          </template>
        </CommonTable>
      </template>
      <slot v-if="hasSlot('listCustomeSlot')" name="listCustomeSlot">
      </slot>
      <Contextmenu
        v-if="isShowContextmenu"
        ref="menu"
        :offset-y="offsetY"
        :offset-x="offsetX"
      >
        <div slot="menuList">
          <!-- 优先级1: 父组件传递的右键菜单插槽 -->
          <slot v-if="hasSlot('contextMenuListSlots')" :scopeRow="activeTableRow" name="contextMenuListSlots">
          </slot>
          <!-- 优先级2: JSON配置的右键菜单插槽 -->
          <template v-else-if="hasJsonSlot('contextMenuListSlots')">
            <SlotRenderer
              :slot-config="getJsonSlotConfig('contextMenuListSlots')"
              :slot-props="{ scopeRow: activeTableRow }"
              :context-data="configData"
              @slot-event="handleSlotEvent"
            />
          </template>
          <!-- 默认右键菜单内容 -->
          <template v-else>
            <el-dropdown-item
              v-if="isShowOrderShowBtn"
              size="mini"
              icon="el-icon-document"
              @click.native="handleOpenDetail(activeTableRow)"
            >
              <span>查看</span>
            </el-dropdown-item>
            <el-dropdown-item
              v-if="isShowOrderDelBtn"
              size="mini"
              icon="el-icon-delete"
              @click.native="handleDelOpr(activeTableRow)"
            >
              <span>删除</span>
            </el-dropdown-item>
            <!-- 额外的右键菜单项 -->
            <slot v-if="hasSlot('contextMenuItemSlots')" :scopeRow="activeTableRow" name="contextMenuItemSlots"></slot>
            <SlotRenderer
              v-else-if="hasJsonSlot('contextMenuItemSlots')"
              :slot-config="getJsonSlotConfig('contextMenuItemSlots')"
              :slot-props="{ scopeRow: activeTableRow }"
              :context-data="configData"
              @slot-event="handleSlotEvent"
            />
          </template>

        </div>
      </Contextmenu>
    </template>
    <BottomPopover
      v-if="isShowBottomPopover && visible"
      ref="BottomPopover"
      :visible.sync="visible"
      :height.sync="bottomPopoverHeight"
      :client-height.sync="clientHeight"
    >
      <div slot="header">
        <el-tabs v-model="activeTabName" class="bottom-popover-tab" type="border-card" @tab-click="handleClick">
          <el-tab-pane v-for="(item, index) in activeList" :key="index" :label="item.label" :name="item.name" />
        </el-tabs>
      </div>
      <div slot="body" class="table-wrapper">
        <CommonTable
          v-if="activeTabName !== 'log' && activeTabName !== 'customTab'"
          ref="commonTable"
          :list="detailsList"
          :offset-y="clientHeight - 80"
          :height="bottomPopoverHeight - 30"
          :total="detailTotal"
          :table-key="activeTabName"
          :field-conf="detailsFieldConf"
          :list-loading="detailsListLoading"
          :selection="false"
        >
          <template v-for="column in detailsFieldConf.field_list" :slot="column.field_code" slot-scope="slotProps">
            <span v-if="column && column.is_slot" :key="column.field_code">{{ slotProps.row[column.field_code] }}</span>
          </template>
        </CommonTable>
        <Log
          v-if="activeTabName === 'log'"
          :id="activeTableRow.id"
          ref="logComponent"
          :in-dialog="false"
          :height="bottomPopoverHeight - 30"
          :is-low-code-type="true"
          :is-custom="true"
          :custom-data="customData"
          title="操作日志"
          api-log-type="BusinessLog"
          show-type="text"
          :type="logTypeName"
        />
        <!-- 添加第三个 tab 的插槽 -->
        <slot
          v-if="activeTabName === 'customTab'"
          name="custom-tab"
          :row="activeTableRow"
          :height="bottomPopoverHeight - 30"
        ></slot>
      </div>
    </BottomPopover>

    <!-- 渲染自定义插槽（例如对话框等） -->
    <template v-if="hasJsonSlot('estimationDialogSlot')">
      <SlotRenderer
        :slot-config="getJsonSlotConfig('estimationDialogSlot')"
        :slot-props="{}"
        :context-data="getEnhancedContextData()"
        @slot-event="handleSlotEvent"
      />
    </template>
  </div>

</template>
<script>
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import CommonApis from '@/api/commonPage/common.js'
import Apis from '@/api/commonPage/commonList.js'
import { GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { cloneDeep, isArray } from 'lodash'
import { exportBlob } from '@/utils/index'
import BottomPopover from '@/components/BottomPopover'
import Log from '@/components/Log'
import SlotRenderer from '@/components/LowCodeComponents/v1.5/core/SlotRenderer.vue'
import { createEnhancedContextData } from '@/utils/lowcode/core/EnhancedContextData'
import { createApiContext } from '@/utils/lowcode'

export default {
  name: 'CommonList',
  components: {
    Contextmenu,
    CommonTable,
    BottomPopover,
    Log,
    SlotRenderer
  },
  directives: {
    waves
  },
  provide() {
    return {
      // 避免直接传递 this，只传递必要的方法和数据
      lowcodeListInstance: {
        getList: () => this.getList(),
        handleFilter: () => this.handleFilter(),
        handleExport: () => this.handleExport(),
        multipleData: () => this.multipleData,
        activeTableRow: () => this.activeTableRow
      },
      lowcodeFormInstance: () => this.$refs && this.$refs.commonListSearch,

      // 提供标准服务给子组件
      messageService: this.$message,
      confirmService: (message, title, options) => this.$confirm(message, title, options),
      notifyService: this.$notify,
      loadingService: this.$loading,
      routerService: this.$router,
      routeService: this.$route,
      storeService: this.$store,

      // API服务
      apiService: {
        ...Apis,
        ...CommonApis,
        post: (url, data) => this.$http.post(url, data),
        get: (url, params) => this.$http.get(url, { params }),
        put: (url, data) => this.$http.put(url, data),
        delete: (url) => this.$http.delete(url)
      },

      // HTTP服务
      httpService: this.$http,

      // 权限服务
      authService: {
        hasPermission: (permission) => {
          // 实现权限检查逻辑
          const userPower = this.userPowerData || {}
          return userPower[permission] === '9'
        },
        getUserPower: () => this.userPowerData
      }
    }
  },
  beforeRouteUpdate(to, from, next) {
    // 在当前路由改变，但是该组件被复用时调用
    // 路由转变时 将searchConfig空
    // Note: searchConfig is a prop and should not be modified directly
    next()
  },
  props: {
    // 配置数据（包含插槽配置）
    configData: {
      type: Object,
      default: () => ({})
    },
    // 搜索配置
    searchConfig: {
      type: Object,
      default: () => ({})
    },
    // 表格配置
    tableConfig: {
      type: Object,
      default: () => ({})
    },
    // API配置
    apiConfig: {
      type: Object,
      default: () => ({})
    },
    // 路由URL
    routerUrl: {
      type: String,
      default: ''
    },
    // 是否显示搜索栏
    isListShowSearchBar: {
      type: Boolean,
      default: true
    },
    // 外部传进来的code
    modelCode: {
      type: String,
      default: ''
    },
    // 外部传进来的docmodel
    docModelProp: {
      type: String,
      default: ''
    },
    // 外部传递进来的module
    moduleProp: {
      type: String,
      default: ''
    },
    // 外部传递进来的单据key 不同业务前端己定义的 用于创建下游单据
    docKey: {
      type: String,
      default: ''
    },
    // 列表高度
    tableHeight: {
      type: [String, Number],
      default: '78vh'
    },
    // 右键菜单的偏移量
    offsetY: {
      type: Number,
      default: 0
    },
    offsetX: {
      type: Number,
      default: 0
    },
    // 插槽列表导出传入loading状态
    slotExportLoading: {
      type: Boolean,
      default: false
    },
    // 是否显示合计
    summaryMethod: {
      type: Function,
      default: null
    },
    // 表格自定义类名
    cellClassName: {
      type: Function,
      default: null
    },
    tableClassName: {
      type: String,
      default: 'tableStyle2'
    },
    headerCellClassName: {
      type: [Function, String],
      default: 'headerstyle2'
    },
    isListCanEditProps: {
      type: Boolean
    },
    // 是否禁用
    selectInit: {
      type: Function,
      default: null
    },
    // 表格唯一键值（树形数据）
    rowKey: {
      type: String,
      default: null
    },
    // 标签页的查询参数
    tabsQuery: {
      type: Object,
      default: () => {}
    },
    isShowListPagerProps: {
      // 是否显示分页器
      type: Boolean,
      default: true
    },
    // 添加自定义表格的属性
    customTableProps: {
      type: Object,
      default: () => ({
        list: [],
        total: 0,
        listLoading: false,
        fieldConf: ''
      })
    },
    // 是否为预览模式
    isPreviewMode: {
      type: Boolean,
      default: false
    },
    // 预览模式下的数据
    previewData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    const { path, query } = this.$route
    // 优先级 外部传递>内部解析
    const Module = this.moduleProp || (/\/commonList\//.test(path)) && path.split('/')[1]
    return {
      resizeTimer: null, // 添加防抖定时器
      module: Module, // 业务所属模块 doc
      list: [],
      total: 0,
      fieldConf: {},
      listLoading: false, // 列表加载状态
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      // 本地搜索配置（避免直接修改prop）
      localSearchConfig: {},
      remoteListQuery: {}, // 远程搜索keyName集
      activeTableRow: {}, // 当前选中的行数据源对象
      docModel: '',
      csvFlag: false,
      listQueryData: {}, // 查询 导出条件
      commonModelData: {},
      multipleSelectKeys: [], // 需要特殊处理的下框key集合
      ModelMockDataObj: {}, // 通用模型配置
      SearchObj: {}, // 查询配置
      filledSearchField: false, // 有默认值查询的列表 默认值赋值完毕状
      listSearchConfigArr: [], // 列表查询条件数组 用于记录当前列表是否属于有默认值列表
      multipleData: [], // 明细表多选数据
      listTopOperationBtnList: [], // 操作按钮栏
      listQueryName: '', // 列表的queryName
      listPageCode: '',
      listConfigObj: {}, // 存储列表配置项及数据的存储空间
      isFromOtherDetail: query.isFromOtherDetail,
      resizeHeight: 0,
      oldHeight: 1,
      activeList: [], // 选中的tab名称
      activeTabName: '', // 选中的tab名称
      activeDocModel: '', // 选中的tab名称
      visible: false, // 是否显示底部弹窗
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsList: [], // 明细列表数据
      detailTotal: 0, // 明细列表数据总数
      detailApiList: {}, // 明细列表数据接口
      detailsListLoading: false, // 明细列表加载状态
      detailsFieldConf: {},
      logTypeName: '',
      customData: {},

      // 支持插槽中定义的数据
      estimationDialogVisible: false,
      estimationLoading: false,
      estimationFormData: {
        period: ''
      },
      estimationRules: {
        period: [
          {
            required: true,
            message: '请选择会计期间',
            trigger: 'change'
          }
        ]
      },
      remarksDialogVisible: false,
      remarksFormData: {
        claimed_memo: ''
      },
      remarksRules: {
        claimed_memo: [
          {
            required: true,
            message: '请输入备注信息',
            trigger: 'blur'
          }
        ]
      },
      dialogType: 1
    }
  },
  computed: {
    slotColumns() {
      return this.fieldConf && this.fieldConf.field_list && this.fieldConf.field_list.filter(column =>
        column.is_slot && column.field_code !== (this.commonModelData && this.commonModelData.orderStatusCode)
      ) || []
    },
    // 是否采用 code代替docModel
    isCodeVersion: function() {
      const { path } = this.$route
      return path && path.indexOf('V2') >= 0
    },
    // 底部明细列表
    /* eslint-disable*/
      isShowBottomPopover: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData['list']) {
          return false
        }
        const { commonModelData } = ctx
        const { list: {
          isShowBottomPopover = false
        }} = commonModelData
        const {detailList = {}} = commonModelData || {}
        const {activeList,activeTabName,docModel,detailApiList,logTypeName,customData} = detailList || {}
        this.activeList = activeList || [] // tab名称
        this.activeTabName = activeTabName  // 默认选中第一个tab
        this.activeDocModel = docModel  // 默认选中第一个tab
        this.logTypeName = customData && customData.table
        this.customData = customData || {}
        this.detailApiList = detailApiList || {}
        return isShowBottomPopover
      },
  
      // 列表右键菜单 删除按钮权限
      isShowOrderDelBtn: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData['list']) {
          return false
        }
        const { commonModelData: {
          isShowOperationBtn = false
        }} = ctx
        const OrderStatusCodeArr = ctx.commonModelData.list['isOtherOrderStatusCode'] || ctx.commonModelData['isOtherOrderStatusCode'] || [0]
        const orderStatusCode = ctx.commonModelData.list['orderStatusCode'] || ctx.commonModelData['orderStatusCode']
        const OrderStatusCodeFlag = OrderStatusCodeArr.indexOf(this.activeTableRow[orderStatusCode]) > -1
        //  isShowOperationBtn 为 ture 且 orderStatusCode 没有配置 则显示删除按钮
        if (isShowOperationBtn && !orderStatusCode) {
          return isShowOperationBtn
        } else {
          return isShowOperationBtn && OrderStatusCodeFlag
        }
      },
      // 是否展示列表右键菜单
      isShowContextmenu: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData.list) {
          return true
        }
        const { list: {
          isShowContextmenu = true
        }} = ctx.commonModelData
        return isShowContextmenu
      },
      // 是否展示查看按
      isShowOrderShowBtn: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData.list) {
          return true
        }
        const { list: {
          isShowOrderShowBtn = true
        }} = ctx.commonModelData
        return isShowOrderShowBtn
      },
      // 列表是否支持编辑 例如勾选 禁用等
      isListCanEdit: function(ctx) {
        // 如果 isListCanEditProps 被传入（不是 undefined），则使用传入的值
        if (ctx.$attrs['is-list-can-edit-props'] !== void 0) {
          return ctx.isListCanEditProps
        }
  
        // 如果没有传入，则执行原有逻辑
        if (!ctx.commonModelData || !ctx.commonModelData['list']) {
          return false
        }
  
        const { list: {
          isCanEditTable = false
        }} = ctx.commonModelData
  
        return isCanEditTable
      },
      // 是否自动查询列表
      isAutoQuery: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData['list']) {
          return true // 默认为 true
        }
        const { list: {
          isAutoQuery = true // 默认为 true
        }} = ctx.commonModelData
        return isAutoQuery
      },
      // 是否显示选中项顶部显示栏
      isShowSelection: function(ctx) {
        if (!ctx.isListCanEdit || ctx.multipleData.length <= 0) {
          return false
        }
        return true
      },
      // 列表高度 优先级 mock > prop传入
      height: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData['list']) {
          return false
        }
        const { list: {
          height = ''
        }} = ctx.commonModelData
        return height
      },
      exportLoading: function(ctx) {
        // 列表页导出 插槽自己写的导出
        return ctx.csvFlag || ctx.slotExportLoading
      },
      // 是否显示列表分页器
      isShowListPager: function(ctx) {
        if (!ctx.commonModelData) {
          return true
        }
        const {
          isShowListPager
        } = ctx.commonModelData
        return this.isShowListPagerProps && isShowListPager
      },
      // 顶部右侧按钮插槽可传入业务组件数据
      listTopRightOprSlotsData: function(ctx) {
        const slotData = {
          multipleDatas: this.multipleData,
          listQueryDatas: this.listQuery
        }
        return slotData
      },
      isNeedSaveListQuery: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData['list']) {
          return false
        }
        const { list: {
          isNeedSaveListQuery = false
        }} = ctx.commonModelData
        return isNeedSaveListQuery
      },
      isNeedGetUserPower: function(ctx) {
        if (!ctx.commonModelData || !ctx.commonModelData['list']) {
          return false
        }
        const { modular_key, list: { isNeedGetUserPower = true }} = ctx.commonModelData
        return modular_key && isNeedGetUserPower
      }
  
    },
    created() {
      const { path } = this.$route
      this.visible = false
      // 初始化本地搜索配置
      this.localSearchConfig = { ...this.searchConfig }
      
      // 判断数据来源：预览模式 或 API获取
      if (this.isPreviewMode && this.previewData) {
        // 预览模式：使用外部传入的数据
        this.initWithPreviewData()
      } else {
        // 正常模式：从API获取配置
        this.initWithApiData()
      }
    },
    activated() {
      // 进入缓存页面时，重新计算表格高度
      if (this.oldHeight) return
      this.$nextTick(() => {
        this.resizeTable()
      })
    },
    mounted() {
      if (!this.modelCode && !this.isCodeVersion && !this.docModel) {
        const { path } = this.$route
        this.docModel = this.docModelProp || (/\/commonList\//.test(path)) && path.split('/')[4]
      }
      
      // 如果有docModel，调用getDownstreams
      if (this.docModel) {
        this.getDownstreams()
      }
      
      // 注册动态方法
      this.registerDynamicMethods()
      
      this.$nextTick(() => {
        this.resizeTable()
      })
      // 监听窗口调整大小事件
      window.addEventListener('resize', this.resizeTable)
    },
    beforeDestroy() {
      // 移除窗口调整大小事件监听
      window.removeEventListener('resize', this.resizeTable)
      
      // 清理定时器
      if (this.resizeTimer) {
        clearTimeout(this.resizeTimer)
      }
      
      // 清理组件引用
      this.activeTableRow = null
      this.multipleData = []
      this.list = []
      this.detailsList = []
      
      // 清理 provide 数据
      this.$options.provide = null
      
      // 清理事件监听
      this.$off()
      
      // 清理 refs
      Object.keys(this.$refs).forEach(key => {
        this.$refs[key] = null
      })
    },
    methods: {
      // 预览模式初始化
      initWithPreviewData() {
        const { previewData, configData } = this
        
        // 优先使用configData（低代码编辑器传入的完整配置）
        const config = configData && configData.config || previewData
        
        // 从预览数据中提取配置
        if (config.commonModelData) {
          this.commonModelData = config.commonModelData
          this.ModelMockDataObj = config.commonModelData
        }
        
        if (config.commonSearchData) {
          this.localSearchConfig = {
            ...this.searchConfig,
            ...config.commonSearchData
          }
          this.SearchObj = config.commonSearchData
        }
        
        // 设置模块信息
        if (this.commonModelData && this.commonModelData.moduleName) {
          this.module = this.commonModelData.moduleName
        }
        
        // 设置docModel
        if (this.commonModelData && this.commonModelData.DocModel) {
          this.docModel = this.commonModelData.DocModel
        }
        
        // 处理列表查询参数
        if (this.commonModelData && this.commonModelData.list) {
          const { list: { queryOderBy = '', queryDirection = '' }} = this.commonModelData || {}
          this.$set(this.listQuery, 'order_by', queryOderBy)
          this.$set(this.listQuery, 'direction', queryDirection)
        }
        
        // 触发数据加载
        this.$nextTick(() => {
          if (this.modelCode || this.isCodeVersion) {
            this.getCodeDocModel(this.$route.path, this.isCodeVersion)
          } else {
            if (!this.isFromOtherDetail) {
              this.getInfo()
            }
            // 如果有docModel，调用getDownstreams
            if (this.docModel) {
              this.getDownstreams()
            }
          }
        })
      },
      
      // API模式初始化
      async initWithApiData() {
        try {
          const { meta, query, path } = this.$route
          // 获取功能ID或路由URL
          const functionId = meta.functionId || query.id
          const routerUrl = meta.router_url || path
          
          if (functionId || routerUrl) {
            // 动态导入API
            const { GetFunctionJson } = await import('@/api/commonPage/lowcode')
            
            // 构建请求参数
            const params = {
              supplier_flag: '2'  // oak系统标识
            }
            
            if (functionId) {
              params.id = functionId
            } else if (routerUrl) {
              params.router_url = routerUrl
            }
            
            // 从API获取功能配置
            const response = await GetFunctionJson(params)
            
            if (response.data && Number(response.data.res_status_code) === 0) {
              const routeData = response.data.res_content
              
              // 判断是否有低代码配置
              if (routeData && routeData.lowcode_json || true) {
                const lowcodeConfig = JSON.parse(routeData)
                
                // 解析配置
                if (lowcodeConfig.commonModelData) {
                  this.commonModelData = lowcodeConfig.commonModelData
                  this.ModelMockDataObj = lowcodeConfig.commonModelData
                }
                
                if (lowcodeConfig.commonSearchData) {
                  this.localSearchConfig = {
                    ...this.searchConfig,
                    ...lowcodeConfig.commonSearchData
                  }
                  this.SearchObj = lowcodeConfig.commonSearchData
                }
                
                // 设置模块信息
                if (this.commonModelData && this.commonModelData.moduleName) {
                  this.module = this.commonModelData.moduleName
                }
                
                // 设置docModel
                if (this.commonModelData && this.commonModelData.DocModel) {
                  this.docModel = this.commonModelData.DocModel
                }
                
                // 处理列表查询参数
                if (this.commonModelData && this.commonModelData.list) {
                  const { list: { queryOderBy = '', queryDirection = '' }} = this.commonModelData || {}
                  this.$set(this.listQuery, 'order_by', queryOderBy)
                  this.$set(this.listQuery, 'direction', queryDirection)
                }
              } else {
                // 没有配置，使用默认值
                console.log('该功能暂无低代码配置')
              }
            }
          }
          
          // 触发数据加载
          this.$nextTick(() => {
            if (this.modelCode || this.isCodeVersion) {
              this.getCodeDocModel(this.$route.path, this.isCodeVersion)
            } else {
              if (!this.isFromOtherDetail) {
                this.getInfo()
              }
              // 如果有docModel，调用getDownstreams
              if (this.docModel) {
                this.getDownstreams()
              }
            }
          })
        } catch (error) {
          console.error('获取配置失败:', error)
          // 配置加载失败，继续使用默认流程
          if (this.modelCode || this.isCodeVersion) {
            this.getCodeDocModel(this.$route.path, this.isCodeVersion)
          } else {
            if (!this.isFromOtherDetail) {
              this.getInfo()
            }
            // 如果有docModel，调用getDownstreams
            if (this.docModel) {
              this.getDownstreams()
            }
          }
        }
      },
      
      // 标准化fieldConf格式（确保是对象格式）
      normalizeFieldConf(fieldConf) {
        // 如果是数组，转换为对象格式
        if (Array.isArray(fieldConf)) {
          return {
            field_list: fieldConf,
            function_method: ''
          }
        }
        // 如果已经是对象且包含field_list，直接返回
        if (fieldConf && typeof fieldConf === 'object' && fieldConf.field_list) {
          return fieldConf
        }
        // 其他情况，返回默认格式
        return {
          field_list: [],
          function_method: ''
        }
      },
      
      // 判断插槽是否存在
      hasSlot(slotName) {
        // 检查父组件是否传递了该插槽
        return !!(this.$slots[slotName] || this.$scopedSlots[slotName])
      },

      // 判断JSON配置中是否定义了插槽
      hasJsonSlot(slotName) {
        // 优先检查字段配置中的slotConfig
        if (this.isFieldSlot(slotName)) {
          return true
        }
        
        // 检查全局slotConfigs - 支持多层级配置
        let slotConfigs = {}
        
        // 1. 尝试从 configData.slotConfigs.list 获取
        if (this.configData && this.configData.slotConfigs && this.configData.slotConfigs.list) {
          slotConfigs = this.configData.slotConfigs.list
        }
        // 2. 尝试从 configData.config.slotConfigs.list 获取（嵌套配置）
        else if (this.configData && this.configData.config && this.configData.config.slotConfigs && this.configData.config.slotConfigs.list) {
          slotConfigs = this.configData.config.slotConfigs.list
        }
        // 3. 尝试从顶层 slotConfigs 获取
        else if (this.slotConfigs && this.slotConfigs.list) {
          slotConfigs = this.slotConfigs.list
        }
        
        // 检查直接插槽配置
        if (slotConfigs[slotName]) {
          return true
        }
        
        // 检查自定义插槽配置
        if (slotConfigs.custom && slotConfigs.custom[slotName]) {
          return true
        }
        
        // 检查映射的插槽名称
        const slotMapping = {
          'listTopRightOprSlots': 'toolbar',
          'customSearchHeader': 'search',
          'listContentSlot': 'table',
          'contextMenuListSlots': 'contextMenu',
          'contextMenuItemSlots': 'contextMenu'
        }
        
        const mappedName = slotMapping[slotName]
        if (mappedName && slotConfigs[mappedName]) {
          return true
        }
        
        return false
      },

      // 获取JSON插槽配置
      getJsonSlotConfig(slotName) {
        // 优先获取字段配置中的slotConfig
        const fieldSlot = this.getFieldSlotConfig(slotName)
        if (fieldSlot) {
          return fieldSlot
        }
        
        // 获取全局slotConfigs - 支持多层级配置
        let slotConfigs = {}
        
        // 1. 尝试从 configData.slotConfigs.list 获取
        if (this.configData && this.configData.slotConfigs && this.configData.slotConfigs.list) {
          slotConfigs = this.configData.slotConfigs.list
        }
        // 2. 尝试从 configData.config.slotConfigs.list 获取（嵌套配置）
        else if (this.configData && this.configData.config && this.configData.config.slotConfigs && this.configData.config.slotConfigs.list) {
          slotConfigs = this.configData.config.slotConfigs.list
        }
        // 3. 尝试从顶层 slotConfigs 获取
        else if (this.slotConfigs && this.slotConfigs.list) {
          slotConfigs = this.slotConfigs.list
        }
        
        // 直接获取插槽配置
        if (slotConfigs[slotName]) {
          return slotConfigs[slotName]
        }
        
        // 获取自定义插槽配置
        if (slotConfigs.custom && slotConfigs.custom[slotName]) {
          return slotConfigs.custom[slotName]
        }
        
        // 使用映射获取插槽配置
        const slotMapping = {
          'listTopRightOprSlots': 'toolbar',
          'customSearchHeader': 'search',
          'listContentSlot': 'table',
          'contextMenuListSlots': 'contextMenu',
          'contextMenuItemSlots': 'contextMenu'
        }
        
        const mappedName = slotMapping[slotName]
        if (mappedName && slotConfigs[mappedName]) {
          return slotConfigs[mappedName]
        }
        
        return null
      },
      
      // 检查是否是字段插槽
      isFieldSlot(slotName) {
        return this.fieldConf && this.fieldConf.field_list && this.fieldConf.field_list.some(field => 
          field.field_code === slotName && field.slotConfig && field.slotConfig.isSlot
        )
      },
      
      // 获取字段插槽配置
      getFieldSlotConfig(slotName) {
        const field = this.fieldConf && this.fieldConf.field_list && this.fieldConf.field_list.find(field => 
          field.field_code === slotName && field.slotConfig && field.slotConfig.isSlot
        )
        return field ? field.slotConfig : null
      },

      // 判断是否应该渲染插槽（父组件插槽或JSON配置插槽）
      shouldRenderSlot(slotName) {
        return this.hasSlot(slotName) || this.hasJsonSlot(slotName)
      },

      // 获取增强的上下文数据
      getEnhancedContextData() {
        // 从所有插槽配置中收集API配置
        const allApiConfigs = {}
        const allExposeMethods = []
        
        // 遍历所有插槽配置
        const slotConfigs = (this.configData && this.configData.slotConfigs && this.configData.slotConfigs.list) || {}
        
        for (const [slotName, slotConfig] of Object.entries(slotConfigs)) {
          if (slotConfig && slotConfig.apiConfig) {
            Object.assign(allApiConfigs, slotConfig.apiConfig)
          }
          if (slotConfig && slotConfig.exposeMethods) {
            allExposeMethods.push(...slotConfig.exposeMethods)
          }
        }
        
        // 创建API上下文
        const apiContext = createApiContext(this)
        
        // 解析API配置 - 暂时使用空对象，因为resolveApiConfig是异步的
        const resolvedApis = {}
        
        // 创建增强的上下文数据
        const enhancedContext = createEnhancedContextData(this, {
          // 暴露的数据
          exposeData: [
            'multipleData',
            'listQuery',
            'exportLoading',
            'csvFlag',
            'activeTableRow',
            'list',
            'total'
          ],
          
          // 暴露的方法
          exposeMethods: [
            'getList',
            'handleExport',
            'handleFilter',
            'handleDelOpr',
            'handleOpenDetail',
            ...allExposeMethods
          ],
          
          // API配置 - 使用解析后的API
          apiConfig: resolvedApis,
          
          // 额外的上下文
          extraContext: {
            configData: this.configData || {},
            commonModelData: this.commonModelData || {},
            fieldConf: this.fieldConf || {},
            docModel: this.docModel,
            module: this.module,
            // 添加对refs的访问
            $refs: this.$refs
          }
        })
        
        // 将解析的API直接添加到上下文中
        enhancedContext.apis = resolvedApis
        
        return enhancedContext
      },
      
      // 处理插槽事件
      handleSlotEvent(eventData) {
        // 转发插槽事件到父组件
        this.$emit('slot-event', eventData)
        
        // 根据事件类型执行特定操作
        switch (eventData.eventName) {
          case 'refresh':
            this.getList()
            break
          case 'openDetail':
            this.handleOpenDetail(eventData.eventPayload[0])
            break
          case 'delete':
            this.handleDelOpr(eventData.eventPayload[0])
            break
          case 'push-button-click':
            // 处理推送按钮点击
            this.handlePushButtonClick(eventData)
            break
          default:
            // 尝试调用动态方法
            if (this[eventData.eventName] && typeof this[eventData.eventName] === 'function') {
              this[eventData.eventName](eventData)
            }
        }
      },
      
      // 处理推送按钮点击
      async handlePushButtonClick(eventData) {
        const scopeData = eventData.eventPayload
        const selectedData = (scopeData && scopeData.multipleDatas) || []
        
        if (selectedData.length === 0) {
          this.$message.warning('请选择要推送的数据')
          return
        }
        
        // 如果父组件定义了handlePush方法，优先使用
        if (this.$parent && this.$parent.handlePush) {
          return this.$parent.handlePush(scopeData)
        }
        
        // 否则使用默认的推送逻辑
        try {
          await this.$confirm('确定要推送选中的数据吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
          
          // 这里可以调用默认的推送API
          this.$message.info('请在父组件中实现handlePush方法来处理推送逻辑')
        } catch (error) {
          // 用户取消
        }
      },
      exportBlob,
  
      resizeTable() {
        // 防抖处理，避免频繁计算
        if (this.resizeTimer) {
          clearTimeout(this.resizeTimer)
        }
        
        this.resizeTimer = setTimeout(() => {
          // 获取到 el-table 距离视口顶部的距离
          const table = this.$refs.commonTable && this.$refs.commonTable.$el
          if (!table || this.tableHeight) return
          const offsetTop = table.getBoundingClientRect().top
          if (this.oldHeight) {
            this.oldHeight = 0
            // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
            this.resizeHeight = window.innerHeight - offsetTop - 95
          } else {
            // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
            this.resizeHeight = window.innerHeight - offsetTop - 55
          }
        }, 300)
      },
      getInfo() {
        if (this.isNeedGetUserPower) {
          GetUserPower({
            modular_key: this.commonModelData['modular_key']
          }).then((response) => {
            if (response.data.res_status_code == 0) {
              if (response.data.res_content) {
                this.$set(this.listQuery, 'bpm_approval_status', 10)
              }
              // 使用 isAutoQuery 计算属性
              if (this.isAutoQuery) {
                this.getNeedHandlemultipleSelect()
              }
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }).catch(err => {
            console.log('获取审核权限报错原因：' + err)
          })
        } else {
          // 使用 isAutoQuery 计算属性
          if (this.isAutoQuery) {
            this.getNeedHandlemultipleSelect()
          }
        }
      },
      /**
       * @description: 获列表缓存查询条件
       * @param {*}
       * @return {*}
       */
      getListQueryStorageData() {
        let storageName = ''
        this.$route.name === 'commonList' ? storageName = this.$route.path : storageName = this.$route.name
        // 安全地获取 queryName
        let queryName = ''
        if (this.commonModelData && this.commonModelData.list && this.commonModelData.list.queryName) {
          queryName = this.commonModelData.list.queryName
        }
        this.queryStorageName = this.listQueryName || queryName || this.docModel
        const storageDataList = JSON.parse(sessionStorage.getItem(storageName))
        if (this.isNeedSaveListQuery && storageDataList && storageDataList.length > 0) {
          storageDataList.forEach(item => {
            if (this.queryStorageName === item.saveQueryCode) {
              this.listQuery = item.saveListQuery
              this.remoteListQuery = item.saveRometeListQuery
            }
          })
          this.$nextTick(() => {
            if (Object.keys(this.remoteListQuery).length > 0) {
              this.getRomoteSource() // 获取缓存的远程搜索下拉列表
            }
            // 只在 isAutoQuery 为 true 时执行查询
            if (this.isAutoQuery) {
              this.getList()
            } else {
              // 不自动查询时,触发事件将参数传递出去
              const params = this.getQueryParams()
              this.$emit('onManualQuery', params)
            }
          })
        } else {
          // 只在 isAutoQuery 为 true 时执行查
          if (this.isAutoQuery) {
            this.getList()
          } else {
            // 不自动查询时,触发事件将参数传递出去
            const params = this.getQueryParams()
            this.$emit('onManualQuery', params)
          }
        }
      },
      /**
       * @description: 设置列表缓存查询条件
       * @param {*}
       * @return {*}
       */
      setListQueryStorageData() {
        let storageName = ''
        this.$route.name === 'commonList' ? storageName = this.$route.path : storageName = this.$route.name
        let queryList = []
        queryList.push({
          'routeName': storageName,
          'saveQueryCode': this.queryStorageName,
          'saveRometeListQuery': Object.assign({}, this.remoteListQuery),
          'saveListQuery': Object.assign({}, this.listQuery)
        })
        const storageDataList = JSON.parse(sessionStorage.getItem(storageName))
        // 如果当前标签页已经有存储的查询条件，多tab时缓存数组添加一条数据，重复时只替换查询条件listQuery
        if (storageDataList && storageDataList.length > 0 && storageName === storageDataList[0].routeName) {
          const list = storageDataList.map(item => item.saveQueryCode)
          if (list.includes(this.queryStorageName)) {
            storageDataList.forEach(element => {
              if (element.saveQueryCode === this.queryStorageName) {
                element.saveListQuery = Object.assign({}, this.listQuery)
                element.saveRometeListQuery = Object.assign({}, this.remoteListQuery)
              }
            })
            queryList = [...storageDataList]
          } else {
            // 限制缓存数量，防止内存溢出
            if (storageDataList.length > 20) {
              storageDataList.shift() // 移除最早的缓存项
            }
            queryList = [...queryList, ...storageDataList]
          }
        }
        sessionStorage.setItem(storageName, JSON.stringify([...queryList]))
      },
      /**
       * @description: 获取数据中需要处理的下拉框多选数据
       * @param {*}
       * @return {*}
       */
      getNeedHandlemultipleSelect() {
        const { searchHeaderList = [], searchList = {}} = this.searchConfig
        const { formItemList = [] } = searchList
        const listArr = [...searchHeaderList, ...formItemList]
        const multipleSelectKeys = listArr.reduce((pre, cur) => {
          cur.type === 'select' && cur.multiple && pre.push(cur.key)
          return pre
        }, [])
        this.listSearchConfigArr = listArr
        this.multipleSelectKeys = multipleSelectKeys
  
        const isHasDefaultList = this.isHasDefaultList(this.listSearchConfigArr)
  
        this.$nextTick(() => {
          if (isHasDefaultList) {
            if (this.filledSearchField) {
              this.getListQueryStorageData()
            }
          } else {
            this.getListQueryStorageData()
          }
        })
      },
      /**
       * @description: 判断是否是有默认值查询列表
       * @param {*}
       * @return {*}
       */
      isHasDefaultList(listArr) {
        return listArr.some(item => item.value)
      },
      /**
       * @description: 查询默值赋值完毕 （更多里面和外面的查询条件）
       * @param {*}
       * @return {*}
       */
      setDefaultValueCallBack() {
        this.filledSearchField = true
      },
      clearQuery() {
        const commonListSearchDom = this.$refs['commonListSearch']
        const searchDom = commonListSearchDom.$refs['searchForm']
        searchDom.resetFormFields()
        this.$nextTick(() => {
          this.handleFilter()
        })
      },
      /**
       * @description: 通用查询方法
       * @param {*}
       * @return {*}
       */
      handleFilter(extraParams = {}) {
        // 合并已有查询参数和额外参数
        const queryParams = {
          ...this.listQuery,
          ...extraParams
        }
  
        // 如果存在自定义查询处理函数，则调用它
        if (this.$parent.processQueryParams) {
          this.$parent.processQueryParams(queryParams).then(processedParams => {
            this.getList(processedParams)
          })
        } else {
          this.getList(queryParams)
        }
      },
      /**
       * @description: 格式化查询条件
       * @param {*}
       * @return {*}
       */
      formatQuery(listQuery) {
        const queryObj = {
          ...listQuery,
          ...this.tabsQuery
        }
        // 安全地获取 queryName
        let queryName = ''
        if (this.commonModelData && this.commonModelData.list && this.commonModelData.list.queryName) {
          queryName = this.commonModelData.list.queryName
        }
        const { page_size, page_no, direction, order_by, ...Query } = queryObj
        const PageInfo = {
          page_size,
          page_no,
          direction,
          order_by
        }
        const queryCp = cloneDeep(Query)
  
        // 处理所有查询参数,将数组转换为字符串
        Object.keys(queryCp).forEach(key => {
          const value = queryCp[key]
          if (Array.isArray(value)) {
            // 如果是数组,则转换为逗号分隔的字符串
            queryCp[key] = value.join(',')
          } else if (value === null || value === undefined) {
            // 如果是 null 或 undefined,则设置为空字符串
            queryCp[key] = ''
          }
        })
  
        // 处理多选下拉框的特殊情况
        Object.values(this.multipleSelectKeys).forEach(item => {
          const val = queryCp[item]
          if (val && val.length > 0) {
            queryCp[item] = isArray(val) ? val.join(',') : val
          } else {
            queryCp[item] = ''
          }
        })
  
        const listQueryData = {
          DocModel: this.docModel,
          ...PageInfo,
          queryName: this.listQueryName || queryName || null,
          Query: queryCp
        }
        return listQueryData
      },
      /**
       * 列表查询方法，支持自动查询和手动查询两种模式
       *
       * 查询流程：
       * 1. 自动查询模式 (isAutoQuery = true):
       *    - 如果有 onManualQuery 监听：先触发手动查询事件，使用返回参数查询
       *    - 如果没有监听：直接使用原参数查询
       *
       * 2. 手动查询模式 (isAutoQuery = false):
       *    - 触发 onManualQuery 事件
       *    - 等待回调函数返回处理后的参数
       *    - 使用处理后的参数或原参数执行查询
       *
       * @param {Object} data 查询数据，包含 tableListQuery 和 customQuery
       * @param {Boolean} skipCallback 是否跳过查询结果回调
       * @param {Boolean} isManualQueryCallback 是否是手动查询的回调，用于防止递归
       * @returns {void}
       */
      getList(data = {}, skipCallback = false, isManualQueryCallback = false) {
        this.$emit('openListLoading') // 查询时打开列表loading
        // 从分页器返回的查询数据
        const { tableListQuery = {}, customQuery = {}} = data
        this.listQuery = Object.assign(this.listQuery, tableListQuery, customQuery)
        if (this.isNeedSaveListQuery) {
          this.setRomoteSource()
          this.setListQueryStorageData()
        }
  
        // 存在底部明细列表
        if (this.isShowBottomPopover) {
          this.visible = false
        }
        this.listLoading = true
        // 存储列表查询条件
        const listQueryData = this.formatQuery(this.listQuery)
        const params = {
          module: this.module,
          params: { ...listQueryData }
        }
  
        // 如果是手动查询的回调，直接执行查询
        if (isManualQueryCallback) {
          this.executeQuery(params, false, skipCallback)
          return
        }
  
        // 判断是否需要手动处理参数
        if (!this.isAutoQuery) {
          // 触发手动查询事件并等待返回结果
          this.$emit('onManualQuery', params, (processedParams) => {
            if (processedParams) {
              // 使用处理后的参数执行查询
              this.executeQuery(processedParams, true, skipCallback)
            } else {
              // 如果没有返回处理后的参数，使用原参数
              this.executeQuery(params, true, skipCallback)
            }
          })
        } else {
          // 自动查询模式
          if (this.$listeners['onManualQuery']) {
            // 如果有监听手动查询事件，也触发它，但使用自动查询模式
            this.$emit('onManualQuery', params, (queryConfig) => {
              if (queryConfig) {
                this.executeQuery(queryConfig, false, skipCallback)
              } else {
                this.executeQuery(params, false, skipCallback)
              }
            })
          } else {
            // 完全自动查询模式
            this.executeQuery(params, false, skipCallback)
          }
        }
      },
  
      /**
       * @description: 执行查询
       * @param {Object} params 查询参数
       * @param {Boolean} isCallback 是否回调 只有当isAutoQuery 为 false 时, 为 true 才会执行回调 外部直接调用时这里是false
       * @param {Boolean} skipCallback 是否跳过回调
       */
      executeQuery(params, isCallback, skipCallback = false) {
        this.setListLoading(('loading' in params && isCallback) ? params.loading : true)
        // 这里判断的是 如果loading 在 params 中,这里是为了关闭loading 所以设置的变量名就叫loading 并且 isCallback 为 true 则不执行查询 如果isCallback 为 false 则执行查询
        if ('loading' in params && isCallback) {
          return false
        }
        
        // 清理旧数据，防止内存累积
        if (this.list && this.list.length > 0) {
          // 强制清空旧数据，避免内存累积
          this.list.splice(0)
        }
  
        // 预览模式下，直接使用预览数据
        if (this.isPreviewMode) {
          this.closeListLoading()
          
          // 从预览数据中提取列表数据
          let mockData = {
            data_list: [],
            total_count: 0,
            field_conf: []
          }
          
          // 尝试从不同的配置路径获取数据
          if (this.previewData.mockData && this.previewData.mockData.list) {
            mockData = this.previewData.mockData.list
          } else if (this.previewData.exampleData && this.previewData.exampleData.list) {
            mockData = this.previewData.exampleData.list
          } else if (this.previewData.config && this.previewData.config.mockData) {
            mockData = this.previewData.config.mockData
          } else if (this.previewData.commonModelData && this.previewData.commonModelData.mockData) {
            mockData = this.previewData.commonModelData.mockData
          }
          
          // 使用模拟数据或空数据
          Object.assign(this._data, {
            'list': mockData.data_list || [],
            'total': mockData.total_count || 0,
            'fieldConf': this.normalizeFieldConf(mockData.field_conf || this.fieldConf || [])
          })
          
          // 根据skipCallback决定是否触发回调
          if (!skipCallback) {
            this.$emit('handleGetListCb', this._data, params.params)
          }
          
          return
        }
  
        // 非预览模式，正常调用接口
        Apis.GetDocumentPageList(params)
          .then(response => {
            this.closeListLoading()
            if (+response.data.res_status_code === 0) {
              const { data_list, total_count, field_conf } = response.data.res_content
              
              // 限制数据量，防止内存过度占用
              const limitedDataList = data_list && data_list.length > 500 
                ? data_list.slice(0, 500) 
                : data_list
              
              // 如果数据被截断，显示提示
              if (data_list && data_list.length > 500) {
                this.$message.warning(`数据量过大，仅显示前500条记录。共${total_count}条数据。`)
              }
              
              Object.assign(this._data, {
                'list': limitedDataList,
                'total': total_count,
                'fieldConf': this.normalizeFieldConf(field_conf)
              })
              // 根据skipCallback决定是否触发回调
              if (!skipCallback) {
                this.$emit('handleGetListCb', this._data, params.params)
              }
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
          .catch(err => {
            this.closeListLoading()
            this.$message({
              type: 'error',
              message: err.message || '查询失败'
            })
          })
      },
      /**
       * @description: 点击当前行操作
       * @param {*} childProps
       * @return {*}
       */
      rowClick(childProps) {
        const { row } = childProps
        this.activeTableRow = row
       
        // 如果存在底部列表，点击行数据初始化到第一个tab
        if (this.activeList && this.activeList.length > 0) {
          this.activeTabName = this.activeList[0].name
          this.getDetailList()
        }
        this.visible = true
        this.$emit('listRowClick', { ...childProps, _vm: this })
      },
  
      // 获取下游单据数据
      /**
       * @description: 获取明细数据
       * @return {*}
       */
      async getDetailList() {
        const queryData = {
          module: this.modules,
          params: {
            docModel: this.activeDocModel,
            queryName: this.detailApiList[this.activeTabName],
            query: {
              id: this.activeTableRow.id
            },
            page_no: 1,
            page_size: 99999
          }
        }
  
        try {
          this.detailsListLoading = true
          const response = await Apis.GetDocumentPageList(queryData)
          if (response && response.data && response.data.res_status_code !== undefined) {
            if (+response.data.res_status_code === 0) {
              const { data_list, field_conf } = response.data.res_content
              this.detailsList = data_list
              this.detailsFieldConf = this.normalizeFieldConf(field_conf)
            } else {
              this.handleApiError(response.data.res_message)
            }
          } else {
            this.handleApiError('Unexpected response structure.')
          }
        } catch (error) {
          this.handleApiError(error.message)
        } finally {
          this.detailsListLoading = false
        }
      },
  
      handleClick(tab, event) {
          this.activeTabName = tab.name
  
          // 插槽的话调用外部的方法
          if (this.activeTabName === 'customTab') {
            // 触发外部获取数据的方法
            this.$emit('getTabDetailList', this.activeTableRow.id)
          }
  
          // 操作日志的查看
          if (this.activeTabName === 'log') {
            this.$nextTick(() => {
              if (this.$refs.logComponent) {
                this.$refs.logComponent.getList()
              }
            })
          }
  
          if (this.activeTabName !== 'log' && this.activeTabName !== 'customTab'){
            this.getDetailList()
          }
  
        },
  
      /**
       * @description: 右键操作
       * @param {*}
       * @return {*}
       */
      rightMenuOperation(childProps) {
        const { row, column, event } = childProps
        if (!this.$refs.menu || !this.$refs.menu.openMenu) {
          return
        }
        this.$refs.menu.openMenu(row, column, event)
        this.activeTableRow = row
        this.$emit('rightMenuOperation', { ...childProps, _vm: this })
      },
      /**
       * @description: 查看详情 _path 跳转路径
       * @param {*} row
       * @return {*}
       */
      handleOpenDetail(row, _path) {
        // 安全地获取 goToDetailPath
        let goToDetailPath = ''
        if (this.ModelMockDataObj && this.ModelMockDataObj.list && this.ModelMockDataObj.list.goToDetailPath) {
          goToDetailPath = this.ModelMockDataObj.list.goToDetailPath
        }
        this.$router.push({
          path: _path || goToDetailPath || '',
          query: {
            id: row.id,
            t: +new Date(),
            parent_t: this.$route.query.t,
            type: 3, // 1 新增 2 修改 3 查看 4 复制
            backPath: this.$route.path
          }
        })
      },
      /**
       * @description: 导出
       * @param {*} exportQueryName 如是code模式 会取回调函数返回的queryName
       * @return {*}
       */
      handleExport(exportQueryName) {
        const { queryName } = this.searchConfig['searchButton'] && this.searchConfig['searchButton']['exportOptions']
        this.csvFlag = true
        const listQuery = this.formatQuery(this.listQuery)
        listQuery['queryName'] = exportQueryName || queryName || listQuery['queryName']
        const params = {
          module: this.module,
          params: { ...listQuery }
        }
  
        Apis.ExportDocumentList({
          ...params
        }).then(res => {
          this.csvFlag = false
          this.exportBlob(res)
        }).catch((err) => {
          this.csvFlag = false
        })
      },
      /**
       * @description: 单据删除 _query 外部传递的删除参数对象
       * @param {*}
       * @return {*}
       */
      handleDelOpr(row) {
        const query = {}
        query['docModel'] = this.docModel
        query['id'] = row.id
        const params = {
          module: this.module,
          params: { ...query }
        }
  
        this.$confirm(`确定删除吗?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          beforeClose: (action, instance, done) => {
            if (action === 'confirm') {
              instance.confirmButtonLoading = true
              CommonApis.DeleteDocumentById({
                ...params
              }).then(res => {
                if (+res.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '删除成功！'
                  })
                  this.handleFilter()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                done()
                instance.confirmButtonLoading = false
              })
            } else {
              done()
            }
          }
        }).catch(() => {})
      },
      /**
       * @description: 全选
       * @param {*}
       * @return {*}
       */
      handleSelectionChangeAll(data) {
        data && this.callbackData(data)
      },
      /**
       * @description: 获取子组件多选确定后的值
       * @param {*} data
       * @return {*}
       */
      getSelectionData(data) {
        data && this.callbackData(data)
      },
      /**
       * @description: 返回数据处理
       * @param {*}
       * @return {*}
       */
      callbackData(data) {
        let cpData = [] // 子组件返回数据
        cpData = data.slice(0)
        this.multipleData = cpData
        this.$emit('getMulitleData', cpData)
      },
      /**
       * @description: 关闭头部浮事件
       * @param {*}
       * @return {*}
       */
      closeFloatHeader() {
        this.$refs.commonTable.$emit('tableclearSelection', '')
      },
      /**
       * @description: 顶部操作按钮组事件
       * @param {*}
       * @return {*}
       */
      listTopOprBtnClickFn(item) {
        const { todownstreamRestrictions } = item
        // const Fun = new Function(fn.arguments, fn.body)
        const data = this.multipleData.slice(0)
        const limitations = eval('(' + todownstreamRestrictions + ')')
        const initLimitData = {} // 初始化限制数据对���
        const len = limitations.length
        let isTrue = true
        let errorMessage = ''
        for (let i = 0; i < data.length; i++) {
          const item = data[i]
          if (!isTrue) {
            break
          }
          for (let j = 0; j < len; j++) {
            const { field, value, op, name, tips } = limitations[j]
            const itemValue = item[field]
            if (!(field in initLimitData)) {
              initLimitData[field] = item[field]
            }
            switch (op) {
            case '=':
              if (value) {
                if (itemValue != value) {
                  if (tips) {
                    errorMessage += tips + ''
                  } else {
                    errorMessage += `${name}不符合要求，`
                  }
                  isTrue = false
                }
              } else {
                if (itemValue != initLimitData[field]) {
                  if (tips) {
                    errorMessage += tips + '，'
                  } else {
                    errorMessage += `${name}不符合要求，`
                  }
                  isTrue = false
                }
              }
              break
            case 'in':
              if (value) {
                const regex = new RegExp(`(^|[^0-9])${itemValue}([^0-9]|$)`)
                if (!regex.test(value)) {
                  if (tips) {
                    errorMessage += tips + '，'
                  } else {
                    errorMessage += `${name}不符合要求，`
                  }
                  isTrue = false
                }
              }
              break
            case 'notIn':
              if (value) {
                const regex = new RegExp(`(^|[^0-9])${itemValue}([^0-9]|$)`)
                if (regex.test(value)) {
                  if (tips) {
                    errorMessage += tips + '，'
                  } else {
                    errorMessage += `${name}符合要求，`
                  }
                  isTrue = false
                }
              }
              break
            default:
              break
            }
          }
        }
        var reg = /，$/gi
        errorMessage = errorMessage.replace(reg, '')
        if (isTrue) {
          this.gotoCreateDownStream(item)
        } else {
          this.$message({
            type: 'error',
            message: errorMessage
          })
        }
      },
      /**
       * @description: 根据上游docModel获取下选项
       * @param {*}
       * @return {*}
       */
      getDownstreams() {
        // 安全地获取 list 对象
        const list = (this.commonModelData && this.commonModelData.list) || {}
        const query = {}
        query['docModel'] = this.docModel
        query['queryCode'] = list.topBtnQueryCode
        this.listLoading = true
        const params = {
          module: this.module,
          params: { ...query }
        }
  
        Apis.GetDownstreams({
          ...params
        }).then(response => {
          this.listLoading = false
          if (+response.data.res_status_code === 0) {
            const { res_content } = response.data
            this.listTopOperationBtnList = res_content.slice(0)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      },
      
      /**
       * @description: 去创建下游单据
       * @param {*} row
       * @return {*}
       */
      gotoCreateDownStream(row) {
        const { multipleData } = this
        const bussinessId = multipleData.length > 1 ? multipleData.map(item => item.id).join(',') : multipleData[0].id
        const { downstreamPageRoute: path, downstreamModel } = row
        const key = this.docKey || (/\/commonList\//.test(path)) && path.split('/')[3]
        const gotoPath = path || `/${this.module}/commonForm/${key}/${downstreamModel}`
        this.$router.push({
          path: gotoPath,
          query: {
            t: +new Date(),
            parent_t: this.$route.query.t,
            type: 1, // 1 新增 2 修改 3 查看 4复制
            backPath: this.$route.path || '',
            relationId: row.id,
            businessId: bussinessId
          }
        })
      },
      /**
       * @description: 根据code获取 docModel和Queryname 调用此方法证明是需要使用新方法的
       * @param {string} path 路径
       * @param {boolean} isV2 是否采用新版
       * @return {void}
       */
      getCodeDocModel(path) {
        // 优先级 外部传递>内部解析
        const configFileName = this.modelCode || this.docModelProp || (/\/commonList\//.test(path)) && path.split('/')[4]
  
        Apis.GetQueryInfo({
          queryCode: configFileName || ''
        }).then(response => {
          this.closeListLoading()
          if (+response.data.res_status_code === 0) {
            const { res_content } = response.data
            if (res_content) {
              const { docModel, queryName } = res_content
              this.docModel = docModel
              this.listDocModel = docModel
              this.listQueryName = queryName
              if (!this.isFromOtherDetail) {
                this.getInfo()
              }
              this.getDownstreams()
              this.$emit('GetQueryInfoCb', this._data) // 查询事件回调
            } else {
              return {}
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }).catch(() => {
          this.closeListLoading()
        })
      },
      // 设置远程搜索KeyName
      setRomoteSource() {
        const { searchHeaderList = [], searchList = {}} = this.searchConfig
        const { formItemList = [] } = searchList
        const remoteListQuery = Object.assign({}, this.remoteListQuery)
        const list = [...searchHeaderList, ...formItemList]
        const remoteSelectItemList = list.filter(item => (item.remote || item.isSelectLinked) && item.type === 'select')
        remoteSelectItemList.forEach(i => {
          if (i.options && i.options.length > 0) {
            i.options.forEach(j => {
              if (this.listQuery[i['key']]) {
                remoteListQuery[i['key']] = this.listQuery[i['key']]
                if (remoteListQuery[i['key']] === j['strValue']) {
                  remoteListQuery[i['keyName']] = j['strKey']
                }
              }
            })
          }
        })
        this.$set(this, 'remoteListQuery', remoteListQuery)
      },
      getRomoteSource() {
        this.$nextTick(() => {
          const { searchHeaderList = [], searchList = {}} = this.searchConfig
          const { formItemList = [] } = searchList
          const list = [...searchHeaderList, ...formItemList]
          const remoteSelectItemList = list.filter(item => (item.remote || item.isSelectLinked) && item.type === 'select')
          const listLen = remoteSelectItemList.length
          for (let i = 0; i < listLen; i++) {
            const strKey = this.remoteListQuery[remoteSelectItemList[i]['keyName']]
            const strValue = this.listQuery[remoteSelectItemList[i]['key']]
            if (strValue && strKey) {
              remoteSelectItemList[i]['options'] = []
              remoteSelectItemList[i]['options'] = [
                {
                  strValue,
                  strKey
                }
              ]
            }
          }
        })
      },
      /**
       * @description: 获取格式化后的查询参数
       * @return {Object} 格式后的询参数
       */
      getQueryParams() {
        const listQueryData = this.formatQuery(this.listQuery)
        return {
          module: this.module,
          params: { ...listQueryData }
        }
      },
  
      /**
       * @description: 手动查询方法
       */
      manualQuery() {
        if (!this.isAutoQuery) {
          const params = this.getQueryParams()
          // 触发事件,将参数传递出去
          this.$emit('onManualQuery', params)
        }
      },
      // 修改更新搜索表单的方法
      updateSearchForm(key, value) {
        if (this.$refs.commonListSearch && this.$refs.commonListSearch.$refs.searchForm) {
          // 使用 Vue 的响应式更新
          this.$set(this.listQuery, key, value)
  
          // 确保搜索组件已经挂载
          this.$nextTick(() => {
            if (this.$refs.commonListSearch && this.$refs.commonListSearch.$refs.searchForm) {
              // 尝试更新表单值
              this.$refs.commonListSearch.$refs.searchForm.setFieldValue(key, value)
            }
          })
        } else {
          // 如果组件还没准备好，直接更新 listQuery
          this.$set(this.listQuery, key, value)
        }
      },
      // 添加初始化查询参数的方法
      initializeQueryParams(params) {
        Object.keys(params).forEach(key => {
          this.$set(this.listQuery, key, params[key])
        })
  
        // 等待下一个 tick 再更新表单
        this.$nextTick(() => {
          if (this.$refs.commonListSearch && this.$refs.commonListSearch.$refs.searchForm) {
            Object.keys(params).forEach(key => {
              this.$refs.commonListSearch.$refs.searchForm.setFieldValue(key, params[key])
            })
          }
        })
      },
      /**
       * @description: 关闭列表加载状态
       * @return {void}
       */
      closeListLoading() {
        this.$set(this, 'listLoading', false)
        this.$emit('closeListLoading')
      },
      setListLoading(status) {
        this.$set(this, 'listLoading', status)
      },
  
      /**
       * @description: 初始化列表数据 目前是用在 大数据量查询的时候的在查询完之后的初始化动作
       *
       */
      initCommonTable() {
        this.list = []
        this.total = 0
        this.fieldConfig = {}
      },
      
      // 动态方法注册 - 从配置中注册方法
      registerDynamicMethods() {
        const methodsConfig = (this.configData && this.configData.config && this.configData.config.methodsConfig) || (this.configData && this.configData.methodsConfig) || {}
        
        Object.keys(methodsConfig).forEach(methodName => {
          const methodConfig = methodsConfig[methodName]
          if (methodConfig && methodConfig.code) {
            try {
              // 创建方法上下文
              const context = {
                $vm: this,
                $refs: this.$refs,
                $message: this.$message,
                $confirm: this.$confirm,
                $nextTick: this.$nextTick,
                $apis: {},
                getEnhancedContextData: () => this.getEnhancedContextData()
              }
              
              // 创建并注册方法
              if (methodConfig.async) {
                this[methodName] = new Function('context', `return async function() { ${methodConfig.code} }`)(context)
              } else {
                this[methodName] = new Function('context', methodConfig.code).bind(null, context)
              }
            } catch (error) {
              console.error(`Error registering method ${methodName}:`, error)
            }
          }
        })
      },
      
      // 示例方法 - 如果配置中没有定义，使用这些默认实现
      handleCreateEstimateLaborCost() {
        const selection = this.multipleData
        if (!selection || selection.length === 0) {
          this.$message.warning('请选择要进行成本预估的数据行！')
          return
        }
        this.estimationFormData.period = ''
        this.estimationDialogVisible = true
        this.$nextTick(() => {
          if (this.$refs.estimationForm) {
            this.$refs.estimationForm.clearValidate()
          }
        })
      },
      
      closeEstimationDialog() {
        this.estimationDialogVisible = false
      },
      
      async submitEstimationForm() {
        const valid = await this.$refs.estimationForm.validate()
        if (!valid) return
        
        this.estimationLoading = true
        try {
          const params = {
            period: this.estimationFormData.period,
            ids: this.multipleData.map(item => item.id)
          }
          // 这里应该调用实际的API
          this.$message.success('成本预估任务已成功创建！')
          this.estimationDialogVisible = false
          this.getList()
        } catch (error) {
          this.$message.error(error.message)
        } finally {
          this.estimationLoading = false
        }
      },
      
      async handlePushToNcData() {
        const selection = this.multipleData
        if (!selection || selection.length === 0) {
          this.$message.warning('请选择要推送的数据')
          return
        }
        
        try {
          await this.$confirm('确定要推送选中的 ' + selection.length + ' 条数据吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
          // TODO: 实际的推送API调用
          console.log('Pushing data for IDs:', selection.map(item => item.id))
          this.$message.info('推送功能开发中...')
        } catch (error) {
          if (error !== 'cancel') {
            this.$message.error('推送失败: ' + error.message)
          }
        }
      }
    }
  }
  </script>
  <style lang="scss" scoped>
    .button-container {
      display: inline-block; /* Ensure the button container is inline */
      white-space: nowrap;   /* Prevent line breaks inside the container */
    }
  </style>
  
  