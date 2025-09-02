<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-22 15:30:11
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-01-12 15:10:35
-->
<template>
  <!-- 达成统计详情页 -->
  <div class="app-container detail-table-container pd10">
    <div class="filter-container">
      <el-row :gutter="20" type="flex" align="middle">
        <el-button v-waves class="ml_10" type="default" @click="handleBack">返回</el-button>
        <el-col :span="flag>=2?6:4">
          <el-row v-if="flag=='1' || flag=='0' " :gutter="30">
            <el-col :span="16"><span class="fz-s">{{ flag === '1' ?'渠道':'品牌' }}：{{ listQuery.name }}</span></el-col>
            <el-col :span="8"><span class="fz-s">年度：{{ listQuery.year }}</span></el-col>
          </el-row>
          <el-row v-else :gutter="30">
            <el-col :span="8"><span class="fz-s">渠道：{{ listQuery.group_rch_name || '' }}</span></el-col>
            <el-col :span="10"><span class="fz-s">组名：{{ listQuery.name }}</span></el-col>
            <el-col :span="6"><span class="fz-s">年度：{{ listQuery.year }}</span></el-col>
          </el-row>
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
      :key="0"
      :data="list"
      :style="{ height: tableHeight + 'px' }"
      :height="tableHeight"
      class="tableStyle2 bgfff"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @sort-change="sortChange">
      <el-table-column fixed align="left" prop="channel" width="155" type="">
        <template slot="header" slot-scope="scope">
          <div style="padding: 0" @click="handleEditShop">
            <span>{{ flag==1?(ismcn?'红人':'品牌'):(flag==0?'渠道':'店铺/组员') }}</span>
            <i class="el-icon-d-arrow-right cp rotate-90"></i>
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.channel }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed label="YTD达成率" align="left" width="155" prop="month_YTD" type="" sortable="custom" >
        <template slot-scope="scope">
          <StatisInfo :parent-data="scope.row.month_YTD" :is-detail="+flag<2?false:true" :is-gross-profit="isGrossProfit" :is_show_yoy="parentQuery.is_show_yoy" />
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
          <StatisInfo :parent-data="scope.row.month_LTD" :is-detail="+flag<2?false:true" :is-gross-profit="isGrossProfit" :is_show_yoy="parentQuery.is_show_yoy" />
        </template>
      </el-table-column>
      <template v-for="( item,index ) in months">
        <el-table-column v-if="currentMonth >= item.key" :label="item.label" :prop="'month_'+item.key" :key="index" align="left" width="145" type="" sortable="custom">
          <template slot-scope="scope" >
            <StatisInfo :is-total-row="+scope.row.special_sign===1" :is-detail="+flag<2?false:true" :parent-data="scope.row[`month_${item.key}`]" :is-gross-profit="isGrossProfit" :is_show_yoy="parentQuery.is_show_yoy" type="0" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 选择店铺或组员 -->
    <BrandCheckList ref="BrandCheckList" :type-name="typeName" :group-list="group_info.sales_unit_list" :parent-query="parentQuery" :func-name="funcName" :select-id="selectId" :select-name="selectName" @handleUpdateList="handleUpdateList"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- 渠道达成统计页面 => 详情-品牌达成 => 详情-商品销售统计 -->
        <el-dropdown-item v-if="$route.query.type ==='channelType'" size="mini" icon="el-icon-info" @click.native="handleDetail(activeTableRow)">
          <span>详情-商品销售统计</span>
        </el-dropdown-item>
        <!-- 品牌达成统计页面 => 详情-渠道达成统计 => 详情-小组达成统计 -->
        <el-dropdown-item v-if="$route.query.type ==='brandType'" size="mini" icon="el-icon-info" @click.native="handleGroupDetail(activeTableRow)">
          <span>详情-小组达成统计</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import ApisCommon from '@/api/brandTarget/common.js'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import StatisInfo from '../StatisInfo/'
import BrandCheckList from '../BrandCheckList'
import { sortMonth } from '@/utils/brandTarget'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'ReachStatisDetail',
  components: { Pagination, Contextmenu, StatisInfo, BrandCheckList },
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
        target_version: this.$route.query.target_version || ''
      },
      dialogVisible: false,
      list: [],
      field_conf: {},
      creareUserList: [],
      statusList: [],
      realChannelList: [],
      csvFlag: false,
      months: sortMonth(),
      currentMonth: new Date().getMonth() + 1, // 当前月
      flag: '',
      typeMap: new Map([
        [0, {
          type: 0,
          typeName: '渠道',
          methodName: 'GetBcstChannelSalesStatistic',
          exportName: 'BcstBrandSalesStatisticDetailExport'
        }],
        [1, {
          type: 1,
          typeName: '品牌',
          methodName: 'GetBcstBrandSalesStatistic',
          exportName: 'BcstChannelSalesStatisticDetailExport'
        }],
        [2, {
          type: 2,
          typeName: '小组',
          methodName: 'GetBcstSalesUnitSalesStatistic',
          exportName: 'BcstSalesUnitSalesStatisticDetailExport'
        }]
      ]),
      typeName: '',
      selectName: '',
      selectId: undefined,
      funcName: undefined,
      group_info: {
        id: 0,
        group_name: '',
        channel_list: [],
        owner: '',
        sort: '',
        remarks: '',
        grouping_type: undefined
      },
      createGroupPeopleList: [],
      parentQuery: {},
      isOpenAlltab: true,
      tableHeight: 0 // 初始高度

    }
  },
  computed: {
    isGrossProfit() {
      return checkPermissionByMeta('gross_profit', this.$route.meta.page_functions) === '9' && +this.flag < 2 && !this.ismcn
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
    if (this.$route.query) {
      this.flag = this.$route.query.flag
      this.ismcn = this.$route.query.ismcn // 是否是mcn
      const { data } = this.$route.query
      this.listQuery = Object.assign(this.listQuery, JSON.parse(data))
      this.parentQuery = Object.assign({}, JSON.parse(data))
    }
    this.handleFilter()
    this.watchGroupType()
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
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      const methodFun = this.ismcn == true ? 'GetCelebritySalesStatistic' : this.typeMap.get(+this.flag)['methodName']
      ApisCommon[methodFun](listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content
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
      const exportFun = this.ismcn ? 'BcstCelebritySalesStatisticExport' : this.typeMap.get(+this.flag)['exportName']
      ApisCommon[exportFun](listQuery).then(res => {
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
    // 返回列表页
    handleBack() {
      const backUrl = this.flag > 1 ? 'groupReachStatis' : (this.flag > 0 ? 'channelReachStatis' : 'brandReachStatis')
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: backUrl,
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: backUrl
        }
      })
    },

    // 详情
    handleDetail(row) {
      const param = {
        year: this.listQuery.year,
        brand_codes: row.code,
        group_rch_ids: this.listQuery.group_rch_ids,
        name: this.listQuery.name,
        brand_name: row.channel
      }
      this.$router.push({
        name: 'goodsSalesStatisticsForChannelDetail',
        query: {
          // 渠道达成统计 => 详情-品牌达成统计 => 详情-商品销售统计  type = 1
          type: 1,
          data: JSON.stringify(param),
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'reachStatisDetail'
        }
      })
    },

    /**
     *   品牌达成统计 => 详情渠道达成统计 => 详情-小组达成统计
     */
    handleGroupDetail(row) {
      const param = {
        year: this.listQuery.year,
        brand_codes: this.listQuery.brand_codes,
        group_rch_ids: row.code,
        // name: this.listQuery.name,
        channel: row.channel,
        brand_name: this.listQuery.name
      }
      this.$router.push({
        name: 'brandGroupSalesStatisticsDetail',
        query: {
          data: JSON.stringify(param),
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'reachStatisDetail'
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
    // 选择店铺
    handleEditShop() {
      this.$set(this.group_info, 'sales_unit_list', [])
      delete this.parentQuery['name']
      // this.watchGroupType();
      this.$refs.BrandCheckList.handleOpen()
    },
    // 选择后更新组员/店铺列表
    handleUpdateList(arr) {
      let _arr = []
      switch (this.flag) {
        case '0':
          _arr = arr.map(item => item.group_id)
          this.$set(this.listQuery, 'group_rch_ids', _arr.join(','))
          break
        case '1':
          _arr = arr.map(item => this.ismcn ? item.group_id : item.code)
          this.$set(this.listQuery, this.ismcn ? 'celebrity_ids' : 'brand_codes', _arr.join(','))
          break
        case '2':
          _arr = arr.map(item => item.group_id)
          this.$set(this.listQuery, 'sales_unit_ids', _arr.join(','))
          break
        default:
          break
      }
      this.$set(this.group_info, 'sales_unit_list', arr)
      this.getList()
    },
    watchGroupType() {
      // 0 渠道 1 品牌 2 小组
      console.log(this.flag === '2')
      switch (this.flag) {
        case '0':
          this.typeName = '渠道'
          this.funcName = 'getChanneList'
          this.parentQuery = { ...this.listQuery }
          this.selectId = 'group_id'
          this.selectName = 'group_name'
          break
        case '1':
          this.typeName = this.ismcn ? '红人' : '品牌'
          this.funcName = this.ismcn ? 'getCelebrityList' : 'getBrandList'
          this.parentQuery = { ...this.listQuery }
          this.selectId = this.ismcn ? 'group_id' : 'code'
          this.selectName = this.ismcn ? 'group_name' : 'name'
          break
        case '2':
          this.typeName = '店铺/组员'
          this.funcName = 'getBcstSalesUnit'
          this.parentQuery = { ...this.listQuery }
          this.selectId = 'group_id'
          this.selectName = 'group_name'
          break
        default:
          break
      }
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
    }
  }
}
</script>
<style lang="scss" scoped>
  .el-table th div {
    line-height: 22px;
    padding: 0;
  }
  .detail-table-container {
    /deep/.el-table--border th:first-child .cell,
    .el-table--border td:first-child .cell {
      padding: 0 5px;
    }
  }

</style>
