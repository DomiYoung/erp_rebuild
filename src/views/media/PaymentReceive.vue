<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.pay_custom_name" placeholder="客户名称" clearable filterable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.business_no" placeholder="推广单号" clearable filterable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.pay_is_claimed" clearable filterable placeholder="认领状态" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in pay_is_claimedList" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.pay_no" placeholder="收款单号" clearable filterable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.pay_man" placeholder="打款人" clearable filterable style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.delegate_flag" clearable filterable placeholder="委托协议标记" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in delegate_flagList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.bank_name" class="filter-item" style="width:130px;" clearable filterable placeholder="收款银行" @keyup.enter.native="handleFilter" @change="handleFilter">
        <el-option v-for="item in bankList" :key="item.key" :label="item.value" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.account_no" class="filter-item" style="width:130px;" clearable filterable placeholder="收款账户" @keyup.enter.native="handleFilter" @change="handleFilter">
        <el-option v-for="item in accountList" :key="item.key" :label="item.value" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.company_body" class="filter-item" style="width:130px;" clearable filterable placeholder="收款公司" @keyup.enter.native="handleFilter" @change="handleFilter">
        <el-option v-for="item in companyList" :key="item.key" :label="item.value" :value="item.value"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.received_time_from" type="date" placeholder="收款开始时间" value-format="yyyy-MM-dd" class="filter-item" style="width: 135px;"/>
      <el-date-picker v-trim v-model="listQuery.received_time_to" type="date" placeholder="收款结束时间" value-format="yyyy-MM-dd" class="filter-item" style="width: 135px;"/>
      <el-checkbox v-trim v-model="listQuery.not_need_claim" :true-label="'1'" :false-label="''" label="无需认领" @change="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @sort-change="sortChange">
      <el-table-column :show-overflow-tooltip="true" label="推广单号" width="200" sortable="custom" prop="business_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.business_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收款金额" width="120" sortable="custom" prop="received_amount" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.received_amount) }}</span>
          <span v-if="scope.row.not_need_claim == 1" title="无需认领">
            <i class="el-icon-s-flag" style="color:#70c4f0"></i>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="收款公司" width="120" sortable="custom" prop="company_body" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.company_body }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收款银行" width="120" sortable="custom" prop="bank_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.bank_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收款账户" width="120" sortable="custom" prop="account_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.account_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="打款账号" width="180" sortable="custom" prop="pay_account" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_account }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="客户名称" width="220" sortable="custom" prop="pay_custom_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_custom_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="银行账户" width="180" sortable="custom" prop="pay_account_bank" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_account_bank }}</span>
        </template>
      </el-table-column>
      <el-table-column label="广告类型" width="130" sortable="custom" prop="ads_type" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.ads_type">
            <el-tag v-for="item in scope.row.ads_type.split(',')" :key="item">{{ item }}</el-tag>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="委托协议标记" width="120" sortable="custom" prop="delegate_url" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.delegate_flag === 0" type="success">不需要</el-tag>
          <el-tag v-if="scope.row.delegate_flag === 1" type="danger">未上传</el-tag>
          <span v-if="scope.row.delegate_flag === 2" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.delegate_url)">查看文件</span>
        </template>
      </el-table-column>
      <el-table-column label="打款人" width="240" sortable="custom" prop="pay_man" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_man }}</span>
        </template>
      </el-table-column>
      <el-table-column label="币种" width="100" sortable="custom" prop="pay_currency" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_currency }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收款时间" width="160" sortable="custom" prop="pay_time" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.received_time != '0001-01-01T00:00:00'">{{ parseTime(scope.row.pay_time,'{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收款号" width="180" sortable="custom" prop="pay_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_no }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='实收开票' width="120" sortable="custom" prop='invoice_status'  align="center">
                <template slot-scope="scope">
                    <el-tag type="danger" v-if="scope.row.invoice_status == 'N'">未开票</el-tag>
                    <span @click="handleLookInvoice(scope.row.invoice_url)" style="color: #4D939F;text-decoration:underline;cursor:pointer;" v-if="scope.row.invoice_status == 'Y'">查看开票</span>
                </template>
            </el-table-column> -->
      <el-table-column label="认领金额" width="120" sortable="custom" prop="claimed_amount" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.claimed_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="认领状态" width="100" sortable="custom" prop="pay_is_claimed" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.pay_is_claimed == 0" type="danger">未认领</el-tag>
          <el-tag v-if="scope.row.pay_is_claimed == 1" type="success">已认领</el-tag>
          <el-tag v-if="scope.row.pay_is_claimed == 2" type="success">部分认领</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="认领备注" width="200" sortable="custom" prop="claimed_memo" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.claimed_memo }}</span>
        </template>
      </el-table-column>
      <el-table-column label="认领人" width="120" sortable="custom" prop="pay_is_claimer_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_is_claimer_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="认领时间" width="160" sortable="custom" prop="pay_is_claimed_time" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.pay_is_claimed_time != '0001-01-01T00:00:00'">{{ parseTime(scope.row.pay_is_claimed_time,'{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- <el-dropdown-item :disabled="activeTableRow.pay_is_claimed != 0" size="mini" icon="el-icon-edit-outline" @click.native="handleNoClaim(activeTableRow)">
          <span>无需认领</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.pay_is_claimed == 1" size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>认领收款</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-upload2" @click.native="handleUploadGate(activeTableRow)">
          <span>上传委托协议</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('cancelClaimed',this.$route.meta.page_functions)==='9'?true:false" :disabled="activeTableRow.pay_is_claimed == 0" size="mini" icon="el-icon-circle-close" @click.native="handleCencelBtn(activeTableRow)">
          <span>取消收款认领</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :in-dialog="true" :id="activeTableRow.pay_no" :height="500" title="操作日志" show-type="text" type="custom_payment_record_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisibleGate" :append-to-body="true" title="上传委托协议" width="700px">
      <div class="dia-content">
        <UploadFile :files="delegate_urlUpload" :max-files="9999" :disabled="true" :is-allow="true" @changeFile="changeFileGate"/>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleGate = false">关闭</el-button>
        <el-button type="primary" @click="handleSaveGate">确认</el-button>
      </div>
    </el-dialog>
    <!-- 查看开票 -->
    <el-dialog :visible.sync="dialogFormVisibleLook" :append-to-body="true" title="查看开票" width="600px">
      <UploadFile id="logo" :files="invoiceLook_url" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" :is-allow="false"/>
    </el-dialog>
    <!-- 认领收款 -->
    <el-dialog :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" title="认领收款" top="2vh" width="1200px">
      <el-form ref="send" :model="formdata" label-position="right" label-width="120px">
        <p style="font-weight:700;">收款信息：</p>
        <el-row>
          <el-col :span="12">
            <el-form-item label="打款人" prop="pay_man">
              <el-input v-trim v-model="formdata.pay_man" disabled type="text" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收款金额" prop="received_amount">
              <el-input v-trim v-model="formdata.received_amount" disabled type="text" clearable/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="收款币种" prop="pay_currency">
              <el-select v-trim v-model="formdata.pay_currency" disabled clearable filterable style="width:100%">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收款时间" prop="received_time">
              <el-date-picker v-trim v-model="formdata.received_time" disabled type="date" value-format="yyyy-MM-dd" style="width:100%;"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="收款方" prop="receive_code">
              <el-select v-trim v-model="formdata.receive_code" disabled clearable filterable style="width:100%">
                <el-option v-for="item in paid_accountList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <p style="font-weight:700;">认领信息：</p>
        <div v-if="activeTableRow.pay_is_claimed == 2">
          <el-row>
            <el-col :span="24">
              <el-form-item label="已认领订单" prop="business_no">
                <el-input v-trim :rows="3" v-model="formdata.business_no" type="textarea" disabled/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="已认金额" prop="claimed_amount">
                <el-input v-trim :rows="3" v-model="formdata.claimed_amount" type="text" disabled/>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <el-row>
          <el-col :span="24">
            <el-form-item label="认领备注" prop="claimed_memo">
              <el-input v-trim :rows="3" v-model="formdata.claimed_memo" type="textarea" placeholder="请输入认领备注"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="上传委托协议" prop="delegate_url">
              <UploadFile :files="formdata.delegate_url" :max-files="9999" :disabled="true" @changeFile="changeFile"/>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- <el-row>
                    <el-col :span="12">
                        <el-form-item label="开票情况" prop="invoice_status">
                            <el-select disabled v-trim v-model='formdata.invoice_status' clearable filterable style="width:100%" >
                                <el-option v-for="item in invoice_statusList" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row> -->
        <p style="font-weight:700;">订单信息：</p>
        <el-row>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddOrder">新增</el-button>
        </el-row>
        <div style="max-height:300px;overflow:auto;">
          <div v-for="(item,index) in formdata.list" :key="item.key" class="listAcc">
            <el-row>
              <el-col :span="6">
                <el-form-item :rules="{ required: true, message: '推广号不能为空', trigger: 'blur'}" :prop="'list.' + index + '.business_no'" label-width="90px" label="推广号">
                  <el-input v-trim v-model="item.business_no" type="text" placeholder="请输入推广号" clearable @blur="handleBlur($event,index)"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :prop="'list.' + index + '.agency_name'" label-width="90px" label="客户名称">
                  <el-input v-trim v-model="item.agency_name" type="text" disabled/>
                </el-form-item>
              </el-col>
              <el-col :span="5">
                <el-form-item :prop="'list.' + index + '.ads_type'" label-width="90px" label="广告类型">
                  <el-select v-trim v-model="item.ads_type" disabled filterable style="width:100%">
                    <el-option v-for="item in ads_typeList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item :rules="{ required: true, message: '应收金额不能为空', trigger: 'blur'}" :prop="'list.' + index + '.comfirm_amount'" label-width="90px" label="应收金额">
                  <el-input v-trim v-model="item.comfirm_amount" type="text" clearable @blur="handleBlurYf($event,index)" @keyup.native="handleKeyUp($event)"/>
                </el-form-item>
              </el-col>
              <el-col v-if="index !== 0" :span="1">
                <el-button v-waves style="margin-left:20px;" class="filter-item" type="danger" @click.prevent="handleDeleteOrder(item)">X</el-button>
              </el-col>
            </el-row>
          </div>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :disabled="flagComfirm" type="primary" @click="submitApply">确认</el-button>
      </div>
    </el-dialog>
    <!-- 查看委托协议 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" title="委托协议" width="700px">
      <div class="dia-content">
        <UploadFile :files="delegate_url" :max-files="9999" :disabled="true" :is-allow="false"/>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 无需认领弹框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleNoClaim" :append-to-body="true" title="无需认领" width="700px">
      <el-form ref="noclaim" :rules="rulesNoclaim" :model="formdataNoclaim" label-position="right" label-width="120px">
        <el-form-item label="备注" prop="claimed_memo">
          <el-input v-trim :rows="3" v-model="formdataNoclaim.claimed_memo" type="textarea" placeholder="请输入认领备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleNoClaim = false">取消</el-button>
        <el-button type="primary" @click="submitNoClaim">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetAdsAgency, GetBaseDataByCodetype } from '@/api/common'
import {
  GetAdsPaymentReceiveList,
  GetAdsAccountDetail,
  ConfirmReceive,
  ExportPaymentReceiveList,
  CheckReceiveDelegateAgreement, // 校验打款人和客户名称是否一致
  UploadDelegateAgreement, // 上传确定按钮
  CancelReceive, // 取消收款认领
  NoneedReceive, // 无需认领
  GetHongrenCompany,
  GetHongrenBank,
  GetHongreAccount
} from '@/api/media'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import UploadFile from '@/components/UploadFile'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'PaymentReceive',
  components: { Pagination, Contextmenu, Log, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        pay_is_claimed: 0
      }, // 搜索条件
      pay_is_claimedList: [
        {
          value: 0,
          label: '未认领'
        },
        {
          value: 1,
          label: '已认领'
        },
        {
          value: 2,
          label: '部分认领'
        }
      ],
      list: [],
      currencyList: [], // 币种
      paid_accountList: [], // 收款方
      invoice_statusList: [
        {
          value: 'N',
          label: '未开票'
        },
        {
          value: 'Y',
          label: '已开票'
        }
      ], // 开票状态
      invoiceLook_url: '', // 查看发票
      dialogFormVisibleLook: false, // 查看开票
      dialogFormVisible: false,
      formdata: {},
      // 广告类型
      ads_typeList: [],
      // 委托协议标记
      delegate_flagList: [
        {
          name: '不需要',
          value: 0
        },
        {
          name: '未上传',
          value: 1
        },
        {
          name: '已上传',
          value: 2
        }
      ],
      dialogFormVisibleLookPic: false, // 查看
      delegate_url: '', // 查看委托协议
      dialogFormVisibleGate: false, // 右击上传委托协议
      delegate_urlUpload: '', // 上传委托协议
      flagComfirm: false, // 确认
      dialogFormVisibleNoClaim: false,
      formdataNoclaim: {
        claimed_memo: '' // 备注
      },
      rulesNoclaim: {
        claimed_memo: [
          { required: true, message: '请输入备注', trigger: 'blur' }
        ]
      },
      bankList: Object.freeze([]),
      accountList: Object.freeze([]),
      companyList: Object.freeze([])
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    parseTime,
    amountFormat,
    checkPermissionByMeta, // 权限管理
    // 点击无需认领按钮
    handleNoClaim() {
      this.dialogFormVisibleNoClaim = true
      this.$nextTick(() => {
        this.$refs['noclaim'].resetFields()
        this.formdataNoclaim.claimed_memo = this.activeTableRow.claimed_memo
      })
    },
    // 确认无需认领
    submitNoClaim() {
      this.$refs['noclaim'].validate(valid => {
        if (valid) {
          NoneedReceive({
            id: this.activeTableRow.id,
            pay_no: this.activeTableRow.pay_no,
            claimed_memo: this.formdataNoclaim.claimed_memo // 认领备注
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.getList()
              this.dialogFormVisibleNoClaim = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 取消收款认领
    handleCencelBtn() {
      this.$confirm('确定取消收款认领？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CancelReceive({
            id: this.activeTableRow.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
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
            message: '已取消操作'
          })
        })
    },
    // 上传委托协议
    changeFileGate(i) {
      this.delegate_urlUpload = i
    },
    // 右击上传委托协议
    handleUploadGate(row) {
      this.dialogFormVisibleGate = true
      this.delegate_urlUpload = row.delegate_url
    },
    // 上传委托协议的确定按钮
    handleSaveGate() {
      UploadDelegateAgreement({
        id: this.activeTableRow.id,
        delegate_url: this.delegate_urlUpload
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功！'
          })
          this.getList()
          this.dialogFormVisibleGate = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 列表查看委托协议
    handleLookPic(url) {
      this.dialogFormVisibleLookPic = true
      this.delegate_url = url
    },
    // 认领收款上传委托协议
    changeFile(i) {
      this.formdata.delegate_url = i
    },
    // todos 输入数字和小数点
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    getInfo() {
      // 币种
      GetBaseDataByCodetype({ codetype: 'currency' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.currencyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 收款方
      GetBaseDataByCodetype({ codetype: 'paid_account' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.paid_accountList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 广告类型
      GetBaseDataByCodetype({ codetype: 'ads_type' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.ads_typeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      GetHongrenCompany().then(res => {
        if (res.data.res_status_code === '0') {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetHongrenBank().then(res => {
        if (res.data.res_status_code === '0') {
          this.bankList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetHongreAccount().then(res => {
        if (res.data.res_status_code === '0') {
          this.accountList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // todo失去焦点
    handleBlur(e, index) {
      if (e.target.value) {
        GetAdsAccountDetail({
          record_no: e.target.value
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content
            const record_no = data.record_no
            if (!record_no) {
              this.$set(this.formdata.list[index], 'business_no', '')
              this.$set(this.formdata.list[index], 'contract_no', '')
              this.$set(this.formdata.list[index], 'agency_name', '')
              this.$set(this.formdata.list[index], 'comfirm_amount', '') // 应收金额
              this.$set(this.formdata.list[index], 'contract_amount', '') // 合同金额
              this.$set(this.formdata.list[index], 'ads_type', '') // 合同金额
              return this.$message({
                type: 'error',
                message: '找不到该推广号的相关信息，请检查!'
              })
            } else {
              const contract_amount = (
                Number(data.contract_amount) + Number(data.commission_amount)
              ).toFixed(2) // 合同金额
              this.$set(
                this.formdata.list[index],
                'agency_name',
                data.agency_name
              ) // 客户名称
              this.$set(
                this.formdata.list[index],
                'contract_no',
                data.contract_no
              ) // 合同号
              this.$set(
                this.formdata.list[index],
                'comfirm_amount',
                contract_amount
              ) // 应收金额
              this.$set(
                this.formdata.list[index],
                'contract_amount',
                contract_amount
              ) // 合同金额
              this.$set(this.formdata.list[index], 'ads_type', data.ads_type) // 广告类型
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // todo 应收金额<=合同金额
    handleBlurYf(e, index) {
      if (
        Number(e.target.value) >
        Number(this.formdata.list[index]['contract_amount'])
      ) {
        this.$set(
          this.formdata.list[index],
          'comfirm_amount',
          this.formdata.list[index]['contract_amount']
        )
        return this.$message({
          type: 'error',
          message: '应收金额不得大于推广号金额！'
        })
      }
    },
    getList() {
      this.listLoading = true
      const params = Object.assign({}, this.listQuery)
      if (
        params.delegate_flag !== 0 &&
        params.delegate_flag !== 1 &&
        params.delegate_flag !== 2
      ) {
        params.delegate_flag = -1
      }
      GetAdsPaymentReceiveList(params).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 导出
    handleDownload() {
      const params = Object.assign({}, this.listQuery)
      if (
        params.delegate_flag !== 0 &&
        params.delegate_flag !== 1 &&
        params.delegate_flag !== 2
      ) {
        params.delegate_flag = -1
      }
      ExportPaymentReceiveList({
        ...params
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 认领收款
    handleEditBtn(row) {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.formdata = Object.assign({}, row)
        this.$set(this.formdata, 'list', [
          {
            business_no: '', // 推广号
            comfirm_amount: '', // 应收金额
            agency_name: '', // 客户名称
            contract_no: '', // 合同号
            contract_amount: '', // 合同金额
            ads_type: '', // 广告类型
            key: Date.now()
          }
        ])
      })
    },
    // 新增编辑确认
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          const data = Object.assign({}, this.formdata)
          const claimed_amount = data.claimed_amount || 0
          const arr = data.list
          let sum = 0
          let flag = false
          const newArr = []
          arr.forEach(item => {
            sum += Number(item.comfirm_amount)
            // 判断所有的客户名称是否一致
            if (item.agency_name != arr[0].agency_name) {
              flag = true
            }
            newArr.push(item.business_no)
          })
          if (new Set(newArr).size != newArr.length) {
            return this.$message({
              type: 'error',
              message: '推广单号不能重复！'
            })
          }
          if (
            Number((Number(sum) + Number(claimed_amount)).toFixed(2)) >
            Number(data.received_amount)
          ) {
            return this.$message({
              type: 'error',
              message: '应收款总金额不能超过实际收款金额！'
            })
          }
          if (flag) {
            return this.$message({
              type: 'error',
              message: '认领推广单的客户名称必须一致！'
            })
          }
          const params = {
            id: data.id,
            list: data.list,
            claimed_memo: data.claimed_memo,
            delegate_url: data.delegate_url // 委托协议
          }
          this.flagComfirm = true
          // 当打款人和客户名称不一致的时候需要调用后端接口，校验成功直接通过
          if (arr[0].agency_name.toUpperCase() != data.pay_man.toUpperCase()) {
            // 不一致已上传委托协议则为2，未上传是1
            if (data.delegate_url) {
              params.delegate_flag = 2
            } else {
              params.delegate_flag = 1
            }
            CheckReceiveDelegateAgreement(params).then(res => {
              if (res.data.res_status_code == 0) {
                this.handleConfirmReceive(params)
              } else {
                this.$confirm(
                  '打款人与广告商不一致，需上传委托协议，继续保存吗?',
                  '提示',
                  {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                  }
                )
                  .then(() => {
                    this.handleConfirmReceive(params)
                  })
                  .catch(() => {
                    this.flagComfirm = false
                    this.$message({
                      type: 'info',
                      message: '已取消保存'
                    })
                  })
              }
            })
          } else {
            params.delegate_flag = 0 // 一致不需要
            this.handleConfirmReceive(params)
          }
        } else {
          return false
        }
      })
    },
    // 确定保存的接口
    handleConfirmReceive(params) {
      ConfirmReceive(params).then(res => {
        this.flagComfirm = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '认领成功！'
          })
          this.dialogFormVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(() => {
        this.flagComfirm = false
      })
    },
    // todo新增订单信息
    handleAddOrder() {
      const data = Object.assign([], this.formdata.list)
      data.push({
        business_no: '',
        comfirm_amount: '',
        agency_name: '',
        contract_no: '', // 合同号
        contract_amount: '', // 合同金额
        ads_type: '', // 广告类型
        key: Date.now()
      })
      this.formdata.list = Object.assign([], data)
    },
    // todo删除订单信息
    handleDeleteOrder(item) {
      var index = this.formdata.list.indexOf(item)
      if (index !== -1) {
        this.formdata.list.splice(index, 1)
      }
    },
    handleLookInvoice(url) {
      if (url) {
        this.invoiceLook_url = url
        this.dialogFormVisibleLook = true
      }
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style scoped>
.listAcc {
  margin-top: 10px;
  border-bottom: 1px solid #dcdfe6;
}
</style>
