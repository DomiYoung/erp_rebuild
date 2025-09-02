<template>
  <!-- 达人信息 -->
  <ExpertInformation
    v-if="params.colDef.field === 'ExpertInformation'"
    :detail-obj="params.data"
    type="list"
    @selectHandle="selectHandle"
  />
  <!-- 推广合作内容  -->
  <PromoteCooperationContent
    v-else-if="params.colDef.field === 'PromoteCooperationContent'"
    :detail-obj="params.data"
    @detailHandle="emitCallBack('handleOperate')"
  />
  <!-- 推广金额  -->
  <PromotionAmount
    v-else-if="params.colDef.field === 'PromotionAmount'"
    :detail-obj="params.data"
  />
  <!-- 推荐理由  -->
  <RecommendationReasons
    v-else-if="params.colDef.field === 'RecommendationReasons'"
    :detail-obj="params.data"
  />
  <!-- 审核过程  -->
  <AuditProcess
    v-else-if="params.colDef.field === 'AuditProcess'"
    :detail-obj="params.data"
  />
  <!-- 审核按钮  -->
  <ApprovalButton
    v-else-if="params.colDef.field === 'ApprovalButton'"
    ref="ApprovalButton"
    :detail-obj="params.data"
    :reject-and-agree="rejectAndAgree"
    doc-model="CelebPromoteRecordModule"
    module="celeb"
    @updatePlateform="emitCallBack('updatePlateform')"
    @addPlateform="emitCallBack('addPlateform')"
    @deletePlateform="emitCallBack('deletePlateform')"
    @settlementConfirm="emitCallBack('settlementConfirm')"
    @canclePromotionWork="emitCallBack('canclePromotionWork')"
    @createPublish="emitCallBack('createPublish')"
    @createAcceptance="emitCallBack('createAcceptance')"
    @refreshPublish="emitCallBack('refreshPublish')"
    @promotionPublishDetail="emitCallBack('promotionPublishDetail')"
    @canclePromotionPublish="emitCallBack('canclePromotionPublish')"
    @addPublish="emitCallBack('addPublish')"
    @settlementDetail="emitCallBack('settlementDetail')"
    @promotionAcceptanceDetail="emitCallBack('promotionAcceptanceDetail')"
    @changePurpose="emitCallBack('updatePlateform')"
    @ok="okHandle"
    @change="emitCallBack('changeRecord')"
    @unAcceptance="emitCallBack('unAcceptance')"
    @virtualPublish="emitCallBack('virtualPublish')"
    @sendBrief="emitCallBack('sendBrief')"
  />
  <!-- 执行人 -->
  <div v-else-if="params.colDef.field === 'ExecName'">
    <span class="fS12">{{ params.data.exec_user_name }}</span>
  </div>
</template>

<script>
import ExpertInformation from './ExpertInformation'
import PromoteCooperationContent from './PromoteCooperationContent'
import PromotionAmount from './PromotionAmount'
import RecommendationReasons from './RecommendationReasons'
import AuditProcess from './AuditProcess'
import ApprovalButton from './ApprovalButton'
export default {
  name: 'CustomCellRenderer',
  components: {
    ExpertInformation,
    PromoteCooperationContent,
    PromotionAmount,
    RecommendationReasons,
    AuditProcess,
    ApprovalButton
  },
  data() {
    return {
      rejectAndAgree: {
        agree: [],
        reject: []
      }
    }
  },
  created() {
    // 同意驳回文案下拉处理
    this.rejectAndAgree.agree = this.params.context.componentParent.agreeTextList
    this.rejectAndAgree.reject = this.params.context.componentParent.refuseTextList
  },
  methods: {
    //  回调方法
    emitCallBack(fnMethods) {
      this.params.context.componentParent[fnMethods](this.params.data)
    },
    // 通用审批流程成功回调方法
    okHandle() {
      this.params.context.componentParent.getList()
    },
    // 选择处理
    selectHandle(data) {
      this.params.context.componentParent.selectHandle(this.params.data, data)
    }

  }
}
</script>
