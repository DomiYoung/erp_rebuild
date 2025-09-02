<template>
    <div>
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.brand_code' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='品牌编号' prop='brand_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.brand_code}}</span>
                </template>
            </el-table-column>
            <el-table-column label='品牌名' prop='brand_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.brand_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺编号' prop='shop_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺名' prop='shop_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建人' prop='create_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建时间' prop='create_time' align="center" :formatter="parseTime">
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
        <el-dialog title="新增" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
            <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="100px">
                <el-form-item label="品牌" prop="brand_code">
                    <el-select v-trim v-model='formdata.brand_code' clearable filterable style="width:100%" placeholder='选择品牌'>
                        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="店铺" prop="shop_no">
                    <el-select v-trim v-model='formdata.shop_no' clearable filterable style="width:100%" placeholder='选择店铺'>
                        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                        </el-option>
                    </el-select>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply()">确认</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import {
  AddPrivateBrand,
  DeletePrivateBrand,
  QueryePrivateBrand
} from "@/api/brand";
import { GetShopList, GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "StorePrivateBrandDetail",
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
      activeTableRow: {},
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
      brandList: [],
      shopList: [],
      dialogFormVisible: false,
      formdata: {},
      rules: {
        brand_code: [
          { required: true, message: "请选择品牌", trigger: "change" }
        ],
        shop_no: [{ required: true, message: "请选择店铺", trigger: "change" }]
      }
    };
  },
  created() {
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    parseTime(row, column) {
      if (column.property == "create_time") return parseTime(row.create_time);
    },
    getInfo() {
      GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetBrandList().then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getList() {
      this.listLoading = true;
      QueryePrivateBrand(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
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
    // 新增
    linkTo() {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["send"].clearValidate();
      });
    },
    // 新增确认
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          AddPrivateBrand(this.formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "新增成功！"
              });
              this.getList();
              this.dialogFormVisible = false;
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确定删除该条数据吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeletePrivateBrand(row).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功！"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
</script>
