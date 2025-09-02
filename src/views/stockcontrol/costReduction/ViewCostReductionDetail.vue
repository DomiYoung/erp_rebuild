<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <tag :scene="activeTableRow.order_model_status_style">{{ activeTableRow.order_model_status_name }}</tag>
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>

                  <!-- 草稿状态才有去编辑按钮 -->
                  <el-button
                    v-if="+activeTableRow.order_model_status === 0 "
                    icon="el-icon-edit"
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="goToEditDetail">去编辑</el-button>

                  <!-- 待审核状态且有撤回权限才有撤回按钮 -->
                  <el-button
                    v-waves
                    v-if="+activeTableRow.order_model_status === 1&&approvePermissionData.is_revoke"
                    class="filter-item ml_10 hasIcon-btn color333"
                    type="default"
                    size="mini"
                    @click="revokeCheck">撤回</el-button>

                  <!-- 草稿状态才有提交审批 -->
                  <el-button
                    v-waves
                    v-if="+activeTableRow.order_model_status === 0 "
                    :loading="onSubmitCheckLoading"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    size="mini"
                    @click="onSubmitCheck">提交审批</el-button>

                  <!-- 草稿状态(待审核状态且不是审批人)已审核状态才有复制按钮 -->
                  <el-button
                    v-if="+activeTableRow.order_model_status === 0 || (+activeTableRow.order_model_status === 1&&!approvePermissionData.is_reciew)|| +activeTableRow.order_model_status === 2"
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="handleCopyDetail"
                  >复制</el-button>

                </el-col>
                <el-col :span="8" class="el-dropdown-container"/>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <!-- 待审核状态和审批人有这个权限 -->
                    <span v-if="approvePermissionData.is_reciew&& +activeTableRow.order_model_status === 1" class="fz-13">待您审批：</span>
                    <ApproveBtnGroup
                      v-if="approvePermissionData.is_reciew && +activeTableRow.order_model_status === 1"
                      ref="ApproveBtnGroup"
                      :id="detailId"
                      :modular_key="modular_key"
                      :back-btn-disable="true"
                      :is-show-btn="approvePermissionData.is_reciew"
                      parent-component-name="ViewCostReductionDetail"
                      @spBtnOprFunc="spBtnOprFunc" />
                    <DetailPreNextBtn
                      v-if="orderFlag==3"
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="loading || jjflowModalIsShow"
                      @handleArrowDown="handleArrowDown"
                      @handleArrowUp="handleArrowUp" />
                </div></el-col>

              </el-row>

            </el-col>
            <el-col v-if="orderFlag>1" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center"/>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="border-right-container">
              <CreateCostReductionInfo ref="CreateCostReductionInfo" :order-flag="orderFlag" :obj-data="activeTableRow" />
            </el-col>
            <el-col v-if=" +orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :modular_key="modular_key"
                :doc-model="docModel"
                :active_status="activeTableRow.order_model_status"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :is-show-tabs="true"
                :active-name="activeName"
                :is-show-sp-btn="orderFlag==3&&approvePermissionData.is_reciew&& +activeTableRow.order_model_status === 1"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                parent-component-name="ViewCostReductionDetail"
                @spBtnOprFunc="spBtnOprFunc">
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>

            </el-col>
          </el-row>

        </el-card>
        <!-- 提交审批选择部门 -->
        <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc"/>

      </div>
      <div class="footer"></div>
    </div>

  </div>
</template>
<script>

import {
  GetPurchaseBasePriceById
} from '@/api/costReduction/costReductionTableList'
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import lowCodeApis from '@/api/commonPage/commonForm'
import { CheckUserPower, ViewLog, SendBack } from '@/api/common'
import CreateCostReductionInfo from './components/CreateCostReductionInfo' // 查看明细
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import Approvedepartment from '@/components/Approvedepartment'
import { deepClone } from '@/utils/index'
import { mapGetters } from 'vuex'
export default {
  name: 'ViewCostReductionDetail',
  directives: { waves },
  components: {
    CreateCostReductionInfo,
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    DetailPreNextBtn,
    Approvedepartment
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      detailId: this.$route.query.id,
      backPath: this.$route.query.backPath,
      orderFlag: 3, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      btnPrev: false,
      btnNext: false,
      loading: false,
      approveData: {},
      modular_key: 'cost_down_base_price_jjflow',
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      activeName: 'approveAndComment',
      isRefreshJJflow: false, // 是否刷新审批流程
      isSubmitAgainConfirm: false, // 是否需要二次确认
      // isShowContinueBtn: true, // 是否显示继续审核下一条操作按钮
      docModel: 'CostDownBasePrice',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      logData: {},
      approvePermissionData: {},
      module: 'erp',
      flowOperationData: {
        docModel: 'CostDownBasePrice',
        id: +this.$route.query.id
      }, // 审批回调数据
      onSubmitCheckLoading: false,
      FlowForm: {}

    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsSubmitAgainConfirm: () => this.isSubmitAgainConfirm
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    ...mapGetters(['jjflowModalIsShow'])
  },
  watch: {},

  created() {
    if (this.orderFlag !== 1) this.getDetail()
    if (this.orderFlag === 3 && this.$route.query.id) this.GetPageTurningId(this.detailId, 0)
  },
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
    deepClone,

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
        return
      }
      this.GetPageTurningId(this.detailId, 1)
    },

    /**
     * @description: 上下翻页
     * @param {type}
     * @return {type}
     */
    GetPageTurningId(Id, offset) {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: +Id,
        offset,
        queryName: 'CostDownBasePriceGetPageList'
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.GetPageTurningId({
        ...paramsData
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          // 不为0时更新detailId和路由
          const res_content = response.data.res_content
          this.btnNext = res_content.enable_forward
          this.btnPrev = res_content.enable_backforward
          if (offset !== 0) {
            this.detailId = res_content.info
            this.getDetail()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 请求详情
     * @param {type}
     * @return {type}
     */
    getDetail() {
      this.loading = true
      GetPurchaseBasePriceById({
        id: this.detailId
      }).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          this.editRoute(response.data.res_content.id)
          const info = deepClone(response.data.res_content)
          this.$set(this, 'activeTableRow', info)
          this.detailId = response.data.res_content.id
          if (this.orderFlag === 3) {
            this.checkUserPermission()
            this.logData = {
              listQuery: {
                key: this.detailId,
                table: 'cost_down_base_price_tbl',
                serviceCode: this.module
              }
            }
          }
          // 刷新审批流
          this.isRefreshJJflow = true
          if ((this.orderFlag === 3 || this.orderFlag === 2) && this.detailId) this.addViewLog(this.detailId) // 详情和编辑状态 记录查阅日志
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    editRoute(Id) {
      // eslint-disable-next-line one-var
      const route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backPath: this.$route.query.backPath,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      // this.$store.dispatch('editVisitedViews', route)
    },

    /**
     * @description: 获取审批权限
     * @param {*}
     * @return {*}
     */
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
     * @description: 添加查阅记录
     * @param {*}
     * @return {*}
     */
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

    /**
     * @description:  提交审批
     * @param {*}
     * @return {*}
     */

    onSubmitCheck() {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: this.detailId
      })
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.onSubmitCheckLoading = true
      lowCodeApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.onSubmitCheckLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getDetail()
          this.$set(this, 'FlowForm', {}) // 成功了之后清掉 FlowForm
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
      this.onSubmitCheck() // 提交审批
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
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
    /**
     * @description: 更多操作
     * @param {*}
     * @return {*}
     */

    handleMore() {
      this.$refs.menuMore.openMenu('', '', 'click')
    },

    /**
     * @description: 去编辑
     * @param {*}
     * @return {*}
     */
    goToEditDetail() {
      this.$router.push({
        path: 'createCostReduction',
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          backPath: 'costReductionTableList'
        }
      })
    },

    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    successCallback() {
      this.closeCurrentPage()
    },

    /**
     * @description: 操作：同意/驳回/退回
     * @param {*}
     * @return {*}
     */
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      spType === '100' ? this.sendBack() : spType === '99' ? this.successCheck() : this.rejectCheck()
    },

    /**
     * @description: 审批流回调事件
     * @param {*}
     * @return {*}
     */
    spCallBack() {
      this.isShowSpModal = true
      this.$refs['ApproveBtnGroup'].closeModal()
      // this.closeCurrentPage()
      this.getDetail()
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
        node_id: this.approveData.node_id,
        remark: this.approveData.reason
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.spCallBack()
        } else {
          this.$refs['ApproveBtnGroup'].closeModal()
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
        id: this.detailId,
        remark: this.approveData.reason || '',
        docModel: this.docModel
      }

      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.commonApprove(
        { ...paramsData }
      ).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.spCallBack()
        } else if (+res.data.res_status_code === 50001) {
          this.$alert(res.data.res_message + '，确定后将自动驳回', '黑名单客户', {
            confirmButtonText: '确定',
            callback: action => {
              if (action && action === 'confirm') {
                this.rejectCheck()
              } else if (action && action === 'cancel') {
                this.spCallBack()
              }
            }
          })
        } else {
          this.$refs['ApproveBtnGroup'].closeModal()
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
        id: this.detailId,
        remark: this.approveData.reason || '',
        docModel: this.docModel
      }
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.commonReject({ ...paramsData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.spCallBack()
        } else {
          this.$refs['ApproveBtnGroup'].closeModal()
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 撤回
     * @param {*}
     * @return {*}
     */
    revokeCheck() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: { ...this.flowOperationData }
            }
            lowCodeApis.commonReCall({
              ...params
            }).then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '撤回成功！'
                })
                // this.closeCurrentPage()
                this.getDetail()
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

    /**
     * @description: 复制详情
     * @param {type}
     * @return {type}
     */
    handleCopyDetail(row) {
      this.$router.push({
        path: 'createCostReduction',
        query: {
          id: this.detailId,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 4, // 1 新增 2 修改 3 查看 4复制
          backPath: 'costReductionTableList'
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.border-right-container{
  padding: 20px;
}
</style>
