<template>
  <el-dialog
    :visible.sync="dialogTableVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    title="推广变更记录"
    top="5vh"
    width="70%"
  >
    <div>
      <CommonTable
        ref="table"
        :height="500"
        :list="list"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        @refresh="getList"
      >
        <template slot-scope="scope" slot="change_content_str">
          <span v-html="scope.row.change_content_str"></span>
        </template>
      </CommonTable>
    </div>
  </el-dialog>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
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
        package_id: ''
      }
    }
  },
  methods: {
    // 打开弹框
    openHandle(row) {
      this.dialogTableVisible = true
      this.listQuery.package_id = row.package_id
      this.getList()
    },
    handleFilter() {
      this.page_no = 1
      this.getList()
    },
    async getList(data) {
      this.listLoading = true
      this.listQuery.user_id = this.user_id
      if (data && data.tableListQuery) {
        const { page_size, page_no } = data.tableListQuery
        this.listQuery.page_no = page_no
        this.listQuery.page_size = page_size
      }
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteRecordModule',
        queryName: 'CelebPromoteRecordChangeHistoryPageList',
        Query,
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
