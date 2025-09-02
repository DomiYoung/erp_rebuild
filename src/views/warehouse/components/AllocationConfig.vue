<template>
    <div class="filter-container">
        <el-alert style="margin:0 0 10px 0" title="提示:调拨N天销量，取通用配置与独立仓配置中较小的值" type="warning">
        </el-alert>
        <!-- 调拨数量配置表 -->
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" @row-contextmenu="openMenuList"  :height="280" header-cell-class-name="headerstyle" @sort-change="sortChange">
            <el-table-column label="调拨类别" sortable="custom" prop="name" align="center">
                <template slot-scope="scope">
                    <span style="color:#409eff;text-decoration:underline;cursor:pointer;" @click="getGoodslist(scope.row.code_type)">{{ scope.row.name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="调拨销量（天）" sortable="custom" prop="value" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.value }}</span>
                </template>
            </el-table-column>
            <el-table-column label="备注" sortable="custom" prop="memo" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.memo }}</span>
                </template>
            </el-table-column>
            <el-table-column label="更新时间" :formatter="parseTime" sortable="custom" prop="update_time" align="center">
            </el-table-column>
            <el-table-column label="更新人" sortable="custom" prop="update_user_name" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_user_name }}</span>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menuList">
              <div slot="menuList">
                  <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRowList)">
                      <span>修改</span>
                  </el-dropdown-item>   
              </div>
        </Contextmenu>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <!-- 另一个表 -->
        <el-table v-loading="listLoading1" ref="table" @row-contextmenu="openMenu"  @row-click="openMenu" :data="detail_list" border fit stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle" @sort-change="sortChange1">
            <el-table-column label="源仓名" sortable="custom" prop="source_warehouse_name" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.source_warehouse_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="目标仓库" sortable="custom" prop="warehouse_name" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="店铺" sortable="custom" prop="shop_name" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="调拨销量（天）" sortable="custom" prop="allocation_sales_days" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.allocation_sales_days }}</span>
                </template>
            </el-table-column>
            <el-table-column label="低于销量补足（天）" sortable="custom" prop="allocation_min_sales_days" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.allocation_min_sales_days }}</span>
                </template>
            </el-table-column>
            <!-- <el-button type="primary" size="mini" icon="el-icon-edit" v-if="scope.row.is_internal == 1" @click="handleLinkShop(scope.row)">关联店铺</el-button> -->
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit1(activeTableRow)">
                    <span>修改</span>
                </el-dropdown-item>  
            </div>
        </Contextmenu>
        <pagination v-if="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getGoodslist(code_type)" />
        <el-dialog title="修改调拨数量" :visible.sync="dialogVisible" width="600px" :append-to-body="true">
            <el-alert title="范围为0-30天" type="warning" :closable="false" class="mb-10" show-icon>
            </el-alert>
            <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="150px" class="demo-ruleForm">
                <el-form-item label="调拨销量" prop="value">
                    <el-input-number style="width:50%" v-trim v-model="ruleForm.value" :min="0" size="mini" /> 天
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSureConfig">确认</el-button>
            </div>
        </el-dialog>
        <!-- 第二个配置模态框 -->
        <el-dialog title="修改" :visible.sync="dialogVisible1" width="600px" :append-to-body="true">
            <el-alert title="范围为0-30天" type="warning" :closable="false" class="mb-10" show-icon>
            </el-alert>
            <el-form :model="ruleForm1" :rules="rules1" ref="ruleForm1" label-width="150px" class="demo-ruleForm">
                <el-form-item label="调拨销量" prop="value">
                    <el-input-number style="width:50%" v-trim v-model="ruleForm1.allocation_sales_days" :min="0" size="mini" /> 天
                </el-form-item>
                <el-form-item label="低于销量补足" prop="value">
                    <el-input-number style="width:50%" v-trim v-model="ruleForm1.allocation_min_sales_days" :min="0" size="mini" /> 天
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible1 = false">取消</el-button>
                <el-button type="primary" @click="handleSureConfig1">确认</el-button>
            </div>
        </el-dialog>
        <!-- 关联店铺得模态框 -->
        <el-dialog title="关联店铺" :visible.sync="dialogVisibleLink" width="600px" :append-to-body="true">
            <el-form :model="ruleFormLink" :rules="rulesLink" ref="ruleFormLink" label-width="120px" class="demo-ruleForm">
                <el-form-item label="仓库" prop="warehouse_name">
                    <el-input disabled v-trim v-model="ruleFormLink.warehouse_name"></el-input>
                </el-form-item>
                <el-form-item label="店铺" prop="shop_no">
                    <el-select style="width:100%;" filterable v-trim v-model="ruleFormLink.shop_no" clearable>
                        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
                    </el-select>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleLink = false">取消</el-button>
                <el-button type="primary" @click="handleSureConfigLink">确认</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
  QueryAllocateNumConfig, // 查询列表
  EditAllocateNumConfig, //修改调拨销量配置
  EditWarehouseAllocateNumConfig, // 修改N天得配置
  QueryAllocateWarehouseList, // 查询调拨仓库列表
  EditAllocateWarehouseCorrespondShop // 关联店铺确定
} from "@/api/warehouse";
import { GetShopByUser } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "ApplyList1",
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
      activeTableRowList:{},
      tableKey: 0,
      total: 0,
      total1: 0,
      listLoading: false,
      listLoading1: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      list: [],
      code_type: null, // 传入第二个表格值
      detail_list: [], // 调拨仓库列表
      dialogVisible: false, // 调拨数量模态框
      dialogVisible1: false, // 调拨模态框
      ruleForm: {},
      rules: {},
      ruleForm1: {},
      rules1: {},
      // 关联店铺
      shopList: [],
      dialogVisibleLink: false,
      ruleFormLink: {},
      rulesLink: {
        shop_no: [{ required: true, message: "请选择店铺", trigger: "change" }]
      }
    };
  },
  created() {
    this.getList();
    this.getInfo();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  methods: {
    // 列表查询
    getList() {
      this.listLoading = true;
      QueryAllocateNumConfig(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getInfo() {
      // 获取店铺
      GetShopByUser().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 查询调拨仓库列表
    getGoodslist(code_type) {
      this.code_type = code_type;
      this.listLoading1 = true;
      QueryAllocateWarehouseList({
        allocate_type: code_type,
        ...this.listQuery1
      }).then(res => {
        this.listLoading1 = false;
        if (res.data.res_status_code == 0) {
          this.detail_list = res.data.res_content.data_list;
          this.total1 = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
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
        this.listQuery1.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery1.direction = "asc";
      } else {
        this.listQuery1.direction = "";
      }
      this.listQuery1.order_by = prop;
      this.getGoodslist(this.code_type);
    },
    parseTime(row, column) {
      if (column.property == "update_time") {
        return parseTime(row.update_time);
      }
    },
    // 修改
    handleEdit(row) {
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.ruleForm = Object.assign({}, row);
      });
    },
    // 修改确认按钮
    handleSureConfig() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          EditAllocateNumConfig(this.ruleForm).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功!"
              });
              this.dialogVisible = false;
              this.getList();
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
    // 第二个表格修改
    handleEdit1(row) {
      this.dialogVisible1 = true;
      this.$nextTick(() => {
        this.$refs["ruleForm1"].resetFields();
        this.ruleForm1 = Object.assign({}, row);
      });
    },
    //第二个模态框确认按钮
    handleSureConfig1() {
      this.$refs["ruleForm1"].validate(valid => {
        if (valid) {
          EditWarehouseAllocateNumConfig(this.ruleForm1).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功!"
              });
              this.dialogVisible1 = false;
              this.getGoodslist(this.code_type);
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
    // 关联店铺按钮
    handleLinkShop(row) {
      this.dialogVisibleLink = true;
      this.$nextTick(() => {
        this.$refs["ruleFormLink"].resetFields();
        this.ruleFormLink = Object.assign({}, row);
      });
    },
    // 关联店铺确定按钮
    handleSureConfigLink() {
      this.$refs["ruleFormLink"].validate(valid => {
        if (valid) {
          EditAllocateWarehouseCorrespondShop(this.ruleFormLink).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功!"
              });
              this.dialogVisibleLink = false;
              this.getGoodslist(this.code_type);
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
    openMenuList(row, column, event) {
            this.$refs.menuList.openMenu(row, column, event);
            this.activeTableRowList = row;
    },
    openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
     }
  }
};
</script>

<style scoped>
.mb-10 {
  margin-bottom: 10px;
}
</style>