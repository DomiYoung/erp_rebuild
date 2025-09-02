<!--
 * @Descripttion: 广告验收详情
 * @Author: etong
 * @Date: 2022-04-28 10:47:58
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-21 09:53:27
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
                  <tag v-if="+flagType === 3 " :scene="formdata.order_status_style">
                    {{ formdata.order_status_name }}
                  </tag>
                  <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="closeCurrentPage">返回</el-button>
                  <el-button v-waves v-if="approvePermissionData.is_revoke" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="revokeCheck">撤回</el-button>
                </el-col>
                <el-col v-if="+flagType === 3" :span="12">
                  <div class="flex_end_center pd0_5">
                    <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                    <ApproveBtnGroup v-if="detailId&&approvePermissionData.is_reciew" ref="ApproveBtnGroup" v-bind="$attrs" :id="detailId" :modular_key="modular_key" :is-show-btn-continue-approve="isShowContinueBtn" :back-btn-disable="true" :is-show-btn="approvePermissionData.is_reciew" parent-component-name="AdAcceptanceDetail" @spBtnOprFunc="spBtnOprFunc" />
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
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="common-height pd10">
              <el-alert v-if="formdata.is_tips" :title="tipMesssage" type="error"/>
              <el-divider content-position="left">项目信息</el-divider>
              <el-form label-width="100px">
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="项目号">
                      <el-input v-model.trim="formdata.project_no" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="广告名称">
                      <el-input v-model.trim="formdata.project_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="广告商">
                      <el-input v-model.trim="formdata.vendor_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="品牌">
                      <el-input v-model.trim="formdata.brand_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="红人">
                      <el-input v-model.trim="formdata.celebrity_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="红人结算公司">
                      <el-input v-model.trim="formdata.hr_organ_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="销售方">
                      <el-input v-model.trim="formdata.paid_account_kol_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="居间服务商">
                      <el-input v-model.trim="formdata.mediate_vendor_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="广告来源" >
                      <el-input v-model.trim="formdata.ad_source_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="合同号">
                      <el-input v-model.trim="formdata.contract_no" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="合同币种">
                      <el-input v-model.trim="formdata.currency_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="12">
                    <el-form-item label="备注">
                      <el-input v-model.trim="formdata.project_remark" :rows="3" type="textarea" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
              <el-divider content-position="left">广告信息</el-divider>
              <el-form label-width="100px">
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="推广编号">
                      <el-input v-model.trim="formdata.promote_no" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="合作形式">
                      <el-input v-model.trim="formdata.cele_work_type_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="投放平台">
                      <el-input v-model.trim="formdata.cele_plateform_code_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="预计投放日期">
                      <el-date-picker v-model.trim="formdata.plan_publish_time" disabled type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="广告类型" >
                      <el-input v-model.trim="formdata.ads_type_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="对接人">
                      <el-input v-model.trim="formdata.transact_user_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="执行人">
                      <el-input v-model.trim="formdata.exec_user_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="12">
                    <el-form-item label="备注">
                      <el-input v-model.trim="formdata.promote_remark" :rows="3" type="textarea" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
              <el-divider content-position="left">发布信息</el-divider>
              <el-form label-width="120px">
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="发布单号">
                      <el-input v-model.trim="formdata.publish_no" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="实际投放时间">
                      <el-date-picker v-model.trim="formdata.actual_publish_time" disabled type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="发布链接">
                      <el-link
                        :href="formdata.ad_link"
                        target="_blank"
                        type="primary"
                        style="line-height:16px;vertical-align: baseline;">点击查看</el-link>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="发布人">
                      <el-input v-model.trim="formdata.publish_user_name" disabled clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="发布时间">
                      <el-date-picker v-model.trim="formdata.publish_time" disabled type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="发布备注">
                      <el-input v-model.trim="formdata.publish_remark" type="text" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col>
                    <el-form-item label="截图">
                      <UploadFile
                        :files="formdata.pictures"
                        :is-allow="false"
                        :disabled="true"
                        :max-files="999"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
              <el-divider content-position="left">推广明细</el-divider>
              <CommonTable
                :list="formdata.income_list"
                :total="0"
                :field-conf-method="income_function_method"
                :table-key="'1'"
              />
              <el-divider content-position="left">费用明细</el-divider>
              <CommonTable
                :list="formdata.expend_list"
                :total="0"
                :field-conf-method="expend_function_method"
                :table-key="'2'"
              />
              <el-divider content-position="left">收款信息</el-divider>
              <CommonTable
                :list="formdata.payment_list"
                :total="0"
                :field-conf-method="payment_function_method"
                :table-key="'3'"
              />
            </el-col>
            <el-col v-if="+flagType === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="common-height">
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
                parent-component-name="AdAcceptanceDetail"
                @spBtnOprFunc="spBtnOprFunc"/>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>
<script>
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import CommonTable from '@/components/CommonTable'
import FormApis from '@/api/commonPage/commonForm.js'
import { CheckUserPower, SendBack } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
export default {
  name: 'AdAcceptanceDetail',
  directives: { waves },
  components: {
    ApproveBtnGroup,
    DetailMultiTabsContainer,
    DetailPreNextBtn,
    CommonTable,
    UploadFile
  },
  data() {
    return {
      backPath: this.$route.query.backPath,
      detailId: this.$route.query.id,
      flagType: this.$route.query.type,
      detailLoading: false,
      btnPrev: false,
      btnNext: false,
      approvePermissionData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      formdata: {},
      logData: {},
      modular_key: 'ad_acceptance_jjflow',
      docModel: 'AdAcceptanceModule',
      queryName: 'GetAdAcceptanceById',
      module: 'hr',
      income_function_method: 'Jinjia.HR.API.Acceptance.GetAdAcceptanceIncomeList',
      expend_function_method: 'Jinjia.HR.API.Acceptance.GetAdAcceptanceExpendList',
      payment_function_method: 'Jinjia.HR.API.Acceptance.GetAdAcceptancePaymentList',
      tipMesssage: '',
      isShowContinueBtn: true

    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsRefreshBackNode: () => this.isRefreshBackNode
    }
  },
  created() {
    this.getDetail(this.detailId, 0)
  },
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit, data } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
        this.isRefreshBackNode = false
      }
    })
  },
  methods: {
    getDetail() {
      const queryData = {
        DocModel: this.docModel,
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
          if (this.flagType == 3) {
            this.checkUserPermission()
            this.GetPageTurningId(this.detailId, 0)
            let sameMsg = ''
            if (this.formdata.tips_messages && this.formdata.tips_messages.length > 0) {
              sameMsg = this.formdata.tips_messages.map(item => item.create_user + '创建的' + item.order_no + '、').toString()
            }
            this.tipMesssage = '此项目和' + sameMsg.substr(0, sameMsg.length - 1) + '项目单疑似相同，请注意核查'
            this.logData = {
              listQuery: {
                key: this.formdata.id,
                table: 'ad_acceptance_tbl',
                serviceCode: this.module
              }
            }
          }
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
    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark } = spBtnFormData
      this.flowOperationData = { remark, docModel: this.docModel, id: this.detailId }
      spType === '100' ? this.sendBack() : spType === '99' ? this.successCheck() : this.rejectCheck()
    },
    /**
     * @description: 退回到某一节点
     * @param {*}
     * @return {*}
     */
    sendBack() {
      SendBack({
        biz_order_id: this.detailId.toString(),
        modular_key: this.modular_key,
        node_id: this.flowOperationData.node_id,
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
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      FormApis.commonApprove(
        { ...paramsData }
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
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      FormApis.commonReject({ ...paramsData }).then(res => {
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
        .catch(err => {
          console.log('撤回', err)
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
    // 关闭页面
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.$route.query.backPath,
        query: {
          t: +new Date()
        }
      })
    }
  }
}
</script>
