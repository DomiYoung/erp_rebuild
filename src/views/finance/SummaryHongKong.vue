<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim v-model="listQuery.year" type="year" placeholder="选择年份" value-format="yyyy" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.month" type="month" placeholder="选择月份" value-format="MM" class="filter-item" style="width: 200px;"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <div class="claim_company">
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="list"
        :show-summary="summary"
        :summary-method="getSummaries"
        :height="height-50-summaryHeight"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle"
        @row-contextmenu="openMenu"
        @row-click="openMenu"
        @sort-change="sortChange">
        <el-table-column label="年-月" sortable="custom" align="center">
          <template slot-scope="scope">
            <span style="font-weight:800;font-size:14px;">{{ scope.row.year+'-'+scope.row.month }}</span>
          </template>
        </el-table-column>
        <el-table-column label="销售收入" prop="income" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.income) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="销售成本" prop="cost" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.cost) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="房租" prop="rent" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.rent) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="薪资" prop="salary" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.salary) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="报销金额" prop="claim_amount" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.claim_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="Credit Note" prop="credit_note" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.credit_note) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="利润" prop="profit" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.profit) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="修改人" prop="update_name" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.update_name }}</span>
          </template>
        </el-table-column>
        <el-table-column :formatter="parseTime" :show-overflow-tooltip="true" label="修改时间" prop="update_time" sortable="custom" align="center"/>
      </el-table>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log :id="activeTableRow.year+activeTableRow.month" show-type="text" type="UpdateProfitInfo" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="编辑" width="700px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="130px">
        <el-form-item label="年" prop="year">
          <el-input v-trim v-model="formdata.year" disabled/>
        </el-form-item>
        <el-form-item label="月" prop="month">
          <el-input v-trim v-model="formdata.month" disabled/>
        </el-form-item>
        <el-form-item label="房租" prop="rent">
          <el-input v-trim v-model="formdata.rent" placeholder="请输入房租"/>
        </el-form-item>
        <el-form-item label="薪资" prop="salary">
          <el-input v-trim v-model="formdata.salary" placeholder="请输入薪资"/>
        </el-form-item>
        <el-form-item label="报销金额" prop="claim_amount">
          <el-input v-trim v-model="formdata.claim_amount" placeholder="请输入报销金额"/>
        </el-form-item>
        <el-form-item label="Credit Note" prop="credit_note">
          <el-input v-trim v-model="formdata.credit_note" placeholder="请输入Credit Note"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetMonthlyProfitList,
  UpdateProfitInfo,
  GetOpHistoryList
} from '@/api/finance'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Log from '@/components/Log'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'SummaryHongKong',
  components: { Pagination, Log, Contextmenu },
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
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      sum_data: [], // 总计
      dialogFormVisible: false, // 模态框
      formdata: {},
      rules: {},
      summary: false,
      summaryHeight: 0
    }
  },
  created() {
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    amountFormat,
    getList() {
      this.listLoading = true
      GetMonthlyProfitList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.sum_data = res.data.res_content.sum_data || []
          this.total = res.data.res_content.total_count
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
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 点击编辑
    handleEdit(row) {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.formdata = Object.assign({}, row)
      })
    },
    // 点击编辑确认按钮
    submitApply() {
      UpdateProfitInfo(this.formdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.dialogFormVisible = false
          this.$message({
            type: 'success',
            message: '保存成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 合计
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'claim_amount') {
          sums[index] = amountFormat(this.sum_data.sum_claim_amount)
        } else if (column.property == 'cost') {
          sums[index] = this.amountFormat(this.sum_data.sum_cost)
        } else if (column.property == 'credit_note') {
          sums[index] = this.amountFormat(this.sum_data.sum_credit_note)
        } else if (column.property == 'income') {
          sums[index] = this.amountFormat(this.sum_data.sum_income)
        } else if (column.property == 'rent') {
          sums[index] = this.amountFormat(this.sum_data.sum_rent)
        } else if (column.property == 'salary') {
          sums[index] = this.amountFormat(this.sum_data.sum_salary)
        } else if (column.property == 'profit') {
          sums[index] = this.amountFormat(this.sum_data.sum_profit)
        }
      })
      return sums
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
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.el-table__footer-wrapper {
  font-weight: bold;
}
/deep/.el-table__footer-wrapper .cell {
  font-size: 14px;
}
</style>
