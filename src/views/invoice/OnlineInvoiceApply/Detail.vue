<template>
  <!-- 开票申请-->
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class">
    <sticky :sticky-top="104" :z-index="10" :position="'fixed'" style="height: 36px; width:100%">
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <span v-show="!isDetail" class="statusColor">编辑中</span>
                <el-button
                  v-show="!isDetail && isShowSave"
                  :loading="submitSaveLoading"
                  icon="el-icon-edit"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm(1)"
                >保存</el-button>
                <el-button
                  v-show="!isDetail"
                  v-waves
                  :loading="submitSaveLoading"
                  class="filter-item saveBtn hasIcon-btn primary-btn"
                  type="primary"
                  size="mini"
                  icon="el-icon-position"
                  @click="submitForm(2)"
                >保存并提交审核</el-button>
                <el-button
                  v-waves
                  class="filter-item ml_10 hasIcon-btn color333"
                  type="default"
                  size="mini"
                  @click="returnPage"
                >返回</el-button>
              </el-col>
              <el-col v-if="!isShowSave" :span="4" class="el-dropdown-container">
                <slot name="formTopCenterBtnSlots">
                  <el-dropdown
                    trigger="click"
                    style=""
                    placement="bottom-start"
                  >
                    <span class="el-dropdown-link">
                      操作
                      <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        icon="el-icon-tickets"
                        @click.native="handleCopyOpr"
                      >复制</el-dropdown-item>
                      <slot name="formDropdownItemnSlots"></slot>
                    </el-dropdown-menu>
                  </el-dropdown>
                </slot>
              </el-col>
              <el-col :span="10" class="el-dropdown-container" />
            </el-row>
          </el-col>
        </div>
      </el-row>
    </sticky>
    <el-card class="w1440">
      <transition name="fade">
        <div v-if="dataLoaded">
          <InvoiceApplicationComponent
            ref="InvoiceApplicationComponent"
            :flow-form="FlowForm"
            @successCallback="successCallback"
            @openSubmitSaveLoading="openSubmitSaveLoading"
            @closeSubmitSaveLoading="closeSubmitSaveLoading"
            @closeLoading="closeLoading"
            @updateFormdata="updateFormdata"
            @DepIdFunc="DepIdFuncHandle"
          />
        </div>
        <div v-else>
          <SkeletonLoader :show-form="true" />
        </div>
      </transition>
    </el-card>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>

<script>
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import InvoiceApplicationComponent from '../components/OnlineInvoiceApplicationComponent' // 创建线上开票申请
import Sticky from '@/components/Sticky'
import Approvedepartment from '@/components/Approvedepartment'
import SkeletonLoader from '@/components/SkeletonLoader' // 引入骨架屏组件

export default {
  name: 'OnlineInvoiceApplyDetail',
  directives: { waves },
  components: { Sticky, InvoiceApplicationComponent, Approvedepartment, SkeletonLoader },
  props: {},
  data() {
    return {
      backPath: this.$route.query.backPath,
      loading: !!this.$route.query.ids, // 获取详情loading
      submitReviewLoading: false,
      submitSaveLoading: false, // 保存的loading
      activeTableRow: {},
      FlowForm: {},
      dataLoaded: false // 数据加载状态
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    isDetail() {
      return this.$route.query.type === '3'
    },
    isShowSave() {
      return this.$route.query.sourceType !== '41'
    }
  },
  watch: {},
  created() {},
  mounted() {
    this.fetchData()
  },
  methods: {
    /**
     * @description: 获取数据
     * @param {*}
     * @return {*}
     */
    fetchData() {
      // 模拟数据请求
      setTimeout(() => {
        // 数据请求完成后更新状态
        this.dataLoaded = true
        this.loading = false
      }, 2000)
    },

    /**
     * @description: 选择部门后提交审批
     * @param { Object } data - 选择的部门信息。
     */
    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      // 多部门选择
      this.submitForm(2)
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]

      // 使用 backPath 进行跳转
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: { t: +new Date() }
        })
      } else if (latestView) {
        // 存在最近访问的页面时跳转
        this.$router.push(latestView)
      } else {
        // 默认跳转到首页
        this.$router.push('/')
      }
    },

    /**
     * @description: 点击取消
     * @param {*}
     * @return {*}
     */
    returnPage() {
      if (this.isDetail) {
        this.closeCurrentPage()
        return
      }
      this.$confirm('编辑中数据返回时，新增数据将被清空?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.closeCurrentPage()
      }).catch(() => {})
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
     * @description: 开启保存loading
     * @param {*}
     * @return {*}
     */
    openSubmitSaveLoading() {
      this.submitSaveLoading = true
    },

    /**
     * @description: 关闭保存loading
     * @param {*}
     * @return {*}
     */
    closeSubmitSaveLoading() {
      this.submitSaveLoading = false
    },

    /**
     * @description:提交表单
     * @param {*}
     * @return {*}
     */
    submitForm(type) {
      this.$refs.InvoiceApplicationComponent.submitForm(type)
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
    },

    DepIdFuncHandle() {
      this.$refs.approvedepartment.getDepartmentList()
    },

    /**
     * @description: 复制功能
     * @return {void}
     */
    handleCopyOpr() {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '4', // 4表示复制
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath,
          sourceType: this.$route.query.sourceType
        }
      })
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
.loading-placeholder {
  text-align: center;
  padding: 20px;
  font-size: 16px;
  color: #999;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to /* .fade-leave-active in <2.1.8 */ {
  opacity: 0;
}
</style>
