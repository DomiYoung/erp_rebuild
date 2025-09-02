<template>
  <!-- 创建模具返款信息-->
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class">
    <sticky :sticky-top="104" :z-index="10" :position="'fixed'" style="height: 36px; width:100%">
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <span class="statusColor">编辑中</span>
                <el-button
                  :loading="submitSaveLoading"
                  icon="el-icon-edit"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm(1)"
                >保存</el-button>
                <!-- 待达标状态编辑不能显示保存并提交审批按钮 -->
                <el-button
                  v-waves
                  v-if="+activeTableRow.status !== 20"
                  :loading="submitReviewLoading"
                  class="filter-item saveBtn hasIcon-btn primary-btn"
                  type="primary"
                  size="mini"
                  icon="el-icon-position"
                  @click="submitForm(2)">保存并提交审核</el-button>
                <el-button
                  v-waves
                  class="filter-item ml_10 hasIcon-btn color333"
                  type="default"
                  size="mini"
                  @click="returnPage"
                >返回</el-button>
              </el-col>
              <el-col :span="10" class="el-dropdown-container"/>
            </el-row>
          </el-col>
        </div>
      </el-row>
    </sticky>
    <el-card class="w1440">
      <template>
        <MoldRefundComponent
          ref="MoldRefundComponent"
          :order-flag="orderFlag"
          @successCallback="successCallback"
          @openSubmitReviewLoading="openSubmitReviewLoading"
          @closeSubmitReviewLoading="closeSubmitReviewLoading"
          @openSubmitSaveLoading="openSubmitSaveLoading"
          @closeSubmitSaveLoading="closeSubmitSaveLoading"
          @closeLoading="closeLoading"
          @updateFormdata="updateFormdata"
        />
      </template>
    </el-card>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import MoldRefundComponent from './components/MoldRefundComponent' // 创建模具返款信息
import Sticky from '@/components/Sticky'

export default {
  name: 'CreateCostReduction',
  directives: { waves },

  components: { Sticky, MoldRefundComponent },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      detailId: this.$route.query.id,
      orderFlag: this.$route.query.type, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      backPath: this.$route.query.backPath,
      btnPrev: false,
      btnNext: false,
      loading: !!this.$route.query.id, // 获取详情loading
      submitReviewLoading: false,
      submitSaveLoading: false, // 保存的loading
      activeTableRow: {}
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    }
  },
  watch: {

  },
  created() {
  },
  mounted() {

  },
  methods: {

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */

    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      console.log(latestView)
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
     * @description: 点击取消
     * @param {*}
     * @return {*}
     */

    returnPage() {
      this.$confirm('编辑中数据返回时，新增数据将被清空?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.closeCurrentPage()
      }).catch(() => {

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
     * @description: 开启保存并提交loading
     * @param {*}
     * @return {*}
     */
    openSubmitReviewLoading() {
      this.submitReviewLoading = true
      console.log('openSubmitReviewLoading', 'submitReviewLoading', this.submitReviewLoading)
    },

    /**
     * @description: 关闭保存并提交loading
     * @param {*}
     * @return {*}
     */
    closeSubmitReviewLoading() {
      this.submitReviewLoading = false
      console.log('closeSubmitReviewLoading', 'submitReviewLoading', this.submitReviewLoading)
    },

    /**
     * @description: 开启保存loading
     * @param {*}
     * @return {*}
     */
    openSubmitSaveLoading() {
      this.submitSaveLoading = true
      console.log('openSubmitSaveLoading', 'submitSaveLoading', this.submitSaveLoading)
    },

    /**
     * @description: 关闭保存loading
     * @param {*}
     * @return {*}
     */
    closeSubmitSaveLoading() {
      this.submitSaveLoading = false
      console.log('closeSubmitSaveLoading', 'submitSaveLoading', this.submitSaveLoading)
    },

    /**
     * @description:提交表单
     * @param {*}
     * @return {*}
     */
    submitForm(type) {
      // this.$refs.MoldRefundComponent.submitForm(type)
      this.$refs.MoldRefundComponent.checkSubmitForm(type)
    },

    /**
     * @description: 关闭loading
     * @param {*}
     * @return {*}
     */
    closeLoading() {
      this.loading = false
    },

    /**
     * @description: 子组件向组件抛出数据，用于保存并提交按钮的控制
     * @param {*} activeTableRow
     * @return {*}
     */
    updateFormdata(activeTableRow) {
      this.activeTableRow = { ...activeTableRow }
    }

  }
}
</script>
<style lang="scss" scoped>
    .padding-10-container.app-container {
        overflow: auto;
        & /deep/.tableStyle3 {
            max-height: 100% !important;
        }
    }
</style>
