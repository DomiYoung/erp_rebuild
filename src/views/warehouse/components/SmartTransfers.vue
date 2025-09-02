  <!-- coco oak 不同 -->
<template>
  <!-- class="app-container" -->
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.warehouse_no' filterable placeholder='仓库编号' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in accountList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-input placeholder='商品编号' v-trim v-model='listQuery.goods_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <span class="filter-item fz-s">冻结状态:</span>
      <el-select v-trim v-model='listQuery.is_frozen' filterable placeholder='冻结状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_frozen" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <span class="filter-item fz-s">是否允许自动调拨:</span>
      <el-select v-trim v-model='listQuery.auto_allocate' filterable placeholder='是否允许自动调拨' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in auto_allocate" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <span class="filter-item fz-s">是否允许调回:</span>
      <el-select v-trim v-model='listQuery.can_repatriate' filterable placeholder='是否允许调回' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in can_repatriate" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-checkbox label='查看停用商品' v-trim v-model='listQuery.delete_status' true-label='1' false-label='0' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
      <el-table-column label='商品编码' width="90" sortable="custom" prop='goods_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' width="250" sortable="custom" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库名' sortable="custom" prop='warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='代发价' sortable="custom" prop='price' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='总货值' sortable="custom" prop='amount' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.amount}}</span>
        </template>
      </el-table-column> -->
      <el-table-column label='库存数量' sortable="custom" prop='avaliable_num' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='七日销量' sortable="custom" prop='independent_sales_volume_7' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.independent_sales_volume_7}}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='是否上架' sortable="custom" prop='is_shelves' align="center">
        <template slot-scope="scope">
          <el-tag type='success ' v-if="scope.row.is_shelves=='1'">上架</el-tag>
          <el-tag type='info' v-if="scope.row.is_shelves=='0'">下架</el-tag>
        </template>
      </el-table-column> -->
      <el-table-column label='是否自动调拨' sortable="custom" prop='auto_allocate' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.auto_allocate==1">允许</el-tag>
          <el-tag type='info' v-if="scope.row.auto_allocate==0">禁止</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='是否允许调回' sortable="custom" prop='can_repatriate' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.can_repatriate==1">允许</el-tag>
          <el-tag type='info' v-if="scope.row.can_repatriate==0">禁止</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='是否冻结金额' sortable="custom" prop='is_frozen' align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.is_frozen=='1'">冻结</span>
          <span v-if="scope.row.is_frozen=='0'">不冻结</span>
        </template>
      </el-table-column>
      <el-table-column v-if="special_competencies" label='虚拟数量' sortable="custom" prop='virtual_num' align="center">
        <template slot-scope="scope">
          <span>{{scope.row.virtual_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='调拨限制数量' sortable="custom" prop='limit_num' align="center">
        <template slot-scope="scope">
          <span>{{scope.row.limit_num}}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="500" class-name="small-padding ">
        <template slot-scope="scope">
          <el-button v-if="scope.row.auto_allocate==0" type="text" size="mini" @click="handleCancel(scope.row)" icon="el-icon-edit">自动调拨</el-button>
          <el-button v-if="scope.row.auto_allocate==1" type="text" size="mini" @click="handleCancel(scope.row)" icon="el-icon-edit">取消自动调拨</el-button>
          <el-button v-if="scope.row.can_repatriate==0" type="text" size="mini" @click="handleRepatriate(scope.row)" icon="el-icon-edit">允许调回</el-button>
          <el-button v-if="scope.row.can_repatriate==1" type="text" size="mini" @click="handleRepatriate(scope.row)" icon="el-icon-edit">禁止调回</el-button>
          <el-button v-if="scope.row.is_frozen==0" type="text" size="mini" @click="handleFrozen(scope.row)" icon="el-icon-edit">
            冻结</el-button>
          <el-button v-if="scope.row.is_frozen==1" type="text" size="mini" @click="handleFrozen(scope.row)" icon="el-icon-edit">
            不冻结</el-button>
          <el-button v-if="special_competencies" type="text" size="mini" @click="handleNum(scope.row,scope.$index)" icon="el-icon-edit">
            编辑</el-button>
          <el-button v-if="scope.row.delete_status==0" type="text" size="mini" @click="handleDelete(scope.row)">
            <svg-icon style="margin:0 10px 0 0" icon-class="stop" />停用</el-button>
          <el-button v-if="scope.row.delete_status==1" type="text" size="mini" @click="handleDelete(scope.row)">
            <svg-icon style="margin:0 10px 0 0" icon-class="start" />启用</el-button>
          <Log v-if="special_competencies" type="independent_goods_config_edit" :id="scope.row.id" />
        </template>
      </el-table-column> -->
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.auto_allocate==0" size="mini" icon="el-icon-edit-outline" @click.native="handleCancel(activeTableRow)">
          <span>自动调拨</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.auto_allocate==1" size="mini" icon="el-icon-edit-outline" @click.native="handleCancel(activeTableRow)">
          <span>取消自动调拨</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.can_repatriate==0" size="mini" icon="el-icon-edit-outline" @click.native="handleRepatriate(activeTableRow)">
          <span>允许调回</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.can_repatriate==1" size="mini" icon="el-icon-edit-outline" @click.native="handleRepatriate(activeTableRow)">
          <span>禁止调回</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.is_frozen==0" size="mini" icon="el-icon-edit-outline" @click.native="handleFrozen(activeTableRow)">
          <span>冻结</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.is_frozen==1" size="mini" icon="el-icon-edit-outline" @click.native="handleFrozen(activeTableRow)">
          <span>不冻结</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.delete_status==0" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>停用</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.delete_status==1" size="mini" icon="el-icon-edit-outline" @click.native="handleDelete(activeTableRow)">
          <span>启用</span>
        </el-dropdown-item>
         <el-dropdown-item  size="mini" icon="el-icon-edit-outline" @click.native="handleNum(activeTableRow)">
          <span>编辑调拨数量</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="special_competencies" size="mini" icon="el-icon-document">
          <Log showType="text" type="independent_goods_config_edit" :id="activeTableRow.id" />
        </el-dropdown-item>

        
      </div>
    </Contextmenu>
    <el-dialog title="编辑" :visible.sync="dialogTableVisible" :append-to-body="true">
      <el-form ref="send" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="调拨限制数量" prop="limit_num">
           <el-input-number v-trim v-model="formdata.limit_num" :min="0"  label="请输入调拨限制数量"></el-input-number>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确认</el-button>
      </div>
    </el-dialog>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  //   GetAgencyAccountList,
  //   QueryIndependentWarehouseConfig,
  SetIndependentWarehouseGoodsConfig,
  GetUserIndependentWarehouse, // 获取仓库得下拉列表
  QueryIndependentWarehouseConfigNew,// 独立仓商品配置列表
  EditWarehouseLimitNumConfig,//保存限制数量
} from "@/api/warehouse";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
export default {
  name: "ApplyList1",
  components: { Pagination, Log, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        delete_status: 0,
        is_frozen: "-1",
        auto_allocate: -1,
        can_repatriate: -1
      }, //搜索条件
      list: [],
      accountList: [],
      is_frozen: [
        { label: "全部", value: "-1" },
        { label: "冻结金额", value: "1" },
        { label: "不冻结金额", value: "0" }
      ],
      auto_allocate: [
        { label: "全部", value: -1 },
        { label: "允许", value: 1 },
        { label: "禁止", value: 0 }
      ],
      can_repatriate: [
        { label: "全部", value: -1 },
        { label: "允许", value: 1 },
        { label: "禁止", value: 0 }
      ],
      dialogTableVisible: false,
      formdata: {},
      index: 0,
      special_competencies: 0
    };
  },
  created() {
    // 获取信息
    this.getInfo();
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
      QueryIndependentWarehouseConfigNew(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.list.length > 0) {
            this.special_competencies = this.list[0].special_competencies;
          }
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
      GetUserIndependentWarehouse({ search_from: "oak" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.accountList = response.data.res_content;
          this.$set(
            this.listQuery,
            "warehouse_no",
            response.data.res_content[0].warehouse_no
          );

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
    handleCancel(item) {
      item.edit_type = "2";
      if (item.auto_allocate == 1) {
        item.auto_allocate = 0;
      } else {
        item.auto_allocate = 1;
      }
      SetIndependentWarehouseGoodsConfig(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.getList();
          this.$message({
            type: "success",
            message: "修改成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDelete(item) {
      item.edit_type = "3";
      if (item.delete_status == 1) {
        item.delete_status = 0;
      } else {
        item.delete_status = 1;
      }
      SetIndependentWarehouseGoodsConfig(item).then(response => {
        if (response.data.res_status_code == 0) {
          // this.getList();
          this.$message({
            type: "success",
            message: "操作成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFrozen(item) {
      item.edit_type = "4";
      if (item.is_frozen == 1) {
        item.is_frozen = 0;
      } else {
        item.is_frozen = 1;
      }
      SetIndependentWarehouseGoodsConfig(item).then(response => {
        if (response.data.res_status_code == 0) {
          // this.getList();
          this.$message({
            type: "success",
            message: "操作成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleRepatriate(item) {
      item.edit_type = "6";
      if (item.can_repatriate == 1) {
        item.can_repatriate = 0;
      } else {
        item.can_repatriate = 1;
      }
      SetIndependentWarehouseGoodsConfig(item).then(response => {
        if (response.data.res_status_code == 0) {
          // this.getList();
          this.$message({
            type: "success",
            message: "操作成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleNum(item) {
      this.dialogTableVisible = true;
      this.formdata = Object.assign({}, item); // copy obj
    },
    submitApply() {
      this.formdata.edit_type = "5";
      EditWarehouseLimitNumConfig(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.getList();
          this.dialogTableVisible = false;
          this.$message({
            type: "success",
            message: "操作成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"input","placeholder":"商品编号","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"商品名称","model":"goods_name"},{"type":"select","placeholder":"账户编号","model":"agency_account_no","data":"accountList","func":"GetAgencyAccountList","label":"account_name","value":"account_no"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","type":"text","prop":"goods_no","content":"goods_no"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"仓库名","type":"text","prop":"warehouse_name","content":"warehouse_name"},{"label":"库存数量","type":"text","prop":"avaliable_num","content":"avaliable_num"},{"label":"七日销量","type":"text","prop":"independent_sales_volume_7","content":"independent_sales_volume_7"},{"label":"是否上架","prop":"is_shelves","content":"is_shelves","type":"tag","enum":[{"type":"success ","status_code":"1","status":"上架"},{"type":"info","status_code":"0","status":"下架"}]},{"prop":"auto_allocate","content":"auto_allocate","type":"tag","label":"是否自动调拨","enum":[{"status_code":"1","type":"primary","status":"允许"},{"type":"info","status_code":"0","status":"不允许"}]}],"name":"smartTransfers","file":"warehouse","pagesize":"20","port":"QueryIndependentWarehouseConfig"}
</script>

