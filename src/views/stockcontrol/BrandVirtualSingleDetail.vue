<template>
  <div>
    <el-row v-loading="loading" style="padding:20px">
      <el-col :span="24">
        <el-card shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>品牌虚拟单</span>
            <div>
              <el-button v-if="formdata.can_edit==1||!id" size="mini" icon="add" @click="addProduct()">
                添加商品
              </el-button>
            </div>
          </div>
          <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
            <el-row v-if="id">
              <el-col :span="6">
                <el-form-item label='申请单号' prop='apply_no'>
                  <el-input placeholder='申请单号' disabled v-trim v-model='formdata.apply_no'></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label='源仓库' prop='source_warehouse_no'>
                  <el-select v-trim v-model='formdata.source_warehouse_no' :disabled="formdata.can_edit==1||!id?false:true" :loading="selectLoading1" clearable filterable placeholder='源仓库' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label='目标仓' prop='target_warehouse_no'>
                  <el-select v-trim v-model='formdata.target_warehouse_no' :disabled="formdata.can_edit==1||!id?false:true" :loading="selectLoading2" clearable filterable placeholder='目标仓' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label='加价类型' prop='price_increase_rule'>
                  <el-select v-trim v-model='formdata.price_increase_rule' :disabled="formdata.can_edit==1||!id?false:true" :loading="selectLoading3" clearable filterable placeholder='加价类型' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in increase_price_rules" :key="item.value" :label="item.name" :value="item.value">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label='加价值' prop='price_increase_value'>
                  <el-input placeholder='加价值' :disabled="formdata.can_edit==1||!id?false:true" v-trim v-model='formdata.price_increase_value'></el-input>
                </el-form-item>
              </el-col>

            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label='备注' prop='apply_memo'>
                  <el-input placeholder='备注' :disabled="formdata.can_edit==1||!id?false:true" type="textarea" v-trim v-model='formdata.apply_memo'></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-table key="1" :data="formdata.detail_list" border fit highlight-current-row style="width: 100%;" ref="table" header-cell-class-name="headerstyle" @row-contextmenu="openMenu"  @row-click="openMenu" height="433">
              <el-table-column label="商品编码" width="100" align="center" prop="goods_no">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="商品名称" width="400" align="left" prop="goods_name">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="品牌名称" align="center" prop="brand_name">
                <template slot-scope="scope">
                  <span>{{ scope.row.brand_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="转移数量" prop="goods_num" width="140">
                <template slot-scope="scope">
                  <el-input-number :disabled="formdata.can_edit==1||!id?false:true" v-trim v-model="scope.row.goods_num" :min="0" size="mini" />
                </template>
              </el-table-column>
              <el-table-column label="库位号" prop="position_no" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.position_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="批次号" prop="batch_no" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.batch_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="库存数量" prop="stock_num" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.stock_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="生产日期" prop="production_date" width="140" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.production_date }}</span>
                </template>
              </el-table-column>
              <el-table-column label="有效期" prop="validity_days" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.validity_days }}</span>
                </template>
              </el-table-column>
              <el-table-column label="原价" prop="src_price" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.src_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="入库价" prop="stockin_price" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.stockin_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="原价金额" prop="goods_src_amount" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_src_amount }}</span>
                </template>
              </el-table-column>
              <el-table-column label="入库金额" prop="goods_stockin_amount" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_stockin_amount }}</span>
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
          </el-form>
        </el-card>
        <el-dialog title="添加商品" :visible.sync="dialogTableVisible" width="90%" :append-to-body="true">
          <div class="filter-container">
            <el-input placeholder='入库单号' v-trim v-model='listQuery.stockin_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='商品编号' v-trim v-model='listQuery.goods_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.brand_code' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code">
              </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" size="mini" @click="handleMulAdd()" icon="el-icon-plus">批量加入</el-button>
          </div>
          <el-table v-loading="listLoading" :key="tableKey" :data="list" ref="tableDialog" border fit highlight-current-row @sort-change="sortChange" @selection-change="handleSelectionChange" header-cell-class-name="headerstyle" style="width: 100%;" height="400">
            <el-table-column type="selection" width="40" :selectable="selectable">
            </el-table-column>
            <el-table-column label="商品编码" width="100" align="center" prop="goods_no">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品名称" width="400" align="left" prop="goods_name">
              <template slot-scope="scope">
                <span style="font-size:12px">{{ scope.row.goods_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="品牌名称" align="center" prop="brand_name">
              <template slot-scope="scope">
                <span>{{ scope.row.brand_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="转移数量" prop="goods_num" align="center" width="140">
              <template slot-scope="scope">
                <el-input-number :disabled="formdata.can_edit==1||!id?false:true" v-trim v-model="scope.row.goods_num" :min="0" size="mini" />
              </template>
            </el-table-column>
            <el-table-column label="库位号" prop="position_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.position_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="批次号" prop="batch_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.batch_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="库存数量" prop="stock_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.stock_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="生产日期" prop="production_date" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.production_date }}</span>
              </template>
            </el-table-column>
            <el-table-column label="有效期" prop="validity_days" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.validity_days }}</span>
              </template>
            </el-table-column>
            <el-table-column label="价格" prop="src_price" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.src_price }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" fixed="right" align="center" width="130" class-name="small-padding ">
              <template slot-scope="scope">
                <el-button type="primary" size="mini" @click="handleAdd(scope.row)" icon="el-icon-plus">加入调拨单</el-button>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogTableVisible = false">取消</el-button>
            <el-button type="primary" @click="dialogTableVisible = false">确认</el-button>
          </div>
        </el-dialog>
        <div class="detail_bottom">
          <el-col :span="24" class="pd20_0 flex_center_center ">
            <back :t="parent_t" link="brandVirtualSingle" />
            <el-button size="mini" @click="AmountCalc()" style="margin: 0 0 0 30px;">
              <svg-icon style="margin:0 10px 0 0" icon-class="calculate" />计算</el-button>
            <el-button style="margin: 0 0 0 30px;" v-if="formdata.can_approval==1" type="primary" @click="approvalForm('ruleForm')">审批通过</el-button>
            <el-button type="primary" style="margin: 0 0 0 30px;" class="floatright" @click="submitForm('ruleForm')">提交</el-button>
          </el-col>
        </div>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import {
  GenerateWarehouseTransferApply,
  QueryApplyDetail,
  QueryStockInGoodsList,
  CalculateStockInPrice,
  ApprovalApply
} from "@/api/stockcontrol";
import {
  GetWarehouseList,
  GetBaseDataByCodetype,
  GetInternalBrandList
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Back from "@/components/Back";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";

export default {
  name: "brandVirtualSingleDetail",
  directives: { waves },
  components: { Back, Pagination, Contextmenu },
  data() {
    return {
      id: "",
      formdata: {
        apply_no: "",
        source_warehouse_no: "",
        target_warehouse_no: "",
        price_increase_rule: "",
        price_increase_value: "",
        apply_memo: "",
        detail_list: []
      },
      loading: false,
      type: "create", //操作类型
      parent_t: this.$route.query.parent_t,
      rules: {
        source_warehouse_no: [
          {
            required: true,
            message: "请输入源仓库",
            trigger: "blur"
          }
        ],
        target_warehouse_no: [
          {
            required: true,
            message: "请输入目标仓",
            trigger: "blur"
          }
        ],
        price_increase_rule: [
          {
            required: true,
            message: "请输入加价类型",
            trigger: "blur"
          }
        ],
        price_increase_value: [
          {
            required: true,
            message: "请输入加价值",
            trigger: "blur"
          }
        ],
        apply_memo: [
          {
            required: true,
            message: "请输入备注",
            trigger: "blur"
          }
        ]
      }, //表单规则
      selectLoading1: true,
      warehouseList: "",
      selectLoading2: true,
      selectLoading3: true,
      increase_price_rules: "",
      dialogTableVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, // 搜索条件
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      list: [],
      goodsNoList: [],
      activeTableRow: {},
      multipleSelection: [],
      brandList: []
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
    if (this.$route.query.id) {
      this.id = this.$route.query.id;
      this.getDetail();
    }
  },
  methods: {
    getDetail() {
      this.loading = true;
      QueryApplyDetail({
        apply_no: this.id
      }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content;
            var NoList = [];
            for (let i = 0; i < this.formdata.detail_list.length; i++) {
              NoList.push(this.formdata.detail_list[i].goods_no);
            }
            this.goodsNoList = NoList;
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
      GetWarehouseList().then(response => {
        this.selectLoading1 = false;
        this.selectLoading2 = false;
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });

      GetBaseDataByCodetype({ codetype: "increase_price_rules" }).then(
        response => {
          this.selectLoading3 = false;
          if (response.data.res_status_code == 0) {
            this.increase_price_rules = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
      GetInternalBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 添加商品
    addProduct() {
      this.dialogTableVisible = true;
      this.listQuery.shop_no = this.formdata.shop_no;
      this.listLoading = false;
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
    getList() {
      this.listLoading = true;
      this.listQuery.warehouse_no = this.formdata.source_warehouse_no;
      QueryStockInGoodsList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.listQuery.stockin_no) {
            this.$refs.tableDialog.toggleAllSelection();
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 加入调拨单
    handleAdd(item) {
      var List = this.formdata.detail_list;
      var NoList = this.goodsNoList;
      if (NoList.indexOf(item.goods_no) < 0) {
        item.apply_num = 1;
        List.push(item);
        NoList.push(item.goods_no);
        this.formdata.detail_list = List;
        this.goodsNoList = NoList;
        this.$message({
          type: "success",
          message: "加入成功"
        });
      } else {
        this.$message({
          type: "error",
          message: "此商品已加入调拨单"
        });
      }
    },
    // 删除商品
    handleDelete(item) {
      var List = this.formdata.detail_list;
      var NoList = this.goodsNoList;
      var i = NoList.indexOf(item.goods_no);
      NoList.splice(i, 1);
      List.splice(i, 1);
      this.formdata.detail_list = List;
      this.goodsNoList = NoList;
    },
    AmountCalc() {
      CalculateStockInPrice(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    approvalForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var data = {};
          data = this.formdata;
          this.$confirm("通过审核?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              ApprovalApply(this.formdata).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "操作成功"
                  });
                  this.$store.dispatch("delView", this.$route);
                  this.$router.push({
                    name: "brandVirtualSingle",
                    query: {
                      t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                    }
                  });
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
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var data = {};
          data = this.formdata;
          console.log(JSON.stringify(this.formdata));
          this.$confirm("确认提交?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              GenerateWarehouseTransferApply(data).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "保存成功"
                  });
                  this.$store.dispatch("delView", this.$route);
                  this.$router.push({
                    name: "brandVirtualSingle",
                    query: {
                      t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
                    }
                  });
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
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    selectable(row, index) {
      return true;
    },
    handleMulAdd() {
      var List = this.formdata.detail_list;
      var NoList = this.goodsNoList;
      this.multipleSelection.forEach(item => {
        if (NoList.indexOf(item.goods_no) < 0) {
          item.apply_num = 1;
          List.push(item);
          NoList.push(item.goods_no);
          this.formdata.detail_list = List;
          this.goodsNoList = NoList;
          this.$message({
            type: "success",
            message: "加入成功"
          });
        } else {
          this.$message({
            type: "error",
            message: "此商品已加入调拨单"
          });
          return false;
        }
      });
    }
  }
};
//{"search":[{"type":"input","placeholder":"申请单号","model":"apply_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"源仓库","model":"source_warehouse_no","isRequire":true,"func":"GetWarehouseList","data":"warehouseList","label":"warehouse_name","value":"warehouse_no"},{"type":"select","placeholder":"目标仓","model":"target_warehouse_no","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no","isRequire":true},{"type":"select","placeholder":"加价类型","model":"price_increase_rule","isRequire":true,"data":"increase_price_rules","func":"GetBaseDataByCodetype","label":"name","value":"value"},{"type":"input","placeholder":"加价值","model":"price_increase_value","isRequire":true},{"type":"input","placeholder":"备注","model":"apply_memo","isRequire":true}],"table":[],"name":"brandVirtualSingleDetail","file":"stockcontrol","saveport":"GenerateWarehouseTransferApply","getport":"QueryApplyDetail","getparam":"id","link":"brandVirtualSingle","title":"品牌虚拟单"}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
</style>

