<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.activity_state" class="filter-item" clearable style="width: 200px;" placeholder="活动状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in activeStatusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_name" collapse-tags class="filter-item" multiple clearable style="width: 200px;" placeholder="品牌" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in activeBrandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-date-picker v-trim v-model="listQuery.time" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="活动开始时间" end-placeholder="活动结束日期" @keyup.enter.native="handleFilter"/>
          <el-input v-trim v-model="listQuery.goods_key" placeholder="商品名称/编码" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button> -->
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动来源" prop="activity_name">
                  <el-input v-trim v-model="listQuery.activity_name" placeholder="请输入活动来源" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="活动仓库" prop="warehouse_name">
                  <el-select v-trim v-model="listQuery.warehouse_name" collapse-tags multiple style="width:100%;" clearable filterable placeholder="请选择活动仓库" @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in activeWarehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动店铺" prop="shop_name">
                  <el-select v-trim v-model="listQuery.shop_name" collapse-tags multiple style="width:100%;" clearable filterable placeholder="请选择活动店铺" @keyup.enter.native="handleFilter" >
                    <el-option v-for="item in activeShopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="活动对象" prop="seller_nickname">
                  <el-input v-trim v-model="listQuery.seller_nickname" placeholder="请输入活动对象" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_id">
                  <el-select v-trim v-model="listQuery.create_user_id" clearable style="width:100%;" class="filter-item" placeholder="创建人" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in createdList" :key="item.create_user_id" :label="item.user_name" :value="item.create_user_id"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建时间" prop="create_time">
                  <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width:100%;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始时间" end-placeholder="结束时间" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-form-item label="备注" prop="goods_note">
                <el-input v-trim v-model="listQuery.goods_note" placeholder="请输入备注" clearable filterable @keyup.enter.native="handleFilter" />
              </el-form-item>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>

    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @header-contextmenu="openHeaderMenu"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @header-dragend="handleDragent">
      <template v-for="(item,index) in field_conf.field_list">
        <!-- 商品名称 -->
        <el-table-column v-if="item.field_code=='goods_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <!-- 指导价 -->
        <el-table-column v-else-if="item.field_code=='guide_price'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.guide_price) }}</span>
          </template>
        </el-table-column>
        <!-- 活动价 -->
        <el-table-column v-else-if="item.field_code=='activity_price'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.activity_price) }}</span>
          </template>
        </el-table-column>
        <!-- 活动来源 -->
        <el-table-column v-else-if="item.field_code=='activity_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.activity_name }}</span>
          </template>
        </el-table-column>
        <!-- 开始时间 -->
        <el-table-column v-else-if="item.field_code=='activity_begin_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.activity_begin_time) }}</span>
          </template>
        </el-table-column>
        <!-- 结束时间 -->
        <el-table-column v-else-if="item.field_code=='activity_end_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.activity_end_time) }}</span>
          </template>
        </el-table-column>
        <!-- 活动状态 -->
        <el-table-column v-else-if="item.field_code=='activity_state'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.activity_state == 10"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">草稿</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 100"><Mkstag :style-css="{color:'#66b488',border:'1px solid #66b488',background:'#e4f1f0'}">已审核</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 20"><Mkstag :style-css="{color:'#88aafa',border:'1px solid #88aafa',background:'#eff4fe'}">审批中</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 30"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">已取消</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 40"><Mkstag :style-css="{color:'#dd8c8c',border:'1px solid #dd8c8c',background:'#faf0f0'}">已驳回</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 50"><Mkstag :style-css="{color:'#dbba6d',border:'1px solid #dbba6d',background:'#fbf7ed'}">未开始</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 60"><Mkstag :style-css="{color:'#9dd16a',border:'1px solid #9dd16a',background:'#f2fae9'}">活动中</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 70"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">已暂停</Mkstag></div>
            <div v-else-if="scope.row.activity_state == 80"><Mkstag :style-css="{color:'#a7a9ad',border:'1px solid #a7a9ad',background:'#f4f4f5'}">已结束</Mkstag></div>
            <div v-else></div>
          </template>
        </el-table-column>
        <!-- 备注 -->
        <el-table-column v-else-if="item.field_code=='goods_note'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_note }}</span>
          </template>
        </el-table-column>
        <!-- 创建时间 -->
        <el-table-column v-else-if="item.field_code=='create_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :show-overflow-tooltip="true" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>

<script>
import {
  GetActivityPriceList,
  GetActivityCreaUserList, // 创建人列表
  GetActivityStateList, // 活动状态
  GetActivityShopList // 活动店铺
} from '@/api/distribution'
import { GetBaseDataByCodetype, GetWarehouseList, GetBrandList  } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Mkstag from '@/components/Mkstag'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ActiveDisplayPage',
  components: {
    Mkstag,
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu
  },
  directives: { waves },
  mixins: [resizableTableMixin],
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
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      summaryHeight: 0,
      field_conf: {},
      sum_data: 0,
      activeStatusList: [], // 活动状态list
      activeBrandList: [], // 品牌list
      activeWarehouseList: [], // 活动仓库list
      activeShopList: [], // 活动店铺list
      createdList: [], // 创建人list
      loadingSerach: false // 远程模糊搜索
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },

  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      // 创建人列表
      GetActivityCreaUserList().then(res => {
        if (res.data.res_status_code == 0) {
          this.createdList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 活动状态接口
      GetActivityStateList().then(res => {
        if (res.data.res_status_code == 0) {
          this.activeStatusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取活动店铺
      GetActivityShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.activeShopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取活动仓库
      GetWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.activeWarehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取活动品牌
      GetBrandList().then(res => {
        if (res.data.res_status_code == 0) {
          this.activeBrandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 导出
    handleDownload() {

    },
    // 请求公用接口
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then(res => {
        if (res.data.res_status_code == 0) {
          this[list] = res.data.res_content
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
      // 活动开始时间，活动结束时间
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.trade_start_time = this.listQuery.time[0]
        listQuery.trade_end_time = this.listQuery.time[1]
      } else {
        listQuery.trade_start_time = ''
        listQuery.trade_end_time = ''
      }
      // 创建时间
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.create_begin_time = this.listQuery.time1[0]
        listQuery.create_end_time = this.listQuery.time1[1]
      } else {
        listQuery.create_begin_time = ''
        listQuery.create_end_time = ''
      }
      // 品牌
      if (listQuery.brand_name && listQuery.brand_name.length > 0) {
        listQuery.brand_name = listQuery.brand_name.join(',')
      }
      // 活动仓库
      if (listQuery.warehouse_name && listQuery.warehouse_name.length > 0) {
        listQuery.warehouse_name = listQuery.warehouse_name.join(',')
      }
      // 活动店铺
      if (listQuery.shop_name && listQuery.shop_name.length > 0) {
        listQuery.shop_name = listQuery.shop_name.join(',')
      }
      GetActivityPriceList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          this.sum_data = res.data.res_content.sum_data
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 清空查询条件
    clearQuery() {
      this.listQuery.time1 = []
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }

  }

}
</script>

<style scoped>
.red{
    color:red;
}
.statistics{
    padding-left:30px;
}
.mr30{
    margin-right:30px;
}
</style>
