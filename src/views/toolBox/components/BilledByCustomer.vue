<template>
  <div>
    <div class="filter-container" style="margin-bottom: 10px;">
      <el-select v-trim v-model="listQuery.is_audit" clearable filterable placeholder="审核状态" @change="autoSearch">
        <el-option v-for="item in stateList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-date-picker v-trim v-model="currentDate" type="daterange" value-format="yyyy-MM-dd" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
      </el-date-picker>
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" @change="autoSearch">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-input v-trim v-model="listQuery.buyer_nick" placeholder="客户名称" clearable style="width: 200px;" @keyup.enter.native="getFilterField" />
      <el-input v-trim v-model="listQuery.trade_no" placeholder="请输入旺店通单号" clearable style="width: 200px;" @keyup.enter.native="getFilterField" />
      <el-button v-waves type="primary" icon="el-icon-search" @click="getFilterField">搜索</el-button>
      <el-switch v-trim v-model="isAddmosaic" inactive-text="显示成本价">
      </el-switch>
    </div>
    <div class="mainContainer" style="min-height:580px" v-if="filterList.length==0">暂无数据</div>
    <div v-else class="mainContainer" v-for="( item, index ) in filterList" :key="item.trade_no" style="margin:6px 0">
      <div class="filter-container">
        <el-input v-trim v-model="item.trade_no" placeholder="订单编号" disabled clearable style="width: 200px;" />
        <el-input v-trim v-model="item.order_number" placeholder="商品件数" disabled oninput="value=value.replace(/[^\d]/g,'')" clearable style="width: 160px;">
          <template slot="append">件</template>
        </el-input>
        <el-input v-trim v-model="item.weight" placeholder="重量" oninput="value=value.replace(/[^\d.]/g,'')" clearable style="width: 160px;" @input="changeInputVal($event)" @keyup.enter.native="handleFilter(item)">
          <template slot="append">KG</template>
        </el-input>
        <el-select v-trim v-model="item.province" clearable filterable placeholder="省份" style="width: 140px;" disabled>
          <el-option v-for="item in provinceList" :key="item.region_id" :label="item.region_name" :value="item.region_name">
          </el-option>
        </el-select>
        <el-select v-trim v-model="item.city" clearable filterable placeholder="城市" style="width: 140px;" disabled>
          <el-option v-for="item in cityList" :key="item.region_id" :label="item.region_name" :value="item.region_name">
          </el-option>
        </el-select>
        <el-input type="textarea" v-trim v-model="item.address" style="width: 400px;" disabled placeholder="请输入收件人地址" clearable autosize />
        <el-button v-waves type="primary" icon="el-icon-data-analysis" disabled>自动解析</el-button>
        <el-button v-waves :ref="'refName'+item.trade_no" type="primary" icon="el-icon-search" @click="handleFilter(item)">搜索</el-button>
      </div>
      <el-table v-loading="listLoading[item.trade_no]" :key="tableKey" ref="table" :data="list.get(item.trade_no)" border fit stripe highlight-current-row style="width: 100%;" :summary-method="getSummaries" show-summary header-cell-class-name="headerstyle">
        <el-table-column label='仓库' sortable prop='warehouse_name' align="left" width='340'>
          <template slot-scope="scope">
            <span :class="{red: !scope.row.has_enough_stock}">{{ scope.row.warehouse_name}}</span>
            <tag v-for="( item ) in setTagState(scope.row.mark_state)" :key="item.word" :scene="item.type" effect="dark" style="padding:0 4px;">{{ item.word }}</tag>
            <!-- <tag scene="danger" effect="dark">1111</tag> -->
          </template>
        </el-table-column>
        <el-table-column label='物流名称' sortable prop='logistics_name' align="left" width='90'>
          <template slot-scope="scope">
            <span :class="{red: !scope.row.has_enough_stock}">{{ scope.row.logistics_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='合计金额' sortable prop='total_price' align="right" width='140'>
          <template slot-scope="scope">
            <el-row>
              <el-col :span="14">
                <span v-if="!isAddmosaic" :class="{red: !scope.row.has_enough_stock}">************</span>
                <span v-if="isAddmosaic" :class="{red: !scope.row.has_enough_stock}">￥
                  <b>{{ amountFormat(scope.row.total_price) }}</b>
                </span>
              </el-col>
              <el-col :span="10">
                <el-tag v-if="scope.row.total_price_price_spread>0&&isAddmosaic" type="info">+
                  <b>{{ scope.row.total_price_price_spread }}</b>
                </el-tag>
              </el-col>
            </el-row>
          </template>
        </el-table-column>
        <el-table-column label='出库成本' sortable prop='cost' align="right" width='140'>
          <template slot-scope="scope">
            <el-row>
              <el-col :span="14">
                <span v-if="!isAddmosaic" :class="{red: !scope.row.has_enough_stock}">************</span>
                <span v-if="isAddmosaic" :class="{red: !scope.row.has_enough_stock}">￥
                  <b>{{ amountFormat(scope.row.cost) }}</b>
                </span>
              </el-col>
              <el-col :span="10">
                <el-tag v-if="scope.row.cost_price_spread>0&&isAddmosaic" type="info">+
                  <b>{{ scope.row.cost_price_spread }}</b>
                </el-tag>
              </el-col>
            </el-row>
          </template>
        </el-table-column>
        <el-table-column label='运费金额' sortable prop='freight' align="right" width='140'>
          <template slot-scope="scope">
            <el-row>
              <el-col :span="14">
                <span :class="{red: !scope.row.has_enough_stock}">￥
                  <b>{{ amountFormat(scope.row.freight) }}</b>
                </span>
              </el-col>
              <el-col :span="10">
                <el-tag v-if="scope.row.freight_price_spread>0" type="info">+
                  <b>{{ scope.row.freight_price_spread }}</b>
                </el-tag>
              </el-col>
            </el-row>
          </template>
        </el-table-column>
        <el-table-column label='运费计算过程' sortable prop='accounting_rule_name' align="left">
          <template slot-scope="scope">
            <span :class="{red: !scope.row.has_enough_stock}">{{ scope.row.accounting_rule_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='运费规则' sortable prop='accounting_rules' align="left">
          <template slot-scope="scope">
            <span :class="{red: !scope.row.has_enough_stock}">{{ scope.row.accounting_rules}}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>

  </div>
</template>
<script>
// common address province api methods
import {
  GetRegionList,
  GetRegionListByName,
  GetBaseDataByCodetype,
  GetShopByUser
} from "@/api/common";

import {
  GetLogisticsFeesInputByCondition, // 获取物流资费查询
  GetOrderDetailsByTradeNo, // 获取订单信息
  GetOrderDeliveryStatus // 获取本日和本月的订单发送情况
} from "@/api/toolBox";

// import utils methods
import { amountFormat } from "@/utils/index";

import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
// import Tag from "@/components/Tag";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "BilledByCustomer",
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
      listLoading: {}, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        trade_time_from: "",
        trade_time_to: "",
        is_audit: ""
      }, //搜索条件
      filterListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      activeTableRow: {},
      wareHouseList: [], // wareHouse
      provinceList: [],
      cityList: [],
      districtList: [],
      receiver_address: "", // receiver address
      currentDate: [parseTime(new Date(new Date() - 14 * 24 * 60 * 60 * 1000),"{y}-{m}-{d}"),parseTime(new Date(),"{y}-{m}-{d}")],
      stateList: [], // 审核状态
      shopList: [], // 店铺
      filterList: [],
      list: new Map(),
      isAddmosaic: true // 是否显示成本 is show mosaic
    };
  },
  created() {
    this.getShopList();
    this.getStateList();
  },
  computed: {
    // disabled the button if not satisfied
    isDisabled: function() {
      return (
        !this.listQuery.weight ||
        !this.listQuery.province ||
        !this.listQuery.city
      );
    }
  },
  watch: {},
  mounted() {},
  methods: {
    /**
     * @description: get order detail info
     * @param {type}
     * @return {type}
     */
    getOrderDetailsByTradeNo() {
      const _loading = this.$loading({
        lock: true,
        target: document.querySelector(".mainContainer")
      });
      GetOrderDetailsByTradeNo(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.filterList = response.data.res_content || [];
          this.setMapKey();
          _loading.close();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description: set list map key
     * @param {type}
     * @return {type}
     */
    setMapKey() {
      let data = this.filterList;
      data.forEach(item => {
        if (
          item["logistics_fees_list"] &&
          item["logistics_fees_list"].length > 0
        ) {
          this.list.set(item.trade_no, item["logistics_fees_list"]);
        }
      });
    },
    /**
     * @description: 获取审核状态
     * @param {type}
     * @return {type}
     */
    getStateList() {
      GetBaseDataByCodetype({
        codetype: "logistics_audit"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          // code fault handling
          this.stateList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */

    getOrderList() {
      // lock this request
      let trade_no = this.filterListQuery["trade_no"];
      this.$set(this.listLoading, trade_no, true);
      GetLogisticsFeesInputByCondition(this.filterListQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(this.list, trade_no, response.data.res_content);
          this.$set(this.listLoading, trade_no, false);
          // this.list[trade_no] = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // sort change callback operation
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.filterListQuery.direction = "desc";
      } else if (order == "ascending") {
        this.filterListQuery.direction = "asc";
      } else {
        this.filterListQuery.direction = "";
      }
      this.filterListQuery.order_by = prop;
      this.getOrderList();
    },
    /**
     * @description: filter actions
     * @param {type}
     * @return {type}
     */
    getFilterField() {
      if (!this.listQuery.buyer_nick && !this.listQuery.trade_no) {
        this.$message({
          message: "请输入客户昵称或旺店通单号进行查询!"
        });
        return;
      }
      if (this.currentDate) {
        this.currentDate.length > 0 &&
          this.$set(
            this.listQuery,
            "trade_time_from",
            this.currentDate[0] + " 00:00:00"
          );
        this.currentDate.length > 0 &&
          this.$set(
            this.listQuery,
            "trade_time_to",
            this.currentDate[1] + " 23:59:59"
          );
      } else {
        this.$set(this.listQuery, "trade_time_from", "");
        this.$set(this.listQuery, "trade_time_to", "");
      }
      this.listQuery.page_no = 1;
      // 获取多重 过滤条件
      this.getOrderDetailsByTradeNo();
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    handleFilter(temp) {
      let _temp = JSON.parse(JSON.stringify(temp));
      let { logistics_fees_list, ...resetParam } = _temp;
      if (parseFloat(resetParam.weight) <= 0) {
        this.$message({
          message: "输入的重量不能为0!"
        });
        return;
      }

      let commonObj = {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      };
      this.filterListQuery = Object.assign({}, resetParam, commonObj);
      this.getOrderList();
    },
    /**
     * @description: get shop list
     * @param {type}
     * @return {type}
     */
    getShopList() {
      GetShopByUser().then(response => {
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
    /**
     * @description: auto execute search
     * @param {type}
     * @return {type}
     */
    autoSearch() {
      if (!this.isDisabled) {
        this.getFilterField();
      }
    },
    /**
     * @description: 成本低 合计低
     * @param {type}
     * @return {type}
     */
    setTagState(str) {
      if (!str) {
        return [];
      }
      let arr = [];
      if (str.indexOf("1") >= 0) {
        arr.push({
          word: "运费低",
          type: "success"
        });
      }
      if (str.indexOf("2") >= 0) {
        arr.push({
          word: "成本低",
          type: "wait"
        });
      }
      if (str.indexOf("3") >= 0) {
        arr.push({
          word: "合计低",
          type: "danger"
        });
      }
      return arr;
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index > 0) return;
        if (index === 0) {
          sums[index] = "店铺：" + data[0].shop_name;
          return;
        }
      });
      return sums;
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    changeInputVal(e) {
      this.$forceUpdate();
    },
    amountFormat
  }
};
</script>
<style lang="scss" scoped>
.red {
  color: red;
}
</style>

