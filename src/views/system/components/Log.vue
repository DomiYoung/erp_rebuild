<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-12-19 17:53:00
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2024-08-08 13:53:13
 * @FilePath: \oak\src\views\system\components\Log.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <el-dialog
      :visible.sync="dialogFormVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="操作日志"
      top="10vh"
    >
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :total="total"
        :field-conf="fieldConf"
        :list-loading="listLoading"
        is-show-index
        row-key="1"
        height="50vh"
        @refresh="getList"
      />
    </el-dialog>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
// import { GetSearchToolHistory } from '@/api/system'
export default {
  name: 'Log',
  components: {
    CommonTable
  },
  props: {
    search_id: {
      type: [Number, String],
      default: null
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        search_id: null
      },
      list: [],
      fieldConf: {},
      slotProps: {},
      dialogFormVisible: false
    }
  },
  methods: {
    handleOpen() {
      if (this.search_id) {
        this.dialogFormVisible = true
        this.getList()
      }
    },
    // 获取列表数据
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.$set(this.listQuery, 'search_id', this.search_id)
      // GetSearchToolHistory({ ...this.listQuery, ...tableListQuery }).then(
      //   response => {
      //     this.listLoading = false
      //     if (+response.data.res_status_code === 0) {
      //       this.list = response.data.res_content.data_list
      //       this.total = response.data.res_content.total_count
      //       this.fieldConf = response.data.res_content.field_conf
      //       if (this.$refs.table) {
      //         this.$refs.table.bodyWrapper.scrollTop = 0
      //       }
      //     } else {
      //       this.$message.error(response.data.res_message)
      //     }
      //   }
      // )
    }
  }
}
</script>

