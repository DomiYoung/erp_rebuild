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
          <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @change="handleGoodsNoChange" @keyup.enter.native="handleFilter" />
          <el-input placeholder='商品名称' v-trim v-model='listQuery.goods_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-checkbox label='有库存' v-trim v-model='listQuery.have_stock' true-label='1' false-label='0'></el-checkbox>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row  @sort-change="sortChange" style="width: 100%;" :height="height-80" header-cell-class-name="headerstyle" @cell-click="celledit" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" :cell-class-name="addclass">
          <template v-for="(item,index) in field_conf.field_list">
            <el-table-column :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :fixed="item.freeze_type==''?false:item.freeze_type">
              <template slot-scope="scope">
                <!-- item.field_code和scope.column.property就是表头，根据表头判断显示内容 -->
                <div v-if="item.field_code=='warehouse_no'">
                  <span v-if="scope.row[item.field_code].value == 'GN'">国内仓</span>
                  <span v-else>海外仓</span>
                </div>
                <div v-else-if="item.field_code=='goods_no' || item.field_code=='goods_name' || item.field_code=='currency_code' || item.field_code=='oversea_price' || item.field_code=='bonded_delivered_price'">
                  <span>{{ scope.row[item.field_code].value }}</span>
                </div>
                <div v-else-if="item.field_code=='oversea_purchase_price'">
                  <span>{{ scope.row[item.field_code].value }}</span>
                  <el-tag type="success" v-if="scope.row.currency_code && scope.row.currency_code.value!==''">{{scope.row.currency_code.value}}</el-tag>
                </div>
                <div v-else-if="item.field_code.split('.').length>1">
                   <!-- 如果是利率 利率是在平台费用结构里，表头是平台+利率名 -->
                   <div v-if="typeof scope.row[item.field_code.split('.')[0]] == 'object' && scope.row[item.field_code.split('.')[0]].hasOwnProperty(item.field_code.split('.')[1])">
                     {{Math.floor(scope.row[item.field_code.split('.')[0]][item.field_code.split('.')[1]] * 10000) / 100}}%
                   </div>
                </div>
                <div v-else>
                  <div v-if="typeof scope.row[item.field_code] == 'object' && scope.row[item.field_code].can_edit"> 
                    <span>{{ scope.row[item.field_code].value }}</span>
                    <el-tag type="success" v-if="scope.row[item.field_code].currency_code">{{scope.row[item.field_code].currency_code}}</el-tag>
                  </div>
                  <span v-else>{{ scope.row[item.field_code].value }}</span>
                </div>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <HeaderContextmenu ref="headerMenu" :offsetY="20" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <el-dialog :title="title" :visible.sync="dialogEditPriceVisible" :append-to-body="true" width="500px">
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
        <el-dialog :title="ratiotitle" :visible.sync="dialogEditRatioVisible" :append-to-body="true" width="500px">
          <el-form ref="editRatio" :model="editRatioFormdata" :rules="editRatioFormRules" label-position="right" label-width="90px">
            <el-form-item label="返货比例" prop="goods_return_ratio">
              <el-input-number placeholder='返货比例' :min="0" v-trim v-model='editRatioFormdata.goods_return_ratio' clearable filterable style="width: 90%;"  /> %
            </el-form-item>
            <el-form-item label="毛利保护" prop="profit_protect_ratio">
              <el-input-number placeholder='毛利保护' :min="0" v-trim v-model='editRatioFormdata.profit_protect_ratio' clearable filterable style="width: 90%;"  /> %
            </el-form-item>
            <el-form-item label="推广费率" prop="promotion_ratio">
              <el-input-number placeholder='推广费率' :min="0" v-trim v-model='editRatioFormdata.promotion_ratio' clearable filterable style="width: 90%;"  /> %
            </el-form-item>
            <el-form-item label="运费比例" prop="freight_ratio">
              <el-input-number placeholder='运费比例' :min="0" v-trim v-model='editRatioFormdata.freight_ratio' clearable filterable style="width: 90%;"  /> %
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogEditRatioVisible = false">取消</el-button>
            <el-button type="primary" @click="submitEditRatio()">确认</el-button>
          </div>
        </el-dialog>
    </div>
</template>
<script>
import { GetBaseDataByCodetype, GetBrandList } from "@/api/common";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import {
  GetSupplyPriceListByCondition,
  SaveProductPrice
} from "@/api/taxManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import _ from "lodash";
export default {
  name: "PlatformPrice",
  components: { Pagination, Contextmenu, UploadFile, HeaderContextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    query: {
      type: Object
    }
  },
  data() {
    return {
      title: '',
      ratiotitle: '',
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
      dialogEditRatioVisible: false, // 利率修改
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
      editRatioFormdata: {},
      editRatioFormRules: {
        ratio: [
          { required: true, message: '请输入比率', trigger: 'blur' }
        ],
      },
      priceColumns: [], // 表头信息
      currency_list: [],
      file_url: '',
      brand_list: [],
      beforePrice: null,
      afterPrice: null
    };
  },
  async created() {
    // 获取信息
    await this.getInfo();
    await this.getList();
  },
  async mounted() {
    await this.$nextTick();
    if(this.query.hasOwnProperty('goods_no')) {
      this.$set(this.listQuery, 'goods_no', this.query.goods_no);
    }
    if(this.query.hasOwnProperty('warehouse_no')) {
      this.$set(this.listQuery, 'warehouse_no', this.query.warehouse_no);
    }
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
      await GetSupplyPriceListByCondition(this.listQuery).then(response => {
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
    handleGoodsNoChange() {
      console.log('change')
      this.$set(this.listQuery, 'goods_no_equal', '');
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
      if(row.column.property === 'supply_kaola' || row.column.property === 'supply_kaola_price' || row.column.property === 'supply_kaola.goods_return_ratio' || row.column.property === 'supply_kaola.profit_protect_ratio' || row.column.property === 'supply_kaola.promotion_ratio' || row.column.property === 'supply_kaola.freight_ratio' || row.column.property === 'supply_kaola.supply_profit_ratio') {
        return 'addcss1'
      }else if(row.column.property === 'supply_tmall' || row.column.property === 'supply_tmall_price' || row.column.property === 'supply_tmall.goods_return_ratio' || row.column.property === 'supply_tmall.profit_protect_ratio' || row.column.property === 'supply_tmall.promotion_ratio' || row.column.property === 'supply_tmall.freight_ratio' || row.column.property === 'supply_tmall.supply_profit_ratio') {
        return 'addcss2'
      }else if(row.column.property === 'supply_jingdong' || row.column.property === 'supply_jingdong_price' || row.column.property === 'supply_jingdong.goods_return_ratio' || row.column.property === 'supply_jingdong.profit_protect_ratio' || row.column.property === 'supply_jingdong.promotion_ratio' || row.column.property === 'supply_jingdong.freight_ratio' || row.column.property === 'supply_jingdong.supply_profit_ratio') {
        return 'addcss3'
      }else if(row.column.property === 'supply_other' || row.column.property === 'supply_other_price' || row.column.property === 'supply_other.goods_return_ratio' || row.column.property === 'supply_other.profit_protect_ratio' || row.column.property === 'supply_other.promotion_ratio' || row.column.property === 'supply_other.freight_ratio' || row.column.property === 'supply_other.supply_profit_ratio') {
        return 'addcss4'
      }
    },
    parseTime(row, column) {
      if (column.property == "min_stockin_time")
        return parseTime(row.min_stockin_time);
      if (column.property == "update_time") return parseTime(row.update_time);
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
          let platformHeader = column.property// 平台表头名
          let platform = platformHeader.replace('supply_',''); // 平台
          this.$set(this.editPriceFormdata, 'goods_no', row.goods_no.value);
          this.$set(this.editPriceFormdata, 'warehouse_no', row.warehouse_no.value);
          this.$set(this.editPriceFormdata, 'price_type', "supply_price");
          this.$set(this.editPriceFormdata, 'plateform', platform);
          this.$set(this.editPriceFormdata, 'currency_code', row[column.property].currency_code);
          this.$set(this.editPriceFormdata, 'price', row[column.property].price);
          this.dialogEditPriceVisible = true;
          this.title = `修改${column.label} - ${row.goods_no.value}`
          this.$nextTick(() =>{
            this.$refs.editPrice.clearValidate();
          })
        }
      }else { // 利率修改
          let ratioHeader = column.property.split('.')[1]; // 利率表头名
          let platformHeader = column.property.split('.')[0];// 平台表头名
          let platform = platformHeader.replace('supply_',''); // 平台
          if(ratioHeader == "goods_return_ratio" || ratioHeader == "profit_protect_ratio" || ratioHeader == "promotion_ratio" || ratioHeader == "freight_ratio") {
            this.$set(this.editRatioFormdata, 'goods_no', row.goods_no.value);
            this.$set(this.editRatioFormdata, 'warehouse_no', row.warehouse_no.value);
            this.$set(this.editRatioFormdata, 'price_type', "supply_price");
            this.$set(this.editRatioFormdata, 'plateform', platform);
            this.$set(this.editRatioFormdata, 'property', ratioHeader);
            // this.$set(this.editRatioFormdata, 'ratio', parseInt(row[platformHeader][ratioHeader].toFixed(2)* 100));
            this.$set(this.editRatioFormdata, 'goods_return_ratio', Math.floor(row[platformHeader]['goods_return_ratio'] * 10000) / 100);
            this.$set(this.editRatioFormdata, 'profit_protect_ratio', Math.floor(row[platformHeader]['profit_protect_ratio'] * 10000) / 100);
            this.$set(this.editRatioFormdata, 'promotion_ratio', Math.floor(row[platformHeader]['promotion_ratio'] * 10000) / 100);
            this.$set(this.editRatioFormdata, 'freight_ratio', Math.floor(row[platformHeader]['freight_ratio'] * 10000) / 100);
            this.dialogEditRatioVisible = true;
            // this.ratiotitle = `修改${column.label} - ${row.goods_no.value}`
            this.ratiotitle = `${row[platformHeader].plateform_name}平台价格设置 - ${row.goods_no.value}`
            this.$nextTick(() =>{
              this.$refs.editRatio.clearValidate();
            })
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
    // 修改利率
    submitEditRatio() {
      this.$refs["editRatio"].validate(valid => {
        if(valid) {
          let data = _.cloneDeep(this.editRatioFormdata);
          data.goods_return_ratio = Math.round(this.editRatioFormdata.goods_return_ratio * 10000) / 1000000;
          data.profit_protect_ratio = Math.round(this.editRatioFormdata.profit_protect_ratio * 10000) / 1000000;
          data.promotion_ratio = Math.round(this.editRatioFormdata.promotion_ratio * 10000) / 1000000;
          data.freight_ratio = Math.round(this.editRatioFormdata.freight_ratio * 10000) / 1000000;
          // this.editRatioFormdata[this.editRatioFormdata.property]= Math.round(this.editRatioFormdata.ratio * 10000) / 1000000
          SaveProductPrice(data).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogEditRatioVisible = false;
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
    }
  }
};
</script>
<style lang="scss" scoped>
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

