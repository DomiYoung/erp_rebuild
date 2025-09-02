<template>
  <div>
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
      class="tablestyle"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column label="商品编码" width="90" sortable="custom" prop="good_no" align="center">
        <template slot-scope="scope">
          <el-popover placement="right" width="750" trigger="click" @show="getGoodslist(scope.row)">
            <div style="max-height:400px;overflow-y:auto">
              <div>待采购货品总量：{{ total_goods_num }}</div>
              <el-table :data="detailGoods_list">
                <el-table-column property="order_no" label="采购单号" />
                <el-table-column property="goods_no" label="货品编码" />
                <el-table-column property="goods_num" label="货品数量" />
              </el-table>
            </div>
            <span slot="reference" style="cursor: pointer;">
            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" ></i>{{ scope.row.good_no }}</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="250" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='符合库存条件' width="120" sortable="custom" prop='is_fit' align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_fit == 1" type="success">符合</el-tag>
          <el-tag v-if="scope.row.is_fit == 0" type="danger">不符合</el-tag>
        </template>
      </el-table-column> -->
      <el-table-column label="仓库名称" width="130" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="库存量" width="80" sortable="custom" prop="stock_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stock_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="可发库存数" width="100" sortable="custom" prop="avaliable_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购在途量" width="100" sortable="custom" prop="purchase_num" align="center">
        <!-- <template slot-scope="scope">
          <span>{{ scope.row.purchase_num}}</span>
        </template> -->
        <template slot-scope="scope">
          <el-popover v-if="scope.row.purchase_order_list.length>0" placement="right" trigger="hover">
            <el-table :data="scope.row.purchase_order_list">
              <el-table-column width="150" property="purchase_no" label="采购单"/>
              <el-table-column width="150" label="预期到货时间">
                <template slot-scope="scope">
                  {{ parseTime(scope.row.expect_arrive_time,'{y}-{m}-{d}') }}
                </template>
              </el-table-column>
            </el-table>
            <el-button slot="reference" type="text" icon="el-icon-zoom-in">{{ scope.row.purchase_num }}</el-button>
          </el-popover>
          <span v-else>{{ scope.row.purchase_num }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='预计到货日期' width="180" align="center">
        <template slot-scope="scope">
          <p v-for="(item,index) in scope.row.purchase_order_list" :key="index">
            <span>{{item. purchase_no}},</span>
            <span>{{parseTime(item.expect_arrive_time,'{y}-{m}-{d}')}}</span>
          </p>
        </template>
      </el-table-column> -->
      <el-table-column label="调拨在途数" width="100" sortable="custom" prop="transfer_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.transfer_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平均采购周期" width="120" sortable="custom" prop="average_purchasing_cycle" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.average_purchasing_cycle }}</span>
        </template>
      </el-table-column>
      <el-table-column label="箱规" width="80" sortable="custom" prop="quantity" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.quantity }}</span>
        </template>
      </el-table-column>
      <el-table-column label="7日销量" width="80" sortable="custom" prop="sevendays_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sevendays_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="14日销量" width="90" sortable="custom" prop="forteendays_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.forteendays_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="30日销量" width="90" sortable="custom" prop="thirtydays_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.thirtydays_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="60日销量" width="90" sortable="custom" prop="sixtydays_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sixtydays_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="360天销量" width="100" sortable="custom" prop="yearly_sales_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.yearly_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="7日销量(上新不计)" width="140" sortable="custom" prop="sevendays_sales_num_nopromotion" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sevendays_sales_num_nopromotion }}</span>
        </template>
      </el-table-column>
      <el-table-column label="14日销量(上新不计)" width="150" sortable="custom" prop="forteendays_sales_num_nopromotion" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.forteendays_sales_num_nopromotion }}</span>
        </template>
      </el-table-column>
      <el-table-column label="30日销量(上新不计)" width="150" sortable="custom" prop="thirtydays_sales_num_nopromotion" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.thirtydays_sales_num_nopromotion }}</span>
        </template>
      </el-table-column>
      <el-table-column label="60日销量(上新不计)" width="150" sortable="custom" prop="sixtydays_sales_num_nopromotion" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sixtydays_sales_num_nopromotion }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='近三月月均量' width="110" sortable="custom" prop='recent_monthly_average_salesvolume' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.recent_monthly_average_salesvolume}}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label='近一周周均量' width="110" sortable="custom" prop='recent_weekly_average_salesvolume' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.recent_weekly_average_salesvolume}}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="建议采购量" width="110" sortable="custom" prop="suggest_purchase_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.suggest_purchase_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="left" align="center" width="180" class-name="small-padding ">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleOpen(scope.row)">
          <svg-icon style="margin:0 10px 0 0" icon-class="chart" />查看图表</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getList" />
    <el-dialog :visible.sync="dialogchartVisible" :append-to-body="true" title="图表" width="80%">
      <el-date-picker v-trim :clearable="false" v-model="query.from_time" type="date" placeholder="起始时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"/>
      <el-date-picker v-trim :clearable="false" v-model="query.to_time" type="date" placeholder="截止时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleLine">搜索</el-button>
      <span class="fz-s bold filter-item">平均采购周期：{{ median_of_e2e }}（中位数）</span>
      <div style="height:600px;overflow-y:auto">
        <chart v-loading="linelist1_x.length==0" v-if="dialogchartVisible" id="chart1" :name="linename1" :listx="linelist1_x" :listy="linelist1_y" height="300px" width="100%" />
        <chart v-loading="linelist2_x.length==0" v-if="dialogchartVisible" id="chart2" :name="linename2" :listx="linelist2_x" :listy="linelist2_y" height="300px" width="100%" />
        <chart v-loading="linelist4_x.length==0" v-if="dialogchartVisible" id="chart4" :name="linename4" :listx="linelist4_x" :listy="linelist4_y" height="300px" width="100%" />
        <chart v-loading="linelist5_x.length==0" v-if="dialogchartVisible" id="chart5" :name="linename5" :listx="linelist5_x" :listy="linelist5_y" height="300px" width="100%" />
        <chart v-if="dialogchartVisible" id="chart3" :name="linename3" :listx="linelist3_x" :listy="linelist3_y" height="300px" width="100%" />
        <div style="margin:10px 0 0 0">
          <el-table ref="table" :key="tableKey" :data="purchase_list" border fit stripe highlight-current-row style="width: 100%;" height="300" header-cell-class-name="headerstyle">
            <el-table-column label="采购单号" prop="purchase_no" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.purchase_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="入库单号" prop="order_no" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.order_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="供应商" prop="provider_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.provider_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="采购单创建时间" prop="created" align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.created) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="入库时间" prop="check_time" align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.check_time) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="预计到货时间" prop="expect_arrive_time" align="left">
              <template slot-scope="scope">
                <span>{{ parseTime( scope.row.expect_arrive_time) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="入库单创建时间" prop="created_time" align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.created_time) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="入库单结算时间" prop="stockin_time" align="left">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.stockin_time) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="入库数量" prop="stockin_num" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.stockin_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="采购成本" prop="price" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.price }}</span>
              </template>
            </el-table-column>
            <el-table-column label="历史采购最低价" prop="lowest_price" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.lowest_price }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>

      </div>

    </el-dialog>
  </div>
</template>
<script>
import {
  GetInsufficientStockGoodsList,
  GetPurchaseCycleInfo,
  GetTobePurchaseGoodsNum
} from '@/api/stockcontrol'
import { GetTimeLineDataList } from '@/api/statistic'
import { GetWarehouseList, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Chart from '@/components/Charts/lineMarker'
export default {
  name: 'ExpectedShortage',
  components: { Pagination, Chart },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    sumquery: {
      type: Object,
      deep: true
    },
    goods: {
      type: String
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        filtering_virtual_warehouse: 1,
        consider_seven_days_sales: 'YES'
      }, // 搜索条件
      list: [],
      warehouseList: [],
      purchase_list: [],
      brand_group_name: [],
      total_goods_num: 0,
      median_of_e2e: '',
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
      linelist3_x: [],
      linelist3_y: [],
      linelist4_x: [],
      linelist4_y: [],
      linelist5_x: [],
      linelist5_y: [],
      detailGoods_list: [],
      linename1: '',
      linename2: '',
      linename3: '',
      linename4: '',
      linename5: ''
    }
  },
  watch: {
    sumquery: {
      handler(newValue, oldValue) {
        this.listQuery1 = Object.assign({}, this.sumquery)
        this.listQuery1.goods_no = newValue
        this.listQuery1.page_no = 1
        this.getList()
      }
    },
    goods: {
      handler(newValue, oldValue) {
        this.listQuery1 = Object.assign({}, this.sumquery)
        this.listQuery1.goods_no = newValue
        this.listQuery1.page_no = 1
        if (newValue !== '') this.getList()
      }
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      var query = Object.assign({}, this.listQuery1) // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      GetInsufficientStockGoodsList(query).then(response => {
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
        this.listQuery1.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery1.direction = 'asc'
      } else {
        this.listQuery1.direction = ''
      }
      this.listQuery1.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery1.page_no = 1
      this.getList()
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
      this.getLine3()
      this.getLine4()
      this.getLine5()
    },
    getLine() {
      this.linename1 = ''
      this.linelist1_x = []
      this.linelist1_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '49'
      linequery.version = '1'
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
      linequery.version = '1'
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
    getLine3() {
      this.linename3 = ''
      this.linelist3_x = []
      this.linelist3_y = []
      this.purchase_list = []
      var linequery = Object.assign({}, this.query)
      linequery.version = '1'
      GetPurchaseCycleInfo(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content
          var list_x = data.lines[0]
          var name = response.data.res_content.lines[1][0]
          var lines = data.lines
          lines.splice(0, 1)
          var list_y = lines
          list_x.splice(0, 1)
          this.linename3 = ''
          this.linelist3_x = list_x
          this.linelist3_y = list_y
          this.median_of_e2e = response.data.res_content.median_of_e2e
          this.purchase_list = response.data.res_content.purchase_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getLine4() {
      this.linename4 = ''
      this.linelist4_x = []
      this.linelist4_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '66'
      linequery.version = '1'
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result
          var name = response.data.res_content.service_name
          var list_x = response.data.res_content.search_result[0]
          data.splice(0, 1)
          var list_y = data
          list_x.splice(0, 1)
          this.linename4 = name
          this.linelist4_x = list_x
          this.linelist4_y = list_y
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getLine5() {
      this.linename5 = ''
      this.linelist5_x = []
      this.linelist5_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '67'
      linequery.version = '1'
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result
          var name = response.data.res_content.service_name
          var list_x = response.data.res_content.search_result[0]
          data.splice(0, 1)
          var list_y = data
          list_x.splice(0, 1)
          this.linename5 = name
          this.linelist5_x = list_x
          this.linelist5_y = list_y
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getGoodslist(item) {
      this.detailGoods_list = []
      GetTobePurchaseGoodsNum({
        warehouse_no: item.warehouse_no,
        goods_no: item.good_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.detailGoods_list = response.data.res_content.data_list
          this.total_goods_num = response.data.res_content.sum_data.goods_num
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    parseTime
  }
}
// {"search":[{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"选择仓库","type":"select","model":"warehouse_no","data":"warehouseList","func":"GetWarehouseList","value":"warehouse_no","label":"warehouse_name"},{"type":"input","placeholder":"7日销量","model":"consider_seven_days_sales"},{"placeholder":"30日销量","type":"input","model":"consider_thirty_days_sales"},{"type":"input","placeholder":"360日销量","model":"consider_last_year_sales"}],"add":{"show":false,"link":""},"table":[{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"仓库名称","prop":"warehouse_name","content":"warehouse_name","type":"text"},{"label":"七日销量","prop":"sevendays_sales_num","content":"sevendays_sales_num","type":"text"},{"prop":"thirtydays_sales_num","content":"thirtydays_sales_num","type":"text","label":"30日销量"},{"prop":"yearly_sales_num","content":"yearly_sales_num","type":"text","label":"360天销量"}],"name":"expectedShortage","file":"stockcontrol","pagesize":"20","port":"GetInsufficientStockGoodsList"}
</script>

<style scoped>
.app-container {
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
