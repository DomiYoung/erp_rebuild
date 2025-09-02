<!--
 * @Descripttion: MCN广告销售统计
 * @version:
 * @Author: etong
 * @Date: 2020-12-11 16:44:57
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-20 16:41:19
-->
<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim :clearable="false" v-model="listQuery.year" class="filter-item" style="width:180px;" type="year" value-format="yyyy" placeholder="请选择年"/>
      <el-select v-trim v-model="listQuery.hr_ids" clearable multiple filterable placeholder="请选择红人（可多选）" collapse-tags style="width:180px;" class="filter-item">
        <el-option v-for="item in hrList" :key="item.code" :label="item.name" :value="item.code"/>
      </el-select>
      <el-checkbox v-trim v-model="listQuery.is_not_show_jj" :true-label="1" :false-label="0">不显示付款方为上海缙嘉</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" class="filter-item" type="default" round @click="handleExport">导出</el-button>
      <!-- 目标版本 -->
      <SwitchBase class="filter-item" @switch="switchHandle"/>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :height="height"
      :key="0"
      :data="list"
      width="200"
      class="tableStyle2 bgfff"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @sort-change="sortChange">
      <el-table-column fixed label="红人名称" align="left" width="140" prop="channel" type="">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed align="left" width="200" prop="month_LTD" type="" sortable="custom" >
        <template slot="header" slot-scope="scope">
          <div v-if="isThisYearFlag">
            <span>LTD达成统计</span>
          </div>
          <el-row v-else class="sort-need-special-css">
            <el-col :span="14">
              <span>LTD达成统计</span>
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
          <SalesStatistic :parent-data="scope.row.month_LTD" :query-year="queryYear" />
        </template>
      </el-table-column>
      <template v-for="( item,index ) in months">
        <el-table-column v-if="currentMonth >= item.key" :label="item.label" :prop="'month_'+item.key" :key="index" align="left" width="200" sortable="custom">
          <template slot-scope="scope" >
            <SalesStatistic v-if="scope.row[`month_${item.key}`]!=null" :query-year="queryYear" :parent-data="scope.row[`month_${item.key}`]" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime } from '@/utils/index'
import Apis from '@/api/brandTarget/bcstMcnSalesStatistic.js'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import SalesStatistic from '../components/SalesStatistic'
import { sortMonth } from '@/utils/brandTarget'
import SwitchBase from '../components/SwitchBase'

export default {
  name: 'BcstMcnSalesStatistic',
  components: { Pagination, SalesStatistic, SwitchBase },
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
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        year: parseTime(new Date(), '{y}'),
        is_not_show_jj: 1,
        order_by: '',
        direction: '',
        target_version: 1
      },
      dialogVisible: false,
      list: [],
      field_conf: {},
      creareUserList: [],
      statusList: [],
      brandList: [],
      csvFlag: false,
      currentMonth: new Date().getMonth() + 1, // 当前月
      months: sortMonth(),
      isOpenAlltab: true, // 是否全部展开
      hrList: [],
      isThisYearFlag: true,
      queryYear: ''
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    sortMonth,
    getInfo() {
      Apis.GetMcnSalesHrList().then(res => {
        if (res.data.res_status_code === '0') {
          this.hrList = res.data.res_content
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
      this.$set(this, 'queryYear', listQuery.year)
      this.listQuery['hr_ids'] &&
      (listQuery['hr_ids'] = this.listQuery['hr_ids'].join(','))
      Apis.GetBcstMcnSalesStatisticList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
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
      this.listQuery['hr_ids'] &&
        (listQuery['hr_ids'] = this.listQuery['hr_ids'].join(','))
      Apis.ExportBcstMcnSalesStatisticList(listQuery).then(res => {
        this.csvFlag = false
        if (res.data.res_status_code === '0') {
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
    toggleAllTab() {
      this.listLoading = true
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
    shrinkAllTab() {
      this.listLoading = true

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
     * @description: 升序
     * @param {*} property
     * @param {*} order
     * @return {*}
     */
    compare(property, order) {
      return function(obj1, obj2) {
        var preVal = obj1[property] && obj1[property]['actual_amount']
        var curVal = obj2[property] && obj2[property]['actual_amount']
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
    // 目标版本切换
    switchHandle(val) {
      this.listQuery.target_version = val
      this.getList()
    }
  }
}
</script>
