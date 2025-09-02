<template>
  <div>
    <el-row style="padding:20px">
      <el-col :span="24">
        <el-card shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>账户信息明细</span>
          </div>
          <el-form v-loading="loading" ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
            <el-row>
              <el-col :span="6">
                <el-form-item label="账户编号" prop="account_no">
                  <el-input v-trim v-model="formdata.account_no" disabled placeholder="账户编号" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="账户名称" prop="account_name">
                  <el-input v-trim v-model="formdata.account_name" placeholder="账户名称" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="代发等级" prop="customer_level">
                  <el-select v-trim v-model="formdata.customer_level" placeholder="代发等级" style="width:100%">
                    <el-option v-for="item in customer_level_base_list" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="合同方" prop="agency_cust_id">
                  <el-select v-trim v-model="formdata.agency_cust_id" filterable placeholder="合同方" style="width:100%">
                    <el-option v-for="item in cust_list" :key="item.agency_cust_id" :label="item.agency_cust_name" :value="item.agency_cust_id" />
                  </el-select>
                </el-form-item>
              </el-col>

            </el-row>
            
            <el-row>
              <el-col :span="6">
                <el-form-item label="升级模式" prop="customer_level_auto_upgrade">
                  <el-select v-trim v-model="formdata.customer_level_auto_upgrade" placeholder="升级模式" style="width:100%">
                    <el-option key="0" label="不升降级" value="0" />
                    <el-option key="1" label="自动升降级" value="1" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="结算类别" prop="clearing_type">
                  <el-select v-trim v-model="formdata.clearing_type" placeholder="结算类别" style="width:100%">
                    <el-option v-for="item in clearing_type_base_list" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="预存款余额" prop="deposit_balance">
                  <el-input v-trim v-model="formdata.deposit_balance" placeholder="预存款余额" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="授信金额" prop="credit_amount">
                  <el-input v-trim v-model="formdata.credit_amount" placeholder="授信金额" disabled />
                </el-form-item>
              </el-col>

            </el-row>

            <el-row>
              <el-col :span="6">
                <el-form-item label="冻结金额(待扣)" prop="freezing_amount">
                  <el-input v-trim v-model="formdata.freezing_amount" placeholder="冻结金额（待扣款）" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="余额预警金额" prop="alert_amount">
                  <el-select v-trim v-model="formdata.alert_type" placeholder="选择余额预警类型" @change="handerAlerttypeChange(formdata.alert_type)" style="width:60%">
                    <el-option label="以设定金额预警" value="0" />
                    <el-option label="以销量天数预警" value="1" />
                  </el-select>
                  <el-input v-trim v-model="formdata.alert_amount" placeholder="预警金额" style="width:35%" v-if="formdata.alert_type=='0'" />
                  <el-input v-trim v-model="formdata.alert_sales_days" placeholder="预警天数" style="width:35%" v-if="formdata.alert_type=='1'" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="可用余额" prop="available_balance">
                  <el-input v-trim v-model="formdata.available_balance" placeholder="可用余额" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="结算折扣" prop="discount">
                  <el-input v-trim v-model="formdata.discount" placeholder="结算折扣" />
                </el-form-item>
              </el-col>

            </el-row>
            
            <el-row>
              <el-col :span="6">
                <el-form-item label="结算店铺" prop="sel_shop_list">
                  <el-select v-trim v-model="formdata.sel_shop_list" value-key="sel_shop_list" placeholder="结算店铺" multiple style="width:100%" filterable>
                    <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="预警通知人员" prop="sel_user_list">
                  <el-select v-trim v-model="formdata.sel_user_list" value-key="sel_user_list" placeholder="预警通知人员" multiple style="width:100%" filterable>
                    <el-option v-for="item in user_list" :key="item.id" :label="item.user_name" :value="item.id" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="公司名称/法人" prop="company_name">
                  <el-input v-trim v-model="formdata.company_name" placeholder="公司名称/法人" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="打款账户" prop="account_company">
                  <el-select v-trim v-model="formdata.account_company" filterable placeholder="打款账户" style="width:100%">
                    <el-option v-for="item in account_company_list" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row>
              <el-col :span="6">
                <el-form-item label="是否冻结在库金额【仅适用独立仓】">
                  <el-select v-trim v-model="formdata.is_frozen" placeholder="是否冻结在库金额【仅适用独立仓】" style="width:100%">
                    <el-option label="否" :value="0" />
                    <el-option label="是" :value="1" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="开票类型" prop="invoice_type">
                  <el-select v-trim v-model="formdata.invoice_type" placeholder="开票类型" style="width:100%" filterable clearable>
                    <el-option v-for="item in invoice_type" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="开票税率" prop="invoice_ratio">
                  <el-select v-trim v-model="formdata.invoice_ratio" placeholder="开票税率" style="width:100%" filterable clearable>
                    <el-option v-for="item in invoice_ratio" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="6">
                <el-form-item label="允许提现" prop="is_withdrawal">
                  <el-switch :inactive-value="0" :active-value="1" v-trim v-model="formdata.is_withdrawal"></el-switch>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="最多可提现金额（1~100%）" prop="withdrawal_amount_proportion">
                  <el-input ref="withdrawDom" v-trim v-model="formdata.withdrawal_amount_proportion" placeholder="最多可提现金额（1~100%）"
                   oninput="value=(/^([1-9][0-9]{0,1}|100)$/g).test(value)?value:''" :disabled="!formdata.is_withdrawal" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="是否独立仓" prop="is_independent_warehouse">
                      <el-select v-trim v-model="formdata.is_independent_warehouse" placeholder="是否独立仓" style="width:60%">
                        <el-option label="否" :value="0" />
                        <el-option label="芳星独立仓" :value="1" />
                        <el-option label="自采独立仓" :value="2" />
                      </el-select>
                      <el-button v-waves size="mini" @click="handleAddIndiWarehouse()">
                        新增独立仓
                      </el-button>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12" v-if="formdata.is_independent_warehouse > 0">
                    <el-form-item label="开启智能调拨" prop="allow_intelligent_allocation">
                      <el-select v-trim v-model="formdata.allow_intelligent_allocation" placeholder="开启智能调拨" style="width:100%;">
                        <el-option label="否" :value="0" />
                        <el-option label="是" :value="1" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row v-if="formdata.is_independent_warehouse > 0 && formdata.allow_intelligent_allocation == 1">
                  <el-col :span="12">
                    <el-form-item label="调拨数量（调拨够几天销量）" prop="allocation_sales_days">
                      <el-input-number v-trim v-model="formdata.allocation_sales_days" :min="0" label="调拨数量（调拨够几天销量）"></el-input-number>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="最小数量（低于几天销量开始调拨）" prop="allocation_min_quantity">
                      <el-input-number v-trim v-model="formdata.allocation_min_quantity" :min="0" label="最小数量（低于几天销量开始调拨）"></el-input-number>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row v-if="formdata.is_independent_warehouse > 0">
                  <el-col :span="12">
                    <el-form-item label="采购调拨结算价" prop="allocate_price_type">
                      <el-select v-trim v-model="formdata.allocate_price_type" placeholder="独立仓采购调拨结算价" style="width:100%;">
                        <el-option v-for="item in allocate_price_type_list" :key="item.value" :label="item.name" :value="item.value" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="佣金比例（%）" prop="commission_rate">
                      <el-input v-trim v-model="formdata.commission_rate" placeholder="佣金比例（%）" />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-col>
              <el-col :span="1">
                &nbsp;
              </el-col>

              <el-col :span="11" v-if="formdata.is_independent_warehouse > 0">
                <el-row>
                  <el-table :key="tableKey" :data="this.formdata.indi_warehouse_list" border fit highlight-current-row style="width: 100%;">
                    <el-table-column label="调拨仓" prop="allocate_warehouse" align="center" style="width:45%;">
                      <template slot-scope="scope">
                        <el-select v-trim v-model="scope.row.allocate_warehouse" filterable>
                          <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                          </el-option>
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column label="独立仓" prop="independent_warehouse" align="center" style="width:45%;">
                      <template slot-scope="scope">
                        <el-select v-trim v-model="scope.row.independent_warehouse" filterable>
                          <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                          </el-option>
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column label="是否可指定价格" prop="is_set_price" align="center" style="width:45%;">
                      <template slot-scope="scope">
                        <el-select v-trim v-model="scope.row.is_set_price" filterable>
                          <el-option v-for="item in is_set_price" :key="item.value" :label="item.label" :value="item.value">
                          </el-option>
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column label="编辑" align="center" style="width:10%;">
                      <template slot-scope="scope">
                        <el-button type="primary" size="mini" icon="el-icon-del" @click="handleDel(scope.row)">删除</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-row>
              </el-col>
            </el-row>
            <div class="detail_bottom">
              <el-col :span="24" class="pd20_0 flex_center_center">
                <back :t="parent_t" link="undertakesBilling" />
                <el-button type="primary" style="margin: 0 0 0 30px;" @click="submitForm('ruleForm')">提交</el-button>
                <el-button type="danger" style="margin: 0 0 0 30px;" @click="submitClose('ruleForm')">停用</el-button>
              </el-col>
            </div>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { GetAccountDetail, SaveAccount } from "@/api/account";
import {
  GetBaseDataByCodetype,
  GetShopList,
  GetUserList,
  GetWarehouseList,
  GetAgencyContractCustList
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Back from "@/components/Back";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "AccountDetail",
  directives: { waves },
  components: { Back, Pagination },
  data() {
    return {
      formdata: {
        id: 0,
        account_no: "",
        account_name: "",
        customer_level: "",
        customer_level_auto_upgrade: "",
        clearing_type: "",
        alert_amount: "",
        alert_type: "",
        alert_sales_days: "",
        discount: 0,
        shops: "",
        sel_shop_list: [],
        alert_users: "",
        sel_user_list: [],
        company_name: "",
        account_company: null,
        is_independent_warehouse: "",
        is_frozen: "",
        allow_intelligent_allocation: "",
        allocation_sales_days: 0,
        allocation_min_quantity: 0,
        allocate_price_type: "",
        commission_rate: 0,
        indi_warehouse_list: [],
        is_withdrawal: false,
        withdrawal_amount_proportion: 0
      },
      loading: false,
      clearing_type_base_list: [],
      customer_level_base_list: [
        { label: "代销价", value: "1" },
        { label: "大代发价", value: "2" },
        { label: "特代发价", value: "3" },
        { label: "特别价", value: "4" }
      ],
      customer_level_auto_upgrade_base_list: [
        { label: "不升降级", value: "0" },
        { label: "自动升降级", value: "1" }
      ],
      account_company_list: [
        { label: "上海缙嘉", value: 1 },
        { label: "香港芳星", value: 2 },
        { label: "缙嘉和芳星", value: 3 }
      ],
      invoice_type: [
        { label: "专票", value: "10" },
        { label: "普票", value: "20" }
      ],
      invoice_ratio: [
        { label: "3%", value: "3%" },
        { label: "6%", value: "6%" },
        { label: "不开", value: "不开" }
      ],
      is_set_price: [{ label: "是", value: 1 }, { label: "否", value: 0 }],
      allocate_price_type_list: [],
      shop_list: [],
      user_list: [],
      warehouse_list: [],
      parent_t: this.$route.query.parent_t,
      tableKey: 0,
      listLoading: false,
      cust_list: [],
      cpwithdrawal_amount_proportion: 1,
      detail_type:this.$route.query.detail_type
    };
  },
  computed: {
    rules: function() {
      const rules = {
        account_name: [
          {
            required: true,
            message: "请输入账户名称",
            trigger: "blur"
          }
        ],
        clearing_type: [
          {
            required: true,
            message: "请选择结算类别",
            trigger: "blur"
          }
        ],
        sel_shop_list: [
          {
            required: true,
            message: "请选择结算店铺",
            trigger: "blur"
          }
        ],
        company_name: [
          {
            required: true,
            message: "请输入公司名称/法人",
            trigger: "blur"
          }
        ],
        account_company: [
          {
            required: true,
            message: "请选择打款账户",
            trigger: "change"
          }
        ],
        // agency_cust_id: [
        //   {
        //     required: true,
        //     message: "请输入合同方",
        //     trigger: "blur"
        //   }
        // ],
        sel_user_list: [
          {
            required: true,
            message: "请输入预警通知人员",
            trigger: "blur"
          }
        ],
        withdrawal_amount_proportion: [
          {
            required: true,
            message: "请输入最多可提现金额比例",
            trigger: "blur"
          }
        ]
      };
      return rules;
    },
    is_withdrawal() {
      return this.formdata.is_withdrawal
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
  watch: {
    // watch the switch status if is off update withdrawal_amount_proportion
    is_withdrawal(newVal, oldVal) {
        this.$set(this.formdata, 'withdrawal_amount_proportion', !newVal?0:(this.cpWithdrawal_amount_proportion || 1))
        this.$nextTick(() => {
          this.$refs['ruleForm'].validateField('withdrawal_amount_proportion');
        })
    }
  },
  methods: {
    getDetail() {
      this.loading = true;
      GetAccountDetail({
        id: this.id,
        detail_type:this.detail_type
      }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {

            console.log(this.$refs)
            let cpFormData = Object.create(null);
            this.formdata = response.data.res_content.account;
            cpFormData = JSON.parse(JSON.stringify(this.formdata));
            this.cpWithdrawal_amount_proportion = cpFormData.withdrawal_amount_proportion;
            if (
              this.formdata.shops !== null &&
              this.formdata.shops.length > 0
            ) {
              var sel_shop_list = this.formdata.shops.split(",");
              this.$set(this.formdata, "sel_shop_list", sel_shop_list);
            }
            if (this.formdata.alert_users) {
              var alert_users = this.formdata.alert_users;
              var temp_user_list = alert_users.split(",");
              var sel_user_list = [];
              temp_user_list.forEach(element => {
                sel_user_list.push(parseInt(element));
              });
              this.$set(this.formdata, "sel_user_list", sel_user_list);
            } else {
              this.$set(this.formdata, "sel_user_list", []);
            }
            if (this.formdata.account_company == 0) {
              this.formdata.account_company = null;
            }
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
      GetBaseDataByCodetype({ codetype: "agency_clearing_type" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.clearing_type_base_list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      ),
        GetBaseDataByCodetype({ codetype: "allocate_product_price" }).then(
          response => {
            if (response.data.res_status_code == 0) {
              this.allocate_price_type_list = response.data.res_content;
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          }
        ),
        GetShopList().then(response => {
          if (response.data.res_status_code == 0) {
            this.shop_list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }),
        GetUserList().then(response => {
          if (response.data.res_status_code == 0) {
            this.user_list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }),
        GetWarehouseList().then(response => {
          if (response.data.res_status_code == 0) {
            this.warehouse_list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      GetAgencyContractCustList().then(response => {
        if (response.data.res_status_code == 0) {
          this.cust_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 停用
    submitClose() {
      this.formdata.disable_flag = 1;
      this.submitForm("ruleForm");
    },
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          if (
            this.formdata.is_independent_warehouse > 0 &&
            this.formdata.indi_warehouse_list.length == 0
          ) {
            this.$message({
              type: "error",
              message: "请配置调拨仓"
            });
            return false;
          }

          var data = {};
          data = this.formdata;
          var shops_str = "";
          data.sel_shop_list.forEach(element => {
            shops_str += element + ",";
          });
          this.formdata.shops =
            shops_str.length > 0
              ? shops_str.substring(0, shops_str.length - 1)
              : "";
          var alert_users_str = "";
          data.sel_user_list.forEach(element => {
            alert_users_str += element + ",";
          });
          this.formdata.alert_users =
            alert_users_str.length > 0
              ? alert_users_str.substring(0, alert_users_str.length - 1)
              : "";
          // this.formdata.is_withdrawal = this.is_withdrawal?1:0;
          this.$confirm("确认提交?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              SaveAccount(this.formdata).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "保存成功"
                  });
                  this.$store.dispatch("delView", this.$route);
                  this.$router.push({
                    name: "undertakesBilling",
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
    handleAddIndiWarehouse() {
      var newAdd = { allocate_warehouse: "", independent_warehouse: "" };
      this.formdata.indi_warehouse_list.push(newAdd);
    },

    handleDel(row) {
      var temp_list = this.formdata.indi_warehouse_list;
      var myarr = arrMove(temp_list, row);
      this.formdata.indi_warehouse_list = myarr;
    },

    handerAlerttypeChange(value) {
      if (value == "0") {
        this.formdata.alert_sales_days = 0;
      } else value == "1";
      {
        this.formdata.alert_amount = 0;
      }
    }
  }
};

function arrMove(arr, key) {
  var temp = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] != key) {
      temp.push(arr[i]);
    }
  }
  return temp;
}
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
