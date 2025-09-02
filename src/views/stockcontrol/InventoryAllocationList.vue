<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.status" filterable placeholder="推送状态" style="width:100px;" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter">
            <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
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
          <el-input v-trim v-model="listQuery.stockin_no" placeholder="请输入入库单号" clearable filterable style="width: 190px;" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.purchase_no" placeholder="请输入采购单号" clearable filterable style="width: 190px;" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
          <el-button type="primary" icon="el-icon-download" class="filter-item" @click="handleDownload">导出</el-button>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <!-- 筛选项-->
              <el-col :span="12">
                <el-form-item label="采购供应商" prop="purchase_provider_id">
                  <SupplierTemplate :logistics-id-prop.sync="listQuery.purchase_provider_id" :distinguish="2" :ten-data-flag="false" @change="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <!-- <el-form-item label="采购日期" prop="time2">
                  <el-date-picker value-format="yyyy-MM-dd" @change="handleFilter" v-trim v-model="listQuery.time2" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="采购日期起" end-placeholder="采购日期止">
                  </el-date-picker>
                </el-form-item> -->
                <el-form-item label="分摊金额" prop="share_amount_rmb_start">
                  <!-- <el-switch v-trim v-model="listQuery.share_flag" @change="handleFilter" :active-value="true" :inactive-value="false">
                  </el-switch> -->
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.share_amount_rmb_start" placeholder="分摊金额起" clearable filterable class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter" />
                  </el-col>
                  <el-col :span="2" style="text-align:center;">
                    --
                  </el-col>
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.share_amount_rmb_end" placeholder="分摊金额止" clearable filterable class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter" />
                  </el-col>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="入库仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" style="width:100%;" clearable filterable placeholder="选择仓库" @change="handleFilter">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="入库日期" prop="time1">
                  <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="入库日期起" end-placeholder="入库日期止" @change="handleFilter"/>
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
      @header-dragend="handleDragent"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='purchase_count'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.purchase_count,0) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='stockin_order_no'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span class="underline cp linkcolor" @click="handleEdit(scope.row)">{{ scope.row.stockin_order_no }}</span>
          </template>
        </el-table-column>
        <!-- 入库金额 -->
        <el-table-column v-else-if="item.field_code=='goods_amount'" :label="item.field_name" :fixed="item.freeze_type==''?false:item.freeze_type" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.goods_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 运费占比 -->
        <el-table-column v-else-if="item.field_code=='freight_ratio'" :label="item.field_name" :fixed="item.freeze_type==''?false:item.freeze_type" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ (scope.row.freight_ratio * 100).toFixed(4) + '%' }}</span>
          </template>
        </el-table-column>
        <!-- 采购供应商 -->
        <el-table-column v-else-if="item.field_code=='provider_name'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.provider_name }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='stockin_count'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.stockin_count,0) }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column v-else-if="item.field_code=='share_amount_rmb'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.share_amount_rmb)}}</span>
          </template>
        </el-table-column> -->
        <el-table-column v-else-if="item.field_code=='share_amount_rmb'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.share_amount_rmb) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='share_per_rmb'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.share_per_rmb) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='update_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='stockin_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.stockin_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status==0" type="primary" size="mini">等待推送</el-tag>
            <el-tag v-if="scope.row.status==2" type="danger" size="mini">不推送</el-tag>
            <el-tag v-if="scope.row.status==4" type="primary" size="mini">暂停推送</el-tag>
            <el-tag v-if="scope.row.status==5" type="success" size="mini">已推送</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleEdit(activeTableRow)">
          <span>查看分摊历史记录</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
    <Recombination ref="Recombination" :btn-prev="detailObj.prev" :btn-next="detailObj.next" width="1300" title="查看入库单分摊历史记录" @handleArrowUp="handleArrowUp" @handleArrowDown="handleArrowDown" @handleArrowReresh="handleArrowReresh" @handleBeforeClose="handleBeforeClose">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div v-show="show">
            <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="入库单号:" prop="stockin_no">
                    <span>{{ detailObj.stockin_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="采购单号:" prop="purchase_no">
                    <span>{{ detailObj.purchase_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="入库日期:" prop="stockin_time">
                    <span>{{ parseTime(detailObj.stockin_time) }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <div style="position:relative;min-height:500px;" class="sharebox">
                  <div style="position:absolute;width:100%">
                    <el-table
                      v-show="tableshow"
                      ref="tabledetail"
                      :key="1"
                      :data="detailObj.data"
                      :height="500"
                      :expand-row-keys="activeRow"
                      class="tableStyle2"
                      row-key="id"
                      border
                      fit
                      stripe
                      highlight-current-row
                      style="width:100%"
                      header-cell-class-name="headerstyle2">
                      <el-table-column label="采购数量" prop="purchase_count" align="right">
                        <template slot-scope="scope">
                          <span>{{ number_format(scope.row.purchase_count,0) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="未入库数量" prop="not_stockined_count" align="right">
                        <template slot-scope="scope">
                          <span>{{ number_format(scope.row.not_stockined_count,0) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="本次入库数量" prop="stockin_count" align="right">
                        <template slot-scope="scope">
                          <span>{{ number_format(scope.row.stockin_count,0) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="本次分摊NC金额(￥)" prop="share_amount_rmb" align="right">
                        <template slot-scope="scope">
                          <el-popover ref="popover" placement="bottom" trigger="hover" @show="getShareDetailList(scope.row)">
                            <el-table :data="shareDetailList" :show-summary="true" :summary-method="getSummaries" class="tableStyle2" height="300" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
                              <el-table-column width="80" property="id" label="费用单id"/>
                              <el-table-column width="100" property="fee_type_name" label="费用单类型"/>
                              <el-table-column width="60" property="currency_code" label="币种"/>
                              <el-table-column width="80" property="lading_share_amount" align="right" label="费用单金额">
                                <template slot-scope="scope">
                                  <span>{{ amountFormat(scope.row.lading_share_amount ) }}</span>
                                </template>
                              </el-table-column>
                              <el-table-column width="60" property="share_type" label="分摊类型">
                                <template slot-scope="scope">
                                  <span>{{ scope.row.share_type==0?'毛重':'数量' }}</span>
                                </template>
                              </el-table-column>
                              <el-table-column width="100" property="share_count" align="right" label="分摊数量/重量">
                                <template slot-scope="scope">
                                  <span>{{ number_format(scope.row.share_count,0) }}</span>
                                </template>
                              </el-table-column>
                              <el-table-column width="100" property="share_rate" label="分摊比例"/>
                              <el-table-column width="80" property="purchase_share_amount" align="right" label="分摊金额">
                                <template slot-scope="scope">
                                  <span>{{ amountFormat(scope.row.purchase_share_amount) }}</span>
                                </template>
                              </el-table-column>
                              <el-table-column width="120" property="stockin_share_amount" align="right" label="本次入库分摊金额">
                                <template slot-scope="scope">
                                  <span>{{ amountFormat(scope.row.stockin_share_amount) }}</span>
                                </template>
                              </el-table-column>
                              <el-table-column width="150" property="stockin_share_amount_rmb" align="right" label="本次入库分摊金额(￥)">
                                <template slot-scope="scope">
                                  <span>{{ amountFormat(scope.row.stockin_share_amount_rmb) }}</span>
                                </template>
                              </el-table-column>
                              <el-table-column width="100" property="status" label="推送状态">
                                <template slot-scope="scope">
                                  <el-tag v-if="scope.row.status==0" type="primary" size="mini">等待推送</el-tag>
                                  <el-tag v-if="scope.row.status==2" type="danger" size="mini">不推送</el-tag>
                                  <el-tag v-if="scope.row.status==4" type="primary" size="mini">暂停推送</el-tag>
                                  <el-tag v-if="scope.row.status==5" type="success" size="mini">已推送</el-tag>
                                </template>
                              </el-table-column>
                            </el-table>
                            <span slot="reference" class="underline cp linkcolor">{{ amountFormat(scope.row.share_amount_rmb) }}</span>
                          </el-popover>
                        </template>
                      </el-table-column>
                      <el-table-column label="分摊NC单价(￥)" prop="share_per_rmb" align="right">
                        <template slot-scope="scope">
                          <span>{{ amountFormat(scope.row.share_per_rmb) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="NC推送状态" prop="status" align="center">
                        <template slot-scope="scope">
                          <el-tag v-if="scope.row.status==0" type="primary" size="mini">等待推送</el-tag>
                          <el-tag v-if="scope.row.status==2" type="danger" size="mini">不推送</el-tag>
                          <el-tag v-if="scope.row.status==4" type="primary" size="mini">暂停推送</el-tag>
                          <el-tag v-if="scope.row.status==5" type="success" size="mini">已推送</el-tag>
                        </template>
                      </el-table-column>
                      <el-table-column label="分摊日期" prop="create_time" align="left">
                        <template slot-scope="scope">
                          <span>{{ parseTime(scope.row.create_time) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column type="expand" width="1">
                        <template slot-scope="scope">
                          <div v-if="scope.$index==0" class="fr">
                            <el-button v-if="scope.row.status==4" type="primary" size="mini" round @click="handlePush(scope.row,0)">恢复自动推送</el-button>
                            <el-button type="default" size="mini" round @click="handlePush(scope.row,1)">立即推送</el-button>
                            <el-button v-if="scope.row.status==0" type="primary" size="mini" round @click="handlePush(scope.row,2)">全部暂停推送</el-button>
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                  </div>
                </div>
              </el-row>
            </el-form>
          </div>
        </transition>

      </div>

    </Recombination>
    <pagination v-show="total>0" :small="true" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetStockinShareList,
  GetShareSumaryByStockin,
  GetShareDetailByStockin,
  SyncToNC,
  ExportStockinShareList // 导出
} from '@/api/stockcontrol'
import { GetWarehouseList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Recombination from '@/components/Recombination'
import SupplierTemplate from './components/SupplierTemplate'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'InventoryAllocationList',
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    AdvancedSearch,
    Recombination,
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
        status: -1
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      dialogFormVisible: false,
      formdata: {},
      rules: {},
      status: [
        {
          label: '全部状态',
          value: -1
        },
        {
          label: '等待推送',
          value: 0
        },
        { label: '不推送', value: 2 },
        { label: '暂停推送', value: 4 },
        { label: '已推送', value: 5 }
      ],
      advancedSearchQuery: {},
      detailObj: {},
      shareDetailList: [],
      warehouseList: [],
      show: false,
      tableshow: true,
      activeRow: []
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
    // 获取列表
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.share_start_time = this.listQuery.time[0]
        listQuery.share_end_time = this.listQuery.time[1]
      } else {
        listQuery.share_start_time = ''
        listQuery.share_end_time = ''
      }
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.stockin_start_time = this.listQuery.time1[0]
        listQuery.stockin_end_time = this.listQuery.time1[1]
      } else {
        listQuery.stockin_start_time = ''
        listQuery.stockin_end_time = ''
      }
      GetStockinShareList(listQuery).then(response => {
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
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 导出
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.share_start_time = this.listQuery.time[0]
        listQuery.share_end_time = this.listQuery.time[1]
      } else {
        listQuery.share_start_time = ''
        listQuery.share_end_time = ''
      }
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.stockin_start_time = this.listQuery.time1[0]
        listQuery.stockin_end_time = this.listQuery.time1[1]
      } else {
        listQuery.stockin_start_time = ''
        listQuery.stockin_end_time = ''
      }
      ExportStockinShareList(listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取分摊历史记录
    handleEdit(item) {
      this.formdata = Object.assign({}, item)
      this.$refs.Recombination.handleOpenDialog()
      this.handleHistoryList(this.formdata.stockin_order_no, 0)
    },
    // 获取历史记录
    handleHistoryList(order_no, offset) {
      this.show = false
      GetShareSumaryByStockin({
        stockin_no: order_no,
        offset: offset
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.show = true
          this.detailObj = response.data.res_content
          this.activeRow = []
          this.activeRow.push(response.data.res_content.data[0].id)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取分摊金额
    getShareDetailList(i) {
      GetShareDetailByStockin({
        summary_id: i.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shareDetailList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handlePush(item, code) {
      SyncToNC({
        id: item.id,
        status: code
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.handleHistoryList(this.detailObj.stockin_no, 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleArrowUp() {
      this.handleHistoryList(this.detailObj.stockin_no, -1)
      this.$refs.popover.doClose()
    },
    handleArrowDown() {
      this.handleHistoryList(this.detailObj.stockin_no, 1)
      this.$refs.popover.doClose()
    },
    handleArrowReresh() {
      this.handleHistoryList(this.detailObj.stockin_no, 0)
    },
    handleBeforeClose() {
      console.log('关闭之前')
    },
    // 关闭弹框
    closeDialog() {
      this.$refs.advancedSearch.closeDialog()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    clearQuery() {
      this.listQuery.share_amount_rmb_end = ''
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['lading_share_amount'] = data.map(item =>
        Number(item['lading_share_amount'])
      )
      values['purchase_share_amount'] = data.map(item =>
        Number(item['purchase_share_amount'])
      )
      values['stockin_share_amount'] = data.map(item =>
        Number(item['stockin_share_amount'])
      )
      values['stockin_share_amount_rmb'] = data.map(item =>
        Number(item['stockin_share_amount_rmb'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          case 'lading_share_amount':
            sums[index] = this.sum(values['lading_share_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'purchase_share_amount':
            sums[index] = this.sum(values['purchase_share_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'stockin_share_amount':
            sums[index] = this.sum(values['stockin_share_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          case 'stockin_share_amount_rmb':
            sums[index] = this.sum(values['stockin_share_amount_rmb'])
            sums[index] = this.amountFormat(sums[index])
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    amountFormat,
    number_format,
    parseTime
  }
}
// {"search":[{"type":"input","placeholder":"建单日期","model":"stockin_start_time","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"请输入入库单号/采购单号"},{"type":"input","placeholder":"采购单号","model":"purchase_no"},{"type":"input","placeholder":"入库单号","model":"stockin_no"},{"type":"datepicker","placeholder":"入库日期"},{"type":"select","placeholder":"推送状态","model":"status"},{"type":"datepicker","placeholder":"分摊日期","model":"share_start_time"}],"button":{"add":false,"delete":false,"edit":true},"table":[{"label":"采购数量","prop":"purchase_count","type":"text","content":"purchase_count","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[],"name":"inventoryAllocationList","file":"stockcontrol","pagesize":"50","port":"GetStockinShareList","saveport":"","deleteport":"","iscontextmenu":true,"isCustomize":true}
</script>
<style lang="scss" scoped>
.sharebox {
  .el-table__expanded-cell {
    padding: 10px 5px;
  }
}
</style>

