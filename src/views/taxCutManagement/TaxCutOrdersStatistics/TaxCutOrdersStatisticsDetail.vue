<!-- 降税订单详情 -->
<template>
  <div class="container">
    <el-card shadow="hover">
      <el-row>
        <el-col :span="24" style="margin-bottom: 20px;">
          <span class="order-info">订单号: {{ this.list[0]&&this.list[0].trade_no }}</span>
          <span class="order-info">渠道: {{ this.list[0]&&this.list[0].sales_channel }}</span>
          <span class="order-info">店铺名称: {{ this.list[0]&&this.list[0].shop_name }}</span>
          <span class="order-info">发货仓库: {{ this.list[0]&&this.list[0].warehouse_name }}</span>
          <span class="order-info">有无降税处理: {{ this.list[0]&&this.list[0].is_shared ? '有' : '无' }}</span>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-table
            v-loading="listLoading"
            ref="table"
            :key="tableKey"
            :data="list"
            :height="height-summaryHeight"
            :show-summary="summary"
            border
            :summary-method="getSummaries" 
fit 
:row-class-name="tableRowClassName"
            :cell-class-name="tableCellClassName"
            :row-style="tableRowStyle"
            style="width: 100%;"
            header-cell-class-name="headerstyle2"
            @row-contextmenu="openMenu"
            @row-click="openMenu">
            <el-table-column label="商品编码" width="120" align="left" prop="wdt_spec_no">
              <template slot-scope="scope">
                <span v-if="scope.row.is_gift == 0" class="id_main_goods">正</span>
                <span>
                  {{ scope.row.wdt_spec_no }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="商品名称" min-width="200" align="left" prop="goods_name">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="发货数量" width="100" align="right" prop="consign_num">
              <template slot-scope="scope">
                <span>{{ scope.row.consign_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="分摊后总价" width="110" align="right" prop="share_amount_org">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.share_amount_org) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="分摊邮费" width="100" align="right" prop="share_post_org">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.share_post_org) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="处理后金额" width="100" align="right" prop="amount_after">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.amount_after) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="出库总成本" width="110" align="right" prop="cost_price">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.cost_price) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="处理后预估税费" width="100" align="right" prop="tax">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.tax) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="毛利" width="100" align="right" prop="profit">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.profit) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="毛利率" width="100" align="right" prop="profit_rate">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.profit_rate * 100) }} %</span>
              </template>
            </el-table-column>
            <el-table-column label="退货数量" width="100" align="right" prop="refund_num">
              <template slot-scope="scope">
                <span>{{ scope.row.refund_num }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24" class="pd20_0 flex_center_center">
          <div class="detail_bottom">
            <el-col :span="24" class="pd20_0 flex_center_center">
              <back :t="parent_t" link="taxCutOrdersStatistics" />
            </el-col>
          </div>
        </el-col>
      </el-row>
      <Contextmenu ref="menu">
        <div slot="menuList">
        </div>
      </Contextmenu>
      <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
      <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
    </el-card>
  </div>
</template>
<script>
import {
  GetOrderDetails
} from '@/api/eeTaxCut/taxCutOrdersStatistics'
import { } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import Back from '@/components/Back'
import _ from 'lodash'
export default {
  name: 'TaxCutOrdersStatisticsDetail',
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile, Back },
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        daterange: [],
        date: [parseTime((new Date().getTime() - 3600 * 1000 * 24 * 7), '{y}-{m}-{d}'), parseTime(new Date(), '{y}-{m}-{d}')]
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      multipleSelection: [],
      parent_t: this.$route.query.parent_t,
      trade_no: this.$route.query.trade_no,
      summary: false,
      summaryHeight: 0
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
    sortUp(a, b) {
      return a.is_gift - b.is_gift
    },
    groupByOid(list, obj) {
      const clist = _.cloneDeep(list)
      const groups = {}
      clist.forEach(item => {
        const group = [item.oid]
        groups[group] = groups[group] || []
        groups[group].push(item)
      })
      return Object.keys(groups).map(group => {
        return groups[group].sort(this.sortUp) // 排序
      })
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetOrderDetails({ trade_no: this.trade_no }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content
          this.list = _.cloneDeep(this.groupByOid(this.list, 'oid'))
          this.list = _.flattenDeep(this.list)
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
    },
    // 如果gift是1那么就换底色
    tableRowClassName({ row, rowIndex }) {
      if (row.is_gift == 0) {
        return 'success-row'
      } else {
        return 'warning-row'
      }
    },
    // 如果是一个组，就加border
    tableRowStyle({ row, rowIndex }) {
      if (rowIndex + 1 == this.list.length) return
      if (row.oid !== this.list[rowIndex + 1].oid) {
        return { borderBottom: '2px solid #E5E5EA', boxShadow: '3px 3px 3px 1px rgba(0, 0, 0, 0.2)' }
      } else {
        return ''
      }
    },
    // 如果isgift是1，商品编码靠右
    tableCellClassName({ row, column, rowIndex, columnIndex }) {
      if (row.is_gift == 1) { // 赠品
        if (column.property === 'wdt_spec_no') {
          return 'right-cell'
        }
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return Number(prev.toFixed(2)) + Number(curr.toFixed(2))
        } else {
          return prev
        }
      }, 0)
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['consign_num'] = data.map(item => Number(item['consign_num']))
      values['share_amount_org'] = data.map(item => Number(item['share_amount_org']))
      values['share_post_org'] = data.map(item => Number(item['share_post_org']))
      values['cost_price'] = data.map(item => Number(item['cost_price']))
      values['tax'] = data.map(item => Number(item['tax']))
      values['amount_after'] = data.map(item => Number(item['amount_after']))
      values['profit'] = data.map(item => Number(item['profit']))
      values['profit_rate'] = data.map(item => Number(item['profit_rate']))
      values['refund_num'] = data.map(item => Number(item['refund_num']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        switch (column.property) {
          case 'consign_num':
            sums[index] = this.sum(values['consign_num'])
            break
          case 'share_amount_org':
            sums[index] = this.sum(values['share_amount_org'])
            sums[index] = this.number_format(sums[index])
            break
          case 'share_post_org':
            sums[index] = this.sum(values['share_post_org'])
            sums[index] = this.number_format(sums[index])
            break
          case 'cost_price':
            sums[index] = this.sum(values['cost_price'])
            sums[index] = this.number_format(sums[index])
            break
          case 'tax':
            sums[index] = this.sum(values['tax'])
            sums[index] = this.number_format(sums[index])
            break
          case 'amount_after':
            sums[index] = this.sum(values['amount_after'])
            sums[index] = this.number_format(sums[index])
            break
          case 'profit':
            sums[index] = this.sum(values['profit'])
            sums[index] = this.number_format(sums[index])
            break
          case 'profit_rate':
            sums[index] = this.sum(values['profit']) / this.sum(values['amount_after'])
            sums[index] = this.number_format(sums[index] * 100) + '%'
            break
          case 'refund_num':
            sums[index] = this.sum(values['refund_num'])
            break

          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openMenu(row, column, event) {
      // this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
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
.order-info {
  margin-right: 20px;
}
/deep/.el-table{
  .warning-row {
    background: #fff;
  }
  .right-cell {
    text-align: right;
  }
}
.id_main_goods {
  padding: 1px;
  background: red;
  color: #fff;
  border-radius: 3px;
}
</style>
