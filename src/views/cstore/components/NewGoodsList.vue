<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        placeholder="品牌"
        v-trim v-model="listQuery.product_brand"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim v-model="listQuery.product_detail_class"
        clearable
        filterable
        placeholder="产品类别"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option v-for="item in brand" :key="item.id" :label="item.detail_class" :value="item.id"></el-option>
      </el-select>
      <el-input
        placeholder="产品名称"
        v-trim v-model="listQuery.product_name"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim v-model="listQuery.status"
        clearable
        filterable
        placeholder="状态"
        style="width: 200px;"
        class="filter-item"
        @change="statusChange"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in statusList"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        ></el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.shop_no"
        clearable
        filterable
        placeholder="登记店铺"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in shop"
          :key="item.shop_no"
          :label="item.shop_name"
          :value="item.shop_no"
        ></el-option>
      </el-select>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-plus"
        @click="handleCreate"
      >新增</el-button>
      <!-- <el-button
        v-waves
        class="el-button filter-item el-button--danger el-button--mini"
        type="primary"
        icon="el-icon-close"
        @click="handleRejected"
        :disabled="isdisabled"
        v-if="checkPermissionByMeta('rejected_btn',this.$route.meta.page_functions)==='9'"
      >驳回</el-button> -->
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-refresh"
        @click="handleSync"
        :disabled="isdisabled"
        v-if="checkPermissionByMeta('sync_btn',this.$route.meta.page_functions)==='9'"
      >同步到旺店通</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      border
      fit
      stripe
      highlight-current-row
      @sort-change="sortChange"
      style="width: 100%;"
      :height="height"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"  @row-click="openMenu"
      @selection-change="changeFun"
    >
      <el-table-column type="selection" width="55"></el-table-column>
      <el-table-column label="产品名称" sortable="custom" prop="product_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.product_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" sortable="custom" prop="product_brand" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.product_brand}}</span>
        </template>
      </el-table-column>
      <el-table-column label="条码" sortable="custom" prop="product_barcode" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.product_barcode}}</span>
        </template>
      </el-table-column>
      <el-table-column label="产品类别" sortable="custom" prop="product_detail_class" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.product_detail_class}}</span>
        </template>
      </el-table-column>
      <el-table-column label="预估售价" sortable="custom" prop="product_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.product_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label="产地" sortable="custom" prop="product_origin" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.product_origin}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="预计到货日期"
        sortable="custom"
        prop="arrival_data"
        align="center"
        :formatter="parseTime"
      ></el-table-column>
      <el-table-column label="状态" sortable="custom" prop="status" align="center">
        <template slot-scope="scope">
          <el-tag type="primary" v-if="scope.row.status=='0'">待审核</el-tag>
          <el-tag type="success " v-if="scope.row.status=='1'">已审核</el-tag>
          <el-tag type="danger" v-if="scope.row.status=='2'">已驳回</el-tag>
          <el-tag type="warning " v-if="scope.row.status=='8'">已同步</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="登记人" sortable="custom" prop="user_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="登记日期"
        sortable="custom"
        prop="create_time"
        align="center"
        :formatter="parseTime"
      ></el-table-column>
      <el-table-column label="其他备注" sortable="custom" prop="memo" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.memo}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleLink(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="请填写驳回备注" :append-to-body="true" :visible.sync="dialogFormVisible">
      <el-form ref="ruleForm" :model="rejectdata" :rules="rules" class="demo-ruleForm">
        <el-form-item label="备注" prop="reject_memo">
          <el-input
            type="textarea"
            :rows="6"
            :span="8"
            placeholder="请输入内容"
            v-trim v-model="rejectdata.reject_memo"
          ></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetProductDetailClass,
  QueryNewProducts,
  QueryRegisterStatus,
  RejectNewProducts,
  CreateWDTGoods
} from "@/api/cstore";
import { GetShopByUser } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "NewGoodsList",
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
      dialogFormVisible: false,
      isdisabled: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        shop_no: "",
        product_brand: "",
        product_detail_class: "",
        product_name: "",
        status: ""
      }, //搜索条件
      rejectdata: {
        ids: "",
        reject_memo: ""
      },
      list: [],
      brand: [],
      shop: [],
      statusList: []
    };
  },
  async created() {
    if (JSON.parse(sessionStorage.getItem("CstorGoodsList"))) {
      this.listQuery = JSON.parse(
        sessionStorage.getItem("CstorGoodsList")
      );
    }
    // 获取信息
    await this.getInfo();
    await this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryNewProducts(this.listQuery).then(response => {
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
    selectable(row, index) {
      if (index % 2) {
        return true;
      }
    },
    statusChange(val) {
      this.listQuery.status = val;
    },
    changeFun(val) {
      this.isdisabled = val.length > 0 ? false : true;
      this.rejectdata.ids = "";
      val.forEach(element => {
        this.rejectdata.ids += `${element.id},`;
      });
    },
    // 新增
    handleCreate() {
      sessionStorage.setItem("CstorGoodsActiveName", "NewGoodsList");
      this.$router.push({
        name: "cstoreRemind",
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          parent_t: this.$route.query.t
        }
      });
    },
    // 驳回
    handleRejected() {
      this.dialogFormVisible = true;
    },
    // 同步
    handleSync() {
      CreateWDTGoods({ ids: this.rejectdata.ids }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "同步成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          RejectNewProducts(this.rejectdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.rejectdata.reject_memo = "";
              this.dialogFormVisible = false;
              this.getList();
              this.$message({
                type: "success",
                message: "驳回成功"
              });
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    handleLink(row) {
      this.$store.dispatch("delView", this.$route);
      sessionStorage.setItem("CstorGoodsActiveName", "NewGoodsList");
      this.$router.push({
        name: "cstoreRemind",
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      });
    },
    getInfo() {
      GetProductDetailClass().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      QueryRegisterStatus().then(response => {
        if (response.data.res_status_code == 0) {
          this.statusList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop = response.data.res_content;
          this.shop.unshift({ shop_name: "全部", shop_no: "" });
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
      sessionStorage.setItem("CstorGoodsList", JSON.stringify(this.listQuery));
      this.getList();
    },
    parseTime(row, column) {
      if (column.property == "arrival_data") return parseTime(row.arrival_data);
      if (column.property == "create_time") return parseTime(row.create_time);
    }
  },
  computed: {
    rules: function() {
      const rules = {
        reject_memo: [
          {
            required: true,
            message: "请输入备注",
            trigger: "blur"
          }
        ]
      };
      return rules;
    }
  }
};
</script>

<style lang="scss" scoped>
.app-container{padding: 0;}
</style>

