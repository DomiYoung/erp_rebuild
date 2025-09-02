<template>
  <div>
    <!-- 导入历史 tab -->
    <div class="padding-10-container margin_10">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.file_name" placeholder="文件名" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.user_name" placeholder="操作人" clearable filterable class="filter-item" style="width: 180px" @keyup.enter.native="handleFilter" />
            <el-date-picker
              v-model="listQuery.start_time"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy - MM - dd 00:00:00"
              value-format="yyyy-MM-dd"
              placeholder="上传时间起"
              @keyup.enter.native="handleFilter"/>
            <el-date-picker
              v-model="listQuery.end_time"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy - MM - dd "
              value-format="yyyy-MM-dd 23:59:59"
              placeholder="上传时间止"
              @keyup.enter.native="handleFilter"/>
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          </div>
          <div slot="searchList" class="filter-container">
          </div>
        </AdvancedSearch>
        <CommonTable
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="'50vh'"
          style="padding-top: 10px"
          @refresh="getList"
        >
          <template slot="operate" slot-scope="scope">
            <a v-if="scope.row.status === -1" target="_blank" @click="handleRetryOperation(scope.row)">重新执行</a>
          </template>
        </CommonTable>
      </div>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import {
  CreateDocRecon
} from '@/api/categoryBox/categoryBoxTableList'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'Import',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
    queryName: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false

    }
  },
  methods: {
    // 方法

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'recon',
        params: {
          DocModel: 'AlipayBillData',
          queryName: this.queryName || 'GetUploadHistoryFileList',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 重新执行
     * @return {*}
     */

    async handleRetryOperation(row) {
      try {
        // 调用子组件的校验方法
        // 校验通过，执行其他逻辑
        await CreateDocRecon({ ids: row.id }).then(response => {
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '重新执行成功'
            })
            this.getList()
            this.$emit('handleSubmit')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } catch (error) {
        // 校验失败，处理错误
        this.$message.error(error)
      }
    }

  }
}
</script>
<style scoped lang="scss">
.margin_10{
  margin-top: 10px;
}
</style>
