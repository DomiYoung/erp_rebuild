<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" filterable placeholder="店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker v-trim v-model="listQuery.time" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="handleFilter"/>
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
      header-cell-class-name="headerstyle">
      <el-table-column label="客户昵称" prop="buyer_nick" sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.buyer_nick }}</span>
        </template>
      </el-table-column>
      <el-table-column label="复购次数" prop="repurchase_num" sortable align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.repurchase_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客单价" prop="avr_order_amount" sortable align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.avr_order_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客单品数" prop="avr_goods_num" sortable align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.avr_goods_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="总消费金额" prop="total_amount" sortable align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.total_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="总商品数" prop="total_goods_num" sortable align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.total_goods_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货单价" prop="avr_goods_price" sortable align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.avr_goods_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="最后下单时间" prop="last_purchase_time" sortable align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.last_purchase_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

  </div>
</template>

<script>
import {
  GetShopList
} from '@/api/common'
import {
  GetRepurchaseCustomerList // 复购人
} from '@/api/dataanalysis'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'Repurchaser',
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
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      list: [],
      shopList: []
    }
  },
  async created() {
    await this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    async getInfo() {
      await GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
          this.$set(this.listQuery, 'shop_no', this.shopList[0].shop_no)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.start_time = listQuery.time[0]
        listQuery.end_time = listQuery.time[1]
      } else {
        listQuery.start_time = ''
        listQuery.end_time = ''
      }
      this.listLoading = true
      GetRepurchaseCustomerList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  }
}
</script>

<style scoped>

</style>
