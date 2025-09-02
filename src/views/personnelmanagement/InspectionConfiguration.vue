<template>
    <div class="app-container">
        <div class="filter-container">
            <el-collapse v-trim v-model="activeNames" @change="handleGetList" accordion>
                <el-collapse-item v-for="(item,index) in list" :key="index" :name="item.value">
                    <template slot="title">
                        <div class="flex_between_center w100 fz-m bold">
                            <span>{{item.name}}</span>
                        </div>
                    </template>
                    <el-row :gutter="10" v-loading="loading">
                        <div>
                            <el-button v-waves type="primary" icon="el-icon-edit" size="mini" @click="handleEdit(item.value)">编辑</el-button>
                            <el-button v-waves type="primary" icon="el-icon-edit" size="mini" @click="handleSave">保存</el-button>
                        </div>
                        <div class="flex_start_center">
                            <p v-for="(c,d) in detailList.base_list" :key="d" class="bold fz-m mg_5 flex_start_center">
                                <span>{{c.name}}</span>
                                <span>绩效基数为</span>
                                <el-input v-if="type=='edit'" placeholder='绩效基数' style="width:100px" v-trim v-model='c.parent_code' clearable />
                                <span v-else>{{c.parent_code}}</span>
                                <span>,绩效占比为</span>
                                <el-input v-if="type=='edit'" placeholder='绩效占比' style="width:150px" v-trim v-model='c.memo' clearable>
                                    <template slot="append">%</template>
                                </el-input>
                                <span v-else>{{c.memo*100}}%</span>
                            </p>
                        </div>
                        <el-col :span="8" v-for="(a,b) in detailList.config_list" :key="b">
                            <div class="flex_between_center">
                                <p class="title fz-s">
                                    <span class="bold">{{a.display_name}}</span>
                                    <span v-if="a.base_amount">(奖励基数:{{a.base_amount}})</span>
                                </p>
                                <div v-if="type=='edit'">
                                    <el-button v-waves type="text" icon="el-icon-edit" size="mini" @click="handleEditDetail(a,b)">编辑</el-button>
                                    <el-button v-waves type="text" icon="el-icon-plus" size="mini" @click="handleAddDetail(b)">新增</el-button>
                                </div>

                            </div>
                            <el-table v-if="a.assess_detail=='new_product'||a.assess_detail=='stock_out_rate'||a.assess_detail=='purching_sales_rate'||a.assess_detail=='purching_sales_rate'||a.assess_detail=='gross_profit_margin'||(a.assess_detail=='payment_type'&&item.value=='purchase_manager_cross')" :data="a.detail_list" border fit stripe highlight-current-row style="width: 100%;" height="180" header-cell-class-name="headerstyle">
                                <el-table-column label='阈值1' prop='low_margin' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='阈值1' v-trim v-model='scope.row.low_margin' clearable />
                                        <span v-else>{{ scope.row.low_margin}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column label='阈值2' prop='high_margin' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='阈值2' v-trim v-model='scope.row.high_margin' clearable />
                                        <span v-else>{{ scope.row.high_margin}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column label='区间描述' width="220" prop='description' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='区间描述' v-trim v-model='scope.row.description' clearable />
                                        <span v-else>{{ scope.row.description}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="activeNames=='purchase_manager_common'&&a.assess_detail=='new_product'" label='奖励金额' prop='parameter' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='奖励金额' v-trim v-model='scope.row.parameter' clearable />
                                        <span v-else>{{ scope.row.parameter}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-else label='系数' prop='parameter' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='系数' v-trim v-model='scope.row.parameter' clearable />
                                        <span v-else>{{ scope.row.parameter}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="type=='edit'" label='操作' align="center">
                                    <template slot-scope="scope">
                                        <el-button type="danger" size="mini" @click="handleDelete(scope.row,b,scope.$index)">删除</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                            <el-table v-if="a.assess_detail=='sales_amount'||a.assess_detail=='unsalable_stock_amount'" :data="a.detail_list" border fit stripe highlight-current-row style="width: 100%;" height="180" header-cell-class-name="headerstyle">
                                <el-table-column v-if="activeNames=='purchase_manager_common'" label='阈值1' prop='low_margin' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='阈值1' v-trim v-model='scope.row.low_margin' clearable />
                                        <span v-else>{{ scope.row.low_margin}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="activeNames=='purchase_manager_common'" label='阈值2' prop='high_margin' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='阈值2' v-trim v-model='scope.row.high_margin' clearable />
                                        <span v-else>{{ scope.row.high_margin}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="activeNames=='purchase_manager_common'" label='区间描述' width="220" prop='description' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='区间描述' v-trim v-model='scope.row.description' clearable />
                                        <span v-else>{{ scope.row.description}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="activeNames!=='purchase_manager_common'" label='排名' prop='group_rank' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='排名' v-trim v-model='scope.row.group_rank' clearable />
                                        <span v-else>{{ scope.row.group_rank}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="activeNames=='purchase_manager_common'&&a.assess_detail=='unsalable_stock_amount'" label='系数' prop='parameter' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='系数' v-trim v-model='scope.row.parameter' clearable />
                                        <span v-else>{{ scope.row.parameter}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="activeNames=='purchase_manager_common'&&a.assess_detail=='sales_amount'" label='奖励金额' prop='parameter' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='奖励金额' v-trim v-model='scope.row.parameter' clearable />
                                        <span v-else>{{ scope.row.parameter}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-else label='奖励金额' prop='reward_amount_rank' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='奖励金额' v-trim v-model='scope.row.reward_amount_rank' clearable />
                                        <span v-else>{{ scope.row.reward_amount_rank}}</span>
                                    </template>
                                </el-table-column>

                                <el-table-column v-if="type=='edit'" label='操作' align="center">
                                    <template slot-scope="scope">
                                        <el-button type="danger" size="mini" @click="handleDelete(scope.row,b,scope.$index)">删除</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                            <el-table v-if="a.assess_detail=='payment_type'&&item.value!=='purchase_manager_cross'" :data="a.detail_list" border fit stripe highlight-current-row style="width: 100%;" height="180" header-cell-class-name="headerstyle">
                                <el-table-column label='结算方式' prop='payment_type' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='结算方式' v-trim v-model='scope.row.payment_type' clearable />
                                        <span v-else>{{ scope.row.payment_type}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column label='奖励金额' prop='reward_amount_payment' align="center">
                                    <template slot-scope="scope">
                                        <el-input v-if="type=='edit'" placeholder='奖励金额' v-trim v-model='scope.row.reward_amount_payment' clearable />
                                        <span v-else>{{ scope.row.reward_amount_payment}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="type=='edit'" label='操作' align="center">
                                    <template slot-scope="scope">
                                        <el-button type="danger" size="mini" @click="handleDelete(scope.row,b,scope.$index)">删除</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </el-col>
                    </el-row>
                </el-collapse-item>
            </el-collapse>
        </div>
        <el-dialog title="修改" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
            <el-form ref="send" :model="formdata" label-position="right" label-width="180px">
                <el-form-item label="考评项目" prop="assess_item">
                    <el-select v-trim v-model='formdata.assess_item' filterable placeholder='选择考评项目' style="width: 200px;">
                        <el-option v-for="item in assess_item" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="考核内容" prop="assess_detail">
                    <el-select v-trim v-model='formdata.assess_detail' filterable placeholder='选择考核内容' style="width: 200px;">
                        <el-option v-for="item in assess_detail" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="惩奖机制" prop="reward_type">
                    <el-select v-trim v-model='formdata.reward_type' filterable placeholder='选择惩奖机制' style="width: 200px;">
                        <el-option v-for="item in reward_type" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="奖励基数" prop="base_amount">
                    <el-input placeholder='奖励基数' v-trim v-model='formdata.base_amount' clearable />
                </el-form-item>
                <el-form-item label="小组名称" prop="platform_id">
                    <el-select v-trim v-model='formdata.purchase_team_group' filterable placeholder='选择小组名称' style="width: 200px;">
                        <el-option v-for="item in purchase_team_group" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>

            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply('send')">保存</el-button>
            </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { KpiConfigList, KpiConfigDetail, SaveConfig } from "@/api/personnelmanagement";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "inspectionConfiguration",
  components: { Pagination },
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
      loading: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        filtered_selected: 0
      }, //搜索条件
      list: [],
      activeNames: [],
      activeItem: "",
      detailList: [],
      type: "read",
      formdata: {},
      assess_item: [],
      assess_detail: [],
      reward_type: [],
      purchase_team_group: [],
      dialogFormVisible: false
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      KpiConfigList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: "assess_item" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.assess_item = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "assess_detail" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.assess_detail = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "reward_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.reward_type = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "purchase_team_group" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.purchase_team_group = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    handleGetList(i) {
      this.loading = true;
      this.type = "read";
      if (i) {
        KpiConfigDetail({ assess_user: i }).then(response => {
          if (response.data.res_status_code == 0) {
            this.loading = false;
            this.detailList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      }
    },
    handleEdit(i) {
      this.type = "edit";
      if (this.detailList.base_list.length > 0) {
        this.detailList.base_list.forEach(element => {
          element.memo = element.memo * 100;
        });
      }
    },
    handleDelete(a, b, c) {
      this.detailList.config_list[b].detail_list.splice(c, 1);
    },
    handleAddDetail(b) {
      this.detailList.config_list[b].detail_list.push({});
    },
    handleEditDetail(a, b) {
      this.formdata = Object.assign({}, a);
      (this.activeItem = b), (this.dialogFormVisible = true);
    },
    submitApply() {
      this.detailList.config_list[this.activeItem] = this.formdata;
      this.dialogFormVisible = false;
    },
    handleSave() {
      if (this.detailList.base_list.length > 0) {
        this.detailList.base_list.forEach(element => {
          element.memo = element.memo / 100;
        });
      }
      SaveConfig(this.detailList).then(response => {
        if (response.data.res_status_code == 0) {
          this.loading = true;
          this.handleGetList(this.activeNames);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
//{"search":[{"type":"select","placeholder":"选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"select","placeholder":"选择仓库","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no","model":"warehouse_no"},{"placeholder":"选择品牌","type":"select","model":"brand_code","func":"GetBrandList","data":"brandList","value":"brand_code","label":"brand_name"},{"model":"goods_no","placeholder":"商品编码","type":"input"},{"type":"input","placeholder":"商品名称","model":"goods_name"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"prop":"goods_name","content":"goods_name","type":"text","label":"商品名称"},{"label":"品牌","prop":"brand_name","content":"brand_name","type":"text"},{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"avaliable_num","content":"avaliable_num","type":"text","label":"可用库存"},{"prop":"cost_price","content":"cost_price","type":"text","label":"成本价"},{"label":"市场价","prop":"market_price","content":"market_price","type":"text"},{"prop":"tax_fee","content":"tax_fee","type":"text","label":"税费"},{"label":"预估含税价","prop":"tax_price","content":"tax_price","type":"text"},{"content":"is_high_rate","prop":"is_high_rate","label":"是否高税率商品","type":"tag","enum":[{"type":"primary","status_code":"1","status":"是"},{"type":"primary","status_code":"0","status":"不是"}]},{"label":"采购周期","prop":"procurement_cycle","content":"procurement_cycle","type":"text"}],"name":"cstoreGoodList","file":"cstore","pagesize":"50","port":"GetProductList"}
</script>

