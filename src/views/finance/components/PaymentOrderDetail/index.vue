<!--
 * @Descripttion: 付款单详情
 * @Author: etong
 * @Date: 2021-01-19 16:40:55
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-02-23 10:34:29
-->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8" :xs="6">
                <el-button v-waves v-if="flag < 3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="paymentSubmit()">保存</el-button>
                <el-button v-if="flag < 3" type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                <el-button v-waves v-if="approvePermissionData.is_revoke && formdata.request_status == 1" :loading="revokeLoading" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="handleRevoke">撤销审批</el-button>
                <el-button v-if="flag == 3 && formdata.request_status!=4 && formdata.payment_type === '6' " type="default" class="hasIcon-btn color333" icon="el-icon-printer" @click="handlePreviewPrint">打印</el-button>
                <tag v-if="flag==3" :is-text="true" :scene="changeType(formdata)[1]">{{ changeType(formdata)[0] }}</tag>
              </el-col>
              <!-- 复制操作按钮：采购付款单」且状态为「已撤销」「已驳回」 -->
              <el-col :span="8" :xs="6" class="el-dropdown-container flex_center_center">
                <el-dropdown v-if="detailforCopyStatus" trigger="click" placement="bottom-start">
                  <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item icon="el-icon-tickets" @click.native="getDetailforCopy">复制</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
              <el-col v-if="flag==3" :xs="12" :span="8" class="flex_end_center pd0_5">
                <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                <ApproveBtnGroup v-if="approvePermissionData.is_reciew" ref="ApproveBtnGroup" :is-show-btn="approvePermissionData.is_reciew" :id="detailId" :modular_key="modular_key" :back-btn-disable="true" @spBtnOprFunc="spBtnOprFunc" />
                <DetailPreNextBtn v-if="flag==3" :btn-prev="btnPrev" :btn-next="btnNext" :cannot-tab-change="loading || jjflowModalIsShow" @handleArrowDown="handleArrowDown" @handleArrowUp="handleArrowUp" />
              </el-col>
            </el-row>
          </el-col>

        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form
                ref="ruleForm"
                :model="formdata"
                :rules="rules"
                :label-width="'110px'"
                :class="isMobile ? '' : 'common-height'"
                class="mobile-form"
              >
                <div
                  :style="
                    visible
                      ? {
                        height:
                          'calc(100vh - ' +
                          (bottomPopoverHeight + 150) +
                          'px)',
                        'overflow-y': 'scroll',
                        'overflow-x': 'hidden',
                      }
                      : ''
                  "
                >
                  <div
                    v-if="
                      flag == 3 &&
                        formdata.jump_infos &&
                        formdata.payment_type === '6'
                    "
                    class="flex_end_center bor-bottom color7f"
                  >
                    <div
                      v-for="(item, index) in formdata.jump_infos"
                      :key="index"
                      class="flex_start_center topRightLink cp"
                      @click="toLink(item)"
                    >
                      <svg-icon
                        :class-name="item.icon"
                        :icon-class="item.icon"
                      />
                      <div class="pl-10">
                        <div v-if="item.documents_no" class="amount">{{ item.documents_no.split(",").length }}</div>
                        <div v-else class="amount">0</div>
                        <div>{{ item.documents_type }}</div>
                      </div>
                    </div>
                  </div>
                  <div class="pd10">
                    <el-row class="form-main-body-class">
                      <el-row :gutter="20">
                        <el-col :span="6">
                          <el-form-item label="付款单号">
                            <span class="spanbg">{{ formdata.payment_no }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item label="单据状态">
                            <span class="spanbg">{{ formdata.request_status_name }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :xs="24" :md="6" :lg="8">
                          <el-form-item label="供应商名称">
                            <span class="spanbg_wrap">{{
                              formdata.payment_company
                            }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :span="4">
                          <el-form-item label="客商属性" label-width="80px">
                            <el-select v-model="formdata.customer_type" disabled placeholder="请选择客商属性" class="w100">
                              <el-option v-for="item in baseInfo.biz_customer_type" :key="item.value" :label="item.name" :value="item.value"/>
                            </el-select>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="6">
                          <el-form-item label="单据类型">
                            <span class="spanbg">{{ formdata.payment_name }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item label="付款方式" prop="paid_type">
                            <el-select v-trim v-if="flag==1" v-model="formdata.paid_type" :disabled="canEdit" placeholder="请选择付款方式" class="w100">
                              <el-option v-for="item in baseInfo.paid_type" :key="item.value" :label="item.name" :value="+item.value"/>
                            </el-select>
                            <span v-else class="spanbg">{{ formdata.paid_type_name }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :span="12">
                          <el-form-item label="收款账号" prop="company_fund_id">
                            <el-select
                              v-trim
                              v-if="flag == 1"
                              v-model="formdata.company_fund_id"
                              :disabled="flag == 3"
                              class="w100"
                              popper-class="select-option"
                              clearable
                              filterable
                              placeholder="选择收款账号"
                              @change="changeCompanyFund">
                              <el-option v-for="item in company_fund" :key="item.id" :label="item.company_body+'('+item.open_bank_name + item.bank_branch_name +')'+'【'+item.account_no+'】'" :value="item.id">
                                <div v-if="item.company_body">账户名称：{{ item.company_body }}</div>
                                <div v-if="item.open_bank_name">开&nbsp;&nbsp;户&nbsp;&nbsp;行：{{ item.open_bank_name + item.bank_branch_name }}</div>
                                <div v-if="item.account_no">银行账号：{{ item.account_no }}</div>
                                <div v-if="item.company_address">公司地址：{{ item.company_address }}</div>
                                <div v-if="item.bank_address">银行地址：{{ item.bank_address }}</div>
                                <div v-if="item.swift_code">SWIFT_CODE：{{ item.swift_code }}</div>
                              </el-option>
                            </el-select>
                            <el-popover v-else :open-delay="500" placement="top" trigger="hover" popper-class="bankPopper">
                              <div v-if="formdata.payment_company">账户名称：{{ formdata.payment_company }}</div>
                              <div v-if="formdata.paid_company_bank">开&nbsp;&nbsp;户&nbsp;&nbsp;行：{{ formdata.paid_bank_name + formdata.paid_company_bank }}</div>
                              <div v-if="formdata.paid_company_accountnum">银行账号：{{ formdata.paid_company_accountnum }}</div>
                              <div v-if="formdata.paid_company_address">公司地址：{{ formdata.paid_company_address }}</div>
                              <div v-if="formdata.paid_bank_address">银行地址：{{ formdata.paid_bank_address }}</div>
                              <div v-if="formdata.paid_swift_code">SWIFT_CODE：{{ formdata.paid_swift_code }}</div>
                              <span slot="reference" class="spanbg white_space">{{ formdata.payment_company+'('+ formdata.paid_bank_name + formdata.paid_company_bank +')'+'【'+formdata.paid_company_accountnum+'】' }}</span>
                            </el-popover>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="6">
                          <el-form-item label="付款公司">
                            <span class="spanbg">{{ formdata.paid_account_name }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item label="币种">
                            <span class="spanbg">{{ formdata.currency_name }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item label="汇率" prop="currency_rate">
                            <el-input v-trim v-model="formdata.currency_rate" :disabled="flag == 3" placeholder="请填写" clearable style="width:85%" />
                            <i v-if="flag < 3" class="el-icon-refresh cp changeRate" @click="changeRate"></i>
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item label="期望最晚支付日期" prop="payable_date" label-width="140px">
                            <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.payable_date" type="date" placeholder="请输入" value-format="yyyy-MM-dd" style="width:100%"/>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="18">
                          <el-form-item label="付款用途" prop="payment_purpose">
                            <el-input v-model.trim="formdata.payment_purpose" :disabled="flag==3" placeholder="请输入付款用途，不超过36个字符" clearable />
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item label="预计到票日期" prop="arrival_date" label-width="140px">
                            <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.arrival_date" type="date" placeholder="请输入" value-format="yyyy-MM-dd" class="w100"/>
                          </el-form-item>
                        </el-col>

                        <el-col :span="18">
                          <el-form-item label="付款事由" prop="payment_description">
                            <el-tooltip :disabled="formdata.payment_description!==null?false:true" :content="`${formdata.payment_description}`" effect="dark" placement="top">
                              <el-input v-trim v-model="formdata.payment_description" :disabled="flag==3" clearable />
                            </el-tooltip>
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item v-if="formdata.customer_type === 1" label="税额" prop="tax_amount">
                            <el-input
                              v-trim
                              v-model="formdata.tax_amount"
                              placeholder="请填写"
                              disabled
                              clearable
                              oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3').replace(/^\./g, '')"
                            />
                          </el-form-item>

                        </el-col>

                        <el-col :span="18">
                          <el-form-item label="备注" prop="remark">
                            <el-input v-trim v-model="formdata.remark" :disabled="flag==3" clearable />
                          </el-form-item>
                        </el-col>
                        <el-col :span="6">
                          <el-form-item v-if="formdata.customer_type === 1" label="实际支付金额" prop="untax_payable_amount" >
                            <el-input v-trim v-model="formdata.untax_payable_amount" disabled placeholder="请填写" clearable />
                          </el-form-item>
                        </el-col>
                        <el-col v-if="formdata.payment_type == '6'" :span="6">
                          <el-form-item label="开票方式">
                            <span class="spanbg">{{ formdata.invoice_way_name }}</span>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="18">
                          <el-form-item label="附件" prop="file_list">
                            <UploadFile id="logo2" :is-allow="flag < 3" :version="2" :files.sync="formdata.file_list" :max-files="9999" :disabled="flag == 3" class="uploadClas" @changeFileList="uploadFile"/>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row v-if="flag<3 " class="mg_bom_10">
                        <!-- 查看状态 以及 完善状态时不可修改 -->
                        <el-row>
                          <el-col :span="14">
                            <el-button v-waves :disabled="multipleSelection.length == 0" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
                              <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                            </el-button>
                          </el-col>
                          <el-col :span="10" class="text-right">
                            <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceOrder()">引用单据</el-button>
                          </el-col>
                        </el-row>
                      </el-row>
                    </el-row>
                    <el-table
                      v-loading="listLoading"
                      v-if="formdata.detail_list"
                      id="goodDetail"
                      ref="table1"
                      :key="999"
                      :data="formdata.detail_list"
                      :cell-class-name="cellClassName"
                      :summary-method="getSummary"
                      :header-cell-class-name="headerCellClass"
                      :class="flag==3?'tableStyle2':'tableStyle3'"
                      border
                      fit
                      stripe
                      highlight-current-row
                      show-summary
                      @cell-click="handleCellClick"
                      @header-click="handleHeaderClick"
                      @selection-change="handleSelectionChange"
                    >
                      <el-table-column
                        v-if="flag < 3"
                        type="selection"
                        align="center"
                        width="30"
                      />
                      <el-table-column
                        label="  "
                        align="center"
                        width="50"
                        type="index"
                        prop="index"
                      />
                      <el-table-column
                        :sortable="flag == 3"
                        label="源单类型"
                        prop="src_order_type_name"
                        align="left"
                        width="100"
                      />
                      <el-table-column :sortable="flag==3" label="源单单号-行号" prop="business_no" align="left" width="150">
                        <template slot-scope="scope">
                          <a v-if="flag==3 && (scope.row.src_order_type=='0' || scope.row.src_order_type=='10' || scope.row.src_order_type=='30')" @click="detailToLink(scope.row,'')">{{ scope.row.business_no }}</a>
                          <span v-else>{{ businessNoCom(scope.row) }}</span>
                        </template>
                      </el-table-column>
                      <!-- 预付和对账单有CG单 跳转 -->
                      <el-table-column :sortable="flag==3" label="相关单号" prop="correlation_no" align="left" width="100">
                        <template slot-scope="scope">
                          <a v-if="flag==3 && (scope.row.src_order_type=='0' || scope.row.src_order_type=='10')" @click="detailToLink(scope.row,'CG')">{{ scope.row.correlation_no }}</a>
                          <span v-else>{{ scope.row.correlation_no }}</span>
                        </template>
                      </el-table-column>
                      <!-- 新增字段 -->
                      <el-table-column label="付款性质" prop="pay_property_name" align="left" width="100"/>
                      <el-table-column label="费用编码" prop="goods_no" align="left" width="100"/>
                      <el-table-column label="费用类型" prop="goods_name" align="left" width="150"/>
                      <el-table-column label="品牌" prop="brand_name" align="left" width="200"/>
                      <el-table-column label="店铺" prop="shop_name" align="left" width="200"/>
                      <!-- 截至 -->
                      <el-table-column :show-overflow-tooltip="true" label="备注" prop="remark" align="left">
                        <template slot-scope="scope">
                          <span v-if="flag==3">{{ scope.row.remark }}</span>
                          <el-input v-trim v-else v-model="scope.row.remark" @focus="focus($event)"/>
                        </template>
                      </el-table-column>
                      <el-table-column :sortable="flag==3" label="源单金额" prop="src_order_amount" align="right" width="100">
                        <template slot-scope="scope">
                          <span>{{ number_format(scope.row.src_order_amount) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column :sortable="flag==3" label="未申请付款" prop="unpaid_amount" align="right" width="100">
                        <template slot-scope="scope">
                          <span>{{ number_format(scope.row.unpaid_amount) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column :sortable="flag==3" prop="request_amount" align="right" width="120">
                        <template slot="header" slot-scope="scope">
                          <span v-if="flag < 3" class="addcolor">*</span>
                          <span>本次申请金额</span>
                        </template>
                        <template slot-scope="scope">
                          <span v-if="flag == 3">{{ number_format(scope.row.request_amount) }}</span>
                          <el-form-item v-else ref="request_amount" :prop="'detail_list.'+scope.$index + '.request_amount'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                            <el-input-number v-trim :precision="2" v-model="scope.row.request_amount" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleRequestAmountChange($event,scope.row)"/>
                          </el-form-item>
                        </template>
                      </el-table-column>
                      <!-- 新增字段 -->
                      <el-table-column label="税率" prop="tax_rate_name" align="left" width="60"/>
                    <!-- 截至 -->
                    </el-table>
                    <div class="flex_between_start">
                      <div class="mt_20">
                        <div v-if="bottomVisibleView||purchaseVisibleView" class="flex_between_start tip_left_footer tipsContainer">
                          <div><i class="el-icon-warning inline-block fz-m"></i></div>
                          <div>
                            <div v-if="bottomVisibleView">
                              <p v-for="(item,index) in formdata.provider_prepay_info" :key="index">
                                <span class="inline-block ml_05">预付未核销金额：</span>
                                <span class="bold">{{ number_format(item.amount) }} </span><span>{{ item.currency_code }}</span>
                              </p>
                            </div>
                            <div v-if="purchaseVisibleView">
                              <p v-for="(item,index) in formdata.uninvoice_list" :key="item+index" class="mg_0">
                                <span class="ml_05">{{ item }}</span>未登记发票
                              </p>
                            </div>
                          </div>
                          <div><i class="el-icon-close block coloraaa fz-m bold cp ml_10" @click="closebottomVisibleView()"></i></div>
                        </div>
                      </div>
                      <div class="dialog-footer color7f fz-m">
                        <span>付款总金额</span>
                        <span class="orangeColor fz-ll"> {{ number_format(request_amount_total) }}</span>
                        <span> {{ formdata.currency_code }}</span>
                        <p v-if="standard_currency && formdata.currency_code !== standard_currency">{{ number_format(request_amount_total*formdata.currency_rate) }}
                          <span class="fz-s"> {{ standard_currency }}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </el-form>
              <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
                <div slot="header">
                  <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
                    <el-tab-pane label="源单货品详情" name="productsDetails"/>
                    <el-tab-pane label="库存详情" name="stockDetails"/>
                    <el-tab-pane label="入库单明细" name="stockInDetails"/>
                    <el-tab-pane label="退货单明细" name="refundDetails"/>
                  </el-tabs>
                </div>
                <div slot="body" class="table-wrapper">
                  <CommonTable
                    ref="commonTable"
                    :list="detailsList"
                    :offset-y="clientHeight-80"
                    :height="bottomPopoverHeight-30"
                    :total="total"
                    :table-key="activeTabName"
                    :field-conf="detailsFieldConf"
                    :list-loading="detailsListLoading"
                    :summary-method="getDetailSummary"
                    :selection="false"
                    :cell-class-name="detailCellClassName">
                    <template slot="oversea_price" slot-scope="slotProps">
                      <el-tooltip
                        :content="toolipHandle(slotProps.row)"
                        :disabled="!toolipHandle(slotProps.row)"
                        effect="dark"
                        placement="top">
                        <span>{{ slotProps.row.oversea_price == -999999999.99 ? undefined : slotProps.row.oversea_price }}</span>
                      </el-tooltip>
                    </template>
                    <div v-if="activeTabName==='productsDetails'">
                      <template slot="actual_amount" slot-scope="slotProps">
                        <span>{{ slotProps.row.actual_amount >= 0 ? number_format(slotProps.row.actual_amount): undefined }}</span>
                      </template>
                    </div>
                    <div v-if="activeTabName!=='stockDetails'">
                      <template slot="oversea_amount" slot-scope="slotProps">
                        <span>{{ slotProps.row.oversea_amount >= 0 ? number_format(slotProps.row.oversea_amount): undefined }}</span>
                      </template>
                    </div>
                  </CommonTable>
                </div>
              </BottomPopover>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left common-height">
              <DetailMultiTabsContainer
                v-if="detailId && modular_key"
                :id="detailId"
                :log-type="'erpa_payment_request_tbl'"
                :modular_key="modular_key"
                :log-detail-type="'erpa_payment_request_detail_tbl'"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                :doc-model="docModel"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="approveActiveName"
                @spBtnOprFunc="spBtnOprFunc">
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
        <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
      </div>
    </div>
    <!-- 引用单据 -->
    <ReferenceOrderList ref="referenceOrderList" :detail-query="detailQuery" :modular="'PaymentOrder'" @getOrderData="getOrderData" />
    <!-- 打印付款单 -->
    <PaymentOrderPrint ref="PaymentOrderPrint" :payment_id="formdata.id" :request_amount_total="request_amount_total" />
    <!-- 备注弹框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleRemark" :append-to-body="true" title="采购单未开票" width="500px" height="700">
      <el-form ref="remarkForm" :rules="remarkRule" :model="remarkFormdata" >
        <div class="mg_bom_10">以下采购单未登记发票，请说明原因：</div>
        <div v-for="(item,index) in purchaseNoList" :key="index" class="mg_bom_10">
          <span>{{ item }}</span>
        </div>
        <el-form-item prop="InvoiceComment">
          <el-input v-trim v-model="remarkFormdata.InvoiceComment" :autosize="{ minRows: 5}" type="textarea" clearable placeholder="请输入未开票原因" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleRemark = false">取消</el-button>
        <el-button :loading="remarkLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  PaymentRequestDetail,
  CreatePaymentForPurchase,
  SavePaymentRequestForPurchase,
  GetCheckOrderQuoteDetials,
  GetPrepaymentQuoteDetials,
  GetLadingQuoteDetials,
  ReCallPaymentRequest,
  ApprovalPaymentRequest,
  RejectPaymentRequest,
  GetExchangeDiff,
  GetPurchaseProductDetail,
  GetPurchaseStockDetail,
  GetPurchaseStockinOrderDetail,
  GetPurchaseRefundDetail
} from '@/api/finance'
import { GetOrgBankAccountList, CheckUserPower, ViewLog, SendBack } from '@/api/common'
import creditApi from '@/api/purchaseSettlement/creditNoteInfo'
import {
  getCurrencyRateByCode,
  getCreatePaymentOrgList
} from '@/utils/purchaseSettlement'
import '@/styles/purchaseSettlement/index.scss'
import UploadFile from '@/components/UploadFile'
import { number_format, parseTime, addClac, deepClone, getStrLength } from '@/utils/index'
import { getBaseData } from '@/utils/paymentOrder'
import waves from '@/directive/waves' // Waves directive
import ReferenceOrderList from './ReferenceOrderList'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import BottomPopover from '@/components/BottomPopover'
import { mapGetters } from 'vuex'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import CommonTable from '@/components/CommonTable'
import PaymentOrderPrint from './PaymentOrderPrint'
import { isMobilePlatform } from '@/utils/index'
import Apis from '@/api/commonPage/commonForm'

export default {
  name: 'EditPaymentOrder',
  directives: { waves },
  components: {
    UploadFile,
    ReferenceOrderList,
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    Approvedepartment,
    DetailPreNextBtn,
    BottomPopover,
    CommonTable,
    PaymentOrderPrint
  },
  data() {
    return {
      canEdit: false,
      total: 0,
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看
      detailId: this.$route.query.id,
      backUrl: this.$route.query.backUrl,
      formdata: {
        file_list: [],
        swift_code: ''
      },
      loading: false,
      saveLoading: false,
      listLoading: false,
      syncDataLoading: false,
      btnNext: undefined,
      btnPrev: undefined,
      baseInfo: {},
      rules: {
        paid_type: [
          { required: true, message: '请选择付款方式', trigger: 'change' }
        ],
        company_fund_id: [
          { required: true, message: '请选择收款账号', trigger: 'change' }
        ],
        currency_rate: [
          { required: true, message: '请选择汇率', trigger: 'change' }
        ],
        payable_date: [
          { required: true, message: '请选择期望最晚支付日期', trigger: 'change' }
        ],
        file_list: [
          { required: true, message: '请选择附件', trigger: 'change' }
        ],
        payment_purpose: [
          {
            validator: this.checkLength,
            trigger: 'blur'
          }
        ]
      },
      multipleSelection: [],
      company_fund: [],
      request_amount_total: 0,
      apiList: [CreatePaymentForPurchase, PaymentRequestDetail],
      detailQuery: {},
      apiDetailList: {
        PurchaseCheckOrderPageList: GetCheckOrderQuoteDetials,
        GetPurchasePrepaymentList: GetPrepaymentQuoteDetials,
        GetPurchaseLading: GetLadingQuoteDetials
      },
      modular_key: '', // 业务模块
      approveActiveName: '',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      isShowSpModal: false,
      approveData: {},
      approveApi: [ApprovalPaymentRequest, RejectPaymentRequest],
      revokeLoading: false, // 撤销load
      standard_currency: '', // 本位币,
      modularData: {},
      approvePermissionData: {}, // 判断是否显示审批按钮
      visible: false,
      bottomPopoverHeight: 250,
      clientHeight: 680,
      exchangeAmountDiff: 0,
      isShowExchangeAmountDiff: false,
      activeTabName: 'productsDetails',
      commission_account_no: '', // 点击明细行传po单号
      detailApiList: {
        'productsDetails': GetPurchaseProductDetail,
        'stockDetails': GetPurchaseStockDetail,
        'stockInDetails': GetPurchaseStockinOrderDetail,
        'refundDetails': GetPurchaseRefundDetail
      },
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      docModel: '',
      dialogFormVisibleRemark: false,
      remarkFormdata: {},
      remarkLoading: false,
      remarkRule: {

      },
      purchaseNoList: [],
      bottomVisibleView: false,
      purchaseVisibleView: false,
      detailforCopyStatus: false,
      detailList: [],
      isMobile: false,
      type: ''
    }
  },
  computed: {
    ...mapGetters(['jjflowModalIsShow']),
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    /**
     * @description: 鼠标悬浮 toolip
     * @param {*} row
     * @return {*}
     */
    toolipHandle() {
      return function(row) {
        if (row.oversea_price > row.last_price) {
          return '原币单价高于上一次采购价'
        } else if (row.oversea_price < row.last_price) {
          return '原币单价低于上一次采购价'
        } else {
          return null
        }
      }
    },
    businessNoCom() {
      return function(row) {
        return row.business_line_num ? `${row.business_no}-${row.business_line_num}` : row.business_no
      }
    }
  },
  watch: {
    'activeTabName': {
      handler: function(newVal) {
        if (newVal) {
          this.getDetailList()
        }
      },
      deep: true // 深度监听
    },
    // 监听列表数据，添加唯一值
    'formdata.detail_list': {
      handler: function(newVal) {
        if (this.flag < 3) {
          this.detailAttrCode()
        }
      },
      deep: true // 深度监听
    },
    'commission_account_no': {
      handler: function(newVal) {
        if (newVal) {
          this.activeTabName = 'productsDetails'
          this.getDetailList()
        }
      },
      deep: true // 深度监听
    },

    'formdata.tax_amount': {
      immediate: true,
      handler(newVal) {
        if (this.formdata.customer_type === 1) {
          this.formdata.untax_payable_amount = this.request_amount_total - newVal
        }
      }
    },

    request_amount_total: {
      immediate: true,
      handler(newVal) {
        if (this.formdata.customer_type === 1) {
          this.formdata.untax_payable_amount = newVal - this.formdata.tax_amount
        }
      }
    }
  },
  created() {
    this.getInfo()
    if (this.flag == 4) {
      this.flag = 1
      this.getCopyData()
    } else {
      this.getDetail(this.detailId, 0)
    }
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    deepClone,
    getStrLength,
    checkLength(rule, value, callback) {
      if (value && this.getStrLength(value) > 36) {
        callback(new Error('输入长度不能超过36个字符'))
      } else {
        callback()
      }
    },
    getInfo() {
      getBaseData().then(data => {
        this.baseInfo = data
        // 遍历biz_customer_type数组，并将每个对象的value属性转为整数
        this.baseInfo.biz_customer_type.forEach(item => {
          item.value = parseInt(item.value)
        })
      })
      getCreatePaymentOrgList({ code_type: 'paid_account_pay' }).then(data => {
        this.companyList = data
      })
    },
    /**
     * @description: 复制按钮
     * @param {type}
     * @return {type}
     */
    getDetailforCopy() {
      const idlist = this.detailList.map((item) => { return item.business_id })
      const ids = [...new Set(idlist)].join(',')
      // 判断payment_type类型
      const type = this.detailList[0].src_order_type === '0' ? 2 : 1
      localStorage.setItem('createPaymentOrder', JSON.stringify({ ids: ids, payment_type: type }))
      this.$router.push({
        name: 'createPaymentOrder',
        query: {
          backUrl: 'paymentList',
          flag: 4, // 1 新增 2 修改 3 查看 4复制
          id: this.detailId,
          isClearStorage: 'true', // 清空localStorage
          parent_t: this.$route.query.t,
          t: +new Date()
        }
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
      if (this.visible) this.visible = false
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
      if (this.visible) this.visible = false
      this.getDetail(this.detailId, 1)
    },
    // 详情接口
    async getDetail(id, offset = 0) {
      let listQuery = {}
      if (this.flag == 1) {
        listQuery = Object.assign(
          {},
          JSON.parse(localStorage.getItem(this.$route.name))
        )
      } else {
        listQuery = { id, offset }
      }
      this.loading = true
      await this.apiList[this.flag == 1 ? 0 : 1](listQuery).then(async res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const info = res.data.res_content.info
          if (this.flag == 3) this.editRoute(info.id)
          this.btnNext = res.data.res_content.enable_forward
          this.btnPrev = res.data.res_content.enable_backforward
          if (info) {
            this.detailId = info.id
            //  modular_key的处理
            this.modular_key = info.payment_type === '8' ? 'payment_request_jjflow' : 'payment_apply'
            this.docModel = info.payment_type === '8' ? 'ErpaPaymentRequest' : 'Payment'
            this.approveActiveName = 'approveActiveName'
            this.type = info.payment_type
            // 复制状态判断
            this.detailforCopyStatus = (info.request_status === 4 || info.request_status === 5) && info.payment_type === '6'
            this.detailList = info.detail_list
            info.payable_date = this.parseTime(info.payable_date)
            info.arrival_date = this.parseTime(info.arrival_date)
            !info.payment_no ? (info.payment_no = '待生成') : ''
            !info.company_fund_id ? (info.company_fund_id = null) : ''
            if (!info.request_status) info.request_status_name = '草稿'
            !info.paid_type ? (info.paid_type = this.baseInfo.paid_type[0].value) : ''
            if (this.flag == 1) {
              info.detail_list &&
                info.detail_list.forEach(element => {
                  // 新建时不是credit Note类型，本次申请金额 = 未申请付款金额
                  if (element.src_order_type !== 30) {
                    element.request_amount = element.unpaid_amount
                  }
                })
              await this.getCreditNote(info) // CreditNote分摊
              await this.getBankinfo(info)
              this.changeRate()
            } else {
              this.formdata = deepClone(info)
              if (info.provider_prepay_info.length > 0) {
                this.$set(this, 'bottomVisibleView', true)
              } else {
                this.$set(this, 'bottomVisibleView', false)
              }
              // 采购付款并且是审批中显示采购单未开票信息
              if (info.uninvoice_list.length > 0 && info.payment_type == '6' && info.request_status == 1) {
                this.$set(this, 'purchaseVisibleView', true)
              } else {
                this.$set(this, 'purchaseVisibleView', false)
              }
              this.checkUserPermission()
              this.addViewLog() // 记录查阅日志
              // if(this.formdata.payment_type == '6')this.getExchangeAmountDiff(); //付款单查看汇率差额
            }
            this.getCreatePaymentOrg()
            this.setPayType(this.formdata)
            this.$nextTick(() => {
              this.$refs.ruleForm.clearValidate()
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取复制数据(新建接口获得明细列表，查看接口获取头表数据)
    async getCopyData() {
      this.loading = true
      Promise.all([this.getCopyDetail(0), this.getCopyDetail(1)]).then(async res => {
        this.loading = false
        const info = deepClone(res[0])
        // 复制时可编辑数据，通过获取详情接口拿到
        !info.payment_no ? (info.payment_no = '待生成') : ''
        !info.company_fund_id ? (info.company_fund_id = null) : ''
        if (!info.request_status) info.request_status_name = '草稿'
        info.paid_type = res[1].paid_type
        info.currency_rate = res[1].currency_rate
        info.payable_date = this.parseTime(res[1].payable_date)
        info.arrival_date = this.parseTime(res[1].arrival_date)
        info.payment_description = res[1].payment_description
        info.remark = res[1].remark
        info.file_list = res[1].file_list
        info.detail_list &&
        info.detail_list.forEach(element => {
          // 新建时不是credit Note类型，本次申请金额 = 未申请付款金额
          if (element.src_order_type !== 30) {
            element.request_amount = element.unpaid_amount
          }
        })
        await this.getCreditNote(info) // CreditNote分摊
        await this.getBankinfo(info) // 获取收款账号
        this.changeRate()
        this.getCreatePaymentOrg()
        this.setPayType(info)
      })
    },
    // 获取复制的头表数据
    getCopyDetail(type) {
      return new Promise((resolve, reject) => {
        let info = {}
        let listQuery = {}
        if (type === 0) {
          listQuery = Object.assign({}, JSON.parse(localStorage.getItem(this.$route.name)))
        } else {
          listQuery = { id: this.detailId, offset: 0 }
        }
        this.apiList[type](listQuery).then(res => {
          if (res.data.res_status_code === '0') {
            info = res.data.res_content.info
            resolve(info)
          } else {
            reject(res.data.res_message)
            this.$message.error(res.data.res_message)
          }
        })
      })
    },
    // 添加查阅记录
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
    // 翻页时替换路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      let link = ''
      if (this.detailId !== Id) {
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      } else {
        link = this.$route.fullPath
      }
      route.query = {
        backUrl: this.backUrl,
        flag: this.flag,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    // 右上角跳转到相应列表
    toLink(item) {
      if (item.documents_no && item.documents_type != '采购费用单') {
        const sessionData = {
          query: {
            page_size: 50,
            page_no: 1,
            documents_no: item.documents_no
          }
        }
        sessionStorage.setItem(item.route, JSON.stringify(sessionData))
        this.$router.push({
          name: item.route,
          query: {
            t: +new Date()
          }
        })
      }
    },
    // 点击明细中源单单号、相关单号跳转到相应详情页
    detailToLink(item, order_type) {
      var order_no = item.correlation_no
      var route = 'editPurchaseOrder'
      if (order_type !== 'CG') {
        order_no = item.business_no
        if (item.src_order_type == '0') {
          // 预付单
          route = 'editPurchasePrepayment'
        } else if (item.src_order_type == '10') {
          // 对账单
          route = 'editPurchaseCheckOrder'
        } else if (item.src_order_type == '30') {
          // 信用票 creditNote
          route = 'editCreditNoteInfo'
        }
      }
      this.$router.push({
        name: route,
        query: {
          flag: 3,
          id: order_no,
          ref_head_id: this.detailId,
          t: +new Date()
        }
      })
    },
    getDetailList() {
      this.detailsListLoading = true
      this.detailApiList[this.activeTabName]({ purchase_no: this.commission_account_no }).then(response => {
        this.detailsListLoading = false
        if (response.data.res_status_code === '0') {
          this.detailsFieldConf = response.data.res_content.field_conf
          this.detailsList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
        modular_key: this.modular_key
      }).then(async response => {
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
    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      spType === '100' ? this.sendBack() : this.approveOpr(spType === '99' ? '审核' : '驳回')
    },
    // 同意/驳回
    approveOpr(typeName) {
      if (this.type === '8') {
        // 费用申请单
        const params = {
          docModel: this.docModel,
          id: this.detailId,
          remark: this.approveData.reason || ''
        }
        const paramsData = {
          module: 'tms',
          params: { ...params }
        }
        Apis[typeName === '审核' ? 'commonApprove' : 'commonReject']({ ...paramsData }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: typeName + '成功！'
            })
            this.isShowSpModal = true
            this.closeCurrentPage()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.approveApi[typeName === '审核' ? 0 : 1]({
          id: this.detailId,
          remark: this.approveData.reason || '',
          modular_key: this.modular_key
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: typeName + '成功！'
            })
            this.isShowSpModal = true
            this.closeCurrentPage()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 退回
    sendBack() {
      SendBack({
        biz_order_id: this.detailId.toString(),
        modular_key: this.modular_key,
        node_id: this.approveData.node_id,
        remark: this.approveData.reason
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.isShowSpModal = true
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 撤销
    handleRevoke() {
      this.$confirm('确认撤销?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            if (this.type === '8') {
              const data = { DocModel: this.docModel, id: this.detailId }
              const params = {
                module: 'tms',
                params: { ...data }
              }
              Apis.commonReCall(params).then(response => {
                if (response.data.res_status_code === '0') {
                  this.$message({
                    type: 'success',
                    message: '撤回成功'
                  })
                  this.closeCurrentPage()
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message,
                    duration: '5000'
                  })
                }
              }).finally(() => {
                done()
                instance.confirmButtonLoading = false
              })
            } else {
              ReCallPaymentRequest({
                id: this.detailId,
                modular_key: this.modular_key
              }).then(res => {
                if (res.data.res_status_code === '0') {
                  this.closeCurrentPage()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                done()
                instance.confirmButtonLoading = false
              })
            }
          } else {
            done()
          }
        }
      })
        .then(() => {})
    },
    handlePreviewPrint() {
      this.$refs.PaymentOrderPrint.handleOpenDialog()
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
      this.$refs.ruleForm.validateField('file_list')
    },
    // 关闭左下角
    closebottomVisibleView() {
      this.$set(this, 'bottomVisibleView', false)
      this.$set(this, 'purchaseVisibleView', false)
    },
    // 关闭汇率差额行
    closeExchangeAmountDiffViews() {
      this.$set(this, 'isShowExchangeAmountDiff', false)
    },
    // 查询汇率差
    getExchangeAmountDiff() {
      const correlation_no_list = []
      this.formdata.detail_list && this.formdata.detail_list.forEach(item => {
        correlation_no_list.push({
          src_order_type: item.src_order_type,
          correlation_no: item.correlation_no,
          request_amount: item.request_amount
        })
      })
      GetExchangeDiff({
        id: this.detailId,
        currency_rate: this.formdata.currency_rate,
        correlation_no_list: correlation_no_list
      }).then(async response => {
        if (response.data.res_status_code === '0') {
          this.exchangeAmountDiff = response.data.res_content.rmb_diff
          this.$set(this, 'isShowExchangeAmountDiff', true)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 根据币种更新汇率
    changeRate() {
      if (this.formdata.currency_code) {
        getCurrencyRateByCode({
          currency_code: this.formdata.currency_code
        }).then(data => {
          this.$set(this.formdata, 'currency_rate', data)
        })
      }
    },
    // 根据公司编码获取本位币
    getCreatePaymentOrg() {
      this.companyList &&
        this.companyList.forEach(el => {
          if (el.org_code == this.formdata.paid_account) {
            this.$set(this, 'standard_currency', el.standard_currency)
          }
        })
    },
    // 获取收款账号
    getBankinfo(formdata) {
      GetOrgBankAccountList({
        corporation_type: 1,
        business_cust_id: formdata.provider_id,
        biz_customer_id: formdata.biz_customer_id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.company_fund = res.data.res_content
          if (this.company_fund.length > 0) {
            this.$set(
              this.formdata,
              'company_fund_id',
              this.company_fund[0].id
            )
            this.$set(
              this.formdata,
              'swift_code',
              this.company_fund[0].swift_code
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取同一供应商+公司+币种的全部CreditNote，并进行分摊
    async getCreditNote(info) {
      await creditApi
        .GetCreditNoteList({
          page_size: 50,
          page_no: 1,
          is_prepayment: 1,
          org_code: info.paid_account,
          currency_code: info.currency_code,
          provider_no: info.provider_no,
          credit_status: '20,30',
          surplus_amount_begin: 0.00001 // 剩余金额大于0,
        })
        .then(async res => {
          if (res.data.res_status_code == 0) {
            const creditNoteList = res.data.res_content.data_list
            let surplusAmountTotal = 0
            info.detail_list.forEach(item => {
              if (item.src_order_type != 30) {
                surplusAmountTotal += item.unpaid_amount // 初始化可扣除金额
              }
            })
            creditNoteList &&
              creditNoteList.forEach(element => {
                element.src_order_type = '30'
                element.src_order_type_name = 'CreditNote'
                element.business_no = element.credit_note_no
                element.correlation_no = element.provider_ref_no
                element.src_order_amount = element.total_amount
                element.unpaid_amount = element.surplus_amount // 未申请付款金额
                element.id = 0
                if (surplusAmountTotal > 0) {
                  // 当前可扣除金额> 0时，扣除未申请付款金额
                  // 大于=0（可以继续抵扣，赋值为未申请金额）
                  if (surplusAmountTotal - element.unpaid_amount >= 0) {
                    surplusAmountTotal -= element.unpaid_amount
                    this.$set(
                      element,
                      'request_amount',
                      -element.unpaid_amount
                    )
                  } else {
                    // 小于0（本次申请金额为全部剩余金额，可减金额设为0）
                    this.$set(element, 'request_amount', -surplusAmountTotal)
                    surplusAmountTotal = 0
                  }
                } else if (surplusAmountTotal == 0) {
                  // 当前可扣除金额0 时，不再扣除，本次申请金额都为0
                  this.$set(element, 'request_amount', 0)
                }
              })
            info.detail_list = [...info.detail_list, ...creditNoteList]
            this.formdata = deepClone(info)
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
    // 校验本次收款金额
    handleRequestAmountChange(val, item) {
      // 本次申请金额为负值 校验本次申请金额的绝对值小于未付款金额
      if (item.src_order_type == '30') {
        if (Math.abs(val) > item.unpaid_amount || val > 0) {
          item.request_amount = ''
        }
      } else {
        if (val > item.unpaid_amount) {
          item.request_amount = ''
        }
      }
    },
    // 删除明细行数据
    handleBatchDel() {
      if (this.multipleSelection.length <= 0) {
        return
      }
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach(el => {
            list.forEach((item, index) => {
              if (el.$index == item.$index) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'detail_list', list)
        })
        .catch(err => { console.log(err) })
    },
    // 引用单据
    referenceOrder() {
      this.detailQuery.paid_account = this.formdata.paid_account // 公司编码
      this.detailQuery.provider_name = this.formdata.payment_company // 供应商名称
      this.detailQuery.provider_no = this.formdata.provider_no // 供应商编码
      this.detailQuery.currency_code = this.formdata.currency_code // 币种
      let check_no = [],
        PK_correlation_no = [],
        prepayment_no = [],
        YF_correlation_no = [],
        credit_note_no = [],
        duplicate_list = []

      // 区分不同类型的单号
      this.formdata.detail_list &&
        this.formdata.detail_list.forEach(element => {
          if (element.src_order_type == '10') {
            // 对账单
            check_no.push(element.business_no)
            PK_correlation_no.push(element.correlation_no)
          } else if (element.src_order_type == '0') {
            // 预付单
            prepayment_no.push(element.business_no)
            YF_correlation_no.push(element.correlation_no)
          } else if (element.src_order_type == '30') {
            // credit note
            credit_note_no.push(element.business_no)
          } else if (element.src_order_type == '20') {
            // 费用单
            duplicate_list.push(element.business_id)
          }
        })
      // 转为字符串
      this.detailQuery.check_nos = check_no.join(',')
      this.detailQuery.PK_correlation_nos = PK_correlation_no.join(',')
      this.detailQuery.prepayment_nos = prepayment_no.join(',')
      this.detailQuery.YF_correlation_nos = YF_correlation_no.join(',')
      this.detailQuery.credit_note_nos = credit_note_no.join(',')
      this.detailQuery.duplicate_id = duplicate_list.join(',')

      this.$nextTick(() => {
        this.$refs.referenceOrderList.open()
      })
    },
    // 转换引用传过来的值
    getOrderData(list, type) {
      const citeList = deepClone(list)
      if (type == 'CreditNoteList') {
        citeList.forEach(element => {
          element.src_order_type = '30'
          element.src_order_type_name = 'CreditNote'
          element.business_no = element.credit_note_no
          element.correlation_no = element.provider_ref_no
          element.src_order_amount = element.total_amount
          element.unpaid_amount = element.surplus_amount
          element.id = 0
        })
        const cpData = [...this.formdata.detail_list, ...citeList]
        this.$set(this.formdata, 'detail_list', cpData)
      } else {
        if (citeList.length < 1) return
        const ids = citeList.map(element => element.id).join(',')
        this.getCheckOrderList(ids, type)
      }
    },
    // 对账单、预付单、费用单数据回显到明细列表
    getCheckOrderList(ids, type) {
      this.apiDetailList[type]({ ids: ids }).then(res => {
        if (res.data.res_status_code === '0') {
          const detail_list = res.data.res_content
          const copyData = deepClone(this.formdata)
          let list = []
          detail_list &&
            detail_list.forEach(el => {
              el.request_amount = el.unpaid_amount // 本次申请金额默认为未申请付款金额
              if (el.file_list) list = list.concat(el.file_list)
            })
          copyData.file_list = [...this.formdata.file_list, ...list]
          copyData.detail_list = [...this.formdata.detail_list, ...detail_list]
          this.$set(this, 'formdata', copyData)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 明细列表添加唯一值
    detailAttrCode() {
      this.formdata.detail_list &&
        this.formdata.detail_list.forEach((item, index) => {
          item['$index'] = index
        })
    },
    detailCellClassName({ row, column, rowIndex, columnIndex }) {
      if (column.property == 'oversea_price' && this.activeTabName == 'productsDetails') {
        if (row.oversea_price > row.last_price) {
          return 'Redbg cp'
        } else if (row.oversea_price < row.last_price) {
          return 'Greenbg cp'
        } else {
          return 'cp'
        }
      }
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        this.flag < 3 &&
        (column.property === 'request_amount' || column.property === 'remark')
      ) {
        return 'inputCell'
      }
      if (+this.flag === 1 && column.property === 'unpaid_amount') {
        return 'cp'
      }
      // 若源单明细有价格异常的，则标红
      if (+this.flag === 3 && column.property === 'correlation_no' && row.is_exception) {
        return 'Redbg cp'
      }
    },
    headerCellClass({ row, column, rowIndex, columnIndex }) {
      if (this.flag == 1 && column.property === 'request_amount') {
        return 'cp headerstyle2'
      } else {
        return 'headerstyle2'
      }
    },
    handleCellClick(row, column) {
      if (this.flag == 1 && column.property === 'unpaid_amount') {
        if (row.src_order_type == 30) {
          this.$set(row, 'request_amount', -row.unpaid_amount)
        } else {
          this.$set(row, 'request_amount', row.unpaid_amount)
        }
      }
      // 预付和对账单点击时，显示采购单明细列表
      if (this.flag == 3) {
        if (row.src_order_type == '0' || row.src_order_type == '10') {
          this.commission_account_no = row.commission_account_no
          this.visible = true
        } else if (this.visible) {
          this.visible = false
        }
      }
    },
    handleHeaderClick(column) {
      if (this.flag == 1 && column.property == 'request_amount') {
        this.formdata.detail_list.forEach(item => {
          if (item.src_order_type == 30) {
            this.$set(item, 'request_amount', -item.unpaid_amount)
          } else {
            this.$set(item, 'request_amount', item.unpaid_amount)
          }
        })
      }
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.payment_request_status &&
        this.baseInfo.payment_request_status.forEach(element => {
          if (Number(element.value) == row.request_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    submitForm() {
      this.$refs.remarkForm.validate(valid => {
        if (valid) {
          this.savePaymentOrder(2)
        }
      })
    },
    // 保存
    savePaymentOrder(type) {
      const formdata = Object.assign({}, this.formdata)
      // 输入开票原因后弹框内二次保存
      if (type === 2) {
        formdata.InvoiceComment = this.remarkFormdata.InvoiceComment
        this.remarkLoading = true
      } else {
        // 第一次页面保存
        let isZeroFlag = true
        if (formdata.detail_list.length < 1) {
          return this.$message({
            type: 'warning',
            message: '请至少选择保存一条明细数据'
          })
        } else {
          formdata.detail_list.forEach(element => {
            if (element.src_order_type != 30 && element.request_amount == 0) {
              isZeroFlag = false
            }
          })
        }
        if (!isZeroFlag) {
          return this.$message({
            type: 'warning',
            message: '本次申请金额不能为0'
          })
        }
        if (this.request_amount_total < 0) {
          return this.$message({
            type: 'warning',
            message: '本次付款总金额不得为负'
          })
        }
        this.saveLoading = true
      }
      formdata.payable_amount = this.request_amount_total
      SavePaymentRequestForPurchase(formdata).then(res => {
        this.remarkLoading = false
        this.saveLoading = false
        if (res.data.res_status_code === '0') {
          this.dialogFormVisibleRemark = false
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else if (res.data.res_status_code === '50001') {
          this.dialogFormVisibleRemark = true // 开票校验不通过需打开弹窗输入备注
          this.purchaseNoList = res.data.res_message && res.data.res_message.split(',')
          const InvoiceComment = [
            { required: true, message: '请输入未开票原因', trigger: ['change', 'blur'] }
          ]
          this.remarkRule['InvoiceComment'] = InvoiceComment
          this.$set(this.remarkFormdata, 'InvoiceComment', '')
          this.remarkLoading = false
          this.$nextTick(() => {
            this.$refs.remarkForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    paymentSubmit() {
      this.$refs.ruleForm.validate(valid => {
        if (valid) {
          this.$refs.approvedepartment.getDepartmentList()
        }
      })
    },
    DepIdFunc(data) {
      this.$set(this.formdata, 'department_id', data)
      this.savePaymentOrder(1)
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backUrl) {
        this.$router.push({
          name: this.backUrl,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    },
    getBPHeight(i) {
      console.log(i)
    },
    // 合计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['request_amount'] = data.map(item => Number(item['request_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'request_amount':
            this.$set(this, 'request_amount_total', this.sum(values['request_amount']))
            sums[index] = this.number_format(this.request_amount_total)
            break
          default:
            break
        }
      })
      return sums
    },
    // 明细列表合计
    getDetailSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['purchase_count'] = data.map(item => Number(item['purchase_count']))
      values['stockin_count'] = data.map(item => Number(item['stockin_count']))
      values['actual_amount'] = data.map(item => item['actual_amount'] > 0 ? Number(item['actual_amount']) : 0)

      values['stock_count'] = data.map(item => Number(item['stock_count']))
      values['need_purchase_count'] = data.map(item => Number(item['need_purchase_count']))
      values['on_way_purchase_count'] = data.map(item => Number(item['on_way_purchase_count']))
      values['avaliable_num'] = data.map(item => Number(item['avaliable_num']))
      values['sevendays_sales_num'] = data.map(item => Number(item['sevendays_sales_num']))
      values['forteendays_sales_num'] = data.map(item => Number(item['forteendays_sales_num']))
      values['month_sales_num'] = data.map(item => Number(item['month_sales_num']))
      values['yearly_sales_num'] = data.map(item => Number(item['yearly_sales_num']))

      values['stockin_amount'] = data.map(item => Number(item['stockin_amount']))
      values['oversea_price'] = data.map(item => Number(item['oversea_price']) !== -999999999.99 ? Number(item['oversea_price']) : 0)
      values['oversea_amount'] = data.map(item => Number(item['oversea_amount']) > 0 ? Number(item['oversea_amount']) : 0)

      values['stockout_amount'] = data.map(item => Number(item['stockout_amount']))
      values['stockout_count'] = data.map(item => Number(item['stockout_count']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        if (this.activeTabName == 'productsDetails') {
          switch (column.property) {
            case 'purchase_count':
              sums[index] = this.sum(values['purchase_count'])
              sums[index] = this.number_format(sums[index], 0)
              break
            case 'actual_amount':
              sums[index] = this.sum(values['actual_amount'])
              sums[index] = this.number_format(sums[index])
              break
          }
        } else if (this.activeTabName == 'stockDetails') {
          switch (column.property) {
            case 'stock_count':
              sums[index] = this.sum(values['stock_count'])
              sums[index] = this.number_format(sums[index], 0)
              break
            case 'need_purchase_count':
              sums[index] = this.sum(values['need_purchase_count'])
              sums[index] = this.number_format(sums[index], 0)
              break
            case 'on_way_purchase_count':
              sums[index] = this.sum(values['on_way_purchase_count'])
              sums[index] = this.number_format(sums[index], 0)
              break
            case 'avaliable_num':
              sums[index] = this.sum(values['avaliable_num'])
              sums[index] = this.number_format(sums[index], 0)
              break
          }
        } else if (this.activeTabName == 'stockInDetails' || this.activeTabName == 'refundDetails') {
          switch (column.property) {
            case 'stockout_count': // 退货单-入库金额(￥)
              sums[index] = this.sum(values['stockout_count'])
              sums[index] = this.number_format(sums[index], 0)
              break
            case 'stockin_amount': // 入库单-入库金额(￥)
              sums[index] = this.sum(values['stockin_amount'])
              sums[index] = this.number_format(sums[index])
              break
            case 'stockout_amount': // 退货单-入库金额(￥)
              sums[index] = this.sum(values['stockout_amount'])
              sums[index] = this.number_format(sums[index])
              break
            case 'oversea_price':
              sums[index] = this.sum(values['oversea_price'])
              sums[index] = this.number_format(sums[index])
              break
            case 'oversea_amount':
              sums[index] = this.sum(values['oversea_amount'])
              sums[index] = this.number_format(sums[index])
              break
          }
        } else if (this.activeTabName == 'productsDetails' || this.activeTabName == 'stockDetails') {
          switch (column.property) {
            case 'sevendays_sales_num':
              sums[index] = this.sum(values['sevendays_sales_num'])
              sums[index] = this.number_format(sums[index], 0)
              break
            case 'forteendays_sales_num':
              sums[index] = this.sum(values['forteendays_sales_num'])
              sums[index] = this.number_format(sums[index], 0)
              break
            case 'month_sales_num':
              sums[index] = this.sum(values['month_sales_num'])
              sums[index] = this.number_format(sums[index], 0)
              break
          }
        }
        switch (column.property) {
          case 'stockin_count':
            sums[index] = this.sum(values['stockin_count'])
            sums[index] = this.number_format(sums[index], 0)
            break
          default:
            break
        }
      })
      return sums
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
    setPayType(params) {
      const { lading_fee_type, paid_account, currency_code, swift_code } = params
      // Set default value
      this.$set(this.formdata, 'paid_type', '')
      this.canEdit = false // By default, cannot edit

      const typeMapping = {
        '5': { paid_type: 6, canEdit: true },
        '002': { paid_type: 1, canEdit: true },
        '011': { paid_type: 1, canEdit: true },
        'nonCNY': { paid_type: 5, canEdit: true },
        'swift': { paid_type: 5, canEdit: true },
        'default': { paid_type: 4, canEdit: false }
      }

      let condition = 'default'
      if (lading_fee_type === '5') {
        condition = '5'
      } else if (paid_account === '002' || paid_account === '011') {
        condition = paid_account
      } else if (currency_code !== 'CNY') {
        condition = 'nonCNY'
      } else if (swift_code) {
        condition = 'swift'
      }

      this.$set(this.formdata, 'paid_type', typeMapping[condition].paid_type)
      this.canEdit = typeMapping[condition].canEdit

    // Checks for currency_code and swift_code

    // If no conditions are met, set paid_type to a default or leave as it is
    },
    changeCompanyFund() {
      const { company_fund_id } = this.formdata
      this.company_fund.forEach(item => {
        if (item.id === company_fund_id) {
          this.$set(this.formdata, 'swift_code', item.swift_code)
        }
      })
      this.setPayType(this.formdata)
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal
    }
  }

}
</script>
<style lang="scss" scoped>
.table-wrapper {
  height: 100%;
  /deep/ .common_table-container {
    height: 100%;
  }
}
.select-option {
  width: 550px;
  height: auto;
  display: inline-block;
  li {
    height: auto;
    text-overflow: clip;
    div {
      line-height: 20px;
      width: 100%;
      height: auto;
      // display: block;
      white-space: normal;
      word-break: break-all;
    }
  }
}
.bankPopper {
  div {
    color: #303133;
  }
}
.topTab {
  /deep/.el-tabs__header{
    margin: 0;
  }
  /deep/.el-tabs__content{
    padding: 0;
  }
  /deep/.el-tabs__item{
    color: #303133;
    background-color: #fff;
    height: 30px;
    line-height: 30px;
    margin: 0;
    border-left: 1px solid #dcdfe6 !important;
  }
  /deep/.el-tabs__header .el-tabs__item:not(.is-disabled):hover{
    color: #303133;
  }
  /deep/.el-tabs__item.is-active{
    color: #303133;
    background: #D4E2F9;
  }
}
// 底部左下角样式
.tip_left_footer {
  font-size: 13px;
  padding: 10px 15px;
  margin: 0 0 10px 0;
  border-radius: 4px;
  p {
    margin: 0;
    height: 18px;
    line-height: 18px;
  }
}
</style>
