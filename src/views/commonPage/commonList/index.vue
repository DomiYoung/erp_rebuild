<!--
 * @Author: etong
 * @Date: 2021-07-02 15:33:50
 * @LastEditTime: 2024-06-24 17:59:30
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\views\commonPage\commonList\index.vue
 * Think first, Program later
-->
 <!-- elsint-disabled -->
<template>
  <div class="app-container padding-10-container">
    <JJSearch
      v-if="isListShowSearchBar && !isShowSelection && searchConfig && Object.keys(searchConfig).length > 0"
      ref="commonListSearch"
      v-model.trim="listQuery"
      :search-config="searchConfig"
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
        <div :key="'commonList_listTopRightOprSlots'" class="button-container">
          <slot
            :scopeData="listTopRightOprSlotsData"
            name="listTopRightOprSlots"
          ></slot>
        </div>
      </template>
      <template slot="customSearchHeader">
        <slot
          :scopeData="listTopRightOprSlotsData"
          name="customSearchHeader"
        ></slot>
      </template>
    </JJSearch>
    <slot name="tableCustomeList">
      <slot name="listContentSlot">
      </slot>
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
      <slot name="tableListSlots">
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
          <template :slot="commonModelData['orderStatusCode']" slot-scope="slotProps">
            <tag :scene="slotProps.row[`${commonModelData['orderStatusCode']}_style`]">{{ slotProps.row[`${commonModelData['orderStatusCode']}_name`] }}</tag>
          </template>
          <template v-for="column in slotColumns" :slot="column.field_code" slot-scope="slotProps">
            <slot :name="column.field_code" :row="slotProps.row"></slot>
          </template>
        </CommonTable>
      </slot>
      <slot name="listCustomeSlot">
      </slot>
      <Contextmenu
        v-if="isShowContextmenu"
        ref="menu"
        :offset-y="offsetY"
        :offset-x="offsetX"
      >
        <div slot="menuList">
          <slot :scopeRow="activeTableRow" name="contextMenuListSlots">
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
            <slot :scopeRow="activeTableRow" name="contextMenuItemSlots"></slot>
          </slot>

        </div>
      </Contextmenu>
    </slot>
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
          //  判断表头是否存在
          <template v-for="(column,index) in detailsFieldConf.field_list" :slot="column.field_code" slot-scope="slotProps">
            <span v-if="column && column.is_slot" :key="index">{{ slotProps.row[column.field_code] }}</span>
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
  </div>

</template>
<script>
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import CommonApis from '@/api/commonPage/common.js'
import Apis from '@/api/commonPage/commonList.js'
import { GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { merge, cloneDeep, isArray } from 'lodash'
import { exportBlob } from '@/utils/index'
import BottomPopover from '@/components/BottomPopover'
import Log from '@/components/Log'

export default {
  name: 'CommonList',
  components: {
    Contextmenu,
    CommonTable,
    BottomPopover,
    Log
  },
  directives: {
    waves
  },
  provide() {
    return {
      lowcodeListInstance: this, // 低代码列表实例
      lowcodeFormInstance: (this['$refs'] && this['$refs']['commonListSearch']) || null // 查询实例
    }
  },
  beforeRouteUpdate(to, from, next) {
    // 在当前路由改变，但是该组件被复用时调用
    // 路由转变时 将searchConfig空
    this.searchConfig = {}
  },
  props: {
    // 多标签页 应对同一docmodel 且内部queryname不一致的情况
    customJson: {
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
      type: Function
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
    }
  },
  data() {
    const { path, query } = this.$route
    // 优先级 外部传递>内部解析
    const Module = this.moduleProp || (/\/commonList\//.test(path)) && path.split('/')[1]
    return {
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
      remoteListQuery: {}, // 远程搜索keyName集
      activeTableRow: {}, // 当前选中的行数据源对象
      docModel: '',
      csvFlag: false,
      listQueryData: {}, // 查询 导出条件
      commonModelData: {},
      multipleSelectKeys: [], // 需要特殊处理的下框key集合
      ModelMockDataObj: {}, // 通用模型配置
      SearchObj: {}, // 查询配置
      searchConfig: {},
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
      customData: {}
    }
  },
  computed: {
    slotColumns() {
      // 只有当 this.fieldConf 和 this.fieldConf.field_list 都存在时，才过滤字段
      if (this.fieldConf && this.fieldConf.field_list) {
        return this.fieldConf.field_list.filter(column => (column.is_slot && column.field_code !== this.commonModelData['orderStatusCode']))
      }
      // 否则，返回一个空数组
      return []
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
  beforeCreate() {

  },
  created() {
    const { path } = this.$route
    this.visable = false
    // 优先级 外部传递>内部解析
    const configFileName = this.customJson || this.modelCode || this.docModelProp || (/\/commonList\//.test(path)) && path.split('/')[4] // 插槽 如果 传递code 也通过docModelProp传递
    const getDefaultConfigMockData = () => import(`@/mock/lowcodeDefaultConfigMock.js`)// 获取默认的配置数据
    const getMockData = () => import(`@/mock/${configFileName}`)
    this.listPageCode = configFileName
    if (!(configFileName in this.listConfigObj)) {
      this.listConfigObj[configFileName] = {}
    }
    Promise.all([getDefaultConfigMockData, getMockData]).then((values) => {
      /**
       * 步骤： 先获取认的配置数据选项 defaultConfigData
       * 然后在将动态加载的对应的model数据 cbData
       * 进行merge 以自定义的配置的数据为准
       */
      getDefaultConfigMockData().then((defaultConfigData) => {
        const defaultConfigDataCp = cloneDeep(defaultConfigData.default)
        const listConfigObj = this.listConfigObj[this.listPageCode]
        this.$set(listConfigObj, 'defaultConfigData', defaultConfigDataCp)
        const { modelDefaultData, searchDefaultData } = listConfigObj['defaultConfigData'] || {}
        getMockData().then((cbData) => {
          const cbDataCp = cloneDeep(cbData.default)
          const listConfigObj = this.listConfigObj[this.listPageCode]
          this.$set(listConfigObj, 'cbData', cbDataCp)
          const modelDefaultDataCp = cloneDeep(modelDefaultData)
          const searchDefaultDataCp = cloneDeep(searchDefaultData)

          const { commonModelData, commonSearchData } = listConfigObj['cbData'] || {}
          this.$set(listConfigObj, 'ModelMockDataObj', merge({}, modelDefaultDataCp, commonModelData))
          this.$set(listConfigObj, 'SearchObj', merge({}, searchDefaultDataCp, commonSearchData))
          this.ModelMockDataObj = listConfigObj['ModelMockDataObj']
          this.SearchObj = listConfigObj['SearchObj']

          this.$set(listConfigObj, 'searchConfig', {
            ...this.searchConfig,
            ...commonSearchData
          })

          this.$set(listConfigObj, 'commonModelData', {
            ...this.ModelMockDataObj
          })

          this.searchConfig = listConfigObj['searchConfig']
          this.commonModelData = listConfigObj['commonModelData']

          // 多页面共用一个docModel
          if(this.commonModelData.DocModel && this.docModel && this.docModel !== this.commonModelData.DocModel) {
            console.warn('当前docModel与commonModelData中的DocModel不一致，请检查！')
            this.docModel = this.commonModelData.DocModel
          }

          this.docModel &&  this.getDownstreams() // 获取下游单据
          this.module = this.moduleProp || commonModelData['moduleName'] || (/\/commonList\//.test(path)) && path.split('/')[1]
          /**
       * NOTE: 与后端沟通过（tff）：目前不需要支持多个，如果遇到多个后端会自行加字段进行拼接处理
       */
          if (commonModelData['list']) {
            const { list: { queryOderBy = '', queryDirection = '' }} = commonModelData || {}
            this.$set(this.listQuery, 'order_by', queryOderBy) // order_by {string} - 排序字
            this.$set(this.listQuery, 'direction', queryDirection) // direction {string} - 升降序
          }
          if (this.modelCode || this.isCodeVersion) {
            // 有传入的code或者路由包含V2
            this.getCodeDocModel(path, this.isCodeVersion)
          } else {
            if (!this.isFromOtherDetail) {
              this.getInfo()
            }
          }
        })
          .catch(err => { console.log('自定义业务mock数据无法正常获取，原因：:' + err.message) })
      }).catch((err) => {
        console.log('默认的配置mock数据无法正常获取，原因：:' + err.message)
      })
    }).catch((err) => {
      console.log('mock数据无法正常获取，原因：', +err.message)
    })
  },
  activated() {
    // 进入缓存页面时，重新计算表格高度
    if (this.oldHeight) return
    this.$nextTick(() => {
      this.resizeTable()
    })
  },
  mounted() {
    if (!this.modelCode && !this.isCodeVersion) {
      const { path } = this.$route
      this.docModel = this.docModelProp || (/\/commonList\//.test(path)) && path.split('/')[4]
    }
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {
    exportBlob,

    resizeTable() {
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
      const {
        list: {
          queryName
        }
      } = this.commonModelData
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
      const {
        list: {
          queryName
        }
      } = this.commonModelData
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

      Apis.GetDocumentPageList(params)
        .then(response => {
          this.closeListLoading()
          if (+response.data.res_status_code === 0) {
            const { data_list, total_count, field_conf } = response.data.res_content
            Object.assign(this._data, {
              'list': data_list,
              'total': total_count,
              'fieldConf': field_conf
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
            this.detailsFieldConf = field_conf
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
      const { list: { goToDetailPath }} = this.ModelMockDataObj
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
      const { list = {}} = this.commonModelData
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

