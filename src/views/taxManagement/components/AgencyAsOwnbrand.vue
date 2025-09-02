<template>
    <div>
        <div class="filter-container">
          <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-select
            v-trim v-model="listQuery.brand_code"
            clearable
            filterable
            placeholder="品牌"
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in brand_list"
              :key="'brand_'+item.brand_code"
              :label="item.brand_name"
              :value="item.brand_code"
            ></el-option>
          </el-select>
          <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-checkbox label='只显示维护价格' v-trim v-model='listQuery.have_price' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='有库存' v-trim v-model='listQuery.have_stock' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='成本价为0' v-trim v-model='listQuery.cost_is_zero' true-label='1' false-label='0'></el-checkbox>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <!-- <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
          </el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button> -->
        </div>
        <el-alert style="margin:0 0 5px 0;" title="PS：勾选“只显示维护价格”选项，只显示人工录入的价格，不显示系统按照系数计算的价格" type="success" effect="dark"></el-alert>
        <el-alert style="margin:0 0 5px 0;" title="2019.6.5变更：总代商品价格增加海外仓和国内仓价格，对于在无锡和保税仓两个渠道发货的商品，可维护不同的价格" type="success" effect="dark"></el-alert>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row  @sort-change="sortChange" style="width: 100%;" :height="height-80" header-cell-class-name="headerstyle" @cell-click="celledit" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" :cell-class-name="addclass">
          <template v-for="(item,index) in field_conf.field_list">
            <el-table-column :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :fixed="item.freeze_type==''?false:item.freeze_type">
              <template slot-scope="scope">
                <!-- item.field_code就是表头，根据表头判断显示内容 -->
                <div v-if="item.field_code=='warehouse_no'">
                  <span v-if="scope.row[item.field_code].value == 'GN'">国内仓</span>
                  <span v-else>海外仓</span>
                </div>
                <div v-else-if="item.field_code=='goods_no' || item.field_code=='goods_name' || item.field_code=='currency_code'">
                  <span>{{ scope.row[item.field_code].value }}</span>
                </div>
                <div v-else-if="item.field_code=='oversea_purchase_price'">
                  <span>{{ scope.row[scope.column.property].value }}</span>
                  <el-tag type="success" v-if="scope.row.currency_code">{{scope.row.currency_code.value}}</el-tag>
                </div>
                <!-- 平台价格(RMB) -->
                <div v-else-if="item.field_code == 'supply_kaola_price' || item.field_code == 'supply_tmall_price' || item.field_code == 'supply_jingdong_price' || item.field_code == 'supply_other_price'">
                  <div>
                    <el-link type="primary" @click="handleHandoverToPlatform(scope.row.warehouse_no.value, scope.row.goods_no.value)">{{ scope.row[scope.column.property].value }}</el-link>
                    <el-tag type="success" v-if="scope.row[scope.column.property].currency_code">{{scope.row[scope.column.property].currency_code}}</el-tag>
                  </div>
                </div>
                <div v-else-if="item.field_code == 'supply_tmall_profit_ratio' || item.field_code == 'supply_kaola_profit_ratio' || item.field_code == 'supply_jingdong_profit_ratio' || item.field_code == 'supply_other_profit_ratio'">
                   <!-- 如果是利率 利率是在平台费用结构里，表头是平台+利率名 -->
                    {{Math.floor(scope.row[scope.column.property].value * 10000) / 100}}%
                </div>
                <div v-else>
                  <el-input v-if="scope.row[scope.column.property].edit"
                    :ref="item.field_code"
                    v-trim v-model="scope.row[scope.column.property].value"
                    style="width: 100%"
                    @keyup.enter.native="handleBlur(scope.row, scope.row[scope.column.property].value, item.field_code)"
                    @blur="handleBlur(scope.row, scope.row[scope.column.property].value, item.field_code)">
                  </el-input>
                  <span type="primary" v-else>{{ scope.row[scope.column.property].value }}</span>
                  <el-tag type="success" v-if="scope.row[scope.column.property].currency_code">{{scope.row[scope.column.property].currency_code}}</el-tag>
                </div>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <HeaderContextmenu ref="headerMenu" :offsetY="20" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <el-dialog :title="dialogTableTitle+'算法'" :visible.sync="dialogTableVisible" :append-to-body="true" width="70%">
          <el-row :gutter="20">
            <el-col :span="6" class="bold">
              商品编码:{{activeTableRow.goods_no}}
            </el-col>
            <el-col :span="12" class="bold">
              商品名:{{activeTableRow.goods_name}}
            </el-col>
            <el-col :span="6" class="bold">
              仓库:{{activeTableRow.warehouse_name}}
            </el-col>
          </el-row>
          <el-table :data="priceDetailList" border fit stripe highlight-current-row style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
            <el-table-column label='状态' sortable="custom" width="90" align="center">
              <template slot-scope="scope">
                  <el-tag v-if="scope.row.active" type="success" size="mini">启用中</el-tag>
              </template>
            </el-table-column>
            <el-table-column label='算法' sortable="custom" width="90" prop='price_calc_level' align="left">
              <template slot-scope="scope">
                  <span :style="{color:(scope.row.highlight?'red':'#000'),fontWeight:(scope.row.highlight?'bold':'unset')}">{{scope.row.price_calc_level_name}}</span>
              </template>
            </el-table-column>
            <el-table-column label='价格' sortable="custom" width="90" prop='priceValue' align="right">
              <template slot-scope="scope">
                  <span :style="{color:(scope.row.highlight?'red':'#000'),fontWeight:(scope.row.highlight?'bold':'unset')}">{{ scope.row.priceValue}}</span>
              </template>
            </el-table-column>
            <el-table-column label='算法公式' sortable="custom" prop='price_calc_memo' align="left">
              <template slot-scope="scope">
                  <span :style="{color:(scope.row.highlight?'red':'#000'),fontWeight:(scope.row.highlight?'bold':'unset')}">{{ scope.row.price_calc_memo}}</span>
              </template>
            </el-table-column>
            <el-table-column label='修改时间' sortable="custom" prop='update_time' align="left" :formatter="parseTime">
            </el-table-column>
          </el-table>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisible = false">我知道了</el-button>
            </div>
        </el-dialog>
        <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true">
          <el-form ref="send" label-position="left" label-width="180px">
            <el-form-item label="下载模板">
              <a target="view_window" :href="exampleFile">
                <i class="el-icon-document"></i>下载模板</a>
            </el-form-item>
            <el-form-item label="上传文件">
              <UploadFile :files="file_url" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogUploadVisible = false">取消</el-button>
            <el-button type="primary" @click="submitFile()">确认</el-button>
          </div>
        </el-dialog>
        <el-dialog title="价格修改" :visible.sync="dialogEditPriceVisible" :append-to-body="true" width="500px">
          <el-form ref="editPrice" :model="editPriceFormdata" :rules="editPriceFormRules" label-position="right" label-width="60px">
            <el-form-item label="价格" prop="price">
              <el-input-number placeholder='价格' :min="0" v-trim v-model='editPriceFormdata.price' clearable filterable style="width: 100%;"  />
            </el-form-item>
            <el-form-item label="币种" prop="currency_code">
              <el-select v-trim v-model="editPriceFormdata.currency_code" placeholder="币种" style="width: 100%">
                <el-option v-for="item in currency_list" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogEditPriceVisible = false">取消</el-button>
            <el-button type="primary" @click="submitEditPrice()">确认</el-button>
          </div>
        </el-dialog>
    </div>
</template>
<script>
import { GetBaseDataByCodetype, GetBrandList } from "@/api/common";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import {
  GetPLListByCondition,
  GetPriceForAllLevel,
  GetProductPriceColumns,
  ChangeFixPrice,
  CommodityPriceInsideImport,
  SaveProductPrice
} from "@/api/taxManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import _ from "lodash";
export default {
  name: "InteriorGoodsPriceAsStore",
  components: { Pagination, Contextmenu, UploadFile, HeaderContextmenu },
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
      columIndex: 6, // 固定列的index
      listLoading: true, //加载loading
      exampleFile: process.env.BASE_Download_API + "Templates/product_price.xlsx",
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        have_stock: "1",
        have_price: "1"
      }, //搜索条件
      list: [],
      field_conf: {},
      activeTableRow: {},
      warehouseList: [
        { label: "全部", value: "" },
        { label: "海外仓", value: "HW" },
        { label: "国内仓", value: "GN" },
      ],
      levelList: {
        "10": "价格表固定值",
        "20": "价格表系数",
        "30": "旺店通固定值",
        "40": "品牌别系数",
        "50": "仓库别系数",
        "60": "全局系数"
      },
      dialogTableVisible: false,
      dialogTableTitle: "",
      dialogEditVisible: false,
      dialogUploadVisible: false,
      dialogEditPriceVisible: false, // 价格修改(有汇率)
      priceDetailList: [],
      formdata: {},
      rules: {},
      editPriceFormdata: {},
      editPriceFormRules: {
        price: [
          { required: true, message: '请输入价格', trigger: 'blur' }
        ],
        currency_code: [
          { required: true, message: '请选择币种', trigger: 'change' }
        ]
      },
      priceColumns: [], // 表头信息
      currency_list: [],
      file_url: '',
      brand_list: [],
      table_heade_list: ["market_price","retail_price","sales_c_a_price","sales_c_s_price","tmall_price","sales_t_a_price","sales_t_s_price","cost_price","settlement_price", "wholesale_price","bonded_delivered_price","supply_kaola","supply_kaola_price","supply_tmall","supply_tmall_price","supply_jingdong","supply_jingdong_price","supply_other","supply_other_price","hk_delivered_price","internal_price","proxy_price","proxy_tax_price","special_price","special_proxy_price","vip_proxy_price"], // 固定表头顺序
      // [
      //   { field: "market_price", index: 1, value: "市场价" },
      //   { field: "retail_price", index: 2, value: "零售价" },
      //   { field: "sales_c_a_price", index: 3, value: "C店A级价格" },
      //   { field: "sales_c_s_price", index: 4, value: "C店S级价格" },
      //   { field: "tmall_price", index: 5, value: "天猫价" },
      //   { field: "sales_t_a_price", index: 6, value: "天猫A级价格" },
      //   { field: "sales_t_s_price", index: 7, value: "天猫S级价格" },
      //   { field: "cost_price", index: 8, value: "成本价" },
      //   { field: "settlement_price", index: 9, value: "结算价" },
      //   { field: "wholesale_price", index: 10, value: "批发价" },
      //   { field: "bonded_delivered_price", index: 11, value: "保税交货价" },
      //   { field: "hk_delivered_price", index: 12, value: "香港交货价" },
      //   { field: "internal_price", index: 13, value: "内购价" },
      //   { field: "proxy_price", index: 14, value: "代发价" },
      //   { field: "proxy_tax_price", index: 15, value: "代发含税价" },
      //   { field: "special_price", index: 16, value: "特别价" },
      //   { field: "special_proxy_price", index: 17, value: "特代发价" },
      //   { field: "vip_proxy_price", index: 18, value: "大代发价" },
      // ]
      beforePrice: null,
      afterPrice: null
    };
  },
  async created() {
    // 获取信息
    await this.getInfo();
    await this.getList();
  },
  filters: {
    filterFixed(item, i) {
      return item.toFixed(4)
    }
  },
  methods: {
    // 获取列表
    async getList() {
      this.listLoading = true;
      await GetPLListByCondition(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.initFormatData(this.list);
          this.total = response.data.res_content.total_count;
          this.field_conf = response.data.res_content.field_conf;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    async getInfo() {
      GetBrandList({brand_type: "D"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 获取表头
      await GetProductPriceColumns().then(response => {
        if (response.data.res_status_code == 0) {
          this.priceColumns = response.data.res_content;
          this.priceColumns.sort((prev, next)=>{
            return this.table_heade_list.indexOf(prev.value)-this.table_heade_list.indexOf(next.value);
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
      GetBaseDataByCodetype({ codetype: "currency" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currency_list = response.data.res_content;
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
    addclass(row) {
      if(row.column.property === 'supply_kaola_profit_ratio' || row.column.property === 'supply_kaola_price') {
        return 'addcss1'
      }else if(row.column.property === 'supply_tmall_profit_ratio' || row.column.property === 'supply_tmall_price') {
        return 'addcss2'
      }else if(row.column.property === 'supply_jingdong_profit_ratio' || row.column.property === 'supply_jingdong_price') {
        return 'addcss3'
      }else if(row.column.property === 'supply_other_profit_ratio' || row.column.property === 'supply_other_price') {
        return 'addcss4'
      }
    },
    parseTime(row, column) {
      if (column.property == "min_stockin_time")
        return parseTime(row.min_stockin_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    renderHeader(h, { column, $index }, index) {
      $index = $index - this.columIndex;
      return h("span", {}, [
        h("span", {}, this.priceColumns[$index].name),
        h(
          "el-tooltip",
          {
            props: {
              placement: "top-start",
              effect: "dark",
              content: this.priceColumns[$index].memo
            }
          },
          [h("i", { class: "el-icon-info" }, "")]
        )
      ]);
    },
    // 单独处理，价格不能修改的状态
    initFormatData(data) {
      data.forEach(item => {
        for(let key in item) {
          if(key === 'bonded_delivered_price' || key === 'hk_delivered_price') {
            if(item["warehouse_no"] == "GN") {
              item[key] = {
                value: item[key],
                edit: false,
                canEdit: false
              }
            }else {
              item[key] = {
                value: item[key],
                edit: false,
                canEdit: true
              }
            }
          }else if(key === 'sales_c_s_price') {
            if(item["is_exclusive_agency"] == "Y") {
              item[key] = {
                value: item[key],
                edit: false,
                canEdit: false
              }
            }else {
              item[key] = {
                value: item[key],
                edit: false,
                canEdit: true
              }
            }
          }else if (key === 'oversea_price' || key === 'oversea_purchase_price'){
            item[key] = {
              value: item[key].toFixed(4),
              edit: false,
              canEdit: true
            }
          }else if(key === 'market_price' || key==='retail_price' || key==='bonded_delivered_price' || key==='hk_delivered_price' || key === 'supply_kaola_price' || key === 'supply_tmall_price' || key === 'supply_jingdong_price' || key === 'supply_other_price') { // 市场价/零售价/保税交货价/香港交货价/考拉(RMB)/天猫(RMB)/京东(RMB)/其他平台(RMB)价格不能修改
            item[key] = {
              value: item[key],
              edit: false,
              canEdit: false
            }
          }else if(item[key] !== null && typeof item[key] === 'object' && item[key].can_edit) { // 如果有外币情况 数据是一个对象 里边会有can_edit字段来判断是不是外币
            let obj = {
              value: item[key],
              edit: false,
              canEdit: true
            }
            item[key].edit = false;
            item[key].canEdit = true;
            item[key].value = item[key].price;
          }else {
            item[key] = {
              value: item[key],
              edit: false,
              canEdit: true
            }
          }
        }
      })
    },
    // 可修改价格点击
    celledit(row, column, cell, event) {
      if(row[column.property] && row[column.property].canEdit){
        // 如果是有汇率价格
        if(row[column.property].can_edit) {
          this.$set(this.editPriceFormdata, 'goods_no', row.goods_no.value);
          this.$set(this.editPriceFormdata, 'warehouse_no', row.warehouse_no.value);
          this.$set(this.editPriceFormdata, 'price_type', column.property);
          this.$set(this.editPriceFormdata, 'currency_code', row[column.property].currency_code);
          this.$set(this.editPriceFormdata, 'price', row[column.property].price);
          // this.dialogEditPriceVisible = true;
        }else { // 单品价格修改
          // todo 因需求原因此段断码跳过，后续需要放开
          return
          row[column.property].edit = true;
          this.beforePrice = row[column.property].value;
          setTimeout(() => {
            if(this.$refs[column.property] instanceof Array) {
              this.$refs[column.property].forEach(item => {
                item.focus();
              })
            }else {
              if(this.$refs[column.property]) this.$refs[column.property].focus();
            }
          }, 20)
        }
      }
    },
    // 无汇率商品修改价格
    handleBlur(row, price, price_type) {
      for(let key in row) {
        row[key].edit = false
      }
      this.afterPrice = price;
      let $price = parseFloat(price);
      let formdata = {
        "price": $price?$price:0,
        "goods_no": row.goods_no.value,
        "warehouse_no": row.warehouse_no.value,
        "price_level":10,
        "price_type": price_type
      }
      // if(price_type == "sales_c_a_price") {
      //   if(row.is_exclusive_agency.value == "Y") formdata.sales_c_s_price = price;
      // }

      if(this.beforePrice == this.afterPrice) return false;
      SaveProductPrice(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.$set(row[price_type], 'value', $price);
          // this.getList();
        } else {
          this.$set(row[price_type], 'value', this.beforePrice);
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    handleHandoverToPlatform(warehouse_no, goods_no) {
      let query = {tabName: 'PlatformPrice', warehouse_no, goods_no};
      this.$emit('handleHandoverToPlatform', query);
    },
    handleExport() { // 导出
      GetProductPricePageList({ ...this.listQuery, export_excel: 1 }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleImport() { // 导入
      this.dialogUploadVisible = true;
      this.file_url = ""
    },
    changeFile(i) {
      this.file_url = i;
    },
    submitFile() {
      CommodityPriceInsideImport({ filePath: this.file_url }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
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
    // 修改商品提交(有汇率)
    submitEditPrice() {
      this.$refs["editPrice"].validate(valid => {
        if(valid) {
          // 如果价格为0，币种设为空
          if(this.editPriceFormdata.price == 0) this.editPriceFormdata.currency_code = '';
          SaveProductPrice(this.editPriceFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogEditPriceVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
  }
};
// 1，国内仓“保税交货价”、“香港交货价”这两个栏位不可编辑，固定设置为0。 warehouse_no GN HW
// 2，总代商品品牌为独家代理品牌（品牌表is_exclusive_agency=Y）时，“C店S级价格”不可编辑；并且用户修改“C店A级价格”时，自动设置“C店S级价格”= “C店A级价格。
</script>
<style lang="scss" scoped>
.badge {
  width: 1px;
  height: 0px;
  position: absolute;
  border-right: 25px solid #f2f2f200;
  left: 0;
  top: 0;
  font-size: 12px;
}
.badge::after {
  position: absolute;
  left: 0;
  top: 0;
  margin-top: -27px;
  color: white;
}
.badge10 {
  border-top: 25px solid #acd0ce;
}
.badge10::after {
  content: "价";
}
.badge20 {
  border-top: 25px solid #4d939f;
}
.badge20::after {
  content: "价";
}
.badge30 {
  border-top: 25px solid #866aee;
}
.badge30::after {
  content: "旺";
}
.badge40 {
  border-top: 25px solid #c44343;
}
.badge40::after {
  content: "品";
}
.badge50 {
  border-top: 25px solid #c48843;
}
.badge50::after {
  content: "仓";
}
.badge60 {
  border-top: 25px solid #437fc4;
}
.badge60::after {
  content: "全";
}
.price i {
  margin: 0 5px 0 0;
}
.price:hover {
  color: #4d939f;
}
/deep/.addcss1 {
  background: #DCDDD8 !important;
}
/deep/.addcss2 {
  background: #D2D6D5 !important;
}
/deep/.addcss3 {
  background: #ADC4C9 !important;
}
/deep/.addcss4 {
  background: #95B2B7 !important;
}
</style>

