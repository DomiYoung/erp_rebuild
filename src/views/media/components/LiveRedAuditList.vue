<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.brand' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
        </el-option>
      </el-select>
      <el-date-picker type="year" placeholder='年' v-trim v-model='listQuery.year' value-format="yyyy" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="month" placeholder='月' v-trim v-model='listQuery.month' format="MM" value-format="MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.deleted' filterable placeholder='审核状态' style="width: 200px;" class="filter-item" @change="handleSeleDele" @keyup.enter.native="handleFilter">
        <el-option v-for="item in auditStatus" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='红人昵称' v-trim v-model='listQuery.celebrity_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-check" :disabled="multipleSelection.length>0?false:true" @click="handleCheck">批量审核</el-button>
    </div>
    <el-table v-loading="loadingKolAudit" :key="tableKey" ref="table" :data="formdata" @sort-change="sortChangeAudit" @row-contextmenu="openMenu" @row-click="openMenu" border fit stripe highlight-current-row style="width:100%;" :height="height-summaryHeight" header-cell-class-name="headerstyle" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="60" align="center" :selectable="selectable">
      </el-table-column>
      <el-table-column label='红人名称' width="150" fixed sortable="custom" prop='nick_name' align="center">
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
      <el-table-column label='平台/粉丝数' prop='celebrity_extension_response.platform' width="120" align="center">
        <template slot-scope="scope">
          <a v-if="scope.row.celebrity_extension_response.plateform_logo" target="_blank" :href="scope.row.celebrity_extension_response.link_url ? scope.row.celebrity_extension_response.link_url : 'javascript:;'">
            <img style="width:20px;vertical-align: middle;" :alt="scope.row.celebrity_extension_response.platform" :src="BASE_CDN_API+scope.row.celebrity_extension_response.plateform_logo" :title="scope.row.celebrity_extension_response.platform">
          </a>
          <span v-if="scope.row.celebrity_extension_response.platform"> / </span>
          <span>{{scope.row.celebrity_extension_response.fans_count | capitalizeV}}</span>
        </template>
      </el-table-column>
      <el-table-column label='审核状态' width="100" sortable="custom" prop='deleted' align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.deleted == 0">未审核</span>
          <span v-else-if="scope.row.deleted == 1">一级审核通过</span>
          <span v-else-if="scope.row.deleted == -1">一级审核未通过</span>
          <span v-else-if="scope.row.deleted == 2">二级审核通过</span>
          <span v-else-if="scope.row.deleted == -2">二级审核未通过</span>
          <span v-else-if="scope.row.deleted == 3">洽谈中</span>
          <span v-else-if="scope.row.deleted == -3">三级审核未通过</span>
          <span v-else-if="scope.row.deleted == 4">合同已签</span>
          <span v-else-if="scope.row.deleted == 5">发布完成</span>
          <span v-else-if="scope.row.deleted == -5">取消合作</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' prop='goods_name' :show-overflow-tooltip="true" width="200" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='价格机制' prop='celebrity_extension_response.price_setting' width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.celebrity_extension_response.price_setting}}</span>
        </template>
      </el-table-column>
      <el-table-column label='链接费' prop='celebrity_extension_response.link_price' width="100" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.celebrity_extension_response.link_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='税点税费(%)' prop='celebrity_extension_response.tax' width="100" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.celebrity_extension_response.tax}}</span>
        </template>
      </el-table-column>
      <el-table-column label='保ROI' prop='celebrity_extension_response.roi' width="100" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.celebrity_extension_response.roi}}</span>
        </template>
      </el-table-column>
      <el-table-column label='保ROI理由' prop='celebrity_extension_response.roi_reason' width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.celebrity_extension_response.roi_reason}}</span>
        </template>
      </el-table-column>
      <el-table-column label='最低保本销量' prop='celebrity_extension_response.min_sales_volume' width="120" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.celebrity_extension_response.min_sales_volume}}</span>
        </template>
      </el-table-column>
      <el-table-column label='纯佣是否亏本' prop='celebrity_extension_response.is_loss' width="100" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.celebrity_extension_response.is_loss === 0">否</span>
          <span v-if="scope.row.celebrity_extension_response.is_loss === 1">是</span>
        </template>
      </el-table-column>
      <el-table-column label='直播时间' prop='celebrity_extension_response.live_date' width="140" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.celebrity_extension_response.live_date)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='适合品牌' prop='match_brands' width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.match_brands}}</span>
        </template>
      </el-table-column>
      <el-table-column label='沟通记录' prop='recent_record' width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.recent_record}}</span>
        </template>
      </el-table-column>
      <el-table-column label='推荐理由' prop='pick_view' width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pick_view}}</span>
        </template>
      </el-table-column>
      <el-table-column label='审核备注' prop='delete_view' width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.delete_view}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请人' prop='create_name' width="100" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_name}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" :disabled="activeTableRow.cur_aud_level != 0 && activeTableRow.cur_aud_level != 3" icon="el-icon-edit-outline" @click.native="handleEditStar(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" :disabled="activeTableRow.deleted > 0?true:false" icon="el-icon-delete-solid" @click.native="handleDeleteStar(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.cur_aud_level == 0) || (activeTableRow.deleted < 0 || activeTableRow.aud_lv <= activeTableRow.deleted) || (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level - activeTableRow.deleted != 1))" @click.native="handleCheckStar(activeTableRow)">
          <span>通过</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.cur_aud_level == 0) || (activeTableRow.deleted < 0 || activeTableRow.aud_lv <= activeTableRow.deleted) || (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level - activeTableRow.deleted != 1))" @click.native="handleRejectStar(activeTableRow)">
          <span>驳回</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.deleted == 0 || activeTableRow.deleted == 5) ? true : (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level != Math.abs(activeTableRow.deleted)))" @click.native="handleRevoke(activeTableRow)">
          <span>撤销审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" @click.native="handleKolSimple(activeTableRow)" icon="el-icon-document">
          <span>审核记录</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleBasicInfo(activeTableRow)">
          <span>基础信息</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenInfo(activeTableRow)">
          <span>平台信息</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.is_bd == 0" size="mini" icon="el-icon-document" @click.native="handleBD(activeTableRow)">
          <span>BD信息</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 合作效果 -->
    <el-dialog :append-to-body="true" :title="'合作效果——'+resRedMan" :visible.sync="dialogTableVisible1" width="80%">
      <el-table :key="0" ref="table" :data="formdataResult" border fit stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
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
    <BDInfo ref="BDInfo" id="celebrity" />
    <!-- 批量审核 -->
    <el-dialog title="批量审核" :visible.sync="dialogVisibleCheck" width="600px" :append-to-body="true" :close-on-click-modal="false">
      <el-form class="ruleFormRemark" :model="ruleFormCheck" ref="ruleFormCheck" :rules="rulesruleFormCheck" label-position="right" label-width="120px">
        <el-form-item label="审核" prop="action_code">
          <el-radio v-trim v-model="ruleFormCheck.action_code" :label="1" @change="changeActionCode">通过</el-radio>
          <el-radio v-trim v-model="ruleFormCheck.action_code" :label="-1" @change="changeActionCode">驳回</el-radio>
        </el-form-item>
        <el-form-item label="备注" prop="request">
          <el-input type="textarea" :rows="4" v-trim v-model="ruleFormCheck.request"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCheck = false">取 消</el-button>
        <el-button type="primary" @click="handleCheckSubmit">确定</el-button>
      </span>
    </el-dialog>
    <InformationPlatform ref="InformationPlatform" :celebrityId="celebrity_id" :Name="activeTableRow.nick_name" :FansVoteEchartsId="'RedmanAuditList'" />
    <!-- 基础信息模块 -->
    <BasicInfoEditCommon ref="BasicInfoEditCommon" @handleComplateUpdate="handleComplateUpdate" :title="'编辑'" :titleName="1" :rowData="rowDataObj"></BasicInfoEditCommon>
    <!-- 审核驳回模块 -->
    <AdoptReject ref="AdoptReject" :apply_id="apply_id" :celebrity_id="celebrity_id" :price="price" @handleEmitAuit="handleEmitAuit"></AdoptReject>
    <!-- 审核记录 -->
    <AuditLogRecond ref="AuditLogRecond"></AuditLogRecond>
    <!-- 编辑直播内容 -->
    <EditLiveContent ref="EditLiveContent" :id="activeTableRow.id" @handleComplateUpdate="handleComplateUpdate"></EditLiveContent>
  </div>
</template>

<script>
import {
  GetInternetCelebrityList, // 获取红人信息
  InterUpdateCelebrityInfo, // 基础信息得编辑
  GetCelebrityByApplyId, // kol列表接口
  UpdateCelebrityToApply, // kol新增编辑确定
  AuditOneInPromotionApply, // kol审核驳回
  GetOperationHistoryList, // 单个kol审核日志
  GetCelebrityByNick, // kol查询红人
  GetUseableBrand, //获取品牌的接口
  FinishWorkById, // 点击推广完成按钮
  GetWorkListById, // 合作效果
  GetKolCompanyList, // 公司options
  AuditMultiInPromotionApply,
  CancelAuditOneInPromotionApply // 撤销审核
} from "@/api/media";
import { GetSkuByBrand, GetBaseDataByCodetype } from "@/api/common";
import { logList } from "@/api/log"; // 沟通记录
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import InformationPlatform from "./InformationPlatform";
import { parseTime, amountFormat } from "@/utils/index";
import BDInfo from "./BDInfo";
import BasicInfoEditCommon from "./BasicInfoEditCommon";
import AdoptReject from "./AdoptReject";
import AuditLogRecond from "./AuditLogRecond"; // 审核记录
import EditLiveContent from "./EditLiveContent"; // 编辑直播内容
export default {
  name: "redmanAuditList",
  components: {
    Pagination,
    Contextmenu,
    InformationPlatform,
    BDInfo,
    BasicInfoEditCommon,
    AdoptReject,
    AuditLogRecond,
    EditLiveContent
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
      rowDataObj: {},
      dialogTableVisible1: false, // 合作效果
      resRedMan: "",
      formdataResult: [],
      activeTableRow: {},
      listQuery: {
        type: 1,
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        audit_status: "-5",
        director_audit: -5, //主管审核-5
        brandmanager_audit: -5, // 品牌经理-5
        boss_audit: -5, // 老板审核-5
        wait_me_audit: 1, //待我审核
        apply_id: 0, // 查询全部
        year: parseTime(new Date(new Date().getTime()), "{y}"), // 年
        month: parseTime(new Date(new Date().getTime()), "{m}"), // 月
        deleted: "10" // 待我审核
      },
      loadingKolAudit: true, // loading
      workTypeList: [], // 合作形式
      plateformList: [], // 平台
      brandList: [], // 品牌
      list: [],
      formdata: [],
      tableKey: 0,
      total: 0,
      auditStatus: [
        {
          label: "待我审核",
          value: "10"
        },
        {
          label: "未审核",
          value: "0"
        },
        {
          label: "全部",
          value: "-5"
        },
        {
          label: "一级审核通过",
          value: "1"
        },
        {
          label: "一级审核未通过",
          value: "-1"
        },
        {
          label: "二级审核通过 ",
          value: "2"
        },
        {
          label: "二级审核未通过",
          value: "-2"
        },
        {
          label: "三级审核通过 ",
          value: "3"
        },
        {
          label: "三级审核未通过",
          value: "-3"
        }
      ],
      apply_id: null, // 审核驳回传入申请id
      celebrity_id: null, // 红人id
      brand: null, // 品牌
      price: "", // 价钱
      dialogVisibleCheck: false,
      refuseFlag: false, // 拒绝签约原因
      showTextfc: ["较差", "不好", "一般", "好", "很好"],
      multipleSelection: [],
      rulesruleFormCheck: {
        action_code: [
          { required: true, message: "请选择审核状态", trigger: "change" }
        ],
        request: [
          { required: true, message: "请填写审核备注", trigger: "change" }
        ]
      },
      ruleFormCheck: {},
      summary: false,
      summaryHeight: 0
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
    // 更新编辑后内容
    handleComplateUpdate() {
      this.getList();
    },
    //todos 输入数字和小数点
    handleKeyUp(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    getList() {
      this.loadingKolAudit = true;
      GetCelebrityByApplyId(this.listQuery).then(res => {
        this.loadingKolAudit = false;
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    sortChangeAudit(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList(this.listQuery);
    },
    handleSeleDele(val) {
      if (val == "10") {
        this.$set(this.listQuery, "wait_me_audit", 1);
      } else {
        this.$set(this.listQuery, "wait_me_audit", 0);
      }
    },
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
      GetBaseDataByCodetype({ codetype: "cele_work_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.workTypeList = response.data.res_content;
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
            this.plateformList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    
    },
    //!撤销审核
    handleRevoke(row) {
      this.$confirm("是否撤销审核?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.celebrity_id = row.celebrity_id;
          this.apply_id = row.apply_id;
          CancelAuditOneInPromotionApply({
            apply_id: this.apply_id,
            celebrity_id: this.celebrity_id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "撤销成功！"
              });
              this.getList(this.listQuery);
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消撤销操作"
          });
        });
    },
    // 编辑
    handleEditStar(row) {
      let rowData = Object.assign({}, row);
      this.apply_id = rowData.apply_id; // 申请id
      this.brand = rowData.brand; // 品牌
      this.$refs["EditLiveContent"].handleDiaOpenEditLive();
    },
    // 删除
    handleDeleteStar(row) {
      this.$confirm("确定删除吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          row.celebrity_id = -1;
          UpdateCelebrityToApply(row).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList(this.listQuery);
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    //!handleEmitAuit通过和驳回返回子组件方法
    handleEmitAuit(val) {
      this.getList(this.listQuery);
    },
    // 通过
    handleCheckStar(row) {
      this.celebrity_id = row.celebrity_id;
      this.apply_id = row.apply_id;
      this.price = row.price;
      this.$refs["AdoptReject"].handleDiaOpenRemark();
    },
    // 驳回
    handleRejectStar(row) {
      this.price = row.price;
      this.celebrity_id = row.celebrity_id;
      this.apply_id = row.apply_id;
      this.$refs["AdoptReject"].handleDiaOpenReject();
    },
    // 审核记录
    handleKolSimple(row) {
      this.$refs["AuditLogRecond"].handleDiaOpenLog(row);
    },
    // 右击基础信息
    handleBasicInfo(row) {
      GetInternetCelebrityList({
        nick_name: row.nick_name,
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        worked_before: "-1", // 是否合作
        is_inside: "-1", // 是否内部
        price_level: "", // 适合价格
        fans_sticky: "-1", // 粉丝粘性
        content_quality: "-1", // 内容质量
        have_intention: "-5"
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content.data_list[0];
          let rowData = Object.assign({}, data);
          this.rowDataObj = rowData;
          this.$refs["BasicInfoEditCommon"].handleDiaOpen();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //!编辑保存
    handleComplateUpdate() {
      this.getList(this.listQuery);
    },
    // kol 审核右击
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 审核多选
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    selectable(row, index) {
      if (
        !(
          row.cur_aud_level == 0 ||
          (row.deleted < 0 || row.aud_lv <= row.deleted) ||
          (row.cur_aud_level == 3
            ? false
            : row.cur_aud_level - row.deleted != 1)
        )
      ) {
        return true;
      } else {
        return false;
      }
    },
    // 批量审核
    handleCheck() {
      this.dialogVisibleCheck = true;
    },
    handleCheckSubmit() {
      this.$refs["ruleFormCheck"].validate(valid => {
        if (valid) {
          AuditMultiInPromotionApply({
            result: this.multipleSelection,
            request: this.ruleFormCheck.request,
            action_code: this.ruleFormCheck.action_code
          }).then(res => {
            this.dialogVisibleCheck = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "审核成功"
              });
              this.getList(this.listQuery);
            } else {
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
    changeActionCode() {
      if (this.ruleFormCheck.action_code == 1) {
        this.$set(this.ruleFormCheck, "request", "通过");
      }
      if (this.ruleFormCheck.action_code == -1) {
        this.$set(this.ruleFormCheck, "request", "驳回");
      }
    },
    // 打开平台信息
    handleOpenInfo(item) {
      this.celebrity_id = item.celebrity_id;
      this.$refs["InformationPlatform"].handleGetPlateRequest(
        item.celebrity_id
      );
    },
    //打开红人bd信息
    handleBD(row) {
      this.$refs["BDInfo"].handleBD(row);
    }
    // sum(val) {
    //   return val.reduce((prev, curr) => {
    //     const value = Number(curr);
    //     if (!isNaN(value)) {
    //       return prev + curr;
    //     } else {
    //       return prev;
    //     }
    //   }, 0);
    // },
    // getSummaries(param) {
    //   let { columns, data } = param;
    //   let sums = [];
    //   let values = {};
    //   values["price"] = data.map(item => Number(item["price"]));
    //   columns.forEach((column, index) => {
    //     if (index === 0) {
    //       sums[index] = "合计：";
    //       return;
    //     }
    //     switch (column.property) {
    //       case "price":
    //         sums[index] = this.amountFormat(this.sum(values["price"]));
    //         break;

    //       default:
    //         sums[index] = "";
    //         break;
    //     }
    //   });
    //   return sums;
    // }
  }
};
</script>
<style scoped>
.mb-10 {
  margin-bottom: 10px;
}
.mt-10 {
  margin-top: 10px;
}
.contracLog {
  border-top: 1px solid #ccc;
}
.commData {
  margin-top: 20px;
}
</style>