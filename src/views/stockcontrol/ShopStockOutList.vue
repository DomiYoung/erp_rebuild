<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column label="商品编码" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="300" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="缺货件数" sortable="custom" prop="num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="可发库存" sortable="custom" prop="avaliable_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="上架时间" sortable="custom" prop="expect_arrive_time" align="center"/>
      <el-table-column :formatter="parseTime" label="最早缺货时间" sortable="custom" prop="trade_time" align="center"/>
      <el-table-column label="备注" sortable="custom" prop="purchase_remark" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_remark }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetOutStockOrdersByCondition } from '@/api/stockcontrol'
import { GetShopByUser } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ShopStockOutList',
  components: { Pagination },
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
      shop_list: []
    }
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
      GetOutStockOrdersByCondition(this.listQuery).then(response => {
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
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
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
    parseTime(row, column) {
      if (column.property == 'expect_arrive_time') { return parseTime(row.expect_arrive_time) }
      if (column.property == 'trade_time') return parseTime(row.trade_time)
    }
  }
}
// {"search":[{"type":"select","placeholder":"店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shop_list"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","type":"text","prop":"goods_no","content":"goods_no"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"仓库","type":"text","prop":"warehouse_name","content":"warehouse_name"},{"label":"缺货件数","type":"text","prop":"num","content":"num"},{"label":"可发库存","type":"text","prop":"avaliable_num","content":"avaliable_num"},{"label":"上架时间","type":"time","prop":"expect_arrive_time","content":"expect_arrive_time"},{"label":"最早缺货时间","type":"time","prop":"trade_time","content":"trade_time"},{"label":"备注","type":"text","prop":"purchase_remark","content":"purchase_remark"}],"name":"shopStockOutList","file":"inventorycontrol","pagesize":"50","port":"GetOutStockOrdersByCondition"}
</script>

