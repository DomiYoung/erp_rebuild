<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-18 15:02:39
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-31 13:31:14
 * @FilePath: \oak\src\views\kolPurchase\PromotionDetailsList\components\PromotionAcceptanceDrawer.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-drawer
    :append-to-body="true"
    :wrapper-closable="false"
    :visible.sync="drawerVisible"
    size="75%"
    direction="rtl"
    custom-class="drawer-container">
    <div slot="title" class="header-title">
      <span>推广验收</span>
      <span>({{ titleObj.doc_type_name }})</span>
      <span>{{ titleObj.accept_no || titleObj.work_no }}</span>
    </div>
    <div v-if="drawerVisible" class="pdL20 pdR20 kol_Accept_drawer">
      <PromotionAcceptance ref="PromotionAcceptance" @submitApply="submitApply" @successCb="successCb" />
      <div class="footer">
        <div></div>
        <div>
          <el-button @click="drawerVisible = false">取消</el-button>
          <el-button v-if="isCanEdit" :loading="saveLoading" type="primary" class="primary-btn hasIcon-btn" @click="validateForm()">提交</el-button>
        </div>
      </div>
    </div>
  </el-drawer>
</template>
<script>
import PromotionAcceptance from '@/views/kolPurchase/components/PromotionAcceptance'
import { SaveWorkResult } from '@/api/kolPurchase/PromotionDetails'
export default {
  name: 'PromotionAcceptanceDrawer',
  components: {
    PromotionAcceptance
  },
  data() {
    return {
      drawerVisible: false,
      saveLoading: false,
      isCanEdit: false,
      titleObj: {}
    }
  },

  methods: {
    handleOpen(data) {
      this.drawerVisible = true
      this.$nextTick(() => {
        const { PromotionAcceptance } = this.$refs
        PromotionAcceptance && PromotionAcceptance.handleGetDetail(data)
      })
    },

    successCb(acceptObj) {
      const { hearderInformationObj: { work_no }, acceptanceFormdata: { doc_type_name,accept_no }} = acceptObj
      this.$set(this.titleObj, 'work_no', work_no)
      this.$set(this.titleObj, 'accept_no', accept_no)
      this.$set(this.titleObj, 'doc_type_name', doc_type_name)
      const { PromotionAcceptance } = this.$refs
      this.$set(this, 'isCanEdit', PromotionAcceptance.isCanEdit)
    },

    validateForm() {
      this.$refs.PromotionAcceptance.validateForm()
    },

    submitApply(formdata) {
      this.saveLoading = true
      SaveWorkResult({
        ...formdata
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '提交成功！'
          })
          this.drawerVisible = false
          this.$emit('handleEmitList')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.saveLoading = false
      })
    }
  }
}
</script>