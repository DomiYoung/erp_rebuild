  <!-- 商品销售统计 -->
<template>
  <div class="padding-10-container app-container">
    <div class="filter-container">
      <el-date-picker v-trim :clearable="false" v-model="listQuery.year" class="filter-item" type="year" value-format="yyyy" style="width:150px;" placeholder="请选择年"/>
      <el-select v-trim v-model="listQuery.brand_codes" clearable filterable collapse-tags multiple placeholder="品牌" style="width:180px;" class="filter-item">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.group_name" :value="item.brand_code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.brand_type" clearable filterable placeholder="品牌类型" style="width:100px;" class="filter-item">
        <el-option v-for="item in brandTypeList" :key="item.value_int" :label="item.name" :value="item.value_int"/>
      </el-select>
      <el-input v-model="listQuery.wdt_spec_no" placeholder="商品编码" clearable filterable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-model="listQuery.is_show" :true-label="1" :false-label="0">显示实际销售量</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" class="filter-item" type="default" round @click="handleExport">导出</el-button>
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
      <el-table-column
        label="排序"
        width="50">
        <template slot-scope="scope">
          <span v-if="scope.$index!==0">{{ scope.$index }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" width="155" align="left" prop="wdt_spec_no" type="">
        <template slot-scope="scope">
          <p v-if="scope.row.wdt_spec_no">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </p>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" align="left" width="155" prop="goods_name" type="" sortable="custom">
        <template slot-scope="scope">
          <span v-if="scope.$index!==0">{{ scope.row.goods_name }}</span>
          <div v-else>
            <el-row class="empty-container"/>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="品牌" align="left" width="100" prop="name" type="">
        <template slot-scope="scope">
          <span v-if="scope.$index!==0">{{ scope.row.name }}</span>
          <div v-else>
            <el-row class="empty-container"/>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="LTD总销售额" align="left" width="155" prop="month_LTD" type="" sortable="custom">
        <template slot="header" slot-scope="scope">
          <div v-if="isThisYearFlag">
            <span>LTD总销售额</span>
          </div>
          <el-row v-else class="sort-need-special-css">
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
          <StatisInfo :record-data="scope.row.month_LTD" :is-detail="listQuery.is_show=== 0? true:false" :wdt_spec_no="scope.row.wdt_spec_no" month-type="month_LTD" />
        </template>
      </el-table-column>
      <template v-for="( item,index ) in months">
        <el-table-column v-if="currentMonth >= item.key" :label="item.label" :prop="'month_'+item.key" :key="index" align="left" width="155" type="" sortable="custom">
          <template slot-scope="scope" >
            <StatisInfo :record-data="scope.row[`month_${item.key}`]" :is-detail="listQuery.is_show=== 0? true:false" :wdt_spec_no="scope.row.wdt_spec_no" month-type="month" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-info" @click.native="handleDetail(activeTableRow)">
          <span>详情-渠道销售统计</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import { GetBcstGoodsSalesStatisticList, ExportBcstGoodsSalesStatisticList } from '@/api/brandTarget/goodsSalesStatistics.js'
import ApiCommon from '@/api/brandTarget/common.js'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import StatisInfo from './components/StatisInfo'
import { sortMonth } from '@/utils/brandTarget'
export default {
  name: 'GoodsSalesStatistics',
  components: { Pagination, Contextmenu, StatisInfo },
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
        page_size: 50,
        page_no: 1,
        year: parseTime(new Date(), '{y}'),
        order_by: '',
        direction: '',
        is_show: 1,
        brand_type: 1,
        brand_codes: []
      },
      dialogVisible: false,
      list: [],
      field_conf: {},
      brandList: [],
      brandTypeList: [],
      csvFlag: false,
      months: sortMonth(),
      currentMonth: new Date().getMonth() + 1, // 当前月
      isOpenAlltab: true, // 是否全部展开
      isThisYearFlag: true,
      tableHeight: 0 // 初始高度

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
    // 判断是否是通过品牌达成统计跳转过来的，如果是默认回显品牌查询
    if (this.$route.query.brand_codes) {
      this.listQuery.brand_codes = [this.$route.query.brand_codes]
    }
    this.getInfo()
    this.getList()
  },
  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const offsetTop = this.$el.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 110
    },
    parseTime,
    amountFormat,
    rideClac,
    sortMonth,
    // 当前月份之前数据倒序展示，剩余月份正序
    getInfo() {
      ApiCommon.GetBrandList({
        page_size: 100000,
        page_no: 1,
        year: this.listQuery.year
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = Object.freeze(res.data.res_content.data_list)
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
      GetBcstGoodsSalesStatisticList(listQuery).then(res => {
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
      this.listQuery['brand_codes'] &&
          (listQuery['brand_codes'] = this.listQuery['brand_codes'].join(','))
      ExportBcstGoodsSalesStatisticList(listQuery).then(res => {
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

    // 详情
    handleDetail(row) {
      const param = {
        year: this.listQuery.year,
        wdt_spec_no: row.wdt_spec_no,
        goods_name: row.goods_name
      }
      this.$router.push({
        name: 'goodsSalesStatisticsDetail',
        query: {
          data: JSON.stringify(param),
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'goodsSalesStatistics'
        }
      })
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
    openMenu(row, column, event) {
      if (row.row_type === 1) {
        return
      }
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 排序
     * @param {*} property
     * @param {*} order
     * @return {*}
     */
    compare(property, order) {
      return function(obj1, obj2) {
        // 根据实际销售额排序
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
    }
  }
}
</script>
