<!-- 月度账务列表 -->
<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable multiple placeholder="选择店铺" class="wth_150 filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
      </el-select>
      <el-input v-trim v-model="listQuery.provider_name" placeholder="供应商名称" clearable filterable class="wth_150 filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.nick_name" placeholder="红人昵称" clearable filterable class="wth_150 filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker v-trim v-model="listQuery.month" type="month" placeholder="选择月份" style="width: 150px;vertical-align: middle" class="filter-item" value-format="yyyy-MM" />
      <el-select v-trim v-model="listQuery.settlement_type" clearable filterable placeholder="结算类型" class="wth_150 filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.settlement_bill_template" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select v-trim v-model="listQuery.statement_status" clearable filterable placeholder="结算单状态" class="wth_150 filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.monthly_statement_status" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select v-trim v-model="listQuery.payment_status" clearable filterable placeholder="付款状态" class="wth_150 filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.monthly_payment_status" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select v-trim v-model="listQuery.invoice_status" clearable filterable placeholder="开票状态" class="wth_150 filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.monthly_invoice_status" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
      <el-button v-waves type="primary" icon="el-icon-upload2" class="filter-item" @click="handleUpload">上传</el-button>
      <el-button v-waves type="primary" icon="el-icon-download" class="filter-item" @click="handleDownload">生成账单</el-button>
      <!-- <el-button v-waves type="primary" icon="el-icon-download" class="filter-item" @click="handleDownload2(0)">压缩包下载</el-button> -->
      <!-- <el-button v-waves type="primary" icon="el-icon-download" class="filter-item" @click="handleDownload2(1)">迅雷下载</el-button> -->
      <el-button v-waves type="primary" icon="el-icon-upload2" class="filter-item" @click="handleCostUpload">上传红人推广费</el-button>
      <el-button v-waves type="primary" icon="el-icon-upload2" class="filter-item" @click="handlePaymentUpload">上传公司垫付</el-button>
      <el-button v-waves type="primary" icon="el-icon-download" class="filter-item" @click="handleExport('online_retailers')">导出</el-button>
      <!-- addTask -->
      <!-- <el-button v-waves  type="primary"  @click="addTask">弹窗打开</el-button> -->
      <el-input id="link" ref="link" v-trim v-model="link" type="textarea" class="none_input" />
    </div>
    <el-row v-if="isShowSelection&&multipleSelection.length>0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button round @click="createPremenyOrder('createRedManPaymentOrder')">创建付款单</el-button>
          <el-button v-waves round @click="createInvioce('createRedManInvoice')">创建发票</el-button>
          <el-button v-waves round @click="handleSendBill()">发送账单</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :list-query="listQuery"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :selection="true"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="status" slot-scope="slotProps">
        <el-tag v-if="slotProps.row.status=='0'" type="primary">待处理</el-tag>
        <el-tag v-if="slotProps.row.status=='30'" type="primary">待生成报表</el-tag>
        <el-tag v-if="slotProps.row.status=='40'" type="primary">规则待审核</el-tag>
        <el-tag v-if="slotProps.row.status=='50'" type="primary">账单待确认</el-tag>
        <el-tag v-if="slotProps.row.status=='60'" type="success">待付款</el-tag>
        <el-tag v-if="slotProps.row.status=='70'" type="primary">付款审核中</el-tag>
        <el-tag v-if="slotProps.row.status=='80'" type="primary">已付款</el-tag>
        <el-tag v-if="slotProps.row.status=='90'" type="primary">已收款</el-tag>
        <el-tag v-if="slotProps.row.status=='75'" type="success">部分付款</el-tag>
      </template>
      <template slot="is_processed" slot-scope="slotProps">
        <el-tag v-if="slotProps.row.is_processed=='0'" type="primary">未全部处理</el-tag>
        <el-tag v-if="slotProps.row.is_processed=='1'" type="success ">全部处理</el-tag>
      </template>
      <template slot="settlement_url" slot-scope="slotProps">
        <a v-show="slotProps.row.settlement_url" :href="'http://cdn.upyun.mallimg.shjinjia.com.cn/'+slotProps.row.settlement_url"><svg-icon class-name="link" icon-class="link" /> 点击下载</a>
      </template>
      <template slot="final_settlement_url" slot-scope="slotProps">
        <a v-show="slotProps.row.final_settlement_url" :href="'http://cdn.upyun.mallimg.shjinjia.com.cn/'+slotProps.row.final_settlement_url"><svg-icon class-name="link" icon-class="link" /> 点击下载</a>
      </template>
    </CommonTable>

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.co_order_id" size="mini" icon="el-icon-view" @click.native="handleGetDetail(activeTableRow)">
          <span>查看账单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleCreateFinalStatement(activeTableRow)">
          <span>生成结算单</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status == '30'" size="mini" icon="el-icon-edit-outline" @click.native="handleSubmitRuleApply(activeTableRow)">
          <span>提交规则申请</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status == '40'" size="mini" icon="el-icon-edit-outline" @click.native="handleCheck(activeTableRow)">
          <span>审核结算配置</span>
        </el-dropdown-item>
        <!-- todo v-if="activeTableRow.status == '40'"    -->
        <!-- 状态=待确认 并且 付款金额=0 启用 -->
        <el-dropdown-item :disabled="!(activeTableRow.status ==50&&activeTableRow.paid_amount==0)" size="mini" icon="el-icon-edit-outline" @click.native="addTask(activeTableRow)">
          <span>确定为最终版本</span>
        </el-dropdown-item>
        <!-- 当账单状态为已确认时且付款状态为未付款时，反确认最终版本 启用 -->
        <el-dropdown-item :disabled="!(activeTableRow.status===60&&activeTableRow.payment_status === 0)" size="mini" icon="el-icon-edit-outline" @click.native="deAddTask(activeTableRow)">
          <span>反确认最终版本</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view">
          <span>查看商品成本</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item v-if="activeTableRow.status == '60'" size="mini" icon="el-icon-edit-outline" @click.native="handleApplyPayment(activeTableRow)">
          <span>申请付款</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status == '60' || activeTableRow.status == '99'" size="mini" icon="el-icon-edit-outline" @click.native="handleDownloadItem(activeTableRow)">
          <span>上传发票</span>
        </el-dropdown-item> -->
        <!-- <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleDownloadItem(activeTableRow)">
          <span>生成账单</span>
        </el-dropdown-item> -->
        <!-- <el-dropdown-item size="mini" icon="el-icon-upload2" @click.native="handleUploadItem(activeTableRow)">
          <span>上传最终账单</span>
        </el-dropdown-item> -->

        <!-- addTask -->
        <!-- <el-dropdown-item size="mini" icon="el-icon-upload2" @click.native="addTask(activeTableRow)">
          <span>上传最终账单</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="monthly_settlement_progress_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogCompactVisible" :append-to-body="true" title="文件" width="55%">
      <div style="min-height:300px">
        <UploadFile v-if="dialogCompactVisible" id="compact" :files="compact" :filenames="compact_name" :accepted-files="'.xlsx,.csv'" :max-files="9999" :disabled="true" @changeFile="changeCompact" @changeFileName="changeCompactFileName" />
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCompactVisible = false">关闭</el-button>
        <el-button type="primary" @click="submitCompact()">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="上传最终账单" width="55%">
      <el-form ref="send" label-position="right" label-width="100px">
        <el-form-item label="结算金额" prop="final_settlement_amount">
          <el-input v-trim v-model="final_settlement_amount" type="text" placeholder="结算金额" />
        </el-form-item>
        <el-form-item label="上传账单" prop="final_settlement_url">
          <UploadFile v-if="dialogFormVisible" id="logo" :files="fileslist" :filenames="filename" :accepted-files="'.xlsx,.csv,.pdf,.jpg'" :max-files="9999" :disabled="true" @changeFile="changeFile" @changeFileName="changeFileName" />
        </el-form-item>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
        <el-button type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
    <!-- 发送账单 -->
    <el-dialog :visible.sync="dialogSendBillVisible" :append-to-body="true" title="提示" width="1200px" top="2vh">
      <div style="padding-bottom: 10px;">此操作将会给以下红人发送邮件，确认操作？</div>
      <el-form v-loading="sendBillLoading" ref="sendBill" :model="sendBillFormdata" label-position="right" label-width="100px">
        <el-table
          ref="table1"
          :key="1"
          :data="sendBillFormdata.list"
          border
          fit
          stripe
          highlight-current-row
          height="600"
          style="width: 100%;"
          header-cell-class-name="headerstyle2"
          class="tableStyle3">
          <template>
            <el-table-column :sortable="false" label="操作" prop="" align="left" width="50">
              <template slot-scope="scope">
                <span v-if="sendBillFormdata.list.length>1" class="el-icon-delete" style="color:#f56c6c;cursor:pointer;" @click="handleDeleteRecord(scope.$index,scope.row)"></span>
              </span></template>
            </el-table-column>
            <el-table-column :sortable="false" label="红人" prop="nick_name" align="left" width="100" show-overflow-tooltip>
              <template slot-scope="scope">
                <span>{{ scope.row.nick_name }}</span>
              </template>
            </el-table-column>
            <el-table-column :sortable="false" label="账期" prop="settlement_period" align="left" width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.settlement_period }}</span>
              </template>
            </el-table-column>
            <el-table-column :sortable="false" label="邮件话术" prop="email_body" align="left">
              <template slot-scope="scope">
                <el-input v-model="scope.row.email_body" type="textarea" style="width:100%" rows="21" />
              </template>
            </el-table-column>
          </template>
        </el-table>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSendBillVisible = false">取消</el-button>
        <el-button :loading="sendBillBtnLoading" :disabled="sendBillFormdata.list.length===0" type="primary" @click="submitSendBill()">确定</el-button>
      </div>
    </el-dialog>
    <!-- 上传红人推广费导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :max-files="1" template-code="celeb_shops_import" @submitFile="submitCostFile" />
    <!-- 上传公司垫付导入模态框 -->
    <UploadTemplate ref="uploadTemplate1" :max-files="1" template-code="company_pay_import" @submitFile="submitPaymentFile" />
    <MonthlyAccountApplyPayment ref="MonthlyAccountApplyPayment" :row="activeTableRow" @getList="getList"/>
    <MonthlyAccountDetail ref="MonthlyAccountDetail" :row="activeTableRow" @getList="getList" />
    <MonthlyAccountCheck ref="MonthlyAccountCheck" :row="activeTableRow" @getList="getList" @getDetail="getList" />
    <MonthlyAccountSubmitRuleApply ref="MonthlyAccountSubmitRuleApply" :row="activeTableRow" @getList="getList" @getDetail="getList" />
    <UploadVersion ref="UploadVersion" :visible.sync="equiTimingRunVisible" :modal-obj="activeTableRow"/>

  </div>
</template>
<script>
import UploadTemplate from '@/components/UploadTemplate'
import {
  EnsureFinalVersion,
  CreateSettleMonthlyBills
} from '@/api/onlineCelebrity/monthlyAccountingList'
import {
  GetMonthlySettlementTrackingList4Cshop,
  PlatformPaymentUpload,
  ReGenerateReport,
  DownLoadReport,
  AddFinalSettlementReport,
  ImportDisbursementCost,
  ImportPromotionCost,
  BackConfirmFinalVersion,
  GetSendEmailInfo,
  SendKolSettlementEmail,
  ExportMonthlySettlement4Cshop
} from '@/api/finance'
import { GetShopByClearingShop, GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import MonthlyAccountApplyPayment from './MonthlyAccountApplyPayment'
import MonthlyAccountDetail from './MonthlyAccountDetail'
import MonthlyAccountCheck from './MonthlyAccountCheck'
import MonthlyAccountSubmitRuleApply from './MonthlyAccountSubmitRuleApply'
import UploadVersion from './UploadVersion'
import CommonTable from '@/components/CommonTable' // CommonTable
import Log from '@/components/Log'
export default {
  name: 'MonthlyAccountingList',
  components: {
    CommonTable,
    UploadVersion,
    Pagination,
    UploadFile,
    Contextmenu,
    MonthlyAccountApplyPayment,
    MonthlyAccountDetail,
    MonthlyAccountCheck,
    MonthlyAccountSubmitRuleApply,
    UploadTemplate,
    Log
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      field_conf: {},
      equiTimingRunVisible: false, // 弹出框唯一标识
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        type: 'online_retailers',
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        )
      }, // 搜索条件
      list: [],
      shopList: [],
      dialogCompactVisible: false, // 合同弹窗
      dialogFormVisible: false,
      compact: '', // 合同列表
      compact_name: '', // 合同名称\
      fileslist: '',
      filename: '',
      multipleSelection: [],
      link: '',
      final_settlement_amount: 0, // 金额
      exampleFile1: `${
        process.env.BASE_Download_API
      }Templates/店铺推广费用.xlsx`,
      exampleFile2: `${
        process.env.BASE_Download_API
      }Templates/公司户垫付费用模板.xlsx`,
      dialogCostUploadVisible: false,
      costuploadBtnLoading: false,
      costuploadFormdata: {},
      costuploadrules: {
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      dialogPaymentUploadVisible: false,
      paymentuploadBtnLoading: false,
      paymentuploadFormdata: {},
      paymentuploadrules: {
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      activeTableRow: {},
      baseUrl: process.env.BASE_CDN_API,
      isShowSelection: false,
      baseInfo: {},
      dialogSendBillVisible: false,
      sendBillFormdata: { list: [] },
      sendBillLoading: false,
      sendBillBtnLoading: false
    }
  },
  watch: {
    multipleSelection: {
      handler(newVal, oldVal) {
        if (newVal.length > 0) {
          this.isShowSelection = true
        } else {
          this.isShowSelection = false
        }
      },
      deep: true
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  mounted() {
  },
  methods: {
    // 全选
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    // 右键
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 复选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 弹窗组件封装
    addTask() {
      this.equiTimingRunVisible = true // 指定弹出框显示
      this.$nextTick(() => {
        this.$refs.UploadVersion.getOrderist()
      })
    },
    // 反确认最终版本
    deAddTask(activeTableRow) {
      this.$confirm('确定反确认最终版本?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            id: activeTableRow.id
          }
          BackConfirmFinalVersion(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '反确认最终版本成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    // 获取列表
    getList() {
      this.listLoading = true
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(',')
      }
      GetMonthlySettlementTrackingList4Cshop(query).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          // if (this.$refs.table) {
          //   this.$refs.table.bodyWrapper.scrollTop = 0;
          // }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetShopByClearingShop({
        shop_type: 'Cshop,Tmall',
        realizable_method: -1,
        is_kol_clearing: 1
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes:
          'settlement_bill_template,monthly_payment_status,monthly_invoice_status,monthly_statement_status'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 查看
    handleGetDetail(row) {
      this.activeTableRow = row
      this.$nextTick(() => {
        this.$refs.MonthlyAccountDetail.handleVisible()
      })
    },
    // 生成结算单
    handleCreateFinalStatement(row) {
      this.$confirm(
        '计算结算单耗时较长，结算单生成成功后会通过钉钉/飞书发送给您',
        '生成结算单',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
        .then(() => {
          CreateSettleMonthlyBills({
            settlement_period: row.settlement_period,
            shop_no: row.shop_no
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '计算账单中，请耐心等待~'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    // 提交规则申请
    handleSubmitRuleApply() {
      this.$refs.MonthlyAccountSubmitRuleApply.handleVisible()
    },
    // 申请付款
    handleApplyPayment(row) {
      this.$refs.MonthlyAccountApplyPayment.handleVisible()
    },
    // 审核结算配置
    handleCheck() {
      this.$refs.MonthlyAccountCheck.handleVisible()
    },
    // 确定为最终版本
    handleConfirmLastV(row) {
      this.$confirm('确定当前账单为最终版本吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            EnsureFinalVersion({ id: row.id }).then(res => {
              if (res.data.res_status_code === '0') {
                instance.confirmButtonLoading = false
                done()
                this.getList()
                this.$message({
                  type: 'success',
                  message: '确定成功'
                })
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            done()
          }
        }
      })
        .then(() => {})
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    parseTime(row, column) {
      if (column.property === 'invoice_up_time') {
        return parseTime(row.invoice_up_time)
      }
      if (column.property === 'their_invoice_up_time') {
        return parseTime(row.their_invoice_up_time)
      }
    },
    amountFormat,
    handleUpload() {
      this.dialogCompactVisible = true
    },
    changeCompact(i) {
      this.compact = i
    },
    changeCompactFileName(i) {
      this.compact_name = i
    },
    changeFile(i) {
      this.fileslist = i
    },
    changeFileName(i) {
      this.filename = i
    },
    submitCompact() {
      this.$confirm('确认上传?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          var list = this.compact.split(',')
          var namelist = this.compact_name.split(',')
          var contract_files = []
          list.forEach((element, i) => {
            const item = element + ',' + namelist[i]
            contract_files.push(item)
          })
          contract_files = contract_files.join(';')
          PlatformPaymentUpload({ parm: contract_files }).then(response => {
            if (response.data.res_status_code === '0') {
              this.dialogCompactVisible = false
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    handleUploadItem() {
      this.dialogFormVisible = true
    },
    // 生成报表
    handleDownloadItem() {
      const detail_list = []
      detail_list.push(this.activeTableRow)
      ReGenerateReport({ detail_list: detail_list }).then(response => {
        if (response.data.res_status_code === '0') {
          this.getList()
          response.data.res_content.forEach(element => {
            window.open(element)
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 生成所有报表
    handleDownload() {
      const detail_list = this.multipleSelection
      if (!detail_list) return
      ReGenerateReport({ detail_list: detail_list }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$message({
            message: '生成成功',
            type: 'success'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 批量下载
    handleDownload2(type) {
      const detail_list = this.multipleSelection
      if (!detail_list) return
      DownLoadReport({ download_type: type, detail_list: detail_list }).then(
        response => {
          if (response.data.res_status_code === '0') {
            if (type) {
              var link = ''
              response.data.res_content.forEach(element => {
                link = link + element + '\n'
              })
              this.link = link
              setTimeout(() => {
                this.$refs.link.select()
                document.execCommand('Copy') // 执行浏览器复制命令
                this.$message({
                  message: '复制成功,打开迅雷下载',
                  type: 'success'
                })
              }, 1000)
            } else {
              window.open(response.data.res_content[0])
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    submitSave() {
      const item = Object.assign(this.activeTableRow, {})
      item.final_settlement_url = this.fileslist
      item.final_settlement_amount = this.final_settlement_amount
      AddFinalSettlementReport(item).then(response => {
        if (response.data.res_status_code === '0') {
          this.getList()
          this.dialogFormVisible = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 上传红人推广费
    handleCostUpload() {
      this.costuploadFormdata.file_path = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    submitCostFile(path) {
      this.costuploadFormdata.file_path = path
      ImportPromotionCost(this.costuploadFormdata)
        .then(res => {
          if (res.data.res_status_code === '0') {
            if (res.data.res_message) {
              this.$message({
                type: 'warning',
                message: res.data.res_message
              })
            } else {
              this.getList()
              this.$message({
                type: 'success',
                message: '导入成功'
              })
            }
            this.$refs.uploadTemplate.handleClose()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    },
    changeCostFile(i) {
      this.$set(this.costuploadFormdata, 'file_path', i)
    },
    // 上传公司垫付
    handlePaymentUpload() {
      this.$set(this.paymentuploadFormdata, 'file_path', '')
      this.$refs.uploadTemplate1.handleOpen()
    },
    submitPaymentFile(path) {
      // this.paymentuploadFormdata.file_path = path;
      this.$set(this.paymentuploadFormdata, 'file_path', path)
      ImportDisbursementCost(this.paymentuploadFormdata)
        .then(res => {
          if (res.data.res_status_code === '0') {
            if (res.data.res_message) {
              this.$message({
                type: 'warning',
                message: res.data.res_message
              })
            } else {
              this.getList()
              this.$message({
                type: 'success',
                message: '导入成功'
              })
            }
            this.$refs.uploadTemplate1.handleClose()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate1.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate1.handleChangeSubmitLoading()
        })
    },
    changePaymentFile(i) {
      this.$set(this.paymentuploadFormdata, 'file_path', i)
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // openMenu(row, column, event) {
    //   this.$refs.menu.openMenu(row, column, event);
    //   this.activeTableRow = row;
    // }
    // 关闭头部浮窗
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection')
    },
    // 创建付款单
    createPremenyOrder(routerName) {
      let isAllTrue = true
      this.multipleSelection.forEach(element => {
        if (element.payment_status === 10 || element.payment_status === 20) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择付款状态为部分付款或未付款'
        })
      }
      this.routerLink(routerName, 'redManSettlement')
    },
    // 创建发票
    createInvioce(routerName) {
      let isAllTrue = true
      this.multipleSelection.forEach(element => {
        if (element.invoice_status === 10) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择开票状态为部分开票或未开票'
        })
      }
      this.routerLink(routerName, 'kol_settlement_invoice_approval')
    },
    // 发送邮件
    handleSendBill() {
      let unconfirmed = false
      unconfirmed = this.multipleSelection.some(element => element.status !== 60)
      if (unconfirmed) {
        return this.$message({
          type: 'warning',
          message: '请选择结算状态为已确认的账单！'
        })
      }
      this.dialogSendBillVisible = true
      this.sendBillLoading = true
      this.sendBillBtnLoading = false
      const ids = this.multipleSelection.map(item => { return item.id }).join(',')
      GetSendEmailInfo({ progress_ids: ids }).then(res => {
        this.sendBillLoading = false
        if (res.data.res_status_code === '0') {
          this.$set(this.sendBillFormdata, 'list', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    submitSendBill() {
      this.sendBillBtnLoading = true
      SendKolSettlementEmail(this.sendBillFormdata.list).then(res => {
        this.dialogSendBillVisible = false
        this.sendBillBtnLoading = false
        if (res.data.res_status_code === '0') {
          this.getList()
          this.$message({
            type: 'success',
            message: '发送成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleDeleteRecord(index) {
      this.sendBillFormdata.list.splice(index, 1)
    },
    routerLink(name, modular_key) {
      let isSaveProviderId = true
      let isCanOpen = true
      let isTrueStatus = true
      let isHaveProviderId = true
      const provider_id = this.multipleSelection[0].provider_id
      this.multipleSelection.forEach(element => {
        if (!element.provider_id) {
          isHaveProviderId = false
        }
        if (element.provider_id !== provider_id) {
          isSaveProviderId = false
        }
        if (element.payment_status == 15) {
          isCanOpen = false
        }
        if (element.status != 60) {
          isTrueStatus = false
        }
      })
      if (!isHaveProviderId) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择供应商'
        })
      }
      if (!isSaveProviderId) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择相同供应商下的账单'
        })
      }
      if (!isTrueStatus) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择结算单状态为已确认的账单'
        })
      }
      if (!isCanOpen) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '无需付款状态时不可以创建'
        })
      }
      const ids = this.multipleSelection.map(item => { return item.id }).join(',')
      localStorage.setItem(name, JSON.stringify({ ids: ids, payment_type: 1 }))
      this.$router.push({
        name: name,
        query: {
          modular_key: modular_key,
          flag: 1, // 1 新增 2 修改 3 查看
          backUrl: 'monthlyAccountingList',
          t: +new Date()
        }
      })
    },
    handleExport(type) {
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(',')
      }
      this.$set(query, 'type', type)
      ExportMonthlySettlement4Cshop(query).then(response => {
        if (+response.data.res_status_code === 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style >
.none_input {
  width: 1px;
  height: 0;
}
.none_input .el-textarea__inner {
  padding: 0;
  border: 0;
}
</style>

