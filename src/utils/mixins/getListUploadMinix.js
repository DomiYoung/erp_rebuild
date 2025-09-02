/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-06-13 17:10:04
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-02 11:15:09
 * @FilePath: \oak\src\utils\mixins\getListUploadMinix.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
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
        const params = this.buildPageQueryParams(listQuery)
        const res = await Apis.GetDocumentPageList(params)
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.list = data_list
          this.field_conf = field_conf
          this.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        this.$message.error('列表调用失败')
      } finally {
        this.listLoading = false
      }
    },
    // 导出
    async uploadHandle() {
      this.exportLoading = true
      try {
        const params = this.buildPageQueryParams(this.listQuery)
        const res = await Apis.ExportDocumentList({ ...params })
        this.exportBlob(res)
        setTimeout(() => {
          this.exportLoading = false
        }, 2000);
      } catch (err) {
        this.$message.error('导出失败')
      }
    },
    // 获取列表---明细列表
    async getDetailList(item) {
      this.detailObj.listLoading = true
      try {
        const params = this.buildDetailParams(item)
        const res = await Apis.GetDocumentPageList(params)
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.detailObj.list = data_list
          this.detailObj.field_conf = field_conf
          this.detailObj.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        this.$message.error('明细接口调用失败')
      } finally {
        this.detailObj.listLoading = false
      }
    },
  }
}
