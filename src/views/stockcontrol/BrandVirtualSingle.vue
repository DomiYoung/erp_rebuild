<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.apply_no" placeholder="申请单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.source_warehouse_no" placeholder="源仓库" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker v-trim v-model="listQuery.date_from" type="date" placeholder="起始日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.date_to" type="date" placeholder="截止日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      border
      fit
      :height="tableHeight"
      stripe 
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="申请单号" sortable="custom" prop="apply_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.apply_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="源仓库" sortable="custom" prop="source_warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.source_warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="目标仓" sortable="custom" prop="target_warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.target_warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" sortable="custom" prop="apply_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.apply_status=='00'" type="info">取消</el-tag>
          <el-tag v-if="scope.row.apply_status=='10'" type="primary">待审核</el-tag>
          <el-tag v-if="scope.row.apply_status=='20'" type="primary">已审核</el-tag>
          <el-tag v-if="scope.row.apply_status=='30'" type="primary">已出库</el-tag>
          <el-tag v-if="scope.row.apply_status=='40'" type="success ">已入库</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="加价类型" sortable="custom" prop="price_increase_rule" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.price_increase_rule=='01'" type="primary">比例</el-tag>
          <el-tag v-if="scope.row.price_increase_rule=='02'" type="primary">定额</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="加价值" sortable="custom" prop="price_increase_value" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.price_increase_value }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="apply_memo" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.apply_memo }}</span>
        </template>
      </el-table-column>
      <el-table-column label="出库单号" sortable="custom" prop="stockout_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.出库单号 }}</span>
        </template>
      </el-table-column>
      <el-table-column label="入库单号" sortable="custom" prop="stockin_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stockin_no }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { QueryBrandWarehouseApplyList } from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'BrandVirtualSingle',
  components: { Pagination, Contextmenu },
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
      activeTableRow: {}
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },

  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      QueryBrandWarehouseApplyList(this.listQuery).then(response => {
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
    getInfo() {},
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
    // 跳转
    linkTo() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'brandVirtualSingleDetail',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          parent_t: this.$route.query.t
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleLink(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'brandVirtualSingleDetail',
        query: {
          id: row.apply_no,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    }
  }
}
// {"search":[{"type":"input","placeholder":"申请单号","model":"apply_no","dataname":"","func":"","label":"","value":"","format":""},{"model":"goods_no","placeholder":"商品编码","type":"input"},{"model":"source_warehouse_no","placeholder":"源仓库","type":"input"},{"type":"datepicker","model":"date_from","placeholder":"起始日期"},{"model":"date_to","type":"datepicker","placeholder":"截止日期"}],"add":{"show":true,"link":"brandVirtualSingleDetail"},"table":[{"label":"申请单号","prop":"apply_no","content":"apply_no","type":"text"},{"prop":"source_warehouse_name","content":"source_warehouse_name","type":"text","label":"源仓库"},{"label":"目标仓","prop":"target_warehouse_name","content":"target_warehouse_name","type":"text"},{"label":"状态","prop":"apply_status","content":"apply_status","type":"tag","enum":[{"type":"info","status_code":"00","status":"取消"},{"type":"primary","status_code":"10","status":"待审核"},{"type":"primary","status_code":"20","status":"已审核"},{"type":"primary","status_code":"30","status":"已出库"},{"type":"success ","status_code":"40","status":"已入库"}]},{"label":"加价类型","prop":"price_increase_rule","content":"price_increase_rule","type":"tag","enum":[{"type":"primary","status_code":"01","status":"比例"},{"type":"primary","status_code":"02","status":"定额"}]},{"label":"加价值","prop":"price_increase_value","content":"price_increase_value","type":"text"},{"prop":"apply_memo","content":"apply_memo","type":"text","label":"备注"},{"prop":"stockout_no","label":"出库单号","content":"出库单号","type":"text"},{"prop":"stockin_no","content":"stockin_no","type":"text","label":"入库单号"}],"name":"brandVirtualSingle","file":"stockcontrol","pagesize":"50","port":"QueryBrandWarehouseApplyList"}
</script>

