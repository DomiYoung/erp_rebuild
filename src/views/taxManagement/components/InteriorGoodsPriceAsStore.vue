<template>
    <div>
        <div class="filter-container">
          <el-select v-trim v-model='listQuery.warehouse_no' filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
            </el-option>
          </el-select>
          <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-date-picker type="date" placeholder='首次入库日' v-trim v-model='listQuery.min_stockin_time_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-date-picker type="date" placeholder='首次入库日' v-trim v-model='listQuery.min_stockin_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-checkbox label='有库存' v-trim v-model='listQuery.have_stock' true-label='1' false-label='0'></el-checkbox>
          <el-checkbox label='固定成本价' v-trim v-model='listQuery.fixed_cost' true-label='1' false-label='0'></el-checkbox>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
          </el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
          <el-table-column label='仓库' sortable="custom" width="120" prop='warehouse_no' align="left">
              <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_name}}</span>
              </template>
          </el-table-column>
          <el-table-column label='品牌' sortable="custom" width="100" prop='brand_name' align="left">
              <template slot-scope="scope">
                  <span>{{ scope.row.brand_name}}</span>
              </template>
          </el-table-column>
          <el-table-column label='商品编码' sortable="custom" width="100" prop='goods_no' align="left">
              <template slot-scope="scope">
                  <span>{{ scope.row.goods_no}}</span>
              </template>
          </el-table-column>
          <el-table-column label='商品名称' sortable="custom" width="250" prop='goods_name' align="left">
              <template slot-scope="scope">
                  <span>{{ scope.row.goods_name}}</span>
              </template>
          </el-table-column>
          <el-table-column label='条形码' sortable="custom" width="100" prop='barcode' align="left">
              <template slot-scope="scope">
                  <span>{{ scope.row.barcode}}</span>
              </template>
          </el-table-column>
          <el-table-column label='月销' sortable="custom" width="80" prop='goods_count' align="right">
              <template slot-scope="scope">
                  <span>{{ scope.row.goods_count}}</span>
              </template>
          </el-table-column>
          <el-table-column label='在途库存' sortable="custom" width="100" prop='purchase_num' align="right">
              <template slot-scope="scope">
                  <span>{{ scope.row.purchase_num}}</span>
              </template>
          </el-table-column>

          <el-table-column :label="item.name" sortable="custom" width="120" :prop='item.value' align="right" :render-header="renderHeader" v-for="(item,index) in priceColumns" :key="index">
            <template slot-scope="scope">
              <div v-if="typeof scope.row[scope.column.property] !== 'object'">
                <span>{{ scope.row[scope.column.property] }}</span>
              </div>
              <div v-if="typeof scope.row[scope.column.property] == 'object'">
                <div>
                  <div v-if="scope.row[scope.column.property].hasOwnProperty('level')">
                    <div :class="'badge badge'+scope.row[scope.column.property].level" :title="levelList[scope.row[scope.column.property].level]">
                    </div>
                    <!-- 后端没有实现，暂时注释 -->
                    <!-- <span class="cp price" @click="handleOpenPriceDetail(scope.row, item.value, item.name)">
                        <i class="el-icon-view" />{{ scope.row[scope.column.property].price }}</span> -->
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label='币种' width="100" prop='currency_code' align="right">
            <template slot-scope="scope">
              <span>{{ scope.row.currency_code}}</span>
            </template>
          </el-table-column>
          <el-table-column label='海外原价' width="100" prop='oversea_price' align="right">
            <template slot-scope="scope">
              <span>{{ scope.row.oversea_price | filterFixed}}</span>
            </template>
          </el-table-column>
          <el-table-column label='海外采购价' width="100" prop='oversea_purchase_price' align="right">
            <template slot-scope="scope">
              <span>{{ scope.row.oversea_purchase_price | filterFixed}}</span>
            </template>
          </el-table-column>
          <el-table-column label='海外人民币原价' width="100" align="right">
            <template slot-scope="scope">
              <div v-if="scope.row.oversea_price != null && scope.row.rate != null">
                {{(scope.row.oversea_price * scope.row.rate).toFixed(2)}}
              </div>
            </template>
          </el-table-column>
          <el-table-column label='海外人民币采购价' width="110" prop='oversea_purchase_price' align="right">
            <template slot-scope="scope">
              <div v-if="scope.row.oversea_purchase_price != null && scope.row.rate != null">
              {{(scope.row.oversea_purchase_price * scope.row.rate).toFixed(2)}}
              </div>
            </template>
          </el-table-column>
          <el-table-column label='当前汇率' width="100" prop='rate' align="right">
            <template slot-scope="scope">
              <span>{{ scope.row.rate | filterFixed}}</span>
            </template>
          </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-edit" v-show="activeTableRow.brand_type !== 'D'" @click.native="handleEdit(activeTableRow)">
              <span>编辑</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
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
        <!-- 编辑 -->
        <el-dialog title="编辑" :visible.sync="dialogEditVisible" :append-to-body="true" width="1200px">
          <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="200px" class="demo-ruleForm">
            <el-row>
              <el-col :span="12">
                <el-form-item label='仓库：' prop='warehouse_name'>
                  <el-input v-trim v-model="formdata.warehouse_name" label="仓库" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='商品编码：' prop='goods_no'>
                  <el-input v-trim v-model="formdata.goods_no" label="商品编码" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='商品名称：' prop='goods_name'>
                  <el-input v-trim v-model="formdata.goods_name" label="商品编码" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='币种：' prop='currency_code'>
                  <el-select v-trim v-model='formdata.currency_code' clearable filterable placeholder='币种' class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in currency_list" :key="item.value" :label="item.name" :value="item.value">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='海外原价：' prop='oversea_price'>
                  <el-input-number v-trim v-model="formdata.oversea_price" label="海外原价" ></el-input-number>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='海外采购价：' prop='oversea_purchase_price'>
                  <el-input-number v-trim v-model="formdata.oversea_purchase_price" label="海外采购价"></el-input-number>
                </el-form-item>
              </el-col>
            </el-row>
            <el-divider>
            </el-divider>
            <el-row>
              <el-col :span="12" v-for="(item,index) in priceColumns" :key="index">
                <el-form-item :label='item.name+"："' :prop='item.value' v-if="item.priceRatio == null">
                  <el-input-number v-trim v-model="formdata[item.value]" :label='item.name+"："' width="100%" :disabled="checkIsDisabled(item.value)"></el-input-number>
                </el-form-item>
                <el-form-item :label='item.name+"/系数："' :prop='item.value' v-if="item.priceRatio !== null">
                  <el-input-number v-if="typeof formdata[item.value] !== 'object'" v-trim v-model="formdata[item.value]" :label='item.name+"："' width="100%" :disabled="checkIsDisabled(item.value)"></el-input-number>
                  <el-input-number v-else v-trim v-model="formdata[item.value].price" :label='item.name+"："' width="100%" :disabled="checkIsDisabled(item.value)"></el-input-number>
                  <span style="width: 30px;display: inline-block;text-align: center;">/</span>
                  <el-input-number v-trim v-model="formdata[item.priceRatio]" label='系数：' width="100%" :disabled='item.priceRatio == "market_price_ratio" || item.priceRatio == "retail_price_ratio"'></el-input-number>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogEditVisible = false">取消</el-button>
            <el-button type="primary" @click="editSubmit">保存</el-button>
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
    </div>
</template>
<script>
import { GetWarehouseList, GetBaseDataByCodetype } from "@/api/common";
import {
  GetProductPricePageList,
  GetPriceForAllLevel,
  GetProductPriceColumns,
  SaveProductPrice,
  CommodityPriceInsideExport,
  CommodityPriceInsideImport
} from "@/api/taxManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import _ from "lodash";
export default {
  name: "InteriorGoodsPriceAsStore",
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
      columIndex: 7, // 固定列的index
      listLoading: true, //加载loading
      exampleFile: process.env.BASE_Download_API + "Templates/product_price.xlsx",
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        order_by: "goods_count",
        direction: "desc",
        have_stock: "1"
      }, //搜索条件
      list: [],
      activeTableRow: {},
      warehouseList: [],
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
      priceDetailList: [],
      formdata: {},
      rules: {},
      priceColumns: [], // 表头信息
      currency_list: [],
      file_url: ''
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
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
      await GetProductPricePageList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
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
      await GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
          this.$set(this.listQuery, 'warehouse_no', this.warehouseList[0].warehouse_no);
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
    parseTime(row, column) {
      if (column.property == "min_stockin_time")
        return parseTime(row.min_stockin_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    handleOpenPriceDetail(item, price_type, title) {
      this.activeTableRow = Object.assign({}, item);
      this.dialogTableVisible = true;
      this.dialogTableTitle = title;
      GetPriceForAllLevel({
        warehouse_no: item.warehouse_no,
        goods_no: item.goods_no,
        price_type: price_type,
        level: item.level
      }).then(response => {
        if (response.data.res_status_code == 0) {
          response.data.res_content.forEach((element, index) => {
            if (index == 0) {
              element.active = true;
            }
            if (index > 0) {
              if (
                element.priceValue > response.data.res_content[0].priceValue
              ) {
                element.highlight = true;
              }
            }
          });
          this.priceDetailList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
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
    handleEdit(row) {
      this.dialogEditVisible = true;
      this.$nextTick(() =>{
        this.formdata = _.cloneDeep(this.activeTableRow);
        this.formdata.oversea_price = parseFloat(this.formdata.oversea_price).toFixed(4); // 海外原价
        this.formdata.oversea_purchase_price = parseFloat(this.formdata.oversea_purchase_price).toFixed(4); // 海外采购价
        this.$refs["ruleForm"].resetFields();
      })
    },
    checkIsDisabled(value) {
      if(value == "monthly_pre_tax_price" || value == "market_price" || value == "retail_price") {
        return true;
      }else {
        return false;
      }
    },
    editSubmit() {
      let formdata = _.cloneDeep(this.formdata);
      for (const key in formdata) {
        if (formdata.hasOwnProperty(key)) {
          let element = formdata[key];
          if(typeof element == "object" && element !== null) {
            formdata[key] = element.price;
          }
        }
      }
      formdata.id = formdata.warehouse_goods_key;
      SaveProductPrice(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogEditVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleExport() { // 导出
      CommodityPriceInsideExport({ ...this.listQuery }).then(response => {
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
  }
};
</script>
<style scoped>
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
</style>

