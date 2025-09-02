<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-11 16:44:57
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-01-05 11:40:24
-->
<template>
  <!-- 渠道达成统计 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim :clearable="false" v-model="listQuery.year" class="filter-item" type="year" value-format="yyyy" style="width:180px;" placeholder="请选择年" @change="changeYearDate"/>
      <el-select v-trim v-model="listQuery.group_rch_ids" clearable multiple filterable placeholder="请选择渠道（可多选）" collapse-tags style="width:180px;" class="filter-item">
        <el-option v-for="item in realChannelList" :key="item.group_id" :label="item.group_name" :value="item.group_id"/>
      </el-select>
      <el-checkbox v-model="listQuery.is_show_yoy" :true-label="1" :false-label="0">显示同比</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-s-operation" @click="gotoSettingPage">设置目标</el-button>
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
      class="tableStyle2 bgfff"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @sort-change="sortChange($event)"
      @row-contextmenu="openMenu"
    >
      <el-table-column fixed label="渠道" align="left" width="155" prop="channel" type="">
        <template slot-scope="scope">
          <p>
            <span>{{ scope.row.channel }}</span>
          </p>
          <p v-if="scope.row.channel === '平台'">
            <a @click.stop="openTargetPage">细分统计</a>
          </p>
        </template>
      </el-table-column>
      <el-table-column fixed label="YTD达成率" align="left" width="155" prop="month_YTD" type="" sortable="custom">
        <template slot-scope="scope">
          <StatisInfo
            :is-total-row="scope.row.channel==='汇总'"
            :is-detail="listQuery.is_show_yoy === 0"
            :row-data="scope.row"
            :parent-data="scope.row.month_YTD"
            :is-gross-profit="isGrossProfit && scope.row.special_sign !==2"
            :is_show_yoy="listQuery.is_show_yoy"
            type="0" />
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
          <StatisInfo
            :is-total-row="scope.row.channel==='汇总'"
            :is-detail="listQuery.is_show_yoy=== 0"
            :row-data="scope.row"
            :parent-data="scope.row.month_LTD"
            :is-gross-profit="isGrossProfit && scope.row.special_sign !==2"
            :is_show_yoy="listQuery.is_show_yoy"
            type="0" />
        </template>
      </el-table-column>
      <template v-for="( item,index ) in months">
        <el-table-column
          v-if="currentMonth >= item.key"
          :label="item.label"
          :prop="'month_'+item.key"
          :key="index"
          align="left"
          width="145"
          type=""
          sortable="custom">
          <template slot-scope="scope" >
            <StatisInfo
              :is-total-row="+scope.row.special_sign===1"
              :is-detail="listQuery.is_show_yoy === 0"
              :parent-data="scope.row[`month_${item.key}`]"
              :row-data="scope.row"
              :is-gross-profit="isGrossProfit && scope.row.special_sign !==2"
              :is_show_yoy="listQuery.is_show_yoy"
              type="0" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-info" @click.native="handleBrandDetail(activeTableRow)">
          <span>详情--品牌达成统计</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-info" @click.native="handleDetail(activeTableRow)">
          <span>小组达成统计</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-info" @click.native="handleGoodsSalesDetail(activeTableRow)">
          <span>详情--商品销售统计</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import Apis from '@/api/brandTarget/channelReachStatis.js'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import StatisInfo from '../components/StatisInfo'
import { sortMonth } from '@/utils/brandTarget'
import SwitchBase from '../components/SwitchBase'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'ChannelReachStatis',
  components: { Pagination, Contextmenu, StatisInfo, SwitchBase },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: 500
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
        target_version: 1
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
    // 当前月份之前数据倒序展示，剩余月份正序
    getInfo() {
      // 获取渠道
      Apis.GetRealChanneForTargetOrActualList({
        page_size: 100000,
        page_no: 1,
        year: this.listQuery.year
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const _res_content = res.data.res_content
          this.realChannelList = _res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      this.listQuery['group_rch_ids'] &&
        (listQuery['group_rch_ids'] = this.listQuery['group_rch_ids'].join(','))
      Apis.GetBcstChannelSalesStatistic(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content
          list.map(item => {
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
          this.list = list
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
      this.listQuery['group_rch_ids'] &&
          (listQuery['group_rch_ids'] = this.listQuery['group_rch_ids'].join(','))
      Apis.BcstChannelSalesStatisticExport(listQuery).then(res => {
        this.csvFlag = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(() => {
        this.csvFlag = false
      })
    },
    // 品牌详情
    handleBrandDetail(row) {
      const { year, target_version, is_show_yoy } = this.listQuery
      const param = {
        year,
        group_rch_ids: row.code,
        name: row.channel,
        target_version,
        is_show_yoy
      }
      this.$router.push({
        name: 'reachStatisDetail',
        query: {
          flag: '1',
          type: 'channelType',
          data: JSON.stringify(param),
          ismcn: row.special_sign === 2,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },

    // 小组达成统计
    handleDetail(row) {
      this.$router.push({
        name: 'groupReachStatis',
        query: {
          channel_code: row.code,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },

    // 商品销售详情
    handleGoodsSalesDetail(row) {
      const param = {
        year: this.listQuery.year,
        channel: row.channel,
        group_rch_ids: row.code
      }
      this.$router.push({
        name: 'channelGoodsSalesStatistics',
        query: {
          // 渠道达成统计  => 详情-商品销售统计  type = 2
          type: 2,
          data: JSON.stringify(param),
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'channelReachStatis'
        }
      })
    },
    // 状态操作
    statusChange(tid, type, successMsg) {
      Apis.BCSTStatusChangeRequest({ tid: tid, type: type }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: successMsg
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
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
     * @description:
     * @param {*}
     * @return {*}
     */
    gotoSettingPage() {
      this.$router.push({
        name: 'brandTargetApproval',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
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
    sortChange(data, $el) {
      const { prop, order } = data
      let sortList = []
      // 降序
      if (order === 'descending') {
        sortList = (this.list.slice(1).sort(this.compare(prop, order))).reverse()
      } else {
        // 升序 null 原始状态
        sortList = this.list.slice(1).sort(this.compare(prop, order))
      }
      sortList = [this.list[0], ...sortList]
      this.$set(this, 'list', sortList)
    },
    /**
     * @description: 打开小组达成统计
     * @param {*}
     * @return {*}
     */
    openTargetPage() {
      const param = {
        year: this.listQuery.year,
        group_rch_ids: 186
      }
      this.$router.push({
        name: 'groupReachStatis',
        query: {
          data: JSON.stringify(param),
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    // 目标版本切换
    switchHandle(val) {
      this.listQuery.target_version = val
      this.getList()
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
