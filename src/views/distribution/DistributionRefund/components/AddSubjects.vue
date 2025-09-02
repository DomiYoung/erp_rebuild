<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加主体" width="950px" top="10vh">
    <div class="filter-container">
      <el-select v-model="listQuery.biz_customer_id" :remote-method="remoteCompany" remote clearable style="width: 200px;" placeholder="请输入客户主体名称" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in subjectOrCustomersList" :key="item.id" :label="item.name" :value="item.id" />
      </el-select>
      <el-select v-model="listQuery.us_company_id" :remote-method="remoteCompany" remote clearable style="width: 200px;" placeholder="请输入客户所属公司" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in subjectOrCustomersList" :key="item.id" :label="item.name" :value="item.id"/>
      </el-select>
      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量添加</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      id="goodDetail"
      ref="table"
      :key="999"
      :data="list"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      header-cell-class-name="headerstyle2"
      height="500"
      @selection-change="handleSelectionChange">
      <el-table-column label="" align="center" width="40" prop="index" type="selection"/>
      <el-table-column label="客户主体" align="left" prop="name"/>
      <el-table-column label="所属公司" align="left" prop="us_company_name"/>
      <el-table-column label="币种" align="left" width="150" prop="currency_code"/>
      <el-table-column label="客商余额" align="left" width="150" prop="amount"/>
    </el-table>
    <pagination v-show="total>0" :total="total" :small="true" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

  </el-dialog>
</template>
<script>
import {
  GetRefundSubjectList,
  GetCompanyArchiveList // 选择客商主体
} from '@/api/distributionRefund/distributionRefundTableList'
import Pagination from '@/components/Pagination'
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves'
export default {
  name: 'AddSubjects',
  components: {
    Pagination
  },
  directives: {
    waves
  },
  props: {
    // 过滤明细列表
    filter_lists: {
      type: Array,
      default: () => []
    },
    // 查询参数
    filter_query: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisable: false,
      listQuery: {
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists
      },
      total: 0,
      field_conf: {},
      multipleSelection: [],
      subjectOrCustomersList: []

    }
  },
  mounted() {

  },
  created() {
  },
  methods: {

    /**
     * @description: 打开添加商品弹框
     * @param {*} query
     * @return {*}
     */
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'multipleSelection', [])
      this.$set(this, 'total', 0)
      this.$nextTick(() => {
        this.listQuery = Object.assign(this.clearQuery(), this.filter_query)
        // this.$refs.table && this.$refs.table.clearSelection()
      })
    },

    selectInit(row, index) {
      return true
    },

    /**
     * @description: 勾选框选中事件
     * @param {*} query
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 重置筛选条件
     * @param {*} query
     * @return {*}
     */

    clearQuery() {
      return {
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists || []
      }
    },

    /**
     * @description: 批量添加
     * @param {*} query
     * @return {*}
     */
    handleSave() {
      this.dialogVisable = false
      this.$emit('getSubjectData', this.multipleSelection)
    },

    /**
     * @description: 查询主体列表数据
     * @param {*} query
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      const listQuery = deepClone(this.listQuery)
      for (var key in this.listQuery) {
        if (listQuery[key] === '') {
          delete listQuery[key]
        }
      }
      GetRefundSubjectList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 客商远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyArchiveList(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    GetCompanyArchiveList(query) {
      GetCompanyArchiveList({ name: query }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  }
}
</script>
