<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.receivables_company' clearable filterable placeholder='收款公司' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in receiveList" :key="item.name" :label="item.name" :value="item.name">
        </el-option>
      </el-select>
      <el-input placeholder='收款流水号' v-trim v-model='listQuery.receipts_order_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.currency_code' clearable filterable placeholder='币种' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='订单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='付款人' v-trim v-model='listQuery.payer' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='付款账号' v-trim v-model='listQuery.payer_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <div class="dateStatus">
        <span style="vertical-align: super;font-size:14px;">打款时间：</span>
        <el-date-picker v-trim v-model="listQuery.pay_time_start" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="起始时间" end-placeholder="结束时间"> </el-date-picker>
      </div>
      <el-select v-trim v-model='listQuery.delegate_flag' clearable filterable placeholder='委托协议标记' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in delegate_flagList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.pay_is_claimed' clearable filterable placeholder='认领状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in pay_is_claimedList" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
      </el-select>
      <el-input placeholder='收款银行账户号' v-trim v-model='listQuery.receivables_bank_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='收款银行' v-trim v-model='listQuery.receivables_bank' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='打款单号' v-trim v-model='listQuery.pay_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddPayment">添加打款</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">批量发布</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
      <el-table-column label='收款流水号' sortable="custom" width="160" prop='receipts_order_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.receipts_order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='收款公司' width="160" sortable="custom" prop='receivables_company' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.receivables_company }}</span>
        </template>
      </el-table-column>
      <el-table-column label='收款银行' sortable="custom" width="160" prop='receivables_bank' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.receivables_bank}}</span>
        </template>
      </el-table-column>
      <el-table-column label='收款账号' sortable="custom" width="140" prop='receivables_bank_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.receivables_bank_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='付款人' width="220" sortable="custom" prop='payer' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.payer}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打款账号' sortable="custom" width="140" prop='payer_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.payer_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='委托协议标记' width="120" sortable="custom" prop='delegate_url' align="center">
          <template slot-scope="scope">
            <el-tag type="success" v-if="scope.row.delegate_flag === 0">不需要</el-tag>
            <el-tag type="danger" v-if="scope.row.delegate_flag === 1">未上传</el-tag>
            <span v-if="scope.row.delegate_flag === 2" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.delegate_url)">查看文件</span>
          </template>
      </el-table-column>
      <el-table-column label='到账金额' sortable="custom" width="120" prop='amount' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.amount) }}</span>
        </template>
      </el-table-column> 
      <el-table-column label='币种' sortable="custom" width="120" prop='currency_code' align="center">
        <template slot-scope="scope">
          <span>{{scope.row.currency_code}}</span>
        </template>
      </el-table-column>
      <el-table-column label='收款日期' sortable="custom" width="120" prop='receivables_time' align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.receivables_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column> 
      <el-table-column label='认领状态' width="120" sortable="custom" prop='pay_is_claimed' align="center">
          <template slot-scope="scope">
              <el-tag type="danger" v-if="scope.row.pay_is_claimed == 0">未认领</el-tag>
              <el-tag type="success" v-if="scope.row.pay_is_claimed == 1">已认领</el-tag>
              <el-tag type="success" v-if="scope.row.pay_is_claimed == 2">部分认领</el-tag>
          </template>
      </el-table-column>
      <el-table-column label='订单号' sortable="custom" width="160" prop='trade_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='款项明细（备注）'  width="200" sortable="custom" prop='remark' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" :disabled="activeTableRow.pay_is_claimed == 0" @click.native="handleLook(activeTableRow)">
          <span>查看认领</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" :disabled="activeTableRow.pay_is_claimed == 0" v-if="checkPermissionByMeta('cancelClaimed',this.$route.meta.page_functions)==='9'?true:false" icon="el-icon-circle-close" @click.native="handleCencelCal(activeTableRow)">
          <span>取消认领</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-upload2" @click.native="handleUploadGate(activeTableRow)">
          <span>上传委托协议</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-circle-close" @click.native="handleDeleteArrival(activeTableRow)">
          <span>删除到账</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="上传" :visible.sync="dialogFormVisible1" :append-to-body="true" :close-on-click-modal="false" width="1300px">
      <el-form ref="send" label-position="left" label-width="90px" class="flex_start_start">
        <div class="upload-wrapper">
          <el-form-item label="下载模板：">
            <a target="view_window" :href="exampleFile">
              <i class="el-icon-document"></i>点击下载</a>
          </el-form-item>
          <el-form-item label="上传文件：">
            <UploadFile :files="file_url" v-if="dialogFormVisible1" id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='false' @changeFile="changeFile"></UploadFile>
          </el-form-item>
        </div>
        <div class="analysis-detail-wrapper">
          <el-form-item label="解析明细：">
            <div class="infinite-list-wrapper">
              <div style="height:200px;margin-bottom: 20px;overflow:auto">
                <ul
                  class="infinite-list"
                  v-infinite-scroll="getAnalysisDetail"
                  infinite-scroll-disabled="analysisDetailDisabled">
                  <li v-for="item in analysisDetailList" class="list-item" :key="item.item">{{ item.item }}{{ item.error_text }}</li>
                </ul>
                <p v-if="analysisDetailLoading">加载中...</p>
                <p v-if="noMore">没有更多</p>
              </div>
              <el-progress :text-inside="true" :stroke-width="20" :percentage="percentage" :format="percentageFormat"></el-progress>
            </div>
            <p v-if="analysisDetailCount">
              <span>共处理{{ analysisDetailCount }}条</span>
              <span>已处理{{ analysisDetailSuccess }}</span>
              <span style="color:red;">错误{{ analysisDetailError }}  </span>
            </p>
          </el-form-item>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="analysisDisabled" @click="canCelSave()">取消</el-button>
        <el-button type="primary" :disabled="analysisDisabled" @click="submitSave()">确认上传</el-button>
      </div>
    </el-dialog>
    <!-- 查看委托协议 -->
    <el-dialog title="委托协议" :close-on-click-modal="false" :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" width="700px">
      <div class="dia-content">
        <UploadFile :files="delegate_url" :maxFiles="9999" :disabled="true" :isAllow="false"></UploadFile>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 查看认领 -->
    <el-dialog title="查看认领" :close-on-click-modal="false" :visible.sync="dialogVisibleClaLook" width="700px" :append-to-body="true">
      <el-table v-loading="loadingClaLook" :key="3" :data="claListLook" border fit stripe highlight-current-row height="500" style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column label='支付单号' width="150" prop='src_trade_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.src_trade_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='单号' prop='src_tid' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.src_tid}}</span>
          </template>
        </el-table-column>
        <el-table-column label='金额' prop='amount' align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='付款类型' prop='pay_project_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_project_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='应收/实收' prop='pay_type' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_type?'实收':'应收'}}</span>
          </template>
        </el-table-column>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleClaLook = false">关 闭</el-button>
      </span>
    </el-dialog>
    <!-- 上传委托协议 -->
    <el-dialog title="上传委托协议" :close-on-click-modal="false" :visible.sync="dialogFormVisibleGate" :append-to-body="true" width="700px" >
      <div class="dia-content">
        <UploadFile :files="delegate_urlUpload" :maxFiles="9999" :disabled="true" :isAllow="true" @changeFile="changeFileGate"></UploadFile>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleGate = false">关闭</el-button>
        <el-button type="primary" @click="handleSaveGate">确认</el-button>
      </div>
    </el-dialog>
    <!-- 新增 -->
    <el-dialog title="添加打款" :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="收款方" prop="receivables_company">
          <el-select v-trim v-model="formdata.receivables_company" style="width:100%;" clearable filterable placeholder="请输入收款方">
            <el-option v-for="item in receiveList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="实收金额" prop="amount">
          <el-input placeholder="请输入实收金额" v-trim v-model="formdata.amount">
          </el-input>
        </el-form-item>
        <el-form-item label="打款流水号" prop="receipts_order_no" v-if="formdata.receivables_company !== '1'">
          <el-input placeholder="请输入打款流水号" v-trim v-model="formdata.receipts_order_no">
          </el-input>
        </el-form-item>
        <el-form-item label="收款银行账户号" prop="receivables_bank_no" v-if="formdata.receivables_company !== '1'">
          <el-input placeholder="请输入打款流水号" v-trim v-model="formdata.receivables_bank_no">
          </el-input>
        </el-form-item>
        <el-form-item label="收款时间" prop="receivables_time">
          <el-date-picker v-trim v-model='formdata.receivables_time' style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="选择收款时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="打款币种" prop="currency_code">
          <el-select v-trim v-model='formdata.currency_code' style="width:100%;" clearable filterable placeholder='打款币种'>
            <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="打款人" prop="payer">
          <el-input placeholder="请输入打款人" v-trim v-model="formdata.payer">
          </el-input>
        </el-form-item>
        <el-form-item label="打款账户" prop="payer_no" v-if="formdata.receivables_company !== '1'">
          <el-input placeholder="请输入打款账户" v-trim v-model="formdata.payer_no">
          </el-input>
        </el-form-item>
        <el-form-item label="我方银行账户" prop="receivables_bank">
          <el-select v-trim v-model='formdata.receivables_bank' style="width:100%;" clearable filterable placeholder='我方银行账户'>
            <el-option v-for="item in bankList" :key="item.id" :label="item.bank_name" :value="item.account_no">
            </el-option>
          </el-select>
        </el-form-item>
        <!-- formdata.receivables_company === '1'? false:true -->
        <el-form-item label="备注" prop="remark" :rules="[{required: true, message: '请输入备注', trigger: 'blur'}]">
          <el-input type="textarea" :rows="3" placeholder="请输入备注" v-trim v-model="formdata.remark">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')" :disabled="sendDisabled">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetFXTradesPayDataByPayNo, // 查看认领
  AddReceivablesInfoFromFinance, // 新增操作
  GetCommodityDemandPageList, // 列表
  DeleteReceivablesInfoFromFinance, // 删除到账
  CancelIs_claimed, // 取消认领
  UploadDelegateAgreementByid, // 上传委托协议
  ImportReceivablesInfoFromFinance,
  GetErroList,
  ConfirmReceivablesStatus,
  UpdateReceivablesStatus
} from "@/api/finance";
import { GetBaseDataByCodetype,GetOrgBankAccountList } from "@/api/common";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import Log from "@/components/Log";
export default {
  name: "PaymentReleased",
  components: { Pagination, Contextmenu, UploadFile, Log },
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
      analysisDetailLoading: false, // 解析明细滚动加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        pay_is_claimed: 0,
        pay_time_start:[],
      }, //搜索条件
      list: [],
      activeTableRow: {},
      currencyList:[],
      dialogFormVisible1: false,
      us_company: [],
      file_url: "",
      exampleFile:process.env.BASE_CDN_API+"/erpapi/Uploads/20200428/资金认领模板_9cb7d521-356b-4892-bc5a-41ff84e2f0c9_64e72fd6-0405-4340-873e-ef3389966cba.xls",
      // 委托协议标记
      delegate_flagList:[
        {
          name:'不需要',
          value: 0
        },
        {
          name: "未上传",
          value: 1
        },
        {
          name: "已上传",
          value: 2
        },
      ],
      // 认领状态
      pay_is_claimedList: [
        {
          value: 0,
          label: "未认领"
        },
        {
          value: 1,
          label: "已认领"
        },
        {
          value: 2,
          label: "部分认领"
        }
      ],
      delegate_url:'', // 查看委托协议
      dialogFormVisibleLookPic:false, // 查看委托协议
      dialogVisibleClaLook:false, // 查看认领
      claListLook:[], 
      loadingClaLook:false,
      dialogFormVisibleGate:false, // 上传委托协议
      delegate_urlUpload:'',
      bankList: [], // 我方银行账户
      receiveList:[], // 收款方
      analysisDetailList: [], // 解析明细list
      percentage: 0,
      analysisDetailCount: null,
      analysisDetailError: null,
      analysisDetailSuccess: null,
      total_count: 0,
      guid: '',
      page_size: 20, page_no: 1,
      dialogFormVisible:false, // 新增
      timer: null,
      analysisDisabled: false,
      sendDisabled: false,
      formdata:{
        receivables_bank_no:'', // 收款银行账户号
        receipts_order_no:'', // 打款流水号
        receivables_time:'', // 收款时间
        receivables_company:'', // 收款方
        receivables_bank:'', // 我方银行账户
        payer:'', // 打款人
        payer_no:'', // 打款账户
        currency_code:'', // 打款币种
        amount:'', // 实收金额
        remark:'', // 备注
      }, // 
      rules:{
        receivables_bank_no: [{required: true, message: "请输入收款银行账户号", trigger: "blur"}],
        receipts_order_no: [{required: true, message: "请输入打款流水号", trigger: "blur"}],
        receivables_time:[{required: true, message: "请选择收款时间", trigger: "change"}],
        receivables_company:[{required: true, message: "请选择收款方", trigger: "change"}],
        receivables_bank:[{required: true, message: "请选择我方银行账户", trigger: "change"}],
        payer:[{required: true, message: "请输入打款人", trigger: "blur"}],
        payer_no:[{required: true, message: "请输入打款账户", trigger: "blur"}],
        currency_code:[{required: true, message: "请选择打款币种", trigger: "change"}],
        amount:[{required: true, message: "请输入实收金额", trigger: "blur"}],
        // remark:[{required: true, message: "请输入备注", trigger: "blur"}],
      },
    } 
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
  computed: {
    noMore() {
      return this.analysisDetailList.length >= this.total_count;
    },
    analysisDetailDisabled() {
      return this.analysisDetailLoading || this.noMore
    }
  },
  methods: {
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({},this.listQuery);
      if (listQuery.pay_time_start.length > 0) {
        let s = listQuery.pay_time_start[0];
        let t = listQuery.pay_time_start[1];
        listQuery.pay_time_start = s;
        listQuery.pay_time_end = t;
      } else {
        listQuery.pay_time_start = "";
        listQuery.pay_time_end = "";
      }
      if(listQuery.delegate_flag !== 0 && listQuery.delegate_flag !== 1 && listQuery.delegate_flag !== 2){
        listQuery.delegate_flag = -1;
      }
      if(listQuery.pay_is_claimed !== 0 && listQuery.pay_is_claimed !== 1 && listQuery.pay_is_claimed !== 2){
        listQuery.pay_is_claimed = -1;
      }
      GetCommodityDemandPageList(listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: "currency" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // GetBaseDataByCodetype({ codetype: "us_company" }).then(response => {
      //   if (response.data.res_status_code == 0) {
      //     this.us_company = response.data.res_content;
      //   } else {
      //     this.$message({
      //       type: "error",
      //       message: response.data.res_message
      //     });
      //   }
      // });
      //!收款方下拉
      GetBaseDataByCodetype({ codetype: "paid_account" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.receiveList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetOrgBankAccountList({ corporation_type: 0 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.bankList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 列表查看委托协议
    handleLookPic(url){
      this.dialogFormVisibleLookPic = true;
      this.delegate_url = url;
    },
    //todos 添加打款
    handleAddPayment(){
      this.dialogFormVisible = true;
      this.sendDisabled = false;
      this.$nextTick(() => {
        this.$refs['send'].resetFields(); 
        this.$set(
              this.formdata,
              "receivables_bank",
              '433873845922'
          );
        this.$set(this.formdata, "receivables_company", '1');
      })
    },
    // 添加打款新增确定
    submitApply(){
      this.$refs['send'].validate((valid) => {
        if (valid) {
          this.sendDisabled = true;
          AddReceivablesInfoFromFinance(this.formdata).then(res => {
            if(res.data.res_status_code == 0){
              this.$message({
                type:'success',
                message:'新增成功！'
              })
              this.sendDisabled = false;
              this.dialogFormVisible = false;
              this.getList();
            }else{
              this.sendDisabled = false;
              this.$message({
                type:'error',
                message:res.data.res_message
              })
            }
          })
        } else {
          return false;
        }
      });
    },
    //取消认领
    handleCencelCal(row){
      this.$confirm('确定取消认领吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        CancelIs_claimed({
          id:row.id
        }).then(res => {
          if(res.data.res_status_code == 0){
            this.$message({
              type: 'success',
              message: '取消成功!'
            });
            this.getList();
          }else{
            this.$message({
              type:'error',
              message:res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        });          
      });
    },
    // 上传委托协议
    changeFileGate(i){
      this.delegate_urlUpload = i;
    },
    // 右击上传委托协议
    handleUploadGate(row){
      this.dialogFormVisibleGate = true;
      this.delegate_urlUpload = row.delegate_url;
    },
    // 上传委托协议的确定按钮
    handleSaveGate(){
      UploadDelegateAgreementByid({
        id:this.activeTableRow.id,
        delegate_url:this.delegate_urlUpload
      }).then(res => {
        if(res.data.res_status_code == 0){
           this.$message({
             type:'success',
             message:'保存成功！'
           })
           this.getList();
           this.dialogFormVisibleGate = false;
        }else{
           this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 删除到账 
    handleDeleteArrival(row){
      this.$confirm('确定删除到账吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteReceivablesInfoFromFinance({
          id:row.id
        }).then(res => {
          if(res.data.res_status_code == 0){
            this.$message({
                type: 'success',
                message: '删除成功!'
            });
            this.getList();
          }else{
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });          
      }); 
    },
    // 查看认领
    handleLook(row) {
      let pay_no = row.pay_no;
      this.dialogVisibleClaLook = true;
      this.loadingClaLook = true;
      GetFXTradesPayDataByPayNo({
        pay_no
      }).then(res => {
        this.loadingClaLook = false;
        if (res.data.res_status_code == 0) {
          this.claListLook = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 初始化解析数据
    handleClearAnalysisData() {
      this.analysisDetailLoading = false;
      this.analysisDetailList = []; // 解析明细list
      this.percentage = 0;
      this.analysisDetailCount = null;
      this.analysisDetailError = null;
      this.analysisDetailSuccess = null;
      this.total_count = 0;
      this.guid = '';
      this.page_size = 20;
      this.page_no = 1;
      this.analysisDisabled = false;
      clearInterval(this.timer); // 清空计数器
    },
    // 批量发布
    handleUpload() {
      this.dialogFormVisible1 = true;
      this.file_url = "";
      this.handleClearAnalysisData();
    },
    // 上传文件
    changeFile(i) {
      this.file_url = i;
      if(this.file_url!==''){
        this.handleImportFile();
      }else {
        this.handleClearAnalysisData();
      }
    },
    percentageFormat(percentage) {
      return `解析进度${percentage}%`;
    },
    // 上传解析
    handleImportFile() {
      this.setPercentage();
      this.analysisDetailLoading = true;
      this.analysisDisabled = true;
      ImportReceivablesInfoFromFinance({ file_path: this.file_url }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.analysisDetailCount = response.data.res_content.count;
            this.analysisDetailError = response.data.res_content.error;
            this.analysisDetailSuccess = response.data.res_content.success;
            this.guid = response.data.res_content.guid;
            this.getErroList();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    // 获取解析结果
    getErroList() {
      GetErroList({batch_number: this.guid, page_size: this.page_size, page_no: this.page_no}).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.analysisDisabled = false;
            clearInterval(this.timer); // 清空计数器
            this.percentage = 100;
            let list = response.data.res_content.data_list;
            this.total_count = response.data.res_content.total_count;
            this.analysisDetailList = this.analysisDetailList.concat(...list);
            this.analysisDetailLoading = false;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    setPercentage() {
      let that = this;
      this.timer = setInterval(function() {
        if(that.percentage <= 90) {
          that.percentage += 2;
        }
      },500)
    },
    submitSave() {
      ConfirmReceivablesStatus({ show_id: this.guid }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.dialogFormVisible1 = false;
            this.$message({
              type: "success",
              message: "保存成功",
              showClose: true
            });
            this.file_url = "";
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    canCelSave() {
      this.dialogFormVisible1 = false;
      
      // UpdateReceivablesStatus({ show_id: this.guid }).then(
      //   response => {
      //     if (response.data.res_status_code == 0) {
      //       this.dialogFormVisible1 = false;
      //       this.$message({
      //         type: "success",
      //         message: "保存成功",
      //         showClose: true
      //       });
      //     } else {
      //       this.$message({
      //         type: "error",
      //         message: response.data.res_message
      //       });
      //     }
      //   }
      // );
    },
    // 解析下拉加载
    async getAnalysisDetail() {
      if(this.file_url == "") return
      this.analysisDetailLoading = true;
      this.page_no = this.page_no + 1; 
      await this.getErroList();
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
    parseTime,
    amountFormat
  }
};
</script>

<style lang="scss" scoped>
.dateStatus {
  display: inline-block;
  vertical-align: middle;
}
.analysis-detail-wrapper{
  flex: 1;
}
.analysis-detail-wrapper{
  .infinite-list-wrapper{
    padding: 10px;
    border: 1px solid #EBEEF5;
    .infinite-list{
      width: 100%;
      padding: 0;
      margin: 0;
      list-style: none;
      li{
        color: red;
        width: 100%;
      }
    }
  }
}
</style>

