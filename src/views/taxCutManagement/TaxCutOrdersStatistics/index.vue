<!-- 降税订单统计 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker
              v-trim
              v-model="listQuery.date"
              :picker-options="pickerOptions"
              style="width: 220px;"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="-"
              start-placeholder="开始日期"
              end-placeholder="结束日期"/>
          </span>
          <el-select v-trim v-model="listQuery.business_channel_list" clearable filterable multiple collapse-tags placeholder="渠道" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in channelList" :key="item.business_channel" :label="item.business_channel_name" :value="item.business_channel"/>
          </el-select>
          <el-select v-trim v-model="listQuery.shop_no_list" clearable filterable multiple collapse-tags placeholder="店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_code_list" clearable filterable multiple collapse-tags placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-input v-trim v-model="listQuery.trade_no" placeholder="订单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="商品编号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.is_shared" :true-label="1" :false-label="0" style="margin-right:10px;">有降税处理</el-checkbox>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <!-- <el-button class="filter-item" icon="el-icon-download" type="primary" @click="handleDownLoad" :loading="downloadBtnLoading">下载报表</el-button> -->
        </div>
        <div slot="searchList">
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
      :height="height-summaryHeight"
      :show-summary="summary"
      :summary-method="getSummaries"
      class="tableStyle2"
      border
      stripe
      fit
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @current-change="handleCurrentChange">
      <!-- <el-table-column
        label=" "
        align="center"
        width="50">
        <template slot-scope="scope">
          <span v-if="scope.row.is_select" class="el-icon-caret-right" style="font-size:16px;color:#F59A23"></span>
          <span v-else>{{ (listQuery.page_no - 1) * listQuery.page_size + scope.$index + 1 }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="JY单号" width="140" align="left" prop="trade_no">
        <template slot-scope="scope">
          <!-- <span>{{ scope.row.trade_no }}</span> -->
          <span class="cp minuscolor bold" @click="handleDetail(scope.row)">{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="渠道" width="100" align="left" prop="business_channel_name">
        <template slot-scope="scope">
          <span>{{ scope.row.business_channel_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名称" align="left" min-width="120" prop="shop_name">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库名称" min-width="160" align="left" prop="warehouse_name">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="有无降税处理" width="100" align="center" prop="is_shared">
        <template slot-scope="scope">
          <span>{{ scope.row.is_shared ? '有' : '无' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货数量" width="100" align="right" prop="consign_num">
        <template slot="header" slot-scope="scope">
          <span>发货数量</span>
          <el-tooltip :content="renderHeaderList[0].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.consign_num }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='分摊后总额' width="100" align="right" prop="share_amount">
      <template slot="header" slot-scope="scope">
        <span>分摊后总额</span>
        <el-tooltip effect="dark" :content="renderHeaderList[6].memo" placement="top">
          <i class="el-icon-info"></i>
        </el-tooltip>
      </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.share_amount) }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="邮费" width="100" align="right" prop="share_post">
        <template slot="header" slot-scope="scope">
          <span>邮费</span>
          <el-tooltip :content="renderHeaderList[2].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.share_post) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="正装处理后金额" width="120" align="right" prop="share_amount_after">
        <template slot="header" slot-scope="scope">
          <span>正装处理后金额</span>
          <el-tooltip :content="renderHeaderList[6].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.share_amount_after) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="总成本" width="100" align="right" prop="total_cost">
        <template slot="header" slot-scope="scope">
          <span>总成本</span>
          <el-tooltip :content="renderHeaderList[3].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.total_cost) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预估税费" width="120" align="right" prop="share_tax_after">
        <template slot="header" slot-scope="scope">
          <span>预估税费</span>
          <el-tooltip :content="renderHeaderList[7].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.share_tax_after) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="毛利" width="100" align="right" prop="profit">
        <template slot="header" slot-scope="scope">
          <span>毛利</span>
          <el-tooltip :content="renderHeaderList[8].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.profit) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="毛利率" width="100" align="right" prop="profit_rate">
        <template slot="header" slot-scope="scope">
          <span>毛利率</span>
          <el-tooltip :content="renderHeaderList[9].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.profit_rate * 100) }} %</span>
        </template>
      </el-table-column>
      <el-table-column label="退货数量" width="100" align="right" prop="refund_num">
        <template slot="header" slot-scope="scope">
          <span>退货数量</span>
          <el-tooltip :content="renderHeaderList[10].memo" effect="dark" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.refund_num }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.is_main === undefined" size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetOrderList, GetBusinessChannelList } from '@/api/eeTaxCut/taxCutOrdersStatistics'
import { GetBaseDataByCodetype, GetShopList, GetWarehouseList, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import _ from 'lodash'
export default {
  name: 'TaxCutOrdersStatistics',
  components: { Pagination, AdvancedSearch, Contextmenu, UploadFile },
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
      sum_data: {},
      listLoading: true, // 加载loading
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date(new Date().getTime() - 24 * 60 * 60 * 1000)
            const start = new Date(new Date().getTime() - 24 * 60 * 60 * 1000)
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date(new Date().getTime() - 24 * 60 * 60 * 1000)
            const start = new Date(new Date().getTime() - 24 * 60 * 60 * 1000)
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date(new Date().getTime() - 24 * 60 * 60 * 1000)
            const start = new Date(new Date().getTime() - 24 * 60 * 60 * 1000)
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
            picker.$emit('pick', [start, end])
          }
        }]
      },
      summary: false,
      summaryHeight: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        date: [parseTime((new Date(new Date().getTime() - 24 * 60 * 60 * 1000).getTime() - 3600 * 1000 * 24 * 7), '{y}-{m}-{d}'), parseTime(new Date(new Date().getTime() - 24 * 60 * 60 * 1000), '{y}-{m}-{d}')],
        shop_no_list: [],
        is_shared: 0,
        business_channel_list: [],
        brand_code_list: []
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      action_flag: [
        { label: '全部状态', value: '' },
        { label: '停用', value: '0' },
        { label: '正常', value: '1' }
      ],
      type: 'create',
      exampleFile: '',
      btnLoading: false,
      dialogUploadVisible: false,
      formdata: {},
      formRules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      multipleSelection: [],
      shopList: [], // 店铺
      warehouseList: [],
      goodsList: [],
      brandList: [],
      channelList: [],
      downloadBtnLoading: false,
      scrollTop: undefined,
      renderHeaderList: [
        { name: '发货数量', memo: '发货数量即已出库的商品数量' },
        { name: '销售均价', memo: '销售均价=处理后金额/已发货数量' },
        { name: '邮费', memo: '邮费=订单内正装品运费+小样运费之和' },
        { name: '总成本', memo: '总成本=出库成本*数量+小样出库成本*数量（每笔订单的出库成本可能不一致）' },
        { name: '正装处理前金额', memo: '处理前金额，取旺店通商品分摊后总价' },
        { name: '小样金额', memo: '小样金额，取旺店通小样商品分摊后总价' },
        { name: '正装处理后金额', memo: '处理后金额=处理前金额+小样销售金额分摊比例+小样运费分摊比例+正装运费' },
        { name: '预估税费', memo: '预估税费，按目前系统计算逻辑预估每个单品的税费（含小样税费）' },
        { name: '毛利', memo: '毛利=处理后金额-正装成本-小样成本-预估税费' },
        { name: '毛利率', memo: '毛利率=毛利额/处理后金额' },
        { name: '退货数量', memo: '退货数量，取退货管理内的退货数量' }
      ],
      brandList: []
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', (res) => {
      this.$refs.menu.closeMenu()
      this.scrollTop = res.target.scrollTop
    }, false)
  },
  activated() {
    this.$nextTick(() => {
      const scrollTop = this.$el.querySelector('.el-table__body-wrapper')
      scrollTop.scrollTop = this.scrollTop
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.date && this.listQuery.date.length > 0) {
        this.$set(this.listQuery, 'date_from', this.listQuery.date[0])
        this.$set(this.listQuery, 'date_to', this.listQuery.date[1])
      } else {
        this.$set(this.listQuery, 'date_from', '')
        this.$set(this.listQuery, 'date_to', '')
      }
      this.$set(this.listQuery, 'shop_no', this.listQuery.shop_no_list.join())
      this.$set(this.listQuery, 'business_channel', this.listQuery.business_channel_list.join())
      this.$set(this.listQuery, 'brand_code', this.listQuery.brand_code_list.join())
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetOrderList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.sum_data
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    getInfo() {
      // 店铺
      GetShopList({ codetype: 'combined_state' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 仓库
      GetWarehouseList({}).then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 渠道
      GetBusinessChannelList().then(response => {
        if (response.data.res_status_code == 0) {
          this.channelList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 品牌
      GetBrandList({ is_use: false }).then(response => {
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
    handleDetail(row) {
      this.$router.push({
        name: 'taxCutOrdersStatisticsDetail',
        query: {
          trade_no: row.trade_no,
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          parent_t: this.$route.query.t
        }
      })
    },
    handleDownLoad() {
      this.downloadBtnLoading = true
      this.initListQuery()
      ExportStatisticList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.downloadBtnLoading = false
      })
    },
    handleCurrentChange(row) {
      this.list.forEach(item => {
        this.$set(item, 'is_select', false)
      })
      this.$set(row, 'is_select', true)
      this.$refs.table.toggleRowSelection(row)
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
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.table.setCurrentRow(row) // 选中当前行
      this.activeTableRow = row
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '合计：'
          return
        }
        switch (column.property) {
          case 'consign_num':
            sums[index] = this.sum_data.consign_num
            break

          case 'share_amount':
            sums[index] = number_format(this.sum_data.share_amount)
            break
          case 'share_post':
            sums[index] = number_format(this.sum_data.share_post)
            break
          case 'total_cost':
            sums[index] = number_format(this.sum_data.total_cost)
            break
          case 'share_tax_after':
            sums[index] = number_format(this.sum_data.share_tax_after)
            break
          case 'share_amount_after':
            sums[index] = number_format(this.sum_data.share_amount_after)
            break
          case 'profit':
            sums[index] = number_format(this.sum_data.profit)
            break
          case 'profit_rate':
            sums[index] = `${number_format(this.sum_data.profit / this.sum_data.share_amount_after * 100)} %`
            break
          case 'refund_num':
            sums[index] = this.sum_data.refund_num
            break

          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    parseTime,
    number_format
  }
}
</script>
<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
</style>
