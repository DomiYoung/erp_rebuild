<template>
  <div>
    <CommonDetailHeader
      ref="CommonDetailHeader"
      :page-data-params="parentPageDataParams"
      :can-edit="canEdit"
      :is-show-dropdown="canEdit"
      :can-submit-review="canEdit"
      :can-copy-data="true"
      :can-export-data="true"
      :can-delete-data="canEdit"
      :need-show-tab-name="needShowTabName"
      go-to-edit-path="tobSalesOrderEdit"
      log-table="jd_sales_refund_tbl"
      status-key="status"
      modular_key="jd_sales_refund_jjflow"
      @updateFormdata="updateFormdata"
      @submitForm="submitForm"
    >
      <template slot="contentInfoSlot">
        <TobSalesOrderInfo
          ref="TobSalesOrderInfo"
          :obj-data="formdata"
          :order-flag="orderFlag"
          @validateForm="handleValidForm"
          @refreshData="refreshData"
        />
      </template>
    </CommonDetailHeader>
  </div>
</template>

<script>
import CommonDetailHeader from '@/components/CommonDetailHeader'
import TobSalesOrderInfo from './components/TobSalesOrderInfo.vue'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { deepClone } from '@/utils/index'
export default {
  name: 'TobSalesOrder',
  components: {
    CommonDetailHeader,
    TobSalesOrderInfo
  },
  mixins: [commonMixin],
  data() {
    return {
      module: 'nc',
      docModel: 'JDSalesRefund',
      detailId: this.$route.query.id,
      orderFlag: this.$route.query.type,
      formdata: {},
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog']
    }
  },
  computed: {
    // 编辑权限
    canEdit() {
      return +this.formdata.status === 0
    }
  },

  created() {
    // 公共方法需要的参数
    this.parentPageDataParams = {
      module: this.module,
      fetchSingle: true, // 是否需要调用 getSingleById
      fetchList: true, // // 是否需要调用 getPageList
      docModel: this.docModel,
      queryName: 'JDSalesRefund', // 头表的 queryName
      queryDetailName: 'GetJdSalesRefundDetailList' // 明细表的 queryName
    }
  },
  methods: {

    /**
     * @description: DetailHeader 组件抛出的数据
     * @param {*} formdata
     * @return {*}
     */
    updateFormdata(formdata) {
      this.formdata = { ...formdata }
    },

    /**
     * @description: 保存事件
     * @return {*}
     */
    submitForm() {
      if (this.$refs.TobSalesOrderInfo) {
        this.$refs.TobSalesOrderInfo.validateForm()
      }
    },

    /**
     * @description: 保存回调事件
     * @param {*} originalFormData - 主表数据
     * @return {*}
     */
    async handleValidForm(originalFormData) {
      // 调用父组件CommonDetailHeader保存方法
      const formData = deepClone(originalFormData)

      this.$refs.CommonDetailHeader.handleSubmitForm(formData)
    },

    /**
     * @description: 刷新数据
     * @return {*}
     */
    refreshData() {
      this.$refs.CommonDetailHeader.loadPageData()
    }

  }
}
</script>

