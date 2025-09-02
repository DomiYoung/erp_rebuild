<!--
 * @Descripttion: 推广验收详情页
 * @Author: wangqi
 * @Date: 2024-07-10 15:42:18
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-31 11:12:05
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
                  <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="closeCurrentPage">返回</el-button>
                  <el-button v-waves v-if="approvePermissionData.is_revoke" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="revokeCheck">撤回</el-button>
                  <div class="col inline-block fS16 ml_10">{{ workTitle }}</div>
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
                      :is-show-btn="approvePermissionData.is_reciew"
                      parent-component-name="CelebResultModule"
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
      <div>
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="pd10">
              <div class="kol_home pr kol_Accept_page">
                <PromotionAcceptance ref="PromotionAcceptance" parent-component-type="detailPage" @successCb="successCb" />
              </div>
            </el-col>
            <el-col v-if="+flagType === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :doc-model="docModel"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :back-btn-disable="true"
                :need-show-tab-name="needShowTabName"
                parent-component-name="PromotionAcceptanceDetail"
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
import FormApis from '@/api/commonPage/commonForm.js'
import { CheckUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import PromotionAcceptance from '@/views/kolPurchase/components/PromotionAcceptance'

import commonMixin from '@/utils/mixins/commonMixin.js'

export default {
  name: 'PromotionAcceptanceDetail',
  directives: { waves },
  components: {
    ApproveBtnGroup,
    DetailMultiTabsContainer,
    DetailPreNextBtn,
    PromotionAcceptance
  },
  mixins: [commonMixin],
  data() {
    const { backPath, id: detailId, type } = this.$route.query
    return {
      backPath,
      detailId,
      flagType: +type,
      detailLoading: false,
      btnPrev: false,
      btnNext: false,
      approvePermissionData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      formdata: {},
      logData: {},
      modular_key: 'celeb_work_result_order',
      docModel: 'CelebResultModule',
      queryName: 'GetCelebResultList',
      module: 'celeb',
      workTitle: '',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog']
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsRefreshBackNode: () => this.isRefreshBackNode
    }
  },

  mounted() {
    this.getDetail(this.detailId, 0)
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

  /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - GetPageList() 获取title数据
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
  methods: {
    getDetail() {
      const promotionData = {
        resultId: this.detailId
      }
      this.logData = {
        listQuery: {
          key: this.detailId,
          table: 'celeb_promote_work_result_tbl',
          serviceCode: 'celeb'
        }
      }
      const { PromotionAcceptance } = this.$refs
      PromotionAcceptance && PromotionAcceptance.handleGetDetail(promotionData)
      this.checkUserPermission()
      this.GetPageTurningId(this.detailId, 0)
    },

    successCb(acceptObj) {
      const { acceptanceFormdata: { doc_type_name, accept_no }} = acceptObj
      const workTitle = `推广验收 (${doc_type_name}) ${accept_no}`
      this.$set(this, 'workTitle', workTitle)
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
      spType === '99' ? this.successCheck() : this.rejectCheck()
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
          this.$refs.ApproveBtnGroup && this.$refs.ApproveBtnGroup.closeModal()
          this.handleArrowDown()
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
          this.$refs.ApproveBtnGroup && this.$refs.ApproveBtnGroup.closeModal()
          this.handleArrowDown()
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
        .catch(() => {})
    },

    // 关闭页面
    closeCurrentPage() {
      this.isShowSpModal = true
      this.$refs.ApproveBtnGroup && this.$refs.ApproveBtnGroup.closeModal()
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
