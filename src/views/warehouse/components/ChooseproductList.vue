<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.agency_account_no' filterable placeholder='账户号' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in accountList" :key="item.id" :label="item.shop_name" :value="item.agency_account_no">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.id" :label="item.warehouse_name" :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-input placeholder='商品规格' v-trim v-model='listQuery.goods_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search"  @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu"  @row-click="openMenu" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='账户' sortable="custom" prop='account_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.account_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='账户号' sortable="custom" prop='agency_account_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.agency_account_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品规格' sortable="custom" prop='goods_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' width="550" sortable="custom" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库' sortable="custom" prop='warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='大仓库存' sortable="custom" prop='avaliable_num' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='代发价' sortable="custom" prop='price' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='控价信息' sortable="custom" prop='price_control' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.price_control}}</span>
        </template>
      </el-table-column>
    </el-table>
     <Contextmenu ref="menu">
        <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
                <span>删除</span>
            </el-dropdown-item>    
        </div>
    </Contextmenu>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetDfShopList,
  GetBigWareHourseList,
  QueryChoiceGoods,
  DeleteChoiceGoods
} from "@/api/warehouse";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "chooseproductList",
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
      activeTableRow:{},
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        agency_account_no: ""
      }, //搜索条件
      list: [],
      accountList: [],
      warehouseList: []
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    // this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryChoiceGoods(this.listQuery).then(response => {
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
      GetDfShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.accountList = response.data.res_content;
          this.$set(
            this.listQuery,
            "agency_account_no",
            response.data.res_content[0].agency_account_no
          );
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBigWareHourseList().then(response => {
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
    handleDelete(item) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteChoiceGoods(item).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    openMenu(row, column, event) {
        this.$refs.menu.openMenu(row, column, event);
        this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"select","placeholder":"账户号","model":"agency_account_no","dataname":"","func":"GetDfShopList","label":"shop_name","value":"agency_account_no","format":"","data":"accountList"},{"type":"select","placeholder":"仓库","model":"warehouse_no","data":"warehouseList","func":"GetBigWareHourseList","label":"warehouse_name","value":"warehouse_no"},{"type":"input","placeholder":"商品规格","model":"goods_no"},{"type":"input","placeholder":"商品名称","model":"goods_name"}],"add":{"show":true,"link":""},"table":[{"label":"账户","type":"text","prop":"account_name","content":"account_name"},{"label":"账户号","type":"text","prop":"agency_account_no","content":"agency_account_no"},{"label":"商品规格","prop":"goods_no","content":"goods_no","type":"text"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"prop":"warehouse_name","content":"warehouse_name","label":"仓库","type":"text"}],"name":"chooseproductList","file":"warehouse","pagesize":"20","port":"QueryChoiceGoods"}
</script>

