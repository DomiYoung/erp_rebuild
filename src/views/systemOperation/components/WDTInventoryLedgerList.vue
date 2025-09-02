<template>
    <div>
        <div class="filter-container">
            <el-date-picker type="date" placeholder='选择日期' v-trim v-model='listQuery.LastAsyncTime' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"></el-date-picker>
            <el-input placeholder='旺店通商品编码' v-trim v-model='listQuery.good_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-100" header-cell-class-name="headerstyle">

            <el-table-column label='同步时间' width="120" sortable="custom" prop='LastAsyncTime' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.LastAsyncTime}}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库' sortable="custom" prop='warehouse_no' align="left">
                <template slot-scope="scope">
                    <span>【{{ scope.row.warehouse_no}}】</span>
                    <span>{{ scope.row.warehouse_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称' width="500" sortable="custom" prop='warehouse_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label="商品编码" align="center">
                <el-table-column label='旺店通' sortable="custom" prop='good_no' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.good_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='保宏' sortable="custom" prop='sku' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.sku}}</span>
                    </template>
                </el-table-column>
            </el-table-column>

            <el-table-column label="库存数量" align="center">
                <el-table-column label='保宏' sortable="custom" prop='quantity' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.quantity}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='旺店通' sortable="custom" prop='stock_num' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.stock_num}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='差异数量' sortable="custom" prop='diffnum' align="left">
                    <template slot-scope="scope">
                        <span :class="scope.row.diffnum?'addcolor bold':''">{{ scope.row.diffnum}}</span>
                    </template>
                </el-table-column>
            </el-table-column>

        </el-table>

        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetWdtInventory } from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "inventoryLedgerList",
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
        direction: "",
        LastAsyncTime:parseTime(new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),"{y}-{m}-{d}"),
      }, //搜索条件
      list: [],
      activeTableRow: {}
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
      GetWdtInventory(this.listQuery).then(response => {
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
    getInfo() {},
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

    parseTime,
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"物料编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","func":"GetWarehouseList","data":"warehouseList","model":"warehouse_no","placeholder":"选择仓库","label":"warehouse_name","value":"warehouse_no"},{"type":"input","placeholder":"批次","model":"batch_no"},{"type":"checkbox","placeholder":"期初不同"},{"type":"checkbox","placeholder":"期末不同"},{"type":"checkbox","placeholder":"和NC比较"},{"type":"checkbox","placeholder":"和旺店通比较"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"prop":"nc_goods_no","content":"nc_goods_no","label":"nc编码","type":"text"},{"label":"仓库编码","prop":"warehouse_no","content":"warehouse_no","type":"text"},{"prop":"nc_warehouse_no","content":"nc_warehouse_no","type":"text","label":"仓库nc编码 "},{"label":"批次","prop":"batch_no","content":"batch_no","type":"text"},{"label":"期初中台","type":"text","prop":"begin_num","content":"begin_num"},{"label":"期初旺店通","type":"text","prop":"wdt_begin_num","content":"wdt_begin_num"},{"label":"期初NC","type":"text","prop":"nc_begin_num","content":"nc_begin_num"},{"label":"入库中台","type":"text","prop":"sys_in_num","content":"sys_in_num"},{"label":"入库旺店通","type":"text","prop":"wdt_in_num","content":"wdt_in_num"},{"label":"入库NC","type":"text","prop":"nc_sys_in_num","content":"nc_sys_in_num"},{"label":"出库中台","type":"text","prop":"sys_out_num","content":"sys_out_num"},{"label":"出库旺店通","type":"text","prop":"wdt_sys_out_num","content":"wdt_sys_out_num"},{"label":"出库NC","type":"text","prop":"nc_sys_out_num","content":"nc_sys_out_num"},{"label":"期末中台","type":"text","prop":"end_num","content":"end_num"},{"label":"期末旺店通","type":"text","prop":"wdt_end_num","content":"wdt_end_num"},{"label":"期末NC","prop":"nc_end_num","content":"nc_end_num","type":"text"},{"label":"备注","prop":"memo","content":"memo","type":"text"}],"name":"inventoryLedgerList","file":"systemOperation","pagesize":"50","port":"GetInventoryLedgerList","iscontextmenu":true,"isCustomize":false}
</script>

