<template>
  <!-- 创建运费审批-->
  <!--  -->
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class">
    <sticky :sticky-top="104" :z-index="10" :position="'fixed'" style="height: 36px; width:100%">
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <span class="statusColor">编辑中</span>
                <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="returnPage">返回</el-button>
                <el-button
                  :loading="submitSaveLoading"
                  icon="el-icon-edit"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm(0)"
                >保存</el-button>
                <!-- && checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions)=='9' -->
                <el-button
                  v-waves
                  :loading="submitReviewLoading"
                  class="filter-item saveBtn hasIcon-btn primary-btn"
                  type="primary"
                  size="mini"
                  icon="el-icon-position"
                  @click="submitForm(1)">保存并提交审核</el-button>
              </el-col>
              <el-col :span="10" class="el-dropdown-container"/>
            </el-row>
          </el-col>
        </div>
      </el-row>
    </sticky>
    <el-card class="w1440">
      <template>
        <FreightApprovalDetail
          ref="FreightApprovalDetail"
          :flag="orderFlag"
          @successCallback="successCallback"
          @openSubmitReviewLoading="openSubmitReviewLoading"
          @closeSubmitReviewLoading="closeSubmitReviewLoading"
          @openSubmitSaveLoading="openSubmitSaveLoading"
          @closeSubmitSaveLoading="closeSubmitSaveLoading"
          @closeLoading="closeLoading"
          @childByValue="childByValue" />
      </template>
    </el-card>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import FreightApprovalDetail from './components/FreightApprovalDetail' // 创建订单
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Contextmenu from '@/components/Contextmenu'
import Sticky from '@/components/Sticky'

import {
  number_format,
  parseTime
} from '@/utils/index'

export default {
  name: 'CreateFreightApproval',
  directives: { waves },
  components: { Contextmenu, FreightApprovalDetail, Sticky },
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
      orderFlag: this.$route.query.type, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      btnPrev: false,
      btnNext: false,
      loading: !!this.$route.query.id, // 获取详情loading
      submitReviewLoading: false,
      submitSaveLoading: false // 保存的loading
    }
  },
  watch: {

  },
  created() {
    // this.$route.query.id && this.getDetail(this.detailId, 0);
  },
  mounted() {

  },
  methods: {
    number_format,
    parseTime,
    checkPermissionByMeta,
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
     * @description: 子组件传递给父组件的值
     * @param {type}
     * @return {type}
     */
    childByValue(data) {
      console.log(data)
      this.$set(this, 'activeTableRow', data)
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    successCallback() {
      console.log('成功')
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
     * @description:
     * @param {*}
     * @return {*}
     */
    submitForm(type) {
      this.$refs.FreightApprovalDetail.submitForm(type)
    },
    closeLoading() {
      this.loading = false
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
