<template>
  <div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      stripe
      border
      fit
      highlight-current-row
      style="width: 100%;"
      height="180"
      class="tablestyle2"
      header-cell-class-name="headerstyle2">
      <el-table-column :show-overflow-tooltip="true" label="货品名称" width="400" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="数量" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="实发数量" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.actual_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单价格" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.order_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="分摊后价格" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.share_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="分摊金额" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.share_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="分摊邮费" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.share_post }}</span>
        </template>
      </el-table-column>
      <el-table-column label="支付金额" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.paid }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>

</template>
<script>
import { GetOrderDetailList } from '@/api/order'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'WdtOrderGoods',
  components: { Pagination },
  directives: { waves },
  props: {
    detaildata: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: []
    }
  },
  watch: {
    detaildata: {
      handler(newValue, oldValue) {
        this.getList()
      }
    }
  },
  created() {
    // 获取信息
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      var query = Object.assign({}, this.listQuery) // copy obj
      query.trade_no = this.detaildata.trade_no
      GetOrderDetailList(query).then(response => {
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
      if (column.property == 'trade_time') return parseTime(row.trade_time)
      if (column.property == 'pay_time') return parseTime(row.pay_time)
      if (column.property == 'consign_status') { return this.changeType(row.consign_status) }
      if (column.property == 'trade_type') { return this.changeType1(row.trade_type) }
    }
  }
}
</script>

.tablestyle .headerstyle {
  padding: 0;
}
.tablestyle .headerstyle .caret-wrapper {
  height: 20px;
}
.tablestyle .sort-caret {
  border: solid 4px transparent;
}
.tablestyle .sort-caret.ascending {
  top: -2px;
}
.tablestyle .sort-caret.descending {
  bottom: 2px;
}
.tablestyle th, .el-table--mini td{
    padding: 2px 0;
}
</style>
