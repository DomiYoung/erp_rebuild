
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <el-button
                  v-waves
                  v-if="flag<3"
                  :loading="saveLoading"
                  size="mini"
                  class="primary-btn"
                  type="primary"
                  @click="saveCreditNoteOrder(1)">保存</el-button>
                <el-button
                  v-waves
                  v-if="flag<3"
                  :loading="saveAuditLoading"
                  size="mini"
                  class="primary-btn"
                  type="primary"
                  @click="saveCreditNoteOrder(2)">保存并提交审批</el-button>
                <el-button
                  v-if="flag<3"
                  type="default"
                  class="hasIcon-btn color333"
                  icon="el-icon-close"
                  @click="closeCurrentPage">取消</el-button>
                <span v-if="flag==3">
                  <el-button
                    v-waves
                    v-if="formdata.status_str=='0'"
                    class="hasIcon-btn color333"
                    size="mini"
                    type="default"
                    icon="el-icon-edit"
                    @click="toEdit">编辑</el-button>
                  <el-button
                    v-waves
                    v-if="formdata.status_str=='0'"
                    :loading="pushLoading"
                    class="primary-btn hasIcon-btn"
                    size="mini"
                    type="primary"
                    @click="handleAuditChooseDep()">提交审批</el-button>
                  <el-button
                    v-waves
                    v-if="approvePermissionData.is_revoke && formdata.status_str==10 "
                    :loading="revokeLoading"
                    class="hasIcon-btn color333"
                    size="mini"
                    type="default"
                    @click="creditNoteApproval('reback')">撤销审批</el-button>
                </span>
                <tag v-if="flag==3 && formdata.status_str!=='0'" :is-text="true" :scene="changeType(formdata)[1]">
                  {{ changeType(formdata)[0] }}</tag>
              </el-col>
              <el-col :span="8" class="el-dropdown-container flex_center_center">
                <el-dropdown v-if="flag>1 && formdata.status_str=='0'" trigger="click" placement="bottom-start">
                  <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item icon="el-icon-close" @click.native="handleNullify">作废</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
              <el-col v-if="flag == 3" :span="8" class="flex_end_center pd0_5">
                <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                <ApproveBtnGroup :is-show-btn="approvePermissionData.is_reciew" @spBtnOprFunc="spBtnOprFunc" />
                <DetailPreNextBtn
                  v-if="flag==3"
                  :btn-prev="btnPrev"
                  :btn-next="btnNext"
                  :cannot-tab-change="loading || jjflowModalIsShow"
                  @handleArrowDown="handleArrowDown"
                  @handleArrowUp="handleArrowUp" />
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
                      <el-form-item label="信用票号码" prop="credit_note_no ">
                        <el-input v-trim v-model="formdata.credit_note_no" disabled clearable placeholder="请输入信用票号码" />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="单据状态" prop="status_str">
                        <el-select
                          v-trim
                          ref="shopselect"
                          v-model="formdata.status_str"
                          disabled
                          filterable
                          style="width:100%;"
                          placeholder="请选择单据状态">
                          <el-option
                            v-for="item in baseInfo.provider_credit_status"
                            :key="item.value + item.name"
                            :label="item.name"
                            :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="供应商简称" prop="provider_id">
                        <SupplierTemplate
                          :logistics-id-prop.sync ="formdata.provider_id"
                          :distinguish="2"
                          :logistics-name-prop.sync="formdata.provider_name"
                          :disabled="flag == 3"
                          :ten-data-flag="false" />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="公司主体" prop="org_code">
                        <el-select v-trim v-model="formdata.org_code " :disabled="flag == 3" class="filter-item w100" clearable placeholder="选择公司主体">
                          <el-option
                            v-for="item in companyList"
                            :key="item.org_code + item.org_short_name"
                            :label="item.org_short_name"
                            :value="item.org_code"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="币种" prop="currency_code">
                        <el-select
                          v-trim
                          v-model="formdata.currency_code"
                          :disabled="flag == 3"
                          class="filter-item w100"
                          clearable
                          placeholder="请选择">
                          <el-option
                            v-for="item in baseInfo.currency"
                            :key="item.value + item.name"
                            :label="item.name"
                            :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="单据日期" prop="bill_date">
                        <el-date-picker
                          v-trim
                          :disabled="flag == 3"
                          v-model="formdata.bill_date "
                          type="date"
                          placeholder="请选择单据日期"
                          class="filter-item w100"
                          clearable
                          value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="到期日期" prop="due_date ">
                        <el-date-picker
                          v-trim
                          :disabled="flag == 3"
                          v-model="formdata.due_date "
                          type="date"
                          placeholder="请选择到期日期"
                          class="filter-item w100"
                          clearable
                          value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="12">
                      <el-form-item label="备注" prop="remark">
                        <el-input
                          v-trim
                          v-model="formdata.remark"
                          :disabled="flag == 3"
                          placeholder="请填写备注"
                          clearable
                          class="filter-item w100" />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="供应商参考号" prop="provider_ref_no">
                        <el-input
                          v-trim
                          v-model="formdata.provider_ref_no"
                          :disabled="flag==3"
                          placeholder="请填写供应商参考号"
                          clearable
                          class="filter-item w100" />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="18">
                      <el-form-item label="附件" prop="img_urls">
                        <UploadFile
                          id="logo2"
                          :version="2"
                          :is-allow="flag < 3"
                          :files="formdata.file_list"
                          :max-files="9999"
                          :disabled="flag == 3"
                          class="uploadClas"
                          @changeFileList="uploadFile"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row v-if="flag<3 " class="mg_bom_10">
                    <!-- 查看状态 以及 完善状态时不可修改 -->
                    <el-row>
                      <el-col :span="14">
                        <el-button
                          v-waves
                          :disabled="multipleSelection.length == 0"
                          class="filter-item"
                          round
                          type="default"
                          icon="el-icon-close"
                          @click="handleBatchDel">删除
                          <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                        </el-button>
                      </el-col>
                      <el-col :span="10" class="text-right">
                        <el-button
                          v-waves
                          class="filter-item hasIcon-btn"
                          round
                          type="default"
                          icon="el-icon-plus"
                          @click="referenceDocuments()">引用采购退货单</el-button>
                      </el-col>
                    </el-row>
                  </el-row>
                </el-row>
                <el-tabs v-trim v-if="flag==3" v-model="activeName">
                  <el-tab-pane label="单据详情" name="credit_detail"/>
                  <el-tab-pane label="使用流水" name="DocumentType">
                    <UseRunningWater ref="headerChildWater" :credit_used_list="formdata.credit_used_list"/>
                  </el-tab-pane>
                </el-tabs>
                <!-- 新建或编辑时表数-->
                <el-table
                  v-loading="listLoading"
                  v-if="activeName=='credit_detail'"
                  id="goodDetail"
                  ref="table1"
                  :key="999"
                  :data="formdata.credit_detail_list"
                  :summary-method="getSummary"
                  :class="flag==3?'tableStyle2':'tableStyle3'"
                  :cell-class-name="cellClassName"
                  border
                  fit
                  stripe
                  highlight-current-row
                  show-summary
                  header-cell-class-name="headerstyle2"
                  @selection-change="handleSelectionChange">
                  <el-table-column
                    v-if="flag < 3"
                    :selectable="selectStatusInit"
                    label=" "
                    align="center"
                    width="50"
                    type="selection"/>
                  <el-table-column label="  " align="center" width="40" prop="index" type="index"/>
                  <el-table-column :sortable="flag==3" label="事项类型" prop="matter_type_name" align="left" width="150">
                    <template slot-scope="scope">
                      <el-select
                        v-trim
                        v-if="!scope.row.matter_type_name"
                        v-model="scope.row.matter_type"
                        style="width:100%;"
                        clearable
                        filterable
                        placeholder="请选择类型"
                        @change="handleReceiptChange(scope.row,scope.$index)">
                        <el-option
                          v-for="item in credit_matter_type"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"/>
                      </el-select>
                      <span v-else>{{ scope.row.matter_type_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column prop="matter" align="left">
                    <template slot="header" slot-scope="scope">
                      <span v-if="flag < 3" class="addcolor">*</span>
                      <span>事项</span>
                    </template>
                    <template slot-scope="scope">
                      <el-form-item v-if="flag < 3 && scope.$index!==formdata.credit_detail_list.length -1 " ref="matter" :prop="'credit_detail_list.'+scope.$index + '.matter'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                        <el-input v-trim v-model="scope.row.matter"/>
                      </el-form-item>
                      <span v-else>{{ scope.row.matter }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :sortable="flag==3" label="源单单号" prop="source_order_no" align="left" width="150">
                    <template slot-scope="scope">
                      <el-input
                        v-trim
                        v-if="flag < 3 && scope.$index!==formdata.credit_detail_list.length -1 && scope.row.matter_type !== 0"
                        v-model="scope.row.source_order_no"/>
                      <span v-else>{{ scope.row.source_order_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :sortable="flag==3" label="数量" prop="amount" align="right" width="100">
                    <template slot-scope="scope">
                      <el-input-number
                        v-if="flag < 3 && scope.$index!==formdata.credit_detail_list.length -1 && scope.row.matter_type !== 0"
                        :controls="false"
                        v-model="scope.row.amount"
                        :precision="0"
                        size="mini"
                        class="text-right w100"
                        @change="handleReconciliationNumber(scope.row)"/>
                      <span v-else>{{ number_format(scope.row.amount,0) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="单价" prop="tax_price" align="right" width="130">
                    <template slot-scope="scope">
                      <el-input-number
                        v-trim
                        v-if="flag < 3 && scope.$index!==formdata.credit_detail_list.length -1 && scope.row.matter_type !== 0"
                        :precision="6"
                        :min="0"
                        :controls="false"
                        v-model="scope.row.tax_price"
                        class="text-right w100"
                        size="mini"
                        @change="handlePricechange(scope.row)"/>
                      <span v-else>{{ number_format(scope.row.tax_price,6) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :sortable="flag==3" label="原币金额" prop="tax_money" align="right" width="130">
                    <template slot-scope="scope">
                      <el-input-number
                        v-trim
                        v-if="flag < 3 && scope.$index!==formdata.credit_detail_list.length -1 && scope.row.matter_type !== 0"
                        :controls="false"
                        :precision="2"
                        v-model="scope.row.tax_money"
                        size="mini"
                        class="text-right w100"
                        @focus="focus($event)"
                        @change="handlePaychange(scope.row)"/>
                      <span v-else>{{ number_format(scope.row.tax_money) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
                <!-- 表格底部金额模块 -->
                <div v-if="activeName == 'credit_detail' && flag==3" class="amount_footer color7f">
                  <p>
                    <span>{{ flag == 3?'总金额':'订单含税金额' }}</span>
                    <span :class="[isLongAmount ? 'min_130':'min_90']"><span
                      class="orangeColor fz-ll">{{ number_format(oversea_amount_total) || 0 }}</span></span>
                    <span>{{ formdata.currency_code }}</span>
                  </p>
                  <div v-if="flag==3">
                    <div v-if="formdata.credit_used_list.length > 0">
                      <div class="amount_line"></div>
                      <p v-for="(item,index) in formdata.credit_used_list" :key="index">
                        <el-popover placement="left-end" title="付款核销信息" width="300" trigger="hover">
                          <div class="tips-content">
                            <el-row :gutter="10" type="flex">
                              <el-col :span="7" class="text-right">金额:</el-col>
                              <el-col :span="17">{{ item.amount }}</el-col>
                            </el-row>
                            <el-row :gutter="10">
                              <el-col :span="7" class="text-right">付款单号:</el-col>
                              <el-col :span="17">{{ item.payment_no }}</el-col>
                            </el-row>
                            <el-row :gutter="10">
                              <el-col :span="7" class="text-right">付款日期:</el-col>
                              <el-col :span="17">{{ parseTime(item.create_time,"{y}-{m}-{d}") }}</el-col>
                            </el-row>
                            <el-row :gutter="10">
                              <el-col :span="7" class="text-right">付款备注:</el-col>
                              <el-col :span="17">{{ item.remark }}</el-col>
                            </el-row>
                          </div>
                          <i slot="reference" class="el-icon-info cp"></i>
                        </el-popover>
                        <span>{{ item.src_order_no }}</span>
                        <span>已付于 {{ parseTime(item.create_time,"{y}-{m}-{d}") }}</span>
                        <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(item.amount) || 0 }}</span>
                        <span>{{ formdata.currency_code }}</span>
                      </p>
                    </div>
                    <div class="amount_line"></div>
                    <p>
                      <span>剩余金额</span>
                      <span :class="[isLongAmount ? 'min_130':'min_90']">
                        <span class="orangeColor fz-ll">{{ number_format( residualAmount) || 0 }}</span>
                      </span>
                      <span>{{ formdata.currency_code }}</span>
                    </p>
                  </div>
                </div>
              </el-form>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId && !(/CR/g.test(detailId))"
                :id="detailId"
                :active_status="formdata.order_status"
                :log-type="'provider_credit_tbl'"
                :modular_key="modular_key"
                :log-detail-type="'provider_credit_detail_tbl'"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="approveActiveName"
                @spBtnOprFunc="spBtnOprFunc" >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <!-- 引用采购单 -->
      <Recombination ref="Recombination" :icon-flag="false" top="2vh" width="1200" height="620" title="选择采购退货单">
        <div slot="body">
          <!-- <PurchaseReturn ref="purchaseListchild" :query="query" @getGoodsData="getGoodsData"
            @handleCloseThat="handleCloseThat" /> -->
          <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
            <QuotePurchaseList ref="quotePurchaseList" :invoice_order_deteail_list="formdata.invoice_order_deteail_list" :query="query" ref-type="refPurchaseRefundOrderList" company-field="company_no" @getGoodsData="getGoodsData" @handleCloseThat="handleCloseThat" />
          </transition>
        </div>
      </Recombination>
      <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
    </div>
  </div>
</template>

<script>
import '@/styles/purchaseSettlement/index.scss'
import Api from '@/api/purchaseSettlement/creditNoteInfo'
import { CheckUserPower } from '@/api/common'
import UseRunningWater from './UseRunningWater' // 单据类型
import UploadFile from '@/components/UploadFile'
import { deepClone, number_format, parseTime, addClac } from '@/utils/index'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import {
  getWarehouseList,
  getCreatePaymentOrgList,
  getBaseData
} from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import PurchaseReturn from './PurchaseReturn'
import Recombination from '@/components/Recombination'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import QuotePurchaseList from '@/views/purchaseSettlement/components/QuotePurchaseList'
import { mapGetters } from 'vuex'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'

export default {
  name: 'EditCreditNoteInfo',
  directives: { waves },
  components: {
    UploadFile,
    SupplierTemplate,
    PurchaseReturn,
    Recombination,
    ApproveBtnGroup,
    Approvedepartment,
    UseRunningWater,
    DetailMultiTabsContainer,
    QuotePurchaseList,
    DetailPreNextBtn
  },
  data() {
    var check_provider_id = (rule, value, callback) => {
      this.$nextTick(() => {
        if (!this.formdata.provider_id) {
          return callback(new Error('请选择供应商'))
        } else {
          this.$refs.ruleForm.clearValidate('provider_id')
          callback()
        }
      })
    }
    return {
      activeName: 'credit_detail', // tabs
      pushLoading: false,
      revokeLoading: false,
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看
      detailId: this.$route.query.id,
      ref_head_id: this.$route.query.ref_head_id,
      formdata: {
        credit_detail_list: [], // 信用票明细list
        credit_used_list: [], // 信用票使用流水详情,
        delete_detail_list: [], // 删除的信用票明细,
        img_list: [], // 新增图片的list
        detail_list: [],
        img_urls: ''
      },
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
        provider_id: [
          { required: true, validator: check_provider_id, trigger: 'change' }
        ],
        org_code: [
          { required: true, message: '请选择公司主体', trigger: 'change' }
        ],
        currency_code: [
          { required: true, message: '请选择币种', trigger: 'change' }
        ],
        bill_date: [
          {
            required: true,
            message: '请选择日期',
            trigger: ['change', 'blur']
          }
        ]
      },
      syncDataLoading: false,
      matters: 0.0,
      multipleSelection: [],
      query: {},
      backUrl: this.$route.query.backUrl,
      documentType: [], // 单据类型
      oversea_amount_total: 0, // 原币总金额
      residualAmount: 0, // 剩余总金额
      discounts: 0, // 折扣
      delDetailList: [], // 存储删除list
      delList: [], // 列表数组
      approveData: {},
      prepay_nc_org_id: '',
      originaCreditlist: [],
      credit_matter_type: [],
      spType: '',
      isShowSpModal: false,
      modular_key: 'po_credit_note_apply',
      approveActiveName: 'approveAndComment',
      isSaveAndAduit: false,
      isShowBtn: false,
      approvePermissionData: {}
    }
  },
  computed: {
    isLongAmount() {
      return parseInt(this.oversea_amount_total).toString().length > 5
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
    if (this.flag == 1) {
      this.$set(this.formdata, 'credit_note_no', '待生成')
      this.$set(this.formdata, 'status_str', '0')
      this.appendEditRow()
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
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      getCreatePaymentOrgList({ code_type: 'paid_account' }).then((data) => {
        this.companyList = data
      })
      getBaseData().then((data) => {
        this.baseInfo = data
        this.credit_matter_type = this.baseInfo.provider_credit_matter_type.filter(item => item.action_flag === '1') // 过滤采购退货单和预付申请单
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
    // 查询详情
    async getDetail(id, offset) {
      let listQuery = { id, offset }
      if (this.flag == 3 && /CR/g.test(this.detailId)) {
        listQuery = {
          order_no: this.detailId,
          order_type: 'CR',
          ref_head_id: this.ref_head_id
        }
      }
      this.loading = true
      Api.GetCreditNoteInfo(listQuery).then(async(res) => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          const info = res.data.res_content.info
          if (this.flag == 3) this.editRoute(info.id)
          this.detailId = info.id
          !info.file_list ? info.file_list = [] : ''
          info.credit_detail_list.forEach((element) => {
            if (element.matter_type == 0) element.matter_type_name = '采购退货'
          })
          this.$set(this, 'formdata', info)
          if (this.flag == 2) {
            this.appendEditRow()
            this.addUniqueValue()
            this.originaCreditlist = [...this.formdata.credit_detail_list]
          }
          if (this.flag == 3) this.checkUserPermission()
          this.btnNext = res.data.res_content.enable_forward
          this.btnPrev = res.data.res_content.enable_backforward
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 信用票审批   提交审批start,驳回refuse,撤销reback,同意agree
    creditNoteApproval(action) {
      if (action == 'start') var department_id = this.formdata.department_id
      const obj = {
        credit_id: this.formdata.id,
        action,
        department_id: department_id,
        remark: this.approveData.reason || '', // 原因
        modular_key: this.modular_key
      }
      Api.ApprovalCreditNote(obj).then((res) => {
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
      })
    },
    selectStatusInit(row, index) {
      if (index != this.formdata.credit_detail_list.length - 1) {
        return true
      }
    },
    // 作废
    handleNullify() {
      Api.DeletedCreditNote({ credit_id: this.formdata.id }).then((res) => {
        if (res.data.res_status_code == 0) {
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
    // 事项类型
    handleReceiptChange(item, index) {
      // 将事项类型循环 当code相等时name进行复制
      this.credit_matter_type.forEach((i, index) => {
        if (i.value == item.matter_type) {
          item.matter_type_name = i.name
        }
      })
      item.disabled = true
      const len = this.formdata.credit_detail_list.length - 1
      this.formdata.credit_detail_list.splice(len, 1, item)
      this.formdata.credit_detail_list.forEach((item, index) => {
        item.identificationType = 'disableType'
      })
      this.appendEditRow()
      this.addUniqueValue()
    },
    // 判断是否有审批权限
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
    // 审批操作 (同意/驳回)
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.spType = spType
      this.approveData = spBtnFormData
      this.creditNoteApproval(spType === '99' ? 'agree' : 'refuse')
    },
    changeType(row) {
      const returnVal = []
      // 单据状态
      if (this.baseInfo.provider_credit_status) {
        this.baseInfo.provider_credit_status.forEach((element) => {
          if (element.value === row.status_str) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      }
      return returnVal
    },
    // 单价
    handlePricechange(row) {
      this.$set(row, 'tax_money', row.amount * row.tax_price)
    },
    // 数量变化时 tax_money金额   amount数量  tax_price单价
    handleReconciliationNumber(row) {
      this.$set(row, 'tax_money', row.amount * row.tax_price)
    },
    handlePaychange(row) {
      this.$set(row, 'tax_price', row.tax_money / row.amount)
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        this.flag < 3 &&
        (column.property === 'matter' ||
          column.property === 'source_order_no' ||
          column.property === 'amount' ||
          column.property === 'tax_price' ||
          column.property === 'tax_money')
      ) {
        return 'inputCell'
      }
    },

    /**
     * @description: 引用采购单
     * @param {*}
     * @return {*}
     */
    referenceDocuments() {
      if (
        !this.formdata.org_code ||
        !this.formdata.provider_id ||
        !this.formdata.currency_code
      ) {
        return this.$message({
          type: 'warning',
          message: '请填写公司、供应商、币种'
        })
      }
      this.query.company_no = this.formdata.org_code // 公司编号
      this.query.provider_id = this.formdata.provider_id // 供应商id
      this.query.provider_name = this.formdata.provider_name // 供应商名称
      this.query.currency_code = this.formdata.currency_code // 币种
      this.query.refund_nos = this.formdata.credit_detail_list && this.formdata.credit_detail_list.filter((item) => {
        return item.refund_no && item.matter_type === '0'
      }).map((el) => el.refund_no).join(',')
      // 调用子组件方法,显示弹框
      this.$refs.Recombination.handleOpenDialog()
      this.$nextTick(() => {
        this.$refs.quotePurchaseList.open()
      })
    },
    // 引用子组件传过来的值
    getGoodsData(citeList) {
      // 引用采购单后需要转换字段
      const detailList = [...this.formdata.credit_detail_list]
      if (citeList && citeList.length > 0) {
        citeList.forEach((Element) => {
          // 对账数量
          Element['tax_money'] = Element.total_amount // 金额
          Element['matter_type'] = 0 // 将事件类型  默认处理为0
          Element['matter_type_name'] = '采购退货' // 将事件默认为采购退货
          Element['matter'] = Element.wdt_purchase_no // 事项默认引用列表的采购单号
          Element['source_order_no'] = Element.wdt_refund_no // 源单单号默认引用列表的退货单号
          Element['amount'] = 1 // 数量默认为1
          Element['tax_price'] = Element.tax_money // 数量为1时，单价=原币金额
          Element.id = 0 // 引用过来的id默认为0，代表新增
          detailList.splice(detailList.length - 1, 0, Element)
        })
      }
      this.$set(this.formdata, 'credit_detail_list', detailList)
      this.addUniqueValue()
    },
    // 关闭弹框
    handleCloseThat() {
      this.$refs.Recombination.handleClose()
    },
    // //详情翻页时替换路由地址
    editRoute(Id) {
      let link = '', linkStr = '', route = Object.assign({}, this.$route)
      linkStr = 'id=' + route.query.id,
      link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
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
        path: 'editCreditNoteInfo',
        query: {
          backUrl: this.backUrl,
          flag: 2, // 1 新增 2 修改 3 查看
          id: this.$route.query.id,
          parent_t: this.$route.query.parent_t,
          t: +new Date()
        }
      })
    },
    //   将列表数据添加唯一值  便于删除
    addUniqueValue() {
      this.formdata.credit_detail_list.forEach((item, index) => {
        item.$index = index
      })
    },
    // push空白行
    appendEditRow() {
      this.formdata.credit_detail_list.push({
        matter_type_name: '',
        amount: null,
        tax_price: null,
        tax_money: null
      })
    },
    // 删除明细行数据
    handleBatchDel() {
      if (this.multipleSelection.length <= 0) {
        return
      }
      const list = [...this.formdata.credit_detail_list]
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
          this.$set(this.formdata, 'credit_detail_list', list)
        })
        .catch((err) => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
          console.log(err)
        })
    },
    saveCreditNoteOrder(type) {
      setTimeout(() => {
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
      }, 300)
    },
    handleAuditChooseDep() {
      this.$refs.approvedepartment.getDepartmentList()
    },
    DepIdFunc(data) {
      this.$set(this.formdata, 'department_id', data)
      this.isSaveAndAduit ? this.saveSumbit(2) : this.creditNoteApproval('start')
    },
    //  保存
    saveSumbit(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          const formdata = deepClone(this.formdata)
          if (this.flag == '2') {
            // 编辑时如果删除明细数据，传删除id列表
            const idlist = formdata.credit_detail_list.map((item) => {
              return item.id
            })
            const delete_detail_list = []
            this.originaCreditlist.forEach((item, index) => {
              if (idlist.indexOf(item.id) == -1) {
                delete_detail_list.push(item.id)
              }
            })
            this.$set(formdata, 'delete_detail_list', delete_detail_list)
          }
          //  保存时候最后一条去除
          formdata.credit_detail_list.pop()
          if (formdata.credit_detail_list.length < 1) {
            return this.$message({
              type: 'warning',
              message: '请至少选择保存一条明细数据'
            })
          }
          if (type == 2) {
            formdata.is_submit_approval = 1
            this.saveAuditLoading = true
          } else {
            formdata.is_submit_approval = 0
            this.saveLoading = true
          }
          Api.CreditNoteEdit(formdata).then((res) => {
            this.saveLoading = false
            this.saveAuditLoading = false
            if (res.data.res_status_code == 0) {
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
        }
      })
    },
    // 获取剩余金额
    getResidualAmount() {
      let residualAmount = this.oversea_amount_total
      if (this.formdata.credit_used_list && this.formdata.credit_used_list.length > 0) {
        this.formdata.credit_used_list.forEach((element) => {
          residualAmount += element.amount
        })
      }
      this.$set(this, 'residualAmount', residualAmount)
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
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
      values['tax_money'] = data.map((item) => Number(item['tax_money']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'tax_money':
            sums[index] = this.sum(values['tax_money'])
            sums[index] = this.number_format(sums[index])
            this.$set(this, 'oversea_amount_total', this.sum(values['tax_money']))
            if (this.flag == 3) {
              this.getResidualAmount()
            }
            break
          default:
            break
        }
      })
      return sums
    },
    // 选中事件
    handleSelectionChange(val) {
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
