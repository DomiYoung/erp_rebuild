<!-- 推广预算审批 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.approval_type" clearable filterable placeholder="全部审批类型" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in approvalTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_name" clearable filterable placeholder="全部品牌" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.value" :label="item.brand_name" :value="item.brand_name"/>
          </el-select>
          <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="状态" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <span class="filter-item">
            <el-date-picker
              v-trim
              v-model="listQuery.start_date"
              type="month"
              value-format="yyyy-MM"
              style="width: 120px;"
              placeholder="选择月"/>
          </span>
          <el-input v-trim v-model="listQuery.start_people" placeholder="输入发起人姓名搜索" clearable filterable style="width: 160px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      class="tableStyle2"
      fit
      border
      :height="height-50" 
stripe 
highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="审批标题" align="left" min-width="200" prop="approval_title">
        <template slot-scope="scope">
          <span class="cp minuscolor bold" @click="handleView(scope.row)">{{ scope.row.approval_title }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" align="left" min-width="200" prop="brand_name">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="类型" align="left" min-width="100" prop="approval_type_name">
        <template slot-scope="scope">
          <span>{{ scope.row.approval_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发起人" align="left" min-width="120" prop="start_people">
        <template slot-scope="scope">
          <span>{{ scope.row.start_people }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发起时间" align="left" min-width="130" prop="start_date">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.start_date) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审批状态" align="left" min-width="200" prop="status_name">
        <template slot-scope="scope">
          <!-- 10处理中 20通过 30拒绝 -->
          <span
            :class="
              scope.row.status===10 ? 'warning-color' :
              scope.row.status===20 ? 'success-color' :
            scope.row.status===30 ? 'danger-color' : 'info-color'"
          >
            {{ scope.row.status_name }}
          </span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <BrandBudgetCheckDetail ref="BrandBudgetCheckDetail" :row-data="activeTableRow" @getList="getList" />
  </div>
</template>
<script>
import {
  GetApprovalInfo
} from '@/api/brandTarget/brandBudgetCheck'
import { GetBaseDataByCodetype } from '@/api/common'
import { GetAllCelebPromoteBrand } from '@/api/mediaPromotion/promotionDataStatistics'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import BrandBudgetCheckDetail from './BrandBudgetCheckDetail'
export default {
  name: 'BrandBudgetCheck',
  components: { Pagination, AdvancedSearch, Contextmenu, UploadFile, BrandBudgetCheckDetail },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        daterange: [],
        status: '10'
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      btnLoading: false,
      dialogUploadVisible: false,
      formdata: {},
      formRules: {},
      approvalTypeList: [],
      brandList: [],
      statusList: [],
      percentag: 150
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.monthrange) {

      } else {

      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetApprovalInfo(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'celeb_brand_budget_approval_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.approvalTypeList = response.data.res_content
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
      // 状态
      GetBaseDataByCodetype({ codetype: 'celeb_brand_budget_approval_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.statusList = response.data.res_content.filter(item => item.action_flag === '1') // 过滤未启用的
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleView(row) {
      this.activeTableRow = row
      this.$nextTick(() => {
        this.$refs.BrandBudgetCheckDetail.handleVisible()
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
    parseTime
  }
}
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
.success-color {
  color: #67C23A;
}
.warning-color {
  color: #E6A23C;
}
.danger-color {
  color: #F56C6C;
}
.info-color {
  color:#909399;
}
</style>
