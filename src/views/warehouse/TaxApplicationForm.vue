<template>
  <div class="">
    <!-- :slot-del-ids="[1,2]" -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="slotsFormData"
      :is-custom-back-path="true"
      module-prop="recon"
      doc-model-prop="BondedTaxBillReconApplyOrder"
      custom-back-path="/recon/commonList/checkAccountCenter/BondedTaxBillReconApplyOrder"
      old-detail-list="oldDetailList"
      new-detail-list="newDetailList"
      @getFormThisData="getFormThisData"
      @getDocumentByIdData = "getDocumentByIdData"
    >
      <!-- b)新建——————保存、返回
      草稿——————提交审批、返回
      其他类型——返回 -->
      <template slot="formTopLeftBtnSlots">
        <tag v-if="+flagType == 3 " :scene="formValue['status_style']">{{ formValue['status_name'] }}</tag>
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="HandleCloseCurrentPage">返回</el-button>
        <el-button
          v-if="+flagType == 1 || +flagType == 2 "
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="testSubmit">保存</el-button>

        <el-button
          v-preventReClick
          v-if="+flagType === 3 && +formValue['deal_status'] === 40 && +formValue['status'] === 0
          && checkPermissionByMeta('submitReviePower',$route.meta.page_functions)=='9'"
          :loading="checkLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="onSubmitCheck">提交审核</el-button>
        <el-button
          v-if="+flagType == 3 && +formValue['status'] == 0 && +formValue['deal_status'] !== 20"
          size="mini"
          icon="el-icon-edit"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit">去编辑</el-button>
          <!-- <el-button
          v-preventReClick
          v-waves
          v-if="+formValue['status'] == 10 && +flagType == 3"
          :loading="revokeLoading"
          class="hasIcon-btn primary-btn"
          size="mini"
          type="primary"
          @click="handleRevoke"><svg-icon class-name="unredo" icon-class="unredo" /> <span>撤回</span> </el-button> -->
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

// const jsDiff = require('diff')
import _ from 'lodash'

export default {
  name: 'StockInOrder',
  components: {
    CommonPage
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      testFormData: {},
      slotsFormData: {}, // testFormData副本
      flagType: null,
      submitLoading: false, // 保存loading
      formValue: {},
      checkLoading: false, // 提交审核loading
      revokeLoading: false // 撤回Loading

    }
  },
  computed: {

  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    const formInstance = this.$refs['commonPage']
    console.log(formInstance)
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.flagType = this.$route.query.type
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前

  destroyed() {},
  methods: {
    checkPermissionByMeta,

    /**
     * @description: 获取子组件form对象
     * @param {*}
     * @return {*}
     */
    getFormThisData(data) {
      console.log('getFormThisData data', data)
    },
    getDocumentByIdData(data) {
      console.log(data, 'refresh')
      console.log(data.formValue)
      this.formValue = data.formValue
      this.checkLoading = data.checkLoading
      this.submitLoading = data.submitLoading
    },
    handleRevoke() {
      const formInstance = this.$refs['commonPage']
      this.revokeLoading = true
      formInstance.handleRevoke()
      setTimeout(() => {
        this.revokeLoading = false
      }, 3000)
    },
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
    // 提交审核
    onSubmitCheck() {
      const formInstance = this.$refs['commonPage']
      this.checkLoading = true
      formInstance.onSubmitCheck()
      setTimeout(() => {
        this.checkLoading = false
      }, 3000)
    },
    testSubmit() {
      const formInstance = this.$refs['commonPage']
      this.submitLoading = true
      formInstance.onSubmit({
        successFn: this.testCallback
      })
      setTimeout(() => {
        this.submitLoading = false
      }, 3000)
    },
    HandleCloseCurrentPage() {
      const formInstance = this.$refs['commonPage']
      formInstance.closeCurrentPage()
    },

    testCallback() {
      this.$router.push({
        path: '/recon/commonList/checkAccountCenter/BondedTaxBillReconApplyOrder',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
      return
      // formInstance.closeCurrentPage()
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
