<!--
 * @Descripttion: 单品销售汇总
 * @Author: etong
 * @Date: 2023-07-24 14:29:49
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-10-31 11:18:47
-->
<template>
  <div>
    <div class="filter-container">
      <el-alert title="统计数据来源为每日发货订单汇总，选择'不看虚拟仓'则不包含虚拟仓与'XN|一级分销虚拟单'店铺数据。每日凌晨统计前一日数据。代发店铺发货金额为供货款，其他店铺发货金额为销售金额，成本为实际出库成本" type="info" />
    </div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.statistical_method" filterable placeholder="统计方式" style="width: 200px;" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter">
        <el-option v-for="item in statistical_method" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
      <el-select v-trim v-if="listQuery.statistical_method=='1'||listQuery.statistical_method=='3'" v-model="listQuery.shop_no" clearable filterable multiple placeholder="店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
      </el-select>
      <el-select v-trim v-if="listQuery.statistical_method=='2'||listQuery.statistical_method=='3'" v-model="listQuery.warehouse_no" clearable filterable multiple placeholder="选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
      </el-select>
      <el-select v-trim v-if="listQuery.statistical_method=='4'" v-model="listQuery.channels" clearable filterable multiple placeholder="选择渠道" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in channel" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="货品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.is_total_agent" clearable filterable placeholder="总代/流通/自有" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" @change="changeTotalAgent">
        <el-option v-for="item in is_total_agent" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.brand_code"
        :remote-method="remoteBrand"
        remote
        clearable
        filterable
        multiple
        placeholder="请输入搜索品牌"
        style="width: 250px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
      </el-select>
      <el-select v-trim v-model="listQuery.class_name" clearable filterable placeholder="选择分类" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in goodsName" :key="item.class_name" :label="item.class_name" :value="item.class_name" />
      </el-select>
      <el-select v-trim v-model="listQuery.business_type" clearable filterable placeholder="业务类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopBusinessTypeList" :key="item.value_int" :label="item.name" :value="item.value_int" />
      </el-select>
      <el-date-picker v-trim v-model="listQuery.date_from" type="date" placeholder="选择日期" clearable value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" />
      <el-date-picker v-trim v-model="listQuery.date_to" type="date" placeholder="选择日期" clearable value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="货品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.filtering_virtual_warehouse" :true-label="1" :false-label="0" label="不看虚拟仓" @change="handleFilter" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.filtering_insider_trading" :true-label="1" :false-label="0" label="不看内部交易" @change="handleFilter" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.filtering_virtual_monthly" :true-label="1" :false-label="0" label="按照月份" @change="handleFilter" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="default" round icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :show-summary="summary"
      :summary-method="getSummaries"
      :style="{ height: tableHeight + 'px' }"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      class="tableStyle2"
      header-cell-class-name="headerstyle2"
      @sort-change="sortChange">
      <el-table-column v-if="listQuery.filtering_virtual_monthly==1" label="月份" width="80" sortable="custom" prop="statistic_date" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.statistic_date }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="listQuery.statistical_method=='2'||listQuery.statistical_method=='3'" label="仓库" width="220" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="listQuery.statistical_method=='1'||listQuery.statistical_method=='3'" label="店铺" sortable="custom" prop="shop_name" align="left" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="listQuery.statistical_method=='4'" label="渠道" width="150" sortable="custom" prop="channel_name" align="left">
        <template slot-scope="scope">
          <el-popover placement="right" width="400" trigger="click">
            <div v-loading="noshopLoading">
              未匹配渠道店铺：{{ noshopList }}
            </div>
            <span slot="reference" :class="scope.row.channel_name?'':'underline cp'" @click="!scope.row.channel_name?LookMore(scope.row.goods_no):''">{{ scope.row.channel_name?scope.row.channel_name:'未匹配' }}</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="品牌" width="110" sortable="custom" prop="brand_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="业务类型" width="120" sortable="custom" prop="business_type" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.business_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="分类" width="120" sortable="custom" prop="class_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.class_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" width="110" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品名称" sortable="custom" prop="goods_name" align="left" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="extend_data.is_have_cost_price_right" label="成本均价" width="85" prop="average_cost_price" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.average_cost_price) }}</span>
        </template>
      </el-table-column>

      <el-table-column label="销售均价" width="90" prop="average_price" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.average_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="天猫价格" sortable="custom" width="85" prop="tmall_price" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.tmall_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="折扣" sortable="custom" width="80" prop="discount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.discount*100) }}%</span>
        </template>
      </el-table-column>
      <el-table-column v-if="extend_data.is_have_cost_price_right" label="毛利率" width="90" prop="gross_profit" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.gross_profit*100) }}%</span>
        </template>
      </el-table-column>
      <el-table-column label="发货总量" width="100" sortable="custom" prop="sales_num" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.sales_num,0) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货总金额" width="130" sortable="custom" prop="amount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="退货退款数量" width="120" sortable="custom" prop="refund_num" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.refund_num,0) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="退货退款金额" width="130" sortable="custom" prop="refund_order_amount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.refund_order_amount) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  IndividualSalesSummary,
  ExportList,
  GetBrand
} from '@/api/dataanalysis'
import { GetBrandList } from '@/api/common'
import {
  GetShopByUser,
  GetWarehouseList,
  GetGoodsClassName,
  GetBaseDataByCodetype
} from '@/api/common'
import { GetSalesChannel } from '@/api/systemOperation'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'ItemSold',
  components: { Pagination },
  directives: { waves },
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
        statistical_method: '1',
        filtering_virtual_warehouse: 1,
        date_from: parseTime(new Date().setDate(1), '{y}-{m}-{d}'),
        date_to: parseTime(new Date(), '{y}-{m}-{d}'),
        filtering_insider_trading: 1,
        filtering_virtual_monthly: 1
      }, // 搜索条件
      list: [],
      sum_data: {},
      extend_data: {},
      shopList: [],
      warehouseList: [],
      brandList: [],
      goodsName: [],
      channel: [],
      statistical_method: [
        { label: '按店铺', value: '1' },
        { label: '按仓库', value: '2' },
        { label: '按店铺+仓库', value: '3' },
        { label: '按渠道', value: '4' }
      ],
      summary: false,
      is_total_agent: [
        // { name: '总代', value: '1' },
        // { name: '非总代', value: '2' }
      ],
      noshopList: '',
      noshopLoading: false,
      shopBusinessTypeList: [],
      tableHeight: 0, // 初始高度
      height: '100%'

    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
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
  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 50
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },

    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false }).then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 获取列表
    getList() {
      this.listLoading = true
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(',')
      }
      if (query.brand_code) {
        query.brand_code = query.brand_code.join(',')
      }
      if (query.channels) {
        query.channels = query.channels.join(',')
      }
      IndividualSalesSummary(query).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.sum_data
          this.extend_data = response.data.res_content.extend_data
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.$refs.table && this.$refs.table.doLayout()
            this.summary = true
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetShopByUser().then((response) => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetWarehouseList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetGoodsClassName().then((response) => {
        if (response.data.res_status_code === '0') {
          this.goodsName = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'sales_channel' }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.channel = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'general_sales_generation_products'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.is_total_agent = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'ShopBusinessType' }).then(
        (response) => {
          if (+response.data.res_status_code === 0) {
            this.shopBusinessTypeList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      this.changeTotalAgent()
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
      this.resizeTable() // 重新计算高度
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'sales_num') {
          sums[index] = this.number_format(this.sum_data.sales_num, 0)
        } else if (column.property == 'amount') {
          sums[index] = this.number_format(this.sum_data.amount)
        } else if (column.property == 'average_cost_price') {
          sums[index] = this.number_format(this.sum_data.total_cost_price)
        } else if (column.property == 'average_price') {
          sums[index] = this.number_format(this.sum_data.total_average_price)
        } else if (column.property == 'tmall_price') {
          sums[index] = this.number_format(this.sum_data.total_tmall_price)
        } else if (column.property == 'discount') {
          sums[index] =
            this.number_format(this.sum_data.total_discount * 100) + '%'
        } else if (column.property == 'gross_profit') {
          sums[index] =
            this.number_format(this.sum_data.total_gross_profit * 100) + '%'
        }
        switch (column.property) {
          case 'sales_num':
            sums[index] = this.number_format(this.sum_data.sales_num)
            break
          case 'amount':
            sums[index] = this.number_format(this.sum_data.amount)
            break
          case 'average_cost_price':
            sums[index] = this.number_format(this.sum_data.total_cost_price)
            break
          case 'average_price':
            sums[index] = this.number_format(this.sum_data.total_average_price)
            break
          case 'tmall_price':
            sums[index] = this.number_format(this.sum_data.total_tmall_price)
            break
          case 'discount':
            sums[index] = this.number_format(this.sum_data.total_discount * 100) + '%'
            break
          case 'gross_profit':
            this.number_format(this.sum_data.total_gross_profit * 100) + '%'
            break
          case 'refund_num':
            sums[index] = this.number_format(this.sum_data.refund_num, 0)
            break
          case 'refund_order_amount':
            sums[index] = this.number_format(this.sum_data.refund_order_amount)
            break
          default:
            break
        }
      })
      return sums
    },
    handleDownload() {
      var query = Object.assign({}, this.listQuery) // copy obj
      //  渠道多选需格式化为字符串
      if (query.channels) {
        query.channels = query.channels.join(',')
      }
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(',')
      }
      if (query.brand_code) {
        query.brand_code = query.brand_code.join(',')
      }
      ExportList(query).then((response) => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeTotalAgent() {
      // this.getBrandList()
      // this.$set(this.listQuery, 'brand_code', '')
    },
    // getBrandList() {
    //   let is_total_agent = 0
    //   if (this.listQuery.is_total_agent == 1) is_total_agent = 1
    //   if (this.listQuery.is_total_agent == 2) is_total_agent = 2
    //   if (this.listQuery.is_total_agent == 3) is_total_agent = 3
    //   if (!this.listQuery.is_total_agent) is_total_agent = 0
    //   GetBrand({ is_total_agent: is_total_agent }).then((response) => {
    //     if (response.data.res_status_code === '0') {
    //       this.brandList = response.data.res_content
    //     } else {
    //       this.$message({
    //         type: 'error',
    //         message: response.data.res_message
    //       })
    //     }
    //   })
    // },
    LookMore(goods_no) {
      const query = Object.assign({}, this.listQuery)
      query.goods_no = goods_no
      query.unmatched_shop = 1
      this.noshopLoading = true
      IndividualSalesSummary(query).then((response) => {
        if (response.data.res_status_code == 0) {
          this.noshopLoading = false
          const noshopList = response.data.res_content.data_list
          const shopList = []
          noshopList.forEach((element) => {
            shopList.push(element.shop_name)
          })
          this.noshopList = shopList.join(',')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    number_format
  }
}

</script>
<style lang="scss" scoped>

</style>

