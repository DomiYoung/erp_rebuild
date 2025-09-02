<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable multiple placeholder="选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouselist" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.is_total_agent" clearable filterable placeholder="选择类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_total_agent" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.stock_num" placeholder="库存数量大于" filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <span style="color:red">*</span>
      <el-checkbox v-trim v-model="listQuery.virtual_warehouses" label="不看虚拟仓" true-label="YES" false-label="NO" @change="handleFilter" @keyup.enter.native="handleFilter"/>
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
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="商品编码" sortable="custom" prop="good_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.good_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="400" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库名称" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="库存量" sortable="custom" prop="stock_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stock_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购在途量" sortable="custom" prop="purchase_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="七日销量" sortable="custom" prop="sevendays_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sevendays_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="30日销量" sortable="custom" prop="thirtydays_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.thirtydays_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="360天销量" sortable="custom" prop="yearly_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.yearly_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预计可销天数" sortable="custom" prop="avaliable_sales_days" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_sales_days }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-s-data" @click.native="handleOpen(activeTableRow)">
          <span>查看图表</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :visible.sync="dialogchartVisible" :append-to-body="true" title="图表" width="80%">
      <el-date-picker v-trim :clearable="false" v-model="query.from_time" type="date" placeholder="起始时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"/>
      <el-date-picker v-trim :clearable="false" v-model="query.to_time" type="date" placeholder="截止时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleLine">搜索</el-button>
      <chart v-loading="linelist1_x.length==0" v-if="dialogchartVisible" id="chart1" :name="linename1" :listx="linelist1_x" :listy="linelist1_y" height="300px" width="100%" />
      <chart v-loading="linelist2_x.length==0" v-if="dialogchartVisible" id="chart2" :name="linename2" :listx="linelist2_x" :listy="linelist2_y" height="300px" width="100%" />
    </el-dialog>
  </div>
</template>
<script>
import { GetWarehouseList } from '@/api/common'
import { GetTimeLineDataList } from '@/api/statistic'
import { GetLowSalesProductList } from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Chart from '@/components/Charts/lineMarker'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'LowVolumeSales',
  components: { Chart, Pagination, Contextmenu },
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
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        stock_num: 100,
        virtual_warehouses: 'YES'
      }, // 搜索条件
      list: [],
      warehouselist: [],
      dialogchartVisible: false,
      query: {
        from_time: parseTime(
          new Date(new Date().getTime() - 365 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        to_time: parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
      },
      linelist1_x: [],
      linelist1_y: [],
      linelist2_x: [],
      linelist2_y: [],
      linename1: '',
      linename2: '',
      is_total_agent: [
        { value: 1, label: '总代' },
        { value: 0, label: '非总代' }
      ]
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
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      GetLowSalesProductList(query).then(response => {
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
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouselist = response.data.res_content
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
      if (this.listQuery.stock_num) {
        this.listQuery.page_no = 1
        this.getList()
      } else {
        this.$message({
          type: 'error',
          message: '请填写库存大于的值'
        })
        return false
      }
    },
    handleOpen(row) {
      this.dialogchartVisible = true
      this.query.goods_no = row.good_no
      this.query.warehouse_no = row.warehouse_no
      this.handleLine()
    },
    handleLine() {
      this.getLine()
      this.getLine2()
    },
    getLine() {
      this.linename1 = ''
      this.linelist1_x = []
      this.linelist1_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '49'
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content
          var name = response.data.res_content[1][0]
          var list_x = response.data.res_content[0]
          data.splice(0, 1)
          var list_y = data
          list_x.splice(0, 1)
          this.linename1 = name
          this.linelist1_x = list_x
          this.linelist1_y = list_y
          // this.linelist1_y=[{value:123,label:'label1'},{value:43,label:'label12'},{value:33,label:'label12'},{value:22,label:'label1'},{value:123,label:'label1'}]
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getLine2() {
      this.linename2 = ''
      this.linelist2_x = []
      this.linelist2_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '50'
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content
          var name = response.data.res_content[1][0]
          var list_x = response.data.res_content[0]
          data.splice(0, 1)
          var list_y = data
          list_x.splice(0, 1)
          this.linename2 = name
          this.linelist2_x = list_x
          this.linelist2_y = list_y
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
// {"search":[{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"选择仓库","model":"warehouse_no","type":"select","data":"warehouselist","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no"},{"placeholder":"库存数量大于","model":"stock_num","type":"input"}],"add":{"show":false,"link":""},"table":[{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"仓库名称","prop":"warehouse_name","content":"warehouse_name","type":"text"},{"label":"七日销量","prop":"sevendays_sales_num","content":"sevendays_sales_num","type":"text"},{"prop":"thirtydays_sales_num","content":"thirtydays_sales_num","type":"text","label":"30日销量"},{"prop":"yearly_sales_num","content":"yearly_sales_num","type":"text","label":"360天销量"}],"name":"lowVolumeSales","file":"stockcontrol","pagesize":"20","port":"GetLowSalesProductList"}
</script>

