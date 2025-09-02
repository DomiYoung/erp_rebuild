import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'
export default {
  data() {
    return {
    }
  },
  methods: {
    exportBlob,
    // 获取列表
    async getList(data = {}) {
      this.listLoading = true
      const listQuery = data.tableListQuery ? { ...this.listQuery, ...data.tableListQuery } : { ...this.listQuery }
      try {
        const params = this.buildPageQueryParams(this.activeName, listQuery)
        const res = await Apis.GetDocumentPageList(params)
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.list = data_list
          this.fieldConf = field_conf
          this.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        this.$message.error('Error loading data')
      } finally {
        this.listLoading = false
      }
    },
    // 导出
    async uploadHandle(obj) {
      this.listQuery = { ...this.listQuery, ...obj }
      try {
        const params = this.buildPageQueryParams(this.activeName, this.listQuery)
        const res = await Apis.ExportDocumentList({ ...params })
        this.exportBlob(res)
        if (this.$refs && this.$refs.Search && this.$refs.Search[0]) {
          this.$refs.Search[0].loading = false
        }
      } catch (err) {
        this.$message.error('Error in export')
      }
    }
  }
}
