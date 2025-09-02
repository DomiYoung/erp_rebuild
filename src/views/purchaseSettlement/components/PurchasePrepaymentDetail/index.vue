<!--
 * @Descripttion: 采购预付申请单详情
 * @Author: etong
 * @Date: 2021-03-15 16:37:57
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-09 16:54:23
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
                  <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="savePurchasePrepayment(1)">保存</el-button>
                  <el-button v-waves :loading="saveAuditLoading" size="mini" class="primary-btn" type="primary" @click="savePurchasePrepayment(2)">保存并提交审批</el-button>
                  <el-button type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                </div>
                <span v-if="flag==3">
                  <el-button v-waves v-if="formdata.apply_status=='00'" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="toEdit">编辑</el-button>
                  <el-button v-waves v-if="formdata.apply_status=='00'" :loading="pushLoading" class="primary-btn hasIcon-btn" size="mini" type="primary" @click="handleAuditChooseDep">提交审批</el-button>
                  <el-button v-waves v-if="approvePermissionData.is_revoke && formdata.apply_status=='05'" :loading="revokeLoading" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="handleRevoke">撤销审批</el-button>
                  <el-button v-waves v-if="formdata.apply_status == '13' || formdata.apply_status == '15' || formdata.apply_status == '23'" class="hasIcon-btn primary-btn" size="mini" type="primary" icon="el-icon-s-promotion" @click="toCreatePayOrder()">去付款</el-button>
                  <tag v-if="formdata.apply_status!=='00'" :is-text="true" :scene="changeType(formdata)[1]">{{ changeType(formdata)[0] }}</tag>
                </span>

              </el-col>
              <el-col :span="8" class="el-dropdown-container">
                <div class="flex_center_center">
                  <el-dropdown v-if="flag>1" trigger="click" placement="bottom-start">
                    <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item v-if="formdata.apply_status=='00' || formdata.apply_status=='13'" icon="el-icon-close" @click.native="handleNullify">作废</el-dropdown-item>
                      <el-dropdown-item v-if="flag==3&&(formdata.apply_status=='15' || formdata.apply_status=='23')" icon="el-icon-top-right" @click.native="handleSetPrepaymentCredit">余额转Credit Note</el-dropdown-item>
                      <el-dropdown-item :icon="downFlag?'el-icon-loading':'el-icon-download'" :disabled="downFlag" @click.native="handleDownload">导出</el-dropdown-item>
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
                    :back-btn-disable="true"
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
                      <el-form-item label="预付申请单号" prop="request_no">
                        <el-input v-trim v-model="formdata.request_no" class="border_trans" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="订单状态" prop="apply_status">
                        <el-select v-trim ref="shopselect" v-model="formdata.apply_status" disabled filterable style="width:100%;" placeholder="请选择订单状态">
                          <el-option v-for="(item) in baseInfo.purchase_prepay_apply_status" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="供应商简称" prop="prepay_provider_id">
                        <SupplierTemplate :logistics-id-prop.sync="formdata.prepay_provider_id" :ten-data-flag="false" disabled />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="付款公司" prop="prepay_nc_org_no">
                        <el-select v-trim v-model="formdata.prepay_nc_org_no" class="filter-item w100" clearable disabled placeholder="选择公司">
                          <el-option v-for="item in companyList" :key="item.org_code + item.org_short_name" :label="item.org_short_name" :value="item.org_code"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="币种" prop="currency_code">
                        <el-select v-trim v-model="formdata.currency_code" class="filter-item w100" clearable disabled placeholder="请选择" >
                          <el-option v-for="item in baseInfo.currency_code" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="汇率" prop="exchange_rate">
                        <el-input v-trim v-model="formdata.exchange_rate" :disabled="flag == 3" placeholder="请填写" clearable style="width:85%" />
                        <i v-if="flag < 3" class="el-icon-refresh cp changeRate" @click="changeRate"></i>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="期望预付时间" prop="expected_prepayment_time">
                        <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.expected_prepayment_time" type="date" placeholder="请选择" class="filter-item w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="flag==3 ? 18:12">
                      <el-form-item label="备注" prop="remark">
                        <el-input v-trim v-model="formdata.remark" :disabled="flag == 3" placeholder="请填写" clearable class="filter-item w100" />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="标签" prop="mark">
                        <el-input v-trim v-model="formdata.mark" :disabled="flag==3" clearable />
                      </el-form-item>
                    </el-col>
                    <el-col v-if="flag < 3" :span="6">
                      <el-form-item label=" " prop="is_create_payment ">
                        <!-- <el-checkbox v-trim v-model="formdata.is_create_payment " :true-label='1' :false-label='0' >审核通过生成申请付款单</el-checkbox> -->
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="18">
                      <el-form-item label="附件" prop="file_list">
                        <UploadFile
                          id="logo2"
                          :version="2"
                          :is-allow="flag < 3"
                          :files="formdata.file_list"
                          :max-files="9999"
                          :disabled="flag == 3"
                          class="uploadClas"
                          @changeFileList="uploadFile"
                        />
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
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceDocuments()">引用采购单</el-button>
                      </el-col>
                    </el-row>
                  </el-row>
                </el-row>
                <el-tabs v-trim v-if="flag==3" v-model="activeName">
                  <el-tab-pane label="单据详情" name="prepaymentDetailList"/>
                  <el-tab-pane label="使用流水" name="recordDetailList"/>
                </el-tabs>
                <FlowDetailList v-if="activeName==='recordDetailList'" ref="RecordDetailList" :id="detailId" />
                <div v-if="activeName==='prepaymentDetailList'">
                  <el-table
                    v-loading="listLoading"
                    v-if="formdata.detail_list"
                    id="goodDetail"
                    ref="table1"
                    :key="999"
                    :data="formdata.detail_list"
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
                    <el-table-column label="源单类型" prop="commission_account_type_name" align="left" width="120"/>
                    <el-table-column :sortable="flag==3" label="源单单号" prop="commission_account_no" align="left" width="150"/>
                    <el-table-column :sortable="flag==3" label="相关单号" prop="commission_purchase_no" align="left" width="150"/>
                    <el-table-column label="备注" prop="remark" align="left" width="300"/>
                    <el-table-column label="源单金额" prop="total_amount" align="right">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.total_amount) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="源单预付金额" prop="goods_pre_pay_amount" align="right">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.goods_pre_pay_amount) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="已申请预付金额" prop="applied_goods_pre_pay_amount" align="right">
                      <template slot-scope="scope">
                        <el-popover placement="left" trigger="hover" @show="getDetailList(scope.row.commission_account_no)">
                          <el-table v-loading="detailLoading" :data="gridData" highlight-current-row fit border class="tableStyle2" stripe header-cell-class-name="headerstyle2">
                            <el-table-column width="130" prop="request_no" align="left" label="申请单号"/>
                            <el-table-column width="80" prop="create_user_name" align="left" label="申请人"/>
                            <el-table-column width="140" align="left" label="申请时间">
                              <template slot-scope="scope">
                                <span>{{ parseTime(scope.row.create_time) }}</span>
                              </template>
                            </el-table-column>
                            <el-table-column width="80" prop="apply_status" align="left" label="预付状态"/>
                            <el-table-column width="60" align="left" label="币种">
                              <template slot-scope="scope">
                                <span>{{ scope.row.currency_code }}</span>
                              </template>
                            </el-table-column>
                            <el-table-column width="100" align="right" label="申请预付金额">
                              <template slot-scope="scope">
                                <span>{{ number_format(scope.row.apply_amount) }}</span>
                              </template>
                            </el-table-column>
                            <el-table-column width="100" align="right" label="已支付金额">
                              <template slot-scope="scope">
                                <span>{{ number_format(scope.row.pay_amount) }}</span>
                              </template>
                            </el-table-column>
                            <el-table-column width="100" align="left" label="期望预付时间">
                              <template slot-scope="scope">
                                <span>{{ parseTime(scope.row.expected_prepayment_time,"{y}-{m}-{d}") }}</span>
                              </template>
                            </el-table-column>
                          </el-table>
                          <span slot="reference" class="cp no-padding">{{ number_format(scope.row.applied_goods_pre_pay_amount) }}</span>
                        </el-popover>
                      </template>
                    </el-table-column>
                    <el-table-column prop="apply_amount" align="right">
                      <template slot="header" slot-scope="scope">
                        <span v-if="flag < 3" class="addcolor">*</span>
                        <span>本次申请金额</span>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="flag == 3">{{ number_format(scope.row.apply_amount) }}</span>
                        <el-form-item v-else ref="apply_amount" :prop="'detail_list.'+scope.$index + '.apply_amount'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-input-number v-trim :precision="2" :min="0" v-model="scope.row.apply_amount" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleAmountChange($event,scope.row)"/>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag ==3 " label="已付金额" prop="pay_amount" align="right">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.pay_amount) }}</span>
                      </template>
                    </el-table-column>
                  </el-table>
                  <div class="amount_footer color7f">
                    <div v-if="flag==3">
                      <p>
                        <span>申请预付总金额</span>
                        <span :class="[isLongAmount ? 'min_130':'min_90']" class="orangeColor fz-ll">{{ number_format(apply_amount_total) || 0 }}</span>
                        <span>{{ formdata.currency_code }}</span>
                        <span v-if="formdata.currency_code !== standard_currency">
                          <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(apply_amount_total*formdata.exchange_rate) || 0 }}</span>
                          <span class="fz-s">{{ standard_currency }}</span>
                        </span>
                      </p>
                      <p>
                        <span>已付未核销金额</span>
                        <span :class="[isLongAmount ? 'min_130':'min_90']" class="orangeColor fz-ll">{{ number_format(formdata.un_verification_amount) || 0 }}</span>
                        <span>{{ formdata.currency_code }}</span>
                        <span v-if="formdata.currency_code !== standard_currency">
                          <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(formdata.un_verification_amount*formdata.exchange_rate) || 0 }}</span>
                          <span class="fz-s">{{ standard_currency }}</span>
                        </span>
                      </p>
                    </div>
                    <div v-else>
                      <p>
                        <span>申请预付总金额</span>
                        <span class="orangeColor fz-ll mg_0_5">{{ number_format(apply_amount_total) || 0.00 }}</span><span>{{ formdata.currency_code }} </span>
                      </p>
                      <p v-if="formdata.currency_code !== standard_currency" class="mg_0_10">
                        <span class="mg_0_5">{{ number_format(apply_amount_total*formdata.exchange_rate) || 0.00 }}</span><span class="fz-s"> {{ standard_currency }}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </el-form>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId && !(/YF/g.test(detailId))"
                :id="detailId"
                :active_status="formdata.request_status"
                :log-type="'purchase_prepayment_application_tbl'"
                :is-custom="false"
                :modular_key="modular_key"
                :log-detail-type="'purchase_prepayment_related_tbl'"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="approveActiveName"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                :doc-model="docModel"
                @spBtnOprFunc="spBtnOprFunc" >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
        <!-- 引用采购单 -->
        <Recombination ref="Recombination" :icon-flag="false" top="2vh" width="1200" height="620" title="选择采购单">
          <div slot="body">
            <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
              <QuotePurchaseList ref="quotePurchaseList" :query="query" :company-field="companyField" ref-type="refPurchaseDetaiForPrepaymentOrder" @getGoodsData="getGoodsData" @handleCloseThat="handleCloseThat" />
            </transition>
          </div>
        </Recombination>
        <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
      </div>
    </div>
  </div>
</template>

<script>
import Api from '@/api/purchaseSettlement/purchasePrepaymentOrder'
import { CheckUserPower, ViewLog, SendBack } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import { number_format, parseTime, addClac, deepClone } from '@/utils/index'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import { getWarehouseList, getCurrencyRateByCode, getBaseData, getCreatePaymentOrgList } from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import QuotePurchaseList from '../QuotePurchaseList'
import Recombination from '@/components/Recombination'
import '@/styles/purchaseSettlement/index.scss'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import { mapGetters } from 'vuex'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import FlowDetailList from './flowDetailList'

export default {
  name: 'PurchasePrepaymentDetail',
  directives: { waves },
  components: { UploadFile, SupplierTemplate, QuotePurchaseList, Recombination, ApproveBtnGroup, Approvedepartment, DetailMultiTabsContainer, DetailPreNextBtn, FlowDetailList },
  data() {
    return {
      tableKey2: 1,
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看
      backUrl: this.$route.query.backUrl,
      detailId: this.$route.query.id,
      ref_head_id: this.$route.query.ref_head_id,
      formdata: {
        detail_list: [],
        deleted_id: []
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
      warehouseList: [],
      rules: {
        expected_prepayment_time: [{ required: true, message: '请选择期望预付时间', trigger: 'change' }],
        exchange_rate: [{ required: true, message: '请填写汇率', trigger: 'blur' }]
      },
      syncDataLoading: false,
      apply_amount_total: 0.00, // 申请预付总金额
      multipleSelection: [],
      query: {},
      apiGetList: [
        'GetPurchaseOrderDetailByIdForCreatePrepayment',
        'GetPurchasePrepaymentDetailById'
      ],
      approveList: [
        'ApprovalPurchasePrepayment',
        'OverrulePurchasePrepayment'
      ],
      queryData: {},
      detailLoading: false,
      pushLoading: false,
      downFlag: false,
      gridData: [],
      delDetailList: [], // 存储删除list
      approveData: {},
      revokeLoading: false, // 撤销load
      companyField: 'company_nc_org_no',
      isShowSpModal: false,
      modular_key: 'pre_payment_review', // 业务模块
      approveActiveName: 'approveAndComment',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      standard_currency: '', // 本位币种
      isSaveAndAduit: false,
      approvePermissionData: {},
      activeName: 'prepaymentDetailList',
      docModel: 'PurchasePrePay'
    }
  },
  computed: {
    isLongAmount() {
      return parseInt(this.apply_amount_total).toString().length > 5
    },
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    ...mapGetters([
      'jjflowModalIsShow'
    ])
  },
  created() {
    this.getInfo()
    this.getDetail(this.detailId, 0)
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
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      getCreatePaymentOrgList({ code_type: 'paid_account' }).then((data) => {
        this.companyList = data
      })
      getBaseData().then((data) => {
        this.baseInfo = data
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
    async getDetail(id, offset = 0) {
      let listQuery = { id, offset }
      if (this.flag == 1) {
        listQuery = Object.assign({}, JSON.parse(localStorage.getItem(this.$route.name)))
      } else if (this.flag == 3 && /YF/g.test(this.detailId)) {
        listQuery = {
          order_no: this.detailId,
          order_type: 'YF',
          ref_head_id: this.ref_head_id
        }
      }
      this.loading = true
      Api[this.apiGetList[this.flag == 1 ? 0 : 1]](listQuery).then(async res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const content = res.data.res_content
          const info = res.data.res_content.info
          if (this.flag == 3 && this.detailId != info.id) this.editRoute(info.id)
          this.btnNext = content.enable_forward
          this.btnPrev = content.enable_backforward
          if (info) {
            this.detailId = info.id
            !info.file_list ? info.file_list = [] : ''
            info.request_no === '' || !info.request_no ? info.request_no = '待生成' : ''
            info.expected_prepayment_time = this.parseTime(info.expected_prepayment_time, '{y}-{m}-{d}') // 时间格式化
            this.flag == 2 ? this.originDetailList = [...info.detail_list] : ''
            this.$set(this, 'formdata', info)
            this.getCreatePaymentOrg()
          }
          if (this.flag == 3) this.checkUserPermission()
          if (this.flag != 1) this.addViewLog() // 记录查阅日志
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
    getDetailList(commission_account_no) {
      this.detailLoading = true
      Api.GetPurchasePrepaymentDetailListByOriNo({ commission_account_no: commission_account_no,
        current_request_no: this.formdata.request_no }).then(res => {
        this.detailLoading = false
        if (res.data.res_status_code === '0') {
          this.gridData = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleDownload() {
      this.downFlag = true
      Api.ExportPrepayOrder({ id: this.detailId }).then((res) => {
        this.downFlag = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 作废
    handleNullify() {
      Api.NullifyPurchasePrepayment({ id: this.detailId }).then(res => {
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
    handleSetPrepaymentCredit() {
      this.$confirm(`将${this.formdata.request_no}已付未核销金额 ${number_format(this.formdata.un_verification_amount)} ${this.formdata.currency_code}</br>转入Credit Note`, '余额转Credit Note?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        dangerouslyUseHTMLString: true,
        customClass: 'confirmCls',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.SetPrepaymentCredit({
              id: this.detailId
            }).then(res => {
              done()
              if (res.data.res_status_code === '0') {
                this.getDetail(this.detailId, 0)
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },
    // 获取审批权限
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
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
    // 审批操作 (同意/驳回/退回)
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      spType === '100' ? this.sendBack() : this.approveOpr(spType === '99' ? '审核' : '驳回')
    },
    approveOpr(typeName) {
      Api[this.approveList[typeName === '审核' ? 0 : 1]]({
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
    // 撤销审批
    handleRevoke() {
      this.revokeLoading = true
      Api.RevokePurchasePrepayment({ id: this.detailId, modular_key: this.modular_key }).then(res => {
        this.revokeLoading = false
        if (res.data.res_status_code === '0') {
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 引用采购单
     * @param {*}
     * @return {*}
     */
    referenceDocuments() {
      this.query.request_no = this.formdata.request_no
      this.query.provider_name = this.formdata.provider_name
      this.query.company_nc_org_no = this.formdata.prepay_nc_org_no
      this.query.currency_code = this.formdata.currency_code
      const detailList = this.formdata.detail_list.map((item) => { return item.commission_account_no })
      const delList = []
      this.delDetailList.forEach((item, index) => {
        if (detailList.indexOf(item) < 0) {
          delList.push(item)
        }
      })
      this.query.purchase_nos = detailList.join(',')
      this.query.deleted_purchase_nos = delList.join(',')
      this.$refs.Recombination.handleOpenDialog()
      this.$nextTick(() => {
        this.$refs.quotePurchaseList.open()
      })
    },
    getFileList(Ids) {
      Api[this.apiGetList[0]]({ ids: Ids }).then(res => {
        if (res.data.res_status_code === '0') {
          const info = res.data.res_content.info
          info.file_list ? this.$set(this.formdata, 'file_list', this.formdata.file_list.concat(info.file_list)) : ''
        }
      })
    },
    // 引用子组件传过来的值
    getGoodsData(citeList) {
      const ids = citeList.map(element => { return element.id }).join(',')
      this.getFileList(ids)
      // 引用采购单后需要转换字段
      if (citeList && citeList.length > 0) {
        citeList.forEach(Element => {
          Element['commission_account_no'] = Element.purchase_no // 源单单号对应的是采购单号
          Element['commission_purchase_no'] = Element.wdt_purchase_no // 相关单号对应的是旺店通单号
          Element['apply_amount'] = Element.unused_goods_pre_pay_amount // 相关单号对应的是旺店通单号
          Element.id = 0 // 默认id为0，代表新增
        })
        const cpData = [...this.formdata.detail_list, ...citeList]
        this.$set(this.formdata, 'detail_list', cpData)
      }
    },
    // 关闭弹框
    handleCloseThat() {
      this.$refs.Recombination.handleClose()
    },
    // 更新路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      let link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      if (this.ref_head_id) {
        const headIdStr = '&ref_head_id=' + this.ref_head_id
        link = link.replace(headIdStr, '')
      }
      if (this.backUrl) {
        route.query = {
          backUrl: this.backUrl,
          flag: this.flag,
          id: Id,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      } else {
        route.query = {
          flag: this.flag,
          id: Id,
          t: this.$route.query.t
        }
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },

    // 编辑
    toEdit() {
      this.$router.push({
        name: 'editPurchasePrepayment',
        query: {
          backUrl: this.backUrl,
          flag: 2,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    toCreatePayOrder() {
      localStorage.setItem('createPaymentOrder', JSON.stringify({ ids: this.detailId, payment_type: 2 }))
      this.$router.push({
        name: 'createPaymentOrder',
        query: {
          flag: 1, // 1 新增 2 修改 3 查看
          isClearStorage: 'true' // 清空localStorage
        }
      })
    },
    // 提交审批
    handleAudit() {
      this.pushLoading = true
      Api.SubmitPurchasePrepayment({
        id: this.formdata.id,
        modular_key: this.modular_key,
        department_id: this.formdata.department_id
      })
        .then(response => {
          if (response.data.res_status_code === '0') {
            this.pushLoading = false
            this.$message({
              type: 'success',
              message: '操作成功'
            })
            this.closeCurrentPage()
          } else {
            this.pushLoading = false
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .catch(() => {
          this.pushLoading = false
        })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.purchase_prepay_apply_status &&
        this.baseInfo.purchase_prepay_apply_status.forEach(element => {
          if (element.value === row.apply_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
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
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.commission_account_no === item.commission_account_no) {
                this.delDetailList.push(item.commission_account_no)
                this.delDetailList = [...new Set(this.delDetailList)]
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'detail_list', list)
        })
    },
    savePurchasePrepayment(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          if (type == 2) {
            this.handleAuditChooseDep()
            this.isSaveAndAduit = true
          } else {
            this.saveSumbit(1)
          }
        }
      })
    },
    handleAuditChooseDep() {
      this.$refs.approvedepartment.getDepartmentList()
    },
    DepIdFunc(data) {
      this.$set(this.formdata, 'department_id', data)
      this.isSaveAndAduit ? this.saveSumbit(2) : this.handleAudit()
    },
    saveSumbit(type) {
      const formdata = Object.assign({}, this.formdata)
      let isCanApply = true
      if (formdata.detail_list.length < 1) {
        return this.$message({
          type: 'warning',
          message: '请至少选择保存一条明细数据'
        })
      } else {
        formdata.detail_list.forEach(element => {
          if (element.apply_amount === 0) {
            isCanApply = false
          }
        })
      }
      if (!isCanApply) {
        return this.$message({
          type: 'warning',
          message: '本次申请金额不能为0'
        })
      }
      const delete_detail_list = []
      // 编辑时如果删除明细数据，传删除id列表
      if (this.flag == 2) {
        const idList = formdata.detail_list.map((item) => {
          return item.id
        })
        // 当前id存在在原有list里，但不在现在list里,即是被删除的数据
        this.originDetailList.forEach(element => {
          if (idList.indexOf(element.id) < 0) {
            delete_detail_list.push(element.id)
          }
        })
        formdata.deleted_id = delete_detail_list
      }
      if (type == 2) {
        formdata.is_submit_approval = 1
        this.saveAuditLoading = true
      } else {
        formdata.is_submit_approval = 0
        this.saveLoading = true
      }

      formdata.detail_list.forEach((item) => { item.discount = item.discount / 100 })
      Api.SavePurchasePrepayment(formdata).then(res => {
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
    // 校验本次申请金额
    handleAmountChange(val, item) {
      // 本次申请金额 不得大于源单预付金额 - 已申请预付金额,不可以为小于等于0
      if (val <= 0 || val > item.goods_pre_pay_amount - item.applied_goods_pre_pay_amount) {
        this.$set(item, 'apply_amount', undefined)
      }
      const newArr = this.formdata.detail_list.splice(0, this.formdata.detail_list.length)
      this.$set(this.formdata, 'detail_list', [])
      this.$set(this.formdata, 'detail_list', newArr)
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flag < 3 && column.property === 'apply_amount') {
        return 'inputCell'
      }
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },
    // 更新汇率
    changeRate() {
      getCurrencyRateByCode({ currency_code: this.formdata.currency_code }).then((data) => {
        this.$set(this.formdata, 'exchange_rate', data)
      })
    },
    // 根据公司编码获取本位币
    getCreatePaymentOrg() {
      this.companyList && this.companyList.forEach(el => {
        if (el.org_code === this.formdata.prepay_nc_org_no) {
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
      values['total_amount'] = data.map(item => Number(item['total_amount']))
      values['goods_pre_pay_amount'] = data.map(item => Number(item['goods_pre_pay_amount']))
      values['applied_goods_pre_pay_amount'] = data.map(item => Number(item['applied_goods_pre_pay_amount']))
      values['apply_amount'] = data.map(item => Number(item['apply_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'total_amount':
            sums[index] = this.sum(values['total_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'goods_pre_pay_amount':
            sums[index] = this.sum(values['goods_pre_pay_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'applied_goods_pre_pay_amount':
            sums[index] = this.sum(values['applied_goods_pre_pay_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'apply_amount':
            sums[index] = this.sum(values['apply_amount'])
            sums[index] = this.number_format(sums[index])
            this.$set(this, 'apply_amount_total', this.sum(values['apply_amount']))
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
    }
  }
}
</script>

