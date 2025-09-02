<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-08-16 15:11:59
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-01-15 13:40:13
 * @FilePath: \oak\src\views\brandTarget\apSpendingStatisticsList\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE,
-->
<template>
  <div>
    <div id="specificID" class="padding-10-container app-container">
      <div class="pb-10">
        <el-row class="flex_search">
          <el-col :span="21" >
            <el-date-picker :clearable="false" v-model="listQuery.year" class="filter-item" style="width:180px;" type="year" value-format="yyyy" placeholder="请选择年" />
            <el-select v-model="listQuery.brand_attribute" clearable filterable placeholder="品牌类型" style="width:100px;" class="filter-item" @change="brandHandle">
              <el-option v-for="item in brandTypeList" :key="item.value_int" :label="item.name" :value="item.value_int"/>
            </el-select>
            <el-select v-model="listQuery.brand_codes" clearable multiple filterable placeholder="请选择品牌（可多选）" collapse-tags style="width:220px;" class="filter-item">
              <el-option v-for="item in brandList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-checkbox v-model="listQuery.on_year_basis" :true-label="1" :false-label="0" @change="formatTb">显示同比</el-checkbox>
            <el-button class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
            <el-button :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" class="filter-item" type="default" round @click="handleExport">导出</el-button>
          </el-col>
          <el-col :span="3" class="centered-col">
            <div class="filter-item centered-div">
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
        style="width: 100%;"
        row-key="id"
        class="tableStyle2 bgfff"
        border
        fit
        header-cell-class-name="headerstyle"
        @row-click="handleRowClick"
        @row-contextmenu="openMenu"
        @cell-mouse-enter="handleRowHover"
        @cell-mouse-leave="handleRowLeave"
      >
        <template v-for="(item, index) in columns">
          <template v-if="item.title!=='LTD达成率'">
            <el-table-column v-if="item.children" :label="item.title" :key="index" :fixed="index<4?'left':false" :width="item.children.length>1?item.children.length===2?'200px':'300px':'100px'" align="center">
              <el-table-column v-for="cItem in item.children" :prop="cItem.key" :label="cItem.title" :key="cItem.key" width="100px" align="right" >
                <template slot-scope="scope">
                  <div> <i v-if="cellRate(scope)" class="el-icon-caret-top" ></i>  <span>{{ formatZero(scope) }}</span></div>
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column v-if="!item.children" :label="item.title" :prop="item.key" :key="index" :fixed="index<4?'left':false" :width="index<2?'130px':'100px'" align="left"/>
          </template>
          <template v-else>
            <el-table-column v-if="item.children" :label="item.title" :key="index" :fixed="index<4?'left':false" :width="item.children.length>1?item.children.length===2?'200px':'300px':'140px'" align="left">
              <template slot-scope="{column}" slot="header">
                <el-row class="sort-need-special-css">
                  <el-col :span="14">
                    <span>LTD达成率</span>
                  </el-col>
                  <el-col v-if="!isOpenAlltab" :span="10" align="right" class="special-color" @click.native.stop="toggleAllTab">
                    <span>展开</span>
                    <i class="el-icon-d-arrow-right"></i>
                  </el-col>
                  <el-col v-if="isOpenAlltab" :span="10" align="right" class="special-color" @click.native.stop="shrinkAllTab">
                    <i class="el-icon-d-arrow-left noRotate"></i>
                    <span>缩起</span>
                  </el-col>
                </el-row>
              </template>
              <el-table-column v-for="cItem in item.children" :prop="cItem.key" :label="cItem.title" :key="cItem.key" :fixed="'left'" :width="item.children.length>1?'100px':'140px'" align="right" >
                <template slot-scope="scope">
                  <div><i v-if="cellRate(scope)" class="el-icon-caret-top" ></i>  <span>{{ formatZero(scope) }}</span></div>
                </template>
              </el-table-column>
            </el-table-column>
          </template>
        </template>
      </el-table>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-info" @click.native="toDetail(0)">
            <span>分渠道统计</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-info" @click.native="toDetail(1)">
            <span>费用项目详情</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
  </div>
</template>

<script>
import { APMarketingBoardCost, ExportAPMarketingBoard, GetApBoardCacheUpdateTime } from '@/api/brandTarget/brandSpendingStatistics'
import { parseTime } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import Contextmenu from '@/components/Contextmenu'
import { exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'
export default {
  name: 'ApSpendingStatisticsList',
  components: { Contextmenu },
  data() {
    return {
      activeTableRow: {},
      spanObj: {},
      tableData: [],
      allData: [],
      listQuery: {
        type: 1,
        on_year_basis: 1,
        brand_attribute: 1,
        year: parseTime(new Date(), '{y}')
      },
      csvFlag: false,
      listLoading: false,
      isOpenAlltab: false,
      filterData: [],
      brandList: [],
      columns: [],
      allColumns: [],
      list: {},
      objBrand: {
        '1': 'ap_brand_marketing_board',
        '2': 'ap_currency_brand_marketing_board'
      },
      brandTypeList: [],
      brandcodeList: [],
      brandShow: '',
      brandShowValue: '',
      brandcodeList_sum: [],
      EndUpdateTime: '',
      tableHeight: 0, // 初始高度
      highlightedCategories: [],
      yellowBackgroundCategories: [],
      hoveredCategories: [],
      currentMonth: new Date().getMonth() + 1 // 当前月
    }
  },
  computed: {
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
  watch: {
    // 'listQuery.brand_attribute': function(newVal, oldVal) {
    //   if (newVal) {
    //     this.listQuery.brand_codes = []
    //     this.getBrandList()
    //   }
    // },
    monthlyRange: function(newVal, oldVal) {
      this.$set(this.anailyParams, 'start_count_date', newVal[0])
      this.$set(this.anailyParams, 'finish_count_date', newVal[1])
    },
    finishPercent: function(newVal, oldVal) {
      this.finishPercentFill(parseInt(newVal * 100) + '%')
    }
  },
  created() {
    this.initInfo()
    this.getEndUpdateTime()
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
  activated() {
    // 当组件被激活时触发
    this.$refs.table.doLayout()
  },
  methods: {
    exportBlob,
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

      const divisor = this.listQuery.on_year_basis === 1 ? 7 : 5
      if ((rowIndex + 1) % divisor === 0) {
        classes.push('bottomStyle')
      }

      if (column.property && column.property.includes('_practical_amount')) {
        classes.push('bottomStyle_left')
      }

      return classes.join(' ')
    },

    initInfo() {
      GetBaseDataByCodetype({ codetype: 'BcstGoodsSalesStatisticBrandType' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.brandTypeList = Object.freeze(response.data.res_content)
          // 处理详情显示数据
          if (this.listQuery.brand_codes.length === 0) {
            // 处理详情回显的数据
            const item = this.brandTypeList.find(v => v.value_int === this.listQuery.brand_attribute)
            this.brandShow = item ? item.name : null
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getBrandList()
      this.getList()
    },
    GetBaseData() {
      GetBaseData({
        codetypes:
          'ap_currency_brand_marketing_board,ap_brand_marketing_board'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const { ap_brand_marketing_board, ap_currency_brand_marketing_board } = response.data.res_content
          this.brandList = [...ap_brand_marketing_board, ...ap_currency_brand_marketing_board]
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getBrandList() {
      GetBaseDataByCodetype({ codetype: this.objBrand[this.listQuery.brand_attribute] }).then(response => {
        if (response.data.res_status_code === '0') {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
      (listQuery['brand_code_list'] = this.listQuery['brand_codes'].join(','))
      listQuery.on_year_basis = Boolean(this.listQuery.on_year_basis)
      listQuery.brand_attribute = listQuery.brand_attribute ? listQuery.brand_attribute : 0
      ExportAPMarketingBoard(
        listQuery
      ).then(res => {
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
    toDetail(type) {
      if (this.activeTableRow.category !== '合计') {
        const brandListFiltered = this.brandList.filter(v => {
          return this.activeTableRow.code.includes(v.value)
        })
        const list = brandListFiltered.map(v => ({
          name: v.name,
          value: v.value
        }))
        this.brandShowValue = brandListFiltered.map(v => v.value).join(',')
        this.brandcodeList = JSON.stringify(list)
      }
      this.$router.push({
        name: type === 0 ? 'apBrandSpendingStatisticsDetail' : 'apBrandSpendingDetail',
        query: {
          t: +new Date(),
          category: this.activeTableRow.category,
          year: this.activeTableRow.year,
          flag: '1',
          spFlag: type === 1,
          spCategory: '合计',
          fromList: true,
          backUrl: 'apBrandSpendingStatisticsList',
          brand_attribute: this.activeTableRow.brand_attribute,
          codeForBackDetail: this.activeTableRow.category === '合计' ? '' : this.activeTableRow.code,
          brandShow: this.brandShow,
          brandShowValue: this.brandShowValue,
          brandcodeList: this.activeTableRow.category === '合计' ? this.brandcodeList_sum : this.brandcodeList,
          code: this.activeTableRow.category === '合计' ? '' : this.activeTableRow.code,
          renewal: true,
          type: type === 0 ? 3 : 5
        }
      })
    },
    handleFilter() {
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    toggleAllTab() {
      this.listLoading = true
      const timer = setTimeout(() => {
        this.columns = [...this.allColumns]
        this.isOpenAlltab = !this.isOpenAlltab
        this.$refs.table.doLayout()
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
      }, 600)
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
    // 商品类型下拉修改
    brandHandle(val) {
      this.listQuery.brand_codes = []
      val ? this.getBrandList() : this.GetBaseData()
    },
    // 获取列表数据
    getList() {
      this.highlightedCategories = []
      this.brandShowValue = ''
      this.brandShow = ''
      this.brandcodeList_sum = []
      this.brandcodeList = []
      const listQuery = Object.assign({}, this.listQuery)
      delete listQuery.brand_codes
      this.listQuery['brand_codes'] &&
      (listQuery['brand_code_list'] = this.listQuery['brand_codes'].join(','))
      this.listLoading = true
      listQuery.on_year_basis = Boolean(this.listQuery.on_year_basis)
      listQuery.brand_attribute = listQuery.brand_attribute ? listQuery.brand_attribute : 0
      APMarketingBoardCost(listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          const { fields, values } = response.data.res_content
          this.allColumns = fields
          if (!this.isOpenAlltab) {
            this.getFilterColumns(fields)
          } else {
            this.columns = fields
          }
          this.allData = [...values.filter(item => item.isOverview)]
          this.formatTb()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    formatTb() {
      if (this.listQuery.on_year_basis === 0) {
        this.filterTableData()
      } else {
        this.tableData = [...this.allData]
        this.spanObj = this.dataMethod(this.tableData, [
          'category'
        ])
      }
      const timer1 = setTimeout(() => {
        this.$refs.table.doLayout()
        this.listLoading = false
      }, 100)
      this.$once('hook:beforeDestroy', () => {
        clearTimeout(timer1)
      })
      // 处理详情显示数据
      if (this.listQuery.brand_codes.length === 0) {
        // 处理详情回显的数据
        const item = this.brandTypeList.find(v => v.value_int === this.listQuery.brand_attribute)
        this.brandShow = item ? item.name : null
      } else {
        const brandListFiltered = this.brandList.filter(v => {
          return this.listQuery.brand_codes.includes(v.value)
        })
        const list = brandListFiltered.map(v => ({
          name: v.name,
          value: v.value
        }))
        this.brandcodeList_sum = JSON.stringify(list)
        this.brandShow = brandListFiltered.map(v => v.name).join(',')
        this.brandShowValue = brandListFiltered.map(v => v.value).join(',')
      }
      // 处理显示黄色背景的数据
      this.yellowBackgroundCategories = this.getYellowBackgroundCategories(this.tableData)
    },

    getYellowBackgroundCategories(data) {
    // 通过数组索引直接获取项目名称
      const channelMarketing = data[1].project_name
      const brandMarketing = this.listQuery.on_year_basis === 1 ? data[4].project_name : data[3].project_name

      const desiredProjectNames = [channelMarketing, brandMarketing]

      // 过滤数据，基于获取到的项目名称
      const filteredData = data.filter(item => desiredProjectNames.includes(item.project_name))

      // 将过滤后的数据映射到所需的格式
      const result = filteredData.map(item => `${item.category}_${item.project_name}`)

      return result
    },

    // 筛选显示同比
    filterTableData() {
      this.filterData = [...this.allData.filter(item => item.is_on_year)]
      this.tableData = this.filterData
      this.spanObj = this.dataMethod(this.tableData, [
        'category'
      ])
    },
    // 筛选显示列
    getFilterColumns(fields) {
      this.filterColumns = [...fields.filter(item => item.isOverview)]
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

<style scoped lang="scss" >
.flex{
  display:flex;
      justify-content: space-around;
}

.special-color{
 color: #2e8ff4;
 cursor:pointer
}

/deep/ .el-table {
.cell{
  height:20px!important;
}
.is_rate{
  color:red
}
}

// 表头的白色
// /deep/ .el-table thead.is-group th.el-table__cell{
//   background-color: #fff !important
// }

/deep/{
 .cell{
   .sort-need-special-css{
    text-align: center;
}
    position: relative;
  }
  .el-table__row:hover .formal.el-button{
    opacity: 1;
  }
  .el-dialog__body{
    padding: 10px 30px;
  }
  .expand{
    vertical-align: middle;
    margin-right: 2px;
  }
  .is_expand{
    transform: scale(1.2);
  }
}

.flex_search{
  display: flex;
  justify-content: space-between;
}

.time_size{
  font-size: 12px
}

.centered-div {
    display: flex;
    align-items: center;
    height: 100%;  /* Ensure it takes full height of its container */
}

.centered-col {
    display: flex;
    align-items: center;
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
