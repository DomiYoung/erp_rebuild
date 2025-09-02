<!-- 推广记录 -->
<template>
  <div class="container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="true" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.cele_work_type" clearable filterable placeholder="形式" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.cele_work_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.promote_type" clearable filterable placeholder="类型" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.promote_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="品牌" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" @change="handleBrandChange">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-select v-trim v-model="listQuery.wdt_spec_no" clearable filterable placeholder="全部商品" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in productList" :key="item.product_id" :label="item.goods_name" :value="item.product_id"/>
          </el-select>
          <span class="filter-item">
            <el-date-picker
              v-trim
              v-model="listQuery.launch_date"
              style="width: 250px;"
              type="daterange"
              unlink-panels
              range-separator="-"
              start-placeholder="投放开始日期"
              end-placeholder="投放结束日期"
              value-format="yyyy-MM-dd"
              @keyup.enter.native="handleFilter"/>
          </span>
          <el-select v-trim v-model="listQuery.project_user_id" clearable filterable placeholder="负责人" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in projectUserList" :key="item.key" :label="item.value" :value="item.key"/>
          </el-select>
          <el-input v-trim v-model="listQuery.work_no" placeholder="推广号" clearable filterable style="width: 130px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button icon="el-icon-search" class="filter-item primary-btn" type="primary" @click="handleFilter"/>
          <div>
            <el-button
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-download"
              @click="handleExport">导出</el-button>
          </div>
        </div>
        <div slot="searchList" class="searchList" >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="方案名" prop="project_name">
                  <el-input v-trim v-model="listQuery.project_name" placeholder="方案名" clearable filterable style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="商品编号" prop="wdt_spec_no">
                  <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="方案名" clearable filterable style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="预计投放" prop="publish_time">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.publish_time"
                    type="daterange"
                    unlink-panels
                    range-separator="-"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                  />
                </el-form-item>
              </el-col>
              <!-- <el-col :span="12">
                <el-form-item label="合作状态" prop="promote_status">
                  <el-select v-trim v-model="listQuery.promote_type" clearable filterable placeholder="合作状态" style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.celeb_promote_work_status" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col> -->
              <el-col :span="12">
                <el-form-item label="推广创建" prop="create_time">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.create_time"
                    type="daterange"
                    unlink-panels
                    range-separator="-"
                    value-format="yyyy-MM-dd"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    style="width: 100%;"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable :list="list" :total="total" :field-conf="field_conf" :list-loading="listLoading" :list-query="listQuery" height="60vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="check_status_name" slot-scope="slotProps">
        <span>{{ slotProps.row.check_status_name }}</span>
        <el-link v-if="slotProps.row.check_status_name=='验收完成'" type="primary" @click="handleView(slotProps.row)">查看详情</el-link>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
      </div>
    </Contextmenu>
    <!-- 一般推广验收 -->
    <PromotionAccept
      ref="PromotionAccept"
      :flag-detail="true"
      :accept-obj="activeTableRow"
    />
    <!-- 直播推广验收 -->
    <LiveAccept
      ref="LiveAccept"
      :flag-detail="true"
      :accept-obj="activeTableRow"
    />
  </div>
</template>
<script>
import {
  GetCelebrityPromoteList,
  GetPromoteProjectResponsible
} from '@/api/internetCelebrityRoom/internetCelebrityPlatform'
import { GetBaseData } from '@/api/common'
import { GetAllCelebPromoteBrand, GetPromoteProductListForCount } from '@/api/mediaPromotion/promotionDataStatistics'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import PromotionAccept from '@/views/mediaPromotion/PromoteImplementation/PromotionAccept' // 一般推广验收
import LiveAccept from '@/views/mediaPromotion/PromoteImplementation/LiveAccept' // 直播推广验收
export default {
  name: 'InternetCelebrityPlatformPromotion',
  components: { AdvancedSearch, Contextmenu, CommonTable, PromotionAccept, LiveAccept },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    celebrity_id: {
      type: [String, Number],
      require: true
    },
    platform_id: {
      type: [String, Number],
      require: true
    },
    type: String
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
        cele_work_type: '',
        promote_type: '',
        brand_code: '',
        wdt_spec_no: '',
        launch_date: [],
        project_name: '',
        publish_time: '',
        promote_status: '',
        create_time: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      actionType: 'create',
      baseInfo: {
        cele_work_type: [],
        promote_type: []
      },
      brandList: [],
      productList: [],
      projectUserList: []
    }
  },
  mounted() {
    this.getList()
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.launch_date) {
        this.$set(this.listQuery, 'launch_date_actual_from', this.listQuery.launch_date[0])
        this.$set(this.listQuery, 'launch_date_actual_to', this.listQuery.launch_date[1])
      } else {
        this.$set(this.listQuery, 'launch_date_actual_from', '')
        this.$set(this.listQuery, 'launch_date_actual_to', '')
      }
      if (this.listQuery.publish_time) {
        this.$set(this.listQuery, 'publish_time_from', this.listQuery.publish_time[0])
        this.$set(this.listQuery, 'publish_time_to', this.listQuery.publish_time[1])
      } else {
        this.$set(this.listQuery, 'publish_time_from', '')
        this.$set(this.listQuery, 'publish_time_to', '')
      }
      if (this.listQuery.create_time) {
        this.$set(this.listQuery, 'create_time_from', this.listQuery.create_time[0])
        this.$set(this.listQuery, 'create_time_to', this.listQuery.create_time[1])
      } else {
        this.$set(this.listQuery, 'create_time_from', '')
        this.$set(this.listQuery, 'create_time_to', '')
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      if (this.type == 'platform') {
        this.listQuery.platform_id = this.platform_id
        this.listQuery.celebrity_id = ''
      } else if (this.type == 'celebrity') {
        this.listQuery.celebrity_id = this.celebrity_id
        this.listQuery.platform_id = ''
      }
      GetCelebrityPromoteList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetBaseData({ codetypes: 'cele_work_type,promote_type,celeb_promote_work_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
      GetPromoteProjectResponsible().then(response => {
        if (response.data.res_status_code == 0) {
          this.projectUserList = response.data.res_content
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
    handleExport() {
      this.initListQuery()
      GetSourceOrder({ ...this.listQuery, export: 1 }).then(response => {
        if (response.data.res_status_code == 0) {
          const a = document.createElement('a')
          a.setAttribute('download', '')
          a.setAttribute('href', response.data.res_content)
          a.click()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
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
    // 验收详情
    handleView(row) {
      // 推广验收只有单个
      this.activeTableRow = row
      this.activeTableRow.work_id = row.id
      this.$nextTick(() => {
        // 一般推广验收
        if (row.work_type === 1) {
          this.$refs.LiveAccept.handleOpen()
        } else {
          this.$refs.PromotionAccept.handleOpen()
        }
      })
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime,
    amountFormat,
    checkPermissionByMeta
  }
}
</script>

<style lang="scss" scoped>
.filter-container {
  padding: 10px 0;
}
.separator {
  display: inline-block;
  height: 100%;
  padding: 0 5px;
  margin: 0;
  text-align: center;
  line-height: 28px;
  font-size: 14px;
  color: #303133;
  vertical-align: top;
}
</style>
