<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :span="16">
              <el-row type="flex" align="middle">
                <el-col :span="14">
                  <tag v-if="+type === 3" :scene="formdata.audit_style">
                    {{ formdata.audit_status }}
                  </tag>
                  <el-button
                    size="mini"
                    class="hasIcon-btn color333"
                    type="default"
                    icon="el-icon-back"
                    @click="closeCurrentPage">返回</el-button>
                  <el-button
                    v-waves
                    v-show="type === 3 && formdata.audit_value === '0'"
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    icon="el-icon-edit"
                    @click="toEdit">
                    编辑
                  </el-button>
                  <el-button
                    v-waves
                    v-show="type < 3&&formdata.audit_value==='0'"
                    :loading="saveLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="saveLoss(0)">
                    保存
                  </el-button>
                  <el-button
                    v-waves
                    v-show="type < 3&&formdata.audit_value==='0'"
                    :loading="pushLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="saveLoss(1)">
                    保存并提交审批
                  </el-button>
                  <el-button
                    v-waves
                    v-show="type === 3&&formdata.audit_value==='0'"
                    :loading="submitLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="onSubmitCheck()">
                    提交审批
                  </el-button>
                  <el-button
                    v-preventReClick
                    v-waves
                    v-if="type === 3&&approvePermissionData.is_revoke"
                    :loading="revokeLoading"
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    @click="handleRevoke"><svg-icon class-name="unredo" icon-class="unredo" />
                    <span>撤回</span>
                  </el-button>
                </el-col>
              </el-row>
            </el-col>
            <el-col :span="8" class="right-align-center">
              <ApproveBtnGroup
                v-if="approvePermissionData.is_reciew"
                :id="detailId"
                :is-show-btn="approvePermissionData.is_reciew"
                :modular_key="modular_key"
                :back-btn-disable="true"
                @spBtnOprFunc="spBtnOprFunc"
              />
            </el-col>
          </div>
        </el-row>

      </div>
      <div class="body">
        <el-card class="">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="border-right-container">
              <el-form
                ref="ruleForm"
                :model="formdata"
                :rules="rules"
                class="pd10"
                label-width="180px">
                <el-row :gutter="20" class="form-main-body-class">
                  <el-col :span="8">
                    <el-form-item label="对账单号" prop="statement_no" >
                      <el-input
                        v-model="formdata.statement_no"
                        placeholder="待生成"
                        class="border_trans"
                        disabled
                        clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="委外供应商" prop="provider_id">
                      <el-select
                        v-model="formdata.provider_id"
                        filterable
                        disabled
                        style="width:100%;"
                        placeholder="请选择委外供应商">
                        <el-option
                          v-for="(item) in provideList"
                          :key="item.provider_id"
                          :label="item.provider_name"
                          :value="item.provider_id" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="公司" prop="us_company">
                      <el-select
                        v-model="formdata.us_company"
                        filterable
                        disabled
                        style="width:100%;"
                        placeholder="请选择公司">
                        <el-option
                          v-for="(item) in orgList"
                          :key="item.id"
                          :label="item.org_name"
                          :value="item.id" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="本次结算金额" prop="this_time_pay_amount">
                      <el-input
                        v-model="formdata.this_time_pay_amount"
                        disabled
                        placeholder="请填写本次结算金额"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="审批状态" prop="audit_status">
                      <el-select
                        v-model="formdata.audit_status"
                        :disabled="true"
                        filterable
                        style="width:100%;"
                        placeholder="待生成">
                        <el-option
                          v-for="(item) in baseInfo.MapleStatementAuditStatus"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value + ''" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="结算日期" prop="settlement_date">
                      <el-date-picker
                        v-model="formdata.settlement_date"
                        :picker-options="pickerOptionsStart"
                        :disabled="+type===3"
                        type="date"
                        value-format="yyyy-MM-dd"
                        class="w100"
                        placeholder="选择结算日期" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="账期" prop="period">
                      <el-date-picker
                        v-model="formdata.period"
                        disabled
                        type="month"
                        value-format="yyyy-MM"
                        class="w100"
                        placeholder="选择账期" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item label="备注" prop="remark">
                      <el-input v-model="formdata.remark" :row="2" :disabled="+type===3" type="textarea" />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
              <el-tabs v-model="activeName">
                <el-tab-pane label="出库结算明细" name="outSettleDetail">
                  <div v-if="+type===3" style="margin: 8px;text-align:right">
                    <el-button :loading="exportFlag" @click="handleExport">导出</el-button>
                  </div>
                  <el-form
                    ref="outSettleForm"
                    :model="outSettleDetailFormData"
                    class="pd10"
                    label-width="180px">
                    <CommonTable
                      ref="table4"
                      :list-query="outSettleListQuery"
                      :total="outSettleTotal"
                      :is-show-list-pager="false"
                      :summary-method="summaryMethod3"
                      :list="outSettleDetailFormData.list"
                      :list-loading="outSettleDetailsListLoading"
                      :offset-y="160"
                      :cell-class-name="cellClassName2"
                      :field-conf="outSettleField_conf"
                      :table-class-name="tableClassName"
                      height="50vh"
                    >
                      <!-- 结算数量 -->
                      <template slot="this_time_settle_count" slot-scope="scope">
                        <span v-if="+type===3 ">{{ scope.row.this_time_settle_count }}</span>
                        <el-form-item
                          v-else
                          ref="this_time_settle_count"
                          :prop="'list.'+scope.index+'.this_time_settle_count'"
                          :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                          :show-message="false"
                          :label-width="'0'">
                          <el-input-number
                            v-trim
                            :precision="scope.row.material_category === '001'?0:2"
                            v-model="scope.row.this_time_settle_count"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            placeholder="请输入"
                            @focus="focus($event)"
                            @blur="editOutSettle($event, scope.row)"
                          />
                        </el-form-item>
                      </template>
                      <!-- 实际结算单价 -->
                      <template slot="price" slot-scope="scope">
                        <span v-if="+type===3 ">{{ amountFormatForTwo(scope.row.price) }}</span>
                        <el-form-item
                          v-else
                          ref="price"
                          :prop="'list.'+scope.index+'.price'"
                          :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                          :show-message="false"
                          :label-width="'0'">
                          <el-input-number
                            v-trim
                            :precision="2"
                            :min="0"
                            v-model="scope.row.price"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            placeholder="请输入"
                            @focus="focus($event)"
                            @blur="editOutSettle($event, scope.row, 'price')"
                          />
                        </el-form-item>
                      </template>
                      <!-- 结算单价(生产入库加工单价) -->
                      <template slot="process_price" slot-scope="scope">
                        <span>{{ amountFormatForTwo(scope.row.process_price) }}</span>
                      </template>
                      <!-- 结算金额 -->
                      <template slot="this_time_pay_amount" slot-scope="scope">
                        <span>{{ amountFormatForTwo(scope.row.this_time_pay_amount) }}</span>
                      </template>
                      <template slot="remark" slot-scope="scope">
                        <span v-if="+type===3 ">{{ scope.row.remark }}</span>
                        <el-form-item
                          v-else
                          ref="remark"
                          :prop="'list.'+scope.index+'.remark'"
                          :rules="[{ required: scope.row.price!==scope.row.process_price, message: '请输入', trigger: ['blur','change'] },]"
                          :show-message="false"
                          :label-width="'0'">
                          <el-input
                            v-trim
                            v-model="scope.row.remark"
                            class="text-left w100"
                            placeholder="请输入"
                            @blur="pushDataToDetail(formdata.update_statement_detail, scope.row)"
                          />
                        </el-form-item>
                      </template>
                    </CommonTable>
                  </el-form>
                </el-tab-pane>
                <el-tab-pane label="费用扣款明细" name="costDetail">
                  <div v-if="type!==3" style="margin: 8px;text-align:right">
                    <el-button :disabled="!wwFeeMultipleSelection.length" @click="handleDelWwFeeDetailList">删除
                      <span v-show="wwFeeMultipleSelection.length>0">({{ wwFeeMultipleSelection.length }})</span>
                    </el-button>
                    <el-button icon="el-icon-plus" @click="wwFeeReferenceDocuments">插入</el-button>
                  </div>
                  <el-form
                    ref="wwFeeDetailForm"
                    :model="wwFeeDetailFormData"
                    class="pd10"
                    label-width="180px">
                    <CommonTable
                      ref="table4"
                      :list-query="wwFeeListQuery"
                      :total="wwFeeTotal"
                      :is-show-list-pager="false"
                      :summary-method="summaryMethod2"
                      :list="wwFeeDetailFormData.list"
                      :list-loading="wwFeeDetailsListLoading"
                      :offset-y="160"
                      :selection="+type != 3"
                      :field-conf="wwFeeField_conf"
                      :cell-class-name="cellClassName"
                      :table-class-name="tableClassName"
                      :height="tableHeight"
                      @getSelectionData="wwFeeGetSelectionData"
                      @refresh="wwFeeGetDetail"
                    >
                      <template slot="amount" slot-scope="scope">
                        <span v-if="+type===3 ">{{ scope.row.amount }}</span>
                        <el-form-item
                          v-else
                          ref="amount"
                          :prop="'list.'+scope.index+'.amount'"
                          :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                          :show-message="false"
                          :label-width="'0'"
                        >
                          <el-input-number
                            v-trim
                            :precision="6"
                            :min="scope.row.total_amount>0?0:scope.row.usable_amount"
                            :max="scope.row.total_amount>0?scope.row.usable_amount:0"
                            v-model="scope.row.amount"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            placeholder="请输入"
                            @focus="focus($event)"
                            @blur="editWwFeeRow($event, scope.row)"
                          />
                        </el-form-item>
                      </template>
                    </CommonTable>
                  </el-form>
                </el-tab-pane>
              </el-tabs>
            </el-col >
            <el-col v-if="type == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5">
              <div class="left_border">
                <DetailMultiTabsContainer
                  v-if="detailId"
                  :id="detailId"
                  :need-show-tab-name="needShowTabName"
                  :back-btn-disable="true"
                  :doc-model="docModel"
                  :is-show-sp-btn="approvePermissionData.is_reciew"
                  :active-name="approveActiveName"
                  :modular_key="modular_key"
                  @spBtnOprFunc="spBtnOprFunc">
                  <template slot="tab_body"></template>
                </DetailMultiTabsContainer>
              </div>
            </el-col>
          </el-row>

        </el-card>
      </div>
    </div>
    <!-- 入库单 -->
    <Recombination
      ref="Recombination"
      :title="titleName"
      :icon-flag="false"
      top="2vh"
      width="1400"
      height="620"
    >
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight"
        >
          <WwStockInOrder
            v-if="dialogVisible"
            :id="detailId"
            :flag="type"
            :obj-data="detailData"
            :type="0"
            @getGoodsData="getGoodsData"
            @handleCloseThat="handleCloseThat"
          />
        </transition>
      </div>
    </Recombination>
    <!-- createNote -->
    <Recombination
      ref="wwFeeRecombination"
      :icon-flag="false"
      title="Credit Note"
      top="2vh"
      width="1200"
      height="620"
    >
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight"
        >
          <WwCreateNote
            v-if="wwFeeDialogVisible"
            :id="detailId"
            :flag="type"
            :obj-data="wwFeeDetailData"
            :type="0"
            @getGoodsData="wwGetGoodsData"
            @handleCloseThat="handleWwCloseThat"
          />
        </transition>
      </div>
    </Recombination>
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>

</template>

<script>
import { deepClone, number_format, amountFormatForTwo, amountFormatForSix, createUuid, addClac, exportBlob } from '@/utils/index'
import {
  GetStatementDetailByStatementId,
  GetStatemetDetailStockInData,
  GetCreditNoteList,
  MapleStatementSave,
  ApprovalPaymentRequest,
  RejectPaymentRequest
} from '@/api/finance'
import Apis from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'
import {
  GetBaseData,
  GetErpaOrgBaseList,
  CheckUserPower,
  SendBack
} from '@/api/common'
import {
  GetOutProvider
} from '@/api/baseInfo'
import waves from '@/directive/waves' // Waves directive
import Recombination from '@/components/Recombination'
import WwStockInOrder from './components/WwStockInOrder'
import WwCreateNote from './components/WwCreateNote'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import FormApis from '@/api/commonPage/commonForm.js'
import JJuxCommonTable from '@/components/JJuxCommonTable/JJuxCommonTable'

export default {
  name: 'BalanceStateMentDetail',
  components: {
    CommonTable,
    Recombination,
    WwStockInOrder,
    WwCreateNote,
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    Approvedepartment,
    JJuxCommonTable
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      feeAmountTotal: 0, // 费用扣款明细中结算金额汇总
      thisTimePayAmountTotal: 0, // 出库明细中结算金额汇总
      activeName: 'outSettleDetail',
      modular_key: 'maple_statement_jjflow', // 业务模块
      isShowSpModal: false,
      approveData: {},
      approveApi: [ApprovalPaymentRequest, RejectPaymentRequest],
      revokeLoading: false, // 撤销load
      detailId: this.$route.query.id,
      baseInfo: {},
      orgList: [],
      provideList: [],
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      formdata: {
        update_credit_note: [],
        update_statement_detail: [], // 委外入库结算明细详情修改的数据行汇总
        delete_statement_detail: [], // 委外入库结算明细详情删除的数据行对账单明细id汇总
        delete_credit_note: [], // 费用扣款明细删除id汇总
        delete_statement_detail_code: [], // 委外入库结算明细详情删除的数据行对账单明细uuidcode汇总
        delete_credit_note_code: [], // 费用扣款明细删除uuidcode汇总
        remark: '',
        settlement_date: [],
        provider_id: '',
        us_company: '',
        unpay_amount_GST: 0,
        should_pay_amount_GST: 0,
        already_pay_amount_GST: 0,
        this_time_pay_amount: 0
      },
      rules: {
        provider_id: [{
          required: true,
          message: '请选择委外供应商',
          trigger: 'change'
        }],
        us_company: [{
          required: true,
          message: '请选择公司',
          trigger: 'change'
        }],
        settlement_date: [{
          required: true,
          message: '请选择结算日期',
          trigger: 'change'
        }]
      },
      loading: false,
      saveLoading: false,
      listQuery: {
        page_size: 99999,
        page_no: 1
      },
      total1: 0,
      field_conf1: {},
      type: Number(this.$route.query.type), // 1 新增 2 修改 3 查看
      titleName: '', //
      detailData: {},
      dialogVisible: false,
      multipleSelection: [],
      wwStockInMultipleSelection: [], // 委外入库明细勾选的数据
      detailsListLoading: false,
      tableClassName: (+this.type === 3) ? 'tableStyle2' : 'tableStyle3',
      wwStockInDetailFormData: {
        list: []
      },
      outSettleDetailFormData: {
        list: []
      },
      outSettleListQuery: {
        page_size: 99999,
        page_no: 1
      },
      outSettleField_conf: {},
      outSettleDetailsListLoading: false,
      wwFeeMultipleSelection: [], //
      wwFeeDetailFormData: {
        list: []
      },
      wwFeeDetailsListLoading: false,
      wwFeeListQuery: {
        page_size: 99999,
        page_no: 1
      },
      wwFeeField_conf: {},
      wwFeeGap: 0, // 费用单初始明细结算金额汇总
      wwFeeTotal: 0,
      wwFeeDialogVisible: false,
      stock_in_detail_id_filter: [],
      credit_note_id_filter: [],
      docModel: 'MapleStatement',
      module: 'maple',
      needShowTabName: ['approveAndComment', 'reviewProcess'],
      approveActiveName: 'approveAndComment',
      approvePermissionData: {}, // 判断是否显示审批按钮
      pushLoading: false,
      outSettleTotal: 0,
      submitLoading: false,
      flowOperationData: {},
      isSaveAndAduit: false,
      FlowForm: {}, // 审批相关参数
      exportFlag: false //
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsSubmitAgainConfirm: () => this.isSubmitAgainConfirm,
      returnIsRefreshBackNode: () => this.isRefreshBackNode
    }
  },
  computed: {
    canEdit() {
      const canEdit = this.flag < 3 & this.formdata.status === '10'
      return canEdit
    },
    // 日期禁用
    // 开始时间不能小于今天
    pickerOptionsStart() {
      // const that = this
      return {
        disabledDate: time => {
          return time.getTime() < new Date().getTime()
        }
      }
    },
    pickerOptions() {
      const that = this
      return {
        disabledDate: time => {
          return time.getTime() < new Date(that.formdata.settlement_date).getTime() || time.getTime() < new Date().getTime()
        }
      }
    },
    tableHeight() {
      return +this.type !== 3 ? '42vh' : '50vh'
    }

  },
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    if (this.detailId) {
      this.getDetail()
      this.checkUserPermission()
    }
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
      }
    })
  },
  methods: {
    exportBlob,
    amountFormatForTwo,
    amountFormatForSix,
    number_format,
    addClac,
    /**
     * @description:  触发选择损耗类型选择框
     * @return {*}
     */
    changeMaterial() {
      this.$set(this.formdata, 'list_detail', [])
    },

    /**
       * @description: 获取下拉框数据
       * @param {*}
       * @return {*}
       */
    getInfo() {
      GetBaseData({
        codetypes: 'MapleStatementAuditStatus,MapleStatementPayStatus'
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
      GetErpaOrgBaseList().then(response => {
        if (response.data.res_status_code === '0') {
          this.orgList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetOutProvider({
        is_outsource: 1
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.provideList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    getDetail(id) {
      this.loading = true
      GetStatementDetailByStatementId({
        statement_id: this.detailId
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.loading = false
          const obj = deepClone(response.data.res_content)
          this.formdata = Object.assign(this.formdata, obj)
          this.$set(this.formdata, 'should_pay_amount_GST', amountFormatForTwo(obj.should_pay_amount_GST))
          this.$set(this.formdata, 'unpay_amount_GST', amountFormatForTwo(obj.unpay_amount_GST))
          this.$set(this.formdata, 'already_pay_amount_GST', amountFormatForTwo(obj.already_pay_amount_GST))
          this.thisTimePaycp = obj.this_time_pay_amount
          this.$set(this.formdata, 'this_time_pay_amount', amountFormatForTwo(obj.this_time_pay_amount))
          this.getOutSourcingStorageDetail()
          this.wwFeeGetDetail()
          this.getStatementDetailStockOutDataByStatemetnId()
          this.checkUserPermission()
          // 刷新审批流
          this.isRefreshJJflow = true
          this.$forceUpdate()
          this.$nextTick(() => {
            this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description:委外入库结算明细
     * @param {*}
     * @return {*}
     */
    getOutSourcingStorageDetail(data = {}) {
      const { tableListQuery = {}} = data
      this.detailsListLoading = true
      const params = {
        ...this.listQuery,
        statement_id: this.detailId,
        ...tableListQuery
      }
      GetStatemetDetailStockInData({
        ...params
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.detailsListLoading = false
          const { total_count, data_list, field_conf } = response.data.res_content
          this.$set(this.wwStockInDetailFormData, 'list', data_list)
          data_list.forEach(item => {
            item.stock_in_detail_id && this.stock_in_detail_id_filter.push(item.stock_in_detail_id)
            item['$uuidCode'] = createUuid(8, 16)
          })
          this.field_conf1 = field_conf
          this.total1 = total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const params = {
        DocModel: 'StatementDetailStockOut',
        queryName: 'GetStatementDetailStockOutDataByStatemetnId',
        'page_size': 9999,
        'page_no': 1,
        query: { statement_id: +this.detailId }
      }
      const paramsObj = {
        module: 'maple',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      }).finally(() => {
        this.exportFlag = false
      })
    },

    /**
     * @description: 费用扣款明细
     * @param {*}
     * @return {*}
     */
    wwFeeGetDetail(data = {}) {
      const { tableListQuery = {}} = data
      this.wwFeeDetailsListLoading = true
      const params = {
        ...this.wwFeeListQuery,
        statement_id: this.detailId,
        ...tableListQuery
      }
      GetCreditNoteList({
        ...params
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.wwFeeDetailsListLoading = false
          const { total_count, data_list, field_conf } = response.data.res_content
          this.$set(this.wwFeeDetailFormData, 'list', data_list.map(item => {
            item['origin_surplus_amount_cp'] = item['surplus_amount']
            item['amount_cp'] = item['amount']
            return item
          }))
          this.wwFeeGap = 0
          data_list.forEach(item => {
            item.credit_note_id && this.credit_note_id_filter.push(item.credit_note_id)
            item['$uuidCode'] = createUuid(8, 16)
            this.wwFeeGap += item['amount']
          })
          this.wwFeeField_conf = field_conf
          this.wwFeeTotal = total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 出库明细
     * @param {*}
     * @return {*}
     */
    getStatementDetailStockOutDataByStatemetnId(data = {}) {
      // 存储列表查询条件
      const listQueryData = {
        'DocModel': 'StatementDetailStockOut',
        'page_size': 9999,
        'page_no': 1,
        'direction': '',
        'order_by': '',
        'queryName': 'GetStatementDetailStockOutDataByStatemetnId',
        'Query': {
          'statement_id': +this.detailId
        }
      }
      this.outSettleDetailsListLoading = true
      const params = {
        module: this.module,
        params: { ...listQueryData }
      }
      Apis.GetDocumentPageList({
        ...params
      }).then(response => {
        this.outSettleDetailsListLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.$set(this.outSettleDetailFormData, 'list', data_list)
          this.outSettleField_conf = field_conf
          this.outSettleTotal = total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 格式化查询条件
     * @param {*}
     * @return {*}
     */
    formatQuery(listQuery) {
      const queryObj = {
        ...listQuery,
        ...this.tabsQuery
      }
      const {
        list: {
          queryName
        }
      } = this.commonModelData
      const { page_size, page_no, direction, order_by, ...Query } = queryObj
      const PageInfo = {
        page_size,
        page_no,
        direction,
        order_by
      }

      const listQueryData = {
        DocModel: this.docModel,
        ...PageInfo,
        queryName: this.listQueryName || queryName || null,
        Query: {

        }
      }
      return listQueryData
    },

    /**
     * @description: 保存操作或 保存并提交审批操作
     * @param {*} type 0 保存；1 保存并提交, 2 提交审批
     * @return {*}
     */
    saveLoss(type) {
      this.$refs['ruleForm'].validate(valid => {
        valid && this.$refs['outSettleForm'].validate(
          pass => {
            if (!pass) {
              this.$message({
                type: 'error',
                message: '实际结算单价与系统结算单价不一致，请填写备注！'
              })
              return false
            }
            const formdata = deepClone(this.formdata)
            const update_statement_detail = formdata.update_statement_detail.filter(item => !formdata.delete_statement_detail_code.includes(item.$uuidCode))
            formdata['id'] = formdata['statement_id']
            formdata['type'] = type
            formdata['update_statement_detail'] = update_statement_detail
            // formdata['update_credit_note'] = update_credit_note
            formdata['update_credit_note'] = this.wwFeeDetailFormData.list
            Object.keys(this.FlowForm).length > 0 && this.$set(formdata, 'FlowForm', this.FlowForm) // 若其他参数为空则不传递
            if (this.wwStockInDetailFormData.list.length <= 0) {
              this.$message({
                type: 'error',
                message: '此次结算操作的入库单明细不能为空！！！！'
              })
              return
            }
            if (type > 0) {
              this.pushLoading = true
              this.isSaveAndAduit = true
            } else {
              this.saveLoading = true
            }
            MapleStatementSave(formdata).then(response => {
              if (response.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.refreshCurrentPage()
              } else if (+response.data.res_status_code === 99099) {
                this.$refs.approvedepartment.getDepartmentList() // 找不到上级审批人，调用选择部门组件
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            }).finally(() => {
              type > 0 ? this.pushLoading = false : this.saveLoading = false
            })
          }
        )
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

    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      this.isSaveAndAduit ? this.saveLoss(1) : this.onSubmitCheck()
    },

    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = { remark, docModel: this.docModel, id: Number(this.detailId) }
      spType === '100' ? this.sendBack(node_id) : spType === '99' ? this.successCheck() : this.rejectCheck()
    },

    // 同意/驳回
    successCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonApprove({
        ...params
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.spCallBack(2)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonReject({ ...params }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.spCallBack(3)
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
          this.refreshCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 撤回
    handleRevoke() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            this.flowOperationData = { }
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: {
                docModel: this.docModel,
                id: this.detailId
              }
            }
            FormApis.commonReCall({
              ...params
            }).then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '撤回成功！'
                })
                this.spCallBack(4)
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            }).catch(() => {
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).then(() => {})
        .catch(err => {
          console.log('撤回', err)
        })
    },

    /**
     * @description: 审批驳回撤回 提交审核的回调
     * @param { Number } type- 1 提交审核
     * @param { Number } type - 2审核同意
     * @param { Number } type - 3 审核驳回
     * @param { Number } type - 4 审核撤销
     * @return {*}
     */
    spCallBack(type) {
      this.isShowSpModal = true
      this.flowOperationData = null
      this.isRefreshBackNode = true
      this.getDetail(this.detailId, 0)
    },

    /**
     * @description: 页面假删
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.formdata.list_detail.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 引用单据
     * @param {*}val 组件名称
     * @return {*}
     */
    addProduct(val) {
      this.$refs[val].handleOpen()
    },

    updateDetailList(val) {
      let list = []
      list = this.formdata.list_detail
      val.forEach(element => {
        this.$set(element, 'wdt_spec_no', element.spec_no)
        this.$set(element, 'goods_name', element.material_name)
        this.$set(element, 'material_id', element.id)
        this.$set(element, 'src_rate', element.src_rate ? element.src_rate * 100 : element.src_rate)
        this.$set(element, 'id', 0)
        list.push(element)
      })
      this.$set(this.formdata, 'list_detail', list)
    },

    updateDetailClassifyList(val) {
      let list = []
      list = this.formdata.list_detail
      val.forEach(element => {
        this.$set(element, 'property_id', element.id)
        this.$set(element, 'src_rate', element.src_rate ? element.src_rate * 100 : element.src_rate)
        this.$set(element, 'id', 0)
        list.push(element)
      })
      this.$set(this.formdata, 'list_detail', list)
    },

    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.detailData = {}
      this.orderFlag = ''
      this.$refs.Recombination.handleClose()
      this.dialogVisible = false
    },

    handleWwCloseThat() {
      this.wwDetailData = {}
      this.$refs.wwFeeRecombination.handleClose()
      this.wwFeeDialogVisible = false
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    refreshCurrentPage() {
      this.$router.push({
        path: 'balanceStateMentDetail',
        query: {
          id: this.detailId,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3 // 1 新增 2 修改 3 查看 4 复制
        },
        backUrl: 'balanceStateMentList'
      })
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'balanceStateMentList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'balanceStateMentList'
        }
      })
    },

    /**
       * @description: delete the row due to the goods_no
       * @param {type}
       * @return:
       */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.list_detail
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(element.index) < 0) {
              newList.push(element)
            }
          })
          this.$set(this.formdata, 'list_detail', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
       * @description: 选中输入框内容
       * @param {*} event
       * @return {*}
       */
    focus(event) {
      event.currentTarget.select()
    },

    /**
       * @description:
       * @param {*}
       * @return {*}
       */
    toEdit() {
      this.$router.push({
        path: 'balanceStateMentDetail',
        query: {
          id: this.formdata.statement_id,
          type: '2',
          t: +new Date()
        }
      })
    },

    /**
       * @description: 导入弹框
       * @param {*}
       * @return {*}
       */
    handleUpload() {
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 记录修改到的数据
     * @param {*} row
     * @return {*}
     */
    editRow(row) {
      // 计算当前行的 本次结算金额
      row['this_time_pay_amount'] = amountFormatForTwo(+row['this_time_settle_count']) * (+row['price'])
      const { $uuidCode } = row
      const temp = this.formdata.update_statement_detail.find(item => item.$uuidCode === $uuidCode)
      // 如果修改的数组中找不到对应的该条数据 则插入
      if (!temp) {
        this.formdata.update_statement_detail.push(row)
      }
      // this.sumMoney()
    },

    /**
     * @description: 费用扣款明细记录修改到的数据
     * @param {*} row
     * @return {*}
     */
    editWwFeeRow(val, row) {
      const total = (+row['amount_cp'] + (+row['origin_surplus_amount_cp']))
      row['surplus_amount'] = ((+total) - (+row['amount']))
      const { $uuidCode } = row
      const temp = this.formdata.update_credit_note.find(item => item.$uuidCode === $uuidCode)
      // 如果修改的数组中找不到对应的该条数据 则插入
      if (!temp) {
        this.formdata.update_credit_note.push(row)
      }
      this.sumshouldPayMoney()
    },

    /**
     * @description: 修改结算金额
     * @param {*} val 当前修改的值
     * @param {*} row 当前行数据
     * @param {*} key 修改的字段的keyName
     * @return {*}
     */
    editOutSettle(val, row, key) {
      row['this_time_pay_amount'] = amountFormatForTwo(row['price'] * row['this_time_settle_count'])
      this.pushDataToDetail(this.formdata.update_statement_detail, row)
      this.sumshouldPayMoney()
    },

    getSelectionData(data) {
      this.wwStockInMultipleSelection = data
    },

    wwFeeGetSelectionData(data) {
      this.wwFeeMultipleSelection = data
    },

    /**
     * @description: 引用单据
     * @param {*}
     * @return {*}
     */
    referenceDocuments(type) {
      if (type > 1) {
        return
      }
      this.orderFlag = type
      this.detailData = {}
      this.titleName = '委外入库明细'
      this.detailData['stock_in_detail_id_filter'] = this.stock_in_detail_id_filter
      this.$refs.Recombination.handleOpenDialog()
      this.dialogVisible = true
    },

    handleDelDetailList() {
      const _multipleSelection = deepClone(this.wwStockInMultipleSelection)
      const indexArr = _multipleSelection.map(item => item.$uuidCode)
      const _list = deepClone(this.wwStockInDetailFormData.list)
      if (_list.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const newArr = []
        this.stock_in_detail_id_filter = []
        _list.forEach((item, index) => {
          this.formdata.delete_statement_detail_code.push(item.$uuidCode)
          if (indexArr.indexOf(item.$uuidCode) < 0) {
            newArr.push(item)
            this.stock_in_detail_id_filter.push(item.stock_in_detail_id)
          } else {
            if (item.statement_detail_id) {
              // 要删除的对账单明细信息
              this.formdata.delete_statement_detail.push(item.statement_detail_id)
            }
          }
        })
        this.$set(this.wwStockInDetailFormData, 'list', [])
        this.$set(this.wwStockInDetailFormData, 'list', newArr)
        this.sumMoney()
        this.$refs.table3.tableclearSelection()
      }).catch(err => {
        console.log('err', err)
        this.$message({
          type: 'info',
          message: '已取消'
        })
      })
    },

    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getGoodsData(data) {
      let cpData = []
      cpData = [...data, ...this.wwStockInDetailFormData.list].slice().map(item => {
        item['statement_detail_id'] = 0 // 后端需求 默认新增未真实插入数据库的数据 入库明细Id
        item['$uuidCode'] = createUuid(8, 16)
        this.stock_in_detail_id_filter.push(item.stock_in_detail_id)
        return item
      })
      this.formdata.update_statement_detail = [...this.formdata.update_statement_detail, ...data]
      this.$set(this.wwStockInDetailFormData, 'list', []) // 先清空
      this.$set(this.wwStockInDetailFormData, 'list', cpData) // 再赋值
      this.sumMoney()
      this.$nextTick(() => {
        this.$refs['wwStockInDetailForm'].clearValidate()
        this.$refs['table3'].doLayout()
      })
    },

    wwGetGoodsData(data) {
      let cpData = []
      cpData = [...data, ...this.wwFeeDetailFormData.list].slice().map(item => {
        item['origin_surplus_amount_cp'] = item['surplus_amount']
        item['amount_cp'] = item['amount']
        item['$uuidCode'] = createUuid(8, 16)
        this.credit_note_id_filter.push(item.credit_note_id)
        return item
      })
      this.formdata.update_credit_note = [...this.formdata.update_credit_note, ...data]
      this.$set(this.wwFeeDetailFormData, 'list', []) // 先清空
      this.$set(this.wwFeeDetailFormData, 'list', cpData) // 再赋值
      this.sumMoney()
      this.$nextTick(() => {
        this.$refs['wwFeeDetailForm'].clearValidate()
        this.$refs['table4'].doLayout()
      })
    },

    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.type < 3 &&
        (column.property === 'this_time_settle_count' || column.property === 'amount')) {
        return 'inputCell'
      }
    },

    handleDelWwFeeDetailList() {
      const _multipleSelection = deepClone(this.wwFeeMultipleSelection)
      const indexArr = _multipleSelection.map(item => item.$uuidCode)
      const _list = deepClone(this.wwFeeDetailFormData.list)
      if (_list.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const newArr = []
        this.credit_note_id_filter = []
        _list.forEach((item, index) => {
          this.formdata.delete_credit_note_code.push(item.$uuidCode)
          if (indexArr.indexOf(item.$uuidCode) < 0) {
            newArr.push(item)
            this.credit_note_id_filter.push(item.credit_note_id)
          } else {
            if (item.statement_credit_note_id) {
              // 要删除的对账单明细信息
              this.formdata.delete_credit_note.push(item.statement_credit_note_id)
            }
          }
        })
        this.$set(this.wwFeeDetailFormData, 'list', [])
        this.$set(this.wwFeeDetailFormData, 'list', newArr)
        this.sumshouldPayMoney()
        this.$refs.table4.tableclearSelection()
      }).catch(err => {
        console.log('err', err)
        this.$message({
          type: 'info',
          message: '已取消'
        })
      })
    },

    wwFeeReferenceDocuments(type) {
      if (type > 1) {
        return
      }
      this.orderFlag = type
      this.wwFeeDetailData = {}
      this.wwFeeDetailData['credit_note_id_filter'] = this.credit_note_id_filter
      this.$refs.wwFeeRecombination.handleOpenDialog()
      this.wwFeeDialogVisible = true
    },

    /**
     * @description: 金额汇总
     * @param {*} type 1 应付金额 2 已结算  3 未结算
     * @return {*}
     */
    sumMoney() {
      let wwjsDetailYf = 0 // 委外结算明细中应付金额
      let feeTotalAmount = 0 // 费用扣款明细汇总
      let feeSyTotalAmount = 0 // 费用扣款明细剩余金额汇总
      let wwwjsTotalAmount = 0 // 委外未结算金额
      let wwyjsTotalAmount = 0 // 委外已结算金额
      if (this.wwStockInDetailFormData.list.length > 0) {
        this.wwStockInDetailFormData.list.forEach(item => {
          wwjsDetailYf += (+item['should_pay_amount'] || 0)
          wwwjsTotalAmount += (+item['unpayed_amount'] || 0)
          wwyjsTotalAmount += (+item['already_pay_amount'] || 0)
        })
      }
      this.wwFeeDetailFormData.list.forEach(item => {
        feeTotalAmount += (item['total_amount'] || 0)
        feeSyTotalAmount += (item['surplus_amount'] || 0)
      })
      this.$set(this.formdata, 'should_pay_amount_GST', amountFormatForTwo(wwjsDetailYf + feeSyTotalAmount))
      this.$set(this.formdata, 'already_pay_amount_GST', amountFormatForTwo(wwyjsTotalAmount + feeTotalAmount - feeSyTotalAmount))
      this.$set(this.formdata, 'unpay_amount_GST', amountFormatForTwo(wwwjsTotalAmount + feeSyTotalAmount))
    },

    /**
     * @description: 本次结算金额
     * @return {*}
     */
    sumshouldPayMoney() {
      this.$nextTick(() => {
        this.$set(this.formdata, 'this_time_pay_amount', amountFormatForTwo(this.thisTimePayAmountTotal - this.feeAmountTotal))
      })
    },

    onSubmitCheck() {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: Number(this.detailId)
      })
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm) // 若其他参数为空则不传递
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.submitLoading = true
      FormApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.submitLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.spCallBack(1)
        } else if (+res.data.res_status_code === 99099) {
          this.$refs.approvedepartment.getDepartmentList() // 找不到上级审批人，调用选择部门组件
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    summaryMethod1(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['unpayed_amount'] = data.map(item => (item['unpayed_amount']))
      values['already_pay_amount'] = data.map(item => (item['already_pay_amount']))
      values['should_pay_amount'] = data.map(item => (item['should_pay_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'should_pay_amount':
            sums[index] = this.sum(values['should_pay_amount'])
            sums[index] = amountFormatForTwo(sums[index])
            break
          case 'already_pay_amount':
            sums[index] = this.sum(values['already_pay_amount'])
            sums[index] = amountFormatForTwo(sums[index])
            break
          case 'unpayed_amount':
            sums[index] = this.sum(values['unpayed_amount'])
            sums[index] = amountFormatForTwo(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },

    summaryMethod2(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['surplus_amount'] = data.map(item => Number(item['surplus_amount']))
      values['amount'] = data.map(item => Number(item['amount']))
      values['total_amount'] = data.map(item => Number(item['total_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'surplus_amount':
            sums[index] = this.sum(values['surplus_amount'])
            sums[index] = amountFormatForSix(sums[index])
            break
          case 'amount':
            sums[index] = this.sum(values['amount'])
            this.feeAmountTotal = this.sum(values['amount'])
            sums[index] = amountFormatForSix(sums[index])
            break
          case 'total_amount':
            sums[index] = this.sum(values['total_amount'])
            sums[index] = amountFormatForSix(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },

    summaryMethod3(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['stock_out_count'] = data.map(item => Number(item['stock_out_count']))
      values['this_time_settle_count'] = data.map(item => Number(item['this_time_settle_count']))
      values['this_time_pay_amount'] = data.map(item => Number(item['this_time_pay_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'stock_out_count':
            sums[index] = this.sum(values['stock_out_count'])
            sums[index] = number_format(sums[index], 0)
            break
          case 'this_time_settle_count':
            sums[index] = this.sum(values['this_time_settle_count'])
            sums[index] = number_format(sums[index], 0)
            break

          case 'this_time_pay_amount':
            sums[index] = this.sum(values['this_time_pay_amount'])
            this.thisTimePayAmountTotal = this.sum(values['this_time_pay_amount'])
            sums[index] = amountFormatForTwo(sums[index])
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

    checkValue(val, row) {
      const { origin_surplus_amount_cp } = row
      if (val > origin_surplus_amount_cp) {
        this.$nextTick(() => {
          row['amount'] = 0
        })
      }
    },

    cellClassName2({ row, column }) {
      // process_price 结算单价
      // price 实际结算单价
      if ((column.property === 'process_price' || column.property === 'price') && (+row.process_price !== +row.price) && +this.type === 3) {
        return 'bg-redyellow'
      }

      if (
        (column.property === 'this_time_settle_count' ||
        column.property === 'price' ||
        column.property === 'remark') && +this.type !== 3
      ) {
        return 'inputCell'
      }
    },

    /**
     * @description: 更新出库明细当前行数据
     * @param {*} array
     * @param {*} newData
     * @return {*}
     */
    pushDataToDetail(array, newData) {
      const { statement_detail_id } = newData
      const index = array.findIndex(item => item.statement_detail_id === statement_detail_id)

      if (index !== -1) {
        array.splice(index, 1, newData)
      } else {
        array.push(newData)
      }

      this.$set(this.formdata, 'update_statement_detail', array)
    },

    deepClone

  } // 生命周期 - 销毁完成
}

</script>

<style lang="scss" scoped>
// .top_container{
//   margin-top: 10px;
// }
</style>
