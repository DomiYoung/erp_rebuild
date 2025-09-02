<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <tag v-if="baseInfo.mould_order_status" :scene="changeType(activeTableRow,baseInfo.mould_order_status,'status',['name','style_label'])[1] ">{{ changeType(activeTableRow,baseInfo.mould_order_status,'status',['name','style_label'])[0] }}</tag>
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <!-- 第一个审批流草稿状态才有去编辑按钮，可以编辑头表和明细表的数据 -->
                  <!-- 第二个审批流待达标状态有去编辑按钮，只能编辑明细表的数据 -->
                  <el-button
                    v-if="+activeTableRow.status === 0 || +activeTableRow.status === 20"
                    icon="el-icon-edit"
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="goToEditDetail">去编辑</el-button>

                  <!-- 草稿状态才有提交审批 -->
                  <el-button
                    v-waves
                    v-if="+activeTableRow.status === 0 "
                    :loading="onSubmitCheckLoading"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    size="mini"
                    @click="onSubmitCheck">提交审批</el-button>

                  <!-- 待合同确认且有撤回权限才有撤回按钮  -->
                  <el-button
                    v-waves
                    v-if="+activeTableRow.status === 10 && approvePermissionData.is_revoke"
                    class="filter-item ml_10 hasIcon-btn color333"
                    type="default"
                    size="mini"
                    @click="revokeCheck">撤回</el-button>

                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center">
                    <el-dropdown v-if="+orderFlag=== 3" trigger="click" placement="bottom-start">
                      <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                      <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item v-if="+activeTableRow.status== 0 || +activeTableRow.status== 20" icon="el-icon-delete" @click.native="handleNullify">作废</el-dropdown-item>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <!-- 第一个审批流 待确认合同(10)和审批人有这个权限 -->
                    <!-- 第二个审批流 已达标(30) 待返款(50)和审批人有这个权限 -->
                    <span v-if="approvePermissionData.is_reciew && (+activeTableRow.status === 10||+activeTableRow.status === 30 ||+activeTableRow.status === 50)" class="fz-13">待您审批：</span>
                    <ApproveBtnGroup
                      v-if="approvePermissionData.is_reciew && (+activeTableRow.status === 10||+activeTableRow.status === 30 ||+activeTableRow.status === 50)"
                      ref="ApproveBtnGroup"
                      :id="detailId"
                      :modular_key="modular_key"
                      :back-btn-disable="false"
                      :is-show-btn="approvePermissionData.is_reciew"
                      parent-component-name="ViewMoldRefuldDetail"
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
              <MoldRefundComponent ref="MoldRefundComponent" :order-flag="orderFlag" :obj-data="activeTableRow" />
            </el-col>
            <el-col v-if=" +orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <!-- 第一个审批流 待确认合同和审批人有这个权限 -->
              <!-- 第二个审批流 已达标(30) 待返款(50)和审批人有这个权限 -->
              <DetailMultiTabsContainer
                v-if="detailId && modular_key"
                :id="detailId"
                :modular_key="modular_key"
                :doc-model="JJFlowdocModel"
                :active_status="activeTableRow.status"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :is-show-tabs="true"
                :active-name="activeName"
                :is-show-sp-btn="orderFlag==3 && approvePermissionData.is_reciew && (+activeTableRow.status === 10||+activeTableRow.status === 30 ||+activeTableRow.status === 50)"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="false"
                parent-component-name="ViewMoldRefuldDetail"
                @spBtnOprFunc="spBtnOprFunc">
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>

            </el-col>
          </el-row>
        </el-card>

      </div>
      <div class="footer"></div>
    </div>

  </div>
</template>
<script>
import {
  GetMouldOrderDetails
} from '@/api/moldInformation'
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import lowCodeApis from '@/api/commonPage/commonForm'
import { CheckUserPower, ViewLog, SendBack } from '@/api/common'
import { GetBaseData } from '@/api/common'
import MoldRefundComponent from './components/MoldRefundComponent' // 查看明细
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import { deepClone, changeType } from '@/utils/index'
import ApiForm from '@/api/commonPage/commonForm.js'
import { mapGetters } from 'vuex'
export default {
  name: 'ViewMoldRefuldDetail',
  directives: { waves },
  components: {
    MoldRefundComponent,
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    DetailPreNextBtn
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
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      activeName: 'approveAndComment',
      isRefreshJJflow: false, // 是否刷新审批流程
      isSubmitAgainConfirm: false, // 是否需要二次确认
      // isShowContinueBtn: true, // 是否显示继续审核下一条操作按钮
      docModel: 'MouldOrder',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      logData: {},
      approvePermissionData: {},
      module: 'erp',
      flowOperationData: {
        docModel: 'MouldOrder',
        id: +this.$route.query.id
      }, // 审批回调数据
      onSubmitCheckLoading: false,
      baseInfo: {}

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
    /**
     * 计算属性判断该用那个审批流 modular_key
     * 状态是已达标(30)以后，且不是未达标(40)  ==> 调用第二个审批流
     * 无需返款且状态是已完成调用第一个审批流
     * 第一个审批流  mould_rebates_first_apply
     * 第二个审批流  mould_rebates_last_apply (需要返款)
     */
    modular_key() {
      if (Object.keys(this.activeTableRow).length !== 0) {
        return (this.activeTableRow.rebates_state === 'Y' && this.activeTableRow.status > 29 && this.activeTableRow.status !== 40) ? 'mould_rebates_last_apply' : 'mould_rebates_first_apply'
      }
    },
    /**
     * 计算属性判断该用那个审批流 JJFlowdocModel ()
     * 状态是已达标(30)以后，且不是未达标(40)  ==> 调用第二个审批流
     * 无需返款且状态是已完成调用第一个审批流
     * 第一个审批流  MouldOrder
     * 第二个审批流  MouldOrderLastJJFlow (需要返款)
     */

    JJFlowdocModel() {
      return (this.activeTableRow.rebates_state === 'Y' && this.activeTableRow.status > 29 && this.activeTableRow.status !== 40) ? 'MouldOrderLastJJFlow' : 'MouldOrder'
    },

    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    ...mapGetters(['jjflowModalIsShow'])
  },
  watch: {},

  created() {
    if (this.orderFlag !== 1) this.getDetail()
    if (this.orderFlag === 3 && this.$route.query.id) this.GetPageTurningId(this.detailId, 0)
    if (this.orderFlag === 3 && this.$route.query.id) this.getInfo()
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
    changeType,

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
        queryName: 'GetMouldOrderPageList'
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
      GetMouldOrderDetails({ id: this.detailId }).then(response => {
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
                table: 'mould_rebates_order_tbl',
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
       * @description: 获取下拉数据源
       * @return {*}
       */
    getInfo() {
      GetBaseData({ codetypes: 'mould_order_status' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
        docModel: this.JJFlowdocModel,
        id: this.detailId
      })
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
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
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
     * @description: 去编辑
     * @param {*}
     * @return {*}
     */
    goToEditDetail() {
      this.$router.push({
        path: 'createMoldRefund',
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          backPath: 'moldRefundTableList'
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
      // SendBack({
      //   biz_order_id: this.detailId.toString(),
      //   modular_key: this.modular_key,
      //   node_id: this.approveData.node_id,
      //   remark: this.approveData.reason
      // }).then(async(response) => {
      //   if (response.data.res_status_code === '0') {
      //     this.$message({
      //       type: 'success',
      //       message: '退回成功！'
      //     })
      //     this.spCallBack()
      //   } else {
      //     this.$refs['ApproveBtnGroup'].closeModal()
      //     this.$message({
      //       type: 'error',
      //       message: response.data.res_message
      //     })
      //   }
      // })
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
        docModel: this.JJFlowdocModel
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
        docModel: this.JJFlowdocModel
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
     * @description: 作废
     * @return {*}
     */
    handleNullify(index, row) {
      this.$confirm('确认作废?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          var data = {}
          data = Object.assign({}, this.activeTableRow)
          data.IsNeedCancellation = true
          const params = {
            docModel: 'MouldOrder',
            formData: JSON.stringify({ ...data })
          }
          const paramsObj = {
            module: 'erp',
            params: { ...params }
          }
          ApiForm['SaveDocument'](paramsObj).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '作废成功！'
              })
              this.getDetail()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 5000
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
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
