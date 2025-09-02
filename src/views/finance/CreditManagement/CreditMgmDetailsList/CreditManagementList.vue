<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="false"
        :table-height="
          visible
            ? 'calc(100vh - ' + (bottomPopoverHeight + 200) + 'px)'
            : '72vh'
        "
        module-prop="nc"
        doc-model-prop="QuotaLog"
      />
    </div>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'CreditApplyList',
  components: { AdvancedSearch, CommonList, BottomPopover, CommonTable, UploadFile },
  data() {
    return {
      dialogVisible: false,
      terminalDialogVisible: false,
      visible: false,
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      LabelList: [],
      brandList: [],
      activeNames: ['1'],
      properties: {},
      baseInfo: {
        provider_credit_change_status: []
      },
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsList: Object.freeze([]),
      detailsFieldConf: {},
      detailsListLoading: false,
      activeTableRow: {},
      formData: {
        id: null,
        invoice_url: null
      },
      formDataTerminal: {}
    }
  },
  mounted() {
    if (sessionStorage.getItem(this.$route.name)) {
      sessionStorage.removeItem(this.$route.name)
    }
    const { archive_name = '', shop_no = '' } = this.$route.query
    this.$refs['commonList'].listQuery.greater_than_business_type = 0
    this.$refs['commonList'].listQuery.archive_name = archive_name
    this.$refs['commonList'].listQuery.shop_no = shop_no
  }
}
</script>
