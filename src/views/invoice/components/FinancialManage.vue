<template>
  <div>
    <div class="filter-container">
      <el-select
        v-trim v-model="listQuery.invoice_from"
        filterable
        clearable
        placeholder="开票来源"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceFormList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.invoice_company"
        filterable
        clearable
        placeholder="开票单位"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceCompanyList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-input
        placeholder="原始订单号/红人合同号"
        v-trim v-model="listQuery.src_tids"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder="订单号/推广号"
        v-trim v-model="listQuery.trade_no"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim v-model="listQuery.platform_id_arr"
        clearable
        filterable
        multiple
        collapse-tags
        placeholder="平台类型"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in platform_id_list"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.shop_no"
        clearable
        filterable
        placeholder="选择店铺"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in shopList"
          :key="item.shop_no"
          :label="item.shop_name"
          :value="item.shop_no"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.invoice_status"
        filterable
        placeholder="开票状态"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceStatusList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.red_rush"
        filterable
        placeholder="发票类别"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <div class="dateStatus">
        <el-select v-trim v-model='listQuery.dateStatus' @change="handleSwitch" style="width:120px;font-size:14px;font-weight:700;" class="filter-item">
          <el-option v-for="item in dateStatusList" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </div>
      <div class="dateStatus" v-if="listQuery.dateStatus == '00'">
        <el-date-picker
          type="date"
          placeholder="申请时间始"
          v-trim v-model="listQuery.datetime_from"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          type="date"
          placeholder="申请时间止"
          v-trim v-model="listQuery.datetime_to"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
      </div>
      <div class="dateStatus" v-if="listQuery.dateStatus == '01'">
        <el-date-picker
          type="date"
          placeholder="开票时间始"
          v-trim v-model="listQuery.open_time_from"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          type="date"
          placeholder="开票时间止"
          v-trim v-model="listQuery.open_time_to"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
      </div>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
        >搜索</el-button
      >
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleExport"
        >导出</el-button
      >
    </div>
          
      
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      border
      fit
      highlight-current-row
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      style="width: 100%;"
      :height="height"
      header-cell-class-name="headerstyle"
    >
    <el-table-column
      label=" "
      type="index"
      width="50">
    </el-table-column>
    <el-table-column
      label="开票来源"
      prop="invoice_from"
      align="left"
      width="160"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.invoice_from | initInvoiceForm }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="原始订单号/红人合同号"
      sortable="custom"
      prop="src_tids"
      align="left"
      width="160"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.src_tids }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="订单号/推广号"
      sortable="custom"
      prop="trade_no"
      align="left"
      width="150"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.trade_no }}</span>
      </template>
    </el-table-column>
    <!-- <el-table-column
      label="订单状态"
      sortable="custom"
      prop="trade_status"
      align="center"
      width="100"
    >
      <template slot-scope="scope">
        <el-tag type="warning" v-if="scope.row.trade_status == '5'">已取消</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '10'">待付款</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '15'">等未付</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '16'">延时审核</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '19'">预订单前处理</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '20'">前处理</el-tag >
        <el-tag type="primary" v-if="scope.row.trade_status == '21'">委外前处理</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '22'">抢单前处理</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '25'">预订单</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '27'">待抢单</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '30'">待客审</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '35'">待财审</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '40'">待递交仓库</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '45'">递交仓库中</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '50'">已递交仓库</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '53'">未确认</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '55'">已审核</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '95'">已发货</el-tag>
        <el-tag type="success" v-if="scope.row.trade_status == '100'">已签收</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '105'">部分打款</el-tag>
        <el-tag type="success" v-if="scope.row.trade_status == '110'">已完成</el-tag>
      </template>
    </el-table-column> -->
    <el-table-column
      label="平台类型"
      sortable="custom"
      prop="platform_name"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.platform_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="合同主体"
      sortable="custom"
      prop="shop_name"
      align="left"
      width="150"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.shop_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票金额（元）"
      sortable="custom"
      prop="trade_amount"
      align="right"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ amountFormat(scope.row.trade_amount) }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="发票抬头"
      sortable="custom"
      prop="head_name"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.head_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="税号"
      sortable="custom"
      prop="duty_paragraph"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.duty_paragraph }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开户银行"
      sortable="custom"
      prop="deposit_bank"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.deposit_bank }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="银行账号"
      sortable="custom"
      prop="bank_account"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.bank_account }}</span>
      </template>
    </el-table-column>
    <el-table-column label='收件地址/电话' sortable="custom" align="center" :show-overflow-tooltip="true" width="130px">
      <template slot-scope="scope">
        <span>{{ scope.row.receiver_address }}/{{scope.row.receiver_mobile}}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="企业地址"
      sortable="custom"
      prop="company_address"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.company_address }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="企业电话"
      sortable="custom"
      prop="company_phone"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.company_phone }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="发票内容"
      sortable="custom"
      prop="company_phone"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <a
          href="javascript:void(0)"
          style="color: #4D939F;text-decoration:underline;"
          @click="downLoadinvoice(scope.row.id)"
          >PDF及明细下载</a
        >
      </template>
    </el-table-column>
    <el-table-column
      label="申请发票截图"
      align="center"
      width="100"
    >
      <template slot-scope="scope">
        <a :href="cdnUrl + scope.row.image_url" target="_blank">
          <img
            width="64"
            height="64"
            :src="
              cdnUrl +
              scope.row.image_url
            "
          />
        </a>
      </template>
    </el-table-column>
    <el-table-column
      label="开票单位"
      prop="invoice_company"
      align="left"
      width="150"
      show-overflow-tooltip
    >
      <template slot-scope="scope">
        <span>{{ scope.row.invoice_company | initInvoiceCompany }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="发票备注"
      sortable="custom"
      prop="remark"
      align="left"
      width="150"
      show-overflow-tooltip
    >
      <template slot-scope="scope">
        <span>{{ scope.row.remark }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票状态"
      sortable="custom"
      prop="invoice_status"
      align="center"
      width="160"
    >
      <template slot-scope="scope">
        <el-tag type="warning" v-if="scope.row.invoice_status == '08'">{{ scope.row.invoice_status | parseInvoiceStatus }}</el-tag>
        <el-tag type="primary" v-else>{{ scope.row.invoice_status | parseInvoiceStatus }}</el-tag>
        <el-popover placement="right" width="600" trigger="click" v-if="scope.row.invoice_status == '08'">
            <div style="max-height:600px;overflow-y:auto">
              <span>{{ scope.row.reject_remark }}</span>
              <div v-if="scope.row.reject_remark == 0">
                <span style="min-height:300px;text-algin:center;">暂无数据</span>
              </div>
            </div>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看原因</span>
        </el-popover>
      </template>
    </el-table-column>
    <el-table-column
      label="发票类别"
      sortable="custom"
      prop="red_rush"
      align="center"
      width="100"
    >
      <template slot-scope="scope">
        <el-tag type="primary" v-if="scope.row.red_rush == '0'"
          >正常</el-tag
        >
        <el-tag type="danger" v-if="scope.row.red_rush == '1'"
          >红冲</el-tag
        >
      </template>
     </el-table-column>
    <el-table-column
      label="发票代码"
      sortable="custom"
      prop="invoice_code"
      align="left"
      width="100"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.invoice_code }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="发票号码"
      sortable="custom"
      prop="invoice_no"
      align="left"
      width="150"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.invoice_no }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票人"
      sortable="custom"
      prop="open_user_name"
      align="left"
      width="100"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.open_user_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票时间"
      sortable="custom"
      prop="open_time"
      align="left"
      :formatter="parseTime"
      width="100"
    >
    </el-table-column>
    <el-table-column
      label="驳回人"
      sortable="custom"
      prop="reject_user_name"
      align="left"
      width="100"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.reject_user_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="驳回时间"
      sortable="custom"
      prop="reject_time"
      align="left"
      :formatter="parseTime"
      width="100"
    >
    </el-table-column>
      <!-- <el-table-column
        label="驳回原因"
        sortable="custom"
        prop="reject_remark"
        align="left"
        width="130"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.reject_remark }}</span>
        </template>
      </el-table-column> -->
      <el-table-column
        label="红冲备注"
        sortable="custom"
        prop="red_rush_remark"
        align="left"
        width="150"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <span>{{ scope.row.red_rush_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="申请人"
        sortable="custom"
        prop="create_user_name"
        align="left"
        width="100"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="申请时间"
        sortable="custom"
        prop="create_time"
        align="left"
        :formatter="parseTime"
        width="100"
      >
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="160">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-if="activeTableRow.show_reject"
          @click.native="handleReject(activeTableRow)"
        >
          <span>驳回</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-if="activeTableRow.show_set_open"
          @click.native="handleAlreadyOpenInvoice(activeTableRow)"
        >
          <span>设置已开票</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-if="activeTableRow.show_set_get"
          @click.native="handleExpressage(activeTableRow)"
        >
          <span>设置发票已取</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <!-- 驳回 -->
    <el-dialog  title="驳回发票申请" :visible.sync="dialogVisibleReject" width="700px" :append-to-body="true">
      <el-form
        :model="rejectFormData"
        ref="rejectForm"
        :rules="rejectRules"
        label-position="right"
        label-width="100px"
      >
        <el-form-item label="驳回原因" prop="reject_remark">
          <el-input
            type="textarea"
            placeholder="请输入驳回原因"
            :rows="4"
            v-trim v-model="rejectFormData.reject_remark"
          >
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleReject = false">取消</el-button>
        <el-button type="primary" @click="submitRejectApply()">驳回</el-button>
      </div>
    </el-dialog>
    <!-- 设置已开票 -->
    <el-dialog  title="提交发票号" :visible.sync="dialogVisibleInvoiceNo" width="80%" :append-to-body="true">
      <el-form
        :model="invoiceNoFormData"
        ref="invoiceNoForm"
        :rules="invoiceNoRules"
        label-position="right"
        label-width="100px"
      >
        <el-table key="1" :data="invoiceNoFormData.code_list" border fit stripe highlight-current-row style="width: 100%;" height="433">
          <el-table-column label="发票代码" prop="invoice_code" align="center">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.invoice_code" size="mini"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="发票号码" prop="invoice_no" align="center">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.invoice_no" size="mini"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="操作" prop="default_field_sort" width="350" align="left">
            <template slot-scope="scope">
              <el-button @click="handleAddRow(scope.row)">新增</el-button>
              <el-button type="primary" @click="handleCopyRow(scope.row)">复制整行</el-button>
              <el-button type="danger" @click="handleDeleteRow(scope.row)" v-if="scope.$index !== 0">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoiceNo = false">取消</el-button>
        <el-button type="primary" @click="submitInvoiceNoApply()">设置已开票</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetShopByUser, GetBaseDataByCodetype } from "@/api/common";
import * as invoiceManagement from "@/api/invoiceManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "Businessmanage",
  components: { Pagination, Contextmenu },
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
        direction: "",
        red_rush: -1,
        head_type: -1,
        page_type: 2, // 财务
        invoice_status: '01', // 开票状态
        invoice_type: 1, // 专用发票
        dateStatus:'00', // 开票时间或者申请时间
        datetime_from:'', // 申请时间始
        datetime_to:'', // 申请时间止
        open_time_from:'', // 开票时间始
        open_time_to:'', // 开票时间止
      }, //搜索条件
      list: [],
      activeTableRow: {},
      platform_id_list: [],
      shopList: [],
      invoiceList: [
        { label: "全部发票类别", value: -1 },
        { label: "正常", value: 0 },
        { label: "红冲", value: 1 }
      ],
      invoiceStatusList: [
        { label: "全部开票状态", value: "-1" },
        { label: "待开票", value: "01" },
        { label: "已开票", value: "02" },
        { label: "已取票", value: "03" },
        { label: "已完成", value: "04" },
        { label: "已驳回", value: "08" },
      ],
      invoiceFormList: [ // 开票来源
        {label: "订单", value: '0'},
        {label: "红人广告主", value: '1'}
      ],
      invoiceCompanyList: [ //开票单位
        {label: "全部开票单位", value: ''},
        {label: "上海缙嘉", value: '0'},
        {label: "上海缙添", value: '1'}
      ],
      dialogVisibleReject: false,
      dialogVisibleInvoiceNo: false,
      rejectFormData: {},
      rejectRules: {
        reject_remark: [
          { required: true, message: "请输入驳回原因", trigger: "blur" }
        ]
      },
      invoiceNoFormData: {
        code_list: [{
          invoice_no: "",
          invoice_code: "",
        }]
      },
      invoiceNoRules: {},
      cdnUrl:process.env.BASE_CDN_API,
      dateStatusList: [
        {
          label: "申请时间",
          value: "00"
        },
        {
          label: "开票时间",
          value: "01"
        }
      ], // 选择互斥日期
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
  filters: {
    parseInvoiceStatus(val) {
      switch(val){
        case "01":
          return "待开票"
          break;
        case "02":
          return "已开票"
          break;
        case "03":
          return "已取票"
          break;
        case "04":
          return "已完成"
          break;
        case "08":
          return "已驳回"
          break;
        case "09":
          return "已红冲"
          break;
      }
    },
    initInvoiceCompany(val) {
      switch(val) {
        case "0":
          return "上海缙嘉"
          break;
        case "1":
          return "上海缙添"
          break;
      }
    },
    initInvoiceForm(val) {
      switch(val) {
        case "0":
          return "订单"
          break;
        case "1":
          return "红人广告主"
          break;
      }
    }
  },
  methods: {
    // 申请时间与开票时间互斥
    handleSwitch(){
      this.listQuery.datetime_from = "";
      this.listQuery.datetime_to = "";
      this.listQuery.open_time_from = "";
      this.listQuery.open_time_to = "";
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      if(this.listQuery.platform_id_arr) {
        this.listQuery.platform_id = this.listQuery.platform_id_arr.join(',');
      }else {
        this.listQuery.platform_id = ""
      }
      invoiceManagement.GetPaperInvoiceToCustomer(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: "platform_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platform_id_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetShopByUser().then(response => {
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == "open_time") {
        if (row.open_time === "0001-01-01T00:00:00") {
          return "";
        } else {
          return parseTime(row.open_time, '{y}-{m}-{d}');
        }
      }
      if (column.property == "create_time") return parseTime(row.create_time, '{y}-{m}-{d}');
      if (column.property == "reject_time") return parseTime(row.reject_time, '{y}-{m}-{d}');
    },
    amountFormat,
    rowClass(row,index) {
      let _row = row.row;
      if(_row.invoice_status == '02' || _row.invoice_status == '03' || _row.invoice_status == '04') {
        if(_row.red_rush === 0) {
          return { "background-color": "#e5edf7" }
        }else {
          return { "background-color": "#fdf6f6" }
        }
      }
    },
    tableRowClassName(row,index) {
      let _row = row.row;
      if(_row.invoice_status == '02' || _row.invoice_status == '03' || _row.invoice_status == '04') {
        return "active-row"
      }
    },
    handleExport() {
      // 导出
      invoiceManagement.GetPaperInvoiceToCustomer({ ...this.listQuery, export_excel: 1 }).then(
        response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    downLoadinvoice(id) { // 下载发票内容
      invoiceManagement.GetPaperInvoiceToCustomer({ id: id, export_excel: 2 }).then(
        response => {
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    handleReject() { // 驳回
      this.dialogVisibleReject = true;
      this.rejectFormData = {};
      this.$nextTick(() => {
        this.$refs["rejectForm"].clearValidate();
      })
    },
    submitRejectApply() { // 驳回提交
      this.$refs["rejectForm"].validate(valid => {
        if(valid) {
          this.rejectFormData.id = this.activeTableRow.id;
          invoiceManagement.RejectInvoice(this.rejectFormData).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogVisibleReject = false;
              this.$message({
                type: "success",
                message: "驳回成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    handleExpressage(row) {  // 设置发票已取
      this.$confirm("确定设置发票已取?", "提示", {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        invoiceManagement.SetAlreadyGetInvoice({id: row.id}).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "设置成功"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {})
    },
    handleAlreadyOpenInvoice() { // 设置已开票
      this.dialogVisibleInvoiceNo = true;
      this.invoiceNoFormData = {
        code_list: [{
          invoice_no: "",
          invoice_code: "",
        }]
      };
      this.$nextTick(() => {
        this.$refs["invoiceNoForm"].clearValidate();
      })
    },
    handleAddRow() {
      this.invoiceNoFormData.code_list.push({
        invoice_no: "",
        invoice_code: "",
      })
    },
    handleCopyRow(item) {
      let obj = {
        invoice_code: item.invoice_code,
        invoice_no: item.invoice_no
      }
      this.invoiceNoFormData.code_list.push(obj)
    },
    handleDeleteRow(item) {
      let index = this.invoiceNoFormData.code_list.indexOf(item);
      if (index !== -1) {
          this.invoiceNoFormData.code_list.splice(index, 1)
      }
    },
    submitInvoiceNoApply() {
      this.invoiceNoFormData.id = this.activeTableRow.id;
      invoiceManagement.OpenInvoice(this.invoiceNoFormData).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "设置成功"
          });
          this.dialogVisibleInvoiceNo = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    }
  }
};
</script>

<style lang="scss" scoped>
// .el-table__body tr:hover>td {
// 		background-color: #134087 !important;
// 	}
// .el-table .active-row {
//   background-color: aquamarine;
// }
// .el-table .active-row td {
//   background-color: #acd0ce !important;
// }
.dateStatus {
  display: inline-block;
  vertical-align: middle;
}
.dateClass {
  display: inline-block;
  vertical-align: middle;
  width: 340px;
}
.dateClass span {
  vertical-align: middle;
  width: 60px;
}
.dateClass >>> .el-input__inner {
  vertical-align: middle;
  line-height: 28px;
}
</style>
