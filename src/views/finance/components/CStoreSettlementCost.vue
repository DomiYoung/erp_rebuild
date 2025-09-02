<template>
    <div>
        <div class="filter-container">
            <el-input placeholder='订单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='商品编号' v-trim v-model='listQuery.good_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-date-picker v-trim v-model="value1" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" value-format="yyyy-MM-dd" type="daterange" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间">
            </el-date-picker>
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.repository' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
                <svg-icon style="margin:0 10px 0 0" icon-class="calculate" />毛利分润预算</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='订单号' width="120" sortable="custom" prop='trade_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.trade_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺' width="130" sortable="custom" prop='shop_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库名称' width="130" sortable="custom" prop='warehouse_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品编码' width="100" sortable="custom" prop='good_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.good_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称' sortable="custom" prop='good_name' align="left">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.brand_name" type="primary" size="mini">{{ scope.row.brand_name}}</el-tag>
                    <span>{{ scope.row.good_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='实发数量' width="100" sortable="custom" prop='good_actual_num' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.good_actual_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='修改状态' width="100" sortable="custom" prop='cost_price_modification_status' align="center">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.cost_price_modification_status=='0'">未修改</el-tag>
                    <el-tag type='success' v-if="scope.row.cost_price_modification_status=='1'">已修改</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='成本价' width="80" sortable="custom" prop='good_cost' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.good_cost)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='价格' width="80" sortable="custom" prop='good_price' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.good_price)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='成本价税费' width="100" sortable="custom" prop='trade_tax_cost_price' align="left">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.trade_tax_cost_price)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='成本价' width="80" sortable="custom" prop='good_paid_cost_price' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.good_paid_cost_price)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='毛利率' width="80" sortable="custom" prop='gross_profit_rate' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.gross_profit_rate}}</span>
                </template>
            </el-table-column>
            <el-table-column label='分润' width="70" sortable="custom" prop='sharing_rate' align="right">
                <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.sharing_rate)}}</span>
                </template>
            </el-table-column>

        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(0)">
                    <span>修改单条成本价</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(1)">
                    <span>批量修改成本价</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog :title="title" :visible.sync="dialogFormVisible" :append-to-body="true" width="40%">
            <el-form ref="send" v-trim v-model="formdata" label-position="right" label-width="100px">
                <el-form-item label="店铺" prop="shop_name">
                    <span>{{formdata.shop_name}}</span>
                </el-form-item>
                <el-form-item label="商品" prop="good_no">
                    <span>【{{formdata.good_no}}】{{formdata.good_name}}</span>
                </el-form-item>
                <el-form-item label="处理时间类型" prop="time_type">
                    <el-select v-trim v-model='formdata.time_type' filterable placeholder='时间类型'>
                        <el-option v-for="item in time_type" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item v-if="this.formdata.update_type" label="处理时间" prop="time">
                    <el-date-picker v-trim v-model="formdata.time" style="width: 400px;" value-format="yyyy-MM-dd" type="daterange" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="商品成本价" prop="good_cost">
                    <el-input type="text" placeholder="商品成本价" v-trim v-model="formdata.good_cost">
                    </el-input>
                </el-form-item>
            </el-form>

            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">关闭</el-button>
                <el-button type="primary" @click="submitSave()">保存</el-button>
            </div>
        </el-dialog>
        <el-dialog :title="'毛利分润预算'" :visible.sync="dialogBudgetVisible" :append-to-body="true" width="90%">
            <div class="filter-container">
                <el-date-picker class="filter-item" v-trim v-model="datetime" type="month" format="yyyy-MM" value-format="yyyy-MM"  placeholder="选择月">
                </el-date-picker>
                <el-select v-trim v-model='shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item">
                    <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                    </el-option>
                </el-select>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="getBudget">搜索</el-button>
            </div>
            <el-table v-loading="listLoading1" :key="2" ref="table" :data="detaillist" border fit stripe highlight-current-rowstyle="width: 100%;" :height="500" header-cell-class-name="headerstyle">
                <el-table-column label='订单号' width="120" sortable="custom" prop='trade_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.trade_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='店铺' width="130" sortable="custom" prop='shop_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.shop_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='仓库名称' width="130" sortable="custom" prop='warehouse_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='商品编码' width="100" sortable="custom" prop='good_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.good_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='商品名称' sortable="custom" prop='good_name' align="left">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.brand_name" type="primary" size="mini">{{ scope.row.brand_name}}</el-tag>
                        <span>{{ scope.row.good_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='实发数量' width="100" sortable="custom" prop='good_actual_num' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.good_actual_num}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='修改状态' width="100" sortable="custom" prop='cost_price_modification_status' align="center">
                    <template slot-scope="scope">
                        <el-tag type='primary' v-if="scope.row.cost_price_modification_status=='0'">未修改</el-tag>
                        <el-tag type='success' v-if="scope.row.cost_price_modification_status=='1'">已修改</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='成本价' width="80" sortable="custom" prop='good_cost' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.good_cost)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='价格' width="80" sortable="custom" prop='good_price' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.good_price)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='成本价税费' width="100" sortable="custom" prop='trade_tax_cost_price' align="left">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.trade_tax_cost_price)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='成本价' width="80" sortable="custom" prop='good_paid_cost_price' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.good_paid_cost_price)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='毛利率' width="80" sortable="custom" prop='gross_profit_rate' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.gross_profit_rate.toFixed(2)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='分润' width="70" sortable="custom" prop='sharing_rate' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.sharing_rate)}}</span>
                    </template>
                </el-table-column>

            </el-table>

            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogBudgetVisible = false">关闭</el-button>
                <el-button type="primary" @click="submitSure()">确认毛利分润重算</el-button>
            </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import {
  SettlementDetailsQueryList,
  SettlementDetailsUpdateByGoodcost,
  SettlementDetailsRecalculation,
  CommodityBudget
} from "@/api/finance";
import { GetShopByUser, GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "CStoreSettlementCost",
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
      warehouseList: [],
      dialogFormVisible: false,
      formdata: {},
      time_type: [
        { label: "交易时间", value: 1 },
        { label: "到账时间", value: 0 }
      ],
      value1: [
        parseTime(
          new Date(new Date().getFullYear(), new Date().getMonth()-1, 1),
          "{y}-{m}-{d}"
        ),
        parseTime(new Date(new Date().getFullYear(), new Date().getMonth()-1, new Date(new Date().getFullYear(), new Date().getMonth(), 0).getDate()), "{y}-{m}-{d}")
      ],
      title: "",
      dialogBudgetVisible: false,
      listLoading1: false,
      detaillist: [],
      datetime: "",
      shop_no: ""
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
      if (this.value1 && this.value1.length > 0) {
        let s = this.value1[0];
        let t = this.value1[1];
        this.listQuery.starttime = s;
        this.listQuery.endtime = t;
      } else {
        this.listQuery.starttime = "";
        this.listQuery.endtime = "";
      }
      SettlementDetailsQueryList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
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
      GetShopByUser({ shop_type: "Cshop" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleEdit(i) {
      this.formdata = Object.assign({}, this.activeTableRow);
      this.dialogFormVisible = true;
      this.title = i
        ? "批量修改成本价"
        : "修改单条成本价--订单号：" + this.formdata.trade_no;
      this.$set(this.formdata, "update_type", i);
      this.$set(this.formdata, "time_type", 1);
      this.$set(this.formdata, "time", this.value1);
    },
    handleOpen() {
      if (this.value1 && this.value1.length > 0) {
        this.datetime = this.$set(this,'datetime',parseTime(new Date(this.value1[0]),'{y}-{m}'));
      }
      if (this.listQuery.shop_no) {
        this.shop_no = this.listQuery.shop_no;
      }
      if (this.datetime && this.shop_no) {
        this.getBudget();
      }
      this.dialogBudgetVisible = true;
    },
    getBudget() {
      if (this.datetime && this.shop_no) {
        this.listLoading1 = true;
        CommodityBudget({
          shop_no: this.shop_no,
          datetime: this.datetime
        }).then(response => {
          this.listLoading1 = false;
          if (response.data.res_status_code == 0) {
            this.detaillist = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      } else {
        this.$message({
          type: "error",
          message: "请选择时间和店铺"
        });
      }
    },
    submitSave() {
      if (this.formdata.time && this.formdata.time.length > 0) {
        let s = this.formdata.time[0];
        let t = this.formdata.time[1];
        this.$set(this.formdata, "Starttime", s);
        this.$set(this.formdata, "Endtime", t);
      } else {
        this.$set(this.formdata, "Starttime", "");
        this.$set(this.formdata, "Endtime", "");
      }
      SettlementDetailsUpdateByGoodcost(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "修改成功"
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
    submitSure() {
      SettlementDetailsRecalculation({
        shop_no: this.shop_no,
        datetime: this.datetime
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "重算成功"
          });
          this.dialogBudgetVisible = false;
          this.getList();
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"订单号","model":"trade_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"商品编号","model":"good_no","type":"input"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shopList","func":"GetShopByUser","label":"shop_name","value":"shop_no"},{"type":"select","placeholder":"仓库","model":"repository","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no"}],"add":{"show":false,"link":""},"table":[{"label":"店铺号","prop":"shop_name","content":"shop_name","type":"text"},{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"good_no","content":"good_no","type":"text","label":"商品编码"},{"label":"商品名称","prop":"good_name","content":"good_name","type":"text"},{"prop":"good_actual_num","content":"good_actual_num","type":"text","label":"实发数量"},{"label":"成本价","prop":"good_cost","content":"good_cost","type":"text"},{"prop":"cost_price_modification_status","content":"cost_price_modification_status","type":"tag","label":"修改状态","enum":[{"type":"primary","status_code":"0","status":"未修改"},{"status_code":"1","type":"success","status":"已修改"}]},{"prop":"good_price","content":"good_price","label":"价格","type":"text"},{"prop":"gross_profit_rate","content":"gross_profit_rate","label":"毛利率","type":"text"},{"label":"分润","prop":"sharing_rate","content":"sharing_rate","type":"text"},{"label":"订单号","prop":"trade_no","content":"trade_no","type":"text"},{"label":"成本价税费","prop":"trade_tax_cost_price","content":"trade_tax_cost_price","type":"text"},{"prop":"good_paid_cost_price","label":"成本价","content":"good_paid_cost_price","type":"text"},{"label":"品牌名","prop":"brand_name","content":"brand_name","type":"text"}],"name":"CStoreSettlementCost","file":"finance","pagesize":"50","port":"SettlementDetailsQueryList","iscontextmenu":true,"isCustomize":false}
</script>

