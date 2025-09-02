<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-11 16:44:57
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-01-05 10:33:03
-->
<template>
  <!-- 品牌达成统计 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim :clearable="false" v-model="listQuery.year" class="filter-item" style="width:180px;" type="year" value-format="yyyy" placeholder="请选择年" @change="changeYearDate"/>
      <el-select v-trim v-model="listQuery.brand_codes" clearable multiple filterable placeholder="请选择品牌（可多选）" collapse-tags style="width:180px;" class="filter-item">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.group_name" :value="item.brand_code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.brand_type" clearable filterable placeholder="品牌类型" style="width:100px;" class="filter-item">
        <el-option v-for="item in brandTypeList" :key="item.value_int" :label="item.name" :value="item.value_int"/>
      </el-select>
      <el-checkbox v-model="listQuery.is_show_yoy" :true-label="1" :false-label="0">显示同比</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" class="filter-item" type="default" round @click="handleExport">导出</el-button>
      <!-- 目标版本 -->
      <SwitchBase class="filter-item" @switch="switchHandle"/>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :style="{ height: tableHeight + 'px' }"
      :height="tableHeight"
      :key="0"
      :data="list"
      :load="load"
      :cell-class-name="addclass"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :row-class-name="getRowClass"
      lazy
      row-key="code"
      class="tableStyle2 bgfff"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @sort-change="sortChange">
      <el-table-column fixed label="品牌" align="left" width="155" prop="channel">
        <template slot-scope="scope">
          <span>{{ scope.row.channel }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed label="YTD达成率" align="left" width="155" prop="month_YTD" type="" sortable="custom" >
        <template slot-scope="scope">
          <StatisInfo :is-total-row="scope.row.channel==='汇总'" :is-detail="listQuery.is_show_yoy=== 0? true:false" :row-data="scope.row" :parent-data="scope.row.month_YTD" :is-gross-profit="isGrossProfit" :is_show_yoy="listQuery.is_show_yoy" type="1" />
        </template>
      </el-table-column>
      <el-table-column fixed label="LTD达成率" align="left" width="155" prop="month_LTD" type="" sortable="custom">
        <template slot="header" slot-scope="scope">
          <el-row class="sort-need-special-css">
            <el-col :span="14">
              <span>LTD达成率</span>
            </el-col>
            <el-col v-if="isOpenAlltab" :span="10" align="right" @click.native.stop="toggleAllTab">
              <span>展开</span>
              <i class="el-icon-d-arrow-right"></i>
            </el-col>
            <el-col v-if="!isOpenAlltab" :span="10" align="right" @click.native.stop="shrinkAllTab">
              <i class="el-icon-d-arrow-left noRotate"></i>
              <span>缩起</span>
            </el-col>
          </el-row>
        </template>
        <template slot-scope="scope">
          <StatisInfo :is-total-row="scope.row.channel==='汇总'" :is-detail="listQuery.is_show_yoy=== 0? true:false" :row-data="scope.row" :parent-data="scope.row.month_LTD" :is-gross-profit="isGrossProfit" :is_show_yoy="listQuery.is_show_yoy" type="1" />
        </template>
      </el-table-column>
      <template v-for="( item,index ) in months">
        <el-table-column v-if="currentMonth >= item.key" :label="item.label" :prop="'month_'+item.key" :key="index" align="left" width="145" type="" sortable="custom">
          <template slot-scope="scope" >
            <StatisInfo :is-total-row="+scope.row.special_sign===1" :is-detail="listQuery.is_show_yoy=== 0? true:false" :row-data="scope.row" :parent-data="scope.row[`month_${item.key}`]" :is-gross-profit="isGrossProfit" :is_show_yoy="listQuery.is_show_yoy" type="0" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-info" @click.native="handleDetail(activeTableRow)">
          <span>详情--渠道达成统计</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-info" @click.native="handleLinkGoodsSalesStatistics(activeTableRow)">
          <span>商品销售统计</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import Apis from '@/api/brandTarget/brandReachStatis.js'
import ApiCommon from '@/api/brandTarget/common.js'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import StatisInfo from '../components/StatisInfo'
import { sortMonth } from '@/utils/brandTarget'
import SwitchBase from '../components/SwitchBase'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'BrandReachStatis',
  components: { Pagination, Contextmenu, StatisInfo, SwitchBase },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 999,
        page_no: 1,
        year: parseTime(new Date(), '{y}'),
        order_by: '',
        direction: '',
        is_show_yoy: 1,
        brand_type: 1,
        target_version: 1,
        is_unfold: 0
      },
      value: '0',
      dialogVisible: false,
      list: [],
      field_conf: {},
      creareUserList: [],
      statusList: [],
      brandList: [],
      csvFlag: false,
      brandTypeList: [],
      currentMonth: new Date().getMonth() + 1, // 当前月
      months: sortMonth(),
      isOpenAlltab: true, // 是否全部展开
      tableHeight: 0 // 初始高度

    }
  },
  computed: {
    isGrossProfit() {
      return checkPermissionByMeta('gross_profit', this.$route.meta.page_functions) === '9'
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
    this.getInfo()
    this.getList()
  },
  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const offsetTop = this.$el.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 100
    },
    parseTime,
    amountFormat,
    rideClac,
    sortMonth,
    checkPermissionByMeta,
    getInfo() {
      ApiCommon.GetBrandList({
        page_size: 100000,
        page_no: 1,
        year: this.listQuery.year
      }).then(res => {
        if (res.data.res_status_code == 0) {
          const _res_content = res.data.res_content
          this.brandList = _res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'BcstGoodsSalesStatisticBrandType' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.brandTypeList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      this.listQuery['brand_codes'] &&
      (listQuery['brand_codes'] = this.listQuery['brand_codes'].join(','))
      this.list = []
      Apis.GetBcstBrandSalesStatistic(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const _list = res.data.res_content.slice(0).map((item, index) => {
            item['id'] = index
            if (index !== 0) {
              item['hasChildren'] = true
            }
            return item
          })
          // this.list = res.data.res_content
          _list.map(item => {
            for (const key in item) {
              if (Object.hasOwnProperty.call(item, key)) {
                const element = item[key]
                if (element && element.yoy_actual_amount && element.yoy_actual_amount > 0) {
                  this.$set(item, 'hasYoyActualAmount', true)
                  break
                }
              }
            }
          })
          this.$set(this, 'list', _list)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.isThisYear()
      this.getHeaderMonth()
      this.getList()
    },
    isThisYear() {
      const currentYear = new Date().getFullYear()
      this.isThisYearFlag = (this.listQuery.year >= currentYear)
    },
    getHeaderMonth() {
      this.listLoading = true
      const currentYear = new Date().getFullYear()
      if (this.listQuery.year < currentYear) {
        this.months = sortMonth(false)
        if (this.isOpenAlltab) {
          this.currentMonth = new Date().getMonth() + 1
        } else {
          this.currentMonth = new Date().getMonth() + 12
        }
      } else {
        this.months = sortMonth(true)
        this.currentMonth = new Date().getMonth() + 1
      }
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.csvFlag = true
      const listQuery = Object.assign({}, this.listQuery)
      this.listQuery['brand_codes'] &&
        (listQuery['brand_codes'] = this.listQuery['brand_codes'].join(','))
      Apis.BcstBrandSalesStatisticExport(listQuery).then(res => {
        this.csvFlag = false
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch((err) => {
        this.csvFlag = false
      })
    },

    // 详情
    handleDetail(row) {
      const { year, target_version, is_show_yoy } = this.listQuery
      const param = {
        year,
        name: row.channel,
        brand_codes: row.code,
        target_version,
        is_show_yoy
      }

      this.$router.push({
        name: 'reachStatisDetail',
        query: {
          flag: '0',
          type: 'brandType',
          data: JSON.stringify(param),
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    // 点击跳转到商品销售统计，把品牌带过去
    handleLinkGoodsSalesStatistics(row) {
      this.$router.push({
        name: 'goodsSalesStatistics',
        query: {
          brand_codes: row.code,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },

    openMenu(row, column, event) {
      if (row.special_sign === 1) {
        return
      }
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 展开
     * @param {*}
     * @return {*}
     */
    toggleAllTab() {
      this.listLoading = true
      this.getHeaderMonth()
      const interVal = setInterval(() => {
        this.currentMonth += 12
        if (this.currentMonth >= 12) {
          clearInterval(interVal)
        }
      }, 200)

      const timer = setTimeout(() => {
        this.$refs.table.doLayout()
        this.listLoading = false
        this.isOpenAlltab = false
      }, 300)
      this.$once('hook:beforeDestroy', () => {
        clearInterval(interVal)
        clearTimeout(timer)
      })
    },
    /**
     * @description: 收起
     * @param {*}
     * @return {*}
     */
    shrinkAllTab() {
      this.listLoading = true
      this.getHeaderMonth()
      const interVal = setInterval(() => {
        this.currentMonth = new Date().getMonth() + 1
        if (this.currentMonth < 12) {
          clearInterval(interVal)
        }
      }, 200)

      const timer = setTimeout(() => {
        this.$refs.table.doLayout()
        this.listLoading = false
        this.isOpenAlltab = true
      }, 300)
      this.$once('hook:beforeDestroy', () => {
        clearInterval(interVal)
        clearTimeout(timer)
      })
    },
    /**
     * @description: 切换年的时候
     * @param {*}
     * @return {*}
     */
    changeYearDate() {
      this.getInfo()
    },
    /**
     * @description: 排序
     * @param {*} property
     * @param {*} order
     * @return {*}
     */
    compare(property, order) {
      const isHasAchievingRate = property.includes('YTD') || property.includes('LTD')
      return function(obj1, obj2) {
        // 1-12月根据实际销售 ytd根据达成率
        var preVal = obj1[property][`${isHasAchievingRate ? 'completion_rate' : 'actual_amount'}`]
        var curVal = obj2[property][`${isHasAchievingRate ? 'completion_rate' : 'actual_amount'}`]
        return preVal - curVal
      }
    },
    /**
     * @description: 自定义排序
     * @param {*} data
     * @return {*}
     */
    sortChange(data) {
      const { prop, order } = data
      let newList = [],
        sortList = []
      // 降序
      if (order == 'descending') {
        sortList = (this.list.slice(1).sort(this.compare(prop, order))).reverse()
      } else {
        // 升序 null 原始状态
        sortList = this.list.slice(1).sort(this.compare(prop, order))
      }
      sortList = [this.list[0], ...sortList]
      this.$set(this, 'list', sortList)
    },
    /**
     * @description: 懒加载
     * @param {*} tree
     * @param {*} treeNode
     * @param {*} resolve
     * @return {*}
     */
    load(tree, treeNode, resolve) {
      const listQuery = Object.assign({}, this.listQuery)
      listQuery['brand_codes'] = tree.code
      listQuery['is_unfold'] = 1
      Apis.GetBcstBrandSalesStatistic(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const _list = res.data.res_content.slice(1).map((item, index) => {
            item['id'] = tree.code + '_' + index
            return item
          })
          resolve(_list)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    addclass(row) {
      const { column: { property }} = row
      if (property === 'channel') {
        return 'table-tree-node__second'
      }
    },
    // 目标版本切换
    switchHandle(val) {
      this.listQuery.target_version = val
      this.getList()
    },
    getRowClass(row, rowIndex) {
      // children 是你子项的数组 key
      if (row.row.code !== 'B00001') {
        return 'row-expand-cover'
      } else {
        return ''
      }
    }
  }
}
</script>
<style lang="scss" scoped>
  .el-table th div {
    line-height: 25px;
    padding: 0;
  }
  /deep/ .el-table .row-expand-cover .cell .el-table__expand-icon .el-icon-arrow-right{
	display: none;
}
</style>
