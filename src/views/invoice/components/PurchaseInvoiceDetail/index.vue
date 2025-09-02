<!--
 * @Descripttion: 发票详情
 * @Author: etong
 * @Date: 2021-03-15 16:37:57
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-21 19:36:40
-->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <div v-if="flag<3">
                  <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="saveInvoice(1)">保存</el-button>
                  <el-button v-waves :loading="saveAuditLoading" size="mini" class="primary-btn" type="primary" @click="saveInvoice(2)">保存并提交审批</el-button>
                  <el-button type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                </div>
                <span v-if="flag==3">
                  <el-button v-waves v-if="formdata.invoice_head.invoice_status=='16'" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="toEdit">编辑</el-button>
                  <el-button v-waves v-if="formdata.invoice_head.invoice_status=='16'" :loading="startLoading" class="primary-btn hasIcon-btn" size="mini" type="primary" @click="handleAuditChooseDep">提交审批</el-button>
                  <el-button v-waves v-if="approvePermissionData.is_revoke && formdata.invoice_head.invoice_status=='17'" :loading="rebackLoading" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="creditNoteApproval('reback')">撤销审批</el-button>
                </span>
                <tag v-if="flag==3 && formdata.invoice_head.invoice_status!=='16'" :is-text="true" :scene="changeType(formdata.invoice_head)[1]">{{ changeType(formdata.invoice_head)[0] }}</tag>
              </el-col>
              <el-col :span="8" class="el-dropdown-container">
                <div v-if="modular_key==='po_invoice_apply'" class="flex_center_center">
                  <el-dropdown v-if="flag>1 && formdata.invoice_head.invoice_status=='16' || (formdata.invoice_head.invoice_status=='19'&&checkPermissionByMeta('purchase_Invoice_nullify',this.$route.meta.page_functions)=='9')" trigger="click" placement="bottom-start">
                    <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item icon="el-icon-close" @click.native="handleNullify">作废</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </el-col>
              <el-col v-if="flag==3" :span="8">
                <div class="flex_end_center pd0_5">
                  <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                  <ApproveBtnGroup
                    v-if="approvePermissionData.is_reciew"
                    :id="detailId"
                    :is-show-btn="approvePermissionData.is_reciew"
                    :modular_key="modular_key"
                    @spBtnOprFunc="spBtnOprFunc"
                  />
                  <DetailPreNextBtn
                    v-if="flag==3"
                    :btn-prev="btnPrev"
                    :btn-next="btnNext"
                    :cannot-tab-change="loading || jjflowModalIsShow"
                    @handleArrowDown="handleArrowDown"
                    @handleArrowUp="handleArrowUp" />
                </div>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
                <el-row class="form-main-body-class">
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="单据类型" prop="invoice_head.invoice_type">
                        <el-select v-trim v-model="formdata.invoice_head.invoice_type" :disabled="flag==3" clearable filterable placeholder="单据类型" class="w100" @change="getInvoiceCode()">
                          <el-option v-for="item in baseInfo.invoice_type" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="订单状态">
                        <el-select v-trim ref="shopselect" v-model="formdata.invoice_head.invoice_status" filterable disabled class="w100" placeholder="请选择单据状态">
                          <el-option v-for="item in baseInfo.purchase_settle_invoice_status" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="公司" prop="invoice_head.org_code">
                        <el-select v-trim v-if="modular_key==='po_invoice_apply'" v-model="formdata.invoice_head.org_code" :disabled="flag==3" class="filter-item w100" clearable placeholder="选择公司">
                          <el-option v-for="item in companyList" :key="item.org_code + item.org_short_name" :label="item.org_short_name" :value="item.org_code"/>
                        </el-select>
                        <el-select v-trim v-else v-model="formdata.invoice_head.org_code" :disabled="flag==3" class="filter-item w100" clearable placeholder="选择公司">
                          <el-option v-for="item in baseInfo.paid_account_kol" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="供应商简称" prop="invoice_head.provider_id">
                        <SupplierTemplate
                          v-if="modular_key==='po_invoice_apply'"
                          :logistics-id-prop.sync ="formdata.invoice_head.provider_id"
                          :distinguish="2"
                          :logistics-name-prop.sync="formdata.invoice_head.provider_name"
                          :disabled="flag == 3||modular_key==='kol_settlement_invoice_approval'"
                          :ten-data-flag="false" />
                        <span v-else class="spanbg">{{ formdata.invoice_head.provider_name }}</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="币种" prop="invoice_head.currency_code">
                        <el-select v-trim v-model="formdata.invoice_head.currency_code" :disabled="flag==3" class="filter-item w100" clearable placeholder="请选择" >
                          <el-option v-for="item in baseInfo.currency" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="开票日期" prop="invoice_head.open_time">
                        <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.invoice_head.open_time" type="date" placeholder="请选择" class="filter-item w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="期望付款时间">
                        <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.invoice_head.expect_pay_time" type="date" placeholder="请选择" class="filter-item w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="实际付款时间">
                        <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.invoice_head.actual_pay_time" type="date" placeholder="请选择" class="filter-item w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col v-if="modular_key === 'kol_settlement_invoice_approval'" :span="6">
                      <el-form-item label="服务名称" prop="invoice_head.service_type">
                        <el-select v-trim v-model="formdata.invoice_head.service_type" :disabled="flag==3" class="filter-item w100" clearable placeholder="请选择" >
                          <el-option v-for="item in baseInfo.kol_service_type" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="备注">
                        <el-input v-trim v-model="formdata.invoice_head.remark" :disabled="flag == 3" :rows="1" placeholder="请填写" clearable class="filter-item w100" type="textarea" />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="18">
                      <el-form-item label="附件" prop="attach_list">
                        <UploadFile
                          id="logo2"
                          :is-allow="flag < 3"
                          :version="2"
                          :files="formdata.attach_list"
                          :max-files="9999"
                          :disabled="true"
                          class="uploadClas"
                          @changeFileList="uploadFile"
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-row>
                <el-tabs v-trim v-model="activeName" @tab-click="handleTabClick">
                  <el-tab-pane label="源单详情" name="invoice_order_detail"/>
                  <el-tab-pane label="发票详情(产品汇总)" name="invoice_product_detail"/>
                  <el-tab-pane label="发票号明细" name="invoice_code_detail">
                    <InvoiceCodeDetail ref="InvoiceCode" :invoice-code-data="invoiceCodeData" :invoice_code_detail_list="formdata.invoice_code_detail_list" @getCodeDetailList="getCodeDetailList" />
                  </el-tab-pane>
                </el-tabs>
                <div v-if="activeName=='invoice_order_detail'">
                  <el-row v-if="flag<3 " class="mg_bom_10">
                    <!-- 查看状态 以及 完善状态时不可修改 -->
                    <el-col :span="14">
                      <el-button v-waves :disabled="multipleSelection.length == 0" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
                        <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                      </el-button>
                    </el-col>
                    <el-col :span="10" class="text-right">
                      <span v-if="modular_key === 'po_invoice_apply'">
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceOrder(1)">引用采购对账订单</el-button>
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceOrder(2)">引用采购单</el-button>
                      </span>
                      <el-button v-waves v-if="modular_key === 'kol_settlement_invoice_approval'" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="redManReferenceBill">引用单据</el-button>
                    </el-col>
                  </el-row>
                  <el-table
                    v-loading="listLoading"
                    id="orderDetail"
                    ref="table1"
                    :key="999"
                    :data="formdata.invoice_order_deteail_list"
                    :summary-method="getSummary"
                    :cell-class-name="cellClassName"
                    :class="flag==3?'tableStyle2':'tableStyle3'"
                    border
                    fit
                    stripe
                    highlight-current-row
                    show-summary
                    header-cell-class-name="headerstyle2"
                    @selection-change="handleSelectionChange">
                    <el-table-column v-if="flag < 3" type="selection" align="center" width="30"/>
                    <el-table-column label="  " align="center" width="40" prop="index" type="index"/>
                    <el-table-column label="源单类型" prop="src_order_type_name" align="left" width="120"/>
                    <el-table-column :sortable="flag==3" label="源单单号" prop="src_order_no" align="left" width="150"/>
                    <el-table-column :sortable="flag==3" label="货品编码" prop="wdt_spec_no" align="left" width="150"/>
                    <el-table-column label="货品及服务" prop="goods_name" align="left" width="300"/>
                    <el-table-column prop="num" align="right" width="80">
                      <template slot="header" slot-scope="scope">
                        <span v-if="flag < 3" class="addcolor">*</span>
                        <span>数量</span>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="flag == 3">{{ number_format(scope.row.num,0) }}</span>
                        <el-form-item v-else ref="num" :prop="'invoice_order_deteail_list.'+scope.$index + '.num'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-input-number v-trim :precision="0" :min="0" v-model="scope.row.num" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleNumChange($event,scope.row)"/>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column label="含税单价" prop="tax_price" align="right" width="120">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.tax_price,6) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="tax_amount" align="right">
                      <template slot="header" slot-scope="scope">
                        <span v-if="modular_key==='kol_settlement_invoice_approval'&& flag!=3" class="addcolor">*</span>
                        <span>含税金额</span>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="modular_key==='po_invoice_apply'|| flag==3">{{ number_format(scope.row.tax_amount) }}</span>
                        <el-form-item
                          v-else
                          :show-message="false"
                          :label-width="'0'"
                          :prop="'invoice_order_deteail_list.'+scope.$index+'.tax_amount'"
                          :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]">
                          <el-input-number v-trim :precision="2" :min="0" v-model="scope.row.tax_amount" :controls="false" class="text-right w100" size="mini" @change="handleCountNotaxAmount(scope.row)" @focus="focus($event)"/>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="modular_key==='po_invoice_apply'|| flag==3 " label="税率" prop="taxrate_name" align="left">
                      <template slot-scope="scope">
                        <span >{{ scope.row.taxrate_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else label="税率" prop="taxrate" align="left">
                      <template slot="header" slot-scope="scope">
                        <span class="addcolor">*</span>
                        <span>税率</span>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item ref="taxrate" :prop="'invoice_order_deteail_list.'+scope.$index+'.taxrate'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-select v-trim v-model="scope.row.taxrate" class="filter-item w100" clearable placeholder="请选择" style="width:100%;" @change="handleCountNotaxAmount(scope.row)">
                            <el-option v-for="item in baseInfo.kol_invoice_ratio" :key="+item.value" :label="item.name" :value="+item.value" />
                          </el-select>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column label="不含税金额" prop="no_tax_amount" align="right">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.no_tax_amount) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column :show-overflow-tooltip="true" label="备注" prop="remark" align="left">
                      <template slot-scope="scope">
                        <span v-if="flag==3">{{ scope.row.remark }}</span>
                        <el-input v-trim v-else v-model="scope.row.remark" @focus="focus($event)"/>
                      </template>
                    </el-table-column>
                  </el-table>
                </div>
                <el-table
                  v-loading="listLoading"
                  v-if="activeName=='invoice_product_detail'"
                  id="productDetail"
                  ref="table2"
                  :key="999"
                  :data="formdata.invoice_product_list"
                  :summary-method="getSummaryProduct"
                  :cell-class-name="cellClassName"
                  border
                  fit
                  stripe
                  highlight-current-row
                  show-summary
                  header-cell-class-name="headerstyle2"
                  class="tableStyle2"
                  @selection-change="handleSelectionChange">
                  <el-table-column label="  " align="center" width="40" prop="index" type="index"/>
                  <el-table-column label="货品编码" prop="wdt_spec_no" align="left" width="100"/>
                  <el-table-column label="货品及服务" prop="goods_name" align="left" width="400"/>
                  <el-table-column label="数量" prop="count" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.count,0) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="不含税单价" prop="price" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.price,6) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="不含税金额" prop="no_tax_amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.no_tax_amount) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="税率" prop="taxrate_name" align="left"/>
                  <el-table-column label="税额" prop="tax" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.tax) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="小计" prop="tax_amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.tax_amount) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
                <div v-if="activeName!='invoice_code_detail'" class="amount_footer color7f">
                  <p><span>税金</span> <span :class="[isLongAmount ? 'min_130 orangeColor fz-ll':'min_90 orangeColor fz-ll']">{{ number_format(tax_amount_total - no_tax_amount_total) }}</span> <span>{{ formdata.invoice_head.currency_code }}</span></p>
                  <p><span>不含税金额</span> <span :class="[isLongAmount ? 'min_130 orangeColor fz-ll':'min_90 orangeColor fz-ll']">{{ number_format(no_tax_amount_total) }}</span> <span>{{ formdata.invoice_head.currency_code }}</span></p>
                  <p><span>含税金额</span> <span :class="[isLongAmount ? 'min_130 orangeColor fz-ll':'min_90 orangeColor fz-ll']">{{ number_format(tax_amount_total) }}</span> <span>{{ formdata.invoice_head.currency_code }}</span></p>
                  <p><span>发票金额</span> <span :class="[isLongAmount ? 'min_130 orangeColor fz-ll':'min_90 orangeColor fz-ll']">{{ number_format(invoice_amount_total) }}</span> <span>{{ formdata.invoice_head.currency_code }}</span></p>
                </div>
              </el-form>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :active_status="formdata.invoice_head.invoice_status"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="modular_key=='kol_settlement_invoice_approval'?approveActiveName1:approveActiveName2"
                :need-show-tab-name="modular_key=='kol_settlement_invoice_approval'?needShowTabName1:needShowTabName2"
                :doc-model="docModel"
                @spBtnOprFunc="spBtnOprFunc" >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
        <!-- 引用采购单 -->
        <Recombination ref="Recombination" :title="titleName" :icon-flag="false" top="2vh" width="1200" height="620">
          <div slot="body">
            <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
              <QuotePurchaseList ref="quotePurchaseList" :invoice_order_deteail_list="formdata.invoice_order_deteail_list" :ref-type="refType" :query="query" :company-field="companyField" @getGoodsData="getGoodsData" @handleCloseThat="handleCloseThat" />
            </transition>
          </div>
        </Recombination>
        <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
      </div>
    </div>
    <ReferenceOrderList ref="referenceOrderList" :detail-query="detailQuery" :modular="'RedManInvoice'" @getOrderData="getOrderData" />
  </div>
</template>

<script>

import { CheckUserPower, ViewLog, SendBack } from '@/api/common'
import { GetInvoiceOrderSingleData, GetPurchaseInvoiceDetail, GetKolInvoiceDetail, GetKolInvoiceDetailById, SavePurchaseInvoice, SaveKolInvoice, ApprovalInvoice, ApprovalInvoiceRequest, GetOrgInvoiceCode, RemoveInvoice, ReferenceMonthlyDocumentsInvoice } from '@/api/finance'
import UploadFile from '@/components/UploadFile'
import { number_format, parseTime, addClac, deepClone } from '@/utils/index'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import { getBaseData } from '@/utils/paymentOrder'
import { getWarehouseList, getCreatePaymentOrgList } from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import InvoiceCodeDetail from './InvoiceCodeDetail'
import Recombination from '@/components/Recombination'
import '@/styles/purchaseSettlement/index.scss'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import QuotePurchaseList from '@/views/purchaseSettlement/components/QuotePurchaseList'
import { mapGetters } from 'vuex'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import ReferenceOrderList from '@/views/finance/components/PaymentOrderDetail/ReferenceOrderList'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'PurchaseInvoiceDetail',
  directives: { waves },
  components: { UploadFile, SupplierTemplate, Recombination, ApproveBtnGroup, Approvedepartment,
    DetailMultiTabsContainer, InvoiceCodeDetail, QuotePurchaseList, DetailPreNextBtn, ReferenceOrderList },
  data() {
    var check_provider_id = (rule, value, callback) => {
      this.$nextTick(() => {
        if (!this.formdata.invoice_head.provider_id) {
          return callback(new Error('请选择供应商'))
        } else {
          this.$refs.ruleForm.clearValidate('invoice_head.provider_id')
          callback()
        }
      })
    }
    return {
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看
      backUrl: this.$route.query.backUrl,
      detailId: this.$route.query.id,
      modular_key: this.$route.query.modular_key,
      formdata: {
        invoice_head: {},
        attach_list: [],
        invoice_order_deteail_list: [],
        invoice_product_list: [],
        invoice_code_detail_list: []
      },
      originDetailList: [],
      loading: false,
      saveLoading: false,
      saveAuditLoading: false,
      btnPrev: false,
      btnNext: false,
      listLoading: false,
      baseInfo: {},
      companyList: [],
      rules: {
        'invoice_head.invoice_type': [{ required: true, message: '请选择单据类型', trigger: 'change' }],
        'invoice_head.org_code': [{ required: true, message: '请选择公司', trigger: 'change' }],
        'invoice_head.provider_id': [{ required: true, validator: check_provider_id, trigger: 'change' }],
        'invoice_head.currency_code': [{ required: true, message: '请选择币种', trigger: 'change' }],
        'invoice_head.service_type': [{ required: true, message: '请选择服务名称', trigger: 'change' }],
        'invoice_head.open_time': [{ required: true, message: '请选择开票日期', trigger: 'change' }]
      },
      syncDataLoading: false,
      multipleSelection: [],
      query: {},
      detailLoading: false,
      startLoading: false,
      delDetailList: [], // 存储删除list
      approveData: {},
      rebackLoading: false, // 撤销load
      isShowSpModal: false,
      // modular_key: 'po_invoice_apply', // 业务模块传入审批流key
      approveActiveName1: 'reviewProcess',
      approveActiveName2: 'approveAndComment',
      needShowTabName1: ['reviewProcess', 'operationLog'],
      needShowTabName2: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      docModel: 'PurchaseInvoice',
      activeName: 'invoice_order_detail',
      standard_currency: '', // 本位币种
      isSaveAndAduit: false,
      approvePermissionData: {},
      companyField: 'org_code',
      refType: '',
      titleName: '',
      no_tax_amount_total: 0, // 不含税金额总计
      tax_amount_total: 0, // 含税金额总计
      invoice_amount_total: 0, //
      invoice_code: '',
      order_detail_List: [],
      invoice_code_detail_List: [],
      detailQuery: {},
      logData: {},
      apiList: {
        'po_invoice_apply': GetPurchaseInvoiceDetail,
        'kol_settlement_invoice_approval': GetKolInvoiceDetail,
        'kol_settlement_invoice_approvalEdit': GetKolInvoiceDetailById
      },
      saveApiList: {
        'po_invoice_apply': SavePurchaseInvoice,
        'kol_settlement_invoice_approval': SaveKolInvoice
      },
      approvalApiList: {
        'po_invoice_apply': ApprovalInvoice,
        'kol_settlement_invoice_approval': ApprovalInvoiceRequest
      }
    }
  },
  computed: {
    invoiceCodeData() {
      return {
        flag: this.flag,
        status: this.formdata.invoice_head.invoice_status,
        invoice_type: this.formdata.invoice_head.invoice_type,
        provider_id: this.formdata.invoice_head.provider_id,
        invoice_code: this.invoice_code
      }
    },
    isLongAmount() {
      return parseInt(this.tax_amount_total).toString().length > 5
    },
    ...mapGetters([
      'jjflowModalIsShow'
    ])
  },
  watch: {
    // 监听列表数据
    'formdata.invoice_order_deteail_list': {
      handler: function(newVal) {
        if (this.flag < 3) {
          this.detailAttrCode()
        }
      },
      deep: true // 深度监听
    },
    'formdata.invoice_head.provider_id': {
      handler: function(newVal) {
        if (this.flag < 3 && newVal) {
          this.getInvoiceCode()
        }
      },
      deep: true // 深度监听
    }
  },
  created() {
    this.getInfo()
    // 由发票列表新建时，直接赋值草稿状态
    if (this.flag == 1 && this.modular_key === 'po_invoice_apply') {
      this.$set(this.formdata.invoice_head, 'invoice_status', '16')
      this.$set(this.formdata.invoice_head, 'open_time', this.parseTime(new Date(), '{y}-{m}-{d}'))
      this.$set(this.formdata, 'invoice_order_deteail_list', [])
      this.$set(this.formdata, 'invoice_product_list', [])
      this.$set(this.formdata, 'invoice_code_detail_list', [])
      this.$set(this.formdata, 'attach_list', [])
    } else {
      this.getDetail(this.detailId, 0)
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal
    }
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    deepClone,
    checkPermissionByMeta,
    async getInfo() {
      await getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      await getBaseData().then((data) => {
        this.baseInfo = data
      })
      await getCreatePaymentOrgList({ code_type: 'paid_account_pay' }).then((data) => {
        this.$set(this, 'companyList', data)
      })
    },
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.getDetail(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }
      this.getDetail(this.detailId, 1)
    },
    async getDetail(id, offset) {
      this.loading = true
      const query = JSON.parse(localStorage.getItem(this.$route.name))
      let detailQuerys = {}
      if (query) {
        detailQuerys = Object.assign({}, query)
      } else {
        detailQuerys = { id, offset }
      }
      // 区分红人发票新建和查看
      let modular_key = this.modular_key
      if (this.modular_key === 'kol_settlement_invoice_approval' && this.flag != 1) {
        modular_key = this.modular_key + 'Edit'
      }
      this.apiList[modular_key](detailQuerys).then(async res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const info = res.data.res_content.info
          if (this.flag == 3 && this.detailId != info.invoice_head.id) this.editRoute(info.invoice_head.id)
          this.btnNext = res.data.res_content.enable_forward
          this.btnPrev = res.data.res_content.enable_backforward
          if (info) {
            this.detailId = info.invoice_head.id
            info.invoice_head.actual_pay_time = this.parseTime(info.invoice_head.actual_pay_time, '{y}-{m}-{d}')
            info.invoice_head.expect_pay_time = this.parseTime(info.invoice_head.expect_pay_time, '{y}-{m}-{d}')
            info.invoice_head.open_time = this.parseTime(info.invoice_head.open_time, '{y}-{m}-{d}')
            if (info.invoice_code_detail_list.length > 0) {
              info.invoice_code_detail_list.forEach(element => {
                element.invoice_date = this.parseTime(element.invoice_date, '{y}-{m}-{d}')
              })
            }
            // 编辑时存储原始list，保存时对比是否有删除list
            if (this.flag == 2) {
              this.order_detail_List = [...info.invoice_order_deteail_list]
              this.invoice_code_detail_List = [...info.invoice_code_detail_list]
            }
            this.$set(this, 'formdata', info)
            if (this.flag != 1) this.getCreatePaymentOrg()
          }
          if (this.flag == 3) this.checkUserPermission()
          this.logData = {
            listQuery: {
              'key': this.detailId,
              'main_operation_name': 'erpa_customer_invoice_info_tbl',
              'children': [
                {
                  'detail_operation_name': 'erpa_customer_invoice_detail_tbl'
                },
                {
                  'detail_operation_name': 'erpa_customer_invoice_code_tbl'
                }
              ]
            }
          }
          if (this.modular_key == 'po_invoice_apply' && this.flag != 1) this.addViewLog() // 记录查阅日志
          this.$nextTick(() => {
            this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    addViewLog() {
      ViewLog({
        biz_order_id: this.detailId,
        doc_model: this.docModel
      }).then(response => {
        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleTabClick(tab, event) {
      if (tab.name == 'invoice_code_detail') {
        this.$refs.InvoiceCode.barCodeFouce()
      }
    },
    // 作废
    handleNullify() {
      RemoveInvoice({ id: this.detailId }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '作废成功'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取审批权限
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.approvePermissionData = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 审批操作 (同意/驳回/退回)
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      this.creditNoteApproval(spType === '99' ? 'agree' : 'refuse')
    },
    // 根据单据类型和供应商获取发票代码
    getInvoiceCode() {
      const invoice_type = this.formdata.invoice_head.invoice_type
      const provider_id = this.formdata.invoice_head.provider_id
      if (invoice_type && provider_id) {
        GetOrgInvoiceCode({ invoice_type, provider_id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$set(this, 'invoice_code', res.data.res_content.invoice_code)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    /**
     * @description: 引用采购单
     * @param {*}
     * @return {*}
     */
    referenceOrder(type) {
      if (
        !this.formdata.invoice_head.org_code ||
        !this.formdata.invoice_head.provider_id ||
        !this.formdata.invoice_head.currency_code
      ) {
        return this.$message({
          type: 'warning',
          message: '请完善公司、供应商、币种'
        })
      }
      if (type == 1) {
        this.refType = 'refCheckOrderForPrepaymentOrder'
        this.titleName = '选择采购对账单'
      } else {
        this.refType = 'refPurchaseOrderForInvoice'
        this.titleName = '选择采购明细列表'
      }
      this.query.provider_name = this.formdata.invoice_head.provider_name
      this.query.provider_id = this.formdata.invoice_head.provider_id
      this.query.org_code = this.formdata.invoice_head.org_code
      this.query.currency_code = this.formdata.invoice_head.currency_code
      this.query.chosed_purchase_id = this.formdata.invoice_order_deteail_list.map(item => { return item.purchase_id }).join(',')
      this.query.chosed_check_id = this.formdata.invoice_order_deteail_list.map(item => { return item.check_id }).join(',')
      if (this.flag == 1) {
        this.query.invoice_id = 0
      } else {
        this.query.invoice_id = this.formdata.invoice_head.id
      }
      this.$refs.Recombination.handleOpenDialog()
      this.$nextTick(() => {
        this.$refs.quotePurchaseList.open()
      })
    },
    // 引用子组件传过来的值
    getGoodsData(citeList) {
      // 需要转换字段
      if (citeList && citeList.length > 0) {
        citeList.forEach(element => {
          element.src_order_no = element.wdt_purchase_no
          element.num = element.no_invoiced_num
          element.id = 0 // 默认id为0，代表新增
        })
      }
      const cpData = [...this.formdata.invoice_order_deteail_list, ...citeList]
      this.$set(this.formdata, 'invoice_order_deteail_list', cpData)
    },
    // 红人发票确认引用电商/直播单据
    getOrderData(list, type) {
      if (list.length < 1) return
      const citeList = deepClone(list)
      const ids = citeList.map(element => element.id).join(',')
      const query = { ids }
      // 区分引用单据是直播对账单和电商对账单
      if (type === 'MonthlyAccountingList') {
        query.payment_type = 1
      } else if (type === 'LiveBilling') {
        query.payment_type = 2
      }
      ReferenceMonthlyDocumentsInvoice(query).then(res => {
        if (res.data.res_status_code === '0') {
          const detail_list = res.data.res_content
          const cpData = [...this.formdata.invoice_order_deteail_list, ...detail_list]
          this.$set(this.formdata, 'invoice_order_deteail_list', cpData)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 关闭弹框
    handleCloseThat() {
      this.$refs.Recombination.handleClose()
    },
    // 红人发票引用账单
    redManReferenceBill() {
      this.detailQuery.provider_id = this.formdata.invoice_head.provider_id
      this.detailQuery.provider_name = this.formdata.invoice_head.provider_name
      const idList = []
      this.formdata.invoice_order_deteail_list &&
        this.formdata.invoice_order_deteail_list.forEach(element => {
          idList.push(element.src_order_no)
        })
      this.detailQuery.ids = idList.join(',')
      this.$nextTick(() => {
        this.$refs.referenceOrderList.open()
      })
    },
    // 更新路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      route.query = {
        backUrl: this.backUrl,
        flag: this.flag,
        id: Id,
        modular_key: this.modular_key,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    // 编辑
    toEdit() {
      this.$router.push({
        name: this.$route.name,
        query: {
          backUrl: this.backUrl,
          flag: 2,
          id: this.detailId,
          modular_key: this.modular_key,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.purchase_settle_invoice_status &&
        this.baseInfo.purchase_settle_invoice_status.forEach(element => {
          if (element.value === row.invoice_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    // 删除明细行数据
    handleBatchDel() {
      const list = [...this.formdata.invoice_order_deteail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.$index == item.$index) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'invoice_order_deteail_list', list)
        })
    },
    handleCountNotaxAmount(currentRow) {
      if (currentRow.tax_amount && currentRow.taxrate) {
        this.$set(currentRow, 'no_tax_amount', Number((currentRow.tax_amount / (1 + currentRow.taxrate)).toFixed(2))) // 不含税金额 = 含税金额/税率
      } else {
        this.$set(currentRow, 'no_tax_amount', 0)
      }
    },
    saveInvoice(type) {
      let isCanSubInvoice = false
      let isCanSubOrder = false
      this.$refs.ruleForm.validate((valid1) => {
        if (valid1) {
          isCanSubOrder = true
        }
      })
      this.$refs.InvoiceCode.$refs.invoiceRuleForm.validate((valid2) => {
        if (valid2) {
          isCanSubInvoice = true
        }
      })
      setTimeout(() => {
        if (isCanSubInvoice && isCanSubOrder) {
          if (type === 2) {
            this.handleAuditChooseDep()
            this.isSaveAndAduit = true
          } else {
            this.saveSumbit(1)
          }
        }
      }, 300)
    },

    handleAuditChooseDep() {
      this.$refs.approvedepartment.getDepartmentList()
    },
    DepIdFunc(data) {
      this.$set(this.formdata, 'department_id', data)
      this.isSaveAndAduit ? this.saveSumbit(2) : this.creditNoteApproval('start')
    },
    // 发票审批   提交审批start,驳回refuse,撤销reback,同意agree
    creditNoteApproval(action) {
      if (action === 'start') var department_id = this.formdata.department_id
      if (action === 'start' || action === 'reback') this[action + 'Loading'] = true
      const obj = {
        id: this.detailId,
        action,
        department_id: department_id,
        remark: this.approveData.reason || '', // 原因
        modular_key: this.modular_key
      }
      this.approvalApiList[this.modular_key](obj).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.isShowSpModal = true
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.startLoading = false
        this.rebackLoading = false
      })
    },
    saveSumbit(type) {
      const formdata = deepClone(this.formdata)
      let isCodeFlag = true
      let isNumFlag = true
      let isNoFlag = true
      let isTaxAtmountFlag = true
      // 根据发票类型，判断发票代码是否是必填项，INVOICE发票类型，发票代码不是必填项
      if (formdata.invoice_order_deteail_list.length < 1) {
        return this.$message({
          type: 'warning',
          message: '请至少选择保存一条源单详情数据'
        })
      } else {
        formdata.invoice_order_deteail_list.forEach(element => {
          if (!element.num) {
            isNumFlag = false
          }
        })
      }
      if (formdata.invoice_code_detail_list.length < 1) {
        return this.$message({
          type: 'warning',
          message: '请至少选择保存一条发票明细数据'
        })
      } else {
        const invoice_typeArr = ['3', '4']
        formdata.invoice_code_detail_list.forEach(element => {
          // 如果不是INVOICE发票和增值税电子专用发票，发票代码必填
          if (!invoice_typeArr.includes(this.formdata.invoice_head.invoice_type) && !element.invoice_code) {
            isCodeFlag = false
          } else if (!element.invoice_no) {
            isNoFlag = true
          } else if (!element.tax_amount) {
            isTaxAtmountFlag = true
          }
        })
      }
      if (!isNumFlag) {
        return this.$message({
          type: 'warning',
          message: '请完善源单详情内的数量'
        })
      }
      if (!isCodeFlag) {
        return this.$message({
          type: 'warning',
          message: '请完善发票号明细内的发票代码'
        })
      }
      if (!isNoFlag) {
        return this.$message({
          type: 'warning',
          message: '请完善发票号明细内的发票号码'
        })
      }
      if (!isTaxAtmountFlag) {
        return this.$message({
          type: 'warning',
          message: '请完善发票号明细内的含税金额'
        })
      }
      const delete_order_detail_list = []
      const delete_invoice_code_detail_list = []
      // 编辑时如果删除明细数据，传删除id列表
      if (this.flag == 2) {
        const idOrderList = formdata.invoice_order_deteail_list.map((item) => {
          return item.id
        })
        const idinvoiceCodeList = formdata.invoice_code_detail_list.map((item) => {
          return item.id
        })
        // 当前id存在在原有list里，但不在现在list里,即是被删除的数据
        this.order_detail_List.forEach(element => {
          if (element.id && idOrderList.indexOf(element.id) < 0) {
            delete_order_detail_list.push(element.id)
          }
        })
        this.invoice_code_detail_List.forEach(element => {
          if (element.id && idinvoiceCodeList.indexOf(element.id) < 0) {
            delete_invoice_code_detail_list.push(element.id)
          }
        })
        formdata.order_deleted_id = delete_order_detail_list
        formdata.code_deleted_id = delete_invoice_code_detail_list
      }
      if (type == 2) {
        formdata.is_submit_approval = 1
        this.saveAuditLoading = true
      } else {
        formdata.is_submit_approval = 0
        this.saveLoading = true
      }

      this.saveApiList[this.modular_key](formdata).then(res => {
        this.saveLoading = false
        this.saveAuditLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    // 数量变化时，获取当前行的单价和不含税金额
    handleNumChange(val, item) {
      if (val) {
        GetInvoiceOrderSingleData({
          ...item,
          invoice_id: this.formdata.invoice_head.id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            const obj = res.data.res_content
            this.$set(item, 'tax_price', obj.tax_price)
            this.$set(item, 'tax_amount', obj.tax_amount)
            this.$set(item, 'no_tax_amount', obj.no_tax_amount)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    getCodeDetailList(cpData) {
      this.$set(this.formdata, 'invoice_code_detail_list', cpData)
      let invoice_amount_total = 0 // 发票金额=发票明细列表的含税金额总计
      this.formdata.invoice_code_detail_list && this.formdata.invoice_code_detail_list.forEach(element => {
        invoice_amount_total += element.tax_amount
      })
      this.$set(this, 'invoice_amount_total', invoice_amount_total)
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flag < 3) {
        if (column.property === 'remark' || (this.modular_key === 'po_invoice_apply' && column.property === 'num') ||
          (this.modular_key === 'kol_settlement_invoice_approval' && (column.property === 'goods_name' || column.property === 'tax_amount' || column.property === 'taxrate'))
        ) {
          return 'inputCell'
        }
      }
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'attach_list', val)
    },
    // 根据公司编码获取本位币
    getCreatePaymentOrg() {
      this.formdata.invoice_head.org_code && this.companyList && this.companyList.forEach(el => {
        if (el.org_code === this.formdata.invoice_head.org_code) {
          this.$set(this, 'standard_currency', el.standard_currency)
        }
      })
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    // 总计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['num'] = data.map(item => Number(item['num']))
      values['tax_amount'] = data.map(item => Number(item['tax_amount']))
      values['no_tax_amount'] = data.map(item => Number(item['no_tax_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'num':
            sums[index] = this.sum(values['num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'tax_amount':
            this.tax_amount_total = this.sum(values['tax_amount'])
            break
          case 'no_tax_amount':
            this.no_tax_amount_total = this.sum(values['no_tax_amount'])
            break
          default:
            break
        }
      })
      return sums
    },
    getSummaryProduct(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['tax'] = data.map(item => Number(item['tax']))
      values['tax_amount'] = data.map(item => Number(item['tax_amount']))
      values['no_tax_amount'] = data.map(item => Number(item['no_tax_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'tax':
            sums[index] = this.sum(values['tax'])
            sums[index] = this.number_format(sums[index])
            break
          case 'tax_amount':
            sums[index] = this.sum(values['tax_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'no_tax_amount':
            sums[index] = this.sum(values['no_tax_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    handleSelectionChange(val, row) {
      this.multipleSelection = val
    },
    // 明细列表添加唯一值
    detailAttrCode() {
      this.formdata.invoice_order_deteail_list && this.formdata.invoice_order_deteail_list.forEach((item, index) => {
        item['$index'] = index
      })
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: this.backUrl,
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    }
  }
}
</script>
