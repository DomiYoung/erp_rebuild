<template>
  <el-dialog
    :visible.sync="dialogTableVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    title="一盘货发票匹配入库单详情"
    top="5vh"
    width="70%"
  >
    <div>
      <div class="filter-container chooseMain">
        <el-button :loading="exportFlag" round class="filter-item hasIcon-btn" @click="handleExport()">导出</el-button>
      </div>
      <CommonTable
        ref="table"
        :height="500"
        :list="list"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        @refresh="getList"
      />
    </div>
  </el-dialog>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'
export default {
  name: 'TransferRecords',
  components: {
    CommonTable
  },
  mixins: [commonMixin],
  data() {
    return {
      dialogTableVisible: false,
      listLoading: false,
      list: [],
      field_conf: {},
      total: 0,
      row: {},
      listQuery: {
        page_no: 1,
        page_size: 50,
        document_name: null,
        order_no: ''
      },
      exportFlag: false
    }
  },
  methods: {
    exportBlob,

    handleOpen(row) {
      this.dialogTableVisible = true
      this.row = row
      this.getList()
    },
    // 导出
    handleExport() {
      this.exportFlag = true
      this.listQuery.settlement_id = this.row.id
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'InnerTradePurchaseSettlementMapping',
        queryName: 'GetInnerTradePurchaseSettlementMappingList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    },
    // 获取列表
    async getList() {
      this.listLoading = true
      this.listQuery.settlement_id = this.row.id
      const { page_size, page_no } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        module: 'nc',
        docModel: 'InnerTradePurchaseSettlementMapping',
        queryName: 'GetInnerTradePurchaseSettlementMappingList',
        Query: {
          ...this.listQuery
        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list, field_conf, total_count } = res
        this.list = data_list
        this.field_conf = field_conf
        this.total = total_count
        this.listLoading = false
      }
    }
  }
}
</script>
