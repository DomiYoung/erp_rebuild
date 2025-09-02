<template>
  <div>
    <div id="specificID" class="padding-10-container app-container">
      <div class="filter-container">
        <el-row :gutter="20" type="flex" align="middle" class="fz-14">
          <el-button class="ml_10 mr20" type="default" @click="handleBack">返回</el-button>
          <span class="pd20">年度：{{ listQuery.year }}</span>
          <span v-if="+$route.query.type === 3" class=" pd20"> 品牌 :{{
          queryParams.category === '合计' ? comQdNameBrand : queryParams.category }}</span>
          <span v-if="+$route.query.type === 4" class=" pd20">渠道 :{{
          queryParams.category === '合计' ? comQdNameChannel : queryParams.category }}</span>
          <el-col :span="16">
            <el-checkbox
              v-model="listQuery.on_year_basis"
              :true-label="1"
              :false-label="0"
              class="mr-20"
              @change="formatTb">显示同比</el-checkbox>
            <el-button
              :icon="csvFlag ? 'el-icon-loading' : 'el-icon-download'"
              :disabled="csvFlag"
              type="default"
              round
              @click="handleExport">导出</el-button>
          </el-col>
          <el-col :span="3" >
            <div class="centered-div">
              <span class="time_size" >最近更新时间:  {{ EndUpdateTime }}</span>
            </div>
          </el-col>
        </el-row>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :data="tableData"
        :span-method="objectSpanMethod"
        :cell-class-name="cellClassName"
        :height="tableHeight"
        :row-class-name="rowClassName"
        style="width: 100%;margin-bottom: 20px;"
        row-key="id"
        class="tableStyle2 bgfff"
        fit
        header-cell-class-name="headerstyle"
        border
        @row-click="handleRowClick"
        @row-contextmenu="openMenu"
        @cell-mouse-enter="handleRowHover"
        @cell-mouse-leave="handleRowLeave"
      >

        <template v-for="(item, index) in columns">

          <template v-if="index === 0">
            <el-table-column
              :label="item.title"
              :prop="item.key"
              :key="index"
              :fixed="index < 4 ? 'left' : false"
              :width="'150px'"
              align="left">
              <template slot="header" slot-scope="scope">
                <div style="padding: 0" @click="handleEditShop">
                  <span>{{ +flag == 1 ? '渠道' : '品牌' }}</span>
                  <i class="el-icon-d-arrow-right cp rotate-90"></i>

                </div>
              </template>
            </el-table-column>
          </template>
          <template v-if="index > 0 && item.title !== 'LTD达成率'">
            <el-table-column
              v-if="item.children"
              :label="item.title"
              :key="index"
              :fixed="index < 4 ? 'left' : false"
              :width="item.children.length > 1 ? item.children.length === 2 ? '200px' : '300px' : '100px'"
              align="center">
              <el-table-column
                v-for="cItem in item.children"
                :prop="cItem.key"
                :label="cItem.title"
                :key="cItem.key"
                width="100px"
                align="right">
                <template slot-scope="scope">
                  <div> <i v-if="cellRate(scope)" class="el-icon-caret-top"></i> <span>{{ formatZero(scope) }}</span>
                  </div>
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column
              v-if="!item.children"
              :label="item.title"
              :prop="item.key"
              :key="index"
              :fixed="index < 4 ? 'left' : false"
              :width="index === 1 ? '150px' : '100px'"
              align="left" />
          </template>
          <template v-else>
            <el-table-column
              v-if="item.children"
              :label="item.title"
              :key="index"
              :fixed="index < 4 ? 'left' : false"
              :width="item.children.length > 1 ? item.children.length === 2 ? '200px' : '300px' : '140px'"
              align="left">
              <template slot-scope="{column}" slot="header">
                <el-row class="sort-need-special-css">
                  <el-col :span="14">
                    <span>LTD达成率</span>
                  </el-col>
                  <el-col
                    v-if="!isOpenAlltab"
                    :span="10"
                    align="right"
                    class="special-color"
                    @click.native.stop="toggleAllTab">
                    <span>展开</span>
                    <i class="el-icon-d-arrow-right"></i>
                  </el-col>
                  <el-col
                    v-if="isOpenAlltab"
                    :span="10"
                    align="right"
                    class="special-color"
                    @click.native.stop="shrinkAllTab">
                    <i class="el-icon-d-arrow-left noRotate"></i>
                    <span>缩起</span>
                  </el-col>
                </el-row>
              </template>
              <el-table-column
                v-for="cItem in item.children"
                :prop="cItem.key"
                :label="cItem.title"
                :key="cItem.key"
                :fixed="'left'"
                :width="item.children.length > 1 ? '100px' : '140px'"
                align="right">
                <template slot-scope="scope">
                  <div> <i v-if="cellRate(scope)" class="el-icon-caret-top"></i> <span>{{ formatZero(scope) }}</span>
                  </div>
                </template>
              </el-table-column>
            </el-table-column>
          </template>

        </template>
      </el-table>
      <!-- 选择店铺或组员 -->
      <BrandCheckList
        ref="BrandCheckList"
        :type-name="typeName"
        :group-list="group_info.sales_unit_list"
        :parent-query="parentQuery"
        :func-name="funcName"
        :select-id="selectId"
        :select-name="selectName"
        :query-type="queryTtype"
        @handleUpdateList="handleUpdateList" />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-info" @click.native="toDetail()">
            <span>费用项目详情</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
  </div>
</template>

<script>
import {
  APMarketingBoardCost,
  ExportAPMarketingBoard,
  GetApBoardCacheUpdateTime
} from '@/api/brandTarget/brandSpendingStatistics'
import { parseTime } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import BrandCheckList from '../components/BrandCheckList'
import Contextmenu from '@/components/Contextmenu'
import { exportBlob } from '@/utils/index'
export default {
  name: 'SelectionTree',
  components: { Contextmenu, BrandCheckList },
  data() {
    return {
      csvFlag: false,
      activeTableRow: {},
      group_info: {
        id: 0,
        group_name: '',
        channel_list: [],
        owner: '',
        sort: '',
        remarks: '',
        grouping_type: undefined
      },
      typeName: '',
      selectName: '',
      selectId: undefined,
      funcName: undefined,
      flag: '0',
      createGroupPeopleList: [],
      parentQuery: {},
      spanObj: {},
      tableData: [],
      allData: [],
      queryParams: {},
      listQuery: {
        on_year_basis: 1,
        year: parseTime(new Date(), '{y}')
      },
      listLoading: false,
      isOpenAlltab: false,
      tableData2: [],
      filterData: [],
      selectList: [],
      otherCodeList: [],
      columns: [],
      allColumns: [],
      list: {},
      EndUpdateTime: '',
      tableHeight: 0, // 初始高度
      highlightedCategories: [],
      yellowBackgroundCategories: [],
      hoveredCategories: [],
      queryTtype: (+this.$route.query.type === 4) ? null : 998,
      currentMonth: new Date().getMonth() + 1, // 当前月
    }
  },
  computed: {
    comQdNameBrand() {
      const name = this.queryParams.brandShow
      return name || `所有品牌`
    },
    comQdNameChannel() {
      const name = this.queryParams.brandShow
      return name || `所有渠道`
    },
    formatZero() {
      return function({ row, column }) {
        const property = column.property
        if (property && row[property]) {
          if (row['project_name'] === '费率' || row['project_name'] === '去年费率') {
            if (property.includes('finishing_rate')) {
              const str = row[`${property.split('_')[0]}_budget_amount`]
              return (str === '0%' || str === '0.0%') ? '-' : row[property].replace('%', 'pts')
            }
          }
        }
        return row[property]
      }
    },

    cellRate() {
      return function({ row, column }) {
        let flag = false
        // 预算
        const num1 = row['ytd_budget_amount'].replace('%', '')
        if (Number(num1)) {
          // 进度 > 0
          if (column.property.indexOf('rate') !== -1 && row.ytd_budget_amount.indexOf('%') !== -1) {
            const num = row[column.property].replace('%', '')
            if (Number(num) > 0) {
              flag = true
            }
          }
        } else {
          return false
        }
        return flag
      }
    }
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
  created() {
    // var height = document.body.clientHeight
    // this.tableHeight = height - 350
    if (this.$route.query) {
      this.queryParams = this.$route.query
      const { code, year, brand_attribute, flag, type } = this.$route.query
      this.flag = flag
      this.listQuery.type = Number(type)
      if (+type === 4) {
        this.listQuery.group_rch_list = code || null
      } else {
        this.listQuery.brand_attribute = Number(brand_attribute)
        this.listQuery.brand_codes = code ? [code] : this.queryParams.brandShowValue.split(',')
      }

      this.listQuery.year = year
      this.init()
      this.getList()
      this.watchGroupType()
      this.getEndUpdateTime()
    }
  },
  activated() {
    // 当组件被激活时触发
    this.$refs.table.doLayout()
  },

  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 20
    },

    createRowKey(row) {
      return `${row.category}_${row.project_name}`
    },
    handleRowClick(row) {
    // 找出所有与点击行的 category 相同的行
      const category = row.category
      this.highlightedCategories = this.tableData
        .filter(r => r.category === category)
        .map(this.createRowKey)
    },
    // rowClassName({ row }) {
    //   // 如果这一行的 category 在 highlightedCategories 数组中，则返回一个自定义的类名来应用高亮样式
    //   return this.highlightedCategories.includes(this.createRowKey(row)) ? 'highlight-row' : ''
    // },

    rowClassName({ row }) {
      const rowKey = this.createRowKey(row)
      if (this.yellowBackgroundCategories.includes(rowKey)) {
        return 'yellow-background'
      } else if (this.highlightedCategories.includes(rowKey)) {
        return 'highlight-row'
      } else if (this.hoveredCategories.includes(rowKey)) {
        return 'hover-row-cell' // 这是你需要为悬停状态定义的样式类名
      }
      return ''
    },

    handleRowHover(row) {
      const category = row.category
      this.hoveredCategories = this.tableData
        .filter(r => r.category === category)
        .map(this.createRowKey)
    },

    handleRowLeave() {
      this.hoveredCategories = []
    },

    // 初始化
    init() {
      GetBaseData({
        codetypes:
            'ap_currency_brand_marketing_board,ap_brand_marketing_board,ap_channel_marketing_board'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const { ap_brand_marketing_board, ap_currency_brand_marketing_board, ap_channel_marketing_board } = response.data.res_content
          this.selectList = [...ap_brand_marketing_board, ...ap_currency_brand_marketing_board, ...ap_channel_marketing_board]
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
      * @description: 获取最后更新时间
      * @return {*}
      */
    getEndUpdateTime() {
      GetApBoardCacheUpdateTime().then(res => {
        if (res.data.res_status_code === '0') {
          this.EndUpdateTime = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    exportBlob,
    cellClassName({ row, column, rowIndex, columnIndex }) {
      let flag = false
      if (column.property.indexOf('rate') !== -1) {
        const num = row[column.property].replace('%', '')
        if (row.ytd_budget_amount.indexOf('%') !== -1) {
          const num1 = row['ytd_budget_amount'].replace('%', '')
          if (Number(num1)) {
            if (Number(num) > 0) {
              flag = true
            }
          } else {
            flag = false
          }
        } else {
          if (Number(num) > 100) {
            flag = true
          }
        }
      }

      const classes = []
      if (row.ignore_data === 1) {
        // return 'el_drag_cell '
        classes.push('el_drag_cell')
      } else {
        if (flag) {
          // return 'is_rate'
          classes.push('is_rate')
        }
      }

      if (column.property === 'category') return 'bottomStyle_right_left' // 标记合计列的下边框

      const divisor = this.listQuery.on_year_basis === 1 ? 4 : 3
      if ((rowIndex + 1) % divisor === 0) {
        classes.push('bottomStyle')
      }

      if (column.property && column.property.includes('_practical_amount')) {
        classes.push('bottomStyle_left')
      }

      return classes.join(' ')
    },

    toDetail() {
      // 处理数据
      this.routerHandle()
      const type = +this.$route.query.type
      this.$router.push({
        name: type === 3 ? 'apBrandSpendingDetail' : 'apChannelSpendingDetail',
        query: {
          t: +new Date(),
          category: this.$route.query.category,
          year: this.activeTableRow.year,
          flag: type === 3 ? '1' : '0',
          spFlag: true,
          categoryDetail: this.activeTableRow.category,
          // backUrl: type === 3 ? 'apBrandSpendingStatisticsDetail' : 'apChannelSpendingStatisticsDetail',
          brand_attribute: this.activeTableRow.brand_attribute,
          brandShow: this.queryParams.brandShow,
          brandcodeList: this.queryParams.brandcodeList,
          otherCodeList: this.otherCodeList,
          brandShowValue: this.queryParams.brandShowValue,
          code:
              this.activeTableRow.category === '合计'
                ? ''
                : this.activeTableRow.code,
          codeForBackDetail: this.$route.query.code,
          spCode: this.$route.query.spCode,
          renewal: true,
          type: type === 3 ? 5 : 6
        }
      })
    },
    routerHandle() {
      if (this.activeTableRow.category !== '合计') {
        const brandListFiltered = this.selectList.filter(v => {
          return this.activeTableRow.code.includes(v.value)
        })
        const list = brandListFiltered.map(v => ({
          name: v.name,
          value: v.value
        }))
        this.otherCodeList = JSON.stringify(list)
      }
    },
    /**
       * @description: 导出
       * @param {*} data
       * @return {*}
       */
    handleExport(data) {
      this.csvFlag = true
      const listQuery = Object.assign({}, this.listQuery)
      delete listQuery.brand_codes
      this.listQuery['brand_codes'] &&
          (listQuery['brand_code_list'] =
            this.listQuery['brand_codes'].join(','))
      listQuery.on_year_basis = Boolean(this.listQuery.on_year_basis)
      ExportAPMarketingBoard(listQuery).then((res) => {
        this.csvFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    },
    watchGroupType() {
      // 0 渠道 1 品牌 2 小组
      switch (this.flag) {
        case '1':
          this.typeName = '渠道'
          this.funcName = 'getChanneListSpending'
          this.parentQuery = { ...this.listQuery }
          this.selectId = 'value'
          this.selectName = 'name'
          break
        case '0':
          this.typeName = '品牌'
          this.funcName = 'getBrandList'
          this.parentQuery = { ...this.listQuery }
          this.selectId = 'value'
          this.selectName = 'name'
          break
        default:
          break
      }
    },
    // 选择后更新组员/店铺列表
    handleUpdateList(arr) {
      let _arr = []
      switch (this.flag) {
        case '1':
          _arr = arr.map((item) => item.value)
          this.$set(this.listQuery, 'group_rch_list', _arr.join(','))
          if (_arr) {
            this.spName = arr.map((item) => item.name).join(',')
          }
          break
        case '0':
          _arr = arr.map((item) => item.code)
          this.$set(this.listQuery, 'brand_codes', _arr)
          break
        default:
          break
      }
      this.$set(this.group_info, 'sales_unit_list', arr)
      this.getList()
    },
    handleBack() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: this.$route.query.backUrl
      })
    },
    // 选择店铺
    handleEditShop() {
      delete this.parentQuery['name']
      this.$refs.BrandCheckList.handleOpen()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    toggleAllTab() {
      this.listLoading = true
      const timer = setTimeout(() => {
        this.columns = [...this.allColumns]
        this.$refs.table.doLayout()
        this.isOpenAlltab = !this.isOpenAlltab
        this.listLoading = false
      }, 200)
      this.$once('hook:beforeDestroy', () => {
        clearTimeout(timer)
      })
    },
    shrinkAllTab() {
      this.listLoading = true
      const timer = setTimeout(() => {
        this.columns = this.filterColumns
        this.isOpenAlltab = !this.isOpenAlltab
        this.$refs.table.doLayout()
        this.listLoading = false
      }, 1000)
      this.$once('hook:beforeDestroy', () => {
        clearTimeout(timer)
      })
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      // 列合并
      const _row = this.spanObj[column.property]
        ? this.spanObj[column.property][rowIndex]
        : 0
      const _col = _row > 0 ? 1 : 0
      return {
        rowspan: _row,
        colspan: _col
      }
    },
    // 获取列表数据
    getList() {
      const listQuery = Object.assign({}, this.listQuery)
      this.listLoading = true
      delete listQuery.brand_codes
      this.listQuery['brand_codes'] &&
          (listQuery['brand_code_list'] =
            this.listQuery['brand_codes'].join(','))
      listQuery.on_year_basis = Boolean(this.listQuery.on_year_basis)
      APMarketingBoardCost(listQuery).then((response) => {
        if (response.data.res_status_code === '0') {
          const { fields, values } = response.data.res_content
          this.allColumns = fields
          if (!this.isOpenAlltab) {
            this.getFilterColumns(fields)
          } else {
            this.columns = fields
          }
          this.allData = [...values.filter((item) => item.isOverview)]
          this.formatTb()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 筛选显示同比
    filterTableData() {
      this.filterData = [...this.allData.filter((item) => item.is_on_year)]
      this.tableData = this.filterData
      this.spanObj = this.dataMethod(this.tableData, ['category'])
    },
    formatTb() {
      if (this.listQuery.on_year_basis === 0) {
        this.filterTableData()
      } else {
        this.tableData = [...this.allData]
        this.spanObj = this.dataMethod(this.tableData, ['category'])
      }
      const timer1 = setTimeout(() => {
        this.$refs.table.doLayout()
        this.listLoading = false
      }, 100)
      this.$once('hook:beforeDestroy', () => {
        clearTimeout(timer1)
      })
      // 处理显示黄色背景的数据
      this.yellowBackgroundCategories = this.getYellowBackgroundCategories(this.tableData)
    },

    getYellowBackgroundCategories(data) {
    // 通过数组索引直接获取项目名称
      const channelMarketing = data[1].project_name
      // const brandMarketing = this.listQuery.on_year_basis === 1 ? data[4].project_name : data[3].project_name

      const desiredProjectNames = [channelMarketing]

      // 过滤数据，基于获取到的项目名称
      const filteredData = data.filter(item => desiredProjectNames.includes(item.project_name))

      // 将过滤后的数据映射到所需的格式
      const result = filteredData.map(item => `${item.category}_${item.project_name}`)

      return result
    },

    // 筛选显示列
    getFilterColumns(fields) {
      this.filterColumns = [...fields.filter((item) => item.isOverview)]
      this.columns = [...this.filterColumns]
    },

    dataMethod(data, isH) {
      // 循环数据
      const [spanObj, pos] = [{}, {}]
      for (const i in data) {
        const dataI = data[i]
        // 循环数据内对象，查看有多少key
        for (const j in dataI) {
          // 如果只有一条数据时默认为1即可，无需合并
          if (+i === 0) {
            spanObj[j] = [1]
            pos[j] = 0
          } else {
            const [e, k] = [dataI, data[i - 1]]
            // 判断上一级别是否存在 ，
            // 存在当前的key是否和上级别的key是否一样
            // 判断是否有数组规定只允许那几列需要合并单元格的
            // null时无需合并
            if (
              k &&
                e[j] == k[j] &&
                (!isH || isH.length == 0 || isH.includes(j)) &&
                e[j] != null
            ) {
              // 如果上一级和当前一级相当，数组就加1 数组后面就添加一个0
              spanObj[j][pos[j]] += 1
              spanObj[j].push(0)
            } else {
              spanObj[j].push(1)
              pos[j] = i
            }
          }
        }
      }
      return spanObj
    }
  }
}
</script>

<style scoped lang="scss">
.bb {
  height: 900px;
}

.flex {
  display: flex;
  justify-content: space-around;
}

.flex-sp {
  justify-content: space-between;
}

.mr-20 {
  margin-right: 20px;
}

.special-color {
  color: #2e8ff4;
  cursor: pointer;
}

/deep/ .aaaa1a {
  background-size: 0 100%, 100% 1px !important;
}

/deep/ .el-table {
  .cell {
    height: 20px !important;
  }

  .is_rate {
    color: red;
  }
}
// /deep/ .el-table thead.is-group th.el-table__cell{
//   background-color: #fff !important
// }

/deep/ {
  .cell {
    .sort-need-special-css {
      text-align: center;
    }

    position: relative;
  }

  .el-table__row:hover .formal.el-button {
    opacity: 1;
  }

  .el-dialog__body {
    padding: 10px 30px;
  }

  .expand {
    vertical-align: middle;
    margin-right: 2px;
  }

  .is_expand {
    transform: scale(1.2);
  }
}

.rotate-90 {
  transform: rotate(90deg);
}

.fz-14 {
  font-size: 14px;
}

.pd20 {
  padding-right: 20px;
}

.mr20 {
  margin-right: 20px;
}

.time_size{
  font-size: 12px
}

.centered-div {
    display: flex;
    align-items: center;
    height: 100%;  /* Ensure it takes full height of its container */
}

::v-deep .bottomStyle {
      border-bottom:1px solid #ddd !important;

}

::v-deep .tableStyle2 .el-table__header-wrapper{
    border-bottom: 1px solid #ddd !important

}

::v-deep .bottomStyle_left{
      border-left: 1px solid #ddd !important;
}

::v-deep .bottomStyle_right_left{
     border-right: 1px solid #ddd !important;
     border-bottom: 1px solid #ddd !important
}

::v-deep .tableStyle2 .highlight-row {
      background-color: #b8cfce !important; /* 用您喜欢的颜色替换 */
    }

      ::v-deep .tableStyle2 .yellow-background {
       background-color: #FDF6EC !important /* 用您喜欢的颜色替换 */
    }

::v-deep .el-table__body tr.hover-row.highlight-row > td.el-table__cell {
    background-color: #b8cfce !important;
}

::v-deep .el-table__body tr.hover-row.yellow-background > td.el-table__cell {
    background-color: #FDF6EC !important;
}

::v-deep .el-table--border .el-table__cell:first-child .cell{
  padding-left: 5px !important
}

::v-deep .tableStyle2 .hover-row-cell {
      background-color: #EBF1F1 !important; /* 这只是一个示例，你可以自定义颜色 */

    }

#specificID {
    background-color: #ffffff !important;
}

</style>
