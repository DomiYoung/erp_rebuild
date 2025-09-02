<template>
  <div>
    <el-row style="padding:20px">
      <el-col :span="24">
        <el-card shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>调拨申请单</span>
          </div>
          <el-form v-loading="loading" ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
            <el-row>
              <el-col :span="6">
                <el-form-item label="源仓库" prop="source_warehouse_name">
                  <el-input v-trim v-model="formdata.source_warehouse_name" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="目标仓" prop="target_warehouse_name">
                  <el-input v-trim v-model="formdata.target_warehouse_name" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="申请单号" prop="apply_no">
                  <el-input v-trim v-model="formdata.apply_no" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="申请单状态" prop="apply_status">
                  <el-select style="width:100%;" v-trim v-model="formdata.apply_status" disabled clearable>
                    <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6" v-if="allocate_type == 2 || allocate_type == 3">
                <el-form-item label="账户余额" prop="available_balance">
                  <el-input v-trim v-model="formdata.available_balance" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="6" v-if="allocate_type == 2 || allocate_type == 3">
                <el-form-item label="审批金额" prop="approval_amount">
                  <el-input v-trim v-model="formdata.approval_amount" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="申请备注" prop="apply_memo">
                  <el-input :disabled="!formdata.can_edit" v-trim v-model="formdata.apply_memo" type="textarea" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="审批备注" prop="memo">
                  <el-input :disabled="!formdata.can_approval" v-trim v-model="formdata.memo" type="textarea" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-table key="1" :data="formdata.detail_list" border fit highlight-current-row style="width: 100%;" height="433">
              <el-table-column label=" " type="index" align="left" width="40"></el-table-column>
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
              <el-table-column label="源仓库存" prop="source_avaliable_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.source_avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="源仓在途数" prop="source_transfer_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.source_transfer_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="源仓7日销量" width="130" prop="source_sales_volume_7" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.source_sales_volume_7 }}</span>
                </template>
              </el-table-column>
              <el-table-column label="目标仓库存" prop="target_avaliable_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.target_avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="目标仓在途数" prop="target_transfer_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.target_transfer_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="目标仓7日销量" prop="target_sales_volume_7" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.target_sales_volume_7 }}</span>
                </template>
              </el-table-column>
              <el-table-column label="可指定价格" v-if="formdata.is_set_price" prop="is_set_price" align="center" style="width:45%;">
                <template slot-scope="scope">
                  <el-select v-trim v-model="scope.row.is_set_price" filterable>
                    <el-option v-for="item in is_set_price" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column v-if="allocate_type == 2 || allocate_type == 3" label="价格" prop="allocate_price" align="center">
                <template slot-scope="scope">
                  <el-input v-if="scope.row.is_set_price" type="number" v-trim v-model="scope.row.allocate_price"></el-input>
                  <span v-else>{{ scope.row.allocate_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="申请数量" prop="apply_num" width="140" align="center">
                <template slot-scope="scope">
                  <el-input-number :disabled="!formdata.can_edit" v-trim v-model="scope.row.apply_num" :min="0" size="mini" />
                </template>
              </el-table-column>
              <el-table-column label="调拨数量" prop="allocate_num" width="140" align="center">
                <template slot-scope="scope">
                  <!-- <span>{{ scope.row.allocate_num }}</span> -->
                  <el-input-number :disabled="!formdata.can_approval" v-trim v-model="scope.row.allocate_num" :min="0" size="mini" />
                </template>
              </el-table-column>
              <el-table-column label="入库数量" prop="goods_stockin_num" align="right">
                <template slot-scope="scope">
                  <span>{{scope.row.goods_stockin_num}}</span>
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
  // SaveApplyList,
  QueryInternalApplyDetail,
  QueryApplyDetailNew, // 新加申请明细详情
  ApprovalApplyNew, // 新加调拨审批
  // ApprovalInternalAllocateApply,
  RejectInternalAllocateApply,
  SaveAllocateApply // 提交
} from "@/api/warehouse";
import {} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Back from "@/components/Back";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "WarehouseAllocationDetail",
  directives: { waves },
  components: { Back, Pagination },
  data() {
    return {
      allocate_type: "", // 返回类型，显示相关
      formdata: {
        account_name: "",
        is_independent_warehouse: "",
        available_balance: "", // 账户余额
        apply_no: "",
        expect_arrival_date: "",
        status: "",
        approval_amount: "", // 审批金额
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
      is_set_price: [{ label: "是", value: 1 }, { label: "否", value: 0 }],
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
      QueryApplyDetailNew({
        apply_no: this.id
      }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content;
            this.allocate_type = this.formdata.allocate_type; // 判断价格，账户审批否显示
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
    // 保存提交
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
              SaveAllocateApply(this.formdata).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "保存成功"
                  });
                  this.$store.dispatch("delView", this.$route);
                  this.$router.push({
                    name: "applyList",
                    query: {
                      activeName: "IndependentWarehouseAllocation",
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
              ApprovalApplyNew(this.formdata).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "操作成功"
                  });
                  this.$store.dispatch("delView", this.$route);
                  this.$router.push({
                    name: "applyList",
                    query: {
                      activeName: "IndependentWarehouseAllocation",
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
          RejectInternalAllocateApply(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功"
              });
              this.$store.dispatch("delView", this.$route);
              this.$router.push({
                name: "applyList",
                query: {
                  activeName: "IndependentWarehouseAllocation",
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
    }
  }
};
// {"search":[{"type":"input","placeholder":"申请账户","model":"account_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"账户类型","model":"is_independent_warehouse"},{"type":"input","placeholder":"账户余额","model":"available_balance"},{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date","isRequire":false},{"type":"input","placeholder":"申请单状态","model":"status"},{"type":"input","placeholder":"审批金额","model":"approval_amount"},{"type":"input","placeholder":"申请备注","model":"memo"}],"table":[],"name":"applyDetail","file":"warehouse","saveport":"","getport":"QueryInternalApplyDetail","getparam":"apply_no","link":"applyList","title":"调拨申请单"}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
.el-table .cell{
  text-overflow:clip
}
</style>

