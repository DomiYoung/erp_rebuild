<template>
  <div>
    <el-row>
      <el-col :span="16">
        <el-form ref="payment_info" :model="formdata" label-position="right" label-width="100px" label-suffix=":">
          <el-tabs v-trim v-model="activeName">
            <el-tab-pane label="基础信息" name="first">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="票 种" prop="invoice_type">
                    <span class="spanLh">{{ formatInvoiceType(formdata.invoice_type+'') }}</span>
                  </el-form-item>
                </el-col>
                <el-col v-if="typeToInvoice=='redinvoice'" :span="8">
                  <el-form-item label="退票类型" prop="is_refund">
                    <span class="spanLh" v-if="formdata.is_refund==1">退票</span>
                    <span class="spanLh" v-else>不退票</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="开票组织" prop="invoice_company">
                    <span class="spanLh" >{{ formdata.InvoiceOrg }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="申请平台" prop="account_from">
                    <span class="spanLh">{{ formdata.account_from }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="店铺名称" prop="shop_name">
                    <span class="spanLh">{{ formdata.shop_name }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="源单类型" prop="invoice_from_name">
                    <span class="spanLh">{{ formdata.invoice_from_name }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="订单号" prop="trade_no">
                    <el-popover trigger="hover" placement="bottom">
                      <p v-for="(itemChild,indexChild) in formdata.trade_no?formdata.trade_no.split(','):''" :key="indexChild">{{ itemChild }}</p>
                      <div slot="reference" class="name-wrapper">
                        <span class="text-ellipsis spanLh">{{ formdata.trade_no&&formdata.trade_no.split(',').length>1? '('+formdata.trade_no.split(',').length+')':'' }}{{ formdata.trade_no&&formdata.trade_no.split(',')[0] }}</span>
                      </div>
                    </el-popover>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="币种" prop="currency">
                    <span class="spanLh">{{ formdata.currency }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="开票金额" prop="trade_amount">
                    <span class="spanLh">{{ amountFormat(formdata.trade_amount) }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="备注" prop="remark">
                    <span class="spanLh">{{ formdata.remark }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row  v-if="typeToInvoice=='redinvoice'">
                <el-col :span="8">
                  <el-form-item label="蓝票号码" prop="ref_invoice_no">
                    <span class="spanLh">{{ formdata.ref_invoice_no }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="蓝票日期" prop="open_time">
                    <span class="spanLh">{{ parseTime(formdata.open_time) }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="红冲原因" prop="red_rush_remark">
                    <span class="spanLh">{{red_rush_remark(formdata.red_rush_remark) }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="是否抵扣" prop="is_deduction ">
                    <span class="spanLh">{{ formdata.is_deduction === 0 ? '否' : '是'  }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="红字信息单" prop="red_apply_no">
                    <span class="spanLh">{{ formdata.red_apply_no }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-form-item label="附 件" prop="shop_name">
                  <UploadFile :files="formdata.Files" :version="2" :max-files="100" :is-allow="false" :disabled="true" />
                </el-form-item>
                <el-form-item label="红字通知单" prop="red_application_form_url"  v-if="typeToInvoice=='redinvoice'">
                  <UploadFile :files="formdata.red_application_form_url" :max-files="100" :is-allow="false" :disabled="true" />
                </el-form-item>
              </el-row>
              <CommonTable
                v-if="showSum"
                ref="commonTable"
                :list="formdata.detail_list"
                :total="0"
                height="40vh"
                :isShowIndex="true"
                field-conf-method="GetOutputInvoiceDetail"
              />
              <el-row style="margin-top:20px;">
                <div class="mes-wrapper">
                  <el-form-item label="申请信息" prop="remark">
                    <span class="spanLh">{{ formdata.create_user_name }}</span>
                    <span class="spanLh">{{ parseTime(formdata.create_time) }}</span>
                  </el-form-item>
                </div>
                <div class="mes-wrapper">
                  <el-form-item label="更新信息" prop="remark">
                    <span class="spanLh">{{ formdata.update_user_name }}</span>
                    <span class="spanLh">{{ parseTime(formdata.update_time) }}</span>
                  </el-form-item>
                </div>
              </el-row>
            </el-tab-pane>
            <el-tab-pane label="开票主体" name="second">
              <el-table key="2" ref="table2" :data="formdata.contract_no_list" border fit stripe highlight-current-row style="width: 100%;" height="300" header-cell-class-name="headerstyle">
                <el-table-column label="主体名称" prop="head_name" align="left" width="130">
                  <template slot-scope="scope">
                    <div>{{ scope.row.head_name }}</div>
                  </template>
                </el-table-column>
                <el-table-column label="合同号" prop="invoice_company1" align="left" width="150">
                  <template slot-scope="scope">
                    <div class="flex_between_center">
                      <div>
                        <ContractFile v-if="scope.row.contract_no" :contract-no="scope.row.contract_no" />
                      </div>
                      <div>
                        <i v-if="scope.row.already_verify" class="el-icon-success minuscolor" title="已审核"></i>
                        <i v-if="scope.row.has_contract" class="el-icon-s-check minuscolor" title="签署中"></i>
                        <i v-if="!scope.row.has_contract" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
                      </div>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="纳税人识别号" prop="duty_paragraph" align="left" width="150">
                  <template slot-scope="scope">
                    <span>{{ scope.row.duty_paragraph }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="企业地址、电话" prop="company_address" align="left" width="330">
                  <template slot-scope="scope">
                    <span>{{ scope.row.company_address }}</span>
                    <span>{{ scope.row.company_phone }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="开户银行、账号" prop="deposit_bank" align="right" width="180">
                  <template slot-scope="scope">
                    <span>{{ scope.row.deposit_bank }}</span>
                    <span>{{ scope.row.bank_account }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="邮箱" prop="mailbox" align="right" width="160">
                  <template slot-scope="scope">
                    <span>{{ scope.row.mailbox }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="一般纳税人资质" prop="invoice_company1" align="center" width="150">
                  <template slot-scope="scope">
                    <el-link v-if="scope.row.prove_image_url" :href="cdnUrl+scope.row.prove_image_url" type="primary" target="_blank">查看附件</el-link>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="发票号" name="third">
              <el-table key="3" ref="table3" :data="formdata.code_list" border fit stripe highlight-current-row style="width: 100%;" height="300" header-cell-class-name="headerstyle">
                <el-table-column v-if="checkPermissionByMeta('FinanceRedinvoice',this.$route.meta.page_functions)=='9'" label="操作" prop="default_field_sort" width="90" align="center">
                  <template slot-scope="scope">
                    <!-- &&formdata.invoice_status&&formdata.invoice_status=='01' -->
                    <el-link v-if="scope.row.type=='add'" style="color:#1BCCA1;" @click="handleAddCodelist">添加一项</el-link>
                    <!-- &&formdata.invoice_status&&formdata.invoice_status=='10' -->
                    <span v-if="scope.row.type!=='add'">
                      <el-button type="text" size="mini" icon="el-icon-edit-outline" style="font-size: 15px;" @click="handleEditCodelist(scope.row)" />
                      <el-button type="text" size="mini" icon="el-icon-delete" style="color:red;font-size: 15px;" @click="handleDeleteCodelist(scope.row)" />
                    </span>
                  </template>
                </el-table-column>
                <el-table-column label="开票人" prop="open_user_name" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.open_user_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="开票时间" prop="open_time" align="left">
                  <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.open_time) }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="发票代码" prop="invoice_code" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.invoice_code }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="发票号码" prop="invoice_no" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.invoice_no }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="地址及物流" name="fourth">
              <el-row>
                <el-col :span="24">
                  <el-form-item label="收件地址" prop="remark">
                    <el-button v-if="checkPermissionByMeta('BusinessRedinvoice',this.$route.meta.page_functions)=='9'&&typeToInvoice=='blueinvoice'&&formdata.logistics_list&&formdata.logistics_list.length==0" type="text" size="mini" icon="el-icon-edit-outline" style="font-size: 15px;padding:0;" @click="handleEditAddress()" />
                    <span>{{ formdata.receiver_name }} {{ formdata.receiver_address }} {{ formdata.receiver_mobile }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="接收邮箱" prop="mailbox">
                    <el-button v-if="checkPermissionByMeta('BusinessRedinvoice',this.$route.meta.page_functions)=='9'&&formdata.mailbox&&typeToInvoice=='blueinvoice'&&formdata.logistics_list.length==0" type="text" size="mini" icon="el-icon-edit-outline" style="font-size: 15px;padding:0;" @click="handleEditMailbox()" />
                    <span>{{ formdata.mailbox }}</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-table key="4" ref="table4" :data="formdata.logistics_list" border fit stripe highlight-current-row style="width: 100%;" height="300" header-cell-class-name="headerstyle">
                <el-table-column v-if="checkPermissionByMeta('BusinessRedinvoice',this.$route.meta.page_functions)=='9'&&typeToInvoice=='blueinvoice'" label="操作" prop="" width="60" align="center">
                  <template slot-scope="scope">
                    <el-button type="text" size="mini" icon="el-icon-edit-outline" style="font-size: 15px;" @click="handleEditLogistics(scope.row)" />
                  </template>
                </el-table-column>
                <el-table-column label="快递公司" prop="express_company_name" align="left">
                  <template slot-scope="scope">
                    <div>{{ scope.row.express_company_name }}</div>
                  </template>
                </el-table-column>
                <el-table-column label="快递单号" prop="express_order_no" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.express_order_no }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="操作日志" name="fifth">
              <Log v-if="activeName=='fifth'" :id="formdata.id" :in-dialog="false" title="操作日志" show-type="text" type="erpa_customer_invoice_info_tbl" height="200" />
            </el-tab-pane>
          </el-tabs>
        </el-form>
        <div class="footer">
          <el-button v-if="checkPermissionByMeta('FinanceRedinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='redinvoice' && formdata.is_refund==2 && formdata.ticket_status=='10'" type="primary" icon="el-icon-edit" @click.native="handleHaveTaken()">
            设置已取</el-button>
          <el-button v-if="checkPermissionByMeta('BusinessRedinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='redinvoice' && formdata.is_refund==2 && formdata.ticket_status=='11'" type="primary" icon="el-icon-edit" @click.native="handleHaveTaken()">
            设置已取</el-button>
          <el-button v-if="checkPermissionByMeta('BusinessRedinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='redinvoice' && formdata.ticket_status=='12' && formdata.is_refund==2" type="primary" icon="el-icon-edit" @click.native="handleFillinExpressnum()">
            填写单号</el-button>
          <el-button v-if="checkPermissionByMeta('BusinessRedinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='redinvoice' && formdata.ticket_status=='03' && formdata.invoice_type!=0 && formdata.is_refund==2 && formdata.invoice_type!=0" type="primary" icon="el-icon-edit" @click.native="handleAlterExpressnum()">
            修改单号</el-button>
          <!-- 财务权限 -->
          <el-button v-if="checkPermissionByMeta('FinanceBlueinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='blueinvoice' && formdata.ticket_status=='10'" type="primary" icon="el-icon-edit" @click.native="handleHaveTaken()">
            设置已取</el-button>
          <el-button v-if="checkPermissionByMeta('BusinessBlueinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='blueinvoice' && formdata.ticket_status=='11'" type="primary" icon="el-icon-edit" @click.native="handleHaveTaken()">
            设置已取</el-button>
          <el-button v-if="checkPermissionByMeta('BusinessBlueinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='blueinvoice' && formdata.ticket_status=='12'" type="primary" icon="el-icon-edit" @click.native="handleFillinExpressnum()">
            填写单号</el-button>
            <el-button v-if="checkPermissionByMeta('BusinessBlueinvoice',this.$route.meta.page_functions)=='9' && typeToInvoice=='blueinvoice' && formdata.ticket_status=='03' && formdata.invoice_type!=0" type="primary" icon="el-icon-edit" @click.native="handleAlterExpressnum()">
            修改单号</el-button>
          <el-button type="primary" icon="el-icon-download" @click="handleExport" :loading="exportLoading">导出</el-button>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="left_border">
          <DetailMultiTabsContainer
            v-if="id && modular_key"
            :id="id"
            :is-low-code-type="true"
            :is-custom="true"
            :log-data="logData"
            :is-fefresh-jjflow="isRefreshJJflow"
            :modular_key="modular_key"
            :need-show-tab-name="needShowTabName"
            :doc-model="docModel"
            :is-show-sp-btn="approvePermissionData.is_reciew"
            parent-component-name="AccountBalanceStatementDetail"
            @spBtnOprFunc="spBtnOprFunc"
          >
            <template slot="tab_body"></template>
          </DetailMultiTabsContainer>
        </div>
      </el-col>
    </el-row>
    <!-- 红冲 -->
    <InvoiceReversal ref="InvoiceReversal" :invoice-id="invoiceId" :invoice-reversal-type="'edit'" @handleGetList="getList" @handleArrowReresh="handleArrowReresh" />
    <!-- 填写/修改单号 -->
    <InvoiceSend ref="InvoiceSend" :invoice-id="invoiceId" :expressage-rule-form="expressageRuleForm" :expressage-type="expressageType" @handleGetList="getList" @handleArrowReresh="handleArrowReresh" />
    <!-- 编辑发票号/代码 -->
    <el-dialog :visible.sync="dialogVisibleInvoiceCode" :append-to-body="true" title="修改开票号码" top="2vh" width="800px">
      <el-form ref="invoiceNoForm" :model="invoiceCodeFormdata" :rules="invoiceCodeRules" label-position="right" label-width="100px">
        <el-form-item label="开票日期" prop="open_time">
          <el-date-picker v-trim v-model="invoiceCodeFormdata.open_time" placeholder="开票日期" type="date" value-format="yyyy-MM-dd" />
        </el-form-item>
        <el-table key="5" :data="invoiceCodeFormdata.code_list" border fit stripe highlight-current-row style="width: 100%;" height="300">
          <el-table-column label="发票代码" prop="invoice_code" align="left">
            <template slot-scope="scope">
              <el-input-number v-model="scope.row.invoice_code" :step="0" :controls="false" style="width:100%;text-align: left;" />
            </template>
          </el-table-column>
          <el-table-column label="发票号码" prop="invoice_no" align="left">
            <template slot-scope="scope">
              <el-input-number v-model="scope.row.invoice_no" :step="0" :controls="false" style="width:100%;text-align: left;" />
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoiceCode = false">取消</el-button>
        <el-button :loading="invoiceCodeLoading" type="primary" @click="submitInvoiceCode()">确定</el-button>
      </div>
    </el-dialog>
    <!-- 修改快递 -->
    <el-dialog :visible.sync="dialogVisibleExpressage" :append-to-body="true" title="修改物流" width="600px">
      <el-form ref="expressage-ruleForm" :model="expressageForm" :rules="expressageRules" class="expressage-ruleForm" label-position="right" label-width="100px">
        <el-form-item label="快递名称" prop="express_company_name">
          <el-input v-trim v-model="expressageForm.express_company_name" placeholder="请输入快递名称" />
        </el-form-item>
        <el-form-item label="快递单号" prop="express_order_no">
          <el-input v-trim v-model="expressageForm.express_order_no" placeholder="请输入快递单号" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleExpressage = false">取 消</el-button>
        <el-button :loading="invoiceSendLoading" type="primary" @click="handleSendSubmit">提 交</el-button>
      </span>
    </el-dialog>
    <!-- 修改邮箱 -->
    <el-dialog :visible.sync="dialogVisibleMailbox" :append-to-body="true" title="修改邮箱" width="400px">
      <el-form ref="mailbox-ruleForm" :model="mailboxForm" :rules="mailboxRules" class="mailbox-ruleForm" label-position="right" label-width="60px">
        <el-form-item label="邮 箱" prop="mailbox">
          <el-input v-trim v-model="mailboxForm.mailbox" placeholder="请输入邮箱" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleMailbox = false">取 消</el-button>
        <el-button :loading="invoiceMailboxLoading" type="primary" @click="handleMailboxSubmit">提 交</el-button>
      </span>
    </el-dialog>
    <!-- 修改地址 -->
    <el-dialog :visible.sync="dialogVisibleAddress" :append-to-body="true" title="修改地址" width="600px">
      <el-form ref="address-ruleForm" :model="addressForm" :rules="addressRules" class="address-ruleForm" label-position="right" label-width="100px">
        <el-form-item label="收件人" prop="receiver_name">
          <el-input v-trim v-model="addressForm.receiver_name" placeholder="请输入收件人" />
        </el-form-item>
        <el-form-item label="收件地址" prop="receiver_address">
          <el-input v-trim v-model="addressForm.receiver_address" placeholder="请输入收件地址" />
        </el-form-item>
        <el-form-item label="联系电话" prop="receiver_mobile">
          <el-input v-trim v-model="addressForm.receiver_mobile" placeholder="请输入联系电话" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleAddress = false">取 消</el-button>
        <el-button :loading="invoiceAddressLoading" type="primary" @click="handleAddressSubmit">提 交</el-button>
      </span>
    </el-dialog>
    <!-- 驳回 -->
    <InvoiceReject ref="InvoiceReject" :invoice-id="this.invoiceId" @handleGetList="getList" @handleArrowReresh="handleArrowReresh" />
    <!-- 开票 -->
    <InvoicingCode ref="InvoicingCode" :invoice-id="this.invoiceId" @handleGetList="getList" @handleArrowReresh="handleArrowReresh" />
    <!-- 作废 -->
    <InvoiceDestroy ref="InvoiceDestroy" :invoice-id="this.invoiceId" :invoice-no="invoiceNo" @handleGetList="getList" @handleArrowReresh="handleArrowReresh" />
  </div>
</template>

<script>
import {
  CancelInvoice,
  SetCancelInvoice,
  SetInvalidInvoice,
  SetAlreadyGetRedInvoice,
  DeleteInvoiceById,
  AddInvoiceCodeByInvoiceId,
  EditInvoiceCodeById,
  EditInvoiceById,
  RequestInvoice,
  GetInvoiceDetails,
  ApproveFXInvoice
} from '@/api/invoiceManagement'
import { parseTime, amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import ContractFile from '@/components/ContractFile'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import InvoiceReversal from './InvoiceReversal'
import InvoiceSend from './InvoiceSend'
import InvoiceReject from './InvoiceReject'
import InvoicingCode from './InvoicingCode'
import InvoiceDestroy from './InvoiceDestroy'
import { CheckUserPower, ViewLog,GetBaseData } from '@/api/common'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import FormApis from '@/api/commonPage/commonForm.js'
import CommonTable from "@/components/CommonTable";
export default {
  name: 'OutputInvoiceDetail',
  components: {
    UploadFile,
    ContractFile,
    Log,
    InvoiceReversal,
    InvoiceSend,
    InvoiceReject,
    InvoicingCode,
    InvoiceDestroy,
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    CommonTable
  },
  props: {
    formdata: {
      type: Object,
      default: {}
    },
    typeToInvoice: {
      type: String,
      require: true
    }
  },
  data() {
    return {
      activeName: 'first',
      cdnUrl: process.env.BASE_CDN_API,
      showSum: false,
      invoiceId: null,
      invoiceNo: null,
      exportLoading:false,
      invoiceCodeLoading: false,
      invoiceSendLoading: false,
      invoiceMailboxLoading: false,
      invoiceAddressLoading: false,
      expressageRuleForm: {},
      expressageType: 'create',
      dialogVisibleInvoiceCode: false,
      invoiceCodeFormdata: {
        open_time: '',
        code_list: []
      },
      invoiceCodeRules: {
        open_time: [
          { required: true, message: '请输入开票日期', trigger: 'change' }
        ]
      },
      dialogVisibleExpressage: false,
      expressageForm: {},
      expressageRules: {
        express_company_name: [
          { required: true, message: '请输入快递名称', trigger: 'blur' }
        ],
        express_order_no: [
          { required: true, message: '请输入快递单号', trigger: 'blur' }
        ]
      },
      dialogVisibleMailbox: false,
      mailboxForm: {},
      mailboxRules: {
        mailbox: [{ required: true, message: '请输入邮箱', trigger: 'blur' }]
      },
      dialogVisibleAddress: false,
      addressForm: {},
      addressRules: {
        receiver_name: [
          { required: true, message: '请输入收件人', trigger: 'blur' }
        ],
        receiver_address: [
          { required: true, message: '请输入收件地址', trigger: 'blur' }
        ],
        receiver_mobile: [
          { required: true, message: '请输入联系电话', trigger: 'blur' }
        ]
      },
      approvePermissionData: {}, // 判断是否显示审批按钮
      modular_key: 'VTA_invoice_application_jjflow',
      needShowTabName: [
        'approveAndComment',
        'reviewProcess',
        'checkLog',
        'operationLog'
      ],
      id:'',
      logData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      docModel: 'VTAInvoiceApplication',
      module: 'invoice',
      redRushReasonList:[],
      invoiceTypeList:[]
    }
  },
  computed: {
    // 票根 文本显示
    formatInvoiceType() {
      return function(value) {
        const obj = this.invoiceTypeList && this.invoiceTypeList.find(v => v.value === value )
        return obj && obj.name
      }
    },

    // 红冲原因 文本显示
    red_rush_remark(){
      return function(value) {
        if (this.redRushReasonList&&this.redRushReasonList.length > 0) {
          const obj = this.redRushReasonList.find(v => v.value === value)
          return obj&&obj.name
        }
      }
    }
  },
  watch: {
    'formdata.id': {
      handler(newValue, oldValue) {
        this.id = newValue
        this.activeName = 'first'
        this.showSum = true
        this.invoiceId = this.formdata.id
        this.addViewLog()
        this.checkUserPermission()
        this.logData = {
          listQuery: {
            key: this.id,
            table: 'celeb_platform_balance_check_tbl',
            serviceCode: 'celeb'
          }
        }
        this.$nextTick(() => {
          this.$refs.commonTable.doLayout()
        })
      },      
      deep: true,
      immediate: true
    },
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsRefreshBackNode: () => this.isRefreshBackNode
    }
  },
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
        this.isRefreshBackNode = false
      }
    })
  },
  created (){
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    checkPermissionByMeta,
    /**
     * @description: 初始化获取下拉数据源
     */
    getInfo (){
      GetBaseData({
        codetypes: "invoice_red_rush_reason,erpa_customer_invoice_type",
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const {invoice_red_rush_reason,erpa_customer_invoice_type} = response.data.res_content
          this.redRushReasonList = invoice_red_rush_reason
          this.invoiceTypeList =erpa_customer_invoice_type
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 添加查看日志
     */
     addViewLog() {
      ViewLog({
        biz_order_id: +this.id,
        doc_model: this.docModel
      }).then((response) => {
        if (response.data.res_status_code !== '0') {
          this.$message.error(response.data.res_message)
        }
      })
    },
    
     /**
     * @description: 获取当前人的审批权限。
     */
     checkUserPermission() {
      CheckUserPower({
        biz_order_id: +this.id,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'approvePermissionData', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 根据操作类型（同意、驳回、退回）进行审批操作。
     * @param { Object } data - 包含审批操作信息的对象。
     */
     spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = { remark, docModel: this.docModel, id: this.id }
      spType === '100'
        ? this.sendBack(node_id)
        : spType === '99'
          ? this.successCheck()
          : this.rejectCheck()
    },

    /**
     * @description: 将审批退回到指定的节点。
     * @param { String } node_id - 目标节点ID
     */
    sendBack(node_id) {
      SendBack({
        biz_order_id: this.id.toString(),
        modular_key: this.modular_key,
        node_id: node_id,
        remark: this.flowOperationData.remark
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.getStatusContinueChecked('100')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 审核通过当前审批流程。
     */
    successCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonApprove({ ...params }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message.success('审核成功！')
          this.getStatusContinueChecked('99')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 驳回当前审批流程。
     */
    rejectCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonReject({ ...params }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message.success('驳回成功！')
          this.getStatusContinueChecked('10')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    
    /**
     * @description: 在审批操作完成后决定是否继续审批流程。
     * @param {String} status - 审批操作后的状态。
     */
     getStatusContinueChecked(status) {
      this.isShowSpModal = true
      this.isRefreshJJflow = true // 是否刷新审批流程
      this.isRefreshBackNode = true // 是否刷新退回节点列表
      this.addViewLog()
      this.checkUserPermission()
    },

    /**
     * @description: 获取列表数据 并关闭弹框
     */
    getList() {
      this.$emit('handleGetList')
    },

     /**
     * @description: 刷新当前弹框数据
     */
    handleArrowReresh() {
      this.$emit('handleArrowReresh')
    },

     /**
     * @description: 设置已取 信息确认框
     */
    handleHaveTaken() {
      this.$confirm('确认设置已取？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '我再想想',
        type: 'warning'
      })
        .then(() => {
          SetAlreadyGetRedInvoice({ id: this.formdata.id }).then((res) => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '设置成功!'
              })
              this.handleArrowReresh()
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

    /**
     * @description: 填写快递单号
     */
    handleFillinExpressnum() {
      this.expressageType = 'create'
      ;(this.expressageRuleForm = {
        id: this.formdata.id,
        express_type: '',
        express_company_name: '',
        express_order_no: ''
      }),
      this.$refs.InvoiceSend.handleOpen()
    },

    /**
     * @description: 修改单号
     */
    handleAlterExpressnum() {
      this.expressageRuleForm.id = this.formdata.id
      if (this.formdata.logistics_list && this.formdata.logistics_list.length > 0) {
        const {express_company_name,express_order_no,express_type} = this.formdata.logistics_list[0]
        this.$set(this.expressageRuleForm,'express_company_name',express_company_name)
        this.$set(this.expressageRuleForm,'express_order_no',express_order_no)
        this.$set(this.expressageRuleForm,'express_type',express_type)
      }else {
        this.$set(this.expressageRuleForm,'express_company_name','')
        this.$set(this.expressageRuleForm,'express_order_no','')
        this.$set(this.expressageRuleForm,'express_type','')
      }
      this.expressageType = 'edit'
      this.$refs.InvoiceSend.handleOpen()
    },

    /**
     * @description: 新增发票号/代码
     */
    handleAddCodelist() {
      this.invoiceCodeFormdata.code_list = []
      const data = {
        invoice_code: undefined,
        invoice_no: undefined
      }
      this.invoiceCodeFormdata.id = ''
      this.invoiceCodeFormdata.invoice_id = this.formdata.id
      this.invoiceCodeFormdata.code_list.push(data)
      this.dialogVisibleInvoiceCode = true
    },

    /**
     * @description: 新增发票号/代码
     */
    handleEditCodelist(row) {
      this.invoiceCodeFormdata.code_list = []
      const data = {
        invoice_code: row.invoice_code,
        invoice_no: row.invoice_no
      }
      this.invoiceCodeFormdata.id = row.id
      this.$set(
        this.invoiceCodeFormdata,
        'open_time',
        row.open_time === '0001-01-01T00:00:00' ? '' : row.open_time
      )
      this.invoiceCodeFormdata.code_list.push(data)
      this.dialogVisibleInvoiceCode = true
    },

    /**
     * @description: 编辑发票号
     */
    submitInvoiceCode() {
      const data = {
        invoice_id: this.formdata.id,
        id: this.invoiceCodeFormdata.id,
        invoice_code: this.invoiceCodeFormdata.code_list[0].invoice_code,
        invoice_no: this.invoiceCodeFormdata.code_list[0].invoice_no,
        open_time: this.invoiceCodeFormdata.open_time
      }
      if (!data.invoice_code || !data.invoice_no) {
        return this.$message({
          type: 'error',
          message: '请填写发票代码/号码'
        })
      }
      this.invoiceCodeLoading = true
      const apiList = [
        AddInvoiceCodeByInvoiceId,
        EditInvoiceCodeById
      ]
      apiList[data.id == ''?0:1](data).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '保存成功!'
          })
          this.dialogVisibleInvoiceCode = false
          this.handleArrowReresh()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.invoiceCodeLoading = false
      })
    },

    /**
     * @description: 删除发票号/代码
     */
    handleDeleteCodelist(row) {
      this.$confirm('确认删除开票号码？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '我再想想',
        type: 'warning'
      })
        .then(() => {
          DeleteInvoiceById({ id: row.id }).then((res) => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '删除成功!'
              })
              this.handleArrowReresh()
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

    /**
     * @description: 编辑快递信息
     */
    handleEditLogistics() {
      if (this.formdata.logistics_list && this.formdata.logistics_list.length > 0) {
        this.$set(this.expressageForm,'express_company_name',this.formdata.logistics_list[0].express_company_name)
        this.$set(this.expressageForm,'express_order_no',this.formdata.logistics_list[0].express_order_no)
      }
      this.$set(this.expressageForm, 'id', this.formdata.id)
      this.dialogVisibleExpressage = true
    },

    /**
     * @description: 编辑快递信息提交
     */
    handleSendSubmit() {
      this.$refs['expressage-ruleForm'].validate((valid) => {
        if (valid) {
          this.invoiceSendLoading = true
          EditInvoiceById({ OperationType: 3, ...this.expressageForm }).then(
            (res) => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功!'
                })
                this.dialogVisibleExpressage = false
                this.handleArrowReresh()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            }
          ).finally(() => {
            this.invoiceSendLoading = false
          })
        } else {
          return false
        }
      })
    },
    
    /**
     * @description: 编辑邮箱
     */
    handleEditMailbox() {
      this.$set(this.mailboxForm, 'id', this.formdata.id)
      this.$set(this.mailboxForm, 'mailbox', this.formdata.mailbox)
      this.dialogVisibleMailbox = true
    },

    /**
     * @description: 编辑邮箱提交
     */
    handleMailboxSubmit() {
      this.$refs['mailbox-ruleForm'].validate((valid) => {
        if (valid) {
          this.invoiceMailboxLoading = true
          EditInvoiceById({ OperationType: 2, ...this.mailboxForm }).then(
            (res) => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功!'
                })
                this.dialogVisibleMailbox = false
                this.handleArrowReresh()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            }
          ).finally(() => {
            this.invoiceMailboxLoading = false
          })
        } else {
          return false
        }
      })
    },

    /**
     * @description: 修改收件地址
     */
    handleEditAddress() {
      this.$set(this.addressForm, 'id', this.formdata.id)
      this.$set(this.addressForm, 'receiver_name', this.formdata.receiver_name)
      this.$set(this.addressForm,'receiver_address',this.formdata.receiver_address)
      this.$set(this.addressForm,'receiver_mobile',this.formdata.receiver_mobile)
      this.dialogVisibleAddress = true
    },

     /**
     * @description: 修改收件地址提交
     */
    handleAddressSubmit() {
      this.$refs['address-ruleForm'].validate((valid) => {
        if (valid) {
          this.invoiceAddressLoading = true
          EditInvoiceById({ OperationType: 1, ...this.addressForm }).then(
            (res) => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功!'
                })
                this.dialogVisibleAddress = false
                this.handleArrowReresh()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            }
          ).finally(() => {
            this.invoiceAddressLoading = false
          })
        } else {
          return false
        }
      })
    },
    
     /**
     * @description: 导出
     */
    handleExport() {
      this.exportLoading = true
      GetInvoiceDetails({
        id: this.formdata.id,
        export_excel: 2
      }).then((res) => {
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.exportLoading = false
      })
    },
    
    /**
     * @description: 关闭弹框
     */
    handleCloseDialog() {
      this.$emit('handleCloseDialog')
    },

    /**
     * @description: 发起签署
     */
    handleLinkToSign() {
      this.handleCloseDialog()
      this.$router.push({
        name: 'initiatingSignature'
      })
    },
    
    /**
     * @description: 合计
     */
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },

    /**
     * @description: 单页合计金额
     */
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['num'] = data.map((item) => Number(item['num']))
      values['paid'] = data.map((item) => Number(item['paid']))
      values['price_tax_sum'] = data.map((item) =>
        Number(item['price_tax_sum'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'num':
            sums[index] = amountFormat(this.sum(values['num']))
            break
          case 'price_tax_sum':
            sums[index] = amountFormat(this.sum(values['price_tax_sum']))
            break
          case 'paid':
            sums[index] = amountFormat(this.sum(values['paid']))
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    }
  }
}
/* invoice_info 详情头
detail_list  详情
contract_no_list 开票主体
code_list 发票
logistics_list 地址及物流  */
</script>

<style lang="scss" scoped>
.footer {
  margin: 25px 0 0 0;
  float: right;
}
.mes-wrapper {
  display: inline-block;
}
.ellipsis-wrapper {
  width: 100%;
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/deep/ .el-input-number .el-input__inner {
  text-align: left;
}
</style>

