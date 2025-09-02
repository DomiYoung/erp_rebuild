<template>
  <div>
    <!-- 审批流弹框 -->
    <el-dialog
     v-if ="dialogVisible"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="审批流程"
      top="5vh"
      width="30%"
      @close="handleClose"
    >
      <div class="left_border kol_approval">
        <DetailMultiTabsContainer
          v-if="id && modular_key"
          :id="id"
          :is-low-code-type="true"
          :is-custom="true"
          activeName="approveAndComment"
          :log-data="logData"
          :is-fefresh-jjflow="isRefreshJJflow"
          :modular_key="modular_key"
          :need-show-tab-name="needShowTabName"
          :doc-model="docModel"
          :is-show-sp-btn="false"
          parent-component-name="AccountBalanceStatementDetail"
        >
          <template slot="tab_body"></template>
        </DetailMultiTabsContainer>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  components: { DetailMultiTabsContainer },
  mixins: [commonMixin],
  data() {
    return {
      dialogVisible: false,
      modular_key: 'jjFlowCelebPromotePackageKey',
      needShowTabName: [
        'approveAndComment',
        'reviewProcess',
        'checkLog',
        'operationLog'
      ],
      id: '',
      logData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      docModel: 'CelebPromoteRecordModule',
      module: 'celeb'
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
    handleClose() {
      this.dialogVisible = false
    },

    // 打开弹框
    openHandle(row) {
      this.id = row.package_id
      this.id && this.needShowTabName.includes('checkLog') && this.onViewLog(this.docModel, this.id)
      // 初始化审批流属性
      this.$on('initJJflowPropData', (callbackData) => {
        const { isInit } = callbackData
        if (isInit) {
          this.isShowSpModal = false
          this.isRefreshJJflow = false
          this.isRefreshBackNode = false
        }
      })
      this.dialogVisible = true
    }
  }
}
</script>

<style lang="scss" scoped>
.kol_approval {
  overflow: hidden;
  overflow-y: scroll;
}
</style>
