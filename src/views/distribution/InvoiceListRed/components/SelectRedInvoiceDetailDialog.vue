<template>
  <el-dialog
    title="选择红冲明细"
    :visible.sync="dialogVisible"
    :close-on-click-modal="false"
    append-to-body
    width="70%"
    :before-close="handleClose"
  >
    <!-- 搜索区域 -->
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="">
        <el-input v-model="searchForm.alias"  placeholder="开票内容" clearable />
      </el-form-item>
      <el-button
        type="primary"
        icon="el-icon-search"
        class="filter-item primary-btn hasIcon-btn"
        @click="handleSearch">查询</el-button>
    </el-form>

    <CommonTable
      ref="commonTable"
      :selection="true"
      :list="list"
      :list-loading="listLoading"
      :field-conf="fieldConf"
      :total="total"
      height="400px"
      @getSelectionData="handleSelectionChange"
      @handleSelectionChangeAll="handleSelectionChange"
    />

    <div slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取 消</el-button>
      <el-button type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleConfirm">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import CommonListApi from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'SelectRedInvoiceDetailDialog',
  components: {
    CommonTable
  },
  data() {
    return {
      invoiceId: this.$route.query.id,
      dialogVisible: false,
      list: [], // 红冲明细列表
      listLoading: false,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      selectedRows: [],
      // 查询参数
      searchForm: {
        alias: ''
      },
      // 表格字段配置
      fieldConf: {}
    }
  },
  props: {
    ingoreIdSets: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    /**
     * 打开弹窗
     */
    open() {
      this.dialogVisible = true
      this.getList()
    },

    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false
      this.selectedRows = []
    },

    /**
     * 查询
     */
    handleSearch() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * 获取列表数据
     */
    async getList() {
      this.listLoading = true
      const params = {
        module: 'invoice',
        params: {
          docModel: 'PartialWriteOff',
          queryName: 'Apply.InvoiceDetail',
          Query: {
            alias: this.searchForm.alias,
            id: Number(this.invoiceId),
            ignore_line_nos: this.ingoreIdSets.length > 0 ? this.ingoreIdSets.join(',') : ''
          },
          ...this.listQuery
        }
      }
      CommonListApi.GetDocumentPageList(params).then((response) => {
        const { res_status_code, res_content } = response.data
        if (+res_status_code === 0) {
          const { data_list, total_count, field_conf } = res_content
          this.list = data_list
          this.total = total_count
          this.fieldConf = field_conf
        }
      }).finally(() => {
        this.listLoading = false
      })
    },

    /**
     * 选择行变化
     * @param rows 
     */
    handleSelectionChange(rows) {
      this.selectedRows = rows 
    },

    /**
     * 确认选择
     */
    handleConfirm() {
      if (this.selectedRows.length === 0) {
        this.$message.warning('请选择红冲明细')
        return
      }
      this.$emit('confirm', this.selectedRows)
      this.handleClose()
    }
  }
}
</script> 