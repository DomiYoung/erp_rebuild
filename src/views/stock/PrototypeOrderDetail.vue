<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <tag :is-text="true" :scene="changeType(formdata)[1]">{{ changeType(formdata)[0] }}</tag>
                  <span style="font-size:12px" class="bold">订单号:{{ formdata.trade_no }}</span>
                  <el-button
                    v-if="environment!=='production'"
                    size="mini"
                    type="success"
                    @click="syncToFront()"
                  >同步到前置表</el-button>
                  <el-button
                    v-if="+formdata.really_trade_status === 0 && formdata.audit_status=='2'"
                    size="mini"
                    type="primary"
                    @click="submitForm()"
                  >支付宝支付</el-button>
                  <el-button
                    v-if=" false && +formdata.really_trade_status === 0 && formdata.audit_status=='2'"
                    size="mini"
                    type="success"
                    @click="submitForm()"
                  >微信支付</el-button>
                  <el-button v-if=" +formdata.audit_status === 1" size="mini" class="hasIcon-btn color333" type="default" @click="cancelOrder()">取消订单</el-button>
                  <!-- <el-button size="mini" disabled type="warning" @click="onekeyLibrary()">一键入库</el-button> -->
                  <!-- <el-button size="mini" class="hasIcon-btn color333" type="default" @click="anotherOrder()">再来一单</el-button> -->
                  <el-button size="mini" class="hasIcon-btn color333" type="default" @click="closeCurrentPage()">返回</el-button>
                </el-col>
                <el-col :span="4" class="el-dropdown-container">
                  <div class="flex_center_center"></div>
                </el-col>
                <el-col :span="8">
                  <el-row :gutter="2" type="flex" justify="end" class="flex_end_center pd0_5">
                    <ApproveBtnGroup
                      ref="approveBtnGroup"
                      :is-show-btn=" +formdata.audit_status === 1 && approvePermissionData.is_reciew "
                      :is-show-btn-continue-approve="isShowContinueBtn"
                      parent-component-name="PrototypeOrderDetail"
                      @spBtnOprFunc="spBtnOprFunc"
                    />
                    <DetailPreNextBtn
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="loading || jjflowModalIsShow"
                      @handleArrowDown="handleArrowDown"
                      @handleArrowUp="handleArrowUp"
                    />
                  </el-row>
                </el-col>

              </el-row>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center" />
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row>
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <div v-if="formdata" class="information">
                <div class="detail_header bold">购买信息:</div>
                <el-row class="detail_body">
                  <el-col :span="18">
                    <!-- <p class="flex_start_center">
                      <span style="width:60px;font-weight:bold">订单号：</span>
                      <span>{{ formdata.trade_no }}</span>
                    </p> -->
                    <p class="flex_start_center">
                      <span style="width:60px;font-weight:bold">发货仓库：</span>
                      <span>{{ formdata.warehouse_name }}</span>
                    </p>
                    <p class="flex_start_center">
                      <span style="width:60px;font-weight:bold">收件人：</span>
                      <span>{{ formdata.receiver_name }} &nbsp;&nbsp;{{ formdata.receiver_mobile }}</span>
                    </p>
                    <p
                      v-if="formdata.receiver_address && (formdata.receiver_address.indexOf('盛夏路500') >= 0 || formdata.receiver_address.indexOf('星峰企业园')>= 0)"
                      class="flex_start_center"
                      style="background:#a8cdd4;color:red;padding:20px;font-size:16px;font-weight:bold"
                    >
                      <span style="width:120px;font-weight:bold">收件地址：</span>
                      <span>{{ formdata.receiver_area }}{{ formdata.receiver_address }}</span>
                    </p>
                    <p v-else class="flex_start_center">
                      <span style="width:60px;font-weight:bold">收件地址：</span>
                      <span>{{ formdata.receiver_area }}{{ formdata.receiver_address }}</span>
                    </p>
                    <div class="flex_start_center">
                      <span style="width:60px;font-weight:bold">下单备注：</span>
                      <p><span>{{ formdata.seller_memo }}</span> </p>
                      <p><span>{{ formdata.buyer_message }}</span> </p>
                    </div>
                    <p class="flex_start_center">
                      <span style="width:60px;font-weight:bold">附件：</span>
                      <UploadFile id="logo" :files="formdata.file_path" :is-allow="false" :accepted-files="'.jpg,.png'" :max-files="5" />
                    </p>
                  </el-col>
                  <el-col :span="6" class="">
                    <div v-if="isShowRepeatTag" class="warning-container fr">
                      <span>寄样重复</span>
                    </div>
                  </el-col>
                </el-row>
              </div>
              <el-row class="import-opr-container">
                <!-- 查看状态 以及 完善状态时不可修改 -->
                <el-col :span="24" class="right-opr-container">
                  <el-button
                    v-if="isShowRepeatTag"
                    v-waves
                    class="filter-item hasIcon-btn"
                    round
                    type="default"
                    @click="viewOrder"
                  >
                    查看重复订单
                  </el-button>

                </el-col>
              </el-row>
              <el-table key="1" :data="formdata.detail_list" :row-class-name="tableRowClassName" border fit highlight-current-row style="width: 100%;" height="333">
                <el-table-column label="商品编码" align="left" prop="wdt_spec_no" width="120">
                  <template slot-scope="scope">
                    <span>{{ scope.row.wdt_spec_no }}</span>
                  </template>
                </el-table-column>
                <el-table-column :show-overflow-tooltip="true" label="商品名称" align="left" prop="goods_name">
                  <template slot-scope="scope">
                    <span>{{ scope.row.goods_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="申请数量" prop="num" width="120" align="right">
                  <template slot-scope="scope">
                    <span>{{ scope.row.num }}</span>
                  </template>
                </el-table-column>
                <!-- <el-table-column label="总金额" prop="price" width="160" align="right">
                  <template slot-scope="scope">
                    <span>{{ amountFormat( scope.row.num * scope.row.price ) }}</span>
                  </template>
                </el-table-column> -->
                <el-table-column
                  v-if="isShowRepeatTag"
                  label="寄样订单数"
                  prop="repeatGoodsCount"
                  width="120"
                  align="right"
                >
                  <template slot-scope="scope">
                    <span>{{ scope.row.repeatGoodsCount }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  v-if="isShowRepeatTag"
                  label="累计寄样订单数"
                  prop="repeatOrderCount"
                  width="120"
                  align="right"
                >
                  <template slot-scope="scope">
                    <span>{{ scope.row.repeatOrderCount }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5">
              <div class="left_border">
                <DetailMultiTabsContainer
                  v-if="detailId && formdata.trade_status"
                  :id="detailId"
                  :active_status="formdata.audit_status"
                  :log-type="'goods_sample_trades_tbl'"
                  :modular_key="modular_key"
                  :is-fefresh-jjflow="isFefreshJJflow"
                  :is-get-jjflow-track="formdata.trade_status && +formdata.trade_status !== 5 "
                  :log-detail-type="'bcst_yearly_draft_plan_detail_tbl'"
                  :is-show-tabs="true"
                  :is-show-sp-btn=" +formdata.audit_status === 1 && approvePermissionData.is_reciew "
                  :active-name="activeName"
                  :is-show-btn-continue-approve="isShowContinueBtn"
                  parent-component-name="PrototypeOrderDetail"
                  @spBtnOprFunc="spBtnOprFunc"
                >
                  <template slot="tab_body"></template>
                </DetailMultiTabsContainer>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <Recombination
      ref="RecombinationRepeat"
      :icon-flag="false"
      top="2vh"
      width="1300"
      height="620"
      title="寄样重复订单明细"
      @handleBeforeClose="handleCloseRepeat"
    >
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <RepeatYpOrderDetailList
            v-if="recombinationRepeatDialogVisible"
            :obj-data="repeatDetailData"
            @handleCloseRepeat="handleCloseRepeat"
          />
        </transition>
      </div>
    </Recombination>
  </div>
</template>
<script>
/* eslint-disable */
import {
  GetPromotionDetailPageTurning,
  AliOrderPayForOak,
  AuditOrderForOak,
  RejectGoodsSampleTrade,
  ApprovalGoodsSampleTrade,
  CancelGoodsSampleTrade,
  ManualAliOrderPayNotify
} from '@/api/stock'
import { mapGetters, mapMutations } from 'vuex'
import waves from '@/directive/waves' // Waves directive
import permission from '@/directive/permission/index.js' // 权限判断指令
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import UploadFile from '@/components/UploadFile'
import {
  amountFormat,
  emit_broadcast,
  emit_dispatch
} from '@/utils/index'
import { GetBaseData, MultipleShortToLongUrl, CheckUserPower } from '@/api/common'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import RepeatYpOrderDetailList from './components/RepeatYpOrderDetailList'
import Recombination from '@/components/Recombination'

export default {
  name: 'PrototypeOrderDetail',
  directives: { waves, permission },
  components: {
    ApproveBtnGroup,
    DetailMultiTabsContainer,
    UploadFile,
    DetailPreNextBtn,
    RepeatYpOrderDetailList,
    Recombination
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsSubmitAgainConfirm: () => this.isSubmitAgainConfirm,
      returnIsCloseSubmitLoading: () => this.isCloseSubmitLoading
    }
  },
  data() {
    return {
      environment: process.env.NODE_ENV,
      formdata: {},
      type: 'create', // 操作类型
      loading: false,
      parent_t: this.$route.query.parent_t,
      dialogTableVisible: false,
      rejectToCustomerAuditFormdata: { op_type: 1 },
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isFefreshJJflow: false, // 是否刷新审批流程
      btnPrev: false,
      btnNext: false,
      detailId: +this.$route.query.id,
      baseInfo: {},
      modular_key: 'goods_sample_trade_apply',
      activeName: 'approveAndComment',
      logData: {},
      isShowRepeatTag: false, // 是否显示 寄样重复标记
      isRefreshJJflow: false, //
      isSubmitAgainConfirm: false, // 是否需要二次确认
      approvePermissionData: {}, // 获取当前人员的审批权限
      isShowContinueBtn: true, // 是否显示继续审核下一条操作按钮
      // is_audit: false,
      recombinationRepeatDialogVisible: false,
      repeatDetailData: {},
      isCloseSubmitLoading: false
    }
  },
  computed: {
    rules: function() {
      const rules = {
        freeze_reason: [
          {
            required: true,
            message: '请填写备注',
            trigger: 'blur'
          }
        ]
      }
      return rules
    },
    ...mapGetters([
      'jjflowModalIsShow'
    ])
  },
  created() {
    // 获取信息
    this.getInfo()
    // if (this.$route.query.out_trade_no) {
    //   this.$router.push({
    //     path: "/stock/prototypeOrderDetail",
    //     query: { id: this.$route.query.out_trade_no }
    //   });
    // } else {
    //   if (this.$route.query.id) {
    //     this.id = this.$route.query.id;
    //     this.getDetail();
    //   }
    // }
  },
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
        this.isCloseSubmitLoading = false
      }
    })
  },
  methods: {
    amountFormat,
    emit_broadcast,
    emit_dispatch,
    ...mapMutations({
      setJJflowData: 'SET_JJFLOW_DATA'
    }),
    getInfo() {
      GetBaseData({
        codetypes:
          'GoodsSampleAuditStatus'
      }).then(async response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
          await this.checkUserPermission()
          await this.getDetail(this.detailId)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 查看订单
     * @param {*}
     * @return {*}
     */
    viewOrder() {
      this.recombinationRepeatDialogVisible = true
      this.$refs.RecombinationRepeat.handleOpenDialog()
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
        if (response.data.res_status_code == 0) {
          this.approvePermissionData = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDetail(id, offset = 0) {
      this.loading = true
      this.setJJflowData([]) // 清空审批流数据
      GetPromotionDetailPageTurning({
        id: this.detailId,
        offset,
        modular_key: this.modular_key
      }).then(response => {
        this.$nextTick(() => {
          this.loading = false
          if (response.data.res_status_code == 0) {
            if (this.detailId !== response.data.res_content.info.id) {
              this.editRoute(response.data.res_content.info.id)
            }
            const res_content = Object.freeze(response.data.res_content)
            this.formdata = res_content.info
            console.log('this.formdata', this.formdata)
            this.repeatDetailData = Object.assign({}, this.formdata)
            this.btnNext = res_content.enable_forward
            this.btnPrev = res_content.enable_backforward
            this.detailId = res_content.info.id
            this.shortToLongUrl(res_content.info.file_path)
            const { detail_list } = res_content.info
            this.isShowRepeatTag = detail_list.some(item => item.is_repeat > 0)
            this.$forceUpdate()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.$route.query.backUrl,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    /**
     * @description: 短连接转长连接
     * @param {*}
     * @return {*}
     */
    shortToLongUrl(url) {
      // 查看截图
      // 如果是短链就转，不是就不转
      if (url && url.indexOf('http://ziggie.cn') > -1) {
        MultipleShortToLongUrl({
          shorturl: url
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$set(this.formdata, 'file_path', res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.$set(this.formdata, 'file_path', url)
      }
    },
    syncToFront() {
      ManualAliOrderPayNotify({
        trade_no: this.formdata.trade_no,
        total_amount: this.formdata.total_amount
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '回调成功'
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
     * @description: 支付
     * @param {*}
     * @return {*}
     */
    submitForm() {
      this.loading = true
      AliOrderPayForOak({
        trade_no: this.formdata.trade_no
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            const div = document.createElement('div')
            div.innerHTML = response.data.res_content // 此处form就是后台返回接收到的数据
            document.body.appendChild(div)
            document.forms[0].submit()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 审核
    submitSave() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          this.$set(
            this.formdata,
            'freeze_reason',
            this.formdata1.freeze_reason
          )
          this.orderAuditCheck()
        }
      })
    },
    /**
     * @description: 审批按钮组件
     * @param {*} data
     * @return {*}
     */
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      this.rejectToCustomerAuditFormdata = Object.assign({}, { remark: spBtnFormData.reason })
      this.rejectToCustomerAuditFormdata.id = this.formdata.id
      this.rejectToCustomerAuditFormdata.modular_key = this.modular_key // 审批记录模块名
      this.isCloseSubmitLoading = false
      spType === '99' ? this.successCheck() : this.rejectCheck()
    },
    orderCheck(i) {
      this.formdata.trade.audit_status = i
      if (this.formdata.trade.audit_status == '3') {
        this.dialogTableVisible = true
      } else {
        this.orderAuditCheck()
      }
    },
    orderAuditCheck() {
      AuditOrderForOak(this.formdata).then(response => {
        this.dialogTableVisible = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.$store.dispatch('delView', this.$route)
          this.$router.push({
            name: 'prototypeOrderList',
            query: {
              t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
            }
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
     * @description:
     * @param {*} row
     * @return {*}
     */
    changeType(row) {
      const returnVal = []
      this.baseInfo.GoodsSampleAuditStatus &&
        this.baseInfo.GoodsSampleAuditStatus.forEach(element => {
          if (element.value == row.audit_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    /**
     * @description: 一键入库
     * @param {*}
     * @return {*}
     */
    onekeyLibrary() {

    },
    /**
     * @description: 再来一单
     * @param {*}
     * @return {*}
     */
    anotherOrder() {
      this.$router.push({
        path: 'createYpOrder',
        query: {
          id: this.formdata.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 4, // 1 新增 2 修改 3 查看 4 再来一单
          warehouse_no: this.formdata.warehouse_no, //
          backUrl: 'prototypeOrderList'
        }
      })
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
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      ApprovalGoodsSampleTrade(this.rejectToCustomerAuditFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.isShowSpModal = true
          // this.isRefreshJJflow = true // 是否刷新审批流程
          this.getStatusContinueChecked('99')
        } else {
          this.isCloseSubmitLoading = true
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
      RejectGoodsSampleTrade(this.rejectToCustomerAuditFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.isShowSpModal = true
          // this.isRefreshJJflow = true // 是否刷新审批流程
          this.getStatusContinueChecked('10')
        } else {
          this.isCloseSubmitLoading = true
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 批量取消
     * @param {*}
     * @return {*}
     */
    cancelOrder() {
      const ids = [this.detailId]
      // 取消
      this.$confirm(`确定取消?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CancelGoodsSampleTrade({ ids }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '取消成功！'
                })
                this.isRefreshJJflow = true // 是否刷新审批流程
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
      }).catch(() => {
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
        name: 'prototypeOrderList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'prototypeOrderList'
        }
      })
    },
    /**
     * @description: 样品重复行样式
     * @param {*} row
     * @param {*} rowIndex
     * @return {*}
     */
    tableRowClassName({ row, rowIndex }) {
      if (+row.is_repeat === 1) {
        return 'warning-row'
      }
      return ''
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseRepeat(val) {
      // this.repeatDetailData = {}
      this.$refs.RecombinationRepeat.handleClose()
      this.recombinationRepeatDialogVisible = false
    }
    // /**
    //  * @description: 获取当前人是否有审核权限
    //  * @param {*}
    //  * @return {*}
    //  */
    // getUserIsAudit() {
    //   GetUserPower({
    //         modular_key: this.modular_key
    //     }).then(( response )=>{
    //         this.$set(this, 'is_audit', false);
    //         if ( response.data.res_status_code == 0 ) {
    //             // 如果有审核权限，默认选待审核
    //             if( response.data.res_content ) {
    //                 this.$set(this, 'is_audit', true);
    //             }
    //             this.getList();

    //         } else {
    //             this.$message({
    //                 type: "error",
    //                 message: response.data.res_message
    //             });
    //         }
    //     }).catch( err => {
    //         console.log(err)
    //     })
    // },

  }
}
// {"search":[{"type":"input","placeholder":"申请账户","model":"account_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"账户类型","model":"is_independent_warehouse"},{"type":"input","placeholder":"账户余额","model":"available_balance"},{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date","isRequire":false},{"type":"input","placeholder":"申请单状态","model":"status"},{"type":"input","placeholder":"审批金额","model":"approval_amount"},{"type":"input","placeholder":"申请备注","model":"memo"}],"table":[],"name":"applyDetail","file":"warehouse","saveport":"","getport":"QueryApplyDetail","getparam":"apply_no","link":"applyList","title":"调拨申请单"}
</script>
<style lang='scss' scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
.information {
  font-size: 12px;
  margin: 0 0 20px 0;
  border: 1px solid #ddd;
}
.information .detail_header {
  font-size: 13px;
  background: #4d939f;
  color: #fff;
  padding: 15px 20px;
}
.information .detail_body {
  padding: 10px 20px;
}
.warning-container {
  width: 80px;
  height: 80px;
  border-radius: 40px;
  border:2px solid red;
  text-align: center;
  font-size: 26px;
  color: red;
  display:table;
  span {
    vertical-align: middle;
    display:table-cell;
  }
}
/deep/.el-table .warning-row {
    background: #fef0f0;
}

.import-opr-container {
    margin-bottom: 10px;
}

.right-opr-container {
    @extend .text-align-right;
}

.text-align-right {
    text-align: right;
}
</style>

