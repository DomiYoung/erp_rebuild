<!-- 原料占用详情 -->
<template>
  <div>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" top="5vh" width="1000px">
      <div slot="title" class="flex_between_start" style="padding-right: 40px;">
        <div>
          {{ wdt_spec_no }} 原料占用详情
        </div>
        <div>
          实际库存:{{ stock_num }}
        </div>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :summary-method="getSummaries"
        :key="2"
        :data="list"
        class="tableStyle2"
        show-summary
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2">
        <el-table-column type="index" label=" "/>
        <el-table-column label="源单编号" prop="order_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.order_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="源单类型" prop="order_type_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.order_type_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" prop="goods_count" align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.goods_count,6) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单位" prop="unit_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.unit_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="制单人" prop="create_user_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="制单时间" prop="create_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import { GetMapleStockoutOrderNoCheckPageList } from '@/api/stock'
import { parseTime, number_format } from '@/utils'
export default {
  name: 'MaterialOccupyDetail',
  props: {
    material_id: {
      type: Number,
      default: null
    },
    warehouse_no: {
      type: String,
      default: ''
    },
    wdt_spec_no: {
      type: String,
      default: ''
    },
    stock_num: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      listLoading: false,
      dialogVisible: false,
      list: []
    }
  },
  mounted() {

  },
  methods: {
    getList() {
      this.listLoading = true
      this.dialogVisible = true
      GetMapleStockoutOrderNoCheckPageList({ material_id: this.material_id, warehouse_no: this.warehouse_no }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.getList()
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['goods_count'] = data.map(item => Number(item['goods_count']))

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'goods_count':
            sums[index] = this.$summariesSum(values['goods_count'])
            sums[index] = this.number_format(sums[index], 6)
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
