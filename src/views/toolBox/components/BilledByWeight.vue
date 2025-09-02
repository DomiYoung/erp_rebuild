<template>
  <div>
    <div class="filter-container">
      <!-- <el-input v-trim v-model="listQuery.trade_no" placeholder="订单编号" clearable style="width: 200px;"  @keyup.enter.native="handleFilter" @blur="getOrderDetailsByTradeNo" /> -->
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="仓库"  @change="autoSearch" style="width: 160px;">
          <el-option v-for="item in wareHouseList" :key="item.value" :label="item.name" :value="item.value">
          </el-option>
      </el-select>
      <el-input v-trim v-model="listQuery.order_number" placeholder="商品件数" oninput="value=value.replace(/[^\d]/g,'')" clearable style="width: 160px;"   @keyup.enter.native="handleFilter" @blur="autoSearch">
        <template slot="append">件</template>
      </el-input>
      <el-input v-trim v-model="listQuery.weight" placeholder="重量" oninput="value=value.replace(/[^\d.]/g,'')" clearable style="width: 160px;"   @keyup.enter.native="handleFilter" @blur="autoSearch">
        <template slot="append">KG</template>
      </el-input>
      <el-select v-trim v-model="listQuery.province" clearable filterable placeholder="省份" @change="changeProvince" style="width: 140px;">
        <el-option v-for="item in provinceList" :key="item.region_id" :label="item.region_name" :value="item.region_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.city" clearable filterable placeholder="城市" @change="changeCity" style="width: 140px;">
        <el-option v-for="item in cityList" :key="item.region_id" :label="item.region_name" :value="item.region_name">
        </el-option>
      </el-select>
      <el-input type="textarea" v-trim v-model="receiver_address"  style="width: 400px;" placeholder="请输入收件人地址" clearable autosize />
      <el-button v-waves  type="primary" icon="el-icon-data-analysis" @click="handleReceiverBlur">自动解析</el-button>
      <el-button v-waves  type="primary" icon="el-icon-search" @click="handleFilter" :disabled="isDisabled">搜索</el-button>
    </div>

    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='仓库' sortable prop='warehouse_name' align="left" width='220'>
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='库存状态' sortable prop='has_enough_stock' align="center" width = '100'>
        <template slot-scope="scope">
          <el-tag :type="scope.row.has_enough_stock?'success':'danger'">{{scope.row.has_enough_stock?'有货':'无货'}}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='物流名称' sortable prop='logistics_name' align="left" width = '200'>
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='成本' sortable prop='cost' align="right" width='140' >
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.cost) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='运费' sortable prop='freight' align="right" width='140' >
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.freight) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='总价' sortable prop='total_price' align="right" width='140' >
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.total_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='计算公式' sortable prop='accounting_rule_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.accounting_rule_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='费用规则' sortable prop='accounting_rules' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.accounting_rules}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
// common address province api methods
import {
  GetRegionList,
  GetRegionListByName,
  GetBaseDataByCodetype
} from "@/api/common";

// current getList methods
import {
  GetLogisticsFeesInputByCondition,
  GetOrderDetailsByTradeNo
} from "@/api/toolBox";

// import utils methods
import { amountFormat } from "@/utils/index";

import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "BilledByWeight",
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
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        label_status: -1,
        province: "", // 省
        province_id: "",
        city: "", // 市
        city_id: ""
        // district: '', // 区
        // district_id: '',
      }, //搜索条件
      list: [], // 传入表格显示的数据
      activeTableRow: {},
      wareHouseList: [], // wareHouse
      provinceList: [],
      cityList: [],
      districtList: [],
      receiver_address: "" // receiver address
    };
  },
  created() {
    this.getWareHouseList();
    this.getProvince();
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
  mounted() {},
  methods: {
    //get order detail info
    getOrderDetailsByTradeNo() {
      if(!this.listQuery.trade_no) {
        this.getWareHouseList();
      }else{
        GetOrderDetailsByTradeNo({
          trade_no: this.listQuery.trade_no
        }).then(response => {
            if (response.data.res_status_code == 0) {
              let obj = response.data.res_content[0];
              let warehouseList = obj.wareHouse_list;
              // warehouseList && warehouseList.length>0 && this.$set(this.listQuery, 'warehouse_no', warehouseList[0].value); // choose the first one

              this.receiver_address = obj['address'];
              // code fault handling
              for(let key in obj) {
                this.$set(this.listQuery, key, obj[key])
              }

              this.autoSearch();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
      }

    },
    // get warehouse
    getWareHouseList() {
      // lock this request
      if (this.listLoading) {
        return;
      }
      this.listLoading = true;
      GetBaseDataByCodetype({
        codetype: "logistics_freight"
      }).then(response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            // code fault handling
            this.wareHouseList = response.data.res_content;
            // this.$set(this.listQuery, 'warehouse_no', this.wareHouseList[0].value); // choose the first one
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        })
      },
    // get infolist
    getList() {
      // lock this request
      if (this.listLoading) {
        return;
      }
      this.listLoading = true;
      let { logistics_fees_list, ...formData } = this.listQuery
      GetLogisticsFeesInputByCondition(formData).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          // code fault handling
          this.list = response.data.res_content;
          this.total =
            response.data.res_content.total_count ||
            response.data.res_content.length;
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
    // sort change callback operation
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
    // filter actions
    handleFilter() {
      if (
        !this.listQuery.weight ||
        !this.listQuery.province ||
        !this.listQuery.city
      ) {
        return;
      }
      this.listQuery.page_no = 1;
      this.getList();
    },
    // get prvince
    getProvince() {
      GetRegionList({ parent_id: "1" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // change province and empty some variable
    changeProvince() {
      // if province is null return
      if (!this.listQuery.province) {
        return;
      }

      this.$set(this.listQuery, "city", "");
      this.$set(this.listQuery, "city_id", "");

      GetRegionListByName({ parent_name: this.listQuery.province }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.cityList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    // auto execute search
    autoSearch() {
      if (!this.isDisabled) {
        this.handleFilter();
      }
    },
    // get city and empty some variable
    changeCity() {
      this.autoSearch();
    },
    // get district and empty some variable
    changeDistrict() {
      this.districtList.forEach(element => {
        if (this.listQuery.district_id == element.region_id) {
          this.listQuery.district = element.region_name;
        }
      });
    },
    async handleReceiverBlur() {
      let content = this.smartParse(this.receiver_address);
      this.$set(this.listQuery, "province", content.province);
      // 获取市
      await this.changeProvince();
      this.$set(this.listQuery, "city", content.city);

      this.autoSearch();
    },
    amountFormat
  }
};
</script>

