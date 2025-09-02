<template>
  <div class="app-container padding-10-container">
    <el-tabs v-model="activeName" class="list-tabs" @tab-click="handleTabClick">
      <el-tab-pane v-for="item in tabList" :label="item.lable" :name="item.value" :key="item.value">
        <!-- 搜索项 -->
        <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
          <div slot="searchHeader">
            <el-select
              v-if="activeName === '3'||activeName === '4'"
              v-model="listQuery.skuGoodsType"
              class="filter-item wth_150"
              clearable
              placeholder="货品性质"
              @keyup.enter.native="handleFilter">
              <el-option
                v-for="item in baseInfo.sku_goods_type"
                :key="item.value"
                :label="item.name"
                :value="item.value" />
            </el-select>
            <el-date-picker
              v-if="activeName !== '4'"
              v-model="listQuery.statisticDate"
              :clearable="false"
              style="width: 150px;"
              type="month"
              placeholder="账期"
              value-format="yyyy-MM"
              format="yyyy-MM" />
            <span v-else>
              <el-date-picker
                v-model="listQuery.chainTime"
                type="date"
                placeholder="环比日期"
                value-format="yyyy-MM-dd"
                style="width: 150px;"
                class="filter-item"
              />
              <el-date-picker
                v-model="listQuery.inventoryTime"
                type="date"
                placeholder="当前日期"
                value-format="yyyy-MM-dd"
                style="width: 150px;"
                class="filter-item"
              />
            </span>
            <el-select
              v-model="listQuery.tag"
              class="filter-item wth_150"
              clearable
              placeholder="货品状态"
              @keyup.enter.native="handleFilter">
              <el-option
                v-for="item in baseInfo.inventory_stock_report_goods"
                :key="item.value"
                :label="item.name"
                :value="item.value" />
            </el-select>
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter" />
            <div>
              <el-switch
                v-if="['1','2'].includes(activeName)"
                v-model="isExpand"
                active-text="展开"
                inactive-text="折叠"
                @change="handleExpand" />
              <el-button
                v-waves
                v-if="number || numberPrice"
                :loading="exportFlag"
                type="default"
                round
                icon="el-icon-download"
                @click="handleExport">导出</el-button>
              <el-button
                v-waves
                v-if="activeName === '1'"
                :loading="turnExportFlag"
                type="default"
                round
                icon="el-icon-download"
                @click="handleTurnoverExport">流水导出</el-button>
            </div>
          </div>
          <div slot="descriptor" class="descriptor flex_start_center">
            <div v-if="activeName === '2'" class="mr_10 flex_start_center">
              <div class="red_color"></div>
              <div class="inline-block ml_10">风险库存有效期区间</div>
            </div>
            <div v-if="activeName === '2'" class="mr_10 flex_start_center">
              <div class="orange_color"></div>
              <div class="ml_10">风险库存库龄区间</div>
            </div>
            <div class="tip">
              <i class="el-icon-warning" type="warning"></i>
              本表格中数量单位为："个"；金额单位为："未税千元"
            </div>
          </div>
        </AdvancedSearch>
      </el-tab-pane>
    </el-tabs>
    <!-- 表格 -->
    <div v-if="showTable">
      <CommonTable
        ref="table"
        :list="list"
        :total="total"
        :list-loading="listLoading"
        :cell-style="cellStyle"
        :cell-class-name="cellClassName"
        :header-cell-class-name="headerCellClassName"
        :field-conf="fieldConf"
        :table-class-name="'tableStyle2'"
        :height="tableHeight+50"
        @cellClick="cellClick"
        @refresh="handleFilter" />
    </div>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import { exportBlob, parseTime } from '@/utils/index'
import { GetBaseDataInt } from '@/api/common'
import {
  InventoryBoardBrandDetail,
  InventoryBoardWarehouse,
  InventoryBoard
} from '@/api/finance'
import Apis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'GroupInventorySignboard',
  components: {
    AdvancedSearch,
    CommonTable
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      activeName: '1',
      exportFlag: false,
      listQuery: {
        statisticDate: '',
        tag: '',
        skuGoodsType: '',
        inventoryTime: parseTime(new Date(new Date().getTime() - 3600 * 1000 * 24), '{y}-{m}-{d}'), // 默认前一天(T-1)
        chainTime: parseTime(new Date(new Date().getTime() - 3600 * 1000 * 48), '{y}-{m}-{d}') // 默认前二天(T-2)
      },
      isExpand: false,
      listLoading: false,
      turnExportFlag: false,
      fieldConfMethod: '',
      total: 0,
      fieldConf: {},
      // 动态表头
      functionMethodList: {
        1: 'nc_asset_impairment_stock_board_tbl.InventoryBoard',
        2: 'nc_asset_impairment_stock_board_tbl.InventoryBoardBrandDetail',
        3: 'nc_asset_impairment_stock_board_tbl.InventoryBoardWarehouse'
      },
      // 方法
      methodList: {
        1: InventoryBoard,
        2: InventoryBoardBrandDetail,
        3: InventoryBoardWarehouse
      },
      allList: {},
      filterList: {},
      baseInfo: {},
      list: [],
      // tab选项
      tabList: [
        {
          lable: '集团库存看板',
          value: '1'
        },
        {
          lable: '风险库存看板',
          value: '2'
        },
        {
          lable: '库存仓库分布看板',
          value: '3'
        },
        {
          lable: 'T+1库存看板',
          value: '4'
        }
      ],
      number: checkPermissionByMeta('number', this.$route.meta.page_functions) === '9',
      numberPrice: checkPermissionByMeta('numberPrice', this.$route.meta.page_functions) === '9',
      windowHeight: this.activeName === '2' ? document.documentElement.clientHeight : 700, // 实时屏幕高度
      showTable: true
    }
  },
  /* computed: {
    tableClassName() {
      const { activeName, isExpand } = this
      const boardClassName = isExpand ? 'group_table tableStyle2' : 'brand_board_table tableStyle2' // 风险库存看板未展开时，缩短表格宽度
      return +activeName > 1 ? (+activeName === 2 ? boardClassName : 'warehouse_board_table tableStyle2') : 'group_table tableStyle2' // 缩短库存仓库分布看板表格宽度
    }
  }, */
  watch: {
    /**
     * @description: 监听tab选项
     * @param {*} row
     * @return {*}
     */
    activeName(newValue, oldValue) {
      if (newValue) {
        this.fieldConfMethod = this.functionMethodList[newValue]
        this.isExpand = false
        this.listQuery.skuGoodsType = ''
        this.activeName === '4' ? this.getListT1() : this.getList(this.methodList[this.activeName], false)
      }
    }
  },
  created() {
    this.getLastMonth()
    this.init()
  },
  methods: {
    exportBlob,
    parseTime,
    /**
     * @description: 初始月份
     * @param {*}
     * @return {*}
     */
    getLastMonth() {
      const currentDate = new Date()
      currentDate.setMonth(currentDate.getMonth() - 1)
      this.listQuery.statisticDate = currentDate.toISOString().slice(0, 7)
      this.getList(this.methodList[this.activeName], false)
    },

    /**
     * @description: 下拉数据源
     * @param {*}
     * @return {*}
     */
    init() {
      GetBaseDataInt({
        codetypes: 'inventory_stock_report_goods,sku_goods_type'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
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
     * @param {*} row
     * @return {*}
     */
    handleFilter() {
      this.activeName === '4' ? this.getListT1() : this.getList(this.methodList[this.activeName], false)
    },

    /**
     * @description: 导出
     * @param {*} row
     * @return {*}
     */
    handleExport() {
      this.activeName === '4' ? this.handleT1Export() : this.getList(this.methodList[this.activeName], true)
    },

    /**
     * @description: T1导出
     * @param {*} row
     * @return {*}
     */
    handleT1Export() {
      this.exportFlag = true
      const listQuery = Object.assign({}, this.listQuery)
      const params = {
        docModel: 'NcAssetImpairmentStockBoard',
        queryName: 'GetNcAssetImpairmentStockBoardWarehouseT1ExportList',
        query: listQuery
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportBlob(res)
      }).finally(() => {
        setTimeout(() => {
          this.exportFlag = false
        }, 3000)
      })
    },

    /**
     * @description: 流水导出
     * @param {*} row
     * @return {*}
     */
    handleTurnoverExport() {
      this.turnExportFlag = true
      const params = {
        docModel: 'NcAssetImpairmentStockBoard',
        queryName: this.numberPrice ? 'GetNcAssetImpairmentStockBoardChangeHis' : 'GetNcAssetImpairmentStockBoardChangeHisForNum',
        query: {
          statistic_date: this.listQuery.statisticDate
        }

      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportBlob(res)
      }).finally(() => {
        setTimeout(() => {
          this.turnExportFlag = false
        }, 3000)
      })
    },

    /**
     * @description: 列表获取
     * @param {*} row
     * @return {*}
     */
    getList(fn, isExport) {
      const { statisticDate, tag } = this.listQuery
      const param = {
        statisticDate,
        tag,
        authority: this.numberPrice ? 1 : 0, // 权限： 数量+金额 1   数量 0
        isExport, // 是否导出
        functionMethod: this.functionMethodList[this.activeName]
      }
      if (this.activeName === '3') {
        param.skuGoodsType = this.listQuery.skuGoodsType
      }
      this.listLoading = !isExport
      this.exportFlag = isExport
      // isExport ? 'blob' : ''  控制是列表还是导出
      fn(param, isExport ? 'blob' : '')
        .then((res) => {
          if (isExport) {
            this.exportBlob(res)
          } else {
            if (+res.data.res_status_code === 0) {
              this.dataHandle(res.data.res_content)
            }
          }
        })
        .finally(() => {
          this.listLoading = false
          setTimeout(() => {
            this.exportFlag = false
          }, 3000)
        })
    },

    /**
     * @description:T+1库存看板列表接口
     * @param {*} row
     * @return {*}
     */
    getListT1() {
      const { inventoryTime, chainTime } = this.listQuery
      if (!inventoryTime) {
        return this.$message.warning('请输入当前日期')
      }
      if (!chainTime) {
        return this.$message.warning('请输入环比日期')
      }
      this.listLoading = true
      const { ...Query } = this.listQuery
      const PageInfo = {
        page_size: 50,
        page_no: 1,
        isInit: true,
        order_by: ''
      }
      const params = {
        docModel: 'NcAssetImpairmentStockBoard',
        queryName: 'GetNcAssetImpairmentStockBoardWarehouseT1List',
        query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(response => {
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content

          this.fieldConf = field_conf
          this.list = data_list
          this.total = total_count
          this.$nextTick(() => {
            this.$refs.table && this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.listLoading = false
      })
    },

    /**
     * @description: 数据处理 表头的展示缩起
     * @param {*}data
     * @return {*}
     */
    dataHandle(data) {
      const { field_conf, data_list } = data
      if (['1', '2'].includes(this.activeName)) {
        let list = []
        if (this.activeName === '2') {
          list = [
          // 过滤掉field_code 中包含效期和库龄的数据
            ...field_conf.field_list.filter(
              (item) => !(item.field_code.includes('效期') || item.field_code.includes('库龄') || item.field_code.includes('残次及特殊计提'))
            )
          ]
        } else if (this.activeName === '1') {
          list = [...field_conf.field_list.filter((item) => !(item.field_code.includes('上年12月')))]
        }

        // 初始数据
        this.allList = field_conf.field_list
        // 过滤数据
        this.filterList = list
        const arr = this.isExpand ? this.allList : this.filterList
        this.$nextTick(() => {
          this.$set(this.fieldConf, 'field_list', [...arr])
        })
      } else {
        this.fieldConf = field_conf
      }
      this.list = data_list
    },

    handleTabClick() {
      this.resizeTable()
    },

    /**
     * @description: 合计行处理
     * @param {*}data
     * @return {*}
     */
    cellStyle({ row, column }) {
      // 仓库名称/品牌列：查找合计行
      const status1 = row['仓库名称'] && row['仓库名称'].includes('合计')
      const status2 = row['品牌'] && row['品牌'].includes('合计')

      const ratio = row[column.property] && String(row[column.property]).replace('%', '')
      const redFlag = (column.property.includes('环比') || column.label.includes('环比')) && parseInt(ratio) > 0
      const commonStyle = 'background: #f0f9eb !important;'
      let cellStyle = ''
      if (status1) {
        cellStyle = `${commonStyle} position: sticky; bottom: 0; width: 100%; color: ${redFlag && '#F56C6C'}`
      } else if (status2) {
        cellStyle = `${commonStyle} color: ${redFlag && '#F56C6C'}`
      }
      return cellStyle
    },

    /**
     * @description: 展开缩起
     * @param {*}data
     * @return {*}
     */
    handleExpand() {
      this.listLoading = true
      this.showTable = false
      const timer = setTimeout(() => {
        const list = this.isExpand ? this.allList : this.filterList
        this.fieldConf.field_list = [...list]
        this.listLoading = false
        this.showTable = true
      }, 200)

      this.$once('hook:beforeDestroy', () => {
        clearTimeout(timer)
      })
    },

    /**
     * @description: 表头颜色处理
     * @param {*}data
     * @return {*}
     */
    headerCellClassName({ row, column, rowIndex, columnIndex }) {
      if (column.property.includes('效期')) {
        return 'red'
      } else if (column.property.includes('库龄')) {
        return 'orange'
      } else {
        return 'headerstyle2'
      }
    },

    /**
     * @description: 表格颜色处理
     * @param {*}
     * @return {*}
     */
    cellClassName({ row, column }) {
      const boldColumns = ['库存余额', '库存数量', '风险库存金额', '风险库存数量', '风险库存金额占比']
      const ratio = row[column.property] && String(row[column.property]).replace('%', '')
      const status1 = row['仓库名称'] && row['仓库名称'].includes('合计')
      const status2 = row['品牌'] && row['品牌'].includes('合计')
      if (+this.activeName !== 2) {
        if (boldColumns.includes(column.property)) {
          return 'bold'
        }
        if ((column.property.includes('环比') || column.label.includes('环比')) && parseInt(ratio) > 0) {
          return 'red94'
        }
      } else {
        if (!status1 && !status2 && column.property.includes('数量') && Number(row[column.property])) {
          return 'underline'
        }
      }
    },

    /**
     * @description: 当前行点击事件
     * @param {*} { row } 当前行数据
     * @param {*} { column } 列(表头)数据
     * @return {*}
     */
    cellClick({ row, column }) {
      const status1 = row['仓库名称'] && row['仓库名称'].includes('合计')
      const status2 = row['品牌'] && row['品牌'].includes('合计')
      const { statisticDate } = this.listQuery
      const { wdtBrandId } = row
      // 风险库存看板tab页：去除合计行和为0并且表名包含数量列，进行跳转
      if (+this.activeName === 2 && !status1 && !status2 && column.property.includes('数量') && Number(row[column.property])) {
        this.$router.push({
          path: '/finance/StockBoardBrandSku',
          query: {
            fieldCode: column.property,
            statisticDate,
            wdtBrandId,
            isFromOtherDetail: true,
            t: +new Date()
          }
        })
      }
    }
  }
}
</script>

<style lang='scss' scoped>
.orange_color, .red_color {
  width: 50px;
  height: 25px;
}

.tip {
  background: rgba(250, 205, 145, 0.203921568627451);
  font-size: 14px;
  color: #f59a23;
  padding: 5px;

  /deep/.el-icon-warning:before {
    color: #e6a23c;
  }
}

/deep/.tableStyle2.el-table th.red,
.red_color {
  background-color: #fde2e2;
}

/deep/.tableStyle2.el-table th.orange,
.orange_color {
  background-color: #faecd8;
}

/deep/.tableStyle3 .bold .cell{
  font-weight: bold;
}

/deep/.tableStyle3 .el-table__body tr.current-row>.bold .cell{
  font-weight: bold;
}

/deep/.tableStyle3.el-table--enable-row-hover .el-table__body tr:hover>.bold .cell{
  font-weight: bold;
}

/deep/.underline span{
  color: #027DB4;
  text-decoration: underline;
  cursor: pointer;
}
</style>
