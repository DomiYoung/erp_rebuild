<!--
 * @Descripttion: 红人广告发票
 * @Author: etong
 * @Date: 2022-04-28 10:46:59
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-16 10:30:08
-->
<template>
  <div v-loading="detailLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <tag v-if="+flagType === 3 " :scene="formdata.zt_order_status_style">
                    {{ formdata.zt_order_status_name }}
                  </tag>
                  <el-button
                    size="mini"
                    class="hasIcon-btn color333"
                    type="default"
                    icon="el-icon-back"
                    @click="closeCurrentPage">返回</el-button>
                  <el-button
                    v-waves
                    v-if="approvePermissionData.is_revoke"
                    class="hasIcon-btn color333"
                    size="mini"
                    type="default"
                    icon="el-icon-edit"
                    @click="revokeCheck">撤回</el-button>
                  <el-button
                    v-if="+flagType === 3 && +formdata.zt_order_status === 0"
                    :loading="checkLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="onSubmitCheck">提交审核</el-button>
                  <el-button
                    v-if="+flagType == 3&&formdata.zt_order_status===0"
                    icon="el-icon-edit"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleEdit(2)">去编辑</el-button>
                  <el-button v-waves v-if="+flagType<3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(1)">保存</el-button>
                  <el-button v-waves v-if="+flagType<3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(2)">保存并提交审批</el-button>

                </el-col>
                <el-col v-if="+flagType === 3" :span="12">
                  <div class="flex_end_center pd0_5">
                    <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                    <ApproveBtnGroup
                      v-if="detailId&&approvePermissionData.is_reciew"
                      ref="ApproveBtnGroup"
                      v-bind="$attrs"
                      :id="detailId"
                      :modular_key="modular_key"
                      :is-show-btn-continue-approve="isShowContinueBtn"
                      :back-btn-disable="true"
                      :is-show-btn="approvePermissionData.is_reciew"
                      parent-component-name="AdvertisingInvoiceDetail"
                      @spBtnOprFunc="spBtnOprFunc" />
                    <DetailPreNextBtn
                      v-if="+flagType === 3"
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="detailLoading"
                      @handleArrowDown="handleArrowDown"
                      @handleArrowUp="handleArrowUp" />
                  </div>
                </el-col>
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card class="pd10">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
                <el-row :gutter="20">
                  <el-col :span="6">
                    <el-form-item label="结算单号" prop="settlement_no">
                      <el-input v-model.trim="formdata.settlement_no" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="结算公司" prop="hr_organ_name">
                      <el-input v-model.trim="formdata.hr_organ_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="结算月份" prop="settlement_date">
                      <el-date-picker v-model.trim="formdata.settlement_date" disabled type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="红人">
                      <el-input v-model.trim="formdata.celebrity_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="20">
                  <el-col :span="6">
                    <el-form-item label="结算金额" prop="hr_service_amount">
                      <el-input v-model.trim="formdata.hr_service_amount" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="已开票金额" prop="hr_invoice_amount">
                      <el-input v-model.trim="formdata.hr_invoice_amount" disabled class="w100" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12" >
                    <el-form-item label="备注" prop="remark">
                      <el-input v-model.trim="formdata.remark" :disabled="flagType == 3" :rows="3" type="textarea" class="w100" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <CommonTable
                  ref="commonTable1"
                  :table-key="'detail_list1'"
                  :list="formdata.detail_list1"
                  :total="0"
                  :field-conf-method="fieldConfMethod1"
                  :list-loading="detailsListLoading1"
                  :cell-class-name="cellClassName"
                  :selection="+flagType != 3"
                  :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
                  :summary-method="summaryMethod1"
                >
                  <template slot="relation_field_value" slot-scope="scope">
                    <span v-if="+flagType==3">{{ number_format(scope.row.relation_field_value, 2) }}</span>
                    <el-form-item
                      v-else
                      :prop="'detail_list1.'+scope.index+'.relation_field_value'"
                      :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                      :show-message="false"
                      :label-width="'0'">
                      <el-input-number
                        :precision="2"
                        v-model.trim="scope.row.relation_field_value"
                        :controls="false"
                        class="inputNum w100 text-right"
                        size="mini"
                        @change="RelationFieldValueChange($event, scope.row)"
                        @focus="focus($event)" />
                    </el-form-item>
                  </template>
                </CommonTable>
                <div class="mg_10_0">
                  <el-row v-if="flagType!=3" class="flex_between_center">
                    <el-col :span="14">
                      <el-button
                        v-waves
                        :disabled="!multipleSelection.length"
                        class="filter-item"
                        round
                        type="default"
                        icon="el-icon-close"
                        @click="handleBatchDel()">删除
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
                        @click="referenceDocuments()">引用单据</el-button>
                    </el-col>
                  </el-row>
                </div>
                <CommonTable
                  ref="commonTable2"
                  :table-key="'detail_list2'"
                  :list="formdata.detail_list2"
                  :total="0"
                  :field-conf-method="fieldConfMethod2"
                  :list-loading="detailsListLoading2"
                  :cell-class-name="cellClassName"
                  :selection="+flagType != 3"
                  :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
                  :summary-method="summaryMethod2"
                  @getSelectionData="getSelectionData"
                  @handleSelectionChangeAll="handleSelectionChangeAll"
                >
                  <template slot="relation_field_value" slot-scope="slotProps">
                    <span v-if="+flagType==3">{{ number_format(slotProps.row.relation_field_value, 2) }}</span>
                    <el-form-item
                      v-else
                      :prop="'detail_list2.'+slotProps.index+'.relation_field_value'"
                      :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                      :show-message="false"
                      :label-width="'0'">
                      <el-input-number :precision="2" :max="slotProps.row.can_use_amount" v-model.trim="slotProps.row.relation_field_value" :controls="false" class="inputNum w100 text-right" size="mini" @focus="focus($event)" />
                    </el-form-item>
                  </template>
                </CommonTable>
              </el-form>
            </el-col>
            <el-col v-if="+flagType === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5">
              <DetailMultiTabsContainer
                v-if="detailId"
                :is-show-btn-continue-approve="isShowContinueBtn"
                :id="detailId"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :doc-model="docModel"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :back-btn-disable="true"
                parent-component-name="AdvertisingInvoiceDetail"
                @spBtnOprFunc="spBtnOprFunc"/>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <AddOrder ref="addOrder" :filter_query="filter_query" :order-type="'AdvertisingInvoiceDetail'" @getOrderData="getOrderData" />
      <!-- 提交审批选择部门 -->
      <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc"/>
    </div>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import AddOrder from './AddOrder'
import waves from '@/directive/waves'
import { number_format, deepClone, parseTime, addClac } from '@/utils/index'
import FormApis from '@/api/commonPage/commonForm.js'
import SearchApis from '@/api/commonPage/commonList.js'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import { CheckUserPower, SendBack } from '@/api/common'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import Approvedepartment from '@/components/Approvedepartment'

export default {
  name: 'AdvertisingInvoiceDetail',
  components: {
    CommonTable,
    AddOrder,
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    DetailPreNextBtn,
    Approvedepartment
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      flagType: this.$route.query.type,
      detailId: this.$route.query.id || this.$route.query.businessId,
      module: 'hr',
      formdata: {
        detail_list1: [],
        detail_list2: []
      },

      del_list: [],
      saveLoading: false,
      detailLoading: false,
      detailsListLoading1: false,
      detailsListLoading2: false,
      multipleSelection: [],
      filter_query: {},
      docModel: 'AdSettlementHrInvoiceModule',
      modular_key: 'ad_settlement_invoice_jjflow',
      logData: {},
      fieldConfMethod1: 'Jinjia.HR.API.Settlement.GetAdSettlementFinanceDetailList',
      fieldConfMethod2: 'Jinjia.HR.API.Settlement.GetAdSettlementInvoiceDetailList',
      invoiceAmountTotal: 0, // 开票金额合计
      useAmountTotal: 0, // 使用金额合计
      approvePermissionData: {},
      isShowContinueBtn: true,
      flowOperationData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      btnPrev: false,
      btnNext: false,
      checkLoading: false,
      FlowForm: {},
      queryName: 'GetAdSettlementInvoiceById',
      rules: {
        actual_publish_time: [{ required: true, message: '请选择实际投放时间', trigger: 'change' }],
        pictures: [{ required: true, message: '请上传截图', trigger: 'change' }]
      }
    }
  },
  created() {
    this.detailId && this.getDetail()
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
  methods: {
    number_format,
    parseTime,
    deepClone,
    addClac,
    getDetail() {
      let docModel = '';
      +this.flagType === 1 ? docModel = 'AdSettlementModule' : docModel = 'AdSettlementHrInvoiceModule'
      const queryData = {
        DocModel: docModel,
        id: this.detailId,
        queryName: this.queryName
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailLoading = true
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.detailLoading = false
          this.formdata = res.data.res_content.info
          this.logData = {
            listQuery: {
              key: this.formdata.id,
              table: 'ad_settlement_invoice_tbl',
              serviceCode: this.module
            }
          }
          if (this.flagType != 1) {
            this.getDetailList(this.formdata.id, 'settlement') // 获取结算明细列表
            this.getDetailList(this.formdata.id, 'invoice') // 获取发票明细列表
          } else {
            this.getDetailList(this.formdata.id, 'settlement')// 获取结算明细列表
            this.$set(this.formdata, 'detail_list2', []) // 发票列表默认为空
          }
          if (this.flagType == 3) {
            this.checkUserPermission()
            this.GetPageTurningId(this.detailId, 0)
          }
          this.$nextTick(() => {
            this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getDetailList(id, type) {
      let docModel = ''
      let source_type = 1;
      +this.flagType === 1 ? docModel = 'AdSettlementModule' : docModel = 'AdSettlementHrInvoiceModule'
      type === 'settlement' ? source_type = 1 : source_type = 2
      const queryData = {
        DocModel: docModel,
        Query: {
          id: id
        },
        queryName: type === 'settlement' ? (+this.flagType === 1 ? 'GetCreateAdSettlementFinanceDetailList' : 'GetAdSettlementFinanceDetailList') : 'GetAdSettlementInvoiceDetailList',
        page_size: 99999,
        page_no: 1
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this['detailsListLoading' + source_type] = true
      SearchApis.GetDocumentPageList({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this['detailsListLoading' + source_type] = false
          const { data_list, field_conf } = res.data.res_content
          // 草稿状态下，最大未开票金额 = no_hr_invoice_amount + relation_field_value
          if (source_type === 1) {
            data_list && data_list.forEach(item => {
              if (+this.flagType === 1) {
                item['max_invoice_amount'] = item.no_hr_invoice_amount
              } else {
                item['max_invoice_amount'] = this.addClac(item.no_hr_invoice_amount, item.relation_field_value)
              }
            })
          }
          this.formdata['detail_list' + source_type] = data_list
          this['fieldConf' + source_type] = field_conf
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
        this.getDetail()
        this.isRefreshJJflow = true // 是否刷新审批流程
        this.isRefreshBackNode = true // 是否刷新退回节点列表
        return
      }
      this.GetPageTurningId(this.detailId, -1)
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
        this.getDetail()
        this.isRefreshJJflow = true // 是否刷新审批流程
        this.isRefreshBackNode = true // 是否刷新退回节点列表
        return
      }
      this.GetPageTurningId(this.detailId, 1)
    },
    // 翻页
    GetPageTurningId(Id, offset) {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        queryName: this.queryName,
        id: +Id,
        offset
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      FormApis.GetPageTurningId({
        ...paramsData
      }).then((response) => {
        this.loading = false
        if (response.data.res_status_code === '0') {
          // 不为0时更新detailId和路由
          const res_content = response.data.res_content
          this.btnNext = res_content.enable_forward
          this.btnPrev = res_content.enable_backforward
          if (offset !== 0) {
            this.$set(this, 'detailId', res_content.info)
            this.getDetail()
            this.editRoute(this.detailId)
          }
        } else {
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
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      route.query = {
        backPath: this.backPath,
        type: this.flagType,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    /**
     * @description: 提交审核
     * @param {*}
     * @return {*}
     */
    onSubmitCheck() {
      this.operateType = 1
      let params = {}
      params = {
        docModel: this.docModel,
        id: this.detailId
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.checkLoading = true
      FormApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.checkLoading = false
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getDetail(this.detailId, 0)
          this.isRefreshJJflow = true // 是否刷新审批流程
        } else if (+res.data.res_status_code === 99099) {
        // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取部门id后，再次调用提交审批或保存并提交接口
     * @param {*}
     * @return {*}
     */
    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      this.operateType === 1 ? this.onSubmitCheck() : this.handleSave(2)
    },
    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = { remark, docModel: this.docModel, id: this.detailId }
      spType === '100' ? this.sendBack(node_id) : spType === '99' ? this.successCheck() : this.rejectCheck()
    },
    /**
     * @description: 退回到某一节点
     * @param {*}
     * @return {*}
     */
    sendBack(node_id) {
      SendBack({
        biz_order_id: this.detailId.toString(),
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
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonApprove(
        { ...params }
      ).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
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
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.getStatusContinueChecked('10')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 撤回
    revokeCheck() {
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
          } else {
            done()
          }
        }
      }).then(() => {})
        .catch(() => {

        })
    },
    getStatusContinueChecked(status) {
      this.isShowSpModal = true
      this.$refs.ApproveBtnGroup && this.$refs.ApproveBtnGroup.closeModal()
      const pathKey = this.$route && this.$route.path || ''
      // 点击确定之后 根据当前状态 保存当前状态下之后是否继续
      const isBool = sessionStorage.getItem(pathKey + status) === 'true'
      this.isShowContinueBtn ? isBool ? this.handleArrowDown()
        : (() => {
          this.getDetail(this.detailId, 0)
          this.isRefreshJJflow = true // 是否刷新审批流程
          this.isRefreshBackNode = true // 是否刷新退回节点列表
        })() : this.getDetail(this.detailId, 0)
    },
    referenceDocuments() {
      const filter_list = this.formdata.detail_list2 && this.formdata.detail_list2.map(item => item.invoice_detail_id)
      this.filter_query = {
        sales_name: this.formdata.hr_organ_name, // 默认红人结算公司
        not_id: filter_list.join(',') || 0
      }
      this.$refs.addOrder && this.$refs.addOrder.handleOpen()
    },
    // 引用单据回调事件
    getOrderData(citeList) {
      if (citeList && citeList.length > 0) {
        const { detail_list1, detail_list2 } = this.formdata
        let surplusAmountTotal = this.invoiceAmountTotal// 可减的开票金额
        citeList.forEach((item) => {
          this.$set(item, 'relation_field_value', item.can_use_amount)
        })
        const list = [...detail_list2, ...citeList]
        // 只在第一次引用发票时，进行分摊
        if (detail_list2.length < 1) {
          list.forEach((element) => {
            if (surplusAmountTotal > 0) {
              // 当前可扣除金额> 0时，扣除可使用金额
              // 大于=0（可以继续抵扣，赋值为可使用金额）
              if (surplusAmountTotal - element.can_use_amount >= 0) {
                surplusAmountTotal -= element.can_use_amount
                this.$set(
                  element,
                  'relation_field_value',
                  element.can_use_amount
                )
              } else {
                // 小于0（本次申请金额为全部剩余金额，可减金额设为0）
                this.$set(element, 'relation_field_value', surplusAmountTotal)
                surplusAmountTotal = 0
              }
            } else if (surplusAmountTotal === 0) {
              // 当前可扣除金额0 时，不再扣除，本次使用金额都为0
              this.$set(element, 'relation_field_value', 0)
            }
          })
        }
        this.$nextTick(() => {
          this.$set(this.formdata, 'detail_list2', list)
          this.$set(this.formdata, 'detail_list1', detail_list1)
          this.$forceUpdate()
        })
      }
    },
    // 明细列表勾选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    // 删除明细行数据
    handleBatchDel() {
      this.formdata.detail_list2.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    listRowDel(indexList) {
      const { detail_list2 } = this.formdata
      const _list = deepClone(this.formdata.detail_list2)
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const newArr = []
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            } else {
              if (item.id) {
                this.del_list.push(item.id)
              }
            }
          })
          this.$set(this.formdata, 'detail_list2', [])
          this.$set(this.formdata, 'detail_list2', newArr)
          this.$forceUpdate()
          this.$refs.commonTable.tableclearSelection()
        })
        .catch(() => {

        })
    },
    handleSave(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          if (Number(this.useAmountTotal.toFixed(2)) !== Number(this.invoiceAmountTotal.toFixed(2))) {
            return this.$message({
              type: 'warning',
              message: '本次开票金额合计应与使用金额合计相同'
            })
          }
          if (this.formdata.detail_list2.length < 1) {
            return this.$message({
              type: 'warning',
              message: '请至少引用一条发票明细数据'
            })
          }
          const delete_ids = this.del_list.length > 0 ? this.del_list.join(',') : ''
          const formdata = deepClone(this.formdata)
          delete formdata.detail_list1
          delete formdata.detail_list2
          this.flagType == 1 ? formdata.id = 0 : ''
          const formData = {
            docModel: this.docModel,
            'formData': JSON.stringify({ ...formdata, ...{ settlement_detail_list: this.formdata.detail_list1, invoice_detail_list: this.formdata.detail_list2, delete_ids }})
          }
          Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
          const params = {
            module: this.module,
            params: { ...formData }
          }
          this.saveLoading = true
          FormApis[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](params).then(res => {
            this.saveLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.handleEdit(3, res.data.res_content)
            } else if (+res.data.res_status_code === 99099) {
              // 找不到上级审批人，调用选择部门组件
              this.$refs.approvedepartment.getDepartmentList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: '请完善必填项'
          })
        }
      })
    },
    // 关闭页面
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.$route.query.backPath,
        query: {
          t: +new Date()
        }
      })
    },
    // 编辑/查看
    handleEdit(type, Id) {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id: id || Id,
          type: type,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flagType < 3 && (
        column.property === 'relation_field_value'
      )) {
        return 'inputCell'
      }
    },
    // 推广明细列表合计
    summaryMethod1(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['promote_amount'] = data.map(item => Number(item['promote_amount']))
      values['hr_offers_amount'] = data.map(item => Number(item['hr_offers_amount']))
      values['com_profit_amount'] = data.map(item => Number(item['com_profit_amount']))
      values['hr_service_amount'] = data.map(item => Number(item['hr_service_amount']))
      values['income_amount'] = data.map(item => Number(item['income_amount']))
      values['no_hr_invoice_amount'] = data.map(item => Number(item['no_hr_invoice_amount']))
      values['expend_amount'] = data.map(item => Number(item['expend_amount']))
      values['relation_field_value'] = data.map(item => Number(item['relation_field_value']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'promote_amount':
            sums[index] = this.sum(values['promote_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_offers_amount':
            sums[index] = this.sum(values['hr_offers_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'com_profit_amount':
            sums[index] = this.sum(values['com_profit_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_service_amount':
            sums[index] = this.sum(values['hr_service_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'income_amount':
            sums[index] = this.sum(values['income_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'no_hr_invoice_amount':
            sums[index] = this.sum(values['no_hr_invoice_amount'])
            sums[index] = this.number_format(sums[index], 2)
            break
          case 'expend_amount':
            sums[index] = this.sum(values['expend_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'relation_field_value':
            this.$set(this, 'invoiceAmountTotal', this.sum(values['relation_field_value']))
            sums[index] = this.number_format(this.invoiceAmountTotal, 2)
            break
          default:
            break
        }
      })
      return sums
    },
    // 发票明细列表合计
    summaryMethod2(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['amount'] = data.map(item => Number(item['amount']))
      values['relation_field_value'] = data.map(item => Number(item['relation_field_value']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'amount':
            sums[index] = this.sum(values['amount'])
            sums[index] = this.number_format(sums[index], 2)
            break
          case 'relation_field_value':
            this.$set(this, 'useAmountTotal', this.sum(values['relation_field_value']))
            sums[index] = this.number_format(this.useAmountTotal, 2)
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
    // 申请开票金额单据校验
    RelationFieldValueChange(val, row) {
      const inputAmount = Math.abs(val);
      if (inputAmount > Math.abs(row.max_invoice_amount)) {
        this.$nextTick(() => {
          this.$set(row, 'relation_field_value', row.max_invoice_amount);
        })
      }
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
</style>

