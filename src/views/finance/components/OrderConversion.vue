<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='订单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.realizable_method' clearable filterable placeholder='店铺类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in shop_type_list" :key="item.value" :label="item.name" :value="item.value">
          </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.shop_no'  filterable placeholder='选择店铺' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.financial_trade_status'  filterable placeholder='订单状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in financial_trade_status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-date-picker type="month" placeholder='时间' v-trim v-model='listQuery.start_time' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" :disabled="downFlag" @click="handleExport">导出</el-button>
    </div> 
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='订单号' sortable="custom" width="120" prop='trade_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出库单号' width="120" sortable="custom" prop='stockout_no' align="center">
              <template slot-scope="scope">
                  <span>{{ scope.row.stockout_no }}</span>
              </template>
      </el-table-column>
      <el-table-column label='财务仓库号' width="120" sortable="custom" prop='financial_warehouse_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.financial_warehouse_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='财务店铺号' width="120" sortable="custom" prop='financial_shop_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.financial_shop_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='财务部门号' width="120" sortable="custom" prop='financial_dept_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.financial_dept_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='财务仓库名称' width="160" sortable="custom" prop='financial_warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.financial_warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='财务店铺名称' width="160" sortable="custom" prop='financial_shop_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.financial_shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='金额' width="100" sortable="custom" prop='amount' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.amount}}</span>
        </template>
      </el-table-column>
      <el-table-column label='发货状态' width="100" sortable="custom" prop='stockout_status' align="center">
        <template slot-scope="scope">
          <el-tag type='warning ' v-if="scope.row.stockout_status=='0'">未发货</el-tag>
          <el-tag type='success ' v-if="scope.row.stockout_status=='1'">已发货</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='发货时间' width="160" sortable="custom" prop='stockout_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='确认收入状态' width="120" sortable="custom" prop='income_status' align="center">
        <template slot-scope="scope">
          <el-tag type='warning ' v-if="scope.row.income_status=='0'">未确认</el-tag>
          <el-tag type='success ' v-if="scope.row.income_status=='1'">已确认</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='确认收入时间' width="160" sortable="custom" prop='income_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='核销状态' width="100" sortable="custom" prop='writeoff_status' align="center">
        <template slot-scope="scope">
          <el-tag type='warning ' v-if="scope.row.writeoff_status=='0'">未核销</el-tag>
          <el-tag type='success ' v-if="scope.row.writeoff_status=='1'">已核销</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='核销收款时间' width="160" sortable="custom" prop='writeoff_time' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.writeoff_time}}</span>
        </template>
      </el-table-column>
      <el-table-column label='是否推送' width="100" sortable="custom" prop='is_push' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.is_push=='01'">待推送</el-tag>
          <el-tag type='primary' v-if="scope.row.is_push=='02'">推送中</el-tag>
          <el-tag type='success ' v-if="scope.row.is_push=='03'">已推送</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='推送时间' width="160" sortable="custom" prop='push_time' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
        <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
                <span>详情</span>
            </el-dropdown-item>
        </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="详情" v-if="dialogVisibleDetail" :visible.sync="dialogVisibleDetail" :append-to-body="true" width="70%">
        <el-table v-loading="listLoadingDetail" :key="tableKey" ref="tableDetail" :data="listDetail" border fit stripe highlight-current-row style="width: 100%;" :height="500" header-cell-class-name="headerstyle">
            <el-table-column label='商品编码' prop='goods_no' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_no}}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品数量' prop='goods_num' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_num}}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品价格' prop='goods_price' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_price}}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品金额' prop='goods_amount' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_amount}}</span>
              </template>
            </el-table-column>
            <el-table-column label='税额'  prop='tax_amount' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.tax_amount}}</span>
              </template>
            </el-table-column>
            <el-table-column label='收入金额' prop='no_tax_amount' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.no_tax_amount}}</span>
              </template>
            </el-table-column>
            <el-table-column label='原币税费' prop='original_tax_amount' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.original_tax_amount}}</span>
              </template>
            </el-table-column>
            <el-table-column label='原币无税金额'  prop='original_no_tax_amount' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.original_no_tax_amount}}</span>
              </template>
            </el-table-column>
            <el-table-column label='原币含税金额' prop='original_goods_amount' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.original_goods_amount}}</span>
              </template>
            </el-table-column>
            <el-table-column label='币种' prop='currency_code' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.currency_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label='汇率'  prop='financial_rate' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.financial_rate}}</span>
              </template>
            </el-table-column>
        </el-table>
        <div slot="footer" class="dialog-footer">
            <el-button @click="dialogVisibleDetail = false">关闭</el-button>
        </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetShopByUser,GetBaseDataByCodetype } from "@/api/common";
import { GetConfirmIncomeTradeData, ExportConfirmIncomeTradeData, GetConfirmIncomeTradeDetailData } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import { debuglog } from 'util';
export default {
  name: "orderConversion",
  components: { Pagination,Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      dialogVisibleDetail:false, // 详情
      listLoadingDetail:false, // loadingDetail
      listDetail:[], // 详情列表
      activeTableRow: {},
      downFlag:false, // 导出按钮控制
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        start_time: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        ),
        financial_trade_status: 1,
        // shop_no: ""
      }, //搜索条件
      shop_type_list:[], // 店铺类型
      list: [],
      shopList: [],
      financial_trade_status: [
        { label: "交易", value: 1 },
        { label: "发货", value: 2 },
        { label: "确认收入", value: 3 },
        { label: "核销", value: 4 }
      ]
    };
  },
  async mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
    // 获取信息
    await this.getInfo();
    await this.getList();
  },
  methods: {
    // 右击查看详情
    handleDetail(row){
      this.dialogVisibleDetail = true;
      this.listLoadingDetail = true;
      GetConfirmIncomeTradeDetailData({
         id:row.id
      }).then(res => {
        this.listLoadingDetail = false;
        if(res.data.res_status_code == 0){
           this.listDetail = res.data.res_content; 
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
    // 获取列表
    async getList() {
      this.listLoading = true;
      await GetConfirmIncomeTradeData(this.listQuery).then(response => {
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
    async getInfo() {
      await GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
          // this.$set(
          //   this.listQuery,
          //   "shop_no",
          //   response.data.res_content[0].shop_no
          // );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      await GetBaseDataByCodetype({ codetype: "realizable_method" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_type_list = response.data.res_content;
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
    sortChange1(data) {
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
    handleExport() {
      this.downFlag = true;
      ExportConfirmIncomeTradeData(this.listQuery).then(response => {
        this.downFlag = false;
        if (response.data.res_status_code == 0) {
           this.$message({
            type: 'success',
            message: response.data.res_content
          }) 
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    parseTime(row, column) {
      if (column.property == "stockout_time")
        return parseTime(row.stockout_time);
      if (column.property == "income_time") return parseTime(row.income_time);
      if (column.property == "push_time") return parseTime(row.push_time);
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
</script>

