<template>
  <!-- 红票申请编辑-->
  <div
    v-loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box ">
      <div class="header">
        <el-row class="headInfo-container" align="middle">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <span class="statusColor" v-show="+orderFlag !== 3">编辑中</span>
                  <el-button
                    v-waves
                    class="hasIcon-btn color333"
                    type="default"
                    size="mini"
                    icon="el-icon-back"
                    @click="returnPage"
                    >返回</el-button
                  >
                  <el-button
                    v-show="+orderFlag !== 3"
                    :loading="submitReviewLoading"
                    size="mini"
                    type="primary"
                    class="hasIcon-btn primary-btn"
                    @click="submitForm(1)"
                    >保存</el-button
                  >
                  <el-button
                    v-waves
                    v-show="+orderFlag !== 3"
                    :loading="submitReviewLoading"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    size="mini"
                    icon="el-icon-position"
                    @click="submitForm(2)"
                    >保存并提交审核</el-button
                  >
                </el-col>
                <el-col :span="10" class="el-dropdown-container" />
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card class="pd10">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <template>
                <ReturnPartialRedemptionDetails
                  ref="ReturnPartialRedemptionDetails"
                  :order-flag="orderFlag"
                  @successCallback="successCallback"
                  @openSubmitReviewLoading="openSubmitReviewLoading"
                  @closeSubmitReviewLoading="closeSubmitReviewLoading"
                  @openSubmitSaveLoading="openSubmitSaveLoading"
                  @closeSubmitSaveLoading="closeSubmitSaveLoading"
                  @closeLoading="closeLoading"
                />
              </template>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>
<script>
import "@/styles/brandTarget/index.scss";
import waves from "@/directive/waves"; // Waves directive
import ReturnPartialRedemptionDetails from "./components/ReturnPartialRedemptionDetails"; // 红票申请编辑
export default {
  name: "CreateReturnPartialRedemptionDetails",
  directives: { waves },
  components: { ReturnPartialRedemptionDetails },
  props: {},
  data() {
    return {
      detailId: this.$route.query.id,
      orderFlag: this.$route.query.type, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      backPath: this.$route.query.backPath,
      loading: false, // Initialize as false and let child component control it
      submitReviewLoading: false,
      submitSaveLoading: false // 保存的loading
    };
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews;
    }
  },
  watch: {},
  created() {
    // Set initial loading state if we have an ID
    if (this.$route.query.id) {
      this.loading = true;
    }
  },
  mounted() {},
  methods: {
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */

    closeCurrentPage() {
      this.$store.dispatch("delView", this.$route);
      const latestView = this.visitedViews.slice(-1)[0];
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        });
      } else {
        if (latestView) {
          this.$router.push(latestView);
        } else {
          this.$router.push("/");
        }
      }
    },

    /**
     * @description: 点击取消
     * @param {*}
     * @return {*}
     */

    returnPage() {
      if (+this.orderFlag === 3) {
        this.closeCurrentPage();
        return;
      }
      this.$confirm("编辑中数据返回时，新增数据将被清空?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.closeCurrentPage();
        })
        .catch(() => {});
    },

    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    successCallback() {
      this.closeCurrentPage();
    },

    /**
     * @description: 开启保存并提交loading
     * @param {*}
     * @return {*}
     */
    openSubmitReviewLoading() {
      this.submitReviewLoading = true;
    },

    /**
     * @description: 关闭保存并提交loading
     * @param {*}
     * @return {*}
     */
    closeSubmitReviewLoading() {
      this.submitReviewLoading = false;
    },

    /**
     * @description: 开启保存loading
     * @param {*}
     * @return {*}
     */
    openSubmitSaveLoading() {
      this.submitSaveLoading = true;
    },

    /**
     * @description: 关闭保存loading
     * @param {*}
     * @return {*}
     */
    closeSubmitSaveLoading() {
      this.submitSaveLoading = false;
    },

    /**
     * @description:提交表单
     * @param {*}
     * @return {*}
     */
    submitForm(type) {
      this.submitSaveLoading = true;
      this.$refs.ReturnPartialRedemptionDetails.submitForm(type);
    },

    /**
     * @description: 关闭loading
     * @param {*}
     * @return {*}
     */
    closeLoading() {
      this.loading = false;
    }
  }
};
</script>
<style lang="scss" scoped>
.padding-10-container.app-container {
  overflow: auto;
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
</style>
