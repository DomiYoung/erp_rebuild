<template>
  <!-- 财务报表列表 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.report_name" placeholder="报表名称" clearable filterable class="filter-item" style="width: 220px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.template_name" placeholder="模板名称" clearable filterable class="filter-item" style="width: 220px;" @keyup.enter.native="handleFilter" />
          <el-date-picker v-trim v-model="listQuery.report_sequence_no" type="month" placeholder="报表期间" value-format="yyyy-MM" format="yyyy-MM" style="width:120px;vertical-align: middle;margin-bottom: 10px;" @keyup.enter.native="handleFilter"/>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves v-if="checkPermissionByMeta('deleteForIT',this.$route.meta.page_functions)=='9'" :disabled="multipleSelection.length==0" class="filter-item" type="primary" @click="handleDeleteForMultiple">删除</el-button>
          <el-button v-waves :loading="btnLoading" class="filter-item" type="primary" @click="handleGetVoucherDataReportByRabbit">拉取序时账</el-button>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      height="72vh"
      @refresh="getList"
      @getSelectionData="handleSelectionChange"
      @handleSelectionChangeAll="handleSelectionChangeAll"
    >
      <template slot="report_name" slot-scope="slotProps">
        <span class="cp underline name" @click="handleLook(slotProps.row)">{{ slotProps.row.report_name }}</span>
      </template>
    </CommonTable>
  </div>
</template>

<script>
import {
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import { GetReportList, NcDeleteReportFromReport, GetVoucherDataReportByRabbit } from '@/api/finance'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'FinancialStatementList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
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
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      multipleSelection: [],
      btnLoading: false
    }
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {},
  methods: {
    checkPermissionByMeta,
    // 多选
    handleSelectionChange(val) {
      val && this.callbackData(val)
    },
    // 全选
    handleSelectionChangeAll(data) {
      data && this.callbackData(data)
    },
    // 多选 - 删除
    handleDeleteForMultiple() {
      this.loading = true
      var data = []
      this.multipleSelection.forEach((item, index) => {
        data.push(item.report_id)
        if (!item.template_id) {
          this.$message({
            type: 'error',
            message: '存在非nc报表数据'
          })
          return false
        }
      })

      NcDeleteReportFromReport({ report_ids: data }).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '删除成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleGetVoucherDataReportByRabbit() {
      this.btnLoading = true
      GetVoucherDataReportByRabbit().then(res => {
        this.btnLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: res.data.res_content
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 返回数据处理
    callbackData(data) {
      this.multipleSelection = data
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 获取列表
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetReportList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取下拉框数据
    getInfo() {
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleLook(obj) {
      this.$router.push({
        path: '/finance/financReportFormsDetail',
        query: {
          report_id: obj.report_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看
          backUrl: 'financialStatementList'
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>
.name{
  color:#70c1a0;
  text-decoration: underline;
  font-weight: 700;
}
.searchButton{
  display:inline;
}
</style>
