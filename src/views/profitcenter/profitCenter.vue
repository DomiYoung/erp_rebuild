<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-date-picker v-trim v-model='listQuery.year' value-format="yyyy" class="filter-item" style="width: 200px;" type="year" placeholder="选择年">
      </el-date-picker>
      <el-date-picker v-trim v-model='listQuery.month' value-format="MM" format="MM" class="filter-item" style="width: 200px;" type="month" placeholder="选择月">
      </el-date-picker>
      <el-radio-group v-trim v-model="settlementType" class="filter-item">
        <el-radio-button :label="1">以成本价结算</el-radio-button>
        <el-radio-button :label="2">以代发价结算</el-radio-button>
      </el-radio-group>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownloadSum">导出</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">导入KOL服务费</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :show-summary="summary" :summary-method="getSummaries" :height="height-summaryHeight" header-cell-class-name="headerstyle">
      <el-table-column label='年月' sortable="custom" prop='yearmonth' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.year_month}}</span>
        </template>
      </el-table-column>
      <el-table-column label='利润团队' sortable="custom" prop='shop_name' align="left">
        <template slot-scope="scope">
          <div class="flex_between_center w100">
            <span class="underline cp" @click="handleLink(scope.row)">{{ scope.row.shop_name}}</span>
            <i class="el-icon-download white cp" style="background:#42b983;border:1px solid #42b983;border-radius:100px;padding:1px;" @click="handleDownload(scope.row)"></i>
          </div>
        </template>
      </el-table-column>
      <el-table-column label='收入' sortable="custom" prop='income' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.income)}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="'支出'+settlementTypeTitle[settlementType]" sortable="custom" :prop="settlementType==1?'expenses':'expenses_v2'" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(settlementType==1?scope.row.expenses:scope.row.expenses_v2)}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="'毛利润'+settlementTypeTitle[settlementType]" sortable="custom" :prop="settlementType==1?'profit':'profit_v2'" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(settlementType==1?scope.row.profit:scope.row.profit_v2)}}</span>
        </template>
      </el-table-column>
      <el-table-column :label="'毛利率'+settlementTypeTitle[settlementType]" sortable="custom" :prop="settlementType==1?'profit_rate':'profit_rate_v2'" align="left">
        <template slot-scope="scope">
          <span v-if="settlementType==1" :class="scope.row.profit_rate>=0?'':'addcolor bold'">{{ (scope.row.profit_rate*100).toFixed(2)}}%</span>
          <span v-if="settlementType==2" :class="scope.row.profit_rate_v2>=0?'':'addcolor bold'">{{ (scope.row.profit_rate_v2*100).toFixed(2)}}%</span>
        </template>
      </el-table-column>
      <el-table-column label="总代及非总代销售占比" align="center">
        <el-table-column label='总代销售额' width="100" prop='ga_brand_sales' align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.ga_brand_sales)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='总代占比' prop='ga_brand_sales_rate' width="100" align="left">
          <template slot-scope="scope">
            <span v-if="scope.row.ga_brand_sales+scope.row.not_ga_brand_sales">{{ ((scope.row.ga_brand_sales/(scope.row.ga_brand_sales+scope.row.not_ga_brand_sales))*100).toFixed(2)}}%</span>
            <span v-else>0.00%</span>
          </template>
        </el-table-column>
        <el-table-column label='非总代销售额' width="100" prop='not_ga_brand_sales' align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.not_ga_brand_sales)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='非总代占比' prop='not_ga_brand_sales_rate' width="100" align="left">
          <template slot-scope="scope">
            <span v-if="scope.row.ga_brand_sales+scope.row.not_ga_brand_sales">{{ ((scope.row.not_ga_brand_sales/(scope.row.ga_brand_sales+scope.row.not_ga_brand_sales))*100).toFixed(2)}}%</span>
            <span v-else>0.00%</span>
          </template>
        </el-table-column>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLink(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleDownload(activeTableRow)">
          <span>导出订单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log showType="text" type="AdjustGAAmount" :id="activeTableRow.id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="title" top="2vh" :visible.sync="dialogDetailVisible" width="95%" :append-to-body="true">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="box-card">
            <el-row :gutter="20">
              <el-col :span="7">
                <p class="fz-m">销售金额
                  <span class="fz-s primarycolor underline cp" @click="openBigChart(chart_x,chart_income)">大图></span>
                </p>
                <p class="bold">{{amountFormat(activeTableRow.income)}}</p>
              </el-col>
              <el-col :span="17">
                <chart v-if="dialogDetailVisible" v-loading="chart_x.length==0" id='chart1' height="100px" width="100%" :name="'销售收入统计'" :listx="chart_x" :listy="chart_income" />
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                环比上月：
                <span v-if="detailInfo.income_on_lastm>=0" class="addcolor"> ↑ {{(detailInfo.income_on_lastm*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.income_on_lastm<0" class="minuscolor"> ↓ {{(detailInfo.income_on_lastm*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                同比上年：
                <span v-if="detailInfo.income_on_lasty>=0" class="addcolor"> ↑ {{(detailInfo.income_on_lasty*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.income_on_lasty<0" class="minuscolor"> ↓ {{(detailInfo.income_on_lasty*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="box-card">
            <el-row :gutter="20">
              <el-col :span="7">
                <p class="fz-m">店铺支出
                  <span class="fz-s primarycolor underline cp" @click="openBigChart(chart_x,chart_expenses)">大图></span>
                </p>
                <p class="bold">{{amountFormat(settlementType==1?activeTableRow.expenses:activeTableRow.expenses_v2)}}</p>
              </el-col>
              <el-col :span="17">
                <chart v-if="dialogDetailVisible" v-loading="chart_x.length==0" id='chart2' height="100px" width="100%" :name="'支出统计'" :listx="chart_x" :listy="chart_expenses" />
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                环比上月：
                <span v-if="detailInfo.expenses_on_lastm>=0" class="addcolor"> ↑ {{(detailInfo.expenses_on_lastm*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.expenses_on_lastm<0" class="minuscolor"> ↓ {{(detailInfo.expenses_on_lastm*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                同比上年：
                <span v-if="detailInfo.expenses_on_lasty>=0" class="addcolor"> ↑ {{(detailInfo.expenses_on_lasty*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.expenses_on_lasty<0" class="minuscolor"> ↓ {{(detailInfo.expenses_on_lasty*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="box-card">
            <el-row :gutter="20">
              <el-col :span="7">
                <p class="fz-m">毛利润
                  <span class="fz-s primarycolor underline cp" @click="openBigChart(chart_x,chart_profit)">大图></span>
                </p>
                <p class="bold">{{amountFormat(settlementType==1?activeTableRow.profit:activeTableRow.profit_v2)}}</p>
              </el-col>
              <el-col :span="17">
                <chart v-if="dialogDetailVisible" v-loading="chart_x.length==0" id='chart3' height="100px" width="100%" :name="'毛利润'" :listx="chart_x" :listy="chart_profit" />
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                环比上月：
                <span v-if="detailInfo.profit_on_lastm>=0" class="addcolor"> ↑ {{(detailInfo.profit_on_lastm*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.profit_on_lastm<0" class="minuscolor"> ↓ {{(detailInfo.profit_on_lastm*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                同比上年：
                <span v-if="detailInfo.profit_on_lasty>=0" class="addcolor"> ↑ {{(detailInfo.profit_on_lasty*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.profit_on_lasty<0" class="minuscolor"> ↓ {{(detailInfo.profit_on_lasty*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="box-card">
            <el-row :gutter="20">
              <el-col :span="7">
                <p class="fz-m">毛利率
                  <span class="fz-s primarycolor underline cp" @click="openBigChart(chart_x,chart_profit_rate)">大图></span>
                </p>
                <p class="bold">{{settlementType==1?activeTableRow.profit_rate*100:activeTableRow.profit_rate_v2*100}}%</p>
              </el-col>
              <el-col :span="17">
                <chart v-if="dialogDetailVisible" v-loading="chart_x.length==0" id='chart4' height="100px" width="100%" :name="'毛利润率'" :listx="chart_x" :listy="chart_profit_rate" />
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                环比上月：
                <span v-if="detailInfo.profit_rate_on_lastm>=0" class="addcolor"> ↑ {{(detailInfo.profit_rate_on_lastm*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.profit_rate_on_lastm<0" class="minuscolor"> ↓ {{(detailInfo.profit_rate_on_lastm*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col>
                同比上年：
                <span v-if="detailInfo.profit_rate_on_lasty>=0" class="addcolor"> ↑ {{(detailInfo.profit_rate_on_lasty*100).toFixed(2)}}%</span>
                <span v-if="detailInfo.profit_rate_on_lasty<0" class="minuscolor"> ↓ {{(detailInfo.profit_rate_on_lasty*100).toFixed(2)}}%</span>
              </el-col>
            </el-row>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="18">
          <el-row>
            <p>收入来源</p>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-table :key="2" ref="table" :data="detailInfo.income_list" border default-expand-all row-key="id" fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle" :tree-props="{children:'detail_list'}">
                  <el-table-column label='收入项' prop='type_name' align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.type_name}}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='金额' prop='amount' align="right">
                    <template slot-scope="scope">
                      <span>{{amountFormat(scope.row.amount) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='操作' width="40" align="center">
                    <template slot-scope="scope">
                      <span>
                        <i class="el-icon-edit cp" v-if="scope.row.edit_status===1" @click="handleEditDetail(scope.row)"></i>
                      </span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="16">
                <pie-chart :chartdata="income_list" name="收入" id="pie1" height="300px" />
              </el-col>
            </el-row>
          </el-row>
          <el-row>
            <p>支出来源</p>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-table :key="2" ref="table" :data="detailInfo.expenses_list" border default-expand-all row-key="id" fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle" :tree-props="{children:'detail_list'}">
                  <el-table-column label='支出项' prop='type_name' align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.type_name}}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='金额' prop='amount' align="right">
                    <template slot-scope="scope">
                      <span>{{amountFormat(scope.row.amount) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='操作' width="40" align="center">
                    <template slot-scope="scope">
                      <span>
                        <i class="el-icon-edit cp" v-if="scope.row.edit_status===1" @click="handleEditDetail(scope.row)"></i>
                      </span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="16">
                <pie-chart :chartdata="expenses_list" name="支出" id="pie2" height="300px" />
              </el-col>
            </el-row>
          </el-row>
        </el-col>
        <el-col :span="6">
          <div style="border-left:1px solid #eee;padding:20px 0 0 30px;">
            <div style="height:60vh; overflow: auto;">
              <p class="title">操作日志</p>
              <div v-if="historytotal>0" v-loading="historylistLoading" v-for="(item,index) in historyList" :key="index" class="mg_10_0 logBox">
                <div>
                  <span class="fz-s primarycolor logUser">{{item.user_name}}</span>
                  <span class="fz-s color7f">{{item.operation_log}}</span>
                </div>
                <span class="fz-s coloraaa flex_end_center">{{parseTime(item.operation_date_time)}}</span>
              </div>
              <div v-if="historytotal==0">暂无数据</div>

            </div>
            <pagination v-show="historytotal>0" :total="historytotal" :page.sync="historylistQuery.page_no" layout="prev, pager, next, jumper" :limit.sync="historylistQuery.page_size" @pagination="getHistoryList" />
          </div>

        </el-col>

      </el-row>

    </el-dialog>
    <el-dialog :title="title" :visible.sync="dialogChartVisible" width="90%" :append-to-body="true">
      <chart v-if="dialogChartVisible" v-loading="chart_x.length==0" id='chart5' height="500px" width="100%" :name="''" :listx="chart_x" :listy="BigchartY" />
    </el-dialog>
    <el-dialog :title="'调整金额-'+formdata.shop_name" :visible.sync="dialogFormVisible" width="40%" :append-to-body="true">
      <el-form :model="formdata" label-position="right" label-width="150px">
        <el-form-item label="总代销售额" prop="ga_brand_sales">
          <el-input type="text" v-trim v-model="formdata.ga_brand_sales"></el-input>
        </el-form-item>
        <el-form-item label="非总代销售额" prop="not_ga_brand_sales">
          <el-input type="text" v-trim v-model="formdata.not_ga_brand_sales"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible=false">取 消</el-button>
        <el-button type="primary" @click="handleSure">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog title="上传" :visible.sync="dialogFormVisible1" :append-to-body="true" width="55%">
      <div style="min-height:300px">
        <el-form ref="import" :model="importData">
          <el-col :span="24">
            <el-form-item label="上传模板">
              <el-link :href="exampleFile" type="primary" target="_blank">点击下载</el-link>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="点击上传">
              <UploadFile :files="importData.file_path" v-if="dialogFormVisible1" id="logo" :acceptedFiles="'.xlsx'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
            </el-form-item>
          </el-col>
        </el-form>

      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">关闭</el-button>
        <el-button type="primary" :loading="btnLoading?true:false" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="'调整金额-'+activeTableRow.shop_name+'的'+detailformdata.type_name" :visible.sync="dialogDetailFormVisible" width="40%" :append-to-body="true">
      <el-form :model="detailformdata" label-position="right" label-width="150px">

        <el-form-item label="金额" prop="amount">
          <el-input type="number" v-trim v-model="detailformdata.amount"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogDetailFormVisible=false">取 消</el-button>
        <el-button type="primary" @click="handleApply">确 定</el-button>
      </span>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetProfitCenterListByCondition,
  GetCShopDropDwonList,
  GetProfitDetailListByCondition,
  ExportCShopDataByMonth,
  ExportCShopSumDataByCondition,
  AdjustGAAmount,
  ImportKOLServiceFee,
  SingleSaveShopExpenses
} from "@/api/profitcenter";
import { logList } from "@/api/log";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
import Chart from "./components/lineMarker";
import pieChart from "./components/PieChart";
import UploadFile from "@/components/UploadFile";
export default {
  name: "profitcenter",
  components: { Pagination, Contextmenu, Chart, pieChart, Log, UploadFile },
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
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      shopList: [],
      detailInfo: {},
      dialogDetailVisible: false,
      title: "",
      chart_x: [],
      chart_income: [],
      chart_expenses: [],
      chart_profit: [],
      chart_profit_rate: [],
      income_list: [],
      expenses_list: [],
      BigchartY: [],
      dialogChartVisible: false,
      dialogFormVisible: false,
      sum_data: {},
      formdata: {},
      settlementType: 1,
      settlementTypeTitle: {
        1: "(成本价)",
        2: "(代发价)"
      },
      summary: false,
      summaryHeight: 0,
      dialogFormVisible1: false,
      dialogDetailFormVisible: false,
      detailformdata: {},
      importData: {},
      btnLoading: false,
      historytotal: 0,
      historylistQuery: {
        page_size: 50,
        page_no: 1
      },
      historyList: [],
      historylistLoading: false,
      exampleFile:
        process.env.BASE_Download_API + "Templates/KOL服务费模板.xlsx"
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetProfitCenterListByCondition(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.sum_data = response.data.res_content.sum_data;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetCShopDropDwonList({ type: 0 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 跳转
    handleLink(activeTableRow) {
      this.dialogDetailVisible = true;
      this.getHistoryList(activeTableRow);
      this.title = activeTableRow.shop_name + "—" + activeTableRow.year_month;
      var date = new Date(activeTableRow.yearmonth);
      var Y = date.getFullYear() + "-";
      var M =
        (date.getMonth() + 1 < 10
          ? "0" + (date.getMonth() + 1)
          : date.getMonth() + 1) + "-";
      let cur_month = Y + M + "01";
      let Y1 =
        date.getMonth() - 1 == -1
          ? date.getFullYear() - 1 + "-"
          : date.getFullYear() + "-";
      let M1 = "";
      if (date.getMonth() - 1 == -1) {
        M1 = "12-";
      } else {
        M1 =
          (date.getMonth() < 10 ? "0" + date.getMonth() : date.getMonth()) +
          "-";
      }
      let last_month = Y1 + M1 + "01";
      GetProfitDetailListByCondition({
        cur_month: cur_month,
        last_month: last_month,
        profit_id: activeTableRow.id,
        shop_no: activeTableRow.shop_no,
        version: this.settlementType
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.detailInfo = response.data.res_content;
          let chart_x = [];
          let chart_income = [];
          let chart_expenses = [];
          let chart_profit = [];
          let chart_profit_rate = [];
          let income_list = [];
          let expenses_list = [];
          this.detailInfo.monthly_profit_list.forEach(element => {
            chart_x.push(element.year_month);
            chart_income.push(element.income);
            chart_expenses.push(element.expenses);
            chart_profit.push(element.profit);
            chart_profit_rate.push(element.profit_rate);
          });
          this.chart_x = chart_x; //x 轴
          this.chart_income = chart_income; //收入 y轴
          this.chart_expenses = chart_expenses; //支出 y轴
          this.chart_profit = chart_profit; // 毛利润 y轴
          this.chart_profit_rate = chart_profit_rate; //毛利润率 y轴
          this.detailInfo.income_list.forEach(element => {
            income_list.push({
              name: element.type_name,
              value: element.amount
            });
          });
          this.income_list = income_list;
          this.detailInfo.expenses_list.forEach(element => {
            expenses_list.push({
              name: element.type_name,
              value: element.amount
            });
          });
          this.expenses_list = expenses_list;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    openBigChart(x, y) {
      this.BigchartY = y;
      this.dialogChartVisible = true;
    },
    handleUpload() {
      this.dialogFormVisible1 = true;
    },
    changeFile(i) {
      this.importData.file_path = i;
    },
    submitSave() {
      this.btnLoading = true;
      ImportKOLServiceFee({ filePath: this.importData.file_path }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "上传成功"
            });
            this.importData.file_path = "";
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
          this.dialogFormVisible1 = false;
          this.btnLoading = false;
        }
      );
    },
    handleDownload(activeTableRow) {
      ExportCShopDataByMonth({
        shop_no: activeTableRow.shop_no,
        month: activeTableRow.year_month
      }).then(response => {
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计：";
          return;
        }
        if (column.property == "income") {
          sums[index] = this.amountFormat(this.sum_data.sum_income);
        } else if (column.property == "expenses") {
          sums[index] = this.amountFormat(this.sum_data.sum_expense);
        } else if (column.property == "profit") {
          sums[index] = this.amountFormat(this.sum_data.sum_profit);
        } else if (column.property == "ga_brand_sales") {
          sums[index] = this.amountFormat(this.sum_data.sum_ga_brand_sales);
        } else if (column.property == "not_ga_brand_sales") {
          sums[index] = this.amountFormat(this.sum_data.sum_not_ga_brand_sales);
        } else if (column.property == "profit_rate") {
          sums[index] =
            (
              (this.sum_data.sum_profit / this.sum_data.sum_income).toFixed(2) *
              100
            ).toFixed(2) + "%";
        } else if (column.property == "ga_brand_sales_rate") {
          sums[index] =
            (
              (
                this.sum_data.sum_ga_brand_sales /
                (this.sum_data.sum_ga_brand_sales +
                  this.sum_data.sum_not_ga_brand_sales)
              ).toFixed(4) * 100
            ).toFixed(2) + "%";
        } else if (column.property == "not_ga_brand_sales_rate") {
          sums[index] =
            (
              (
                this.sum_data.sum_not_ga_brand_sales /
                (this.sum_data.sum_ga_brand_sales +
                  this.sum_data.sum_not_ga_brand_sales)
              ).toFixed(4) * 100
            ).toFixed(2) + "%";
        }
      });
      return sums;
    },
    handleEdit(activeTableRow) {
      this.dialogFormVisible = true;
      this.formdata = Object.assign({}, this.activeTableRow);
    },
    handleEditDetail(activeTableRow) {
      this.dialogDetailFormVisible = true;
      this.detailformdata = Object.assign({}, activeTableRow);
    },
    getHistoryList(activeTableRow) {
      this.historylistLoading = true;
      this.historylistQuery.operation_name = "shop_expenses_tbl";
      this.historylistQuery.key = activeTableRow.id;
      logList(this.historylistQuery).then(response => {
        this.historylistLoading = false;
        if (response.data.res_status_code == 0) {
          this.historyList = response.data.res_content.data_list;
          this.historytotal = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 修改总代非总代金额
    handleSure() {
      AdjustGAAmount(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "调整成功"
          });
          this.dialogFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 修改小项金额
    handleApply() {
      let detailformdata = {
        pro_id: this.detailformdata.pro_id,
        amount: this.detailformdata.amount,
        pro_type: this.detailformdata.type
      };
      SingleSaveShopExpenses(detailformdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "调整成功"
          });
          this.dialogDetailFormVisible = false;
          this.handleLink(this.activeTableRow);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDownloadSum() {
      ExportCShopSumDataByCondition({
        shop_no: this.listQuery.shop_no,
        year: this.listQuery.year,
        month: this.listQuery.month
      }).then(response => {
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    amountFormat,
    parseTime
  }
};
//{"search":[{"type":"select","placeholder":"选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"datepicker","placeholder":"选择年月","model":"yearmonth"}],"add":{"show":true,"link":""},"table":[{"label":"年月","type":"text","prop":"yearmonth","content":"yearmonth"},{"label":"利润团队","type":"text","prop":"shop_name","content":"shop_name"},{"label":"收入","type":"text","prop":"income","content":"income"},{"label":"支出","type":"text","prop":"expenses","content":"expenses"},{"label":"毛利润","type":"text","prop":"profit","content":"profit"},{"label":"毛利率","type":"text","content":"profit_rate","prop":"profit_rate"}],"name":"profitcenter","file":"profitcenter","pagesize":"50","port":"GetProfitCenterListByCondition","iscontextmenu":true,"isCustomize":false}
</script>

