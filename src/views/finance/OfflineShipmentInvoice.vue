<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-button type="default" class="color333" @click="back">取消</el-button>
          <el-button type="primary" class="primary-btn" @click="saveData" :loading="saveLoading">保存</el-button>
        </el-row>
      </div>
    </div>
    <div class="body">
      <el-card class="card">
        <div v-if="Object.keys(invoiceData).length>0">
          <ApplyForInvoce ref="ApplyForInvoceCmt" :invoceData="invoiceData" type="jD" />
        </div>
      </el-card>
    </div>
  </div>

</template>
<script>
import {
  GetInvoiceDefaultInfo,
  AddOfflineOrderInvoice // 获取仓库得接口
} from '@/api/finance'
import ApplyForInvoce from '@/views/distribution/components/ApplyForInvoce'
export default {
  name: 'CurrencyConversion',
  components: {
    ApplyForInvoce //申请开票组件
  },
  mounted() {
    const { trade_no } = this.$route.query
    this.getInvoiceDefaultInfo(trade_no)
  },
  data() {
    return {
      invoiceData: {},
      saveLoading: false,
      src_tids: ''
    }
  },
  methods: {
    //获取发票默认信息
    getInvoiceDefaultInfo(trade_no) {
      GetInvoiceDefaultInfo({ trade_no }).then((response) => {
        this.applyInvoiceLoading = false
        if (+response.data.res_status_code === 0) {
          this.invoiceData = response.data.res_content
          this.src_tids = this.invoiceData.src_tids
          this.$nextTick(() => {
            this.$refs.ApplyForInvoceCmt.handleOpen()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    back() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/finance/currencyConversion',
        query: {
          t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },
    /**
     * @description: 单次申请开票
     * @return {*}
     */
    saveData() {
      const params = this.$refs.ApplyForInvoceCmt.getInvoiceApplyParams()
      if (Object.keys(params).length !== 0) {
        delete params.image_url
        if (params.Files.length < 2) {
          this.$message({
            type: 'error',
            message: '请上传后台截图和结算单两个附件'
          })
          return
        }
        this.saveLoading = true
        const queryParams = { ...params, src_tids: this.src_tids }
        AddOfflineOrderInvoice(queryParams).then((response) => {
          this.saveLoading = false
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '电子发票开取中，请耐心等待'
            })
            this.back()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.common-detail {
  padding: 20px;
  .card {
    padding: 15px;
  }
}
</style>