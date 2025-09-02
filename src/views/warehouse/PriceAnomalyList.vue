<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.trade_no" placeholder="订单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品代码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.ratio1" placeholder="售价低于代发价格几倍" type="number" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.ratio2" placeholder="售价低于市场价格几倍" type="number" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column label="单号" sortable="custom" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名" sortable="custom" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品编码" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="货品名称" width="450" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库名称" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="售价" sortable="custom" prop="share_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.share_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="代发价" sortable="custom" prop="proxy_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.proxy_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="市场价" sortable="custom" prop="market_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.market_price }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetAbnormalPriceList } from '@/api/warehouse'
import { GetShopByUser } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'PriceAnomalyList',
  components: { Pagination },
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
        direction: ''
      }, // 搜索条件
      list: [],
      shopList: []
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
      GetAbnormalPriceList(this.listQuery).then(response => {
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
          this.shopList = response.data.res_content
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
    }
  }
}
// {"search":[{"type":"input","placeholder":"订单号","model":"trade_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"商品代码","model":"goods_no","type":"input"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shopList","func":"GetShopByUser","value":"shop_no","label":"shop_name"},{"type":"input","placeholder":"售价低于代发价格","model":"ratio1"},{"placeholder":"售价低于市场价格","model":"ratio2","type":"input"}],"add":{"show":false,"link":""},"table":[{"prop":"trade_no","content":"trade_no","type":"text","label":"单号"},{"prop":"shop_name","content":"shop_name","type":"text","label":"店铺名"},{"prop":"goods_no","content":"goods_no","type":"text","label":"货品编码"},{"label":"货品名称","prop":"goods_name","content":"goods_name","type":"text"},{"label":"仓库名称","prop":"warehouse_name","content":"warehouse_name","type":"text"},{"label":"售价","prop":"share_price","content":"share_price","type":"text"},{"prop":"proxy_price","content":"proxy_price","type":"text","label":"代发价"},{"label":"市场价","prop":"market_price","content":"market_price","type":"text"}],"name":"priceAnomalyList","file":"warehouse","pagesize":"50","port":"GetAbnormalPriceList"}
</script>

