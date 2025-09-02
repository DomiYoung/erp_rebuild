<template>
  <div>
    <div class="filter-container">
      <el-form :inline="true" label-position="left" :model="listQuery" label-width="80px" class="demo-ruleForm">
        <el-form-item label='商品编码:' prop='goods_no' class="set-margin">
          <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </el-form-item>
        <el-form-item label='店铺:' prop='shop_no' class="set-margin" label-width="50px">
          <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='请选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='仓库:' prop='shop_no' class="set-margin" label-width="50px">
          <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='请选择仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='状态:' prop='shop_no' class="set-margin" label-width="50px">
          <el-select v-trim v-model='listQuery.state' clearable filterable placeholder='请选择状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in state_list" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='生效时间范围:' prop='effect_time' label-width="110px" class="set-margin">
          <el-date-picker v-trim v-model="listQuery.effect_time" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="生效时间始" end-placeholder="生效时间止"> </el-date-picker>
        </el-form-item>
        <el-form-item label='失效时间范围:' prop='invalid_time' label-width="110px" class="set-margin">
          <el-date-picker v-trim v-model="listQuery.invalid_time" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="失效时间始" end-placeholder="失效时间止"> </el-date-picker>
        </el-form-item>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-time" :disabled="multipleSelection.length>0?false:true" @click="handleDelay">批量延期</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleExport">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleDownload" icon="el-icon-download">
          导出</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
          <svg-icon style="margin:0 10px 0 0" icon-class="calculate" />毛利分润预算
        </el-button>  
      </el-form>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" @selection-change="handleSelectionChange" :height="height" header-cell-class-name="headerstyle">
      <el-table-column type="selection" width="35">
      </el-table-column>
      <el-table-column label='店铺名称' prop='shop_name' align="left" width="230">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库名称' prop='warehouse_name' align="left" width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品编码' prop='goods_no' align="left" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' prop='goods_name' align="left" min-width="230">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='开始时间' sortable="custom" prop='start_time' align="center" width="100">
        <template slot-scope="scope">
          <span>{{parseTime(scope.row.start_time, '{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column label='结束时间' sortable="custom" prop='end_time' align="center" width="100">
        <template slot-scope="scope">
          <span>{{parseTime(scope.row.end_time, '{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column label='时间类型' sortable="custom" prop='state' align="center" width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.time_type==0">交易时间</span>
          <span v-if="scope.row.time_type==1">到账时间</span>
        </template>
      </el-table-column>
      <el-table-column label='结算成本价' sortable="custom" prop='settlement_cost_price' align="right" width="100">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.settlement_cost_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='月度旺店通成本' sortable="custom" prop='cost_price' align="right" width="150">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.cost_price) }}</span>
          <span v-if="scope.row.cost_month !=='0001-01-01T00:00:00'">({{parseTime(scope.row.cost_month, '{y}-{m}-{d}')}})</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' sortable="custom" prop='state' align="center" width="100">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.state=='1'">未生效</el-tag>
          <el-tag type='success' v-if="scope.row.state=='2'">生效中</el-tag>
          <el-tag type='danger' v-if="scope.row.state=='3'">已失效</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='创建人' prop='create_user_name' align="left" width="130">
        <template slot-scope="scope">
          <div>{{ scope.row.create_user }}</div>
          <div>{{parseTime(scope.row.create_time)}}</div>
        </template>
      </el-table-column>
      <el-table-column label='修改人' prop='update_user_name' align="left" width="130">
        <template slot-scope="scope">
          <div>{{ scope.row.update_user }}</div>
          <div>{{parseTime(scope.row.update_time)}}</div>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%" :close-on-click-modal="false">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="8">
            <el-form-item label='店铺' prop='shop_no'>
              <el-select v-trim v-model='formdata.shop_no' :multiple="type=='create'?true:false" clearable filterable placeholder='店铺' style="width: 100%;" class="filter-item">
                <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='仓库' prop='warehouse_no'>
              <el-select v-trim v-model='formdata.warehouse_no' :multiple="type=='create'?true:false" clearable filterable placeholder='仓库' style="width: 100%;" class="filter-item">
                <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='商品' prop='goods_no'>
              <el-select v-trim v-model='formdata.goods_no' clearable remote filterable placeholder="请输入商品名称或编码" :remote-method="remoteMethod" style="width: 100%;" class="filter-item">
                <el-option v-for="item in goods_list" :key="item.goods_no" :label="item.goods_name" :value="item.goods_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='生效时间' prop='effect_time'>
              <el-date-picker v-trim v-model="formdata.effect_time" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 100%;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="生效时间始" end-placeholder="生效时间止"> </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='时间类型' prop='time_type'>
              <el-select v-trim v-model='formdata.time_type' clearable filterable placeholder="请选择时间类型" style="width: 100%;" class="filter-item">
                <el-option v-for="item in time_type_list" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='成本价' prop='settlement_cost_price'>
              <el-input placeholder='成本价' v-trim v-model='formdata.settlement_cost_price' clearable filterable style="width: 100%;" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <!-- 导入模态框 -->
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true" width="800px">
      <el-form ref="sendUpload" :rules="uploadrules" :model="formdata1" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile :files="formdata1.file_path" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile">确认</el-button>
      </div>
    </el-dialog>
    <!-- delay -->
    <el-dialog title="批量延期" :visible.sync="dialogDelayVisible" :append-to-body="true" width="800px">
      <el-form ref="delayForm" :rules="delayrules" :model="formdata2" label-position="left" label-width="180px">
        <el-form-item label="延期至" prop='end_time'>
          <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="formdata2.end_time" type="date" placeholder="选择日期">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDelayVisible = false">取消</el-button>
        <el-button type="primary" @click="submitDelay">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="'毛利分润预算'" :visible.sync="dialogBudgetVisible" :append-to-body="true" width="90%">
      <div class="filter-container">
        <el-date-picker class="filter-item" v-trim v-model="datetime" type="month" format="yyyy-MM" value-format="yyyy-MM"  placeholder="选择月">
        </el-date-picker>
        <el-select v-trim v-model='shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item">
          <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
          </el-option>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="getBudget">搜索</el-button>
      </div>
      <el-table v-loading="listLoading1" element-loading-text="数据加载中，请稍后" :key="2" ref="table" :data="detaillist" border fit stripe highlight-current-rowstyle="width: 100%;" :height="500" header-cell-class-name="headerstyle">
        <el-table-column label='订单号' width="120" sortable="custom" prop='trade_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.trade_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='店铺' width="130" sortable="custom" prop='shop_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='仓库名称' width="130" sortable="custom" prop='warehouse_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品编码' width="100" sortable="custom" prop='good_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.good_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品名称' sortable="custom" prop='good_name' align="left">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.brand_name" type="primary" size="mini">{{ scope.row.brand_name}}</el-tag>
            <span>{{ scope.row.good_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='实发数量' width="100" sortable="custom" prop='good_actual_num' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.good_actual_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='修改状态' width="100" sortable="custom" prop='cost_price_modification_status' align="center">
          <template slot-scope="scope">
            <el-tag type='primary' v-if="scope.row.cost_price_modification_status=='0'">未修改</el-tag>
            <el-tag type='success' v-if="scope.row.cost_price_modification_status=='1'">已修改</el-tag>
          </template>
        </el-table-column>
        <el-table-column label='成本价' width="80" sortable="custom" prop='good_cost' align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.good_cost)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='价格' width="80" sortable="custom" prop='good_price' align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.good_price)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='成本价税费' width="100" sortable="custom" prop='trade_tax_cost_price' align="left">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.trade_tax_cost_price)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='毛利率' width="80" sortable="custom" prop='gross_profit_rate' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.gross_profit_rate.toFixed(2)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='分润' width="70" sortable="custom" prop='sharing_rate' align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.sharing_rate)}}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogBudgetVisible = false">关闭</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitSure()">确认毛利分润重算</el-button>
      </div>   
    </el-dialog>   
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetShopList,
  GetWarehouseList,
  GetProductInfoByCondition,
  GetShopByUser
} from "@/api/common";
import {
  GetShopListIncludeAll,
  GetCostPriceRuleSettingPageList,
  EditCostPriceRuleSetting,
  DeleteCostPriceRuleSettingById,
  ImportCostPriceRuleSetting,
  EditCostPriceEndTime,ExportGetCostPriceRuleSetting,
  GetWarehouseListIncludeAll
} from "@/api/cstore";
import { CommodityBudget, SettlementDetailsRecalculation } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "GoodsCostList",
  components: { Pagination, Contextmenu, UploadFile },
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      dialogUploadVisible: false,
      dialogDelayVisible: false,
      dialogBudgetVisible:false,
      listLoading1:false,
      btnLoading:false,
      shopList:[],
      datetime: parseTime(new Date(new Date().getFullYear(), new Date().getMonth()-1, 1),"{y}-{m}"),
      shop_no: "",
      detaillist:[],
      exampleFile:
        process.env.BASE_Download_API +
        "Templates/cost_price_rule_setting_for_cd_import.xlsx", // 下载模板地址
      formdata: {
        effect_time: []
      },
      rules: {
        shop_no: [{ required: true, message: "请选择店铺", trigger: "change" }],
        warehouse_no: [
          { required: true, message: "请选择仓库", trigger: "change" }
        ],
        goods_no: [
          { required: true, message: "请选择商品", trigger: "change" }
        ],
        effect_time: [
          { required: true, message: "请填写失效时间", trigger: "blur" }
        ],
        settlement_cost_price: [
          { required: true, message: "请填写成本价", trigger: "blur" }
        ],
        time_type: [
          { required: true, message: "请选择时间类型", trigger: "change" }
        ]
      },
      delayrules: {
        end_time: [{ required: true, message: "请选择时间", trigger: "change" }]
      },

      shop_list: [],
      warehouse_list: [],
      state_list: [
        { label: "未生效", value: "1" },
        { label: "生效中", value: "2" },
        { label: "已失效", value: "3" }
      ],
      time_type_list: [
        { label: "交易时间", value: 0 },
        { label: "到账时间", value: 1 }
      ],
      goods_list: [],
      formdata1: {},
      formdata2: {},
      uploadrules: {},
      multipleSelection: []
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
    // 获取列表
    getList() {
      this.listLoading = true;
      if (this.listQuery.effect_time && this.listQuery.effect_time.length > 0) {
        let s = this.listQuery.effect_time[0];
        let t = this.listQuery.effect_time[1];
        this.listQuery.effect_start_time = s;
        this.listQuery.effect_end_time = t;
      } else {
        this.listQuery.effect_start_time = "";
        this.listQuery.effect_end_time = "";
      }
      if (
        this.listQuery.invalid_time &&
        this.listQuery.invalid_time.length > 0
      ) {
        let s = this.listQuery.invalid_time[0];
        let t = this.listQuery.invalid_time[1];
        this.listQuery.invalid_start_time = s;
        this.listQuery.invalid_end_time = t;
      } else {
        this.listQuery.invalid_start_time = "";
        this.listQuery.invalid_end_time = "";
      }
      GetCostPriceRuleSettingPageList(this.listQuery).then(response => {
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
    getInfo() {
      GetShopListIncludeAll().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 仓库列表
      GetWarehouseListIncludeAll().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 毛利分润预算 店铺列表
      GetShopByUser({ shop_type: "Cshop" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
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
      this.getList();
    },
    // 导入
    handleExport() {
      this.dialogUploadVisible = true;
    },
    remoteMethod(query) {
      if (query !== "") {
        GetProductInfoByCondition({ goods_name: query }).then(response => {
          if (response.data.res_status_code == 0) {
            this.goods_list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      } else {
        this.goods_list = [];
      }
    },
    changeFile(i) {
      this.formdata1.file_path = i;
    },
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, { id: 0, effect_time: [] });
      this.dialogFormVisible = true;
      this.type = "create";
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate();
      });
    },
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({ effect_time: [] }, this.activeTableRow);
      this.$set(this.formdata.effect_time, 0, this.formdata.start_time);
      this.$set(this.formdata.effect_time, 1, this.formdata.end_time);
      this.dialogFormVisible = true;
      this.type = "edit";
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate();
      });
    },
    handleDelay() {
      this.dialogDelayVisible = true;
    },
    //删除
    handleDelete() {
      this.$confirm("是否删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteCostPriceRuleSettingById(this.activeTableRow).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList();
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
            message: "已取消操作"
          });
        });
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          if (formdata.effect_time && formdata.effect_time.length > 0) {
            let s = formdata.effect_time[0];
            let t = formdata.effect_time[1];
            formdata.start_time = s;
            formdata.end_time = t;
          } else {
            formdata.start_time = "";
            formdata.end_time = "";
          }
          if (this.type == "create") {
            formdata.shop_no = formdata.shop_no.join(",");
            formdata.warehouse_no = formdata.warehouse_no.join(",");
          }
          EditCostPriceRuleSetting(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    submitDelay() {
      this.$refs["delayForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata2);
          let multipleSelection = [];
          this.multipleSelection.forEach(element => {
            multipleSelection.push(element.id);
          });
          formdata.idStr = multipleSelection.join(",");
          EditCostPriceEndTime(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogDelayVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    submitFile() {
      ImportCostPriceRuleSetting(this.formdata1).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "导入成功"
          });
          this.dialogUploadVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDownload(){
      ExportGetCostPriceRuleSetting(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 毛利分润预算
    handleOpen(){
      this.dialogBudgetVisible = true;
    },
    getBudget() {
      if (this.datetime && this.shop_no) {
        this.listLoading1 = true;
        CommodityBudget({
          shop_no: this.shop_no,
          datetime: this.datetime
        }).then(response => {
          this.listLoading1 = false;
          if (response.data.res_status_code == 0) {
            this.detaillist = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      } else {
        this.$message({
          type: "error",
          message: "请选择时间和店铺"
        });
      }
    },
    submitSure() {
      this.btnLoading = true
      SettlementDetailsRecalculation({
        shop_no: this.shop_no,
        datetime: this.datetime
      }).then(response => {
        this.btnLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "重算成功"
          });
          this.dialogBudgetVisible = false;
          this.getBudget()
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 选择事件
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime,
    amountFormat
  }
};
</script>

<style lang="scss" scoped>
.set-margin {
  margin-bottom: 0;
}
</style>