<template>
  <div class="stay-open-invoice">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.shop_name' clearable filterable placeholder='店铺名称' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item,index) in shop_list" :key="index" :label="item.shop_name" :value="item.shop_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.company_name' clearable filterable placeholder='单位名称' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item,index) in compay_list" :key="index" :label="item.company_name" :value="item.company_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.phone' clearable filterable placeholder='收件人电话' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item,index) in phone_list" :key="index" :label="item.phone" :value="item.phone">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.applicate_user_id' clearable filterable placeholder='申请人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item) in apply_user_list" :key="item.id" :label="item.user_name" :value="item.id">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddInvoice">发票申请</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-summaryHeight" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle" :summary-method="getSummaries" :show-summary="summary" >
      <el-table-column label='快递信息' sortable="custom" prop='invoice_status' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{scope.row.express_company_name}}<br>{{scope.row.express_order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='开票状态' sortable="custom" prop='invoice_status' align="center" width="100px">
        <template slot-scope="scope">
          <span v-if="scope.row.invoice_status == '02'">已开票</span>
          <span v-if="scope.row.invoice_status == '03'">已确认</span>
          <span v-if="scope.row.invoice_status == '04'">发票已寄</span>
        </template>
      </el-table-column>
      <el-table-column label='开票人' sortable="custom" prop='issuer_name' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.issuer_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请时间' sortable="custom" prop='applicate_time' align="center" :formatter="parseTime" width="100px">
      </el-table-column>
      <el-table-column label='申请人' sortable="custom" prop='apply_user_name' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.apply_user_name}}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='所属部门' sortable="custom" prop='department_name' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.department_name}}</span>
        </template>
      </el-table-column> -->
      <el-table-column label='账户来源' sortable="custom" prop='account_type' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.account_type | getaccount_type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='账户类型' sortable="custom" prop='account_type' align="center" width="100px">
        <template slot-scope="scope">
          <span v-if="scope.row.company_type==='01'">企业</span>
          <span v-if="scope.row.company_type==='02'">个人</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺名称' sortable="custom" prop='shop_name' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='订单编号/收款单单号' width="200px" sortable="custom" prop='trade_no' align="center" :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label='发票种类' sortable="custom" prop='invoice_type' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_type | getinvoice_type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='单位名称' sortable="custom" prop='company_name' align="center" width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.company_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='地址、电话' sortable="custom" align="center" :show-overflow-tooltip="true" width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_address }}<br>{{scope.row.phone}}</span>
        </template>
      </el-table-column>
      <el-table-column label='纳税人识别号' sortable="custom" prop='taxpayer_identifier' align="center" width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.taxpayer_identifier}}</span>
        </template>
      </el-table-column>
      <el-table-column label='开户行及账户' sortable="custom" align="center" :show-overflow-tooltip="true" width="160px">
        <template slot-scope="scope">
          <span>{{ scope.row.bank}}<br>{{scope.row.account}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请金额' sortable="custom" prop='trade_amount' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_amount}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center" :show-overflow-tooltip="true" width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='开票明细' sortable="custom" prop='file_address' align="center" width="100px">
        <template slot-scope="scope">
          <a :href="scope.row.file_address" style=""><svg-icon class-name="link" icon-class="link" /> 点击下载</a>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleSendBtn(activeTableRow)"
        >
          <span v-if="activeTableRow.express_company_name && activeTableRow.express_order_no">修改快递信息</span>
          <span v-else>寄发票</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="titleName" :visible.sync="dialogVisible" width="900px" :append-to-body="true">
      <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="150px">
        <el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="帐户名称" prop="account_type" label-width="180px">
                <el-select v-trim v-model='account_type' clearable filterable placeholder='帐户名称' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" @change="change">
                  <el-option v-for="(item, index) in accountname_list" :key="index" :label="item.account_name" :value="`${item.account_name}|${item.is_df}`">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="开票单位" prop="company_name" label-width="180px">
                <el-select v-trim v-model='ruleForm.company_name' clearable filterable placeholder='开票单位' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="(item,index) in companyname_list" :key="index" :label="item.company_name" :value="item.company_name">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="" label-width="0px">
                <el-button @click="handleAddNewinvoice">新增开票信息</el-button>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- <el-col :span="24">
             <el-form-item label="新增开票信息" label-width="180px">
              <el-button @click="handleAddNewinvoice">新增开票信息</el-button>
            </el-form-item>
          </el-col> -->
          <el-row>
            <el-col :span="12">
              <el-form-item label="账单类型" prop="bill_type" label-width="180px">
                <el-select v-trim v-model='ruleForm.bill_type' clearable filterable placeholder='账单类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="(item,index) in bill_list" :key="index" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <!-- 订单编号/收款单单号  label-width="180px" -->
                <el-form-item label="" prop="trade_no" label-width="0px">
                <el-input
                  placeholder="请输入订单编号/收款单单号"
                  style="width:200px;"
                  v-trim v-model="ruleForm.trade_no">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- <el-col :span="24">
            <el-form-item label="所属部门" prop="applicate_user_department" label-width="180px">
              <el-select v-trim v-model='ruleForm.applicate_user_department' clearable filterable placeholder='所属部门' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="(item,index) in applicate_user_department_list" :key="index" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col> -->
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark" label-width="180px">
                <el-input
                  type="textarea"
                  :rows="2"
                  placeholder="请输入内容"
                  v-trim v-model="ruleForm.remark">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleReset">重 置</el-button>
        <el-button type="primary" @click="handleSubmit" :disabled="isdisabled">提交</el-button>
      </span>
    </el-dialog>
    <!-- 开票信息 -->
    <el-dialog  title="新增开票信息" :visible.sync="dialogVisibleInvoice" width="700px" :append-to-body="true" :before-close="handleClose">
      <el-form
        class="invoiceForm"
        :model="invoiceForm"
        ref="ruleinvoiceForm"
        :rules="invoiceRules"
        label-position="right"
        label-width="150px"
      >
        <el-alert title="注：个人只能开个人增值税普通发票，企业可开增值税专用发票/普通发票" style="margin:0 0 20px 0" type="warning" show-icon></el-alert>
        <el-form-item label="帐户类型" prop="company_type">
          <el-select v-trim v-model="invoiceForm.company_type" clearable filterable placeholder="请选择" style="width:85%;">
            <el-option v-for="item in company_list" :key="item.name" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="开票人姓名" prop="company_name">
          <el-input v-trim v-model="invoiceForm.company_name" placeholder="请输入开票人姓名" style="width:85%;"></el-input>
        </el-form-item>
        <el-form-item label="发票种类" prop="invoice_type" v-if="invoiceForm.company_type==='01'">
          <el-select v-trim v-model="invoiceForm.invoice_type" clearable filterable placeholder="请选择" style="width:85%;">
              <el-option v-for="item in invoice_kind_list" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="纳税人识别号" prop="taxpayer_identifier" v-if="invoiceForm.company_type==='01'">
          <el-input v-trim v-model="invoiceForm.taxpayer_identifier" placeholder="请输入纳税人识别号" style="width:85%;"></el-input>
        </el-form-item>
        <el-form-item label="收件地址" prop="receive_address">
          <el-input v-trim v-model="invoiceForm.receive_address" placeholder="请输入收件地址" style="width:85%;"></el-input>
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-trim v-model="invoiceForm.phone" placeholder="请输入联系电话" style="width:85%;"></el-input>
        </el-form-item>
        <el-form-item label="开户行" prop="bank" v-if="invoiceForm.company_type==='01'">
          <el-input v-trim v-model="invoiceForm.bank" placeholder="请输入开户行信息" style="width:85%;"></el-input>
        </el-form-item>
        <el-form-item label="开户帐号" prop="account" v-if="invoiceForm.company_type==='01'">
          <el-input v-trim v-model="invoiceForm.account" placeholder="请输入开户行帐号" style="width:85%;"></el-input>
        </el-form-item>
      </el-form>
      <div class="footer-wrapper">
        <span slot="footer" class="dialog-footer">
          <el-button @click="handleResetInvoice">重 置</el-button>
          <el-button type="primary" @click="handleSubmitInvoice">提交</el-button>
        </span>
      </div>
    </el-dialog>
    <!-- 快递信息 -->
    <el-dialog title="快递信息" :visible.sync="dialogVisibleExpressage" width="600px" :append-to-body="true">
      <el-form class="expressage-ruleForm" :model="expressageRuleForm" ref="expressage-ruleForm" :rules="expressageRules" label-position="right">
        <el-form-item label="快递名称" prop="express_company_name" label-width="180px">
          <el-input
            placeholder="请输入内容"
            style="width:200px;"
            v-trim v-model="expressageRuleForm.express_company_name">
          </el-input>
        </el-form-item>
        <el-form-item label="快递单号" prop="express_order_no" label-width="180px">
          <el-input
            placeholder="请输入内容"
            style="width:200px;"
            v-trim v-model="expressageRuleForm.express_order_no">
          </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleExpressage = false">取 消</el-button>
        <el-button type="primary" @click="handleSendSubmit">提 交</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import * as distribution from "@/api/distribution";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "StayOpenInvoice",
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
    type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      dialogVisible: false,
      dialogVisibleInvoice: false,
      dialogVisibleExpressage: false,
      isdisabled: false,
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        shop_name: "", // 店铺名称 
        company_name:"", // 单位名称
        phone: "", // 收件人电话
        applicate_user_id: "", // 申请人
        invoice_status: "02" // 待开票
      }, //搜索条件
      list: [], 
      compay_list: [],
      phone_list: [],
      accountname_list: [],
      companyname_list: [],
      shop_list: [],
      apply_user_list: [],
      bill_list: [{label: "订单", value: "01"}, {label: "收款单", value: "02"}],
      company_list: [ // 单位名称
        {
          name: "企业",
          value: "01"
        },
        {
          name: "个人",
          value: "02"
        }
      ],
      invoice_kind_list: [ // 发票种类
        {
          name: "增值税普通发票",
          value: "01"
        },
        {
          name: "增值税专用发票",
          value: "02"
        }
      ],
      account_type: "", // 账户名称和代发类型
      rules: {
        account_type: [{ required: true, message: "请选择帐户名称", trigger: "change" }],
        company_name: [{ required: true, message: "请选择开票单位", trigger: "change" }],
        bill_type: [{ required: true, message: "请选择账单类型", trigger: "change" }],
        trade_no: [{ required: true, message: "请输入订单编号/收款单单号", trigger: "blur" }],
        // applicate_user_department: [{ required: true, message: "请选择所属部门", trigger: "change" }]
      },
      ruleForm: {
        seller_nickname: "",
        account_type: "",
        company_name: "",
        bill_type: "",
        remark: "",
        trade_no: "",
        // applicate_user_department: ""
      },
      applicate_user_department_list: [
        {
          label: "平台",
          value: "平台"
        },
        {
          label: "代发",
          value: "代发"
        },
        {
          label: "分销",
          value: "分销"
        }
      ],
      titleName: "发票申请",
      invoiceForm: {
        company_type: "01",
        account_type: "0", // 分销0 代发1 小程序2
        invoice_type: "",
        company_name: "",
        taxpayer_identifier: "",
        receive_address: "",
        phone: "",
        bank: "",
        account: ""
      },
      invoiceRules: {
        company_name: [
          { required: true, message: "请输入开票人姓名", trigger: "blur" }
        ],
        invoice_type: [
          { required: true, message: "请选择发票种类", trigger: "change" }
        ],
        receive_address: [
          { required: true, message: "请输入收件地址", trigger: "blur" }
        ],
        company_type: [
          { required: true, message: "请输入帐户类型", trigger: "blur" }
        ],
        phone: [
          { required: true, message: "请输入联系电话", trigger: "blur" }
        ],
        bank: [
          { required: true, message: "请输入开户行信息", trigger: "blur" }
        ],
        account: [
          { required: true, message: "请输入开户行帐号", trigger: "blur" }
        ]
      },
      expressageRules: {
        express_company_name: [
          { required: true, message: "请输入快递名称", trigger: "blur" }
        ],
        express_order_no: [
          { required: true, message: "请输入快递单号", trigger: "blur" }
        ],
      },
      expressageRuleForm: {
        id: "",
        express_company_name: "",
        express_order_no: ""
      },
      summary: false,
      summaryHeight: 0
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      distribution.GetApplicateInvoice(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.table) { 
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight=1;
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getInfo() {
      distribution.GetCompanyName().then(res => { // 店铺名称
        if (res.data.res_status_code == 0) {
          this.compay_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      distribution.GetReceiverPhone().then(res => { // 收件人电话
        if (res.data.res_status_code == 0) {
          this.phone_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      distribution.GetAccountName().then(res => { // 账户名称
        if (res.data.res_status_code == 0) {
          this.accountname_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
      distribution.GetShopName().then(res => { // 店铺名称
        if (res.data.res_status_code == 0) {
          this.shop_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
      distribution.GetApplyUser().then(res => { // 申请人名称
        if (res.data.res_status_code == 0) {
          this.apply_user_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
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
    handleAddInvoice() { // 发票申请
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
      })
    },
    handleReset() {
      this.$refs["ruleForm"].resetFields();
    },
    handleSubmit() {
      this.$refs["ruleForm"].validate(valid => {
        if(valid) {
           this.isdisabled = true;
          distribution.ApplicateInvoice(this.ruleForm).then(res => {
             this.isdisabled = false;
            if (res.data.res_status_code == 0) {
              this.$refs["ruleForm"].resetFields();
              this.getList();
              this.dialogVisible = false;
              // this.$router.push({
              //   name: "InvoiceIn",
              //   query: {
              //     t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
              //   }
              // })
              this.$message({
                type: "success",
                message: "保存成功"
              });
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
    change() {
      this.ruleForm.company_name = "";
      if(this.account_type) {
        [this.ruleForm.seller_nickname, this.ruleForm.account_type] = this.account_type.split('|');
        this.handleGetCompany();
      }
    },
    handleGetCompany() {
      let obj = {
        seller_nickname: this.ruleForm.seller_nickname,
        account_type: this.ruleForm.account_type
      }
      distribution.GetCompanyName(obj).then(res => {
        if (res.data.res_status_code == 0) {
          this.companyname_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    handleAddNewinvoice() {
      this.dialogVisibleInvoice = true;
      this.$nextTick(() => {
        this.$refs["ruleinvoiceForm"].resetFields();
      })
    },
    // 关闭新增发票dialog
    handleClose() {
      this.$refs["ruleinvoiceForm"].resetFields();
      this.dialogVisibleInvoice = false;
    },
    handleResetInvoice() {
      this.$refs["ruleinvoiceForm"].resetFields();
    },
    handleSubmitInvoice() {
      this.$refs["ruleinvoiceForm"].validate(valid => {
        if(valid) {
          if(this.account_type) {
            [this.invoiceForm.seller_nickname, this.invoiceForm.account_type] = this.account_type.split('|');
          }else {
            this.$message({
              type: "error",
              message: "请选择账户名称后再添加开票信息"
            });
            return false;
          }
          distribution.AddInvoceMessage(this.invoiceForm).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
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
    handleSendBtn(row) { // 寄发票
      this.dialogVisibleExpressage = true;
      this.$nextTick(() => {
        this.$refs['expressage-ruleForm'].resetFields();
        this.expressageRuleForm.id = row.id;
        this.expressageRuleForm.express_company_name = row.express_company_name;
        this.expressageRuleForm.express_order_no = row.express_order_no;
      })
    },
    handleSendSubmit() { // 确定寄发票
    this.$refs["expressage-ruleForm"].validate(valid => {
      if(valid) {
        distribution.MailInvoice(this.expressageRuleForm).then(res => {
          if (res.data.res_status_code == 0) {
            this.dialogVisibleExpressage = false;
            this.getList();
            this.$message({
              type: "success",
              message: "保存成功"
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }else {
        return false
      }
    })
      
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values['trade_amount'] = data.map(item => Number(item['trade_amount']));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：';
          return;
        }
        switch (column.property) {
          case 'trade_amount':
            sums[index] = this.sum(values['trade_amount']);
            sums[index] = this.amountFormat(sums[index]);
            break;

          default:
            sums[index] = "";
            break;
        }
      })
      return sums;
    },
    amountFormat,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == 'applicate_time') return parseTime(row.applicate_time);
    }
  },
  filters: {
    getinvoice_type(val) {
      return val === "01" ? "增值税普通发票" : "增值税专用发票"
    },
    getaccount_type(val) {
      switch(val) {
        case "0":
          val = "分销"
        break
        case "1":
         val = "代发"
        break
        case "2":
         val = "小程序"
        break
      }
      return val;
    }
  }
};
</script>

<style lang="scss" scoped>
.footer-wrapper {
  text-align: right;
}
</style>
