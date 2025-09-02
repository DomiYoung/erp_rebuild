<!-- 账单配置-详情 -->
<template>
  <div class="app-container">
    <el-dialog :title="myTitle" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" top="2vh" width="1300px">
      <el-form v-loading="loading" ref="send" :rules="formRules" :model="formdata" class="send-wrapper" label-position="right" label-width="120px">
        <el-divider content-position="left" style="margin: 5px 0 20px 0;">基础配置</el-divider>
        <el-row>
          <el-col :span="8">
            <el-form-item label="店铺" prop="shop_no">
              <el-select v-trim v-model="formdata.shop_no" :disabled="orderType=='edit'" clearable filterable placeholder="请选择店铺" style="width:100%;" @change="handleShopChange">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="结算价规则" prop="cost_price_rule">
              <el-select v-trim v-model="formdata.cost_price_rule" clearable filterable placeholder="请选择结算价规则" style="width: 100%;">
                <el-option v-for="item in costPriceRuleList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="结算价折扣比例" prop="cost_price_value">
              <el-input v-trim v-model="formdata.cost_price_value" placeholder="请输入结算价折扣比例" clearable type="number">
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="运费规则" prop="freight_rule_id">
              <div class="el-input-group myselect-group">
                <el-select v-trim v-model="formdata.freight_rule_id" clearable filterable placeholder="请选择运费规则" style="width: 100%;">
                  <el-option v-for="item in postFeeRuleList" :key="item.id" :label="item.rule_name" :value="item.id" />
                </el-select>
                <div class="el-input-group__append">
                  <el-button class="el-button el-button--default el-button--mini" icon="el-icon-plus" @click="handleCreatePostFeeRule" />
                </div>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="人工费用" prop="labor_cost_id">
              <div class="el-input-group myselect-group">
                <el-select v-trim v-model="formdata.labor_cost_id" clearable filterable placeholder="请选择人工费用" style="width: 100%;">
                  <el-option v-for="item in costPersentList" :key="item.id" :label="item.labor_cost_name+item.cost_rate*100+'%'" :value="item.id" />
                </el-select>
                <div class="el-input-group__append">
                  <el-button class="el-button el-button--default el-button--mini" icon="el-icon-plus" @click="handleCreateCostPersent" />
                </div>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="汇率" prop="currency">
              <el-input placeholder="请输入汇率" v-trim v-model="formdata.rate" class="input-with-select">
                <el-select v-trim v-model="formdata.currency" slot="append" placeholder="币种" style="width:90px;">
                  <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="报表类型" prop="report_type">
              <el-select v-trim v-model="formdata.report_type" clearable filterable placeholder="请选择报表类型" style="width: 100%;" @change="handleBillTemplateChange">
                <el-option v-for="item in reportList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left" style="margin: 5px 0 20px 0;">模板配置</el-divider>
        <el-row>
          <el-col :span="8">
            <el-form-item label="结算账单模板" prop="bill_template">
              <el-select v-trim v-model="formdata.bill_template" :disabled="orderType=='copy'?true:false" filterable placeholder="请选择结算账单模板" style="width: 100%;" @change="handleBillTemplateChange">
                <el-option v-for="item in billTemplateList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <!--  style="height:350px;overflow:scroll;" -->
          <el-col :span="16">
            <el-form-item label="" prop="configList">
              <el-tree ref="tree" :data="formdata.configList" :props="defaultProps" :allow-drop="allowDrop" show-checkbox node-key="field_value" default-expand-all draggable @node-drag-start="handleDragStart" @node-drag-end="handleDragEnd" />
              <!-- @check='slesCheck()' -->
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left" style="margin: 5px 0 20px 0;">分润配置</el-divider>
        <el-row>
          <el-col v-if="formdata.share_profit_mode=='constant_ratio'" :span="8">
            <el-form-item label="KOL分润比例" prop="share_profit_proportion">
              <el-input v-trim v-model="formdata.share_profit_proportion" placeholder="请输入人工费用比例" clearable type="number">
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-table v-loading="ratelLoading" v-else ref="rateTable" :key="2" :data="formdata.rate_tbl" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2">
            <el-table-column label="店铺名称" sortable prop="ip_name" align="left">
              <template slot-scope="scope">
                <span>{{ formdata.shop_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="仓库名称" sortable prop="repository_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.repository_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="低边界值" sortable prop="low_margin" align="left">
              <template slot-scope="scope">
                <el-input-number v-trim v-model="scope.row.low_margin" :max="scope.row.high_margin" :controls="false" type="number" size="mini" style="width:100%;" />
              </template>
            </el-table-column>
            <el-table-column label="高边界值" sortable prop="high_margin" align="left">
              <template slot-scope="scope">
                <el-input-number v-trim v-model="scope.row.high_margin" :controls="false" type="number" size="mini" style="width:100%;" />
              </template>
            </el-table-column>
            <el-table-column label="分润比分类" sortable prop="share_rate" align="left">
              <template slot-scope="scope">
                <span>{{ '['+scope.row.share_name+']'+ scope.row.share_rate }}</span>
              </template>
            </el-table-column>
            <el-table-column label="实际分润比" sortable prop="display_rate" align="left">
              <template slot-scope="scope">
                <el-input-number v-trim v-model="scope.row.display_rate" :controls="false" type="number" size="mini" style="width:100%;" />
              </template>
            </el-table-column>
          </el-table>
        </el-row>
        <el-divider content-position="left" style="margin: 5px 0 20px 0;">直播配置</el-divider>
        <el-row>
          <el-col :span="8">
            <el-form-item label="" prop="is_second_share">
              <el-checkbox v-trim v-model="formdata.is_live" :true-label="1" :false-label="0">是否参与直播</el-checkbox>
              <el-checkbox v-trim v-model="formdata.is_second_share" :true-label="1" :false-label="0">是否二次分成</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.is_second_share" :span="8">
            <el-form-item label="毛利率大于" prop="rate_of_margin">
              <el-input v-trim v-model="formdata.rate_of_margin" type="number" placeholder="请输入内容">
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.is_second_share" :span="8">
            <el-form-item label="分成比例" prop="extra_share_rate">
              <el-input v-trim v-model="formdata.extra_share_rate" type="number" placeholder="请输入分成比例">
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left" style="margin: 5px 0 20px 0;">
          优惠机制
          <el-button icon="el-icon-plus" type="primary" @click="handleCreateDiscountBrand">新增</el-button>
        </el-divider>
        <el-row>
          <el-table ref="discountTable" class="droptable" :key="2" :data="formdata.discount_config_tbl" border fit stripe highlight-current-row style="width: 100%;" :cell-class-name="cellName" header-cell-class-name="headerstyle2">
            <el-table-column prop="drag" align="center" label="拖拽" width="40">
              <template slot-scope="scope">
                <span>
                  <i class="el-icon-rank"></i>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="" align="left" width="50px">
              <template slot-scope="scope">
                <el-button type="text" size="mini" icon="el-icon-delete" style="color:red;font-size: 15px;" @click="handleDelDiscountRow(scope.$index)" />
              </template>
            </el-table-column>
            <el-table-column label="品牌名称" sortable prop="brand_name" align="left">
              <template slot-scope="scope">
                <el-select v-if="scope.row.isAdd" v-trim v-model="scope.row.brand_code" :remote-method="brandRemoteMethod" @change="chooseBrand(scope.row,scope.$index)" :loading="brandloading" clearable filterable remote placeholder="请选择品牌" style="width:100%;">
                  <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
                </el-select>
                <span v-else>{{scope.row.brand_name}}</span>
              </template>
            </el-table-column>
            <el-table-column label="毛利低边界" sortable prop="profit_rate_limit" align="left">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.profit_rate_limit" type="number" size="mini" />
              </template>
            </el-table-column>
            <el-table-column label="分润档位" sortable prop="share_profit_level" align="left">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.share_profit_level" clearable filterable remote placeholder="请选择分润档位" style="width:100%;">
                  <el-option v-for="item in levelList" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
        <el-divider content-position="left" style="margin: 5px 0 20px 0;">
          特殊规则
        </el-divider>
        <el-row>
          <el-col :span="24">
            <el-form-item label=" " prop="special_config_tbl">
              <el-checkbox-group v-trim v-model="checkList" v-if="specialConfigList.length>0">
                <el-checkbox v-for="item in specialConfigList" :label="item.field_value" :key="item.field_value">{{item.field_name}}</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left" style="margin: 5px 0 20px 0;">特殊品牌结算规则
          <el-button icon="el-icon-plus" type="primary" @click="handleCreateSpecialBrand">新增</el-button>
        </el-divider>
        <el-row>
          <el-table v-loading="specialLoading" ref="specialTable" :key="2" :data="formdata.special_tbl" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2">
            <el-table-column label="" align="left" width="50px">
              <template slot-scope="scope">
                <el-button type="text" size="mini" icon="el-icon-delete" style="color:red;font-size: 15px;" @click="handleDelSpecialRow(scope.row)" />
              </template>
            </el-table-column>
            <el-table-column label="品牌编码" sortable prop="brand_code" align="left">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.brand_code" size="mini" @blur="handleSpecialBlur(scope.row)" />
              </template>
            </el-table-column>
            <el-table-column label="品牌名称" sortable prop="brand_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.brand_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="红人分成比例%" sortable prop="kol_share_rate" align="left">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.kol_share_rate" type="number" size="mini" />
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button v-if="orderType=='edit'" :loading="anewSubmitSaveLoading" type="primary" @click="handleAnewSubmitSave">保存并重新生成结算单</el-button>
        <el-button :loading="submitSaveLoading" type="primary" @click="handleSubmitSave">保存</el-button>
      </div>
    </el-dialog>
    <!-- 新增运费规则 -->
    <el-dialog :visible.sync="dialogPostFeeVisible" :close-on-click-modal="false" :append-to-body="true" title="运费规则配置" width="800px">
      <el-form ref="postFeeForm" :rules="postFeeRules" :model="postFeeFormdata" label-position="right" label-width="130px">
        <el-form-item label="运费规则名称" prop="rule_name">
          <el-input v-trim v-model="postFeeFormdata.rule_name" placeholder="请输入运费规则名称" clearable style="width:300px;" />
        </el-form-item>
        <el-table key="3" :data="postFeeFormdata.rule_detail" border fit stripe highlight-current-row style="width: 100%;" height="300">
          <el-table-column label="操作" prop="default_field_sort" width="80" align="center">
            <template slot-scope="scope">
              <el-button type="text" size="mini" icon="el-icon-plus" @click="handleAddRow(scope.$index+1,scope.row)" />
              <el-button v-if="postFeeFormdata.rule_detail.length !== 1" type="text" size="mini" icon="el-icon-delete" style="color:red;font-size: 15px;" @click="handleDeleteRow(scope.row)" />
            </template>
          </el-table-column>
          <el-table-column label="仓库" prop="warehouse_no" align="left" width="260">
            <template slot-scope="scope">
              <el-select v-trim v-model="scope.row.warehouse_no" filterable placeholder="请选择仓库" style="width:100%;">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="首重" prop="first_weight_price" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.first_weight_price" type="number" size="mini" />
            </template>
          </el-table-column>
          <el-table-column label="续重" prop="second_weight_price" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.second_weight_price" type="number" size="mini" />
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogPostFeeVisible = false">取消</el-button>
        <el-button :loading="postFeeRuleBtnLoading" type="primary" @click="handleSubmitPostFeeRule">保存</el-button>
      </div>
    </el-dialog>
    <!-- 新增人工费用 -->
    <el-dialog :visible.sync="dialogCostPersentVisible" :close-on-click-modal="false" :append-to-body="true" title="人工费用" width="600px">
      <el-form ref="costPersentForm" :rules="costPersentRules" :model="costPersentFormdata" label-position="right" label-width="130px">
        <el-form-item label="人工费用名称" prop="labor_cost_name">
          <el-input v-trim v-model="costPersentFormdata.labor_cost_name" placeholder="请输入人工费用名称" clearable />
        </el-form-item>
        <el-form-item label="人工费用" prop="cost_rate">
          <el-input v-trim v-model="costPersentFormdata.cost_rate" placeholder="请输入人工费用" type="number" clearable>
            <template slot="append">%</template>
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCostPersentVisible = false">取消</el-button>
        <el-button :loading="costPersentBtnLoading" type="primary" @click="handleSubmitCostPersent">保存</el-button>
      </div>
    </el-dialog>
    <FinalStatement ref="FinalStatement" :submitType="submitType" :shop-no="formdata.shop_no" :saveFormData="this.formdata" @getList="getList" />
  </div>
</template>

<script>
import {
  GetPostFeeRule,
  GetLaborCostPersent,
  InsertLaborCostPersent,
  GetWarehouseListIncludeAll,
  InsertPostFeeRule,
  GetKolShopSettlementConfigByShopNo,
  GetBrandById,
  UpdateKolShopSettlementConfig,
  GetBillConfigTree,
  GetKolShopBillByNo,
  GetSettlementSpecialConfig
} from "@/api/onlineCelebrity/redManAccountConf";
import { GetShopByClearingShop, GetBaseDataByCodetype, GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import FinalStatement from "./FinalStatement";
import Sortable from "sortablejs";
import _ from "lodash";

export default {
  name: "RedManAccountBillConfDetail",
  components: { Pagination, FinalStatement },
  directives: { waves },
  props: {
    orderType: {
      type: String,
      default: "create"
    },
    shopNo: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      loading: false,
      submitSaveLoading: false,
      anewSubmitSaveLoading: false,
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      detaillistLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      dialogVisible: false,
      formdata: {
        rate_tbl: [],
        configList: [],
        special_config_tbl: [],
        is_second_share: 0,
        currency: "CNY",
        special_tbl: [
          {
            brand_code: "",
            brand_name: "",
            kol_share_rate: ""
          }
        ]
      },
      formRules: {
        shop_no: [{ required: true, message: "请选择店铺", trigger: "change" }],
        cost_price_rule: [
          { required: true, message: "请选择结算价规则", trigger: "change" }
        ],
        freight_rule_id: [
          { required: true, message: "请选择运费规则", trigger: "change" }
        ],
        bill_template: [
          { required: true, message: "请选择结算账单模板", trigger: "change" }
        ],
        share_profit_proportion: [
          { required: true, message: "请填写KOL分润比例", trigger: "blur" },
          {
            pattern: /^100$|^(\d|[1-9]\d)(\.\d+)*$/,
            message: "必须输入1 - 100的数字",
            trigger: "blur"
          }
        ],
        rate_of_margin: [
          { required: true, message: "请填写毛利率大于", trigger: "blur" },
          {
            pattern: /^100$|^(\d|[1-9]\d)(\.\d+)*$/,
            message: "必须输入0 - 100的数字",
            trigger: "blur"
          }
        ],
        extra_share_rate: [
          { required: true, message: "请填写分成比例", trigger: "blur" },
          {
            pattern: /^100$|^(\d|[1-9]\d)(\.\d+)*$/,
            message: "必须输入0 - 100的数字",
            trigger: "blur"
          }
        ],
       
      },
      myTitle: "新增结算单配置",
      shopList: [],
      costPriceRuleList: [],
      postFeeRuleList: [],
      costPersentList: [],
      warehouseList: [],
      billTemplateList: [],
      dialogCostPersentVisible: false,
      costPersentBtnLoading: false,
      costPersentRules: {
        labor_cost_name: [
          { required: true, message: "请输入人工费用名称", trigger: "blur" }
        ],
        cost_rate: [
          { required: true, message: "请输入人工费用", trigger: "blur" }
        ]
      },
      costPersentFormdata: { labor_cost_name: "", cost_rate: "" },
      dialogPostFeeVisible: false,
      postFeeRuleBtnLoading: false,
      postFeeRules: {
        rule_name: [
          { required: true, message: "请输入运费规则名称", trigger: "blur" }
        ]
      },
      postFeeFormdata: {
        rule_name: "",
        rule_detail: [
          {
            warehouse_no: " ",
            first_weight_price: "",
            second_weight_price: ""
          }
        ]
      },
      ratelLoading: false,
      specialLoading: false,
      defaultProps: {
        children: "children",
        label: "field_name"
      },
      currentCheckedKeys: [],
      currencyList: [],
      specialConfigList: [], // checkbox渲染数据
      checkList: [], // checkbox选中的数据
      submitType: "save",
      brandloading: false,
      brandList: [],
      levelList: [],
      sortable: {},
      reportList: [],
    };
  },
  mounted() {
    this.getInfo();
  },
  methods: {
    parseTime,
    getList() {
      this.submitSaveLoading = false;
      this.dialogVisible = false;
      this.$emit("getList");
    },
    getInfo() {
      GetShopByClearingShop({ realizable_method: -1,is_kol_clearing:1 }).then(response => {
        if (response.data.res_status_code === "0") {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 成本价规则
      GetBaseDataByCodetype({ codetype: "cost_price_rule" }).then(response => {
        if (response.data.res_status_code === "0") {
          this.costPriceRuleList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 运费规则
      GetPostFeeRule().then(response => {
        if (response.data.res_status_code === "0") {
          this.postFeeRuleList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 结算账单模板
      GetBaseDataByCodetype({ codetype: "settlement_bill_template" }).then(
        response => {
          if (response.data.res_status_code === "0") {
            this.billTemplateList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
      // 分润档位
      GetBaseDataByCodetype({ codetype: "share_profit_level" }).then(
        response => {
          if (response.data.res_status_code === "0") {
            this.levelList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
      // 人工费用
      GetLaborCostPersent().then(response => {
        if (response.data.res_status_code === "0") {
          this.costPersentList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetWarehouseListIncludeAll().then(response => {
        if (response.data.res_status_code === "0") {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 币种
      GetBaseDataByCodetype({ codetype: "currency" }).then(response => {
        if (response.data.res_status_code === "0") {
          this.currencyList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 特殊规则
      GetSettlementSpecialConfig().then(response => {
        if (response.data.res_status_code === "0") {
          this.specialConfigList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 报表类型
      GetBaseDataByCodetype({ codetype: "kol_shop_report_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.reportList = response.data.res_content;
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      });
    },
    getIsDefaultSelect(list) {
      return list.filter(item => item.is_default == 1);
    },

    getIsBaseDefaultSelect(list) {
      return list.filter(item => item.order_by == 0);
    },
    // 新增
    async handleVisible() {
      this.dialogVisible = true;
      this.submitSaveLoading = false;
      this.anewSubmitSaveLoading = false;
      this.checkList = [];
      this.specialConfigList.forEach(item => {
        // 默认特殊规则全部选中
        this.checkList.push(item.field_value);
      });
      this.$nextTick(() => {
        this.myTitle =
          this.orderType == "create"
            ? `新增结算单配置`
            : this.orderType == "edit" ? `编辑结算单配置` : `复制结算单配置`;
        this.$refs.send.resetFields();
        if (this.orderType == "edit" || this.orderType == "copy") {
          this.loading = true;
          this.handleGetDetail();
        } else {
          this.formdata = {
            rate_tbl: [],
            special_tbl: [],
            discount_config_tbl: [],
            is_second_share: 0,
            currency: "CNY",
            report_type:"kol_clearing"
          };
          // 根据下拉中is_default字段给默认值
          // 运费规则
          const detaultSelect1 = this.getIsDefaultSelect(this.postFeeRuleList);
          if (detaultSelect1.length) {
            this.$set(this.formdata, "freight_rule_id", detaultSelect1[0].id);
          }
          // 结算价规则
          const detaultSelect2 = this.getIsBaseDefaultSelect(
            this.costPriceRuleList
          );
          if (detaultSelect2.length) {
            this.$set(
              this.formdata,
              "cost_price_rule",
              detaultSelect2[0].value
            );
          }
          // 结算账单模板
          const detaultSelect3 = this.getIsBaseDefaultSelect(
            this.billTemplateList
          );
          if (detaultSelect3.length) {
            this.$set(this.formdata, "bill_template", detaultSelect3[0].value);
            this.handleBillTemplateChange(detaultSelect3[0].value);
          }
        }
        this.$nextTick(() => {
          this.rowDrop();
        });
      });
    },
    // 获取详情
    async handleGetDetail() {
      GetKolShopBillByNo({ shop_no: this.shopNo }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content;
          let template = this.billTemplateList.find(
            item => item.value == this.formdata.bill_template
          );
          template = template || {};
          this.formdata.share_profit_mode = template.parent_code;
          this.$set(
            this.formdata,
            "cost_price_value",
            this.formdata.cost_price_value * 100
          );
          this.$set(
            this.formdata,
            "share_profit_proportion",
            this.formdata.share_profit_proportion * 100
          );
          this.$set(
            this.formdata,
            "rate_of_margin",
            this.formdata.rate_of_margin * 100
          );
          this.$set(
            this.formdata,
            "extra_share_rate",
            this.formdata.extra_share_rate * 100
          );
          this.formdata.special_tbl.map(item => {
            this.$set(item, "kol_share_rate", item.kol_share_rate * 100);
          });
          this.checkList = [];
          this.specialConfigList = this.formdata.special_config_tbl; // 详情会返回所有的特殊规则选项
          this.formdata.special_config_tbl.map(item => {
            if (item.choose_status === 1) {
              this.checkList.push(item.field_value);
            }
          });
          this.initTree(
            this.formdata.config_tbl,
            template,
            this.formdata.bill_template
          );
          this.loading = false;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 处理选中树数据
    getTreeCheckedKeys() {
      const treeKeys = this.$refs.tree.getCheckedKeys();
      const treeList = this.formdata.configList[0].children;
      for (let i = 0; i < treeList.length; i++) {
        for (let j = 0; j < treeKeys.length; j++) {
          if (treeList[i].field_value == treeKeys[j]) {
            treeList[i].choose_status = 1;
            break;
          } else {
            treeList[i].choose_status = 0;
          }
        }
      }
    },
    // 处理选中特殊规则
    getSpecialConfigCheckedKeys() {
      this.$set(this.formdata, "special_config_tbl", this.specialConfigList);
      for (let i = 0; i < this.formdata.special_config_tbl.length; i++) {
        if (this.checkList.length) {
          for (let j = 0; j < this.checkList.length; j++) {
            if (
              this.formdata.special_config_tbl[i].field_value ==
              this.checkList[j]
            ) {
              this.formdata.special_config_tbl[i].choose_status = 1;
              break;
            } else {
              this.formdata.special_config_tbl[i].choose_status = 0;
            }
          }
        } else {
          this.formdata.special_config_tbl[i].choose_status = 0;
        }
      }
    },
    // 保存
    handleSubmitSave() {
      this.$refs.send.validate(valid => {
        this.getTreeCheckedKeys(); // 处理选中树
        this.getSpecialConfigCheckedKeys();
        this.formdata.config_tbl = this.formdata.configList[0].children;
        const flag = this.formdata.special_tbl.some(
          item => !item.brand_name || !item.kol_share_rate
        );
        if (flag) {
          return this.$message({
            type: "error",
            message: "请填写正确的品牌编码和红人分成比例",
            duration: 5000
          });
        }
        if (valid) {
          this.submitType = "save";
          if (this.orderType == "copy") this.formdata.id = "";
          this.submitSaveLoading = true;
          this.formdata.discount_config_tbl.forEach((element, index) => {
            this.$set(element, "sort_no", index);
          });
          UpdateKolShopSettlementConfig(this.formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.submitSaveLoading = false;
              this.dialogVisible = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.$emit("getList");
            } else {
              this.submitSaveLoading = false;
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
    // 保存并重新生成结算单
    handleAnewSubmitSave() {
      this.$refs.send.validate(valid => {
        this.getTreeCheckedKeys();
        this.getSpecialConfigCheckedKeys();
        this.formdata.config_tbl = this.formdata.configList[0].children;
        const flag = this.formdata.special_tbl.some(item => !item.brand_name);
        if (flag) {
          return this.$message({
            type: "error",
            message: "请填写正确的品牌编码"
          });
        }
        if (valid) {
          this.submitType = "anewSave";
          this.$refs.FinalStatement.handleVisible();
        } else {
          return false;
        }
      });
    },
    // 新增运费规则
    handleCreatePostFeeRule() {
      this.postFeeRuleBtnLoading = false;
      this.dialogPostFeeVisible = true;
      this.$nextTick(() => {
        this.$refs["postFeeForm"].resetFields();
      });
    },
    handleAddRow(index) {
      const row = {
        warehouse_no: " ",
        first_weight_price: "",
        second_weight_price: ""
      };
      this.postFeeFormdata.rule_detail.splice(index, 0, row);
    },
    handleDeleteRow(row) {
      const index = this.postFeeFormdata.rule_detail.indexOf(row);
      if (index !== -1) {
        this.postFeeFormdata.rule_detail.splice(index, 1);
      }
    },
    // 新增运费规则保存
    handleSubmitPostFeeRule() {
      this.$refs.postFeeForm.validate(valid => {
        if (valid) {
          // 不能为空
          const isEmpty = this.postFeeFormdata.rule_detail.some(
            item =>
              item.warehouse_no == "" ||
              item.first_weight_price == "" ||
              item.second_weight_price == ""
          );
          if (isEmpty) {
            return this.$message({
              type: "error",
              message: "请填写完整信息"
            });
          }
          this.postFeeRuleBtnLoading = true;
          InsertPostFeeRule(this.postFeeFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.postFeeRuleBtnLoading = false;
              this.dialogPostFeeVisible = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.getInfo();
            } else {
              this.postFeeRuleBtnLoading = false;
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
    // 新增人工费用
    handleCreateCostPersent() {
      this.costPersentBtnLoading = false;
      this.dialogCostPersentVisible = true;
      this.$nextTick(() => {
        this.$refs["costPersentForm"].resetFields();
      });
    },
    // 新增人工费用保存
    handleSubmitCostPersent() {
      this.$refs.costPersentForm.validate(valid => {
        if (valid) {
          this.costPersentBtnLoading = true;
          InsertLaborCostPersent(this.costPersentFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.costPersentBtnLoading = false;
              this.dialogCostPersentVisible = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.getInfo();
            } else {
              this.costPersentBtnLoading = false;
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
    // 店铺下拉change
    handleShopChange(shop_no) {
      this.shopList.forEach(element => {
        if(shop_no==element.shop_no){
          this.$set(this.formdata,'shop_name',element.shop_name)
        }
      });
     if (this.orderType == "create") this.handleGetShareProfit(shop_no);
     if (this.orderType=="copy"){
      this.formdata.rate_tbl.forEach(element => {
            this.$set(element,'ip_name',this.formdata.shop_name)
            this.$set(element,'shop_no',this.formdata.shop_no)
          });
     }
    },
    // 结算账单模板change
    // constant_ratio - 固定比例
    // step_template- 阶梯分润比
    async handleBillTemplateChange(val) {
      const template = this.billTemplateList.find(item => item.value == this.formdata.bill_template);
      const children = await this.handleGetTemplateConfig(this.formdata.bill_template,this.formdata.report_type);
      this.initTree(children, template, this.formdata.bill_template);
      this.formdata.share_profit_mode = template.parent_code;
      this.billTemplateName = template.name;
      console.log(template.value)
      // 如果是阶梯类型，查询分润配置
      if (template.value == "step_template") {
        if (!this.formdata.shop_no) return;
        await this.handleGetShareProfit(this.formdata.shop_no);
      }
    },
    initTree(children, template, val) {
      const checkArr = [];
      this.initTreeData(children, template, val);
      if(children){
      children.forEach(item => {
        if (item.choose_status) {
          checkArr.push(item.field_value);
        }
      });
      this.setCheckedKeys(checkArr);
      this.$forceUpdate();
      }
    },
    // 初始化treedata 并且选中
    async initTreeData(children, template, val) {
      this.formdata.configList = [
        {
          field_value: "",
          field_name: template.name,
          children
        }
      ];
    },
    // 设置tree选中项
    setCheckedKeys(checkArr) {
      this.$refs.tree.setCheckedKeys(checkArr);
    },
    // 拖拽开始
    handleDragStart(Node, event) {
      this.currentCheckedKeys = this.$refs.tree.getCheckedKeys();
    },
    // 拖拽结束
    handleDragEnd(draggingNode, dropNode, dropType, ev) {
      this.$refs.tree.setCheckedKeys(this.currentCheckedKeys);
    },
    // 判断是否可以放置
    allowDrop(draggingNode, dropNode, type) {
      if (dropNode.data.field_value == "") {
        return type == "inner";
      } else {
        return type !== "inner";
      }
    },
    // 根据结算单模板 获取tree
    async handleGetTemplateConfig(bill_template,report_type) {
      if(bill_template && report_type){
      return await GetBillConfigTree({ bill_template, report_type}).then(res => {
        if (res.data.res_status_code == 0) {
          return res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      }
    },
    // 获取分润配置列表
    handleGetShareProfit(shop_no) {
      this.detaillistLoading = true;
      GetKolShopSettlementConfigByShopNo({ shop_no }).then(response => {
        if (response.data.res_status_code == 0) {
          this.detaillistLoading = false;
          response.data.res_content.rate_tbl.forEach(element => {
            this.$set(element,'ip_name',this.formdata.shop_name)
            this.$set(element,'shop_no',this.formdata.shop_no)
          });
          this.$set(
            this.formdata,
            "rate_tbl",
            response.data.res_content.rate_tbl
          );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 新增特殊品牌
    handleCreateSpecialBrand() {
      this.formdata.special_tbl.push({
        brand_code: "",
        brand_name: "",
        kol_share_rate: ""
      });
    },
    // 删除特殊品牌
    handleDelSpecialRow(row) {
      const index = this.formdata.special_tbl.indexOf(row);
      if (index !== -1) {
        this.formdata.special_tbl.splice(index, 1);
      }
    },
    // 特殊品牌根据编码查名字
    async handleSpecialBlur(row) {
      const index = this.formdata.special_tbl.indexOf(row);
      const data = await this.getBrandnmaeFromBrandcode(row.brand_code);
      if (!data) {
        this.$set(this.formdata.special_tbl[index], "brand_name", "");
        return this.$message({
          type: "error",
          message: "请输入正确的品牌编码"
        });
      }
      this.$set(
        this.formdata.special_tbl[index],
        "brand_name",
        data.brand_name
      );
    },
    // 获取品牌名
    async getBrandnmaeFromBrandcode(brand_code) {
      return await GetBrandById({ brand_code }).then(res => {
        if (res.data.res_status_code == 0) {
          return res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    barandDebounce: _.debounce(async function(brand_name) {
      this.brandloading = true;
      await GetBrandList({ brand_name, is_use: true }).then(response => {
        if (response.data.res_status_code == 0) {
          this.brandloading = false;
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }, 500),
    // 品牌下拉
    async brandRemoteMethod(brand_name) {
      if (brand_name === "") return (this.brandList = []);
      await this.barandDebounce(brand_name);
    },
    // 新增优惠机制
    handleCreateDiscountBrand() {
      this.formdata.discount_config_tbl.push({ isAdd: true });
    },
    chooseBrand(item, index) {
      this.brandList.forEach(element => {
        if (element.brand_code == item.brand_code) {
          this.$set(
            this.formdata.discount_config_tbl[index],
            "brand_name",
            element.brand_name
          );
          this.$set(this.formdata.discount_config_tbl[index], "isAdd", false);
        }
      });
    },
    handleDelDiscountRow(i) {
      let list = [];
      this.formdata.discount_config_tbl.forEach((element, index) => {
        if (index !== i) {
          list.push(element);
        }
      });
      this.$set(this.formdata, "discount_config_tbl", list);
    },
    rowDrop() {
      const el = document.querySelectorAll(
        ".droptable>.el-table__body-wrapper > table > tbody"
      )[0];
      this.sortable = Sortable.create(el, {
        ghostClass: "sortable-ghost", // Class name for the drop placeholder,
        handle: ".el_drag_cell",
        setData: function(dataTransfer) {
          dataTransfer.setData("Text", "");
        },
        onEnd: evt => {
          let discountList = [];
          discountList = JSON.parse(
            JSON.stringify(this.formdata.discount_config_tbl)
          );
          const targetRow = discountList.splice(evt.oldIndex, 1)[0];
          discountList.splice(evt.newIndex, 0, targetRow);
          this.$set(this.formdata, "discount_config_tbl", []);
          this.$forceUpdate();
          setTimeout(() => {
            this.$set(this.formdata, "discount_config_tbl", discountList);
            this.$forceUpdate();
          }, 50);
        }
      });
    },

    cellName({ row, column, rowIndex, columnIndex }) {
      if (column.property == "drag") {
        return "el_drag_cell";
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.send-wrapper {
  height: calc(100vh - 200px);
  overflow: scroll;
  padding: 0 5px;
}
/deep/.myselect-group .el-input--suffix .el-input__inner {
  border-top-right-radius: 0 !important;
  border-bottom-right-radius: 0 !important;
}
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
.sortable-ghost {
  opacity: 0.8;
  color: #fff !important;
  background-color: #42b983 !important;
}
</style>
