<template>
  <!-- 未对账商品 -->
  <div class="container">
    <div class="filter-container">
      <AdvancedSearch
        class="filter-item"
        ref="advancedSearch"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <span class="filter-item date-picker-smaller">
            <el-date-picker
              v-trim v-model="consign_time"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="出库时间始"
              end-placeholder="出库时间终"
              :picker-options="pickerOptions"
            >
            </el-date-picker>
          </span>
          <el-select
            placeholder="结算店铺"
            v-trim v-model="listQuery.shop_no"
            class="filter-item"
            clearable
            multiple
            collapse-tags
            style="width: 230px;"
            @keyup.enter.native="handleFilter"
            filterable
          >
            <el-option
              v-for="item in shopList"
              :key="item.shop_no"
              :label="item.shop_name"
              :value="item.shop_no"
            />
          </el-select>
          <el-input
            placeholder="商品编码"
            v-trim v-model="listQuery.goods_no"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            placeholder="商品名称"
            v-trim v-model="listQuery.goods_name"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            placeholder="JY单号"
            v-trim v-model="listQuery.trade_no"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            placeholder="原始单号"
            v-trim v-model="listQuery.source_no"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            :loading='listLoading'
            @click="handleFilter"
          ></el-button>
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-download"
            :loading='downLoading'
            @click="handleDownload"
            >导出</el-button
          >
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建时间" prop="trade_time" label-width="80px">
                  <el-date-picker
                    v-trim v-model="listQuery.trade_time"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="退款成功时间"
                  prop="refund_successful_time"
                >
                  <el-date-picker
                    v-trim v-model="listQuery.refund_successful_time"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="退款阶段" prop="return_stage" label-width="80px">
                  <el-select
                    v-trim v-model="listQuery.return_stage"
                    class="filter-item"
                    clearable
                    style="width: 337px;"
                    placeholder="退款阶段"
                    @keyup.enter.native="handleFilter"
                    filterable
                  >
                    <el-option
                      v-for="item in refund_stageList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退款类型" prop="refund_type">
                  <el-select
                    v-trim v-model="listQuery.refund_type"
                    class="filter-item"
                    clearable
                    style="width: 337px;"
                    placeholder="退款类型"
                    @keyup.enter.native="handleFilter"
                    filterable
                  >
                    <el-option
                      v-for="item in goods_rejectedList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      :list="list"
      :fieldConf="fieldConf"
      :total="total"
      :listLoading="listLoading"
      :listQuery="listQuery"
      height="72vh"
      @refresh="getList"
    ></CommonTable>
  </div>
</template>

<script>
import Contextmenu from "@/components/Contextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import OperationLog from "@/components/OperationLog"; // 操作日志
import Log from "@/components/Log";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import {
  GetBaseDataByCodetype, // 公用接口
  GetShopByClearingShop
} from "@/api/common";
import { GetUnReconciliationProduct, ExportByMonth } from "@/api/finance";
import { parseTime } from "@/utils/index";
const days = new Date(new Date().getFullYear(), new Date().getMonth(), 0);
const start = parseTime(new Date(new Date().getFullYear(), new Date().getMonth()-1, 1),'{y}-{m}-{d}');
const end = parseTime(new Date(new Date().getFullYear(), new Date().getMonth()-1, days.getDate()),'{y}-{m}-{d}');
export default {
  name: "UnreconciledGoods",
  components: {
    Contextmenu,
    AdvancedSearch,
    OperationLog, // 操作日志
    Log,
    CommonTable
  },
  directives: {
    waves
  },
  data() {
    return {
      total: 0,
      activeTableRow: {},
      list: [], // 列表数据
      listLoading: false, //加载loading
      tableListQuery: {},
      listQuery: {
        page_size: 10,
        page_no: 1,
        shop_no: ["059"],
      }, //搜索条件
      consign_time: [start,end],
      fieldConf: {},
      shopList: [],
      reconciliation_status: [],
      refund_stageList: [],
      goods_rejectedList: [],
      downLoading:false,
      pickerOptions: {
        onPick: ({ maxDate, minDate }) => {
          this.minDate = minDate;
          this.pickerMinDate = new Date(minDate).getTime();
        },
        disabledDate:(time)=> {
          if (this.pickerMinDate) {
            const timespan =  90 * 24 * 3600 * 1000; // 不超过三个月
            let maxTime = this.pickerMinDate + timespan;
            let minTime = this.pickerMinDate - timespan;
            return time.getTime() > maxTime || time.getTime() < minTime;
          }
        }
      },
    };
  },
  created() {
    this.getInfo();
    this.getList();
  },
  methods: {
    parseTime,
    getList(data = {}) {
      this.initListQuery()
      let listQuery = Object.assign({}, this.listQuery);
      data.tableListQuery?this.tableListQuery = data.tableListQuery:''
      this.listQuery['shop_no']&& (listQuery['shop_no'] = this.listQuery['shop_no'].join(','));
      this.listLoading = true;
      GetUnReconciliationProduct({ ...listQuery, ...this.tableListQuery }).then(
        response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list;
            this.total = response.data.res_content.total_count;
            this.fieldConf = response.data.res_content.field_conf;
          } else {
            return this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    initListQuery() {
      if (this.consign_time) {
        this.listQuery.stockout_from = this.consign_time[0];
        this.listQuery.stockout_to = this.consign_time[1];
      } else {
        this.listQuery.stockout_from = "";
        this.listQuery.stockout_to = "";
      }
    },
    // 公用相同请求下拉
    handleGetBaseData(str, obj) {
      GetBaseDataByCodetype({ codetype: str }).then(res => {
        if (res.data.res_status_code == 0) {
          this[obj] = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getInfo() {
      // 结算店铺
      GetShopByClearingShop({
        shop_type: "Cshop,Tmall",
        is_use: true,
        realizable_method: -1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 退款阶段
      this.handleGetBaseData("refund_stage", "refund_stageList");
      // 退款类型
      this.handleGetBaseData("goods_rejected", "goods_rejectedList");
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 导出
    handleDownload() {
      this.downLoading = true
      let listQuery = Object.assign({}, this.listQuery);
      this.listQuery['shop_no']&& (listQuery['shop_no'] = this.listQuery['shop_no'].join(','));
      GetUnReconciliationProduct({
        ...listQuery,
        ...this.tableListQuery,
        export: 1
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      this.downLoading = false
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  padding-top: 10px;
}
/deep/ {
  .el-date-editor--daterange.el-input__inner {
    width: 337px;
  }
  .el-date-editor .el-range-separator {
    width: 8%;
  }
}
</style>
