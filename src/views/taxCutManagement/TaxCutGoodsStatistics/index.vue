<!-- 降税商品统计 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker
              style="width: 220px;"
              v-trim v-model="listQuery.date"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="-"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :picker-options="pickerOptions">
            </el-date-picker>
          </span>
          <el-select v-trim v-model="listQuery.business_channel_list" clearable filterable multiple collapse-tags placeholder="渠道" style="width: 250px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in channelList" :key="item.business_channel" :label="item.business_channel_name" :value="item.business_channel"/>
          </el-select>          
          <el-select v-trim v-model="listQuery.shop_no_list" clearable filterable multiple collapse-tags placeholder="店铺" style="width: 250px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_code_list" clearable filterable multiple collapse-tags placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-input placeholder='商品名称/编号' v-trim v-model='listQuery.wdt_spec_no' clearable filterable style="width: 200px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-input placeholder='中台编码' v-trim v-model='listQuery.oak_spec_no' clearable filterable style="width: 200px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter"/>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
          <el-button class="filter-item" icon="el-icon-download" type="primary" @click="handleDownLoad" :loading="downloadBtnLoading">下载报表</el-button>
        </div>
        <div slot="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table class="tableStyle2" v-loading="listLoading" :key="tableKey" ref="table" :data="list" border stripe fit highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height-summaryHeight" :show-summary="summary" :summary-method="getSummaries" @selection-change="handleSelectionChange" header-cell-class-name="headerstyle2">
      <!-- <el-table-column
        label="序号"
        type="index"
        width="40">
        <template slot-scope="scope">
          <span>{{ (listQuery.page_no - 1) * listQuery.page_size + scope.$index + 1 }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="商品编码" width="85" align="left" prop="wdt_spec_no">
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="中台编码" width="85" align="left" prop="oak_spec_no">
        <template slot-scope="scope">
          <span>{{ scope.row.oak_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌' width="100" align="left" prop="brand_name">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺' width="100" align="left" prop="shop_name">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' align="left" min-width="200" prop="goods_name">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='发货数量' width="100" align="right" prop="goods_count" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[0].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[0].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_count }}</span>
        </template>
      </el-table-column>
      <el-table-column label='销售均价' width="100" align="right" prop="avg_sales_price" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[1].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[1].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.avg_sales_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='正装处理后金额' width="140" align="right" prop="share_amount_after" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[6].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[6].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.share_amount_after) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='总成本' width="90" align="right" prop="total_cost_price" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[3].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[3].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.total_cost_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='预估税费' width="100" align="right" prop="tax" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[7].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[7].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope" prop="tax">
          <span>{{ number_format(scope.row.tax) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='毛利' width="80" align="right" prop="profit" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[8].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[8].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.profit) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='毛利率' width="90" align="right" prop="profit_rate" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[9].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[9].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format((scope.row.profit / scope.row.share_amount_after) * 100)}} %</span>
        </template>
      </el-table-column>
      <el-table-column label='正装处理前金额' width="140" align="right" prop="share_amount_before" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[4].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[4].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.share_amount_before) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='邮费' width="80" align="right" prop="share_post" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[2].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[2].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.share_post) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='小样金额' width="100" align="right" prop="gift_amount" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[5].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[5].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
      </template>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.gift_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='退货数量' width="100" align="right" prop="refund_num" sortable>
        <template slot="header" slot-scope="scope">
          <span>{{renderHeaderList[10].name}}</span>
          <el-tooltip effect="dark" :content="renderHeaderList[10].memo" placement="top">
            <i class="el-icon-info"></i>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.refund_num }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetBusinessChannelList } from '@/api/eeTaxCut/taxCutOrdersStatistics';
import { GetStatisticList, ExportStatisticList } from '@/api/eeTaxCut/taxCutGoodsStatistics';
import { GetBaseDataByCodetype, GetShopList, GetBrandList } from '@/api/common';
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, number_format } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import UploadFile from "@/components/UploadFile";
import _ from "lodash";
export default {
  name: "TaxCutGoodsStatistics",
  components: { Pagination, AdvancedSearch, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      columIndex: 5, // 固定列的index
      tableKey: 0,
      total: 0,
      sum_data: {},
      listLoading: true, //加载loading
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date(new Date().getTime() - 24*60*60*1000);
            const start = new Date(new Date().getTime() - 24*60*60*1000);
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date(new Date().getTime() - 24*60*60*1000);
            const start = new Date(new Date().getTime() - 24*60*60*1000);
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date(new Date().getTime() - 24*60*60*1000);
            const start = new Date(new Date().getTime() - 24*60*60*1000);
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      summary: false,
      summaryHeight: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        date: [parseTime((new Date(new Date().getTime() - 24*60*60*1000).getTime() - 3600 * 1000 * 24 * 7),"{y}-{m}-{d}") , parseTime(new Date(new Date().getTime() - 24*60*60*1000),"{y}-{m}-{d}")],
        shop_no_list: [],
        brand_code_list: [],
        business_channel_list:[]
      }, //搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      action_flag: [
        { label: "全部状态", value: '' },
        { label: "停用", value: '0' },
        { label: "正常", value: '1' }
      ],
      type: 'create',
      exampleFile: '',
      btnLoading: false,
      dialogUploadVisible: false,
      formdata: {},
      formRules: {
        file_path: [{required: true, message: '请上传文件', trigger: 'change'}]
      },
      multipleSelection: [],
      shopList: [], // 店铺
      goodsList: [],
      brandList: [],
      channelList:[],
      downloadBtnLoading: false,
      renderHeaderList: [
        {name: '发货数量', memo: '发货数量即已出库的商品数量'},
        {name: '销售均价', memo: '销售均价=处理后金额/已发货数量'},
        {name: '邮费', memo: '邮费=订单内正装品运费+小样运费之和'},
        {name: '总成本', memo: '总成本=出库成本*数量+小样出库成本*数量（每笔订单的出库成本可能不一致）'},
        {name: '正装处理前金额', memo: '处理前金额，取旺店通商品分摊后总价'},
        {name: '小样金额', memo: '小样金额，取旺店通小样商品分摊后总价'},
        {name: '正装处理后金额', memo: '处理后金额=处理前金额+小样销售金额分摊比例+小样运费分摊比例+正装运费'},
        {name: '预估税费', memo: '预估税费，按目前系统计算逻辑预估每个单品的税费（含小样税费）'},
        {name: '毛利', memo: '毛利=处理后金额-正装成本-小样成本-预估税费'},
        {name: '毛利率', memo: '毛利率=毛利额/处理后金额'},
        {name: '退货数量', memo: '退货数量，取退货管理内的退货数量'},
      ]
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
    initListQuery() {
      if(this.listQuery.date && this.listQuery.date.length > 0) {
        this.$set(this.listQuery, 'date_from', this.listQuery.date[0]);
        this.$set(this.listQuery, 'date_to', this.listQuery.date[1]);
      }else {
        this.$set(this.listQuery, 'date_from', '');
        this.$set(this.listQuery, 'date_to', '');
      }
      this.$set(this.listQuery, 'shop_no', this.listQuery.shop_no_list.join());
      this.$set(this.listQuery, 'brand_code', this.listQuery.brand_code_list.join());
      this.$set(this.listQuery, 'business_channel', this.listQuery.business_channel_list.join());
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      this.initListQuery();
      GetStatisticList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;         
          this.sum_data = response.data.res_content.sum_data;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      });
    },
    getInfo() {
      // 店铺
      GetShopList({ codetype: "combined_state" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 品牌
      GetBrandList({ is_use:false }).then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 渠道
      GetBusinessChannelList().then(response => {
        if (response.data.res_status_code == 0) {
          this.channelList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    handleDownLoad() {
      this.downloadBtnLoading = true;
      this.initListQuery();
      ExportStatisticList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
        this.downloadBtnLoading = false;
      });
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    openMenu(row, column, event) {
      // this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = "合计：";
          return;
        }
        switch (column.property) {
          case "goods_count":
            sums[index] = this.sum_data.goods_count;
            break;
          // case "avg_sales_price":
          //   sums[index] = number_format(this.sum_data.avg_sales_price);
          //   break;
          case "share_post":
            sums[index] = number_format(this.sum_data.share_post);
            break;
          case "total_cost_price":
            sums[index] = number_format(this.sum_data.total_cost_price);
            break;
          case "share_amount_before":
            sums[index] = number_format(this.sum_data.share_amount_before);
            break;
          case "share_amount_after":
            sums[index] = number_format(this.sum_data.share_amount_after);
            break;
          case "tax":
            sums[index] = number_format(this.sum_data.tax);
            break;           
          case "gift_amount":
            sums[index] = number_format(this.sum_data.gift_amount);
            break;
          case "profit":
            sums[index] = number_format(this.sum_data.profit);
            break;
          case "profit_rate":
            sums[index] = number_format((this.sum_data.profit / this.sum_data.share_amount_after) * 100 ) + '%';
            break;
          case "refund_num":
            sums[index] = +this.sum_data.refund_num
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    parseTime,
    amountFormat,
    number_format,
    // 排序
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
  }
};
</script>
<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
</style>