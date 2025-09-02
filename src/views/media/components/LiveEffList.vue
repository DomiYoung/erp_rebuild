<template>
    <div>
        <div class="filter-container">
            <el-input placeholder='推广号' v-trim v-model='listQuery.apply_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='主播姓名' v-trim v-model='listQuery.nick_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.platfrom_code' clearable filterable multiple placeholder='平台' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in plateFormList" :key="item.name" :label="item.name" :value="item.value">
                </el-option>
            </el-select>

            <el-date-picker value-format="yyyy-MM-dd" clearable v-trim v-model="listQuery.time1" style="width: 330px;vertical-align: middle;margin-bottom: 10px;" type="daterange" @keyup.enter.native="handleFilter" range-separator="—" start-placeholder="发布日期" end-placeholder="发布日期">
            </el-date-picker>
            <el-input placeholder='商品名称' v-trim v-model='listQuery.oak_spec_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.brand' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" @change="handleFilter">
                <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleFinceBtn">导出</el-button>
        </div>
        <el-table v-loading="listLoading" @row-contextmenu="openMenu" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" :show-summary="summary" :summary-method="getSummaries" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height-20-summaryHeight" header-cell-class-name="headerstyle">
            <template v-for="(item,index) in field_conf.field_list">
                <!-- 直播时间 -->
                <el-table-column v-if="item.field_code=='live_date'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{parseTime(scope.row.live_date)}}</span>
                    </template>
                </el-table-column>
                <!-- 红人 -->
                <el-table-column v-else-if="item.field_code=='nick_name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span v-if="scope.row.worked_before == 1" style="text-decoration:underline;cursor: pointer;" @click="handleLinkToRed(scope.row.celebrity_id,scope.row.nick_name)">{{ scope.row.nick_name }}</span>
                        <span v-else>{{ scope.row.nick_name }}</span>
                        <span v-if="scope.row.company_short_name">
                            <el-tag v-if="scope.row.company_id" type="success" size="mini">{{scope.row.company_short_name}}</el-tag>
                            <el-tag v-else type="primary" size="mini">{{scope.row.company_short_name}}</el-tag>
                        </span>
                        <el-popover placement="top-start" :title="scope.row.nick_name" width="600" trigger="hover">
                            <div style="line-height:22px;">
                                <el-row :gutter="20">
                                    <el-col :span="12">
                                        <span>粉丝粘性：</span>
                                        <span>
                                            <el-rate style="display:inline-block" disabled v-trim v-model="scope.row.fans_sticky" show-text :texts="showTextfc" text-color="#ff9900"></el-rate>
                                        </span>
                                    </el-col>
                                    <el-col :span="12">
                                        <span>内容质量：</span>
                                        <span>
                                            <el-rate style="display:inline-block" disabled v-trim v-model="scope.row.content_quality" show-text :texts="showTextfc" text-color="#ff9900"></el-rate>
                                        </span>
                                    </el-col>
                                </el-row>
                                <el-row :gutter="20">
                                    <el-col :span="12">
                                        <span>肤质：</span>
                                        <span>{{scope.row.skin_type}}</span>
                                    </el-col>
                                    <el-col :span="12">
                                        <span>曾合作品牌：</span>
                                        <span>{{scope.row.worked_brand}}</span>
                                    </el-col>
                                </el-row>
                                <el-row :gutter="20">
                                    <el-col :span="12">
                                        <span>彩妆诉求：</span>
                                        <span>{{scope.row.cosmetics_request}}</span>
                                    </el-col>
                                    <el-col :span="12">
                                        <span>红人优势：</span>
                                        <span>{{scope.row.content_type}}</span>
                                    </el-col>
                                </el-row>
                            </div>
                            <i slot="reference" style="font-size:16px;vertical-align:text-bottom;" class="el-icon-info"></i>
                        </el-popover>
                    </template>
                </el-table-column>
                <!-- 商品名称 -->
                <el-table-column v-else-if="item.field_code=='oak_spec_name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{scope.row.oak_spec_name}}</span>
                        <el-popover v-if="scope.row.oak_spec_name" placement="top-start" title="商品价格" width="600" trigger="hover">
                            <div class="goodsPrice">
                                <el-row>
                                    <el-col class="gcolor" :span="5">C店零售价</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.retail_price)}}</el-col>
                                    <el-col class="gcolor" :span="5">旗舰店日常价</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.daily_price)}}</el-col>
                                    <el-col class="gcolor" :span="5">旗舰店S级价格</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.s_class_price)}}</el-col>
                                </el-row>
                                <el-row>
                                    <el-col class="gcolor" :span="5">直播间活动价</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.activity_price)}}</el-col>
                                    <el-col class="gcolor" :span="5">直播间到手价</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.finnal_price)}}</el-col>
                                    <el-col class="gcolor" :span="5">成本价</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.cost_price)}}</el-col>
                                </el-row>
                                <el-row>
                                    <el-col class="gcolor" :span="5">邮费</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.freight_amount)}}</el-col>
                                    <el-col class="gcolor" :span="5">税费</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.tax_amount)}}</el-col>
                                    <el-col class="gcolor" :span="5">天猫佣金(%)</el-col>
                                    <el-col :span="3">{{amountFormat(scope.row.tb_service_fee)}}</el-col>
                                </el-row>
                            </div>
                            <i slot="reference" style="font-size:16px;vertical-align:text-bottom;" class="el-icon-info"></i>
                        </el-popover>
                    </template>
                </el-table-column>
                <!-- 合作平台 -->
                <el-table-column v-else-if="item.field_code=='platform_name'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <a v-if="scope.row.plateform_logo" target="_blank" :href="scope.row.link_url ? scope.row.link_url : 'javascript:;'">
                            <img style="width:20px;vertical-align: middle;" :alt="scope.row.platform_name" :src="BASE_CDN_API+scope.row.plateform_logo" :title="scope.row.platform_name">
                        </a>
                        <span v-if="scope.row.platform_name"> / </span>
                        <span>{{scope.row.fans_count | capitalizeV}}</span>
                    </template>
                </el-table-column>
                <!-- 链接费 -->
                <el-table-column v-else-if="item.field_code=='link_price'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.link_price)}}</span>
                    </template>
                </el-table-column>
                <!-- 主播佣金金额 -->
                <el-table-column v-else-if="item.field_code=='live_amount'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.live_amount)}}</span>
                    </template>
                </el-table-column>
                <!-- 销售利润 -->
                <el-table-column v-else-if="item.field_code=='sales_profit'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.sales_profit)}}</span>
                    </template>
                </el-table-column>
                <!-- 7天退货金额 -->
                <el-table-column v-else-if="item.field_code=='return_amount'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.return_amount)}}</span>
                    </template>
                </el-table-column>
                <!-- 实际销售金额 -->
                <el-table-column v-else-if="item.field_code=='sales_amount'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.sales_amount)}}</span>
                    </template>
                </el-table-column>
                <!-- 直播间总成本 -->
                <el-table-column v-else-if="item.field_code=='live_total_cost'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.live_total_cost)}}</span>
                    </template>
                </el-table-column>
                <!-- 直播盈亏 -->
                <el-table-column v-else-if="item.field_code=='live_profit'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.live_profit)}}</span>
                    </template>
                </el-table-column>
                <!-- 实际利润 -->
                <el-table-column v-else-if="item.field_code=='actual_profit'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.actual_profit)}}</span>
                    </template>
                </el-table-column>
                <!-- C店零售价 -->
                <el-table-column v-else-if="item.field_code=='retail_price'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.retail_price)}}</span>
                    </template>
                </el-table-column>
                <!-- 旗舰店日常价 -->
                <el-table-column v-else-if="item.field_code=='daily_price'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.daily_price)}}</span>
                    </template>
                </el-table-column>
                <!-- 旗舰店S级价格 -->
                <el-table-column v-else-if="item.field_code=='s_class_price'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.s_class_price)}}</span>
                    </template>
                </el-table-column>
                <!-- 直播时活动价 -->
                <el-table-column v-else-if="item.field_code=='activity_price'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.activity_price)}}</span>
                    </template>
                </el-table-column>
                <!-- 直播间到手价 -->
                <el-table-column v-else-if="item.field_code=='finnal_price'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.finnal_price)}}</span>
                    </template>
                </el-table-column>
                <!-- 成本价 -->
                <el-table-column v-else-if="item.field_code=='cost_price'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.cost_price)}}</span>
                    </template>
                </el-table-column>
                <!-- 邮费 -->
                <el-table-column v-else-if="item.field_code=='freight_amount'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.freight_amount)}}</span>
                    </template>
                </el-table-column>
                <!-- 税费 -->
                <el-table-column v-else-if="item.field_code=='tax_amount'" :show-overflow-tooltip="true" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' sortable :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{amountFormat(scope.row.tax_amount)}}</span>
                    </template>
                </el-table-column>
                <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :prop='item.field_code' sortable :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code]}}</span>
                    </template>
                </el-table-column>
            </template>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu" :offsetY="80">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleLiveBtn(activeTableRow)">
                    <span>直播效果</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <!-- 合作效果 -->
        <el-dialog :append-to-body="true" :title="'合作效果——'+resRedMan" :visible.sync="dialogTableVisible1" width="80%">
            <el-table :key="0" ref="tabletable" :data="formdataResult" border fit stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
                <el-table-column label='品牌' width="200" prop='goods_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.goods_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='推广平台' width="100" prop='plateform' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.plateform}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='合作形式' width="120" prop='work_type' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.work_type}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='推广时间' width="140" prop='work_time' align="left">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.work_time)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='合作价位' width="90" prop='price' align="left">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.price)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='ROI' sortable="custom" width="90" prop='roi' align="left">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.roi)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='作品链接' width="120" prop='url' align="left">
                    <template slot-scope="scope">
                        <a v-if="scope.row.pay_photo" target="view_window" :href="scope.row.url">
                            <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
                    </template>
                </el-table-column>
                <el-table-column label='媒介专员评论' prop='comment_zy' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.comment_zy}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='旗舰店长评论' prop='comment_shoper' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.comment_shoper}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='数据专员评论' prop='comment_data' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.comment_data}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='媒介主管评论' prop='comment_master' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.comment_master}}</span>
                    </template>
                </el-table-column>
            </el-table>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisible1 = false">关闭</el-button>
            </div>
        </el-dialog>
        <HeaderContextmenu ref="headerMenu" :offsetY="80" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <!-- 直播效果 -->
        <LiveEffectReview ref="LiveEffectReview" @handleCloseUpdate="handleCloseUpdate" :messageId="activeTableRow.oak_spec_no" :messageInfo="activeTableRow.oak_spec_name" :id="activeTableRow.id"></LiveEffectReview>
    </div>
</template>


<script>
import {
  GetAllCommentInfo, // 列表
  GetWorkListById, // 合作效果
  ExportAllCommentInfo, // 导出
  GetUseableBrand //获取品牌的接口
} from "@/api/media";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import Pagination from "@/components/Pagination";
import { parseTime, amountFormat } from "@/utils/index";
import LiveEffectReview from "./LiveEffectReview"; // 直播效果
export default {
  name: "LiveEffList",
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    LiveEffectReview
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  data() {
    return {
      BASE_CDN_API:process.env.BASE_CDN_API,
      activeTableRow: {},
      dialogTableVisible1: false, // 合作效果
      resRedMan: "",
      formdataResult: [],
      tableKey: 0,
      total: 0,
      sum_data: {},
      listLoading: false, //加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        time1: [
          parseTime(
            new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
            "{y}-{m}-{d}"
          ),
          parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}")
        ]
      },
      field_conf: {},
      summary: false,
      summaryHeight: 0,
      showTextfc: ["较差", "不好", "一般", "好", "很好"],
      brandList: [],
      plateFormList: [] //推广平台
    };
  },
  filters: {
    capitalizeV(val) {
      if (val < 10000) {
        return val;
      } else {
        return val / 10000 + "万";
      }
    }
  },
  methods: {
    parseTime,
    amountFormat,
    getInfo() {
      GetUseableBrand().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "cele_plateform_code" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.plateFormList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.start_time = this.listQuery.time1[0];
        listQuery.end_time = this.listQuery.time1[1];
      } else {
        listQuery.start_time = "";
        listQuery.end_time = "";
      }
      if (listQuery.platfrom_code) {
        listQuery.platfrom_code = listQuery.platfrom_code.join(",");
      }
      GetAllCommentInfo(listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.field_conf = res.data.res_content.field_conf;
          this.sum_data = res.data.res_content.sum_data;
          this.$nextTick(() => {
            this.$refs["table"].doLayout();
            this.summary = true;
            this.summaryHeight = 1;
          });
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 合作记录
    handleLinkToRed(celebrity_id, resRedMan) {
      this.dialogTableVisible1 = true;
      this.resRedMan = resRedMan;
      GetWorkListById({
        celebrity_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdataResult = res.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 直播效果
    handleLiveBtn(row) {
      this.$refs["LiveEffectReview"].handleDiaOpenLiveEffect();
    },
    // 确定完成
    handleCloseUpdate() {
      this.getList();
    },
    // 导出
    handleFinceBtn() {
      let listQuery = Object.assign({}, this.listQuery);
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.start_time = this.listQuery.time1[0];
        listQuery.end_time = this.listQuery.time1[1];
      } else {
        listQuery.start_time = "";
        listQuery.end_time = "";
      }
      if (listQuery.platfrom_code) {
        listQuery.platfrom_code = listQuery.platfrom_code.join(",");
      }
      ExportAllCommentInfo(listQuery).then(res => {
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
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计：";
          return;
        }
        if (column.property == "link_price") {
          sums[index] = this.amountFormat(this.sum_data.sum_link_price); // 链接费
        } else if (column.property == "sales_profit") {
          sums[index] = this.amountFormat(this.sum_data.sum_sales_profit); // 销售利润
        } else if (column.property == "return_amount") {
          sums[index] = this.amountFormat(this.sum_data.sum_return_amount); // 7天退货金额
        } else if (column.property == "sales_amount") {
          sums[index] = this.amountFormat(this.sum_data.sum_sales_amount); // 实际销售金额
        }
      });
      return sums;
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
    }
  }
};
</script>



<style scoped>
.goodsPrice {
  width: 100%;
  /* height:300px; */
  border: 1px solid #d8d8d8;
  border-bottom: none;
  border-right: none;
}
.goodsPrice .el-row {
  border-bottom: 1px solid #d8d8d8;
}
.goodsPrice .el-col {
  padding: 5px 0;
  text-align: center;
  border-right: 1px solid #d8d8d8;
}
.gcolor {
  background: #b8cfce;
}
</style>