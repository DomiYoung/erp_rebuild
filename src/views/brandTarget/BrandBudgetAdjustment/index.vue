<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.adjust_type" clearable filterable placeholder="类型" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in adjustTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="品牌" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
            <el-button class="filter-item" type="primary" @click="showDialog">调整累积预算</el-button>
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :key="0"
      :height="height - 50"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @select="select"
      @select-all="selectAll"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="34"/>
      <el-table-column label="品牌" min-width="100" prop="brand_name"/>
      <el-table-column
        prop="adjust_month"
        label="待调整月份"
        min-width="100"
        align="right"
      />
      <el-table-column label="类型" align="right" min-width="100" prop="adjust_type_name">
        <template slot-scope="scope">
          <span>{{ scope.row.adjust_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="剩余额度"
        show-overflow-tooltip
        align="right"
        min-width="100"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.adjust_type == 1">
            <span>
              媒介剩余额度:{{ number_format(scope.row.media_surplus_budget,0) }},
            </span>
            <span>
              直播剩余额度:{{ number_format(scope.row.live_surplus_budget,0) }}
            </span>
          </span>
          <span v-if="scope.row.adjust_type == 4">
            站内剩余额度:{{ number_format(scope.row.media_surplus_budget,0) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="create_time_yyyymmdd"
        label="创建日期"
        show-overflow-tooltip
        align="right"
      >
        <template slot-scope="scope">
          <span>
            {{ parseTime(scope.row.create_time_yyyymmdd) }}
          </span>
        </template>
      </el-table-column>
    </el-table>
    <!-- 调整累积预算 -->
    <AdjustCumulativeBudget
      ref="AdjustCumulativeBudget"
      :ids="ids"
      :adjust-type="adjust_type"
    />
    <pagination
      v-if="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
  </div>
</template>

<script>
import { GetAddBudgetAdjustData } from '@/api/brandTarget/brandBudgetAdjustment'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import AdjustCumulativeBudget from '@/views/brandTarget/components/AdjustCumulativeBudget'
import { number_format, parseTime } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import { GetAllCelebPromoteBrand } from '@/api/mediaPromotion/promotionDataStatistics'
import AdvancedSearch from '@/components/AdvancedSearch'

export default {
  name: 'BrandBudgetAdjustment',
  components: {
    Pagination,
    AdjustCumulativeBudget,
    AdvancedSearch
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      ids: '',
      list: [],
      listLoading: false,
      month: undefined,
      multipleSelection: [],
      adjustTypeList: [],
      brandList: [],
      adjust_type: undefined
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'celeb_brand_add_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.adjustTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 品牌
      GetAllCelebPromoteBrand().then(response => {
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 获取列表
    async getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.sync_status) {
        listQuery.sync_status = listQuery.sync_status.join(',')
      }
      const res = await GetAddBudgetAdjustData(listQuery)
      if (res.data.res_status_code == 0) {
        this.list = res.data.res_content.data_list
        this.total = res.data.res_content.total_count
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0
        }
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message,
          duration: '5000'
        })
      }
      this.listLoading = false
    },
    showDialog() {
      if (this.ids === '') return this.$message.warning('请先选择品牌')
      this.$refs.AdjustCumulativeBudget.handleOpenDialog()
    },
    select(selection, row) {
      if (selection.length == 0) return
      this.month = selection[0].adjust_month
      this.adjust_type = selection[0].adjust_type
      selection = selection.filter(element => {
        if (element.adjust_month !== this.month) {
          this.$message.warning('必须选择同一月份')
          this.$refs.table.toggleRowSelection(element, false)
        }
        if (element.adjust_type !== this.adjust_type) {
          this.$message.warning('必须选择同一类型')
          this.$refs.table.toggleRowSelection(element, false)
        }
        return element.adjust_month === this.month && element.adjust_type == this.adjust_type
      })
      const ids = selection.map(item => {
        return item.id
      })
      this.ids = ids.join(',')
    },
    selectAll(selection) {
      if (selection.length == 0) return
      this.month = selection[0].adjust_month
      this.adjust_type = selection[0].adjust_type
      selection.forEach(element => {
        if (element.adjust_month !== this.month) {
          this.$message.warning('必须选择同一月份')
          this.$refs.table.clearSelection()
        }
        if (element.adjust_type !== this.adjust_type) {
          this.$message.warning('必须选择同一类型')
          this.$refs.table.clearSelection()
        }
      })
      this.select(selection)
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
      this.multipleSelection = this.multipleSelection.filter(ele => {
        return this.ids.includes(ele.id)
      })
      if (this.multipleSelection.length == 0) this.ids = ''
    },
    number_format,
    parseTime
  }
}
</script>
