<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-11 16:44:57
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-09-24 03:35:55
-->
<template>
  <!-- 小组达成统计 -->
  <div class="app-container detail-table-container pd10">
    <div class="filter-container">
      <el-row :gutter="20" type="flex" align="middle">
        <el-button v-waves class="ml_10" type="default" @click="handleBack">返回</el-button>
        <el-col :span="12">
          <el-col :span="6"><span class="fz-s">品牌：{{ listQuery.brand_name }}</span></el-col>
          <el-col :span="6"><span class="fz-s">渠道：{{ listQuery.channel }}</span></el-col>
          <el-col :span="4"><span class="fz-s">年度：{{ listQuery.year }}</span></el-col>
        </el-col>
        <el-col :span="10">
          <el-row >
            <el-button v-waves :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" class="cp" type="default" round @click="handleExport">导出</el-button>
          </el-row>
        </el-col>
      </el-row>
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
      class="tableStyle2 bgfff"
      row-key="code"
      border
      fit
      lazy
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @sort-change="sortChange">
      <el-table-column fixed align="left" prop="channel" width="155">
        <template slot="header" slot-scope="scope">
          <div style="padding: 0" >
            <span>组名/组长（数量）</span>
            <!-- <i class="el-icon-d-arrow-right cp rotate-90"></i> -->
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.channel }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed label="YTD达成率" align="left" width="155" prop="month_YTD" type="" sortable="custom" >
        <template slot-scope="scope">
          <StatisInfo :is-total-row="scope.row.channel==='汇总'" :is-detail="true" :parent-data="scope.row.month_YTD" type="2" />
        </template>
      </el-table-column>
      <el-table-column fixed label="LTD达成率" align="left" width="155" prop="month_LTD" type="" sortable="custom" >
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
          <StatisInfo :is-total-row="scope.row.channel==='汇总'" :is-detail="true" :parent-data="scope.row.month_LTD" type="2" />
        </template>
      </el-table-column>
      <template v-for="( item,index ) in months">
        <el-table-column v-if="currentMonth >= item.key" :label="item.label" :prop="'month_'+item.key" :key="index" align="left" width="145" type="" sortable="custom">
          <template slot-scope="scope" >
            <StatisInfo :is-total-row="+scope.row.special_sign===1" :is-detail="true" :parent-data="scope.row[`month_${item.key}`]" type="0" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <!-- 选择店铺或组员 -->
    <BrandCheckList
      ref="BrandCheckList"
      :group-list="group_info.sales_unit_list"
      :parent-query="parentQuery"
      select-id="group_id"
      select-name="group_name"
      type-name="组名/组长"
      func-name="GetGroupName"
      @handleUpdateList="handleUpdateList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import Apis from '@/api/brandTarget/groupReachStatis.js'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import StatisInfo from '../components/StatisInfo'
import BrandCheckList from '../components/BrandCheckList'

import { sortMonth } from '@/utils/brandTarget'

export default {
  name: 'GroupReachStatis',
  components: { Pagination, Contextmenu, StatisInfo, BrandCheckList },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    const routeData = this.$route.query.data && JSON.parse(this.$route.query.data) || null
    console.log('routeData', routeData)
    return {
      activeTableRow: {},
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 999,
        page_no: 1,
        year: routeData && routeData.year || parseTime(new Date(), '{y}'),
        order_by: '',
        direction: '',
        group_rch_ids: routeData && routeData.group_rch_ids || '',
        group_sfc_ids: [],
        // 是否去掉统计
        is_take_out_total: 0
      },
      group_info: {
        id: 0,
        group_name: '',
        channel_list: [],
        owner: '',
        sort: '',
        remarks: '',
        grouping_type: undefined
      },
      dialogVisible: false,
      list: [],
      field_conf: {},
      creareUserList: [],
      parentQuery: {},
      statusList: [],
      realChannelList: [],
      groupList: [], //
      csvFlag: false,
      months: sortMonth(),
      currentMonth: new Date().getMonth() + 1, // 当前月
      isTotalRow: false, // 是否是合计行
      isOpenAlltab: true, // 是否全部展开
      tableHeight: 0 // 初始高度

    }
  },
  // created() {
  //   this.getInfo()
  //   this.getList()
  // },
  mounted() {
    if (this.$route.query) {
      const { data } = this.$route.query
      this.listQuery = Object.assign(this.listQuery, JSON.parse(data))
      // this.listQuery = Object.assign({}, JSON.parse(data))
      this.parentQuery = Object.assign({}, JSON.parse(data))
    }
    this.handleFilter()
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
      this.tableHeight = window.innerHeight - offsetTop - 100
    },
    parseTime,
    amountFormat,
    rideClac,
    sortMonth,

    // 选择店铺
    handleEditShop() {
      this.parentQuery.is_take_out_total = 1
      this.$set(this.group_info, 'sales_unit_list', [])
      // this.watchGroupType();
      this.$refs.BrandCheckList.handleOpen()
    },
    // 选择后更新组员/店铺列表
    handleUpdateList(arr) {
      let _arr = []
      _arr = arr.map(item => item.group_id)
      this.$set(this.listQuery, 'group_sfc_ids', _arr.join(','))
      this.$set(this.group_info, 'sales_unit_list', arr)
      this.getList()
    },

    handleBack() {
      const param = {
        year: this.parentQuery.year,
        brand_codes: this.parentQuery.brand_codes,
        name: this.parentQuery.brand_name
      }
      this.$router.push({
        name: 'reachStatisDetail',
        query: {
          flag: '0',
          data: JSON.stringify(param),
          type: 'brandType',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'brandReachStatis'
        }
      })
    },

    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Apis.GetBcstGroupSalesStatistic(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const _list = res.data.res_content.slice(0).map((item, index) => {
            item['id'] = index
            if (index !== 0) {
              item['hasChildren'] = true
            }
            return item
          })
          this.$set(this, 'list', _list)
          console.log('list', this.list)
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
      Apis.BcstGroupSalesUnitSalesStatisticExport(listQuery).then(res => {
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
      const param = {
        year: this.listQuery.year,
        name: row.channel,
        group_rch_name: row.channel_name,
        group_rch_ids: this.listQuery.group_rch_ids,
        group_sfc_ids: row.code
      }
      this.$router.push({
        name: 'reachStatisDetail',
        query: {
          flag: '2',
          data: JSON.stringify(param),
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
     * @description: 懒加载
     * @param {*} tree
     * @param {*} treeNode
     * @param {*} resolve
     * @return {*}
     */
    load(tree, treeNode, resolve) {
      const listQuery = Object.assign({}, this.listQuery)
      listQuery['group_sfc_ids'] = tree.code
      Apis.GetBcstSalesUnitSalesStatistic(listQuery).then(res => {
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
      let sortList = []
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
    addclass(row) {
      const { column: { property }} = row
      if (property === 'channel') {
        return 'table-tree-node__second'
      }
    }
  }
}
</script>
<style lang="scss" scoped>
  .el-table th div {
    line-height: 22px;
    padding: 0;
  }
</style>
