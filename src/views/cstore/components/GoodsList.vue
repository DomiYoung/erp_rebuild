<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" filterable placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="'shop_'+item.shop_no" :label="item.shop_name" :value="item.shop_no"></el-option>
      </el-select>
      <!-- <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='选择仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="'warehouse_'+item.business_code" :label="item.business_name" :value="item.business_code">
        </el-option>
      </el-select>-->
      <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="选择品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="'brand_'+item.brand_code" :label="item.brand_name" :value="item.brand_code"></el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.filtered_selected" filterable placeholder="选择查看商品" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in filtered_selected" :key="item.value" :label="item.label" :value="item.value"></el-option>
      </el-select>
      <el-input placeholder="商品编码" v-trim v-model="listQuery.goods_no" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder="商品名称" v-trim v-model="listQuery.goods_name" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox label="只看有库存" v-trim v-model="listQuery.have_stock" :true-label="1" :false-label="0" @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-badge :value="goodsList.length" class="item" :hidden="goodsList.length>0?false:true">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-goods" @click="handleCreate">上新计划</el-button>
      </el-badge>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleNewgoods">新品登记</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label="商品编码" sortable="custom" width="90" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="300" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" sortable="custom" width="90" prop="brand_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" sortable="custom" width="120" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label="可用库存" sortable="custom" width="90" prop="avaliable_num" align="center">
        <template slot-scope="scope">
          <el-popover placement="right" trigger="hover">
            <el-table :data="scope.row.stock_data">
              <el-table-column width="150" property="warehouse_name" label="仓库名"></el-table-column>
              <el-table-column width="100" property="in_stock_num" label="可用数"></el-table-column>
            </el-table>
            <el-button slot="reference" type="text" icon="el-icon-zoom-in">{{ scope.row.avaliable_num}}</el-button>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="成本价" sortable="custom" width="100" prop="cost_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.cost_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label="预估税费" sortable="custom" width="90" prop="tax_fee" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_fee}}</span>
        </template>
      </el-table-column>
      <el-table-column label="含税成本价" sortable="custom" width="100" prop="tax_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.tax_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label="市场价" sortable="custom" width="90" prop="market_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.market_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否高税率商品" sortable="custom" width="130" prop="is_high_rate" align="center">
        <template slot-scope="scope">
          <el-tag type="primary" v-if="scope.row.is_high_rate=='1'">是</el-tag>
          <el-tag type="primary" v-if="scope.row.is_high_rate=='0'">不是</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="C店A级价" sortable="custom" width="90" prop="sales_c_a_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sales_c_a_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label="C店S级价" sortable="custom" width="90" prop="sales_c_s_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sales_c_s_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label="控价信息" sortable="custom" width="350" prop="price_control" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.price_control}}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="left" align="center" width="210" class-name="small-padding ">
        <template slot-scope="scope">
          <el-input-number v-trim v-model="scope.row.goods_num" :min="1" style="width: 90px;" size="mini"></el-input-number>
          <el-button type="primary" size="mini" @click="handleAdd(scope.row)" icon="el-icon-plus">加入上新</el-button>
        </template>
      </el-table-column>
      <el-table-column label="收藏" fixed="left" align="center" width="40" class-name="small-padding ">
        <template slot-scope="scope">
          <svg-icon v-show="scope.row.is_wish_goods" :class="scope.row.is_wish_goods ? 'animated tada' : '' " style="font-size: 20px;color:#d81e06" icon-class="collect_active" @click.native="handleRemove(scope.row)" />
          <svg-icon v-show="!scope.row.is_wish_goods" style="font-size: 20px;" icon-class="collect" @click.native="handleCollect(scope.row)" />
        </template>
      </el-table-column>
    </el-table>
    <el-dialog :title="'上新计划-'+shop_nameTitle" :visible.sync="dialogTableVisible" :append-to-body="true" width="95%">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="计划标题" prop="plan_title">
          <el-input placeholder="请输入计划标题" v-trim v-model="formdata.plan_title"></el-input>
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="计划开始日期" prop="plan_date">
              <el-date-picker v-trim v-model="formdata.plan_date" type="daterange" value-format="yyyy-MM-dd" range-separator="至" start-placeholder="计划开始日期" end-placeholder="计划结束日期">
              </el-date-picker>
              <!-- <el-date-picker type="date" placeholder="计划开始日期" v-trim v-model="formdata.plan_date" value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
           --> </el-form-item> 
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="计划结束日期" prop="plan_end_date">
              <el-date-picker type="date" placeholder="计划结束日期" v-trim v-model="formdata.plan_end_date" value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
            </el-form-item>
          </el-col> -->
        </el-row>
        <el-form-item label="备注" prop="remark">
          <el-input type="textarea" autosize placeholder="备注" v-trim v-model="formdata.remark"></el-input>
        </el-form-item>
      </el-form>
      <el-table key="1" :data="goodsList" border fit stripe highlight-current-row style="width: 100%;" height="433">
        <el-table-column label="仓库" align="center" width="130" prop="warehouse_name">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" align="center" width="100" prop="goods_no">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" align="left" width="250" :show-overflow-tooltip="true" prop="goods_name">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="成本价" align="left" width="60" prop="cost_price">
          <template slot-scope="scope">
            <span>{{ scope.row.cost_price }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column label="含税成本价" align="left" width="80" prop="tax_price">
          <template slot-scope="scope">
            <span>{{ scope.row.tax_price }}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="活动类型" align="left" width="130" prop="shelves_type">
          <template slot-scope="scope">
            <el-select v-trim v-model="scope.row.shelves_type" clearable filterable placeholder="选择活动类型" style="width: 120px;">
              <el-option v-for="item in shelves_type" :key="'warehouse_'+item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="上新数量" prop="goods_num" width="150" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.goods_num" :min="1" size="mini"></el-input-number>
          </template>
        </el-table-column>
        <el-table-column label="月销数量" prop="monthly_num" width="150" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.monthly_num" :min="1" size="mini"></el-input-number>
          </template>
        </el-table-column>
        <el-table-column label="活动价" prop="shelves_price" width="150" align="center">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.shelves_price" size="mini" @change="countshelves(scope.$index)"></el-input>
            <i v-if="scope.row.shelves_price&&scope.row.shelves_gross_profit>=30">毛利率:{{scope.row.shelves_gross_profit}}%</i>
            <i v-if="scope.row.shelves_price&&scope.row.shelves_gross_profit<30" style="color:red">毛利率:{{scope.row.shelves_gross_profit}}%</i>
          </template>
        </el-table-column>
        <!-- <el-table-column label="活动预估税费" align="left" width="100" prop="shelves_tax_fee">
          <template slot-scope="scope">
            <span>{{ scope.row.shelves_tax_fee }}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="日常价" prop="daily_price" width="150" align="center">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.daily_price" size="mini" @change="countdaily(scope.$index)"></el-input>
            <i v-if="scope.row.daily_gross_profit&&scope.row.daily_gross_profit>=30">毛利率:{{scope.row.daily_gross_profit}}%</i>
            <i v-if="scope.row.daily_gross_profit&&scope.row.daily_gross_profit<30" style="color:red">毛利率:{{scope.row.daily_gross_profit}}%</i>
          </template>
        </el-table-column>
        <!-- <el-table-column label="日常预估税费" align="left" width="100" prop="daily_tax_fee">
          <template slot-scope="scope">
            <span>{{ scope.row.daily_tax_fee }}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="备注" prop="remark" width="150" align="center">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.remark" size="mini"></el-input>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="left" align="center" width="130" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleDel(scope.row)" icon="el-icon-delete">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">生成上新计划</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetProductList,
  AddProductToWishList,
  RemoveProductFromWishList,
  GenerateNewGoodsPlan,
  GetCshopWareHourseList,
  CalculateTaxeFee
} from "@/api/cstore";
import { GetShopByUser, GetWarehouseList, GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "GoodsList",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  computed: {
    rules: function() {
      const rules = {
        plan_title: [
          {
            required: true,
            message: "请输入计划标题",
            trigger: "blur"
          }
        ],
        plan_date: [
          {
            required: true,
            message: "请输入活动日期",
            trigger: "blur"
          }
        ],
      };
      return rules;
    }
  },
  data() {
    return {
      shop_nameTitle: "", // 店铺名
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 20,
        page_no: 1,
        order_by: "",
        direction: "",
        filtered_selected: 2,
        have_stock: 1
      }, //搜索条件
      list: [],
      shopList: [],
      warehouseList: [],
      brandList: [],
      goodsList: [], //调拨单里的商品
      goodsNoList: [],
      dialogTableVisible: false, //弹窗，
      formdata: {},
      filtered_selected: [
        {
          label: "查看全部商品",
          value: 0
        },
        {
          label: "查看未加入心愿单商品",
          value: 1
        },
        {
          label: "查看加入心愿单商品",
          value: 2
        }
      ],
      profit: 0,
      shelves_type: [
        {
          label: "上新",
          value: 1
        },
        {
          label: "清仓",
          value: 2
        }
      ],
      value1: []
    };
  },
  async created() {
    if (JSON.parse(sessionStorage.getItem("CstorGoodsList"))) {
      this.listQuery = JSON.parse(sessionStorage.getItem("CstorGoodsList"));
    }
    // 获取信息
    await this.getInfo();
    // await this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetProductList(this.listQuery).then(response => {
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
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
          this.$set(this.listQuery, "shop_no", this.shopList[0].shop_no);
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetCshopWareHourseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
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
      sessionStorage.setItem("CstorGoodsList", JSON.stringify(this.listQuery));
      this.getList();
    },
    handleCollect(item) {
      item.shop_no = this.listQuery.shop_no;
      AddProductToWishList(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "添加成功"
          });
          item.is_wish_goods = 1;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleRemove(item) {
      item.shop_no = this.listQuery.shop_no;
      RemoveProductFromWishList(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "移除成功"
          });
          item.is_wish_goods = 0;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleNewgoods() {
      sessionStorage.setItem("CstorGoodsActiveName", "GoodsList");
      this.$router.push({
        name: "cstoreRemind",
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      });
    },
    // 加入调拨单
    handleAdd(item) {
      var List = this.goodsList;
      var NoList = this.goodsNoList;
      this.$set(item, "shelves_price", item.sales_c_a_price);
      this.$set(item, "daily_price", item.market_price);
      if (NoList.indexOf(item.goods_no) < 0) {
        List.push(item);
        NoList.push(item.goods_no);
        this.goodsList = List;
        this.goodsNoList = NoList;
        this.countshelves(this.goodsList.length - 1);
        this.countdaily(this.goodsList.length - 1);
      } else {
        this.$message({
          type: "error",
          message: "此商品已加入上新活动"
        });
      }
    },
    handleCreate() {
      let shop_no = this.listQuery.shop_no;
      this.shopList.forEach(item => {
        if (shop_no == item.shop_no) {
          this.shop_nameTitle = item.shop_name;
        }
      });
      this.dialogTableVisible = true;
    },
    // 删除
    handleDel(item) {
      var List = this.goodsList;
      var NoList = this.goodsNoList;
      var i = NoList.indexOf(item.goods_no);
      NoList.splice(i, 1);
      List.splice(i, 1);
      this.goodsList = List;
      this.goodsNoList = NoList;
    },
    // 确认提交
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          var alldaily = 0;
          var allcost = 0;
          this.goodsList.forEach(element => {
            alldaily =
              alldaily + Number(element.daily_price) * element.goods_num;
            allcost =
              allcost +
              (Number(element.cost_price) + Number(element.daily_tax_fee)) *
                element.goods_num;
          });
          var profit = (alldaily - allcost) / alldaily;
          profit = profit * 100;
          profit = profit.toFixed(2);
          this.profit = profit;
          if (this.profit >= 30) {
            this.createPlan();
          } else {
            this.$confirm(
              "<strong>此次活动的毛利率仅为" +
                this.profit +
                "%,不到30%,确认提交？</strong>",
              "警告",
              {
                dangerouslyUseHTMLString: true,
                confirmButtonText: "确定",
                cancelButtonText: "取消"
              }
            )
              .then(() => {
                this.createPlan();
              })
              .catch(() => {
                this.$message({
                  type: "info",
                  message: "已取消"
                });
              });
          }
        }
      });
    },
    createPlan() {
      var form = Object.assign({},this.formdata);
      form.plan_end_date=this.formdata.plan_date[1];
      form.plan_date=this.formdata.plan_date[0];
      form.shop_no = this.listQuery.shop_no;
      form.detail_list = this.goodsList;
      GenerateNewGoodsPlan(form).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogTableVisible = false;
          this.goodsList = [];
          this.goodsNoList = [];
          this.formdata = {};
          this.$message({
            type: "success",
            message: "操作成功"
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    countshelves(i) {
      let item = {};
      item.goods_no = this.goodsList[i].goods_no;
      item.warehouse_no = this.goodsList[i].warehouse_no;
      item.cost_price = this.goodsList[i].cost_price;
      item.goods_price = this.goodsList[i].shelves_price;
      item.price_blind_range_from = this.goodsList[i].price_blind_range_from;
      CalculateTaxeFee(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.goodsList[i],
            "shelves_gross_profit",
            (response.data.res_content.gross_profit * 100).toFixed(2)
          );
          this.$set(
            this.goodsList[i],
            "shelves_tax_fee",
            response.data.res_content.tax_fee
          );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    countdaily(i) {
      let item = {};
      item.goods_no = this.goodsList[i].goods_no;
      item.warehouse_no = this.goodsList[i].warehouse_no;
      item.cost_price = this.goodsList[i].cost_price;
      item.goods_price = this.goodsList[i].daily_price;
      item.price_blind_range_from = this.goodsList[i].price_blind_range_from;
      CalculateTaxeFee(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.goodsList[i],
            "daily_gross_profit",
            (response.data.res_content.gross_profit * 100).toFixed(2)
          );
          this.$set(
            this.goodsList[i],
            "daily_tax_fee",
            response.data.res_content.tax_fee
          );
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
<style scoped>
.app-container {
  padding: 0;
}
@-webkit-keyframes tada {
  from {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    -webkit-transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }
}

@keyframes tada {
  from {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    -webkit-transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }
}

.tada {
  -webkit-animation-name: tada;
  animation-name: tada;
}

.animated {
  -webkit-animation-duration: 1s;
  animation-duration: 1s;
  -webkit-animation-fill-mode: both;
  animation-fill-mode: both;
}
</style>


