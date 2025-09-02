<template>
    <div>
        <div class="filter-container">
            <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-sold-out" @click="handleAllot">调拨</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" @selection-change="handleSelectionChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column type="selection" width="40">
            </el-table-column>
            <el-table-column label='独立仓' width="150" sortable="custom" prop='warehouse_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='大仓名' width="150" sortable="custom" prop='big_warehouse_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.big_warehouse_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品编码' width="100" sortable="custom" prop='goods_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称' width="400" sortable="custom" prop='goods_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='申请数量' sortable="custom" prop='apply_num' align="left">
                <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.apply_num"></el-input>
                </template>
            </el-table-column>
            <el-table-column label='可发库存' width="100" sortable="custom" prop='avaliable_num' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.avaliable_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='大仓可用库存' width="130" sortable="custom" prop='big_warehouse_avaliable_num' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.big_warehouse_avaliable_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='独立仓7日销量' width="130" sortable="custom" prop='independent_sales_volume_7' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.independent_sales_volume_7}}</span>
                </template>
            </el-table-column>
            <el-table-column label='是否可以调回' width="150" sortable="custom" prop='can_repatriate' align="center">
                <template slot-scope="scope">
                    <el-tag type="primary" size="mini" v-if="scope.row.can_repatriate">是</el-tag>
                    <el-tag type="success" size="mini" v-if="!scope.row.can_repatriate">否</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='自动调拨至独立仓' width="150" sortable="custom" prop='auto_allocate' align="center">
                <template slot-scope="scope">
                    <el-tag type="primary" size="mini" v-if="scope.row.auto_allocate">是</el-tag>
                    <el-tag type="success" size="mini" v-if="!scope.row.auto_allocate">否</el-tag>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
                    <span>调拨</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import {
  GetWarehouseGoodsByGoodsNo,
  GenerateAllocateReturnApplyByGoodsNo
} from "@/api/warehouse";
import { GetIndependentWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "AllocationCommodity",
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
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      rules: {
        apply_num: [
          { required: true, message: "请填写申请数量", trigger: "change" }
        ]
      },
      warehouseList: [],
      multipleSelection: []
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
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetWarehouseGoodsByGoodsNo(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
          this.total = response.data.res_content.length;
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
      GetIndependentWarehouseList().then(response => {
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
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow);
      let chooseList = [];
      chooseList.push(this.formdata);
      this.multipleSelection = chooseList;
      this.type = "edit";
      this.handleAllot();
    },
    handleAllot() {
      this.$confirm("确认调拨?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          GenerateAllocateReturnApplyByGoodsNo({
            warehouse_goods_list: this.multipleSelection
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "调拨成功"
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
            message: "已取消操作"
          });
        });
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"仓库","model":"warehouse_no","data":"warehouseList","func":"GetIndependentWarehouseLis","label":"warehouse_name","value":"warehouse_no"}],"button":{"add":false,"delete":false,"edit":true},"table":[{"label":"商品编码","prop":"goods_no","type":"text","content":"goods_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"商品名称","prop":"goods_name","type":"text","content":"goods_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"仓库名","prop":"warehouse_name","type":"text","content":"warehouse_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"可发库存","prop":"avaliable_num","type":"text","content":"avaliable_num","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"独立仓7日销量","prop":"independent_sales_volume_7","type":"text","content":"independent_sales_volume_7","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"大仓名","prop":"big_warehouse_name","type":"text","content":"big_warehouse_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"大仓可用库存","prop":"big_warehouse_avaliable_num","type":"text","content":"big_warehouse_avaliable_num","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"申请数量","prop":"apply_num","type":"text","content":"apply_num","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"申请数量","placeholder":"申请数量","model":"apply_num","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[{"type":"input","label":"申请数量","placeholder":"申请数量","model":"apply_num","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}],"name":"AllocationCommodity","file":"IndependentWarehouseNew","pagesize":"50","port":"GetWarehouseGoodsByGoodsNo","saveport":"GenerateAllocateReturnApplyByGoodsNo","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

