<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.agency_account_no" clearable filterable placeholder="账户号" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in agency_accountList" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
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
      <el-table-column label="商品编码" sortable="custom" prop="goods_no" width="150" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" sortable="custom" prop="goods_name" width="600" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="独立仓" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="独立仓库存" sortable="custom" prop="avaliable_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAgencyAccountList,
  QueryIndependentNotShelvesGoods
} from '@/api/warehouse'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'NotshelfproductList',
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
        direction: '',
        agency_account_no: ''
      }, // 搜索条件
      list: [],
      agency_accountList: []
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      QueryIndependentNotShelvesGoods(this.listQuery).then(response => {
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
      GetAgencyAccountList().then(response => {
        if (response.data.res_status_code == 0) {
          this.agency_accountList = response.data.res_content
          this.$set(
            this.listQuery,
            'agency_account_no',
            response.data.res_content[0].account_no
          )
          this.getList()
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
// {"search":[{"type":"select","placeholder":"账户号","model":"agency_account_no","data":"agency_accountList","func":"GetAgencyAccountList","value":"account_no","label":"account_name"},{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"商品名称","model":"goods_name"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"独立仓","prop":"warehouse_name","content":"warehouse_name","type":"text"},{"label":"独立仓库存","prop":"avaliable_num","content":"avaliable_num","type":"text"}],"name":"notshelfproductList","file":"warehouse","pagesize":"20","port":"QueryIndependentNotShelvesGoods"}
</script>

