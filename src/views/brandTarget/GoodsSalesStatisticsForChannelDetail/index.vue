<!--    type = 1  渠道达成统计 => 详情-品牌达成统计 => 详情-商品销售统计
        type = 2 渠道达成统计  => 详情-商品销售统计 -->
<template>
  <div class="padding-10-container app-container detail-table-container pd10">
    <div class="filter-container">
      <el-row :gutter="20" type="flex" align="middle">
        <el-button v-waves class="ml_10" type="default" @click="handleBack">返回</el-button>
        <el-col v-if="type === 1" :span="12">
          <el-col :span="6"><span class="fz-s">渠道：{{ listQuery.name }}</span></el-col>
          <el-col :span="12"><span class="fz-s">品牌：{{ listQuery.brand_name }}</span></el-col>
          <el-col :span="4"><span class="fz-s">年度：{{ listQuery.year }}</span></el-col>
        </el-col>
        <el-col v-if="type ===2" :span="12">
          <el-col :span="6"><span class="fz-s">渠道：{{ listQuery.channel }}</span></el-col>
          <el-col :span="4"><span class="fz-s">年度：{{ listQuery.year }}</span></el-col>
        </el-col>
        <el-col :span="8">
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
      class="tableStyle2 bgfff"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @sort-change="sortChange">
      <el-table-column fixed align="left" width="155" prop="channel" type="">
        <template slot="header" slot-scope="scope">
          <div class="cp" style="padding: 0" @click="handleEditChannel">
            <span>商品</span>
            <i class="el-icon-d-arrow-right rotate-90"></i>
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed label="商品名称" width="155" align="left" prop="goods_name" >
        <template slot-scope="scope">
          <span v-if="scope.$index!==0">{{ scope.row.goods_name }}</span>
          <div v-else>
            <el-row class="empty-container"/>
          </div>
        </template>
      </el-table-column>
      <el-table-column v-if="type === 2" fixed label="品牌" align="left" width="140" prop="name" >
        <template slot-scope="scope">
          <span v-if="scope.$index!==0">{{ scope.row.name }}</span>
          <div v-else>
            <el-row class="empty-container"/>
          </div>
        </template>
      </el-table-column>
      <el-table-column fixed label="LTD总销售额" align="left" width="155" prop="month_LTD" type="" sortable="custom" >
        <template slot="header" slot-scope="scope">
          <div v-if="isThisYearFlag">
            <span>LTD总销售额</span>
          </div>
          <el-row v-else class="sort-need-special-css">
            <el-col :span="14">
              <span>LTD总销售额</span>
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
          <StatisInfo :record-data="scope.row.month_LTD" :wdt_spec_no="scope.row.wdt_spec_no" :is-detail="true" month-type="month_LTD" />
        </template>
      </el-table-column>
      <template v-for="( item,index ) in months">
        <el-table-column v-if="currentMonth >= item.key" :label="item.label" :prop="'month_'+item.key" :key="index" align="left" width="155" type="" sortable="custom">
          <template slot-scope="scope" >
            <StatisInfo :record-data="scope.row[`month_${item.key}`]" :wdt_spec_no="scope.row.wdt_spec_no" :is-detail="true" month-type="month" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 选择店铺或组员 -->
    <BrandCheckList
      ref="BrandCheckList"
      :group-list="group_info.sales_unit_list"
      :parent-query="parentQuery"
      :query-type="1"
      :func-name="type===1? 'GetGoodsList': 'GetBcstChannelDetailList' "
      query-name1="goods_name"
      query-name1-dsc="商品名称"
      query-name2="wdt_spec_no"
      query-name2-dsc="商品编码"
      type-name="商品"
      select-id="wdt_spec_no"
      select-name="group_name"
      @handleUpdateList="handleUpdateList"/>

  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime } from '@/utils/index'
import { GetBcstChannelBrandDetailList, ExportChannelBrandDetailList, GetBcstChannelDetailList, ExportChannelSalesDetailList } from '@/api/brandTarget/goodsSalesStatistics.js'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import StatisInfo from '../GoodsSalesStatistics/components/StatisInfo'
import BrandCheckList from '../components/BrandCheckList'
import { sortMonth } from '@/utils/brandTarget'

export default {
  name: 'GoodsSalesStatisticsDetail',
  components: { Pagination, StatisInfo, BrandCheckList },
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
        // 是否去掉统计
        is_take_out_total: 0
      },
      //  type = 1  渠道达成统计 => 详情-品牌达成统计 => 详情-商品销售统计
      //  type = 2 渠道达成统计  => 详情-商品销售统计
      type: this.$route.query.type,
      dialogVisible: false,
      list: [],
      field_conf: {},
      creareUserList: [],
      statusList: [],
      realChannelList: [],
      csvFlag: false,
      months: sortMonth(),
      currentMonth: new Date().getMonth() + 1, // 当前月
      typeName: '',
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
      isThisYearFlag: true,
      tableHeight: 0 // 初始高度

    }
  },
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
    sortMonth,
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      const FunctionName = this.type === 1 ? GetBcstChannelBrandDetailList : GetBcstChannelDetailList
      FunctionName(listQuery).then(res => {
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
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.csvFlag = true
      const listQuery = Object.assign({}, this.listQuery)
      const FunctionName = this.type === 1 ? ExportChannelBrandDetailList : ExportChannelSalesDetailList
      if (this.type === 2) {
        this.$set(listQuery, 'channel_name', this.listQuery.channel)
      } else if (this.type === 1) {
        this.$set(listQuery, 'channel_name', this.listQuery.name)
      }
      FunctionName(listQuery).then(res => {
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
        console.log(err)
        this.csvFlag = false
      })
    },

    /**
     *  返回列表页
     *  type = 1  返回到达成统计详情页，并且带有参数
     *  type = 2  返回到渠道达成统计
     */
    handleBack() {
      if (this.type === 1) {
        const param = {
          year: this.parentQuery.year,
          group_rch_ids: this.parentQuery.group_rch_ids,
          name: this.parentQuery.name
        }
        this.$router.push({
          name: 'reachStatisDetail',
          query: {
            flag: '1',
            type: 'channelType',
            data: JSON.stringify(param),
            ismcn: this.parentQuery.special_sign === 2,
            t: +new Date(),
            parent_t: this.$route.query.t,
            backUrl: 'goodsSalesStatisticsForChannelDetail'
          }
        })
      } else {
        this.$router.push({
          name: 'channelReachStatis',
          query: {
            t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
            backUrl: 'channelReachStatis'
          }
        })
      }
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
    handleEditChannel() {
      this.parentQuery.is_take_out_total = 1
      this.$set(this.group_info, 'sales_unit_list', [])
      this.$refs.BrandCheckList.handleOpen()
    },
    // 选择后更新组员/店铺列表
    handleUpdateList(arr) {
      let _arr = []
      _arr = arr.map(item => item.wdt_spec_no)
      this.$set(this.listQuery, 'wdt_spec_no', _arr.join(','))
      this.$set(this.group_info, 'sales_unit_list', arr)
      this.getList()
    },
    /**
     * @description: 升序
     * @param {*} property
     * @param {*} order
     * @return {*}
     */
    compare(property, order) {
      return function(obj1, obj2) {
        // 根据实际销售额排序
        var preVal = obj1[property] && obj1[property][`actual_amount`]
        var curVal = obj2[property] && obj2[property][`actual_amount`]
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
