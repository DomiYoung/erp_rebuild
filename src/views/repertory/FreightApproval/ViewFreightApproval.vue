<template>
  <!-- 运费审批详情  v-loading="loading" -->
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <tag :scene="activeTableRow.oak_logistics_price_status_style">{{ activeTableRow.oak_logistics_price_status_name }}</tag>
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <!-- 草稿状态和已驳回状态才有去编辑按钮 -->
                  <el-button
                    v-if="+activeTableRow.oak_logistics_price_status === 0 || +activeTableRow.oak_logistics_price_status === 3 "
                    icon="el-icon-edit"
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="goToEditDetail">去编辑</el-button>
                  <!-- 待审核状态才有撤回按钮和提交人 -->
                  <el-button
                    v-waves
                    v-if="+activeTableRow.oak_logistics_price_status === 1 && +activeTableRow.is_audit=== 0 "
                    class="filter-item ml_10 hasIcon-btn color333"
                    type="default"
                    size="mini"
                    @click="handleRevoke">撤回</el-button>
                  <!-- 草稿状态和已驳回状态才有提交审批 -->
                  <el-button
                    v-waves
                    v-if="+activeTableRow.oak_logistics_price_status === 0 || +activeTableRow.oak_logistics_price_status === 3 "
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    size="mini"
                    @click="handleSubmitCustomerCheck">提交审批</el-button>
                  <!-- 草稿状态和已驳回状态才有提交审批 -->
                  <el-button
                    v-waves
                    v-if="+activeTableRow.oak_logistics_price_status === 0 || +activeTableRow.oak_logistics_price_status === 3 "
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="handlDelete" >删除</el-button>

                </el-col>
                <el-col :span="8" class="el-dropdown-container"/>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <!-- 待审核状态和审批人有这个权限 -->
                    <ApproveBtnGroup
                      ref="approveBtnGroup"
                      :is-show-btn-continue-approve="isShowContinueBtn"
                      :is-show-btn="orderFlag==3&&+activeTableRow.oak_logistics_price_status === 1 && +activeTableRow.is_audit=== 1"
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
              <!--  -->
              <OrderDetailInfo ref="orderDetailInfo" :obj-data="activeTableRow" @handleFreshThat="getDetail" @handleFreshCCFlow="handleFreshCCFlow" />
            </el-col>
            <el-col v-if=" +orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :modular_key="modular_key"
                :log-detail-type="'oak_logistics_price_config_detail_draft_tbl'"
                :is-show-tabs="true"
                :is-show-btn-continue-approve="isShowContinueBtn"
                :active-name="activeName"
                :is-show-sp-btn="orderFlag==3&&+activeTableRow.oak_logistics_price_status === 1 && +activeTableRow.is_audit=== 1"
                parent-component-name="ViewFreightApproval"
                log-type="oak_logistics_price_config_draft_tbl"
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
  GetDraftOakDetailList, // 查询详情
  RevokeForApproval, // 撤回审批
  SubmitApprove, // 通过审批
  SubmitReject, // 驳回审批
  DeleteDraftOakLogistics // 删除
} from '@/api/repertory/FreightApprovalTableList'
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import OrderDetailInfo from './components/OrderDetailInfo' // 查看明细
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import { deepClone } from '@/utils/index'

export default {
  name: 'ViewFreightApproval',
  directives: { waves },
  components: {
    OrderDetailInfo,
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
      orderFlag: 3, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      btnPrev: false,
      btnNext: false,
      rejectToCustomerAuditFormdata: {},
      loading: true,
      modular_key: 'oak_logistics_price_apply',
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      activeName: 'approveAndComment',
      isRefreshJJflow: false, // 是否刷新审批流程
      isSubmitAgainConfirm: false, // 是否需要二次确认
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
    deepClone,
    checkPermissionByMeta,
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
      GetDraftOakDetailList({
        id: this.detailId,
        offset
      }).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          console.log('this', this)
          if (this.detailId !== response.data.res_content.info.id) {
            this.editRoute(response.data.res_content.info.id)
          }
          const info = deepClone(response.data.res_content.info)
          console.log(info)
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
      // eslint-disable-next-line one-var
      const route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.$route.query.backUrl,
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
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'freightApprovalTableList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'freightApprovalTableList'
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
            RevokeForApproval({
              business_id: row.id,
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
     * @description: 删除
     * @param {type}
     * @return {type}
     */
    handlDelete() {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否确认删除? ')]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            DeleteDraftOakLogistics({
              id: row.id
            }).then(res => {
              done()
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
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
     * @description: 去编辑
     * @param {*}
     * @return {*}
     */
    goToEditDetail() {
      this.$router.push({
        path: 'createFreightApproval',
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          backUrl: 'freightApprovalTableList'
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
      this.rejectToCustomerAuditFormdata.business_id = this.activeTableRow.id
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
