<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item search" @clearQuery="clearQuery">
        <div slot="searchHeader" class="promotion-date">
          <el-input
            v-trim
            v-model="listQuery.goods_no"
            placeholder="货品编码"
            clearable
            class="wth_150 filter-item"
            @keyup.enter.native="searcHandle" />
          <el-input
            v-trim
            v-model="listQuery.goods_name"
            placeholder="货品名称"
            clearable
            class=" wth_150 filter-item"
            @keyup.enter.native="searcHandle" />
          <el-select
            v-model="listQuery.brand_ids"
            multiple
            clearable
            filterable
            placeholder="货品品牌"
            class="wth_180 filter-item">
            <el-option v-for="item in baseInfo.demand_brand" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select
            v-model="listQuery.goods_level"
            multiple
            clearable
            filterable
            placeholder="货品层级"
            class="wth_180 filter-item ">
            <el-option v-for="item in baseInfo.demand_level" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-date-picker
            v-model="start_week"
            :clearable="false"
            :picker-options="{ 'firstDayOfWeek': 1 }"
            type="week"
            class="filter-item width"
            format="yyyy 第 WW 周"
            placeholder="选择周"
            @change="startWeekHandle" />
          <el-date-picker
            v-model="end_week"
            :clearable="false"
            :picker-options="pickerOptionsEnd"
            type="week"
            format="yyyy 第 WW 周"
            class="filter-item width"
            placeholder="选择周"
            @change="endWeekHandle" />
          <el-checkbox v-model="listQuery.is_disabled" class="wth_180 filter-item ">显示停做商品</el-checkbox>
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">
          <div class="button"><el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="searcHandle"/>
            <el-dropdown class="international right-menu-item cp dropdown" placement="bottom-start" trigger="click">
              <el-button v-waves type="primary" icon="el-icon-arrow-down el-icon--right" class="filter-item botton_style" />

              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>
                  <span class="flex_between_center padding-content" @click="commodityHandle">
                    根据货品编码筛选
                  </span>
                </el-dropdown-item>
              </el-dropdown-menu>
          </el-dropdown></div>

          <div>
            <el-dropdown class="international right-menu-item cp" placement="bottom-start" trigger="click">
              <el-button v-waves :loading="refreshLoading" icon="el-icon-setting" class="filter-item">设置<i
                class="el-icon-arrow-down el-icon--right"></i></el-button>

              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>
                  <span class="flex_between_center padding-content" @click="colorRemarkHandle">
                    设置颜色
                  </span>
                </el-dropdown-item>
                <el-dropdown-item>
                  <span class="flex_between_center padding-content" @click="authorityHandle">
                    设置权限
                  </span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
            <el-button v-waves class="filter-item" @click="handleUpload">导入</el-button>
            <el-button
              v-waves
              :loading="exportLoading"
              class="filter-item"
              @click="handleExport">导出</el-button>
            <el-dropdown class="international right-menu-item cp" placement="bottom-start" trigger="click">
              <el-button v-waves :loading="refreshLoading" icon="el-icon-refresh" class="filter-item">数据同步<i
                class="el-icon-arrow-down el-icon--right"></i></el-button>

              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>
                  <span class="flex_between_center padding-content" @click="dataRefresh(1)">
                    同步飞书
                  </span>
                </el-dropdown-item>
                <!-- <el-dropdown-item>
                  <span class="flex_between_center padding-content" @click="dataRefresh(0)">
                    刷新订单
                  </span>
                </el-dropdown-item> -->
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="120px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品阶段类型" class="approval-time">
                  <el-select v-model="listQuery.stage_type" clearable filterable style="width: 100%;" placeholder="请选择">
                    <el-option v-for="item in stageTypeList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="排产是否异常" class="approval-time">
                  <el-select v-model="listQuery.is_error" style="width: 100%;" clearable filterable placeholder="请选择">
                    <el-option
                      v-for="item in baseInfo.common_bool"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="SPU编码" class="approval-time">
                  <el-input
                    v-trim
                    v-model="listQuery.spu_no"
                    placeholder="SPU编码"
                    style="width: 100%;"
                    clearable
                    class="filter-item" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预警项" class="approval-time">
                  <el-select v-model="listQuery.warning_item" clearable filterable placeholder="请选择" style="width: 100%;">
                    <el-option
                      v-for="item in baseInfo.stock_warning_item"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="待审批" class="approval-time">
                  <el-select v-model="listQuery.is_approve" clearable filterable placeholder="请选择" style="width: 100%;">
                    <el-option
                      v-for="item in baseInfo.common_bool"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
      <div v-loading="!showTable" :style="{ height: tableHeight + 'px' }" class="loading-div">
        <!--   -->
        <ag-grid-vue
          ref="table"
          :column-defs="headerData"
          :row-data="tableData"
          :grid-options="gridOptions"
          :suppress-row-transform="true"
          :get-context-menu-items="getContextMenuItems"
          :get-row-id="getRowId"
          :style="{ height: tableHeight + 'px'}"
          row-selection="multiple"
          class="ag-theme-alpine table_psi"
          @grid-ready="onGridReady"
          @gridSizeChanged="onGridSizeChanged"
          @click.native="handleMouseClick"
          @cellClicked="cellClick" />
        <!--  -->
        <pagination
          v-if="total > 0 && showTable"
          :total="total"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          :page-sizes="[10, 20, 30, 50, 100]"
          @pagination="getList()" />
      </div>
    </div>
    <!-- 备注弹框 -->
    <Remarks
      ref="Remarks"
      :remark-title="remarkTitle"
      :date-name="dateName"
      :key-no="keyNo"
      :goods-no="goodsNo"
      @submit="submitRemarkHandle" />
    <!-- 颜色弹框 -->
    <ColorIdentification
      ref="ColorIdentification"
      :color-text="colorText"
      :color-remark-list="colorRemarkList"
      @submit="submitColorIdentificationHandle" />
    <!-- 颜色弹框 -->
    <ColorRemark ref="ColorRemark" :color-remark-list="colorRemarkList" />
    <!-- 下生产订单 -->
    <ProductionOrderForm
      ref="ProductionOrderForm"
      :prod-remark="prodRemark"
      :prod-date="prodDate"
      :goods-no="goodsNo"
      :quantity-num="quantityNum"
      :traceability-code="traceabilitycode"
      :moq-num="moqNum"
      :lt-num="ltNum"
      @submit="submitProdHandle" />
    <!-- 导入 -->
    <Upload ref="Upload" @submit="submitUploadHandle" />
    <!-- 转移fcst -->
    <TransferFcst ref="TransferFcst" :transfer-fcst-obj="transferFcstObj" @submit="transferFcstSubmit" />
    <!-- 查看历史fcst -->
    <CheckHistoryFcat
      ref="CheckHistoryFcat"
      :check-fcatkey="checkFcatkey"
      :check-fcat-header-name="checkFcatHeaderName" />
    <!-- 设置其权限 -->
    <AuthorityCom ref="AuthorityCom" />
    <!-- 商品编码修复 -->
    <Commodity ref="Commodity" @submit="commoditySubmit" />
    <!-- 图表组件 -->
    <InventoryChart ref="InventoryChart" :wdt-spec-no="wdtSpecNo" :header-title="headerTitle" />
  </div>
</template>

<script>
import {
  GetDemandPlannedSkuList,
  GetDemandPlanColorList,
  AddDemandMark,
  ExportDemandPlannedSkuList,
  Import,
  AddProductionOrder,
  GetRunningStatus,
  FeiShuBitableGroupSync,
  TransferDemandPlan,
  AutoAddProductionOrderByGoodsNo,
  AutoAddProductionOrder
} from '@/api/stockcontrol'
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination'
import { parseTime, deepClone } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import Remarks from './components/PSIComponents/Remarks.vue'
import ColorIdentification from './components/PSIComponents/ColorIdentification.vue'
import ProductionOrderForm from './components/PSIComponents/ProductionOrderForm.vue'
import InventoryChart from '@/views/warehouseManagement/components/InventoryChart'
import AuthorityCom from './components/PSIComponents/AuthorityCom.vue'
import ColorRemark from './components/PSIComponents/ColorRemark.vue'
import Upload from './components/PSIComponents/Upload.vue'
import TransferFcst from './components/PSIComponents/TransferFcst.vue'
import CheckHistoryFcat from './components/PSIComponents/CheckHistoryFcat.vue'
import CommonTable from '@/components/CommonTable'
import { exportBlob } from '@/utils/index'
import { AgGridVue } from 'ag-grid-vue'
import { ModuleRegistry } from 'ag-grid-community'
import { RangeSelectionModule } from 'ag-grid-enterprise'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import CustomCellRenderer from './components/PSIComponents/CustomCellRenderer.vue'
import CustomHeaderComponent from './components/PSIComponents/CustomHeaderComponent.vue'
import Commodity from './components/PSIComponents/Commodity.vue'

export default {
  components: {
    AdvancedSearch,
    Pagination,
    CommonTable,
    Remarks,
    ColorIdentification,
    ProductionOrderForm,
    ColorRemark,
    Upload,
    AgGridVue,
    CustomCellRenderer,
    CustomHeaderComponent,
    TransferFcst,
    CheckHistoryFcat,
    AuthorityCom,
    Commodity,
    InventoryChart
  },
  directives: { waves },
  data() {
    return {
      tableData: [],
      headerData: [],
      listQuery: {
        page_size: 10,
        page_no: 1,
        is_disabled: false,
        goods_no: ''
      },
      mouseX: null,
      mouseY: null,
      baseInfo: {},
      wdtSpecNo: '',
      headerTitle: '',
      date: '',
      traceabilitycode: '',
      total: 0,
      showTable: true,
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      tableHeight: 0, // 初始高度
      listLoading: false,
      start_week: '',
      end_week: '',
      cellClickList: [],
      remarkTitle: '',
      colorText: '',
      prodRemark: '',
      prodDate: '',
      keyNo: '',
      goodsNo: '',
      dateName: '',
      quantityNum: '',
      moqNum: '',
      ltNum: '',
      colorRemarkList: [],
      stageTypeList: [],
      refreshLoading: false,
      exportLoading: false,
      pickerOptionsEnd: {
        disabledDate: time => {
          const startDate = this.start_week ? this.$moment(this.start_week).startOf('day') : null
          const selectedDate = this.$moment(time).startOf('day')
          return startDate && selectedDate.isBefore(startDate)
        },
        'firstDayOfWeek': 1
      },
      gridOptions: {},
      rowIndex: null,
      getRowId: null,
      checkFcatTitle: '',
      transferFcstObj: {
        cloumn: {},
        data: {}
      },
      checkFcatHeaderName: '',
      checkFcatkey: '',
      selectedValues: null,
      dataChange: true // 判断日期是否变更，无变更可以不更改表头信息
    }
  },
  created() {
    ModuleRegistry.register(RangeSelectionModule)
    this.init()
    if (sessionStorage.getItem('wdt_spec_no')) {
      this.listQuery.goods_no = sessionStorage.getItem('wdt_spec_no')
      sessionStorage.removeItem('wdt_spec_no')
    }
  },
  beforeRouteLeave(to, from, next) {
    if (from.name === 'commodityPSI') {
      this.hideTooltip()
    }
    next()
  },
  mounted() {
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

  beforeMount() {
    /**
     * @description: 表格配置项
     * @param {*} row
     * @return {*}
     */
    this.gridOptions = {
      rowHeight: 31,
      headerHeight: 31,
      getRowHeight: (params) => {
        return 31
      },
      context: {
        selectedValues: this.selectedValues
      },
      defaultColDef: {
        flex: 1,
        minWidth: 100,
        suppressMenu: true,
        lockPosition: false, // 禁止拖动列的位置
        resizable: true // 是否开启调整列大小，就是拖动改变列大小
      },
      enableRangeSelection: true,
      onRangeSelectionChanged: this.handleRangeSelectionChanged

    }
  },
  methods: {
    deepClone,
    exportBlob,
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },
    /**
     * @description: 鼠标抬起，清除toolip
     * @param {*} row
     * @return {*}
     */
    handleMouseClick(event) {
      this.hideTooltip()
      this.mouseX = event.clientX
      this.mouseY = event.clientY
    },

    /**
     * @description: 多选后，点击单元格，清除掉之前的合计信息
     * @param {*} row
     * @return {*}
     */
    cellClick() {
      this.mouseX = null
      this.mouseY = null
      this.selectedValues = null
    },

    /**
     * @description: 多选
     * @param {*} row
     * @return {*}
     */
    handleRangeSelectionChanged() {
      // 获取到选中的数据
      const selectedRanges = this.gridOptions.api.getCellRanges()
      let removeSelection = false
      if (selectedRanges && selectedRanges.length) {
        const selectedData = []
        selectedRanges.forEach(range => {
          for (let rowIndex = range.startRow.rowIndex; rowIndex <= range.endRow.rowIndex; rowIndex++) {
            const rowNode = this.gridOptions.api.getDisplayedRowAtIndex(rowIndex)
            // 如果选择范围包含这几列，就去掉多选
            const arr = ['goods_no', 'wdt_spec_no', 'goods_name', 'goods_level', 'moq', 'lt', 'safe_stock_days', 'tqq']
            if (range.columns.some(column => arr.indexOf(column.colId) !== -1)) {
              // 如果你的禁止选择的列在选择范围中，做一些操作，如删除选择
              removeSelection = true
            } else {
              for (const colId in range.columns) {
                const col = range.columns[colId]
                selectedData.push(rowNode.data[col.colId])
              }
            }
          }
          if (removeSelection) {
            this.gridOptions.api.clearRangeSelection()
          }
        })
        let sum = 0
        const filteredArr = selectedData.filter(item => {
          const parsedValue = parseFloat(item.replace(/,/g, ''))
          return !isNaN(parsedValue)
        })
        // 合计
        for (let i = 0; i < filteredArr.length; i++) {
          const number = Number(filteredArr[i].replace(',', '')) || Number(filteredArr[i])
          sum += number
        }
        this.selectedValues = '' + sum
        if (filteredArr.length > 1 && this.selectedValues > 0) {
          this.showTooltip(this.selectedValues)
        }
      }
    },

    /**
     * @description: 自定义toolip
     * @param {*} row
     * @return {*}
     */
    showTooltip(total) {
      if (this.mouseX && this.mouseY) {
        const tooltip = document.createElement('div')
        tooltip.innerText = `总计: ${total}`
        document.body.appendChild(tooltip)

        // 为工具提示设置位置
        // 标识tooltip元素
        tooltip.className = 'custom-tooltip'
        // 定位tooltip
        tooltip.style.left = this.mouseX + 'px'
        tooltip.style.top = (this.mouseY + window.scrollY) + 'px'
        // 设置tooltip样式
        tooltip.style.backgroundColor = 'black'
        tooltip.style.color = 'white'
        tooltip.style.padding = '5px 10px'
        tooltip.style.position = 'absolute'
        tooltip.style.borderRadius = '5px'
        tooltip.style.zIndex = '9999'
        this.tooltip = tooltip
      }
    },

    /**
     * @description: 清除toolip
     * @param {*} row
     * @return {*}
     */
    hideTooltip() {
      if (this.tooltip) {
        // 根据.custom-tooltip查找，清除页面所有的tooltip元素
        const tooltips = document.querySelectorAll('.custom-tooltip')
        tooltips.forEach(tooltip => {
          document.body.removeChild(tooltip)
        })
      }
    },

    /**
     * @description: 货品编码
     * @param {*} row
     * @return {*}
     */
    commodityHandle() {
      this.$refs.Commodity.openHandle()
    },

    /**
     * @description: 保存
     * @param {*} row
     * @return {*}
     */
    commoditySubmit(val) {
      this.listQuery.goods_nos = val
      this.searcHandle()
      this.$refs.Commodity.closeHandle()
    },

    /**
     * @description: 初始化结束时间
     * @param {*} row
     * @return {*}
     */
    init() {
      this.start_week = this.initStartDay()
      this.end_week = this.initEndDay()
      this.getList()
      this.getBaseData()
      this.getDemandPlanColorList()
      this.getRowId = (params) => {
        return params.data.id
      }
    },

    /**
     * @description: 获取当前周的前两周的周一
     * @param {*} row
     * @return {*}
     */
    initStartDay() {
      const weekOfDay = new Date().getDay() // 今天星期几
      const last_monday = this.$moment().subtract(weekOfDay + 7 * 2 - 1, 'days').toDate()
      return last_monday
    },

    /**
     * @description: 获取当前周的后12周
     * @param {*} row
     * @return {*}
     */
    initEndDay() {
      const weekOfDay = new Date().getDay() // 今天星期几
      const last_monday = this.$moment().add((7 - weekOfDay) + 7 * (11 - 1) + 1, 'd').toDate()
      return last_monday
    },

    /**
     * @description: 右键信息
     * @param {*} row
     * @return {*}
     */
    getContextMenuItems(params) {
      const row = params.node.data
      const key = params.column.colId
      this.rowIndex = params.node.rowIndex
      this.cellContextMenu(params.node.data, params.column.colId)
      const list = []

      const operations = [
        {
          condition: row[`${key}_isTransfer`],
          name: '转移fcst',
          action: () => this.handleOperate(4, params.column.colDef, params.node.data)
        },
        {
          condition: row[`${key}_isFcstLog`],
          name: '查看历史fcst',
          action: () => this.handleOperate(5, params.column.colDef, params.node.data)
        },
        {
          condition: params.column.colDef.isRemark,
          name: '备注',
          action: () => this.handleOperate(1)
        },
        {
          condition: row[`${key}_isColor`],
          name: '标识',
          action: () => this.handleOperate(2)
        },
        {
          condition: row[`${key}_isOperation`],
          name: '下生产单',
          action: () => this.handleOperate(3, params.column.colDef, params.node.data)
        },
        {
          condition: params.column.colDef.isAuto,
          name: '重新自动下单',
          action: () => this.handleOperate(6, params.column.colDef, params.node.data)
        },
        {
          condition: true,
          name: '查看图表',
          action: () => this.handleOperate(7, params.column.colDef, params.node.data)
        }
      ]

      operations.forEach((op) => {
        if (op.condition) {
          list.push({ name: op.name, action: op.action })
        }
      })
      return list
    },

    /**
     * @description: 鼠标右键数据处理
     * @param {*} row
     * @return {*}
     */
    cellContextMenu(row, key) {
      this.cellClickList = row
      this.keyNo = key
      this.dateName = row.date_name.toLowerCase()
      this.goodsNo = row['goods_no']
      this.moqNum = row['moq']
      this.quantityNum = row['quantity']
      this.ltNum = row['lt']
      this.colorText = row[`${key}_color`]
    },

    /**
     * @description: 列表接口
     * @param {*} row
     * @return {*}
     */
    getList() {
      this.showTable = false
      this.listLoading = true
      // 初始化日期格式
      this.dataInit()
      const params = this.listQuery
      GetDemandPlannedSkuList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.storageList = deepClone(res.data.res_content.dataRows)
          if (this.dataChange) {
            this.columnsHandle(res.data.res_content.columns)
          }
          this.dataRowsHandle(res.data.res_content.dataRows)
          // 分页信息
          this.total = res.data.res_content.totalCount
          // 接口响应后清除loading
          this.listLoading = false
          this.showTable = true
        }
      }).finally(() => {
        this.dataChange = false
        this.listQuery.goods_nos = null
      })
    },

    // 清空数据
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.stage_type = null
      this.listQuery.is_error = null
      this.listQuery.warning_item = null
      this.listQuery.listQuery.spu_no = null
      this.getList()
    },

    // 处理表头
    columnsHandle(columns) {
      // 表格信息
      columns.forEach((v, index) => {
        v['headerName'] = v.name
        v['field'] = v.key && v.key.replace(/\./g, '_')
        v['hide'] = v.isHide
        v['width'] = index < 11 ? ((v.key === 'wdt_spec_no' || v.key === 'tqq' || v.key === 'date_name') ? 60 : 110) : 130
        v['pinned'] = index < 11 && columns.length > 20 ? 'left' : ''
        v['cellClass'] = index < 10 ? (index === 9 ? 'span-item_right' : 'span-item') : (index > 10 ? 'otherItem' : 'items')
        v['wrapText'] = true
        v['rowSpan'] = param => {
          return this.rowSpan(param)
        }
        v['cellRenderer'] = 'CustomCellRenderer'
        v['cellRendererParams'] = {
          storageList: this.storageList,
          colorRemarkList: this.colorRemarkList,
          stageTypeList: this.stageTypeList,
          selectedValues: this.selectedValues
        }
        v['valueGetter'] = this.selectedValues
        v['headerClass'] = param => { return this.changeHeaderClass(param, index) }
        v['cellStyle'] = param => { return this.changeCellColor(param, index) }

        v['headerComponent'] = 'CustomHeaderComponent'
        // 下一周的name和key
        v['last_name'] = columns[index + 1] && columns[index + 1].name
        v['last_key'] = columns[index + 1] && columns[index + 1].key.replace(/\./g, '_')
      })
      this.headerData = columns
    },
    // 处理表格数据
    dataRowsHandle(dataRows) {
      const result = []
      dataRows.forEach((item, idx) => {
        const row = {}
        item.items.forEach((elem, index) => {
          const key = elem.columnKey && elem.columnKey.replace(/\./g, '_')

          row[key] = this.thousands_sep(elem.content)
          row[`${key}_suspensionDisplay`] = elem.suspensionDisplay
          row[`${key}_oldNum`] = elem.content // 原数据
          row[`${key}_isExistRemark`] = elem.isExistRemark
          row[`${key}_isRemark`] = elem.isRemark
          row[`${key}_isColor`] = elem.isColor
          row[`${key}_color`] = elem.color
          row[`${key}_isEdit`] = elem.isEdit
          row[`${key}_isOperation`] = elem.isOperation
          row[`${key}_isSelect`] = elem.isSelect
          row[`${key}_isTransfer`] = elem.isTransfer
          row[`${key}_isFcstLog`] = elem.isFcstLog
          row[`${key}_remark`] = elem.remark
        })
        row['id'] = idx + row['goods_no']
        result.push(row)
      })

      // 将新的数据集设置为当前数据集，以备后续操作
      this.$set(this, 'tableData', [...result])
    },

    // fcat编辑后刷新
    UpdataFcst(dataRows, index) {
      dataRows.forEach((item, idx) => {
        const row = {}
        item.items.forEach((elem, index) => {
          const key = elem.columnKey && elem.columnKey.replace(/\./g, '_')
          row[key] = this.thousands_sep(elem.content)
          row[`${key}_oldNum`] = elem.content // 原数据
          row[`${key}_isExistRemark`] = elem.isExistRemark
          row[`${key}_isRemark`] = elem.isRemark
          row[`${key}_isColor`] = elem.isColor
          row[`${key}_color`] = elem.color
          row[`${key}_isEdit`] = elem.isEdit
          row[`${key}_isOperation`] = elem.isOperation
          row[`${key}_isSelect`] = elem.isSelect
          row[`${key}_isTransfer`] = elem.isTransfer
          row[`${key}_isFcstLog`] = elem.isFcstLog
          row[`${key}_remark`] = elem.remark
        })
        row['id'] = index + idx + row['goods_no']
        var rowNode = this.gridApi.getRowNode(index + idx + row['goods_no'])
        rowNode.setData(row)
      })
    },

    /**
     * @description: 单元格颜色
     * @param {*} row
     * @return {*}
     */
    changeCellColor(params, index) {
      const row = params.data
      const key = params.column.colId
      const obj = index > 10 ? { textAlign: 'right' } : (index === 9 ? { textAlign: 'right' } : { textAlign: 'left' })
      if (row[`${key}_isColor`]) {
        const status = row[`${key}_color`] ? `${row[`${key}_color`]}` : ''
        this.$set(obj, 'backgroundColor', status)
      }
      if (params.rowIndex % 7 === 6) {
        this.$set(obj, 'borderBottom', '1px solid #d7d7d7')
      }
      return obj
    },

    /**
     * @description: 表头样式
     * @param {*} row
     * @return {*}
     */
    changeHeaderClass(params, index) {
      const obj = index > 10 ? 'header-right' : (index === 9 ? 'header-right' : '')
      return obj
    },

    /**
     * @description: 合并行列
     * @param {*} row
     * @return {*}
     */
    rowSpan(param) {
      const arr = ['wdt_spec_no', 'goods_name', 'goods_level', 'moq', 'lt', 'safe_stock_days', 'stage_type', 'tqq', 'date_name']
      if (arr.indexOf(param.column.colId) !== -1) {
        // 需要校验的字段
        const data = arr.slice(0, arr.indexOf(param.column.colId) + 1)
        // 每一条第一次出现时对应的索引
        const first = this.tableData.findIndex(item => {
          return data.every(v => item[v] === param.data[v])
        })
        if (param.node.childIndex === first) {
          // 同一条出现的条数
          const rowspan = this.tableData.filter(item => {
            return data.every(v => item[v] === param.data[v])
          }).length
          return rowspan
        } else {
          return 1
        }
      }
    },

    /**
      * @description: 表格准备就绪 挂载属性及api
      * @param {Object} params - 表格实例
      * @return {*}
      */

    onGridReady(params) {
      // 获取gridApi
      this.gridApi = params.api
      this.columnApi = params.columnApi
      // 调整表格列宽大小自适应
      this.gridApi.sizeColumnsToFit()
    },

    /**
      * @description: 表格自适应
      * @param {Object} params - 表格实例
      * @return {*}
      */

    onGridSizeChanged() {
      this.gridApi.sizeColumnsToFit()
    },

    /**
     * @description: 导入
     * @param {*} row
     * @return {*}
     */
    handleUpload() {
      this.$refs.Upload.openHandle()
    },

    /**
     * @description: 导出
     * @param {*} row
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      const params = this.listQuery
      ExportDemandPlannedSkuList(params).then(res => {
        this.exportLoading = false
        this.exportBlob(res)
      })
    },

    /**
     * @description: 颜色备注
     * @param {*} row
     * @return {*}
     */
    colorRemarkHandle() {
      this.$refs.ColorRemark.openHandle()
    },

    /**
     * @description: 设置权限
     * @param {*} row
     * @return {*}
     */
    authorityHandle() {
      this.$refs.AuthorityCom.openHandle()
    },

    /**
     * @description: 颜色取值
     * @param {*} row
     * @return {*}
     */
    getDemandPlanColorList() {
      GetDemandPlanColorList().then((res) => {
        if (+res.data.res_status_code === 0) {
          this.colorRemarkList = res.data.res_content
        }
      })
    },

    /**
     * @description: 处理千字符
     * @param {*} row
     * @return {*}
     */
    thousands_sep(num) {
      if (num == null || num === '') { return '' }
      if (!this.isNumber(num)) {
        return num
      }
      var reg = /(\d)(?=(?:\d{3})+$)/g
      if (reg.test(num)) {
        num = num.toString().replace(reg, '$1,')
      }
      return num
    },

    /**
     * @description: 判断是否正整数
     * @param {*} row
     * @return {*}
     */
    isNumber(str) {
      // 定义正则表达式，匹配0个或多个数字
      const reg = /^\d+$/
      // 使用正则表达式的 test 方法测试字符串是否匹配该正则表达式
      return reg.test(str)
    },

    /**
     * @description: 处理右键
     * @param {*} row
     * @return {*}
     */
    handleOperate(type, cloumn, data) {
      switch (type) {
        case 1:
          this.remarkTitle = this.keyNo + '  ' + this.goodsNo + '周销备注'
          this.$refs.Remarks.openHandle()
          break
        case 2:
          this.colorText = this.cellClickList[`${this.keyNo}_color`]
          this.$refs.ColorIdentification.openHandle()
          break
        case 3:
          this.prodDate = cloumn.headerName
          this.prodRemark = cloumn.remark
          this.traceabilitycode = data['traceability_code']
          this.$refs.ProductionOrderForm.openHandle()
          break
        // 转移fcst
        case 4:
          this.transferFcstObj.cloumn = cloumn
          this.transferFcstObj.data = data
          this.$refs.TransferFcst.openHandle()
          break
        case 5:
          this.checkFcatkey = data['goods_no']
          this.checkFcatHeaderName = cloumn['headerName']
          this.$nextTick(() => {
            this.$refs.CheckHistoryFcat.openHandle()
          })

          break
        case 6:
          this.handleReorder(data['goods_no'])
          break
        case 7:
          this.handleCommodity(data)
          break
        default:
          break
      }
    },
    /**
     * @description: 查看图标
     * @param {*} row
     * @return {*}
     */
    handleCommodity(data) {
      const { goods_name, wdt_spec_no } = data
      this.headerTitle = `${goods_name}【${wdt_spec_no}】`
      this.wdtSpecNo = wdt_spec_no
      this.$refs.InventoryChart.openHandle()
    },
    /**
     * @description: 重新下单
     * @param {*} row
     * @return {*}
     */
    handleReorder(goods_no) {
      const params = {
        goodsNo: goods_no
      }
      AutoAddProductionOrderByGoodsNo(params).then((res) => {
        this.$message({
          type: +res.data.res_status_code === 0 ? 'success' : 'error',
          message: res.data.res_content
        })
      })
    },

    /**
     * @description: 数据刷新
     * @param {*} row
     * @return {*}
     */
    dataRefresh(type) {
      const status = type ? '同步飞书' : '刷新订单'
      this.$confirm(`确认${status}?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(async() => {
          type ? this.feishuRefresh() : this.handleRefresh()
        })
    },
    /**
     * @description: 数据刷新
     * @param {*} row
     * @return {*}
     */
    async feishuRefresh() {
      const res = await GetRunningStatus()
      if (res.data) {
        this.$message({
          message: '正在同步中，请稍等',
          type: 'success'
        })
      } else {
        this.refreshLoading = true
        this.$message({
          message: '已发起同步，请稍等',
          type: 'success'
        })
        const params = {
          groupKey: 'demand'
        }
        FeiShuBitableGroupSync(params).then(res => {
          this.$alert(res.data, {
            confirmButtonText: '确定',
            showClose: false
          })
        }).finally(() => {
          this.refreshLoading = false
        })
      }
    },

    /**
     * @description: 刷新订单
     * @param {*} row
     * @return {*}
     */
    handleRefresh() {
      AutoAddProductionOrder().then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message.success('已发起重新自动下单！')
        }
      })
    },

    /**
     * @description: 备注保存
     * @param {*} row
     * @return {*}
     */
    submitRemarkHandle(value) {
      // 备注不做必填，但是为空不调借口
      if (!value) {
        this.$refs.Remarks.closeHandle()
        return
      }
      const params = {
        columnKey: `${this.dateName}.${this.keyNo.replace('_', '.')}`,
        goodsNo: this.goodsNo,
        remark: value
      }
      this.$refs.Remarks.okLoading = true
      AddDemandMark(params).then(res => {
        this.$message({
          type: 'success',
          message: '保存备注成功'
        })
        this.$refs.Remarks.closeHandle()
        // 前端刷新页面显示
        this.cellClickList[`${this.keyNo}_isExistRemark`] = true
      }).finally(() => {
        this.$refs.Remarks.okLoading = false
      })
    },

    /**
     * @description: 下生产订单
     * @param {*}
     * @return {*}
     */
    submitProdHandle(form) {
      this.$refs.ProductionOrderForm.okLoading = true
      const params = {
        goodsNo: this.goodsNo,
        deliveryDate: form.delivery_date,
        quantity: form.quantity
      }
      AddProductionOrder(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.$refs.ProductionOrderForm.closeHandle()
          this.getList()
        } else {
          this.$message.error(response.data.res_message)
        }
      }).finally(() => {
        this.$refs.ProductionOrderForm.okLoading = false
      })
    },

    /**
     * @description: 导入
     * @param {*}
     * @return {*}
     */
    async submitUploadHandle(form) {
      this.$refs.Upload.okLoading = true
      const { file_path, startDate, endDate, startMonth, endMonth } = form || {}
      const startDates = startDate && parseTime(startDate, '{y}-{m}-{d}')
      const endDates = endDate && parseTime(endDate, '{y}-{m}-{d}')
      const params = {
        file_path,
        startDate: startDates,
        endDate: endDates,
        startMonth: startMonth,
        endMonth: endMonth
      }
      Import(params).then((response) => {
        const { res_status_code, res_message } = response.data || {}
        this.$message({
          type: `${+res_status_code === 0 ? 'success' : 'error'}`,
          message: res_message
        })
        this.$refs.Upload.okLoading = false
        if (+res_status_code === 0) {
          this.$refs.Upload.closeHandle()
          this.getList()
        }
      })
    },

    /**
     * @description: 颜色标识
     * @param {*}
     * @return {*}
     */
    submitColorIdentificationHandle(value, type) {
      this.$refs.ColorIdentification.closeHandle()
      const isColorSelected = this.cellClickList[`${this.keyNo}_color`]
      // 取消标识操作，并未做选中颜色操作
      const isDeselect = !type && !isColorSelected
      // 保存表示操作，并未更改颜色
      const isNoChange = type && value === isColorSelected

      if (isDeselect || isNoChange || value === '#FFA53D') {
        this.$refs.ColorIdentification.closeHandle()
        return
      }
      this.cellClickList[`${this.keyNo}_color`] = value
      // 字段处理
      let key = ''
      const arr = ['wdt_spec_no', 'goods_name', 'goods_level', 'moq', 'lt', 'safe_stock_days', 'stage_type']
      if (arr.indexOf(this.keyNo) !== -1) {
        key = this.keyNo
      } else {
        key = this.keyNo.replace('_', '.')
      }
      this.AddDemandMarkSub(value, type, key)
    },

    /**
     * @description: 颜色保存处理
     * @param {*}
     * @return {*}
     */
    AddDemandMarkSub(value, type, key) {
      const params = {
        columnKey: `${this.dateName}.${key}`,
        goodsNo: this.goodsNo,
        color: type ? value : ''
      }
      AddDemandMark(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: `${type ? '保存' : '取消'}标识成功`
          })
          // 判断是否是本周，是本周显示'#FFA53D' ,不是本周显示 '#fff'
          const day = this.$moment(new Date()).isoWeekday(1).format('YYYYMMDD')
          const closeColor = this.keyNo.includes(day) ? '#FFA53D' : ''
          this.cellClickList[`${this.keyNo}_color`] = type ? value : closeColor
          const id = this.tableData[this.rowIndex].id
          var rowNode = this.gridApi.getRowNode(id)
          rowNode.setData(this.cellClickList)
          this.$refs.ColorIdentification.closeHandle()
        }
      })
    },
    /**
     * @description: 转移fcst保存
     * @param {*}
     * @return {*}
     */
    transferFcstSubmit(data) {
      TransferDemandPlan(data).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.$refs.TransferFcst.closeHandle()
          this.tableData[this.rowIndex][this.transferFcstObj.cloumn['last_key']] = this.thousands_sep(data.toNum)
          this.tableData[this.rowIndex][this.transferFcstObj.cloumn['field']] = this.thousands_sep(data.fromNum)
        } else {
          this.$message.error(response.data.res_message)
        }
      })
        .finally(() => {
          this.$refs.TransferFcst.okLoading = false
        })
    },
    /**
     * @description: 下拉数据源
     * @param {*}
     * @return {*}
     */
    getBaseData() {
      GetBaseData({
        codetypes:
          'demand_level,demand_brand,common_bool,stock_warning_item,mrp_goods_stage'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 货品阶段类型
          this.stageTypeList = response.data.res_content.mrp_goods_stage
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 搜索
     * @param {*}
     * @return {*}
     */
    searcHandle() {
      this.listQuery.page_size = 10
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 初始化搜索项
     * @param {*}
     * @return {*}
     */
    dataInit() {
      this.listQuery.start_week = this.start_week && parseTime(this.start_week, '{y}-{m}-{d}')
      this.listQuery.end_week = this.end_week && parseTime(this.end_week, '{y}-{m}-{d}')
    },

    /**
     * @description: 历史周销时间起
     * @param {*}
     * @return {*}
     */
    startWeekHandle() {
      this.start_week = this.changHandle(this.start_week)
      this.dataChange = true
    },

    /**
     * @description: 历史周销时间止
     * @param {*}
     * @return {*}
     */
    endWeekHandle() {
      this.end_week = this.changHandle(this.end_week)
      this.dataChange = true
    },

    /**
     * @description: 改变了日期显示形式，周一放在第一列，导致默认选中日期变为了周二 做出的修复
     * @param {*}
     * @return {*}
     */
    changHandle(date) {
      // 获取星期几，0 表示星期日，1 表示星期一，以此类推
      const dayOfWeek = date.getDay()
      // 计算与星期一相差的天数
      const diffDays = dayOfWeek === 0 ? 6 : dayOfWeek - 1
      // 计算选择的日期所在的星期一的日期
      const mondayDate = new Date(date.getTime() - diffDays * 24 * 60 * 60 * 1000)
      return mondayDate
    }
  }
}
</script>
<style lang="scss" scoped>
.isRemake {
  position: absolute;
  top: 0px;
  right: 0;
  height: 7px;
  width: 7px;
  background-color: #4d939f;
  clip-path: polygon(0 0, 100% 100%, 100% 0)
}

.search {
  padding: 5px 0px 15px 0px;
}

.width {
  width: 180px;
}

.loading-div {
  width: 97.5%;
  position: absolute;
}

/deep/ .elx-table .elx-header--column:not(.col--ellipsis) {
  padding: 8px 0px;
}

/deep/.elx-table .elx-cell {
  padding: 0 2px;
}

.fcstInput {
  margin-top: -2px;

  /deep/ .el-input__inner {
    height: 21px;
    width: 87px;
    margin-left: -4px;
  }
}

.input_style {
  height: 29px;
}

.toolips_Actual {
  margin-left: 13px;
}

.underline {
  text-decoration: underline;
}

.custom-tooltip {
  position: absolute;
  background-color: #fff;
  border: 1px solid #ddd;
  padding: 8px;
  border-radius: 4px;
  z-index: 1000;
}

.searchList {
  width: 300px;
}

/deep/.plTableBox .el-table thead {
  color: #606266;
}

.cell-content {
  text-overflow: ellipsis;
  white-space: pre-wrap;
  display: block;
}

.table_psi {
  /deep/ .ag-ltr .ag-cell {
    border-left: 0.5px solid #d7d7d7;
    padding: 0px 2px;
  }
  /deep/.ag-cell-focus, .ag-cell {
    border-left: 1px solid #56a3e2  !important;
  }
  /deep/ .ag-cell.ag-cell-range-selected:not(.ag-cell-range-single-cell).ag-cell-range-left{
    border-left: 1px solid #56a3e2 !important;
  }

  /deep/.ag-header-cell-text {
    color: #606266;
  }

  /deep/.ag-header-cell,
  .ag-header-group-cell {
    padding-left: 0px;
    padding-right: 0px;
  }

}

/deep/ .span-item {
  background-color: #fcfcfc !important;
  display: flex;
  line-height: 25px;
  justify-content: flex-start;
  align-items: center;
  border-bottom: 2px solid #d7d7d7 !important;
}

/deep/ .span-item_right {
  background: #fcfcfc;
  display: flex;
  line-height: 25px;
  justify-content: flex-end;
  align-items: center;
  border-bottom: 2px solid #d7d7d7 !important;
}

.dropdown {
  /deep/.el-button--mini {
    padding: 7px 3px;
    margin-left: -5px;
  }
  /deep/.el-button--primary {
    background-color: #13c19f !important;
    border-color: #13c19f !important;
  }
  /deep/.el-button--primary:hover {
  background-color: #3bd1b4 !important;
  border-color: #3bd1b4 !important;
}
}

/deep/ .table_psi .ag-cell.ag-cell-range-selected:not(.ag-cell-range-single-cell).ag-cell-range-left{
  border-left: 1px solid #56a3e2 !important;
}
.button {
  display: flex;
  justify-content: flex-start;
}
</style>
