<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='请选择店铺' style="width: 200px;"
        class="filter-item" @change="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate">新增</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row
      @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height"
      header-cell-class-name="headerstyle">
      <el-table-column label='店铺号' width="150" prop='shop_no' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺名称' width="150" prop='shop_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='结算账单模板' prop='bill_template_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.bill_template_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='分润模式' prop='share_profit_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.share_profit_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='分润比例' prop='share_profit_proportion' sortable align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.share_profit_mode=='constant_ratio'?rideClac(scope.row.share_profit_proportion,100)+'%':'' }}</span>
        </template>
      </el-table-column>
      <el-table-column label='成本价规则' prop='cost_price_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.cost_price_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='价格调整' prop='cost_price_value' sortable align="right">
        <template slot-scope="scope">
          <span>{{ rideClac(scope.row.cost_price_value,100) }}</span><span>%</span>
        </template>
      </el-table-column>
      <el-table-column label='运费规则' prop='post_fee_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.post_fee_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='人工费用比例' prop='labor_cost_persent' sortable align="right">
        <template slot-scope="scope">
          <span>{{ rideClac(scope.row.labor_cost_persent,100)}}</span><span>%</span>
        </template>
      </el-table-column>
      <el-table-column label='创建人' prop='create_user_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' prop='create_time' sortable align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新人' prop='update_user_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新时间' prop='update_time' sortable align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time)}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size"
      @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditDetail(activeTableRow)">
          <span>修改分润比</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="titleName" :visible.sync="dialogVisibleDetail" :close-on-click-modal="false"
      :append-to-body="true" :width="type=='editDetail' && formdata.share_profit_mode=='step_ratio'?'70%':'800px'">
      <el-form :model="formdata" ref="send" :rules="rules" label-width="130px" label-position="right">
        <div v-if="type!=='editDetail'">
          <el-form-item label="店铺" prop="shop_no">
            <el-select v-trim v-model='formdata.shop_no' :disabled="type=='edit'" filterable placeholder='请选择店铺' style="width: 90%">
              <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="结算账单模板" prop="bill_template">
            <el-select v-trim v-model='formdata.bill_template' filterable placeholder='请输入结算账单模板' style="width: 90%">
              <el-option v-for="item in templateList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="成本价规则" prop="cost_price_rule">
            <el-select v-trim v-model='formdata.cost_price_rule' filterable placeholder='请选择成本价规则' style="width: 90%">
              <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="价格调整" prop="cost_price_value">
            <el-input placeholder="请输入价格调整" clearable type="number" v-trim v-model="formdata.cost_price_value"
              style="width: 90%">
              <template slot="append">%</template>
            </el-input>
          </el-form-item>
          <el-form-item label="运费规则" prop="post_fee_rule">
            <el-select v-trim v-model='formdata.post_fee_rule' filterable placeholder='请选择规则' style="width:90%">
              <el-option v-for="item in postFreeList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="人工费用比例" prop="labor_cost_persent">
            <el-input placeholder="请输入人工费用比例" clearable type="number" v-trim v-model="formdata.labor_cost_persent" style="width:90%">
            <template slot="append">%</template></el-input>
          </el-form-item>
        </div>
        <el-form-item label="分润模式" prop="share_profit_mode">
          <el-select v-trim v-model='formdata.share_profit_mode' filterable placeholder='请选择分润模式' style="width: 90%;">
            <el-option v-for="item in profitList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="type=='editDetail' && formdata.share_profit_mode=='constant_ratio'" label="分润比例"
          prop="share_profit_proportion">
          <el-input placeholder="请输入分润比例" clearable type="number" v-trim v-model="formdata.share_profit_proportion"
            style="width: 90%"><template slot="append">%</template></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleDetail = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitApply()">保存</el-button>
      </div>
      <el-table v-if="type=='editDetail' && formdata.share_profit_mode=='step_ratio'" v-loading="detaillistLoading"
        :key="2" ref="detailTable" :data="formdata.rate_tbl" border fit stripe highlight-current-row
        style="width: 100%;" :height="350" header-cell-class-name="headerstyle">
        <el-table-column label="店铺名称" sortable prop='ip_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.ip_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="仓库名称" sortable prop='repository_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.repository_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="低边界值" sortable prop='low_margin' align="left">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.low_margin" type="number" size="mini"></el-input>
          </template>
        </el-table-column>
        <el-table-column label="高边界值" sortable prop='high_margin' align="left">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.high_margin" type="number" size="mini"></el-input>
          </template>
        </el-table-column>
        <el-table-column label="分润比分类" sortable prop='share_rate' align="left">
          <template slot-scope="scope">
            <span>{{ '['+scope.row.share_name+']'+ scope.row.share_rate }}</span>
          </template>
        </el-table-column>
        <el-table-column label="实际分润比" sortable prop='display_rate' align="left">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.display_rate" type="number" size="mini"></el-input>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetKolShopSettlementConfigByShopNo,
  UpdateKolShopSettlementConfig,
  GetKolShopSettlementConfigList,
  DeleteKolShopSettlementConfigInfo,
  UpdateKolParm
} from "@/api/finance";
import { GetShopByUser, GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import { parseTime, rideClac, excClac } from "@/utils/index";
export default {
  name: "RedManAccountingList1",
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
      detaillistLoading: false,
      saveSubmit:true,
      errorTxt:false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        shop_no: "",
      }, //搜索条件
      list: [],
      shopList: [],
      statusList: [],
      postFreeList:[],
      profitList:[],
      templateList:[],
      dialogVisibleDetail: false,
      titleName: null,
      type: null,
      formdata: {
        rate_tbl: [],
      },
      formSumbit:{},
      btnLoading: false,
      rules: {
        shop_no: [{ required: true, message: "请选择店铺", trigger: "change" }],
        share_profit_mode: [
          { required: true, message: "请选择分润模式", trigger: "change" },
        ],
        cost_price_rule: [
          { required: true, message: "请输入成本价规则", trigger: "blur" },
        ],
        bill_template: [
          { required: true, message: "请输入结算账单模板", trigger: "blur" },
        ],
        cost_price_value: [
          { required: true, message: "请输入价格调整", trigger: "blur" },
        ],
        post_fee_rule: [
          { required: true, message: "请输入运费规则", trigger: "blur" },
        ],
        labor_cost_persent: [
          { required: true, message: "请输入人工费用比例", trigger: "blur" },
        ],
        share_profit_proportion:[
          { required: true, message: "请输入分润比例", trigger: "blur" },
        ]
      },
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
    this.getList();
  },
  methods: {
    parseTime,
    rideClac,
    excClac,
    getInfo() {
      GetShopByUser().then((response) => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      // 成本价规则列表
      GetBaseDataByCodetype({ codetype: "cost_price_rule" }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.statusList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
      // 运费规则列表
      GetBaseDataByCodetype({ codetype: "post_fee_rule" }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.postFreeList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
      // 分润模式列表
      GetBaseDataByCodetype({ codetype: "shareprofit_ratio" }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.profitList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
      // 结算账单模板列表
      GetBaseDataByCodetype({ codetype: "settlement_bill_template" }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.templateList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
    },
    getList() {
      GetKolShopSettlementConfigList(this.listQuery).then((response) => {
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
            message: response.data.res_message,
          });
        }
      });
    },
    getdetail(shopNo) {
      GetKolShopSettlementConfigByShopNo({ shop_no: shopNo }).then(
        (response) => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            this.$set(this.formdata,'rate_tbl',response.data.res_content.rate_tbl)
            if (this.$refs.detailTable) {
              this.$refs.detailTable.bodyWrapper.scrollTop = 0;
              this.$refs.detailTable.doLayout()
            }
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
    },
    handleCreate() {
      this.titleName = "新增";
      this.type = "create";
      for (let key in this.formdata) {
        this.formdata[key] = "";
      }
      this.dialogVisibleDetail = true;
      this.$nextTick(() => {
        this.$refs.send.clearValidate();
      });
    },
    handleEdit(row) {
      this.titleName = "修改";
      this.type = "edit";
      this.formdata = JSON.parse(JSON.stringify(row));
      this.$set(this.formdata,"cost_price_value",rideClac(row.cost_price_value, 100));
      this.$set(this.formdata,"labor_cost_persent",rideClac(row.labor_cost_persent, 100));
      this.$nextTick(() => {
        this.dialogVisibleDetail = true;
      });
    },
    async handleEditDetail(row) {
      this.titleName = "修改分润比";
      this.type = "editDetail";
      this.$set(this.formdata, "share_profit_mode", row.share_profit_mode);
      this.$set(this.formdata,"share_profit_proportion",rideClac(row.share_profit_proportion, 100));
      this.$set(this.formdata, "id", row.id);
      await this.getdetail(row.shop_no);
      this.$nextTick(() => {
        this.dialogVisibleDetail = true;
      });
    },
    handleDelete(row) {
      this.$confirm("确定删除该条数据吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          DeleteKolShopSettlementConfigInfo({ id: row.id }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功！",
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    submitApply() {
      this.$refs["send"].validate((valid) => {
        if (valid) {
          this.formSumbit = Object.assign({},this.formdata)
          if (this.type == "editDetail") {
            if(this.formSumbit.share_profit_mode == "constant_ratio"){
              this.formSumbit.share_profit_proportion = excClac(this.formSumbit.share_profit_proportion,100);
              // 验证分润比例不为0
              if(this.formSumbit.share_profit_proportion == 0){
                this.saveSubmit = false;
                this.$message({
                  type: "error",
                  message: "分润比例不能为0",
                });
              }else{
                this.saveSubmit = true;
              }
            }
            // 验证表格内数据不为空
            if (this.formSumbit.share_profit_mode == "step_ratio") {
              this.errorTxt = this.formSumbit.rate_tbl.some(item =>{
                return Number(item.low_margin) == "" || Number(item.high_margin) == "" || Number(item.display_rate) == ""
              })
            }
            // 提示框只弹出一次
            if(this.errorTxt == true){
              this.saveSubmit = false
              this.$message({
                type: "error",
                message: "低边界值或高边界值或实际分润比为0或为空",
              });
            }else {
              this.saveSubmit = true
            }
            if(this.saveSubmit == true){
              this.saveDetailSubmit(this.formSumbit) //修改分润比
            }
          } else {
            this.formSumbit.cost_price_value = Number(excClac(this.formSumbit.cost_price_value,100));
            this.formSumbit.labor_cost_persent = Number(excClac(this.formSumbit.labor_cost_persent,100));
            this.saveSubmits(this.formSumbit) //修改主表
          }
        }
      });
    },
    saveSubmits(formSumbit){
      if(this.type=='create'){
        formSumbit.id = 0
      }
      this.btnLoading = true;
      UpdateKolShopSettlementConfig(formSumbit).then((response) => {
        this.btnLoading = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功",
          });
          this.dialogVisibleDetail = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });      
    },
    saveDetailSubmit(formSumbit){
      this.btnLoading = true;
      UpdateKolParm(formSumbit).then((response) => {
        this.btnLoading = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功",
          });
          this.dialogVisibleDetail = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  },
};
</script>
<style lang="scss" scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
/deep/.el-table th.gutter {
  display: table-cell !important;
}
</style>