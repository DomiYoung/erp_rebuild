<!-- 媒介推广-数据统计 -->
<template>
  <div class="container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-if="count_side!=='media'" v-model="listQuery.period" filterable placeholder="统计维度" style="width: 100px;" class="filter-item" @change="onPeriodChange" @keyup.enter.native="handleFilter">
            <el-option v-for="item in periodList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <span v-if="listQuery.period === 'year'" class="filter-item">
            <el-date-picker
              v-trim
              v-model="listQuery.start_time"
              :clearable="false"
              type="year"
              value-format="yyyy"
              style="width: 120px;"
              placeholder="选择年"/>
          </span>
          <span v-if="listQuery.period !== 'year'||count_side ==='media'" class="filter-item">
            <el-date-picker
              v-trim
              v-model="listQuery.start_time"
              :clearable="false"
              type="month"
              value-format="yyyy-MM"
              style="width: 120px;"
              placeholder="选择月"/>
          </span>
          <el-select
            v-trim
            v-if="count_side==='brand' || count_side==='work_type' || count_side==='celeb' || count_side==='product' || count_side==='org' || count_side==='media'"
            v-model="listQuery.platform_code"
            clearable
            filterable
            placeholder="全部平台"
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in platformCodeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select
            v-trim
            v-if="count_side==='brand' || count_side==='celeb' || count_side==='product' || count_side==='platform' || count_side==='org' || count_side==='media'"
            v-model="listQuery.work_type"
            clearable
            filterable
            placeholder="全部形式"
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in workTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <!-- 单选品牌 -->
          <el-select
            v-trim
            v-if="count_side==='work_type' || count_side==='celeb' || count_side==='product' || count_side==='platform' || count_side==='org' || count_side==='media'"
            v-model="listQuery.brand_code"
            clearable
            filterable
            placeholder="全部品牌"
            style="width: 150px;"
            class="filter-item"
            @change="handleBrandChange"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-select
            v-trim
            v-if="count_side==='work_type' || count_side==='celeb' || count_side==='platform' || count_side==='org' || count_side==='product'"
            v-model="listQuery.product_id"
            clearable
            filterable
            placeholder="全部商品"
            style="width: 230px;"
            class="filter-item"
            multiple
            collapse-tags
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in productList" :key="item.product_id" :label="item.goods_name" :value="item.product_id"/>
          </el-select>
          <!-- <el-input v-trim v-model='listQuery.brand_name'
            v-if="count_side==='brand'"
            placeholder='输入品牌名搜索'
            clearable filterable style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter" /> -->
          <!-- 多选品牌 -->
          <el-select
            v-trim
            v-if="count_side==='brand'"
            v-model="listQuery.brand_list"
            clearable
            filterable
            multiple
            collapse-tags
            placeholder="全部品牌"
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <!-- 验收状态 -1：待我验收，10未验收，20验收中，30验收完成 @change="handleFilter"-->
          <el-select v-trim v-if="count_side==='brand'" v-model="listQuery.checkStatus" clearable filterable placeholder="验收状态" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in acceptanceList" :key="item.value_int" :label="item.name" :value="item.value_int" />
          </el-select>
          <el-input v-trim v-if="count_side==='celeb'" v-model="listQuery.celeb_name" placeholder="输入红人名搜索" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-if="count_side==='media'" v-model="listQuery.leader_name" placeholder="业务主管" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <!-- <el-input v-trim v-model='listQuery.product_name' v-if="count_side==='product'" placeholder='输入商品简称搜索' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
            <el-button :loading="exportBtnLoading" class="filter-item" icon="el-icon-download" type="primary" @click="handleExport">导出</el-button>
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      v-show="count_side=='media'"
      ref="mediaTable"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :total="total"
      :list-loading="listLoading"
      :summary-method="summaryMethod"
      :height="height"
      style="padding-top: 10px"
      @refresh="getList"
    />
    <CommonTable
      v-show="count_side=='product'&&listQuery.period == 'month'"
      ref="commonTable"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :total="total"
      :list-loading="listLoading"
      :height="height"
      style="padding-top: 10px"
      @refresh="getList"
    />
    <el-table
      v-loading="listLoading"
      v-show="(count_side==='product'&&listQuery.period !== 'month')||count_side==='work_type'||count_side==='brand' || count_side==='celeb' || count_side==='platform' || count_side==='org'"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-class-name="tableRowClassName"
      :height="height + 'px'"
      class="tableStyle2"
      fit
      border
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @cell-mouse-enter="cellMouseEnter"
      @cell-mouse-leave="cellMouseLeave"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortMethod">
      <div v-if="count_side==='product'&&listQuery.period !== 'month'">
        <template v-for="(item,index) in field_list">
          <el-table-column v-if="index===0" :fixed="index===0" :label="item.value" :key="index" :sortable="false" :prop="item.key" align="left" min-width="360">
            <template slot-scope="scope">
              <div v-if="scope.row[item.key]">{{ scope.row[item.key].goods_name }}</div>
            </template>
          </el-table-column>
          <!-- :sort-change="sortMethod" -->
          <el-table-column v-else :label="item.value" :key="index" :prop="item.key" sortable="custom" align="right" min-width="180">
            <template v-if="scope.row[item.key]" slot-scope="scope" >
              <div class="flex_between_center">
                <span>已审批</span>
                <span>{{ number_format(scope.row[item.key].approve_cost) }}</span>
              </div>
              <div class="flex_between_center">
                <span>已发布</span>
                <span>{{ number_format(scope.row[item.key].publish_cost) }}</span>
              </div>
              <div class="flex_between_center">
                <span>挂链推广费</span>
                <span>{{ number_format(scope.row[item.key].link_cost) }}</span>
              </div>
              <div class="flex_between_center">
                <span>挂链销售额</span>
                <span>{{ number_format(scope.row[item.key].link_sales_amount) }}</span>
              </div>
              <div class="flex_between_center">
                <span>推广数</span>
                <span>{{ scope.row[item.key].promote_count }}</span>
              </div>
            </template>
          </el-table-column>
        </template>
      </div>
      <div v-else>
        <template v-for="(item,index) in field_list">
          <el-table-column v-if="index===0" :fixed="index===0" :label="item.value" :key="index" :sortable="false" :prop="item.key" align="left" min-width="80">
            <template slot-scope="scope">
              <div v-if="scope.row[item.key] && scope.row[item.key].is_column_head === 'True'">{{ scope.row[item.key].amount }}</div>
            </template>
          </el-table-column>
          <!-- :sort-change="sortMethod" -->
          <el-table-column v-else :label="item.value" :key="index" :prop="item.key" sortable="custom" align="right" min-width="100">
            <template slot-scope="scope">
              <div v-if="scope.row[item.key] && scope.row[item.key].is_column_head === 'True'">{{ scope.row[item.key].amount }}</div>
              <div v-if="scope.row[item.key] && scope.row[item.key].amount && scope.row[item.key].is_column_head === 'False'">{{ number_format(scope.row[item.key].amount) }}</div>
              <div v-if="scope.row[item.key] && scope.row[item.key].rate" :class="canDownLoad == scope.row.onlyId && columnProperty == `${item.key}`?'flex_between_center':'text-right'">
                <i v-if="canDownLoad == scope.row.onlyId && columnProperty == `${item.key}`" class="el-icon-download white cp" style="background:#42b983;border:1px solid #42b983;border-radius:100px;padding:1px;" @click="handleDownload(scope.row,item.key)"></i>
                <span>{{ scope.row[item.key].rate }}</span>
              </div>
            </template>
          </el-table-column>
        </template>
      </div>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
      </div>
    </Contextmenu>
    <pagination v-show="total>0&&((count_side==='product'&&listQuery.period !== 'month')||count_side==='work_type'||count_side==='brand' || count_side==='celeb' || count_side==='platform' || count_side==='org')" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetPromoteCountList,
  GetAllCelebPromoteBrand,
  GetPromoteProductListForCount,
  ExportCelebDataByCond,
  GetCelebPromoteMediaInfo,
  ExportCelebPromoteMediaInfo,
  GetCelebPromoteProductMonthInfo,
  GetCelebPromoteProductInfo,
  ExportCelebPromoteProductInfo,
  ExportCelebPromoteProductMonthInfo
} from '@/api/mediaPromotion/promotionDataStatistics'
// import { GetAllCelebPromoteBrand, GetPromoteProductListForCount } from '@/api/mediaPromotion/promotionDataStatistics';
import { GetBaseDataByCodetype } from '@/api/common'
import { cloneDeep } from 'lodash'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format, deepClone, addClac } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
import { debounce } from '@/utils/index'
const nowDate = new Date()

export default {
  name: 'PromotionDataStatisticsItem',
  components: { Pagination, AdvancedSearch, Contextmenu, UploadFile, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: 0
    },
    count_side: {
      type: String,
      required: true
    },
    platformCodeList: {
      type: Array,
      default: () => {
        return []
      }
    },
    workTypeList: {
      type: Array,
      default: []
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      exportBtnLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        start_time: `${nowDate.getFullYear()}`
      }, // 搜索条件
      list: [],
      cloneList: [],

      activeTableRow: {},
      field_list: {},
      type: 'create',
      exampleFile: '',
      btnLoading: false,
      dialogUploadVisible: false,
      formdata: {},
      formRules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      multipleSelection: [],
      shopList: [],
      periodList: [],
      brandList: [],
      productList: [],
      canDownLoad: false,
      columnProperty: '',
      acceptanceList: [], // 验收状态
      field_conf: {},
      exportList: {
        'GetPromoteCountList': GetPromoteCountList,
        'ExportCelebPromoteMediaInfo': ExportCelebPromoteMediaInfo,
        'ExportCelebPromoteProductMonthInfo': ExportCelebPromoteProductMonthInfo,
        'ExportCelebPromoteProductInfo': ExportCelebPromoteProductInfo
      },
      scrollTopList: {}
    }
  },
  watch: {
    'listQuery.start_time': {
      handler(newVal, oldVal) {
        if (!this.listQuery.start_time) return
        GetAllCelebPromoteBrand({ year: this.listQuery.start_time.substr(0, 4) }).then(response => {
          if (response.data.res_status_code == 0) {
            this.brandList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      },
      immediate: true
      // deep: true
    }
  },
  mounted() {
    if (this.$refs.table) {
      this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
        this.$refs.menu.closeMenu()
        debounce(this.commonListScrollToTop, 500)()
      })
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    // this.getList();
    if (this.count_side === 'brand') {
      this.$set(this.listQuery, 'checkStatus', 20)
    } else if (this.count_side === 'media') {
      delete this.listQuery.period
      this.$set(this.listQuery, 'start_time', parseTime(new Date(), '{y}-{m}'))
    }
  },
  methods: {
    initListQuery() {
      if (this.listQuery.monthrange) {

      } else {

      }
    },
    getMediaList(tableListQuery) {
      GetCelebPromoteMediaInfo({ ...tableListQuery, ...this.listQuery, count_side: this.count_side }).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.data_list
          this.cloneList = cloneDeep(this.list)
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
          this.$nextTick(() => {
            this.$refs.mediaTable.bodyWrapper.addEventListener('scroll', () => {
              this.$refs.menu.closeMenu()
              debounce(this.commonListScrollToTop, 500)()
            })
            this.$refs['mediaTable'] && this.$refs['mediaTable'].doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    getGoodsMonthList(tableListQuery) {
      GetCelebPromoteProductMonthInfo({ ...tableListQuery, ...this.listQuery, count_side: this.count_side }).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.data_list
          this.cloneList = cloneDeep(this.list)
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
          this.$nextTick(() => {
            if (this.$refs.commonTable) {
              // this.scrollTopList['productmonth'] = 0
              this.$refs.commonTable.bodyWrapper.addEventListener('scroll', () => {
                this.$refs.menu.closeMenu()
                debounce(this.commonListScrollToTop, 500)()
              })
            }
            this.$refs['commonTable'] && this.$refs['commonTable'].doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    getGoodsList() {
      GetCelebPromoteProductInfo({ ...this.listQuery, count_side: this.count_side }).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.body_list
          this.cloneList = cloneDeep(this.list)
          this.field_list = res.data.res_content.head_list
          this.total = res.data.res_content.total_count
          this.$nextTick(() => {
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0
              this.$refs.table.doLayout()
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    // 获取列表
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.initListQuery()
      this.field_list = [] // 先清空
      if (!this.listQuery.start_time) {
        return this.$message({
          type: 'warning',
          message: '请选择时间'
        })
      }
      if (this.count_side === 'media') {
        this.getMediaList(tableListQuery)
      } else if (this.count_side === 'product' && this.listQuery.period === 'month') {
        this.getGoodsMonthList(tableListQuery)
      } else if (this.count_side === 'product' && this.listQuery.period !== 'month') {
        this.getGoodsList()
      } else {
        GetPromoteCountList({ ...this.listQuery, count_side: this.count_side }).then(res => {
          this.listLoading = false
          if (+res.data.res_status_code === 0) {
            this.list = res.data.res_content.body_list
            this.cloneList = cloneDeep(this.list)
            this.field_list = res.data.res_content.head_list
            this.total = res.data.res_content.total_count
            this.$nextTick(() => {
              if (this.$refs.table) {
                this.$refs.table.bodyWrapper.scrollTop = 0
                this.$refs.table.doLayout()
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message, duration: '5000'
            })
          }
        })
      }
    },
    getInfo() {
      // 时间维度
      GetBaseDataByCodetype({ codetype: 'celeb_promote_count_period' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.periodList = response.data.res_content
          if (this.count_side !== 'media') {
            this.$set(this.listQuery, 'period', this.periodList[0].value)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 验收状态
      GetBaseDataByCodetype({ codetype: 'acceptance_status' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.acceptanceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 品牌
      // GetAllCelebPromoteBrand({year: this.listQuery.start_time.substr(0,4)}).then(response => {
      //   if (response.data.res_status_code == 0) {
      //     this.brandList = response.data.res_content;
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: response.data.res_message
      //     })
      //   }
      // })
    },
    handleBrandChange(brand_code) {
      // 商品
      this.$set(this.listQuery, 'product_id', '')
      GetPromoteProductListForCount({ brand_code }).then(response => {
        if (response.data.res_status_code == 0) {
          this.productList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    sortMethod(column) {
      const field = column.prop
      const sortType = column.order
      let firstRecord = {}
      firstRecord = this.list.filter(row => row.is_total === 'True')[0]
      if (sortType === 'ascending') { // 升
        this.list = this.cloneList.sort((a, b) => a[field].amount - b[field].amount)
        this.list.forEach((row, index) => {
          if (row.is_total === 'True') {
            this.list.splice(index, 1)
          }
        })
        this.list.unshift(firstRecord)
      } else if (sortType === 'descending') { // 降
        this.list = this.cloneList.sort((a, b) => b[field].amount - a[field].amount)
        this.list.forEach((row, index) => {
          if (row.is_total === 'True') {
            this.list.splice(index, 1)
          }
        })
        this.list.unshift(firstRecord)
      } else { // null
        this.list = this.cloneList
      }
    },
    onPeriodChange(val) {
      this.total = this.count_side === 'product' && this.field_conf ? 0 : this.total
      this.getList()
      if (val === 'year') {
        this.$set(this.listQuery, 'start_time', `${nowDate.getFullYear()}`)
      } else {
        this.$set(this.listQuery, 'start_time', `${nowDate.getFullYear()}-${nowDate.getMonth() + 1}`)
      }
    },
    handleExport() { // 导出
      this.exportBtnLoading = true
      // let param = {}
      // param = Object.assign(this.listQuery, { count_side: this.count_side })
      let type = 'GetPromoteCountList'
      if (this.count_side === 'media') {
        type = 'ExportCelebPromoteMediaInfo'
      }
      if (this.count_side === 'product') {
        type = this.listQuery.period === 'year' ? 'ExportCelebPromoteProductInfo' : 'ExportCelebPromoteProductMonthInfo'
      }
      this.exportList[type]({ ...this.listQuery, count_side: this.count_side, is_export: true }).then(response => {
        this.exportBtnLoading = false
        if (+response.data.res_status_code === 0) {
          window.open(response.data.res_content)
        } else {
          this.exportBtnLoading = false
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openMenu(row, column, event) {
      // this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row
    },
    parseTime,
    number_format,
    deepClone,
    addClac,
    tableRowClassName(row, index) {
      // 给每条数据添加一个索引
      row.row.index = row.rowIndex
      row.row.onlyId = row.rowIndex
    },
    cellMouseEnter(row, column, cell, event) {
      if (this.count_side == 'brand' && column.property != 'count_side') {
        this.canDownLoad = row.onlyId
        this.columnProperty = column.property
      }
    },
    cellMouseLeave(row, column, cell, event) {
      if (this.count_side == 'brand' && column.property != 'count_side') {
        this.canDownLoad = false
        this.columnProperty = ''
      }
    },
    handleDownload(activeTableRow, key) {
      let arr = []
      let codeArr = []
      if (activeTableRow['count_side']['amount'] == '合计' && activeTableRow.is_total == 'True') {
        arr = deepClone(this.brandList)
      } else {
        arr = this.brandList.filter(item => item.brand_name == activeTableRow['count_side']['amount'])
      }
      codeArr = arr.map(item => item.brand_code)
      const params = {
        brandCodeList: codeArr,
        month: key == 'total' ? '' : key,
        isTotal: key == 'total' ? 1 : 0,
        checkStatus: this.listQuery.checkStatus
      }
      this.listLoading = true
      ExportCelebDataByCond({ ...params }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['publish_count'] = data.map(item => Number(item['publish_count'])) // 已推广发布数
      values['publish_cost'] = data.map(item => Number(item['publish_cost'])) // 已发布推广金额
      values['publish_unusual_day'] = data.map(item => Number(item['publish_unusual_day'])) // 发布异常累计天数
      values['check_count'] = data.map(item => Number(item['check_count'])) // 已验收推广数
      values['check_unusual_day'] = data.map(item => Number(item['check_unusual_day'])) // 验收异常累计天数
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'publish_count':
            sums[index] = this.sum(values['publish_count'])
            break
          case 'publish_cost':
            sums[index] = this.number_format(this.sum(values['publish_cost']))
            break
          case 'publish_unusual_day':
            sums[index] = this.sum(values['publish_unusual_day'])
            break
          case 'check_count':
            sums[index] = this.sum(values['check_count'])
            break
          case 'check_unusual_day':
            sums[index] = this.sum(values['check_unusual_day'])
            break
          default:
            break
        }
      })

      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    /**
     * @description: 获取距顶部滚动高度的方法
     * @param {*}
     * @return {*}
     */
    commonListScrollToTop(type) {
      const key = this.count_side + this.listQuery.period // 生成页面对应的唯一标签页和查询条件（年统计和月统计）
      let scrollTop = 0
      if (this.count_side === 'product' && this.listQuery.period === 'month') {
        scrollTop = this.$refs.commonTable.bodyWrapper.scrollTop // 实时获取el-table组件当前滚动位置，距顶部的滚动高度
      } else if (this.count_side === 'media') {
        scrollTop = this.$refs.mediaTable.bodyWrapper.scrollTop // 实时获取el-table组件当前滚动位置，距顶部的滚动高度
      } else {
        if (this.$refs.table) {
          scrollTop = this.$refs.table.bodyWrapper.scrollTop // 实时获取el-table组件当前滚动位置，距顶部的滚动高度
        }
      }

      key && (this.scrollTopList[key] = scrollTop || 0)
      this.commonListMarkScrollToTop = this.scrollTopList[key] || 0 // 赋值给 this.scrollTop 用于下次进入时调用
    },
    setScrollToTop() {
      if (this.commonListMarkScrollToTop > 0) {
        // const key = this.count_side + this.listQuery.period // 生成页面对应的唯一标签页和查询条件（年统计和月统计）
        setTimeout(() => {
          if (this.count_side === 'product' && this.listQuery.period === 'month') {
            this.$refs.commonTable.bodyWrapper && this.$refs.commonTable.bodyWrapper.scrollTo(0, this.scrollTopList['productmonth'] || 0)
          } else if (this.count_side === 'media') {
            this.$refs.mediaTable.bodyWrapper && this.$refs.mediaTable.bodyWrapper.scrollTo(0, this.commonListMarkScrollToTop)
            // scrollTop = this.$refs.mediaTable.bodyWrapper.scrollTop // 实时获取el-table组件当前滚动位置，距顶部的滚动高度
          } else {
            this.$refs.table.bodyWrapper && this.$refs.table.bodyWrapper.scrollTo(0, this.commonListMarkScrollToTop)
          }
        }, 150)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
.el-table--scrollable-x .el-table__body-wrapper {
    overflow: scroll !important;
    height: 29rem !important;
}
</style>
