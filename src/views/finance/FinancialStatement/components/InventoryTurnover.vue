<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='品牌' v-trim v-model='listQuery.brand' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='商品名称' v-trim v-model='listQuery.mater_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker type="month" :clearable="false" placeholder='起始时间' v-trim v-model='listQuery.start_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="month" :clearable="false" placeholder='结束时间' v-trim v-model='listQuery.end_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.nc_org' clearable filterable placeholder='公司主体' style="width:200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in company" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" :loading="listLoading?true:false" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" show-summary :summary-method="getSummaries" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='品牌' min-width="100" sortable="custom" prop='brand' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand}}</span>
        </template>
      </el-table-column>
      <el-table-column label='存货名称' min-width="200" :show-overflow-tooltip="true" sortable="custom" prop='mater_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.mater_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='物料编码' min-width="100" sortable="custom" prop='mater_code' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.mater_code}}</span>
        </template>
      </el-table-column>
      <el-table-column label='期末数量' min-width="100" sortable="custom" prop='balance_num' align="right">
        <template slot-scope="scope">
          <span>{{amountFormat(scope.row.balance_num) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='期末金额' min-width="100" sortable="custom" prop='balance_amount' align="right">
        <template slot-scope="scope">
          <span>{{amountFormat(scope.row.balance_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='当期销量' min-width="100" sortable="custom" prop='current_sales' align="right">
        <template slot-scope="scope">
          <span>{{amountFormat(scope.row.current_sales) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='周转次数/年' min-width="100" sortable="custom" prop='capital_funds_turnover_rate' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.capital_funds_turnover_rate}}</span>
        </template>
      </el-table-column>

    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
                    <span>点击事件</span>
                </el-dropdown-item> -->
      </div>
    </Contextmenu>

    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
  </div>
</template>
<script>
import { RHSSummaryReportForms } from "@/api/finance";
import { GetBaseDataByCondition } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "storageAndSummary",
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    reportType: {
      type: String
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        start_date:
          parseTime(new Date(new Date().getTime()), "{y}-{m}") + "-01",
        end_date: this.getCurrentMonthLast()
      }, //搜索条件
      list: [],
      activeTableRow: {},
      table_type: [],
      company: [],
      sum_data: {},
      summaryPropList: ["balance_num", "balance_amount", "current_sales"]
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
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      RHSSummaryReportForms({
        report_type: this.reportType,
        ...this.listQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
          //   this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetBaseDataByCondition({ code_type: "nc_org" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.company = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },

    handleFilter() {
      //   this.listQuery.page_no = 1;
      this.getList();
    },
    getCurrentMonthLast() {
      var date = new Date();
      var currentMonth = date.getMonth();
      var nextMonth = ++currentMonth;
      var nextMonthFirstDay = new Date(date.getFullYear(), nextMonth, 1);
      var oneDay = 1000 * 60 * 60 * 24;
      var lastTime = new Date(nextMonthFirstDay - oneDay);
      var month = parseInt(lastTime.getMonth() + 1);
      var day = lastTime.getDate();
      if (month < 10) {
        month = "0" + month;
      }
      if (day < 10) {
        day = "0" + day;
      }
      return date.getFullYear() + "-" + month + "-" + day;
    },
    openMenu(row, column, event) {
      //   this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      columns.forEach((column, index) => {
        if (this.summaryPropList.indexOf(column.property) > -1) {
          values[column.property] = data.map(item =>
            Number(item[column.property])
          );
          sums[index] = this.sum(values[column.property]);
          sums[index] = this.amountFormat(sums[index]);
        } else {
          sums[index] = "";
        }
        if (index === 0) {
          sums[index] = "单页合计：";
          return;
        }
      });
      return sums;
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"仓库名","model":"warehouse_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"物料编码","model":"mater_code"},{"type":"input","placeholder":"上传人","model":"create_user_name"},{"type":"datepicker","placeholder":"时间","model":"start_date"},{"type":"input","placeholder":"组织","model":"orgs_name"}],"add":{"show":false,"link":""},"table":[{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"mater_code","content":"mater_code","type":"text","label":"物料编码"},{"label":"物料名称","prop":"mater_name","content":"mater_name","type":"text"},{"prop":"brand","content":"brand","type":"text","label":"品牌名称"},{"prop":"standard","content":"standard","type":"text","label":"规格"},{"prop":"model","content":"model","type":"text","label":"型号"},{"prop":"unit","content":"unit","type":"text","label":"主单位"}],"name":"financialStatement","file":"finance","pagesize":"50","port":"RHSSummaryInquire","iscontextmenu":true,"isCustomize":false}
</script>

