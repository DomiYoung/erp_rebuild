<template>
  <div>
    <el-row style="padding:20px">
      <el-col :span="24">
        <el-card shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>调拨申请单</span>
            <div>
              <el-button v-if="formdata.can_edit==1" size="mini" icon="add" @click="addProduct()">
                添加商品
              </el-button>
            </div>
          </div>
          <el-form v-loading="loading" ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
            <el-row>
              <el-col :span="6">
                <el-form-item label="申请账户" prop="account_name">
                  <el-input v-trim v-model="formdata.account_name" disabled placeholder="申请账户" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="账户类型" prop="is_independent_warehouse">
                  <el-select v-trim v-model="formdata.is_independent_warehouse" disabled clearable placeholder="账户类型">
                    <el-option v-for="item in is_independent_warehouse" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="账户余额" prop="available_balance">
                  <el-input v-trim v-model="formdata.available_balance" disabled placeholder="账户余额" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="申请单号" prop="apply_no">
                  <el-input v-trim v-model="formdata.apply_no" disabled placeholder="申请单号" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="最晚到货日期" prop="expect_arrival_date">
                  <el-date-picker :disabled="!formdata.can_edit" v-trim v-model="formdata.expect_arrival_date" type="date" placeholder="最晚到货日期" value-format="yyyy-MM-dd" style="width: 100%;" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="申请单状态" prop="status">
                  <el-select v-trim v-model="formdata.status" disabled clearable placeholder="申请单状态">
                    <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="审批金额" prop="approval_amount">
                  <el-input v-trim v-model="formdata.approval_amount" disabled placeholder="审批金额" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="申请备注" prop="apply_memo">
                  <el-input :disabled="!formdata.can_edit" v-trim v-model="formdata.apply_memo" type="textarea" placeholder="申请备注" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="审批备注" prop="memo">
                  <el-input :disabled="!formdata.can_approval" v-trim v-model="formdata.memo" type="textarea" placeholder="审批备注" />
                </el-form-item>
              </el-col>
            </el-row>

            <div class="title">调拨单商品</div>
            <el-table key="1" :data="formdata.detail_list" border fit highlight-current-row style="width: 100%;" height="433">
              <el-table-column label="仓库" align="center" prop="warehouse_name">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_name }}</span>
                </template>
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
              <el-table-column label="大仓库存" sortable="custom" prop="avaliable_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="独立仓库存" sortable="custom" prop="independent_avaliable_num" align="right">
                <template slot-scope="scope">
                  <span v-if="scope.row.independent_avaliable_num>=0">{{ scope.row.independent_avaliable_num }}</span>
                  <span v-else style="color:red">{{ scope.row.independent_avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="大仓7日销量" sortable="custom" prop="big_warehouse_sales_volume_7" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.big_warehouse_sales_volume_7 }}</span>
                </template>
              </el-table-column>
              <el-table-column label="独立仓7日销量" sortable="custom" prop="independent_sales_volume_7" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.independent_sales_volume_7 }}</span>
                </template>
              </el-table-column>
              <el-table-column label="价格" prop="price" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="申请数量" prop="apply_num" align="center">
                <template slot-scope="scope">
                  <el-input-number :disabled="!formdata.can_edit" v-trim v-model="scope.row.apply_num" :min="0" size="mini" />
                </template>
              </el-table-column>
              <el-table-column label="调拨数量" prop="allocate_num" align="center">
                <template slot-scope="scope">
                  <!-- <span>{{ scope.row.allocate_num }}</span> -->
                  <el-input-number :disabled="!formdata.can_approval" v-trim v-model="scope.row.allocate_num" :min="0" size="mini" />
                </template>
              </el-table-column>
              <el-table-column v-if="formdata.status=='20'" label="入库数量" prop="goods_stockin_num" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.goods_stockin_num}}</span>
                </template>
              </el-table-column>
            </el-table>
            <div v-if="formdata.sales_order_list" class="title">销售订单</div>
            <el-table v-if="formdata.sales_order_list" key="2" :data="formdata.sales_order_list" border fit highlight-current-row style="width: 100%;" height="133">
              <el-table-column label="订单号" align="center" prop="trade_no">
                <template slot-scope="scope">
                  <span>{{ scope.row.trade_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="状态" align="center" prop="trade_status">
                <template slot-scope="scope">
                  <el-tag type="warning" v-if="scope.row.trade_status=='5'">已取消</el-tag>
                  <el-tag type="primary" v-if="scope.row.trade_status=='30'">待客审</el-tag>
                  <el-tag type="primary" v-if="scope.row.trade_status=='55'">已审核</el-tag>
                  <el-tag type="primary" v-if="scope.row.trade_status=='95'">已发货</el-tag>
                </template>
              </el-table-column>
              <el-table-column label="商品金额" align="left" prop="goods_amount">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_amount }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
    <div class="detail_bottom">
      <el-col :span="24" class="pd20_0 flex_center_center">
        <back :t="parent_t" link="applyList" />
        <el-button style="margin: 0 0 0 30px;" v-if="formdata.can_edit==1" type="primary" @click="submitForm('ruleForm')">提交</el-button>
        <el-button style="margin: 0 0 0 30px;" v-if="formdata.can_approval==1" type="primary" @click="approvalForm('ruleForm')">审批通过</el-button>
        <el-button style="margin: 0 0 0 30px;" v-if="formdata.can_approval==1" type="danger" @click="rejectForm('ruleForm')">驳回</el-button>
      </el-col>
    </div>
    <el-dialog title="添加商品" :visible.sync="dialogTableVisible" width="90%" :append-to-body="true">
      <div class="filter-container">
        <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      </div>
      <el-table v-loading="listLoading" :key="tableKey" :data="list" border fit highlight-current-row @sort-change="sortChange" style="width: 100%;" height="600">
        <el-table-column label='商品编码' width="100" sortable="custom" prop='goods_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品名称' width="300" sortable="custom" prop='goods_name' align="left">
          <template slot-scope="scope">
            <span style="font-size:11px">{{ scope.row.goods_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='条形码' sortable="custom" prop='barcode' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.barcode}}</span>
          </template>
        </el-table-column>
        <el-table-column label='仓库' sortable="custom" prop='warehouse_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='大仓库存' sortable="custom" prop='avaliable_num' align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label='独立仓库存' sortable="custom" prop='independent_avaliable_num' align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.independent_avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label='在途库存' sortable="custom" prop='purchase_num' align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='独立仓7日销量' sortable="custom" prop='independent_sales_volume_7' align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.independent_sales_volume_7 }}</span>
          </template>
        </el-table-column>
        <el-table-column label='首次入库日' sortable="custom" prop='min_stockin_time' align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.min_stockin_time}}</span>
          </template>
        </el-table-column>
        <el-table-column label='含税价' prop='tax_price' align="right">
          <template slot-scope="scope">
            <span>￥{{ scope.row.tax_price}}</span>
          </template>
        </el-table-column>
        <el-table-column label='价格' sortable="custom" prop='price' align="right">
          <template slot-scope="scope">
            <span>￥{{ scope.row.price}}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="130" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button v-if="scope.row.can_add" type="primary" size="mini" @click="handleAdd(scope.row)" icon="el-icon-plus">加入调拨单</el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
        <el-button type="primary" @click="dialogTableVisible = false">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  SaveApplyList,
  QueryApplyDetail,
  ApprovalApply,
  RejectApply,
  GetBigWareHourseProduct
} from "@/api/warehouse";
import {} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Back from "@/components/Back";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "IndependentWarehouseAllocationDetail",
  directives: { waves },
  components: { Back, Pagination },
  data() {
    return {
      formdata: {
        account_name: "",
        is_independent_warehouse: "",
        available_balance: "",
        apply_no: "",
        expect_arrival_date: "",
        status: "",
        approval_amount: "",
        memo: ""
      },
      type: "create", // 操作类型
      loading: true,
      is_independent_warehouse: [
        { label: "不是独立仓账户", value: 0 },
        { label: "芳星独立仓", value: 1 },
        { label: "自采独立仓", value: 2 }
      ],
      status: [
        { label: "已申请", value: "10" },
        { label: "已审核", value: "20" },
        { label: "已驳回", value: "90" }
      ],
      parent_t: this.$route.query.parent_t,
      dialogTableVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        have_stock: "1"
      }, // 搜索条件
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      list: [],
      goodsNoList: []
    };
  },
  computed: {
    rules: function() {
      var checkremark = (rule, value, callback) => {
        setTimeout(() => {
          if (this.formdata.can_edit == 1 && value == "") {
            callback(new Error("请选择最晚到货日期"));
          } else {
            callback();
          }
        }, 100);
      };
      var checkremark2 = (rule, value, callback) => {
        setTimeout(() => {
          if (this.formdata.can_edit == 1 && value == "") {
            callback(new Error("请输入申请备注"));
          } else {
            callback();
          }
        }, 100);
      };
      var checkremark3 = (rule, value, callback) => {
        setTimeout(() => {
          if (this.formdata.can_approval == 1 && !value) {
            callback(new Error("请输入审批备注"));
          } else {
            callback();
          }
        }, 100);
      };
      const rules = {
        expect_arrival_date: [
          {
            required: true,
            message: "请选择最晚到货日期",
            trigger: "blur"
          }
        ],
        apply_memo: [
          {
            validator: checkremark2,
            trigger: "blur"
          }
        ]
        // memo: [
        //   {
        //     validator: checkremark3,
        //     trigger: "blur"
        //   }
        // ]
      };
      return rules;
    }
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
    getInfo() {},
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var data = {};
          data = this.formdata;
          this.$confirm("确认提交?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              SaveApplyList(this.formdata).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "保存成功"
                  });
                  this.$store.dispatch("delView", this.$route);
                  this.$router.push({
                    name: "applyList",
                    query: {
                      activeName: "1",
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
                    name: "applyList",
                    query: {
                      activeName: "1",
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
    rejectForm(formName) {
      var data = {};
      data = this.formdata;
      this.$confirm("确认驳回?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          RejectApply(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功"
              });
              this.$store.dispatch("delView", this.$route);
              this.$router.push({
                name: "applyList",
                query: {
                  activeName: "1",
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
      GetBigWareHourseProduct(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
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
    }
  }
};
// {"search":[{"type":"input","placeholder":"申请账户","model":"account_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"账户类型","model":"is_independent_warehouse"},{"type":"input","placeholder":"账户余额","model":"available_balance"},{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date","isRequire":false},{"type":"input","placeholder":"申请单状态","model":"status"},{"type":"input","placeholder":"审批金额","model":"approval_amount"},{"type":"input","placeholder":"申请备注","model":"memo"}],"table":[],"name":"applyDetail","file":"warehouse","saveport":"","getport":"QueryApplyDetail","getparam":"apply_no","link":"applyList","title":"调拨申请单"}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
.title {
  font-weight: bold;
  text-align: center;
  padding: 10px 0;
  font-size: 12px;
}
</style>

