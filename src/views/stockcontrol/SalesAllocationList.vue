<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker
            v-trim
            v-model="listQuery.time"
            value-format="yyyy-MM-dd"
            type="daterange"
            style="width: 320px;vertical-align: middle;
                    margin-bottom: 10px;"
            range-separator="——"
            start-placeholder="分摊日期起"
            end-placeholder="分摊日期止"
            @change="handleFilter"
            @keyup.enter.native="handleFilter"/>
          <el-input v-trim v-model="listQuery.src_order_no" placeholder="请输入销售单号" clearable filterable style="width: 190px;" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
          <el-button type="primary" icon="el-icon-download" class="filter-item" @click="handleDownload">导出</el-button>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="店铺" prop="shop_no">
                  <el-select v-trim v-model="listQuery.shop_no" class="w100" clearable filterable placeholder="店铺" @keyup.enter.native="handleFilter" @change="handleFilter">
                    <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="分摊金额" prop="share_amount_start">
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.share_amount_start" placeholder="分摊金额起" clearable filterable class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter" />
                  </el-col>
                  <el-col :span="2" style="text-align:center;">
                    --
                  </el-col>
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.share_amount_end" placeholder="分摊金额止" clearable filterable class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter" />
                  </el-col>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="出库仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" class="w100" clearable filterable placeholder="出库仓库" @keyup.enter.native="handleFilter" @change="handleFilter">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="销售日期" prop="time1">
                  <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="销售日期起" end-placeholder="销售日期止" @change="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      class="tableStyle2"
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent">
      <template v-for="(item,index) in field_conf.field_list">
        <!-- 销售总金额 -->
        <el-table-column v-if="item.field_code=='goods_amount'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.goods_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 本次分摊金额 -->
        <el-table-column v-else-if="item.field_code=='share_amount'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-popover
              placement="bottom"
              width="950"
              trigger="click"
              @show="handleShowData(scope.row.src_order_no)">
              <el-table :data="gridData">
                <el-table-column width="100" prop="id" label="费用单id">
                  <template slot-scope="a">
                    <span>{{ a.row.id }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="100" prop="lading_fee_type" label="费用单类型">
                  <template slot-scope="a">
                    <span>{{ a.row.lading_fee_type }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="90" prop="currency_code" label="币种">
                  <template slot-scope="a">
                    <span>{{ a.row.currency_code }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="90" prop="amount" align="right" label="费用单金额">
                  <template slot-scope="a">
                    <span>{{ amountFormat(a.row.amount) }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="100" prop="share_type" label="分摊类型">
                  <template slot-scope="a">
                    <span>{{ a.row.share_type }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="120" prop="share_weight_count" label="分摊数量/重量">
                  <template slot-scope="a">
                    <span>{{ a.row.share_weight_count }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="90" prop="share_rate" label="分摊比例">
                  <template slot-scope="a">
                    <span>{{ a.row.share_rate }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="100" prop="ori_share_amount" align="right" label="本次分摊金额">
                  <template slot-scope="a">
                    <span>{{ amountFormat(a.row.ori_share_amount) }}</span>
                  </template>
                </el-table-column>
                <el-table-column width="120" prop="ori_share_amount_rmb" align="right" label="本次分摊金额(￥)">
                  <template slot-scope="a">
                    <span>{{ amountFormat(a.row.ori_share_amount_rmb) }}</span>
                  </template>
                </el-table-column>
              </el-table>
              <span slot="reference" style="color:#6097d6;text-decoration:underline;cursor:pointer;">{{ amountFormat(scope.row.share_amount) }}</span>
            </el-popover>
          </template>
        </el-table-column>
        <!-- 分摊单价 -->
        <el-table-column v-else-if="item.field_code=='share_unit'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.share_unit) }}</span>
          </template>
        </el-table-column>
        <!-- 最近分摊日期 -->
        <el-table-column v-else-if="item.field_code=='last_share_date'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.last_share_date !== '0001-01-01T00:00:00'">{{ parseTime(scope.row.last_share_date) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :small="true" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>

<script>
import {
  GetJyShareRatioList, // 列表接口
  GetJyShareDetailList // 本次分摊详情接口
} from '@/api/stockcontrol'
import { GetWarehouseList, GetShopList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import SupplierTemplate from './components/SupplierTemplate'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'SalesAllocationList',
  components: {
    Pagination,
    HeaderContextmenu,
    AdvancedSearch,
    SupplierTemplate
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
        direction: '',
        time: [],
        time1: []
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      shopList: [], // 店铺
      warehouseList: [], // 出库仓库
      gridData: [] // 本次分摊金额详情
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.share_time_start = this.listQuery.time[0]
        listQuery.share_time_end = this.listQuery.time[1]
      } else {
        listQuery.share_time_start = ''
        listQuery.share_time_end = ''
      }
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.trade_time_start = this.listQuery.time1[0]
        listQuery.trade_time_end = this.listQuery.time1[1]
      } else {
        listQuery.trade_time_start = ''
        listQuery.trade_time_end = ''
      }
      GetJyShareRatioList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 显示触发
    handleShowData(src_order_no) {
      GetJyShareDetailList({
        src_order_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.gridData = res.data.res_content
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
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.share_time_start = this.listQuery.time[0]
        listQuery.share_time_end = this.listQuery.time[1]
      } else {
        listQuery.share_time_start = ''
        listQuery.share_time_end = ''
      }
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.trade_time_start = this.listQuery.time1[0]
        listQuery.trade_time_end = this.listQuery.time1[1]
      } else {
        listQuery.trade_time_start = ''
        listQuery.trade_time_end = ''
      }
      listQuery.is_export = '1'
      GetJyShareRatioList(listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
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
      this.getList()
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    clearQuery() {
      this.listQuery.share_amount_start = ''
      this.listQuery.share_amount_end = ''
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    amountFormat,
    number_format,
    parseTime
  }
}
</script>

<style scoped>

</style>
