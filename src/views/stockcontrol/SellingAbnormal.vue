<template>
  <div class="Sell">
    <split-pane :style="{height:height}" :default-percent="60" split="horizontal">
      <template slot="paneL" style="height:60%">
        <div style="height:100%">
          <div class="filter-container">
            <el-select v-trim v-model="listQuery.warehouseNo" clearable filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-date-picker v-trim v-model="listQuery.startDate" type="date" placeholder="开始日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
            <el-date-picker v-trim v-model="listQuery.endDate" type="date" placeholder="结束日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
            <div class="filter-item">
              <span style="margin-left:30px;line-height:28px;"> 实际销量 &gt; </span>
              <el-input v-trim v-model="listQuery.dailySaleRatio" placeholder="输入倍数值" filterable style="width:95px;display: inline-block;" @keyup.enter.native="handleFilter" />
              <span>倍日常销量</span>
            </div>
            <div class="filter-item">
              <span style="margin-left:30px;line-height:28px;">实际销量数量 &gt; </span>
              <el-input v-trim v-model="listQuery.actualNum" placeholder="输入数量值" filterable style="width: 95px;display: inline-block;" @keyup.enter.native="handleFilter" />
            </div>
            <div class="filter-item">
              <span style="margin-left:30px;line-height:28px;">可用库存量 &lt; </span>
              <el-input v-trim v-model="listQuery.storageNum" placeholder="输入数量值" filterable style="width: 95px;display: inline-block;" @keyup.enter.native="handleFilter" />
            </div>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          </div>
          <el-table
            v-loading="listLoading"
            ref="table"
            :data="list"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            :height="tableHeight"
            header-cell-class-name="headerstyle"
            @sort-change="sortChange"
            @row-click="handleRowClick">
            <el-table-column label="仓库号" sortable="custom" width="120" prop="warehouse_no" align="center" >
              <template slot-scope="scope">
                <span>{{ scope.row.warehouse_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="仓库名" sortable="custom" width="140" prop="warehouse_name" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.warehouse_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品编号" sortable="custom" width="140" prop="goods_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品名" sortable="custom" min-width="220" prop="goods_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="日期" sortable="custom" width="140" prop="statistic_date" align="center">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.statistic_date,'{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
            <el-table-column label="实际销量" sortable="custom" width="120" prop="actual_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.actual_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="日常销量" sortable="custom" width="120" prop="daily_sales_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.daily_sales_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="库存数量" sortable="custom" width="120" prop="stock_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.stock_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="可用库存数量" sortable="custom" width="120" prop="avaliable_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.avaliable_num }}</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        </div>
      </template>
      <template slot="paneR">
        <div style="background:white;height:100%;margin-top:10px;">
          <el-table
            v-loading="listLoadingSon"
            ref="tableSon"
            :key="tableKey"
            :data="listSon"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            height="80%"
            header-cell-class-name="headerstyle"
            @sort-change="sortChangeSon">
            <el-table-column label="操作" width="200" align="center">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="primary"
                  @click="handleLookView(scope.row)">查看图表</el-button>
              </template>
            </el-table-column>
            <el-table-column label="仓库号" sortable="custom" width="120" prop="warehouse_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.warehouse_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="仓库名" sortable="custom" width="140" prop="warehouse_name" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.warehouse_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="店铺号" sortable="custom" width="120" prop="shop_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.shop_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="店铺名" sortable="custom" width="140" prop="shop_name" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.shop_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品编号" sortable="custom" width="140" prop="goods_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品名" sortable="custom" min-width="220" prop="goods_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="日期" sortable="custom" width="140" prop="statistic_date" align="center">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.statistic_date,'{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
            <el-table-column label="实际销量" sortable="custom" width="120" prop="actual_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.actual_num }}</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-show="totalSon>0" :total="totalSon" :page.sync="listQuerySon.page_no" :limit.sync="listQuerySon.page_size" @pagination="getListSon" />
        </div>
      </template>
    </split-pane>
    <el-dialog :visible.sync="dialogchartVisible" :append-to-body="true" title="图表" width="80%">
      <el-date-picker v-trim :clearable="false" v-model="query.from_time" type="date" placeholder="起始时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"/>
      <el-date-picker v-trim :clearable="false" v-model="query.to_time" type="date" placeholder="截止时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleLine">搜索</el-button>
      <!-- <span class="fz-s bold filter-item">平均采购周期：{{median_of_e2e}}（中位数）</span> -->
      <div style="height:600px;overflow-y:auto">
        <chart v-loading="linelist1_x.length==0" v-if="dialogchartVisible" id="chartAbnoral1" :name="linename1" :listx="linelist1_x" :listy="linelist1_y" height="300px" width="100%" />
        <chart v-loading="linelist2_x.length==0" v-if="dialogchartVisible" id="chartAbnoral2" :name="linename2" :listx="linelist2_x" :listy="linelist2_y" height="300px" width="100%" />
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetAbnormalSalesVolumeForPurchaseOrderPageList, // 主列表
  GetAbnormalSalesVolumeForChildPageList, // 子列表
  GetErpaBaseTblByCodeType, // 查询仓库
  GetTimeLineDataList // 折线图
} from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
import splitPane from 'vue-splitpane'
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination'
import Chart from '@/components/Charts/lineMarker'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'SellingAbnormal',
  components: { Pagination, splitPane, Chart },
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
      totalSon: 0,
      listLoading: true, // 加载loading
      listLoadingSon: false, // 加载loading
      dialogVisible: false,
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        startDate: parseTime(
          new Date(new Date().getTime() - 3 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        endDate: parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}'),
        dailySaleRatio: '3',
        actualNum: '40',
        storageNum: '1000'
      }, // 搜索条件
      warehouseList: [],
      list: [],
      listQuerySon: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        warehouseNo: '',
        startDate: '',
        goods_no: ''
      }, // 搜索条件
      listSon: [],
      dialogchartVisible: false,
      query: {
        from_time: parseTime(
          new Date(new Date().getTime() - 31 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        to_time: parseTime(new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000), '{y}-{m}-{d}')
      },
      linename1: '',
      linelist1_x: [],
      linelist1_y: [],
      linename2: '',
      linelist2_x: [],
      linelist2_y: [],
      warehouse_no: '', // 记录仓库号
      shop_no: '', // 记录店铺号
      goods_no: '' // 记录商品号
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    getList() {
      this.listLoading = true
      GetAbnormalSalesVolumeForPurchaseOrderPageList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list || []
          this.total = response.data.res_content.total_count || 0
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
      GetErpaBaseTblByCodeType({
        iData: 'abnormal_sales_solume_warehouse_no'
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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
    sortChangeSon(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuerySon.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuerySon.direction = 'asc'
      } else {
        this.listQuerySon.direction = ''
      }
      this.listQuerySon.order_by = prop
      this.getListSon()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    //! 子列表的查询
    getListSon() {
      this.listLoadingSon = true
      GetAbnormalSalesVolumeForChildPageList(this.listQuerySon).then(response => {
        this.listLoadingSon = false
        if (response.data.res_status_code == 0) {
          this.listSon = response.data.res_content.data_list || []
          this.totalSon = response.data.res_content.total_count || 0
          if (this.$refs.table) {
            this.$refs.tableSon.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 行点击
    handleRowClick(row, column, event) {
      this.$set(this.listQuerySon, 'warehouseNo', row.warehouse_no)
      this.$set(this.listQuerySon, 'startDate', row.statistic_date)
      this.$set(this.listQuerySon, 'goods_no', row.goods_no)
      this.getListSon()
    },
    //! 查看折线图
    handleLookView(row) {
      this.dialogchartVisible = true
      this.shop_no = row.shop_no
      this.warehouse_no = row.warehouse_no
      this.goods_no = row.goods_no
      this.$nextTick(() => {
        this.getLine1()
        this.getLine2()
      })
    },
    // 销量折线图请求
    getLine1() {
      this.linename1 = ''
      this.linelist1_x = []
      this.linelist1_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '74'
      linequery.version = '1'
      linequery.warehouse_no = this.warehouse_no
      linequery.goods_no = this.goods_no
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result
          var name = response.data.res_content.service_name
          var list_x = response.data.res_content.search_result[0]
          data.splice(0, 1)
          var list_y = data
          list_x.splice(0, 1)
          this.linename1 = name
          this.linelist1_x = list_x
          this.linelist1_y = list_y
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 店铺曲线
    getLine2() {
      this.linename2 = ''
      this.linelist2_x = []
      this.linelist2_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '74'
      linequery.version = '1'
      linequery.shop_no = this.shop_no
      linequery.goods_no = this.goods_no
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result
          var name = response.data.res_content.service_name
          var list_x = response.data.res_content.search_result[0]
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
    //! 折线图搜索按钮
    handleLine() {
      this.getLine1()
      this.getLine2()
    }

  }
}
</script>
<style scoped>
.Sell {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>
