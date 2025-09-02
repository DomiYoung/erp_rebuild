<template>
  <div>
    <div class="filter-container">

      <el-date-picker type="month" :clearable="false" placeholder='月份' v-trim v-model='listQuery.last_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="month" :clearable="false" placeholder='月份' v-trim v-model='listQuery.next_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" :loading="listLoading?true:false" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>

    </div>
    <el-table v-loading="listLoading" ref="table" stripe show-summary :summary-method="getSummaries" :key="tableKey" :data="list" border fit highlight-current-row style="width: 100%;" height="400" class="tablestyle" header-cell-class-name="headerstyle">
      <template v-for="(item,index) in fieldConf.field_list">
        <el-table-column :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="item.field_code">
              <span v-if="item.field_code === 'next_month_proportion_balance' || item.field_code === 'last_month_proportion_balance' || item.field_code === 'change_ratio'">
                <span v-if="typeOf(scope.row[item.field_code])=='number'&&scope.row[item.field_code]>0">{{ amountFormat(scope.row[item.field_code])}}%</span>
              </span>
              <span v-else>
                <span v-if="typeOf(scope.row[item.field_code])=='string'">{{ scope.row[item.field_code] }}</span>
                <span v-if="typeOf(scope.row[item.field_code])=='number'&&scope.row[item.field_code]>0">{{ amountFormat(scope.row[item.field_code])}}</span>
              </span>
            </span>
          </template>
        </el-table-column>
      </template>
    </el-table>
  </div>
</template>
<script>
import { GetEndingBalanceInventory } from "@/api/finance";
import { GetBaseDataByCondition } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import UploadFile from "@/components/UploadFile";

export default {
  name: "InternalSalesReportDetails",
  components: { Pagination, Contextmenu, CommonTable, UploadFile },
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
        last_month: parseTime(
          new Date(new Date().getTime() - 60 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        ),
        next_month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        )
      }, //搜索条件
      list: [],
      activeTableRow: {},
      table_type: [],
      company: [],
      fieldConf: {},
      sum_data: {},
      summaryPropList: ["next_month_amount", "last_month_amount"]
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.$refs.table &&
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
          this.$refs.menu.closeMenu();
        });
    });
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetEndingBalanceInventory({
        ...this.listQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          let result = [...response.data.res_content.data_list];
          let pushedData = {
            change_ratio: 0,
            last_month_amount: 0,
            last_month_proportion_balance: 0,
            next_month_amount: 0,
            next_month_proportion_balance: 0,
            type_name: "其中：库存商品情况"
          };
          result.splice(-3, 0, pushedData);
          this.list = result;
          this.fieldConf = response.data.res_content.field_conf;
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
    // 导入
    handleExport() {
      this.dialogUploadVisible = true;
      this.$set(
        this.formdata,
        "datetime_month",
        this.listQuery.year_month ||
          parseTime(new Date(new Date().getTime()), "{y}-{m}")
      );
      this.$set(this.formdata, "filePath", "");
      this.$set(
        this.formdata,
        "casscust_code",
        this.listQuery.casscust_code || ""
      );
      this.$set(this.formdata, "orgcode", this.listQuery.org_code || "");
      this.$nextTick(() => {
        this.$refs["sendUpload"].clearValidate();
      });
    },
    // 保存
    submitFile() {
      this.$refs["sendUpload"].validate(valid => {
        if (valid) {
          ImportInternalSalesReport(this.formdata).then(response => {
            this.btnLoding = true;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功"
              });

              this.dialogUploadVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
            this.btnLoding = false;
          });
        } else {
          return false;
        }
      });
    },
    openMenu(row, column, event) {
      //   this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    changeFile(i) {
      this.formdata.filePath = i;
    },
    typeOf(val) {
      return typeof val;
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

