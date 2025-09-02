<!--
 * @Author: your name
 * @Date: 2021-01-22 13:15:32
 * @LastEditTime: 2022-05-13 15:48:47
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\distribution\ViewFxOrder.vue
-->
<template>
  <!-- 分销订单详情 -->
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <span class="statusColor">{{ activeTableRow.notdispose? "暂不处理" : typeList[activeTableRow.trade_status] }}</span>
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <!-- 收款状态为未收款(receipt_confirm_status == 0) 且状态为草稿(trade_status =='0')，才有去编辑按钮 -->
                  <el-button
                    v-if="((activeTableRow.trade_status === '0' || activeTableRow.trade_status === '15' ||
                      activeTableRow.trade_status === '22')&&(activeTableRow.receipt_confirm_status==='0')
                    )"
                    icon="el-icon-edit"
                    class="filter-item saveBtn hasIcon-btn primary-btn"
                    size="mini"
                    @click="goToEditDetail">去编辑</el-button>
                  <el-button
                    v-waves
                    v-if="activeTableRow.trade_status === '10' ||
                      activeTableRow.trade_status === '20' ||
                    activeTableRow.trade_status === '25'"
                    class="filter-item ml_10 hasIcon-btn color333"
                    type="default"
                    size="mini"
                    @click="handleRevoke">撤销审核</el-button>
                  <el-button
                    v-waves
                    v-if="(activeTableRow.trade_status === '0' ||
                    activeTableRow.trade_status === '15' || activeTableRow.trade_status === '22') && activeTableRow.shop_no!='131'"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    size="mini"
                    @click="handleSubmitCustomerCheck">提交审批</el-button>
                  <el-button v-waves v-show="activeTableRow.trade_status == 0 && activeTableRow.notdispose!=1 " class="filter-item saveBtn ml_10 hasIcon-btn primary-btn" size="mini" @click="detailsProcessing">暂不处理</el-button>

                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center">
                    <el-dropdown trigger="click" style="" placement="bottom-start">
                      <span class="el-dropdown-link">
                        操作
                        <i class="el-icon-arrow-down el-icon--right"></i>
                      </span>
                      <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item v-if="orderFlag!=='1'&&checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions) ==='9'&&(+activeTableRow.trade_status !== 10)" size="mini" icon="el-icon-copy-document" @click.native="handleCopyDetail(activeTableRow)">
                          <span>复制</span>
                        </el-dropdown-item>
                        <el-dropdown-item v-if="activeTableRow.trade_status < 30 && activeTableRow.trade_status!=='5'" size="mini" icon="el-icon-circle-close" @click.native="handleCancelOrder">
                          <span>取消订单</span>
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <el-button
                      v-waves
                      v-if="activeTableRow.HasPower>0&&(checkPermissionByMeta('financeCheck',this.$route.meta.page_functions)=='9' && activeTableRow.trade_status == '25')"
                      :loading="forceLoading"
                      class="filter-item approve hasIcon-btn primary-btn"
                      type="success"
                      icon="el-icon-success"
                      @click="handleForceFinanceCheck()"
                    >强制财审</el-button>
                    <ApproveBtnGroup
                      ref="approveBtnGroup"
                      :is-show-btn-continue-approve="isShowContinueBtn"
                      :is-show-btn="orderFlag==3&&+activeTableRow.HasPower>0 && (activeTableRow.trade_status === '10' || activeTableRow.trade_status === '20')"
                      @spBtnOprFunc="spBtnOprFunc" />
                    <DetailPreNextBtn
                      v-if="orderFlag==3"
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="loading"
                      @handleArrowDown="handleArrowDown"
                      @handleArrowUp="handleArrowUp" />
                  </div>
                </el-col>

              </el-row>

            </el-col>
            <el-col v-if="orderFlag>1" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center"/>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <OrderDetailInfo ref="orderDetailInfo" :obj-data="activeTableRow" @handleFreshThat="getDetail" @handleFreshCCFlow="handleFreshCCFlow"/>
            </el-col>
            <el-col v-if=" +orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :modular_key="modular_key"
                :log-detail-type="'bcst_yearly_draft_plan_detail_tbl'"
                :is-show-tabs="true"
                :is-show-btn-continue-approve="isShowContinueBtn"
                :is-show-sp-btn="orderFlag==3&&+activeTableRow.HasPower>0&& (activeTableRow.trade_status === '10' || activeTableRow.trade_status === '20')"
                :active-name="activeName"
                parent-component-name="ViewFxOrder"
                log-type="ManualOrder"
                @spBtnOprFunc="spBtnOprFunc">
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>

      </div>
      <div class="footer"></div>
    </div>
    <!-- 强制财审模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisibleFinanceCheck" :before-close="handleCloseFinanceCheck" :append-to-body="true" title="强制财审" width="800px">
      <ForceFinanceReview v-if="dialogTableVisibleFinanceCheck" ref="ForceFinanceReview" :flag="1" :id="0" :obj-data="activeTableRow" @handleCloseFinanceCheck="handleCloseFinanceCheck"/>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetOrderWithPageTurning,
  CancelOrder,
  SetOrderToNotDispose, // 暂不处理
  SubmitApprove,
  RevokeApply,
  SubmitReject
} from '@/api/order'
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import OrderDetailInfo from './components/OrderDetailInfo' // 查看明细
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Sticky from '@/components/Sticky'
import Contextmenu from '@/components/Contextmenu'
import ForceFinanceReview from './components/ForceFinanceReview' // 强制财审
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import { number_format, parseTime, deepClone } from '@/utils/index'

export default {
  name: 'ViewFxOrder',
  directives: { waves },
  components: {
    OrderDetailInfo,
    Contextmenu,
    Sticky,
    ForceFinanceReview,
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
      activeTableRow: {}, //
      detailId: this.$route.query.id,
      orderFlag: 3, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      btnPrev: false,
      btnNext: false,
      rejectToCustomerAuditFormdata: {},
      typeList: {
        '0': '草稿',
        '5': '已作废',
        '10': '待一级客审',
        '15': '一级客审驳回',
        '20': '待二级客审',
        '22': '二级客审驳回',
        '25': '待财审',
        '30': '已审核',
        '35': '推单失败',
        '40': '待发货',
        '50': '已发货',
        '60': '已完成'
      },
      dialogTableVisibleFinanceCheck: false, // 强制财审
      forceLoading: false, // 强制财审Loading
      cancelOrderFormData: {
        reason: '' // 订单取消原因
      },
      modular_key: 'fx_manual_order_apply',
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      logData: {},
      activeName: 'approveAndComment',
      isRefreshJJflow: false, // 是否刷新审批流程
      isSubmitAgainConfirm: true, // 是否需要二次确认
      isShowContinueBtn: true // 是否显示继续审核下一条操作按钮
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsSubmitAgainConfirm: () => this.isSubmitAgainConfirm
    }
  },
  watch: {},
  created() {
    console.log('111111111111111')
    console.log()
    this.$route.query.id && this.getDetail(this.detailId, 0)
  },
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit, data } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
      }
    })
  },
  methods: {
    number_format,
    parseTime,
    deepClone,
    checkPermissionByMeta,
    // 暂不处理
    detailsProcessing() {
      SetOrderToNotDispose({ order_id: this.$route.query.id }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '处理成功！'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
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
    /**
     * @description: 请求详情
     * @param {type}
     * @return {type}
     */
    getDetail(id, offset) {
      this.loading = true
      GetOrderWithPageTurning({
        id: this.detailId,
        offset
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          if (this.detailId !== response.data.res_content.info.id) {
            this.editRoute(response.data.res_content.info.id)
          }
          // this.$set(this.activeTableRow,'buyer_nick',response.data.res_content.info.buyer_nick)
          // this.activeTableRow = response.data.res_content.info;
          const info = deepClone(response.data.res_content.info)
          this.$set(this, 'activeTableRow', info)
          this.btnNext = response.data.res_content.enable_forward
          this.btnPrev = response.data.res_content.enable_backforward
          this.detailId = response.data.res_content.info.id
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
      let route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        linkStr1 = 't=' + route.query.t,
        // link = this.$route.fullPath.replace(linkStr1,'t='+ '3434')

        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.$route.query.backUrl,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'distributionOrderList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'distributionOrderList'
        }
      })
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
     * @description: 撤销审核
     * @param {type}
     * @return {type}
     */
    handleRevoke() {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否撤销审核? ')]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            RevokeApply({
              id: row.id,
              modular_key: this.modular_key
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '撤销成功！'
                })
                this.closeCurrentPage()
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
      }).catch(action => {})
    },
    /**
     * @description: 强制财审窗口关闭
     * @param {type}
     * @return {type}
     */
    handleCloseFinanceCheck() {
      this.dialogTableVisibleFinanceCheck = false // 强制财审关闭
    },
    /**
     * @description: 强制财审
     * @param {type}
     * @return {type}
     */
    handleForceFinanceCheck(row) {
      this.dialogTableVisibleFinanceCheck = true
    },
    /**
     * @description: 查看 财审未通过原因
     * @param {type}
     * @return {type}
     */
    getUnpassMessageDetail(item) {
      this.unpassMessageLoading = true
      this.finace_unpass_execute_time = '' // 弹框内时间
      this.unpassMessage = []
      GetFinanceErrorInfo({
        trade_no: item.trade_no
      }).then(response => {
        this.unpassMessageLoading = false
        if (response.data.res_status_code == 0) {
          const { error_list, execute_time } = response.data.res_content
          this.finace_unpass_execute_time = execute_time // 弹框内时间
          this.unpassMessage =
            error_list &&
            error_list.reduce((pre, cur, currentIndex) => {
              // 未通过原因列表
              const { error_type_name, error_msg, id } = cur
              pre.push({
                error_type_name,
                error_msg,
                id: currentIndex
              })
              return pre
            }, [])
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 去编辑
     * @param {*}
     * @return {*}
     */
    goToEditDetail() {
      this.$router.push({
        path: 'createFxOrder',
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          backUrl: 'distributionOrderList'
        }
      })
    },
    /**
     * @description: 提交审核
     * @param {*}
     * @return {*}
     */
    handleSubmitCustomerCheck() {
      this.$refs.orderDetailInfo.handleSubmitCustomerCheck(
        this.activeTableRow,
        this.modular_key
      )
    },
    handleFreshCCFlow() {
      this.isRefreshJJflow = true
    },
    /**
     * @description: 复制详情
     * @param {type}
     * @return {type}
     */
    handleCopyDetail(row) {
      this.$router.push({
        path: 'createFxOrder',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 4, // 1 新增 2 修改 3 查看 4复制
          backUrl: 'distributionOrderList'
        }
      })
    },
    /**
     * @description: 取消订单
     * @param {type}
     * @return {type}
     */
    handleCancelOrder() {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否取消订单? ')]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            this.cancelAuditLoading = true
            CancelOrder({
              id: row.id,
              trade_no: row.trade_no,
              op_type: 2,
              reason: this.cancelOrderFormData.reason
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '取消成功！'
                })
                this.successCallback()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
              this.cancelAuditLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(action => {})
    },
    /**
     * @description: 获取当前单子 对应的审核 是否继续下一条的勾选状态
     * @param {*} statusChecked 99 同意 10 驳回
     * @return {*}
     */
    getStatusContinueChecked(status) {
      const pathKey = this.$route && this.$route.path || ''
      // 点击确定之后 根据当前状态 保存当前状态下之后是否继续
      const isBool = sessionStorage.getItem(pathKey + status) === 'true'
      this.isShowContinueBtn ? isBool ? this.handleArrowDown()
        : (() => {
          this.getDetail(this.detailId, 0)
          this.isRefreshJJflow = true // 是否刷新审批流程
        })() : this.getDetail(this.detailId, 0)
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    successCallback() {
      this.closeCurrentPage()
    },
    // 审批按钮组件
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      this.rejectToCustomerAuditFormdata = Object.assign(
        {},
        { remark: spBtnFormData.reason }
      )
      this.rejectToCustomerAuditFormdata.id = this.activeTableRow.id
      this.rejectToCustomerAuditFormdata.modular_key = this.modular_key // 审批记录模块名
      spType === '99' ? this.successCheck() : this.rejectCheck()
    },
    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      // 通过
      SubmitApprove(this.rejectToCustomerAuditFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.isShowSpModal = true
          // this.isRefreshJJflow = true // 是否刷新审批流程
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
      SubmitReject(this.rejectToCustomerAuditFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.isShowSpModal = true
          // this.isRefreshJJflow = true // 是否刷新审批流程
          this.getStatusContinueChecked('10')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.hlDetail-card-class.padding-10-container.app-container {
  overflow: auto;
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
  /deep/.el-tabs {
    /deep/.el-form-item--mini .el-form-item__content {
      line-height: 28px;
    }
  }
}
</style>
