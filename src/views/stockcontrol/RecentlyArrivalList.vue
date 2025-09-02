<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouse" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-input placeholder='商品编号' v-trim v-model='listQuery.sku_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='商品名称' v-trim v-model='listQuery.sku_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.arrivetimezone' clearable filterable placeholder='到货时间' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in arrivetimezone" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.filtered_stock_in' filterable placeholder='查看已入库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in filtered_stock_in" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="tableHeight" header-cell-class-name="headerstyle">
      <el-table-column label='仓库' sortable="custom" width="130" prop='warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品编码' sortable="custom" width="100" prop='goods_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' sortable="custom" width="300" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌' sortable="custom" width="130" prop='brand_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='采购单号' sortable="custom" width="130" prop='purchase_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='到货数量' sortable="custom" width="130" prop='num' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='预计到货日期' sortable="custom" prop='expect_arrive_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='采购备注' sortable="custom" prop='purchase_remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='修改人' sortable="custom" prop='remark_modify_user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark_modify_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='修改时间' sortable="custom" prop='remark_modify_time' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetArrivalGoodsListByCondition,
  GetWarehouses
} from "@/api/stockcontrol";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: "recentlyArrivalList",
  components: { Pagination },
  directives: { waves },
  mixins: [resizableTableMixin],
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
        filtered_stock_in: "1"
      }, //搜索条件
      list: [],
      warehouse: [
        { label: "无锡新", value: "009" },
        { label: "香港直邮仓", value: "017" },
        { label: "保宏保税仓（C店）", value: "024" }
      ],
      arrivetimezone: [
        { label: "7天内", value: "1" },
        { label: "15天内", value: "2" },
        { label: "30天内", value: "3" }
      ],
      filtered_stock_in: [
        { label: "查看已入库", value: "0" },
        { label: "查看未入库", value: "1" }
      ]
    };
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
      GetArrivalGoodsListByCondition(this.listQuery).then(response => {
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
      GetWarehouses(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse = response.data.res_content;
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
    parseTime(row, column) {
      if (column.property == "expect_arrive_time")
        return parseTime(row.expect_arrive_time);
      if (column.property == "remark_modify_time")
        return parseTime(row.remark_modify_time);
    }
  }
};
//{"search":[{"type":"input","placeholder":"仓库","model":"warehouse","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"商品编号","type":"input","model":"sku_no"},{"placeholder":"商品名称","type":"input","model":"sku_name"},{"type":"input","placeholder":"到货时间","model":"arrivetimezone"}],"add":{"show":false,"link":""},"table":[{"label":"仓库","type":"text","prop":"warehouse_name","content":"warehouse_name"},{"label":"商品编码","type":"text","prop":"goods_no","content":"goods_no"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"品牌","type":"text","prop":"brand_name","content":"brand_name"},{"label":"采购单号","type":"text","prop":"purchase_no","content":"purchase_no"},{"label":"到货数量","type":"text","prop":"num","content":"num"},{"label":"预计到货日期","type":"time","prop":"expect_arrive_time","content":"expect_arrive_time"},{"label":"采购备注","type":"text","prop":"purchase_remark","content":"purchase_remark"},{"label":"修改人","type":"text","prop":"remark_modify_user_name","content":"remark_modify_user_name"},{"label":"修改时间","type":"time","prop":"remark_modify_time","content":"remark_modify_time"}],"name":"recentlyArrivalList","file":"inventorycontrol","pagesize":"50","port":"GetArrivalGoodsListByCondition"}
</script>

