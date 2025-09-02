<template>
  <!-- 达人信息 -->
  <ExpertInformation
    v-if="params.colDef.field === 'ExpertInformation'"
    :detail-obj="params.data"
    type="list"
    @selectHandle="selectHandle"
  />
  <!-- 推广合作内容 红人初选池 -->
  <RedManPrimaryPoolContent
    v-else-if="params.colDef.field === 'RedManPrimaryPoolContent'"
    :detail-obj="params.data"
  />

  <!-- 数据效果  -->
  <DataEffect
    v-else-if="params.colDef.field === 'DataEffect'"
    :detail-obj="params.data"
    :asynchronous="true"
  />
  <!-- 按钮  -->
  <ApprovalButton
    v-else-if="params.colDef.field === 'ApprovalButton'"
    :detail-obj="params.data"
    :pickpool-belonging-stage="PickpoolBelongingStage"
    @ok="okHandle"
    @adopt="adoptHandle"
  />

</template>

<script>
import ExpertInformation from '@/views/kolPurchase/components/ExpertInformation'
import RedManPrimaryPoolContent from './RedManPrimaryPoolContent'
import DataEffect from '@/views/kolPurchase/components/DataEffect'
import ApprovalButton from './ApprovalButton'
export default {
  name: 'CustomCellRenderer',
  components: {
    ExpertInformation,
    ApprovalButton,
    RedManPrimaryPoolContent,
    DataEffect
  },
  data() {
    return {
      PickpoolBelongingStage: []
    }
  },
  created() {
    this.PickpoolBelongingStage = this.params.context.componentParent && this.params.context.componentParent.PickpoolBelongingStage
  },
  methods: {

    // 通用审批流程成功回调方法
    okHandle() {
      this.params.context.componentParent.getList()
    },

    // 采纳
    adoptHandle(row) {
      this.params.context && this.params.context.componentParent.adoptHandle(row)
    },

    // 选择处理
    selectHandle(data) {
      this.params.context.componentParent.selectHandle(this.params.data, data)
    }

  }
}
</script>
