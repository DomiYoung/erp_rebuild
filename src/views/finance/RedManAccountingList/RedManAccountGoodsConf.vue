<!-- 商品配置 -->
<template>
  <div class="redMan-accountBrandConf-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="true">
        <div slot="searchHeader"  >
          <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="请选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-select v-trim v-model='listQuery.state' class="filter-item " style="width: 120px;" @keyup.enter.native="handleFilter" clearable filterable placeholder='请选择状态'>
            <el-option v-for="item in statesList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
          <el-button class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate">新增</el-button>
          <el-button class="filter-item" icon="el-icon-time" type="primary" :disabled="multipleSelection.length>0?false:true" @click="handleBatchDelay">批量延期</el-button>
          <el-button class="filter-item" icon="el-icon-minus" type="primary" :disabled="multipleSelection.length>0?false:true" @click="handleBatchDelete">批量删除</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
          <el-button class="filter-item" icon="el-icon-download" type="primary" @click="handleDownload">导出</el-button>
        </div>
        <div slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="生效时间范围" prop="effectiveDate">
                  <el-date-picker style="width: 250px;" v-trim v-model="listQuery.effectiveDate" type="daterange" unlink-panels range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd" @keyup.enter.native="handleFilter">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="失效时间范围" prop="expireDate">
                  <el-date-picker style="width: 250px;" v-trim v-model="listQuery.expireDate" type="daterange" unlink-panels range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd" @keyup.enter.native="handleFilter">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table class="tableStyle2" v-loading="listLoading" :key="tableKey" ref="table" :data="list" fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu"  style="width: 100%;" :height="height-50" @selection-change="handleSelectionChange" header-cell-class-name="headerstyle2">
      <el-table-column
        type="selection"
        width="35">
      </el-table-column>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='start_time'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{parseTime(scope.row[item.field_code], '{y}-{m}-{d}')}}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='end_time'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{parseTime(scope.row[item.field_code], '{y}-{m}-{d}')}}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='is_include_share'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row[item.field_code]=='1'">是</span>
            <span v-if="scope.row[item.field_code]=='0'">否</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='time_type'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row[item.field_code]=='0'">交易时间</span>
            <span v-if="scope.row[item.field_code]=='1'">到账时间</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='price_type'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row[item.field_code]=='01'">成本价</span>
            <span v-if="scope.row[item.field_code]=='02'">折扣</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='discount_rate'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="!scope.row[item.field_code]">/</span>
            <span v-else>{{scope.row[item.field_code]*100}}%</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='settlement_cost_price'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="!scope.row[item.field_code]">/</span>
            <span v-else>{{amountFormat(scope.row[item.field_code])}}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='cost_price'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{amountFormat(scope.row[item.field_code])}}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='create_user'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>{{scope.row[item.field_code]}}</div>
            <div>{{scope.row.create_time_yyyymmdd}}</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='update_user'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>{{scope.row[item.field_code]}}</div>
            <div>{{scope.row.update_time_yyyymmdd}}</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='state'" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <tag :scene="'success'" size="mini" v-if="scope.row.state==1">生效中</tag>
            <tag :scene="'danger'" size="mini" v-if="scope.row.state==0">未生效</tag>
            <tag :scene="'cancel'" size="mini" v-if="scope.row.state==2">已失效</tag>
          </template>
        </el-table-column>
        <el-table-column v-else :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code]}}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :offsetY="80" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 新增/编辑 -->
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogVisible" :close-on-click-modal="false" width="800px" :append-to-body="true">
      <el-form class="send-wrapper" ref="send" v-loading="loading" :rules="formRules" :model="formdata" label-position="right" label-width="100px">
        <el-row>
          <el-col :span="12" v-if="type=='create'">
            <el-form-item label="店铺" prop="createShopNo">
              <el-select v-trim v-model="formdata.createShopNo" multiple collapse-tags clearable filterable placeholder="请选择店铺" style="width:100%;">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" v-else>
            <el-form-item label="店铺" prop="shop_no">
              <el-select v-trim v-model="formdata.shop_no" clearable filterable placeholder="请选择店铺" style="width:100%;">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="仓库" prop="warehouse_no">
              <el-select v-trim v-model="formdata.warehouse_no" clearable filterable placeholder="请选择仓库" style="width:100%;">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="商品编码" prop="goods_no">
              <el-input placeholder="请输入商品编码" clearable v-trim v-model="formdata.goods_no" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="" prop="is_include_share">
              <el-checkbox v-trim v-model="formdata.is_include_share" :true-label="0" :false-label="1">不计入分成</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="时间类型" prop="time_type">
              <el-select v-trim v-model="formdata.time_type" clearable filterable placeholder="请选择时间类型" style="width:100%;">
                <el-option v-for="item in dateTypeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="生效时间" prop="dateTime">
              <el-date-picker style="width: 100%;" v-trim v-model="formdata.dateTime" type="daterange" unlink-panels range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="价格类型" prop="price_type">
              <el-select v-trim v-model="formdata.price_type" clearable filterable placeholder="请选择价格类型" @change="handlePriceTypeChange" style="width:100%;">
                <el-option v-for="item in priceTypeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" v-if="formdata.price_type=='01'">
            <el-form-item label="成本价" prop="settlement_cost_price">
              <el-input placeholder="请输入成本价" clearable type="number" v-trim v-model="formdata.settlement_cost_price" />
            </el-form-item>
          </el-col>
          <el-col :span="12" v-if="formdata.price_type=='02'">
            <el-form-item label="折扣" prop="discount_rate">
              <el-input placeholder="请输入折扣" clearable type="number" v-trim v-model="formdata.discount_rate">
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item prop="remark">
              <el-checkbox v-trim v-model="formdata.is_suite" :true-label="0" :false-label="1">以组合装结算</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="12" v-if="formdata.is_suite===0">
            <el-form-item label="组合装编码" prop="suite_no">
              <el-input v-trim v-model="formdata.suite_no" placeholder="请输入组合装编码" clearable>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="formdata.remark" placeholder="请输入备注" clearable type="textarea">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitSave" :loading="submitLoading">确定</el-button>
      </div>
    </el-dialog>
    <!-- 导入模态框 -->
    <!-- <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true" width="800px">
      <el-form ref="sendUpload" :rules="uploadrules" :model="uploadFormdata" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile :files="uploadFormdata.file_path" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile" :loading="uploadBtnLoading">确认</el-button>
      </div>
    </el-dialog> -->
    <!-- delay -->
    <el-dialog title="批量延期" :visible.sync="dialogDelayVisible" :append-to-body="true" width="500px">
      <el-form ref="delayForm" :rules="delayrules" :model="formdata2" label-position="left" label-width="100px">
        <el-form-item label="延期至" prop='Postpone'>
          <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="formdata2.Postpone" type="date" placeholder="选择日期">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDelayVisible = false">取消</el-button>
        <el-button type="primary" @click="submitDelay" :loading="delayBtnLoading">确认</el-button>
      </div>
    </el-dialog>
    <UploadTemplate ref="uploadTemplate" templateCode="celeb_goods_import" :maxFiles="1" @submitFile="submitFile" />
  </div>
</template>
<script>
import UploadTemplate from "@/components/UploadTemplate";
import {
  GetCostPriceRuleSettingPageList,
  EditCostPriceRuleSetting,
  ExportGetCostPriceRuleSetting,
  DeleteBrandConfig,
  DeleteCostPriceRuleSettingPageList,
  DelayCostPriceRuleSettingPageList,
  DeleteCostPriceRuleSettingById,
  GetWarehouseListIncludeAll,
  ImportCostPriceRuleSetting
} from "@/api/onlineCelebrity/redManAccountConf";
import { GetShopByClearingShop, GetBaseDataByCodetype, GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import UploadFile from "@/components/UploadFile";
import _ from 'lodash';
export default {
  name: "RedManAccountBillConf",
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile,UploadTemplate },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      loading: false,
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      }, //搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      statesList: [],
      type: 'create',
      exampleFile: `${process.env.BASE_Download_API}Templates/商品结算规则模板.xlsx`,
      formdata: {
        shop_no: '',
        createShopNo: [],
        brand_code: '',
        time_type: '1',
        dateTime: [],
        is_include_share: 1,
        price_type: '02',
        discount_rate: '',
        suite_no: '',
        is_suite: 0,
        remark: '',
      },
      formRules: {
        createShopNo: [{required: true, message: '请选择店铺', trigger: 'change'}],
        shop_no: [{required: true, message: '请选择店铺', trigger: 'change'}],
        goods_no: [{required: true, message: '请填写商品编码', trigger: 'blur'}],
        time_type: [{required: true, message: '请选择时间类型', trigger: 'change'}],
        dateTime: [{required: true, message: '请选择生效时间', trigger: 'change'}],
        warehouse_no: [{required: true, message: '请选择仓库', trigger: 'change'}],
        price_type: [{required: true, message: '请选择价格类型', trigger: 'change'}],
        discount_rate: [{required: true, message: '请输入折扣', trigger: 'blur'}],
        settlement_cost_price: [{required: true, message: '请输入成本价', trigger: 'blur'}],
        suite_no: [{required: true, message: '请输入组合装编码', trigger: 'blur'}],
      },
      multipleSelection: [],
      shopList: [],
      dateTypeList: [],
      priceTypeList: [],
      brandList: [],
      dialogVisible: false,
      dialogUploadVisible: false,
      uploadBtnLoading: false,
      brandloading: false,
      uploadFormdata: {},
      uploadrules: {file_path: [{required: true, message: '请上传文件', trigger: 'change'}]},
      dialogDelayVisible: false,
      delayBtnLoading: false,
      delayrules: {Postpone: [{ required: true, message: "请选择时间", trigger: "change" }]},
      formdata2: {Postpone: ''},
      warehouseList: [],
      submitLoading: false,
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
    amountFormat,
    initListQuery() {
      // 有效期
      if(this.listQuery.effectiveDate) {
        this.listQuery.effect_start_time = this.listQuery.effectiveDate[0];
        this.listQuery.effect_end_time = this.listQuery.effectiveDate[1];
      }else {
        this.listQuery.effect_start_time = '';
        this.listQuery.effect_end_time = '';
      }
      // 失效
      if(this.listQuery.expireDate) {
        this.listQuery.invalid_start_time = this.listQuery.expireDate[0];
        this.listQuery.invalid_end_time = this.listQuery.expireDate[1];
      }else {
        this.listQuery.invalid_start_time = '';
        this.listQuery.invalid_end_time = '';
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      this.initListQuery();
      GetCostPriceRuleSettingPageList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.field_conf = response.data.res_content.field_conf;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      });
    },
    getInfo() {
      GetWarehouseListIncludeAll().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopByClearingShop({ is_use: true,realizable_method: -1,is_kol_clearing:1 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 时间类型 date_clearing_type
      GetBaseDataByCodetype({ codetype: "date_clearing_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.dateTypeList = response.data.res_content;
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      });
      // 状态
      GetBaseDataByCodetype({ codetype: "effective_status" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.statesList = response.data.res_content;
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      });
      // 成本价
      GetBaseDataByCodetype({ codetype: "price_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.priceTypeList = response.data.res_content;
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      });
    },
    handlePriceTypeChange() {
      this.$set(this.formdata, 'settlement_cost_price', '');
      this.$set(this.formdata, 'discount_rate', '');
      this.$refs['send'].clearValidate();
    },
    // 新增
    handleCreate() {
      this.type = 'edit';
      this.dialogVisible = true;
      this.submitLoading = false;
      this.formdata= {
        createShopNo: [],
        brand_code: '',
        time_type: '1',
        dateTime: [],
        is_include_share: 1,
        price_type: '02',
        discount_rate: '',
      };
      this.$nextTick(() => {
        setTimeout(() => {
          this.type = 'create';
          this.$nextTick(() => {
            this.$refs['send'].clearValidate();
          })
        }, 10);
      })
    },
    handleSubmitSave() {
      this.$refs.send.validate(valid => {
        if(valid) {
          this.submitLoading = true;
          if(this.formdata.dateTime) {
            this.formdata.start_time = this.formdata.dateTime[0];
            this.formdata.end_time = this.formdata.dateTime[1];
          }else {
            this.formdata.start_time = '';
            this.formdata.end_time = '';
          }
          if(this.type=='create') {
            this.formdata.id = 0;
            this.formdata.shop_no = this.formdata.createShopNo.join();
          }
          EditCostPriceRuleSetting(this.formdata).then(res => {
            this.submitLoading = false;
            if (res.data.res_status_code == 0) {
              this.dialogVisible = false;
              this.getList();
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }else {
          this.submitLoading = false;
          return false;
        }
      })
    },
    // 编辑
    async handleEdit(row) {
      this.type = 'edit';
      this.dialogVisible = true;
      this.submitLoading = false;
      this.loading = true;
      this.formdata = _.cloneDeep(row);
      this.$set(this.formdata, 'discount_rate', this.formdata.discount_rate * 100);
      this.$set(this.formdata, 'dateTime', [this.formdata.start_time, this.formdata.end_time]);
      await this.$nextTick();
      this.loading = false;
    },
    // 批量延期
    handleBatchDelay() {
      this.delayBtnLoading = false;
      this.dialogDelayVisible = true;
      this.$nextTick(() => {
        this.$refs.delayForm.resetFields();
      })
    },
    submitDelay() {
      this.$refs["delayForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata2);
          let multipleSelection = [];
          this.multipleSelection.forEach(element => {
            multipleSelection.push(element.id);
          });
          formdata.idstr = multipleSelection.join(",");
          formdata.del_or_upt = 1;
          this.delayBtnLoading = true;
          DelayCostPriceRuleSettingPageList(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.delayBtnLoading = false;
              this.dialogDelayVisible = false;
              this.getList();
            } else {
              this.delayBtnLoading = false;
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
    // 批量删除
    handleBatchDelete() {
      this.$confirm(`确定批量删除吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        let multipleSelection = [];
        this.multipleSelection.forEach(element => {
          multipleSelection.push(element.id);
        });
        let idstr = multipleSelection.join(",");
        DeleteCostPriceRuleSettingPageList({idstr:idstr, del_or_upt: 0}).then(res=>{
          if (res.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "保存成功"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch((e) => {
        console.log(e)
        this.$message({
          type: "info",
          message: "已取消操作"
        });
      })
    },
    // 删除
    handleDelete(row) {
      this.$confirm(`确定删除吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        DeleteCostPriceRuleSettingById({id:row.id}).then(res=>{
          if (res.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "保存成功"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {
        this.$message({
          type: "info",
          message: "已取消操作"
        });
      })
    },
    // 导出
    handleDownload() {
      this.initListQuery();
      ExportGetCostPriceRuleSetting(this.listQuery).then(res => {
        if(res.data.res_status_code == 0){
           window.open(res.data.res_content.urlPath);
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
    // 导入
    handleImport() {
      // this.uploadBtnLoading = false;
      // this.dialogUploadVisible = true;
      this.uploadFormdata.file_path = "";
      this.$refs.uploadTemplate.handleOpen();
    },
    changeFile(i) {
      this.$set(this.uploadFormdata, 'file_path', i);
    },
    submitFile(path) {
      this.uploadFormdata.file_path = path;
      ImportCostPriceRuleSetting(this.uploadFormdata)
        .then(res => {
          if (res.data.res_status_code == 0) {
            if (res.data.res_message) {
              this.$message({
                type: "warning",
                message: res.data.res_message
              });
            } else {
              this.getList()
              this.$message({
                type: "success",
                message: "导入成功"
              });
            }
            this.$refs.uploadTemplate.handleClose();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading();
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading();
        });
    },
    // submitFile() {
    //   this.$refs.sendUpload.validate(valid => {
    //     if(valid) {
    //       this.uploadBtnLoading = true;
    //       ImportCostPriceRuleSetting(this.uploadFormdata).then(response => {
    //         if (response.data.res_status_code == 0) {
    //           this.$message({
    //             type: "success",
    //             message: "导入成功"
    //           });
    //           this.uploadBtnLoading = false;
    //           this.dialogUploadVisible = false;
    //           this.getList();
    //         } else {
    //           this.uploadBtnLoading = false;
    //           this.$message({
    //             type: "error",
    //             message: response.data.res_message
    //           });
    //         }
    //       });
    //     }else {
    //       return false;
    //     }
    //   })
    // },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.$set(this.listQuery, 'effectiveDate', '');
      this.$set(this.listQuery, 'expireDate', '');
      this.handleFilter();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    parseTime
  }
};
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
</style>
