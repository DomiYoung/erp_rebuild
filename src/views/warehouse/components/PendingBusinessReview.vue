<template>
  <div v-loading="loading" class="outall">
    <div class="box">
      <div class="title">
        <el-row :gutter="20">
          <el-col :span="5">账户信息明细</el-col>
          <el-col v-if="formdata.account_no!=='NA'" :span="19">
            <el-row :gutter="20">
              <el-col :span="6">
                <span class="fz-m">预存款金额：{{ amountFormat(formdata.deposit_balance) }}</span>
              </el-col>
              <el-col :span="6">
                <span class="fz-m">授信金额：{{ amountFormat(formdata.credit_amount) }}</span>
              </el-col>
              <el-col :span="6">
                <span class="fz-m">冻结金额（待扣）：{{ amountFormat(formdata.freezing_amount) }}</span>
              </el-col>
              <el-col :span="6">
                <span class="fz-m">可用余额：{{ amountFormat(formdata.balance) }}</span>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </div>
      <div class="con">
        <p style="margin:0">主体信息</p>
        <el-form ref="ruleForm" :model="formdata" label-width="130px" class="demo-ruleForm">
          <div class="basicInfo mt10">
            <el-row :gutter="20">
              <el-col v-if="formdata.account_no!=='NA'" :span="6">
                <el-form-item label="账户编号" prop="account_no">
                  <el-input v-trim v-model="formdata.account_no" disabled clearable placeholder="账户编号"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :rules="[{required: true, message: '请填写账户名称',trigger: 'blur'}]" label="账户名称" prop="account_name">
                  <el-input v-trim v-model="formdata.account_name" clearable placeholder="账户名称"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :rules="[{required: true, message: '请选择客户主体',trigger: 'blur'}]" label="客户主体" prop="merchant_id">
                  <ChooseMain :nc-id.sync="formdata.merchant_id" :nc-name.sync="formdata.biz_customer_name" :nc-code.sync="formdata.company_code" :is-check-link="false" :is-can-edit="(status !== '20' && status !== '90') ||formdata.account_no=='NA' || changeMainContract" @handleNameType="handleNameType" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :rules="name_typeLog === 1 ? [] : [{required: true, message: '请填写注测资本',trigger: 'blur'}]" label="注册资本" prop="registered_capital">
                  <el-input v-trim v-model="formdata.registered_capital" clearable placeholder="注册资本" @blur="handleBlurUp($event)" @keyup.native="handleKeyUp($event)"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">
                <el-form-item :rules="name_typeLog === 1 ? [] : [{required: true, message: '请填写法定代表人',trigger: 'blur'}]" label="法定代表人" prop="legal_representative_name">
                  <el-input v-trim v-model="formdata.legal_representative_name" clearable placeholder="法定代表人"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :rules="name_typeLog === 1 ? [] : [{required: true, message: '请填写实际控制人',trigger: 'blur'}]" label="实际控制人" prop="actual_controller_name">
                  <el-input v-trim v-model="formdata.actual_controller_name" clearable placeholder="实际控制人"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="付款账户" prop="payment_account">
                  <el-input v-trim v-model="formdata.payment_account" :rows="1" placeholder="当充值时获取手动录入的账户" type="textarea" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :rules="[{required: true, message: '请选择收款账户',trigger: 'change'}]" label="收款账户" prop="account_company">
                  <el-select v-trim v-model="formdata.account_company" style="width:100%" clearable filterable placeholder="收款账户">
                    <el-option v-for="item in baseInfo.agency_account_company" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">
                <el-form-item label="联系人" prop="contact_person">
                  <el-input v-trim v-model="formdata.contact_person" clearable placeholder="联系人"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="联系电话" prop="mobile">
                  <el-input v-trim v-model="formdata.mobile" clearable placeholder="联系电话"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="邮箱" prop="e_mail">
                  <el-input v-trim v-model="formdata.e_mail" clearable placeholder="邮箱"/>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item :rules="[{required: true, message: '请选择结算店铺',trigger: 'change'}]" label="结算店铺" prop="shops">
                  <el-select v-trim v-model="formdata.shops" multiple style="width:100%" clearable filterable placeholder="结算店铺">
                    <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">
                <el-form-item label="代发等级" prop="customer_level">
                  <el-select v-trim v-model="formdata.customer_level" style="width:100%" clearable filterable placeholder="代发等级">
                    <el-option v-for="item in customer_level_base_list" :key="item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="升级模式" prop="customer_level_auto_upgrade">
                  <el-select v-trim v-model="formdata.customer_level_auto_upgrade" style="width:100%" clearable filterable placeholder="升级模式">
                    <el-option key="0" label="不升降级" value="0" />
                    <el-option key="1" label="自动升降级" value="1" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col v-if="formdata.account_no!=='NA'" :span="12">
                <el-checkbox v-trim v-model="changeMainContract">变更主体、合同</el-checkbox>
                <el-button v-waves :disabled="!changeMainContract" style="margin-left:10px;" type="primary" icon="el-icon-upload" @click="handleUploadVoucher">上传变更凭证</el-button>
              </el-col>
            </el-row>
            <div style="margin:10px 0;font-size:14px">
              <span style="color:red">*</span>
              <span>关联合同号</span>
            </div>
            <!-- 基本信息表格 -->
            <ChooseContact :is-show-title="false" :account_no="formdata.account_no" :status="$route.query.status" :is-can-edit="changeMainContract" :height="300" :list.sync="formdata.contract_list"/>
          </div>
          <el-divider/>
          <div class="settlementInfo">
            <p style="margin:0">结算信息</p>
            <div class="mt10">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item :rules="[{required: true, message: '请选择结算类别',trigger: 'change'}]" label="结算类别" prop="clearing_type">
                    <el-select v-trim v-model="formdata.clearing_type" style="width:100%" clearable filterable placeholder="结算类别">
                      <el-option v-for="item in baseInfo.agency_clearing_type" :key="item.value" :label="item.name" :value="item.value"/>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item :rules="[{required: true, message: '请选择结算方式',trigger: 'change'}]" label="结算方式" prop="settlement_method">
                    <el-select v-trim v-model="formdata.settlement_method" style="width:100%" clearable filterable placeholder="结算方式">
                      <el-option v-for="item in baseInfo.settlement_method" :key="item.value" :label="item.name" :value="item.value"/>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col v-if="formdata.settlement_method == 1" :span="6">
                  <el-form-item :rules="formdata.settlement_method != 2 ? [{required: true, message: '请填写次月还款日',trigger: 'blur'}]:[]" label="次月还款日" prop="next_month_pay_day">
                    <el-input-number :min="6" :max="28" :disabled="!formdata.first_time_setup" v-trim v-model="formdata.next_month_pay_day" style="width:93%" clearable placeholder="次月还款日"/>
                    <el-tooltip class="item" effect="light" content="只可设定一次，不可修改" placement="top-start">
                      <i style="width:5%;color:red" class="el-icon-warning"></i>
                    </el-tooltip>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="结算折扣" prop="discount">
                    <el-input v-trim v-model="formdata.discount" clearable placeholder="结算折扣"/>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item :rules="[{required: true, message: '请选择是否对账',trigger: 'change'}]" label="是否对账" prop="is_reconciliation">
                    <el-select v-trim v-model="formdata.is_reconciliation" style="width:100%" clearable filterable placeholder="是否对账">
                      <el-option :value="0" label="否" />
                      <el-option :value="1" label="是" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="允许提现" prop="is_withdrawal">
                    <el-select v-trim v-model="formdata.is_withdrawal" style="width:100%" clearable filterable placeholder="允许提现">
                      <el-option :value="0" label="否" />
                      <el-option :value="1" label="是" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col v-if="formdata.is_withdrawal == 1" :span="6">
                  <el-form-item :rules="formdata.is_withdrawal != 0 ? [{required: true, message: '请填写最多提现金额',trigger: 'blur'}]:[]" label="最多可提现金额(1-100%)" prop="withdrawal_amount_proportion">
                    <el-input v-trim v-model="formdata.withdrawal_amount_proportion" clearable placeholder="最多可提现金额"/>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="余额预警类型" prop="alert_type">
                    <el-select v-trim v-model="formdata.alert_type" placeholder="余额预警类型" style="width:62%" @change="handerAlerttypeChange(formdata.alert_type)">
                      <el-option label="以设定金额预警" value="0" />
                      <el-option label="以销量天数预警" value="1" />
                    </el-select>
                    <el-input v-if="formdata.alert_type=='0'" v-trim v-model="formdata.alert_amount" placeholder="预警金额" style="width:36%" />
                    <el-input v-if="formdata.alert_type=='1'" v-trim v-model="formdata.alert_sales_days" placeholder="预警天数" style="width:36%" />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item :rules="[{required: true, message: '请选择预警通知人员',trigger: 'change'}]" label="预警通知人员" prop="alert_users">
                    <el-select v-trim v-model="formdata.alert_users" multiple style="width:100%" clearable filterable placeholder="预警通知人员">
                      <el-option v-for="item in user_list" :key="item.id" :label="item.user_name" :value="item.id"/>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </div>
          <el-divider/>
          <div class="billInfo">
            <p style="margin:0;">开票信息</p>
            <div class="mt10">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="开户行" prop="bank">
                    <el-input v-trim v-model="formdata.bank" clearable placeholder="开户行"/>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="银行账号" prop="account_bank">
                    <el-input v-trim v-model="formdata.account_bank" clearable placeholder="银行账号"/>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="开票类型" prop="invoice_type">
                    <el-select v-trim v-model="formdata.invoice_type" style="width:100%" clearable filterable placeholder="开票类型">
                      <el-option v-for="item in invoice_type" :key="item.value" :label="item.label" :value="item.value"/>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="开票税率" prop="invoice_ratio">
                    <el-select v-trim v-model="formdata.invoice_ratio" style="width:100%" clearable filterable placeholder="开票税率">
                      <el-option v-for="item in invoice_ratio" :key="item.value" :label="item.label" :value="item.value"/>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </div>
          <el-divider/>
          <div class="warehouseInfo">
            <p style="margin:0;">仓库信息</p>
            <div class="mt10">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="是否独立仓" prop="is_independent_warehouse">
                    <el-select v-trim v-model="formdata.is_independent_warehouse" placeholder="是否独立仓" style="width:53%">
                      <el-option :value="0" label="否" />
                      <el-option :value="1" label="芳星独立仓" />
                      <el-option :value="2" label="自采独立仓" />
                    </el-select>
                    <el-button v-if="formdata.is_independent_warehouse > 0" type="primary" style="width:45%" @click="handleAddIndiWarehouse">新增独立仓</el-button>
                  </el-form-item>
                </el-col>
                <el-col v-if="formdata.is_independent_warehouse > 0" :span="6">
                  <el-form-item label="是否冻结在库金额【仅适用独立仓】" prop="is_frozen">
                    <el-select v-trim v-model="formdata.is_frozen" placeholder="是否冻结在库金额【仅适用独立仓】" style="width:100%">
                      <el-option :value="0" label="否" />
                      <el-option :value="1" label="是" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col v-if="formdata.is_independent_warehouse > 0" :span="6">
                  <el-form-item label="开启智能调拨" prop="allow_intelligent_allocation">
                    <el-select v-trim v-model="formdata.allow_intelligent_allocation" placeholder="开启智能调拨" style="width:100%">
                      <el-option :value="0" label="否" />
                      <el-option :value="1" label="是" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row v-if="formdata.is_independent_warehouse > 0 && formdata.allow_intelligent_allocation == 1" :gutter="20">
                <el-col :span="6">
                  <el-form-item label="调拨数量(调拨够几天销量)" prop="allocation_sales_days">
                    <el-input-number v-trim v-model="formdata.allocation_sales_days" :min="0" label="调拨数量（调拨够几天销量）"/>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="最小数量(低于几天销量开始调拨)" prop="allocation_min_quantity">
                    <el-input-number v-trim v-model="formdata.allocation_min_quantity" :min="0" label="最小数量（低于几天销量开始调拨）"/>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row v-if="formdata.is_independent_warehouse > 0" :gutter="20">
                <el-col :span="6">
                  <el-form-item label="采购调拨结算价" prop="allocate_price_type">
                    <el-select v-trim v-model="formdata.allocate_price_type" placeholder="采购调拨结算价" style="width:100%">
                      <el-option v-for="item in baseInfo.allocate_product_price" :key="item.value" :label="item.name" :value="item.value"/>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="佣金比例(%)" prop="commission_rate">
                    <el-input v-trim v-model="formdata.commission_rate" clearable placeholder="佣金比例(%)"/>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-table v-if="formdata.is_independent_warehouse > 0" ref="tableWarehouse" :data="formdata.indi_warehouse_list" :height="180" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
                <el-table-column label="调拨仓" prop="allocate_warehouse" align="left">
                  <template slot-scope="scope">
                    <el-select v-trim v-model="scope.row.allocate_warehouse" placeholder="调拨仓" style="width:100%">
                      <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column label="独立仓" prop="independent_warehouse" align="left">
                  <template slot-scope="scope">
                    <el-select v-trim v-model="scope.row.independent_warehouse" placeholder="独立仓" style="width:100%">
                      <el-option v-for="item in warehouse_list" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column label="是否可指定价格" prop="is_set_price" align="left">
                  <template slot-scope="scope">
                    <el-select v-trim v-model="scope.row.is_set_price" placeholder="是否可指定价格" style="width:100%">
                      <el-option :value="1" label="是" />
                      <el-option :value="0" label="否" />
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column label="编辑" align="center">
                  <template slot-scope="scope">
                    <el-button type="primary" size="mini" icon="el-icon-del" @click="handleDel(scope.$index,scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
          <!-- 驳回备注 -->
          <div v-if="status === '90'">
            <el-divider/>
            <p style="margin:0;">驳回备注</p>
            <el-row :gutter="20" class="mt10">
              <el-col :span="12">
                <el-form-item label="备注说明" prop="finance_confirm_memo">
                  <el-input :rows="3" v-trim v-model="formdata.finance_confirm_memo" type="textarea" disabled clearable placeholder="备注"/>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </el-form>
      </div>
    </div>
    <div class="detail_bottom">
      <el-col :span="24" class="pd20_0 flex_center_center">
        <Back :t="$route.query.t" :link="activeName" />
        <el-button v-if="status === '20' || status === '90'" type="primary" style="margin: 0 0 0 30px;" @click="handleCommonSumbit(1)">提交</el-button>
        <el-button v-if="status === '20'" type="danger" style="margin: 0 0 0 30px;" @click="handleCommonSumbit(2)">停用</el-button>
        <el-button v-if="status === '00'" type="primary" style="margin: 0 0 0 30px;" @click="handleCommonSumbit(3)">审核</el-button>
        <el-button v-if="status === '00'" type="primary" style="margin: 0 0 0 30px;" @click="handleCommonSumbit(0)">保存草稿</el-button>
        <el-button v-if="formdata.account_no=='NA'" type="danger" style="margin: 0 0 0 30px;" @click="handleAuditReject">审核驳回</el-button>
      </el-col>
    </div>
    <!-- 上传凭证 -->
    <el-dialog :visible.sync="dialogCompactVisible" :append-to-body="true" title="上传凭证" width="800px">
      <div style="min-height:120px">
        <UploadFile v-if="dialogCompactVisible" id="compact" :files="upload_change_voucher_url" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" @changeFile="changeCompact"/>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCompactVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleSaveFile">保存</el-button>
      </div>
    </el-dialog>
    <!-- 审核的模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleCheck" :append-to-body="true" title="审核" width="700px">
      <el-form ref="formCheck" :model="formCheck" class="ruleFormCheck" label-position="right" label-width="110px">
        <el-form-item :rules="[{ required: true, message: '请选择审核状态', trigger: 'change' }]" label="审核" prop="audit_status">
          <el-radio-group :disabled="checkReject" v-trim v-model="formCheck.audit_status" @change="handleChangeAudit">
            <el-radio :label="0">审核通过</el-radio>
            <el-radio :label="1">审核驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item :rules="formCheck.audit_status === 1 ? [{ required: true, message: '请输入备注', trigger: 'blur' }] : []" label="备注" prop="business_confirm_memo">
          <el-input :rows="3" v-trim v-model="formCheck.business_confirm_memo" type="textarea" placeholder="请输入备注" style="width:90%;"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCheck = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveCheck">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 修改备注模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleRemark" :append-to-body="true" title="备注" width="700px">
      <el-form ref="formRemark" :model="formRemark" class="ruleFormRemark" label-position="right" label-width="110px">
        <el-form-item :rules="[{ required: true, message: '请输入备注', trigger: 'blur' }]" label="备注" prop="business_confirm_memo">
          <el-input :rows="3" v-trim v-model="formRemark.business_confirm_memo" type="textarea" placeholder="请输入备注" style="width:90%;"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRemark = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveRemark">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetBaseData,
  GetShopList,
  GetUserList,
  GetWarehouseList,
} from '@/api/common' // 公用请求方法
import {
  GetAccountDetailDelivery, // 获取详情接口
  UpdateAccountById, // 保存，提交
  DeactivateAccount, // 停用
  FinancialAuditByAccountId // 驳回调用
} from '@/api/account'
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import ChooseMain from '@/components/ChooseMain' // 客户主体
import ChooseContact from './ChooseContact' // 选择合同
import Back from '@/components/Back'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'PendingBusinessReview',
  directives: { waves },
  components: {
    UploadFile,
    ChooseMain,
    Back,
    ChooseContact
  },
  data() {
    return {
      name_typeLog: 1, // 默认是个人
      loading: false, // loading
      activeName: this.$route.query.activeName,
      detail_type: this.$route.query.detail_type,
      upload_change_voucher_url: '', // 文件
      formdata: {
        alert_users: [], // 预警通知人员
        shops: [], // 结算店铺
        upload_change_voucher_url: '', // 上传凭证
        indi_warehouse_list: [], // 新增独立仓
        contract_list: [] // 合同信息
      },
      changeMainContract: false, // 变更主体合同
      associatedContractNo: false, // 关联合同号
      contractIds: '', // 所有合同id
      contracts: '', // 所有合同号拼接
      account_company_list: [], // 收款账户
      shop_list: [], // 结算店铺
      customer_level_base_list: [
        { label: '代销价', value: '1' },
        { label: '大代发价', value: '2' },
        { label: '特代发价', value: '3' },
        { label: '特别价', value: '4' }
      ], // 代发等级
      clearing_type_base_list: [], // 结算类别
      settlementMethodList: [], // 结算方式
      user_list: [], // 预警通知人员
      invoice_type: [
        { label: '专票', value: '10' },
        { label: '普票', value: '20' }
      ],
      invoice_ratio: [
        { label: '3%', value: '3%' },
        { label: '6%', value: '6%' },
        { label: '不开', value: '不开' }
      ],
      allocate_price_type_list: [], // 采购调拨结算价
      warehouse_list: [], // 调拨仓库
      dialogCompactVisible: false,
      status: '', // 状态判断，20审核通过，00业务审核，90驳回
      dialogVisibleCheck: false, // 审核
      formCheck: {
        audit_status: 0, // 0通过，1不通过
        business_confirm_memo: '' // 业务审核备注
      }, // 审核
      dialogVisibleRemark: false, // 修改备注
      formRemark: {
        business_confirm_memo: '' // 业务审核备注
      },
      formdataCopy: {}, //! 复制整个内容
      checkReject: false,
      baseInfo: {}, // 基本信息
    }
  },
  created() {
    this.getInfo()
    this.status = this.$route.query.status // 状态
  },
  mounted() {
    this.getDetail()
  },
  methods: {
    parseTime,
    amountFormat,
    getInfo() {
      // 结算店铺
      GetShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 收款账户
      GetBaseData({ codetypes: 'agency_account_company,agency_clearing_type,settlement_method,allocate_product_price' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.baseInfo = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      // 预警通知人员
      GetUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.user_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 调拨仓库
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 余额预警change
    handerAlerttypeChange(value) {
      if (value == '0') {
        this.formdata.alert_sales_days = 0
      } else if (value == '1') {
        this.formdata.alert_amount = 0
      }
    },
    // 新增独立仓表格中删除
    handleDel(index, row) {
      this.formdata.indi_warehouse_list.splice(index, 1)
    },
    // 新增独立仓
    handleAddIndiWarehouse() {
      const newAdd = { allocate_warehouse: '', independent_warehouse: '' }
      this.formdata.indi_warehouse_list.push(newAdd)
    },
    // 上传凭证
    handleUploadVoucher() {
      this.dialogCompactVisible = true
    },
    // 上传
    changeCompact(i) {
      this.upload_change_voucher_url = i
    },
    // 保存文件
    handleSaveFile() {
      this.formdata.upload_change_voucher_url = this.upload_change_voucher_url // 保存
      this.$message({
        type: 'success',
        message: '保存成功!'
      })
      this.dialogCompactVisible = false
    },
    // 获取详情数据
    getDetail() {
      this.loading = true
      GetAccountDetailDelivery({
        id: this.$route.query.id,
        detail_type: this.$route.query.detail_type,
        if_detail: this.$route.query.if_detail
      }).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.$refs['ruleForm'].resetFields()
          const formdata = res.data.res_content
          formdata.settlement_method = String(formdata.settlement_method)
          // 结算店铺处理
          if (formdata.shops) {
            this.$set(formdata, 'shops', formdata.shops.split(','))
          }
          // 预警通知人员
          if (formdata.alert_users) {
            this.$set(formdata, 'alert_users', formdata.alert_users.split(',').map(Number))
          }
          this.name_typeLog = formdata.name_type // 公司个人
          this.upload_change_voucher_url = formdata.upload_change_voucher_url
          if (this.upload_change_voucher_url) {
            this.changeMainContract = true
          }
          formdata.indi_warehouse_list = formdata.indi_warehouse_list ? formdata.indi_warehouse_list : []
          // 如果是业务审核需要添加最后一行搜索信息
          if (this.status === '00' || (this.status === '90' && formdata.account_no === 'NA')) {
            formdata.contract_list.push({
              id: '',
              contract_no: '',
              esign_name: '',
              country_type: ''
            })
          }
          this.formdata = formdata
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 提交审核
    handleCommonSumbit(type) {
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          // 处理多选的数据

          const formdata = JSON.parse(JSON.stringify(this.formdata))
          if (
            formdata.is_independent_warehouse > 0 &&
                        formdata.indi_warehouse_list.length == 0
          ) {
            this.$message({
              type: 'error',
              message: '请配置调拨仓'
            })
            return false
          }
          // 如果是否是独立仓选择否，则需要清空已经被隐藏的数据
          if (formdata.is_independent_warehouse === 0) {
            formdata.allow_intelligent_allocation = ''
            formdata.is_frozen = ''
            formdata.allocation_sales_days = ''
            formdata.allocation_min_quantity = ''
            formdata.allocate_price_type = ''
            formdata.commission_rate = ''
            formdata.indi_warehouse_list = []
          }
          //! 判断合同是否都有填写
          formdata.contract_list = formdata.contract_list.filter(item => {
            return item.id
          })
          if (formdata.contract_list.length === 0) {
            return this.$message({
              type: 'error',
              message: '请关联合同信息'
            })
          }
          const flagCountryType = formdata.contract_list.every(item => {
            return item.country_type
          })
          if (!flagCountryType) {
            return this.$message({
              type: 'error',
              message: '关联的合同信息存在未选择的合同类型'
            })
          }
          formdata.shops = formdata.shops.join(',')
          formdata.alert_users = formdata.alert_users.join(',')
          this.formdataCopy = formdata
          // type:0 保存草稿 1: 提交 2:停用 3:审核
          if (type === 0) {
            this.formdataCopy.type = 0
            this.handleRequestCommon()
          } else if (type === 1) {
            // 如果勾选变更主体合同，必须上传变更凭证
            if (this.changeMainContract && !this.formdataCopy.upload_change_voucher_url) {
              return this.$message({
                type: 'error',
                message: '请上传变更凭证！'
              })
            }
            this.formdataCopy.type = 1
            this.dialogVisibleRemark = true
            this.$nextTick(() => {
              this.$refs['formRemark'].resetFields()
            })
          } else if (type === 2) {
            this.formdataCopy.type = 2
            this.formdataCopy.disable_flag = 1
            this.handleRequestCommon()
          } else if (type === 3) {
            this.checkReject = false
            this.formdataCopy.type = 3
            this.dialogVisibleCheck = true
            this.$nextTick(() => {
              this.$refs['formCheck'].resetFields()
            })
          }
        } else {
          return false
        }
      })
    },
    // 审核类型切换
    handleChangeAudit() {
      this.$refs['formCheck'].clearValidate()
    },
    // 点击提交按钮里面确定
    handleSaveRemark() {
      this.$refs['formRemark'].validate((valid) => {
        if (valid) {
          this.formdataCopy.business_confirm_memo = this.formRemark.business_confirm_memo
          this.handleRequestCommon()
        } else {
          return false
        }
      })
    },
    // 点击审核驳回按钮
    handleAuditReject() {
      this.checkReject = true
      this.formCheck.audit_status = 1
      this.dialogVisibleCheck = true
      this.$nextTick(() => {
        this.$refs['formCheck'].resetFields()
        const formdata = JSON.parse(JSON.stringify(this.formdata))
        formdata.shops = formdata.shops ? formdata.shops.join(',') : ''
        formdata.alert_users = formdata.alert_users ? formdata.alert_users.join(',') : ''
        this.formdataCopy = formdata
      })
    },
    // 点击审核按钮里面的确定
    handleSaveCheck() {
      this.$refs['formCheck'].validate((valid) => {
        if (valid) {
          this.formdataCopy.business_confirm_memo = this.formCheck.business_confirm_memo
          this.formdataCopy.audit_status = this.formCheck.audit_status
          if (this.formdataCopy.audit_status === 0) {
            this.handleRequestCommon()
          } else {
            const loading = this.$loading({
              lock: true,
              text: '处理中...',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            })
            FinancialAuditByAccountId(this.formdataCopy).then(res => {
              loading.close()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '操作成功'
                })
                this.dialogVisibleRemark = false
                this.dialogVisibleCheck = false
                // 返回列表
                this.$store.dispatch('delView', this.$route)
                this.$router.push({
                  name: this.activeName,
                  query: {
                    t: +new Date()
                  }
                })
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          }
        } else {
          return false
        }
      })
    },
    // 提交审核,公用方法
    handleRequestCommon() {
      const loading = this.$loading({
        lock: true,
        text: '处理中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      if (this.formdataCopy.type === 2) {
        DeactivateAccount({
          ...this.formdataCopy
        }).then(res => {
          loading.close()
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '停用成功'
            })
            // 返回列表
            this.$store.dispatch('delView', this.$route)
            this.$router.push({
              name: 'undertakesBilling',
              query: {
                t: +new Date()
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        UpdateAccountById({
          ...this.formdataCopy
        }).then(res => {
          loading.close()
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '操作成功'
            })
            this.dialogVisibleRemark = false
            this.dialogVisibleCheck = false
            // 返回列表
            this.$store.dispatch('delView', this.$route)
            this.$router.push({
              name: this.activeName,
              query: {
                t: +new Date()
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    handleNameType(val) {
      this.name_typeLog = val // 赋值选择客户主体，将属性赋值
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    handleBlurUp(e) {
      this.formdata.registered_capital = this.formdata.registered_capital.replace(/\.$/g, '')
    }
  }
}
</script>

<style lang="scss" scoped>
.outall{
    padding:20px 20px 70px 20px;
}
.box{
    width:1440px;
    margin:0 auto;
    border:1px solid #ebebeb;
    padding-bottom: 20px;
    .title{
        padding:15px 20px;
        border-bottom:1px solid #ebebeb;
    }
    .con{
        padding:20px;
    }
}
.mt10{
    margin-top:10px;
}
.basicInfo{

}
/deep/ .demo-ruleForm .el-form-item__label{
    line-height: 28px !important;
}
.colorBlue{
    color:#3300f8;
}
</style>
