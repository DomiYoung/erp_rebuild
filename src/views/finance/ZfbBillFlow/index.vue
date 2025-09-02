<template>
  <!-- 支付宝账单流水 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader" style="margin-right:10px">
          <span class="filter-item">
            <el-date-picker v-trim v-model="listQuery.year_month" style="width: 200px;" type="month" format="yyyy-MM" value-format="yyyy-MM" placeholder="选择年月" @keyup.enter.native="handleFilter" @change="handleGetShopRule"></el-date-picker>
          </span>
          <el-select v-trim v-model='listQuery.shop_no' class="filter-item " style="width: 200px;" @keyup.enter.native="handleFilter" @change="handleGetShopRule" filterable clearable placeholder='请选择店铺'>
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
            </el-option>
          </el-select>
          <el-select v-trim v-model='listQuery.transaction_type' class="filter-item " style="width: 120px;" @keyup.enter.native="handleFilter" filterable clearable placeholder='请选择交易类型'>
            <el-option v-for="item in transactionTypeList" :key="item.name" :label="item.name" :value="item.name">
            </el-option>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
          <el-tooltip effect="dark" content="默认重新归类 '其它-待分配' 类型数据" placement="bottom-start">
            <el-button v-waves class="filter-item" type="primary" @click="handleReclassified(listQuery, 0)" :loading="loading">重新归类</el-button>
          </el-tooltip>
          <el-button v-waves class="filter-item hasIcon-btn" type="primary" icon="el-icon-download" @click="handleExport" :loading="loading1">导出账单明细</el-button>
          <el-button v-waves class="filter-item hasIcon-btn" type="primary" @click="popularSearch('kol_clearing')">按红人结算检查</el-button>
          <el-button v-waves class="filter-item hasIcon-btn" type="primary" @click="popularSearch('profit_center')">按利润中心检查</el-button>
          <el-tooltip effect="dark" :content="newResult" placement="bottom-start">
            <div class="resultStyle">{{newResult}}</div>
          </el-tooltip>
          <span v-if="billrules.id">{{billrules.shop_name}}{{billrules.settlement_period}}采用{{billrules.bill_source_name}}</span>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :summaryMethod="summaryMethod" :listQuery="listQuery" :total="total" :list="list" height="72vh" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="amount_sum" slot-scope="slotProps">
        <span :class="slotProps.row.qt == 1 ? 'amount_sum' : '' ">{{ number_format(slotProps.row.amount_sum) }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetails(activeTableRow)">
          <span>查看明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-refresh-right" @click.native="handleReclassified(activeTableRow, 1)">
          <span>重新归类</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="`${activeTableRow.transaction_type}-明细`" :visible.sync="dialogVisibleDetail" width="80%" :append-to-body="true">
      <el-button style="margin-bottom:10px;margin-right:10px" v-waves type="primary" icon="el-icon-download" @click="handleDownload" :loading="exportLoading">导出</el-button>
      <el-alert v-if="activeTableRow.qt == 1" :title="`此店铺${activeTableRow.year_month}月支付宝流水有未归类数据，请尽快维护C店账单类型对应关系`" type="error" class="message"></el-alert>
      <CommonTable ref="commonTable1" :listQuery="listQuery1" :total="total1" :list="list1" height="50vh" :fieldConf="fieldConf1" :listLoading="listLoading1" @refresh="getDetailList">
        <template slot="create_time" slot-scope="slotProps">
          <span>{{ parseTime(slotProps.row.create_time, '{y}-{m}-{d}') }}</span>
        </template>
      </CommonTable>
    </el-dialog>
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Contextmenu from "@/components/Contextmenu";
import { parseTime, number_format, addClac } from "@/utils/index";
import { GetShopList, GetBaseDataByCodetype } from "@/api/common";
import {
  GetAlipaySummary,
  GetAlipayBillingDetails,
  RefreshAliPayBillingFromOtherType,
  ExportAlipayBillingDetails,
  ExportAllAlipayBillingDetails,
  GetMonthlySettlementTrackingList4Cshop,
  CompareAlipayValue // 支付宝流水交易类型比对
} from "@/api/finance";
import qs from "qs";
// 默认上一个月
let date = new Date();
let year = date.getFullYear();
let month = date.getMonth();
if (month == 0) {
  year = year - 1;
  month = 12;
} else if (month < 10) {
  month = "0" + month;
}
export default {
  name: "ZfbBillFlow",
  components: { AdvancedSearch, Contextmenu, CommonTable },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      total: 0,
      total1: 0,
      listLoading: false, // 加载loading
      listLoading1: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        year_month: year + "-" + month,
        shop_no: "002"
      }, // 搜索条件
      list: [],
      list1: [], // 明细列表
      activeTableRow: {},
      fieldConf: {},
      fieldConf1: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      shopList: [],
      transactionTypeList: [],
      dialogVisibleDetail: false,
      loading: false, // 重新归类loading
      exportLoading: false, // 导出loading
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, // 搜索条件
      loading1: false,
      newResult: "",
      // 传入到新接口的变量
      resultParams: {},
      billrules: {}
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    parseTime,
    number_format,
    addClac,
    getInfo() {
      GetShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "platform_payment_type" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.transactionTypeList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    // 获取列表
    getList(data = {}) {
      if (!this.listQuery.year_month) {
        this.$message.warning("请选择年月");
        return;
      }
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      GetAlipaySummary({ ...this.listQuery, ...tableListQuery }).then(
        response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list;
            this.fieldConf = response.data.res_content.field_conf;
            this.total = response.data.res_content.total_count;
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0;
            }
            this.$nextTick(() => {
              if (this.$refs.commonTable) {
                this.$refs.commonTable.doLayout();
              }
            });
            // 判断如果查询条件店铺有值得时候，需要将查询条件、筛选后的结果中的交易类型作为List
            if (
              this.listQuery.shop_no &&
              (this.listQuery.transaction_type === undefined ||
                this.listQuery.transaction_type === "")
            ) {
              this.transaction_typeArr = [];
              // 组装数组
              this.list.forEach(item => {
                this.transaction_typeArr.push(item.transaction_type);
              });
              // 拼接参数
              this.resultParams = {
                shop_no: this.listQuery.shop_no,
                report_type: "",
                transaction_type: this.transaction_typeArr
              };
              this.CompareAlipayValue();
            } else {
              this.newResult = "";
            }
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
              duration: "5000"
            });
          }
        }
      );
      this.handleGetShopRule();
    },
    // 点击按照红人中心检查或者按照利润中心检查
    popularSearch(typeName) {
      if (
        this.listQuery.shop_no &&
        (this.listQuery.transaction_type === undefined ||
          this.listQuery.transaction_type === "")
      ) {
        this.resultParams = {
          shop_no: this.listQuery.shop_no,
          report_type: typeName,
          transaction_type: this.transaction_typeArr
        };
        this.CompareAlipayValue();
      } else {
        this.$message.error("请先选择店铺");
      }
    },

    // 支付宝流水交易类型比对
    CompareAlipayValue() {
      CompareAlipayValue(this.resultParams)
        .then(res => {
          if (res.data.res_status_code == "0") {
            this.newResultArr = [];
            res.data.res_content.forEach(item => {
              this.newResultArr.push(item.alipay_value_name);
            });
            this.newResult = this.newResultArr.toString();
          }
        })
        // eslint-disable-next-line handle-callback-err
        .catch(err => {});
    },

    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row;
    },
    // 重新归类
    handleReclassified(row, type) {
      if (type == 0) {
        if (!row.year_month) {
          this.$message.warning("请选择年月");
          return;
        }
        this.loading = true;
      }
      let formdata = Object.assign({}, row);
      RefreshAliPayBillingFromOtherType({
        ...formdata,
        match_rule: this.billrules.match_rule
      }).then(res => {
        this.loading = false;
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "归类成功"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 查看明细
    handleDetails(row) {
      this.dialogVisibleDetail = true;
      this.listQuery1 = {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      };
      this.getDetailList();
    },
    // 获取明细列表
    getDetailList(data = {}) {
      if (this.activeTableRow) {
        this.listQuery1 = Object.assign(this.listQuery1, this.activeTableRow);
      }
      let { tableListQuery = {} } = data;
      this.listLoading1 = true;
      GetAlipayBillingDetails({
        ...this.listQuery1,
        ...tableListQuery
      }).then(response => {
        this.listLoading1 = false;
        if (response.data.res_status_code == 0) {
          this.list1 = response.data.res_content.data_list;
          this.fieldConf1 = response.data.res_content.field_conf;
          this.total1 = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            if (this.$refs.commonTable1) {
              this.$refs.commonTable1.doLayout();
            }
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration: "5000"
          });
        }
      });
    },
    // 导出(明细)
    handleDownload() {
      this.exportLoading = true;
      ExportAlipayBillingDetails({
        ...this.listQuery1
      }).then(res => {
        this.exportLoading = false;
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 总计
    summaryMethod(param) {
      const { columns, data } = param;
      let sums = [];
      let values = {};
      values["amount_sum"] = data.map(item => Number(item["amount_sum"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计";
          return;
        }
        switch (column.property) {
          case "amount_sum":
            sums[index] = this.number_format(this.sum(values["amount_sum"]));
            break;
          default:
            break;
        }
      });

      return sums;
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return this.addClac(prev, curr);
        } else {
          return prev;
        }
      }, 0);
    },
    // 导出
    handleExport() {
      if (!this.listQuery.year_month && !this.listQuery.shop_no) {
        this.$message.warning("请选择年月和店铺");
        return false;
      }
      if (!this.listQuery.year_month) {
        this.$message.warning("请选择年月");
        return false;
      }
      if (!this.listQuery.shop_no) {
        this.$message.warning("请选择店铺");
        return false;
      }
      this.loading1 = true;
      ExportAllAlipayBillingDetails({
        ...this.listQuery
      }).then(res => {
        this.loading1 = false;
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 通过账期和店铺获取规则名称
    handleGetShopRule() {
      GetMonthlySettlementTrackingList4Cshop({
        month: this.listQuery.year_month,
        shop_no: this.listQuery.shop_no,
        type: "online_retailers"
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.billrules = res.data.res_content.data_list[0] ? res.data.res_content.data_list[0] : {};
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.message {
  display: inline-block;
  vertical-align: middle;
  width: 40%;
}
.amount_sum {
  color: red;
  font-weight: 700;
}
.resultStyle {
  color: red;
  font-size: 16px;
  margin-left: 20px;
  margin-top: 5px;
  width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  float: right;
}
</style>