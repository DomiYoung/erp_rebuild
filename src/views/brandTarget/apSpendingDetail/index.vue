<template>
  <div>
    <div id="specificID" class="padding-10-container app-container detail-table-container">
      <div class="filter-container">
        <el-row :gutter="20" type="flex" align="middle" class="fz-14">
          <el-button class="ml_10 mr20" type="default" @click="handleBack">返回</el-button>
          <span class=" pd20">年度：{{ listQuery.year }}</span>
          <span class=" pd20">品牌 : {{ spBrandName? spBrandName:comQdNameBrand }} <i class="el-icon-refresh curPt" @click="handleEditShop('0')"></i></span>
          <span class=" pd20"> 渠道  :  {{ spName? spName:comQdNameChannel }} <i class="el-icon-refresh curPt" @click="handleEditShop('1')"></i> </span>

          <el-col :span="14">
            <el-switch
              v-model="isExpand"
              class="switch"
              active-text="展开"
              inactive-text="折叠"
              @change="handleExpand"
            />
            <el-checkbox v-model="listQuery.budget" :true-label="1" :false-label="0" @change="showListHandle">显示预算及费率</el-checkbox>
            <el-checkbox v-model="listQuery.synchronism" :true-label="1" :false-label="0" @change="showListHandle">显示同期及费率</el-checkbox>
            <el-button :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" class="filter-item ml_10" type="default" round @click="handleExport">导出</el-button>
            <el-popover
              placement="bottom-start"
              title="更新频次："
              width="400"
              class="ml_10"
              trigger="click">
              <el-row v-for="(item) in baseInfo.ap_data_update_rate" :gutter="8" :key="item.value" class="pd5_0">
                <el-col :span="6" class="gray">{{ item.value }}</el-col>
                <el-col :span="18">{{ item.name }}</el-col>
              </el-row>
              <i slot="reference" class="el-icon-info cp fz-ll color7f"></i>
            </el-popover>
          </el-col>
          <el-col :span="3" >
            <div class="centered-div">
              <span class="time_size" >最近更新时间:  {{ EndUpdateTime }}</span>
            </div>
          </el-col>
        </el-row>
      </div>

      <div v-loading="!showTable" :style="{height:windowHeight + 'px'}" class="loading-div">
        <el-table
          v-loading="listLoading"
          v-if="showTable"
          ref="apDetailtable"
          :data="tableData"
          :tree-props="{children: 'children'}"
          :default-expand-all="isExpand"
          :cell-class-name="cellClassName"
          :height="tableHeight"
          row-key="index"
          style="width: 100%;"
          border
          class="tableStyle2 bgfff"
          fit
          stripe
          highlight-current-row
          header-cell-class-name="headerstyle"
        >
          <template v-for="(item, index) in columnsTable">
            <template v-if="item.title!=='LTD达成率'">
              <el-table-column v-if="item.children" :label="item.title" :key="index" :width="columnWidth" :fixed="item.title==='YTD达成率'?'left':false" align="center">
                <el-table-column v-for="cItem in item.children" :prop="cItem.key" :label="cItem.title" :key="cItem.key" :width="cItemWidth(cItem.key)" align="right" >
                  <template slot-scope="scope">
                    <div> <i v-if="cellRate(scope)" class="el-icon-caret-top" ></i>  <span>{{ formatZero(scope) }}</span>
                  </div></template>
                </el-table-column>
              </el-table-column>
              <el-table-column v-else :label="item.title" :prop="item.key" :key="index" :width="index==0?'220px':'100px'" align="left" fixed />
            </template>
            <template v-else>
              <el-table-column v-if="item.children" :label="item.title" :key="index" :width="columnWidth" fixed align="left">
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
                <el-table-column v-for="cItem in item.children" :prop="cItem.key" :label="cItem.title" :key="cItem.key" :width="cItemWidth(cItem.key)" fixed align="right" >
                  <template slot-scope="scope">
                    <div> <i v-if="cellRate(scope)" class="el-icon-caret-top" ></i>  <span>{{ formatZero(scope) }}</span>
                  </div></template>
                </el-table-column>
              </el-table-column>
            </template>

          </template>
        </el-table>

      </div>
      <!-- 选择店铺或组员 -->
      <BrandCheckList ref="BrandCheckList" :type-name="typeName" :group-list="group_info.sales_unit_list" :parent-query="parentQuery" :func-name="funcName" :select-id="selectId" :select-name="selectName" :query-type="queryType" @handleUpdateList="handleUpdateList"/>
    </div>
  </div>
</template>

<script>
import { GetCostDetailBody, ExportAPMarketingBoard, GetApBoardCacheUpdateTime } from '@/api/brandTarget/brandSpendingStatistics'
import { parseTime, deepClone } from '@/utils/index'
import BrandCheckList from '../components/BrandCheckList'
import waves from '@/directive/waves' // Waves directive
import { exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'

export default {
  name: 'ApSpendingDetail',
  components: { BrandCheckList },
  directives: { waves },
  data() {
    return {
      csvFlag: false,
      activeTableRow: {},
      spName: null,
      spBrandName: null,
      isExpand: true,
      group_info: {
        id: 0,
        group_name: '',
        channel_list: [],
        owner: '',
        sort: '',
        remarks: '',
        grouping_type: undefined
      },
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      showTable: true,
      queryType: null,
      typeName: '',
      selectName: '',
      selectId: '',
      funcName: '',
      flag: '0',
      createGroupPeopleList: [],
      parentQuery: {},
      spanObj: {},
      tableData: [],
      allData: [],
      queryParams: {},
      listQuery: {
        // on_year_basis: 1,
        year: parseTime(new Date(), '{y}')
      },
      listLoading: false,
      isOpenAlltab: false,
      tableData2: [],
      filterData: [],
      brandList: [],
      ChanneListSpendingList: [],
      columns: [],
      allColumns: [],
      originalColumns: [],
      filterOriginalColumns: [],
      list: {},
      group_name: '',
      budget: 0,
      synchronism: 0,
      columnsTable: [],
      baseInfo: {},
      EndUpdateTime: '',
      tableHeight: 0, // 初始高度
      currentMonth: new Date().getMonth() + 1, // 当前月
    }
  },
  computed: {
    comQdNameBrand() {
      if (this.fromList) {
        if (+this.$route.query.type === 6) {
          return `所有品牌`
        } else {
          if (this.queryParams.category === '合计') {
            const name = this.queryParams.brandShow
            return name || `所有品牌`
          } else {
            return this.queryParams.category
          }
        }
      } else {
        if (+this.$route.query.type === 6) {
          return this.$route.query.categoryDetail === '合计' ? '所有品牌' : this.$route.query.categoryDetail
        } else {
          if (this.queryParams.category === '合计') {
            const name = this.queryParams.brandShow
            return name || `所有品牌`
          } else {
            return this.queryParams.category
          }
        }
      }
    },
    comQdNameChannel() {
      if (this.fromList) {
        if (+this.$route.query.type === 5) {
          return `所有渠道`
        } else {
          if (this.queryParams.category === '合计') {
            const name = this.queryParams.brandShow
            return name || `所有渠道`
          } else {
            return this.queryParams.category
          }
        }
      } else {
        if (+this.$route.query.type === 5) {
          return this.$route.query.categoryDetail === '合计' ? '所有渠道' : this.$route.query.categoryDetail
        } else {
          if (this.queryParams.category === '合计') {
            const name = this.queryParams.brandShow
            return name || `所有渠道`
          } else {
            return this.queryParams.category
          }
        }
      }
    },
    columnWidth() {
      let childrenLengths = 0
      this.columnsTable.forEach(column => {
        if (Array.isArray(column.children)) {
          childrenLengths = column.children.length
        }
      })
      return Math.ceil(childrenLengths / 2) * 100 + Math.floor(childrenLengths / 2) * 80
    },
    cItemWidth() {
      return function(value) {
        if (value.includes('_cost_rate')) {
          return '80px'
        }
        return '100px'
      }
    },
    cellRate() {
      return function({ row, column }) {
        const property = column.property

        return property.includes('vs_rate') && row[property] &&
        row[property].replace(/%|pts/g, '') > 0
      }
    },

    formatZero() {
      return function({ row, column }) {
        const property = column.property
        if (property && row[property]) {
          const rateStr = row[property]
          const rate = parseFloat(rateStr.replace(/%|pts/g, ''))
          if (rate === 0) {
          // 销售目标整行数据，当为0时显示'-'
            if (row.level_name === '销售目标') {
              return '-'
            }
            // vs预算(费率)整列数据，当为0时显示'-'
            else if (property.includes('vs_rate')) {
              const str = row[`${property.split('_')[0]}_budget_amount`]
              return str === '0' ? '-' : '0.0pts'
            }
          }
          return row[property]
        }
      }
    }
  },
  watch: {
    columns: {
      handler(newValue, oldValue) {
        if (newValue && newValue.length > 0) {
          this.showListHandle()
        }
      },
      deep: true,
      immediate: true
    }
  },
  activated() {
    // 当组件被激活时触发
    console.log('Component is activated!')
    this.showTable && this.$refs.apDetailtable.doLayout()
  },
  created() {
    // var height = document.body.clientHeight
    // this.tableHeight = height - 350
    if (this.$route.query) {
      this.queryParams = this.$route.query

      const { code, year, brand_attribute, flag, type, spCode, spCategory, spFlag, fromList, categoryDetail, brandcodeList, brandShowValue } = this.$route.query
      this.flag = flag
      this.spCode = spCode
      this.spCategory = spCategory
      this.spFlag = spFlag
      this.fromList = fromList
      this.categoryDetail = categoryDetail
      this.listQuery.type = Number(type)
      if (this.fromList) {
        if (+type === 6) {
          this.listQuery.group_rch_list = code !== '合计' ? code : null
          this.ChanneListSpendingList = brandcodeList && brandcodeList.length > 0 ? JSON.parse(brandcodeList) : []
        } else {
          this.listQuery.brand_attribute = Number(brand_attribute)
          this.listQuery.brand_codes = code ? [code] : brandShowValue.split(',')
          this.brandList = brandcodeList && brandcodeList.length > 0 ? JSON.parse(brandcodeList) : []
        }
      } else {
        if (+type === 6) {
          this.listQuery.group_rch_list = this.$route.query.codeForBackDetail !== '合计' ? this.$route.query.codeForBackDetail : brandShowValue.split(',')
          this.listQuery.brand_attribute = Number(brand_attribute)
          this.listQuery.brand_codes = code ? [code] : ''
          this.ChanneListSpendingList = brandcodeList && brandcodeList.length > 0 ? JSON.parse(brandcodeList) : []
          this.brandList = this.queryParams.otherCodeList && this.queryParams.otherCodeList.length > 0 ? JSON.parse(this.queryParams.otherCodeList) : []
        } else {
          this.listQuery.brand_attribute = Number(brand_attribute)
          this.listQuery.brand_codes = this.$route.query.codeForBackDetail ? [this.$route.query.codeForBackDetail] : brandShowValue.split(',')
          this.listQuery.group_rch_list = code
          this.brandList = brandcodeList && brandcodeList.length > 0 ? JSON.parse(brandcodeList) : []
          this.ChanneListSpendingList = this.queryParams.otherCodeList && this.queryParams.otherCodeList.length > 0 ? JSON.parse(this.queryParams.otherCodeList) : []
        }
      }

      this.listQuery.year = year
      this.getList()
      this.getInfo()
      this.getEndUpdateTime()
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
  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const offsetTop = this.$el.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 80
    },
    deepClone,
    getInfo() {
      GetBaseData({
        codetypes:
          'ap_data_update_rate'
      }).then(response => {
        if (response.data.res_status_code === '0') {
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

    // 是否展开table(展开与折叠切换)
    handleExpand() {
      this.$nextTick(() => {
        this.forArr(this.tableData, this.isExpand)
      })
    },
    // 遍历
    forArr(arr, isExpand) {
      arr.forEach(i => {
        this.$refs.apDetailtable.toggleRowExpansion(i, isExpand)
        if (i.children) {
          this.forArr(i.children, isExpand)
        }
      })
    },
    // cellClassName({ row, column }) {
    //   const property = column.property
    //   const hasRateProperty = property && property.includes('vs_rate') && row[property]
    //   const defaultCellClass = row.ignore_data === 1 ? 'el_drag_cell' : ''

    //   if (!hasRateProperty) {
    //     return defaultCellClass
    //   }

    //   if (row[property].replace(/pts/g, '') > 0) {
    //     return ' is_rate'
    //   }

    //   return defaultCellClass
    // },

    cellClassName({ row, column }) {
      const classes = [] // Initialize an empty array to hold the class names

      const property = column.property
      const hasRateProperty = property && property.includes('vs_rate') && row[property]

      // Add the 'el_drag_cell' class if necessary
      if (row.ignore_data === 1) {
        classes.push('el_drag_cell')
      }

      // Add the 'is_rate' class if necessary
      if (hasRateProperty && row[property].replace(/pts/g, '') > 0) {
        classes.push('is_rate')
      }

      // Add the 'bottomStyle_left' class if necessary
      if (column.property && column.property.includes('_practical_amount')) {
        classes.push('bottomStyle_left')
      }

      // Convert the array of class names to a space-separated string and return it
      return classes.join(' ')
    },

    exportBlob,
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
      // listQuery.on_year_basis = Boolean(this.listQuery.on_year_basis)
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
    // 选择后更新组员/店铺列表
    handleUpdateList(arr) {
      let _arr = []
      switch (this.funcName) {
        case 'getChanneListSpending':
          _arr = arr.map(item => item.value)
          this.ChanneListSpendingList = arr
          this.$set(this.listQuery, 'group_rch_list', _arr.join(','))
          if (_arr) {
            this.spName = arr.map(item => item.name).join(',')
          }
          break
        case 'getBrandList':
          _arr = arr.map(item => item.value)
          this.$set(this.listQuery, 'brand_codes', _arr)
          this.brandList = arr
          if (_arr) {
            this.spBrandName = arr.map(item => item.name).join(',')
          }
          break
        default:
          break
      }
      this.getList()
    },
    handleBack() {
      // this.$store.dispatch('delView', this.$route)
      if (!this.fromList) {
        this.$router.push({
          name: +this.$route.query.type === 6 ? 'apChannelSpendingStatisticsDetail' : 'apBrandSpendingStatisticsDetail',
          query: {
            t: +new Date(),
            category: this.$route.query.category,
            year: this.$route.query.year,
            flag: +this.$route.query.type === 5 ? '1' : '0',
            code: this.$route.query.codeForBackDetail,
            renewal: true,
            brand_attribute: this.$route.query.brand_attribute,
            backUrl: +this.$route.query.type === 6 ? 'apChannelSpendingStatisticsList' : 'apBrandSpendingStatisticsList',
            type: +this.$route.query.type === 6 ? 4 : 3
          }
        })
      } else {
        this.$router.push({
          name: +this.$route.query.type === 6 ? 'apChannelSpendingStatisticsList' : 'apBrandSpendingStatisticsList'
        })
      }
    },
    // 选择店铺
    handleEditShop(type) {
      if (type === '0') {
        this.typeName = '品牌'
        this.funcName = 'getBrandList'
        this.queryType = null
        this.$set(this.group_info, 'sales_unit_list', this.brandList)
      } else {
        this.typeName = '渠道'
        this.funcName = 'getChanneListSpending'
        this.queryType = 998
        this.$set(this.group_info, 'sales_unit_list', this.ChanneListSpendingList)
      }
      this.parentQuery = { ...this.listQuery }
      this.selectId = 'value'
      this.selectName = 'name'
      delete this.parentQuery['name']
      this.$nextTick(() => {
        this.$refs.BrandCheckList.handleOpen()
      })
    },

    showListHandle() {
      const filterItems = (item, keys) => {
        if (item.children) {
          item.children = item.children.filter(obj => {
            return !keys.some(key => obj.key.includes(key))
          })
        }
      }

      const keysMap = {
        budget: ['_last_practical_amount', '_last_practical_cost_rate'],
        synchronism: ['_budget_cost_rate', '_budget_amount'],
        other: ['_budget_cost_rate', '_budget_amount', '_last_practical_amount', '_last_practical_cost_rate']
      }

      const list = this.isOpenAlltab ? deepClone(this.allColumns) : deepClone(this.filterColumns)
      this.showTable = false
      this.listLoading = true

      let keys = []
      if (this.listQuery.budget && this.listQuery.synchronism) {
        this.columnsTHandle(list)
        return
      }
      if (this.listQuery.budget) {
        keys = keysMap.budget
      } else if (this.listQuery.synchronism) {
        keys = keysMap.synchronism
      } else {
        keys = keysMap.other
      }

      list.forEach(item => filterItems(item, keys))
      this.columnsTHandle(list)
    },

    // 复制
    columnsTHandle(list) {
      const timer = setTimeout(() => {
        this.columnsTable = [...list]
        this.listLoading = false
        this.showTable = true
      }, 200)

      this.$once('hook:beforeDestroy', () => {
        clearTimeout(timer)
      })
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
        this.listLoading = false
      }, 800)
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
      this.showTable = false
      const listQuery = Object.assign({}, this.listQuery)
      this.listLoading = true
      delete listQuery.brand_codes
      this.listQuery['brand_codes'] &&
      (listQuery['brand_code_list'] = this.listQuery['brand_codes'].join(','))

      GetCostDetailBody(listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          const { fields, values } = response.data.res_content
          this.allColumns = fields
          if (!this.isOpenAlltab) {
            this.getFilterColumns(fields)
          } else {
            this.columns = fields
          }
          this.allData = [...values]

          this.allData.forEach((item, index) => {
            if (item.children === null) {
              delete item.children
            }
            item.aId = index
          })
          this.allData = this.allData.map(item => {
            if (item.ignore_data === 1) {
              const obj = { project_name: item.project_name, aId: item.aId, ignore_data: 1 }
              return obj
            } else {
              return item
            }
          })
          this.formatTb()
          this.showTable = true
        } else {
          this.listLoading = false
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    formatTb() {
      this.tableData = [...this.allData]
      // this.handleExpand()
      const timer1 = setTimeout(() => {
        this.listLoading = false
      }, 100)
      this.$once('hook:beforeDestroy', () => {
        clearTimeout(timer1)
      })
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

<style scoped lang="scss">
.bb{
  height:900px
}
.flex{
  display:flex;
      justify-content: space-around;
}
.flex-sp{
   justify-content: space-between;
}
.curPt{
  cursor:pointer;
  color: #4d939f;
}
.special-color{
 color: #2e8ff4;
 cursor:pointer
}
/deep/ .el_drag_cell{
      font-weight: bold;
    font-size: 17px;
}
/deep/ .aaaa1a{
      background-size: 0 100%,100% 1px !important;
}
/deep/ .el-table {
.cell{
  height:20px!important;
}
.is_rate{
  color:red
}
}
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
.rotate-90 {
  transform: rotate(90deg);
}
.pd20{
  padding-right: 20px;
}
.mr20{
  margin-right: 20px
}
.fz-14{
  font-size:14px
}
.switch {
  /deep/ .el-switch__label.is-active {
    color: #4d939f;
}

  /deep/ .el-switch__label  {
      color: #303133;
  }
}

.gray {
  color: #8f8f8f
}
.loading-div {
  height: 500px !important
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
      border-bottom:1px solid #d7d7d7 !important;

}

::v-deep .tableStyle2 .el-table__header-wrapper{
     border-bottom: 1px solid #d7d7d7;

}

::v-deep .bottomStyle_left{
     border-left: 1px solid #d7d7d7 !important;
}

::v-deep .bottomStyle_right_left{
     border-right: 1px solid #d7d7d7 !important;
     border-bottom: 1px solid #d7d7d7 !important
}

#specificID {
    background-color: #ffffff !important;
}

</style>
