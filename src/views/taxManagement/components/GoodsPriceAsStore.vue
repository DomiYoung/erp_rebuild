<template>
    <div>
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                </el-option>
            </el-select>
            <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-date-picker type="date" placeholder='首次入库日' v-trim v-model='listQuery.min_stockin_time_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='首次入库日' v-trim v-model='listQuery.min_stockin_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-checkbox label='有库存' v-trim v-model='listQuery.have_stock' true-label='1' false-label='0'></el-checkbox>
            <el-checkbox label='高毛利' v-trim v-model='listQuery.is_high_profit' true-label='1' false-label='0'></el-checkbox>
            <el-checkbox label='代理' v-trim v-model='listQuery.is_brand_agent' true-label='1' false-label='0'></el-checkbox>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='仓库' sortable="custom" width="120" prop='warehouse_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='品牌' sortable="custom" width="100" prop='brand_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.brand_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品编码' sortable="custom" width="100" prop='goods_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称' sortable="custom" width="250" prop='goods_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='条形码' sortable="custom" width="100" prop='barcode' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.barcode}}</span>
                </template>
            </el-table-column>
            <el-table-column label='月销' sortable="custom" width="80" prop='goods_count' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_count}}</span>
                </template>
            </el-table-column>
            <el-table-column label='在途库存' sortable="custom" width="100" prop='purchase_num' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.purchase_num}}</span>
                </template>
            </el-table-column>

            <el-table-column :label="item.name" sortable="custom" width="120" :prop='item.value' align="right" :render-header="renderHeader" v-for="(item,index) in priceColumns" :key="index">
              <template slot-scope="scope">
                <div v-if="typeof scope.row[scope.column.property] !== 'object'">
                  <span>{{ scope.row[scope.column.property] }}</span>
                </div>
                <div v-if="typeof scope.row[scope.column.property] == 'object'">
                  <div>
                    <div v-if="scope.row[scope.column.property].hasOwnProperty('level')">
                      <span class="cp price">{{ scope.row[scope.column.property].price }}</span>
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <!-- <el-table-column label='可用库存' sortable="custom" width="100" prop='avaliable_num' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.avaliable_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='成本价' sortable="custom" width="80" prop='cost_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.cost_price.level" :title="levelList[scope.row.cost_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'cost_price','成本价')">
                        <i class="el-icon-view" />{{ scope.row.cost_price.price }}</span>
                </template>
            </el-table-column>
            <el-table-column label='结算价' sortable="custom" width="80" prop='settlement_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.settlement_price.level" :title="levelList[scope.row.settlement_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'settlement_price','结算价')">
                        <i class="el-icon-view" />{{ scope.row.settlement_price.price }}</span>
                </template>
            </el-table-column>
            <el-table-column label='代销价' sortable="custom" width="80" prop='proxy_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.proxy_price.level" :title="levelList[scope.row.proxy_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'proxy_price','代销价')">
                        <i class="el-icon-view" />{{ scope.row.proxy_price.price }}</span>
                </template>
            </el-table-column>
            <el-table-column label='代销含税价' sortable="custom" width="110" prop='proxy_tax_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.proxy_tax_price.level" :title="levelList[scope.row.proxy_tax_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'proxy_tax_price','代销含税价')">
                        <i class="el-icon-view" />{{ scope.row.proxy_tax_price.price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='批发价' sortable="custom" width="80" prop='wholesale_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.wholesale_price.level" :title="levelList[scope.row.wholesale_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'wholesale_price','批发价')">
                        <i class="el-icon-view" />{{ scope.row.wholesale_price.price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='特别价' sortable="custom" width="80" prop='special_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.special_price.level" :title="levelList[scope.row.special_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'special_price','特别价')">
                        <i class="el-icon-view" />{{ scope.row.special_price.price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='特代发价' sortable="custom" width="90" prop='special_proxy_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.special_proxy_price.level" :title="levelList[scope.row.special_proxy_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'special_proxy_price','特代发价')">
                        <i class="el-icon-view" />{{ scope.row.special_proxy_price.price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='大代发价' sortable="custom" width="100" prop='vip_proxy_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.vip_proxy_price.level" :title="levelList[scope.row.vip_proxy_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'vip_proxy_price','大代发价')">
                        <i class="el-icon-view" />{{ scope.row.vip_proxy_price.price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='零售价' sortable="custom" width="80" prop='retail_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.retail_price.level" :title="levelList[scope.row.retail_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'retail_price','零售价')">
                        <i class="el-icon-view" />{{ scope.row.retail_price.price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='市场价' sortable="custom" width="80" prop='market_price' align="right">
                <template slot-scope="scope">
                    <div :class="'badge badge'+scope.row.market_price.level" :title="levelList[scope.row.market_price.level]">
                    </div>
                    <span class="cp price" @click="handleOpenPriceDetail(scope.row,'market_price','市场价')">
                        <i class="el-icon-view" />{{ scope.row.market_price.price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='C店A级价格' sortable="custom" width="110" prop='sales_c_a_price' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.sales_c_a_price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='C店S级价格' sortable="custom" width="110" prop='sales_c_s_price' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.sales_c_s_price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='天猫A级价格' sortable="custom" width="110" prop='sales_t_a_price' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.sales_t_a_price}}</span>
                </template>
            </el-table-column>
            <el-table-column label='天猫S级价格' sortable="custom" width="110" prop='sales_t_s_price' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.sales_t_s_price}}</span>
                </template>
            </el-table-column> -->

            <el-table-column label='预计税费' width="100" prop='tax' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.tax}}</span>
                </template>
            </el-table-column>
            <el-table-column label='首次入库日' sortable="custom" width="110" prop='min_stockin_time' align="center" :formatter="parseTime">
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <el-dialog :title="dialogTableTitle+'算法'" :visible.sync="dialogTableVisible" :append-to-body="true" width="70%">
            <el-row :gutter="20">
                <el-col :span="6" class="bold">
                    商品编码:{{activeTableRow.goods_no}}
                </el-col>
                <el-col :span="12" class="bold">
                    商品名:{{activeTableRow.goods_name}}
                </el-col>
                <el-col :span="6" class="bold">
                    仓库:{{activeTableRow.warehouse_name}}
                </el-col>
            </el-row>
            <el-table :data="priceDetailList" border fit stripe highlight-current-row style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
                <el-table-column label='状态' sortable="custom" width="90" align="center">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.active" type="success" size="mini">启用中</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='算法' sortable="custom" width="90" prop='price_calc_level' align="left">
                    <template slot-scope="scope">
                        <span :style="{color:(scope.row.highlight?'red':'#000'),fontWeight:(scope.row.highlight?'bold':'unset')}">{{scope.row.price_calc_level_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='价格' sortable="custom" width="90" prop='priceValue' align="right">
                    <template slot-scope="scope">
                        <span :style="{color:(scope.row.highlight?'red':'#000'),fontWeight:(scope.row.highlight?'bold':'unset')}">{{ scope.row.priceValue}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='算法公式' sortable="custom" prop='price_calc_memo' align="left">
                    <template slot-scope="scope">
                        <span :style="{color:(scope.row.highlight?'red':'#000'),fontWeight:(scope.row.highlight?'bold':'unset')}">{{ scope.row.price_calc_memo}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='修改时间' sortable="custom" prop='update_time' align="left" :formatter="parseTime">
                </el-table-column>
            </el-table>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisible = false">我知道了</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import { GetWarehouseList } from "@/api/common";
import {
  GetProductPricePageList,
  GetPriceForAllLevel,
  GetProductPriceColumns,
  CommodityPriceOutExport
} from "@/api/taxManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "GoodsPriceAsStore",
  components: { Pagination, Contextmenu },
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
      columIndex: 7, // 固定列的index
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        order_by: "goods_count",
        direction: "desc",
        have_stock: "1"
      }, //搜索条件
      list: [],
      activeTableRow: {},
      warehouseList: [],
      levelList: {
        "10": "价格表固定值",
        "20": "价格表系数",
        "30": "旺店通固定值",
        "40": "品牌别系数",
        "50": "仓库别系数",
        "60": "全局系数"
      },
      dialogTableVisible: false,
      dialogTableTitle: "",
      dialogEditVisible: false,
      priceDetailList: [],
      formdata: {},
      rules: {},
      priceColumns: [] // 表头信息
    };
  },
  async created() {
    // 获取信息
    await this.getInfo();
    await this.getList();
  },
  methods: {
    // 获取列表
    async getList() {
      this.listLoading = true;
      await GetProductPricePageList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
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
    async getInfo() {
      await GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 获取表头
      await GetProductPriceColumns().then(response => {
        if (response.data.res_status_code == 0) {
          this.priceColumns = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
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
    parseTime(row, column) {
      if (column.property == "min_stockin_time")
        return parseTime(row.min_stockin_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    renderHeader(h, { column, $index }, index) {
      $index = $index - this.columIndex;
      return h("span", {}, [
        h("span", {}, this.priceColumns[$index].name),
        h(
          "el-tooltip",
          {
            props: {
              placement: "top-start",
              effect: "dark",
              content: this.priceColumns[$index].memo
            }
          },
          [h("i", { class: "el-icon-info" }, "")]
        )
      ]);
    },
    handleExport() { // 导出
      CommodityPriceOutExport({ ...this.listQuery }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
</script>
<style scoped>
.badge {
  width: 1px;
  height: 0px;
  position: absolute;
  border-right: 25px solid #f2f2f200;
  left: 0;
  top: 0;
  font-size: 12px;
}
.badge::after {
  position: absolute;
  left: 0;
  top: 0;
  margin-top: -27px;
  color: white;
}
.badge10 {
  border-top: 25px solid #acd0ce;
}
.badge10::after {
  content: "价";
}
.badge20 {
  border-top: 25px solid #4d939f;
}
.badge20::after {
  content: "价";
}
.badge30 {
  border-top: 25px solid #866aee;
}
.badge30::after {
  content: "旺";
}
.badge40 {
  border-top: 25px solid #c44343;
}
.badge40::after {
  content: "品";
}
.badge50 {
  border-top: 25px solid #c48843;
}
.badge50::after {
  content: "仓";
}
.badge60 {
  border-top: 25px solid #437fc4;
}
.badge60::after {
  content: "全";
}
.price i {
  margin: 0 5px 0 0;
}
.price:hover {
  color: #4d939f;
}
</style>

