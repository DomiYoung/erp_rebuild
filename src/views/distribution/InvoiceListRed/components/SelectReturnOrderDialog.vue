<template>
  <el-dialog
    title="关联退货订单"
    :visible.sync="visible"
    width="70%"
    :before-close="handleClose"
    append-to-body
  >
    <!-- 搜索区域 -->
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="">
        <el-input
v-model="searchForm.invoice_from_name"
disabled
placeholder="请输入业务模块"
clearable />
      </el-form-item>
      <el-form-item label="">
        <el-date-picker
          v-model="searchForm.time_start"
          type="date"
          placeholder="下单日期起"
          value-format="yyyy-MM-dd"
        />
      </el-form-item>
      <el-form-item label="">
        <el-date-picker
          v-model="searchForm.time_end"
          type="date"
          placeholder="下单日期止"
          value-format="yyyy-MM-dd"
        />
      </el-form-item>
      <el-form-item label="">
        <el-input v-model="searchForm.account_no" placeholder="请输入对账单号" clearable />
      </el-form-item>
      <el-form-item label="">
        <el-input v-model="searchForm.order_no" placeholder="请输入退货单号" clearable />
      </el-form-item>
      <el-form-item>
        <el-button class="filter-item primary-btn hasIcon-btn" type="primary" @click="handleSearch">查询</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格区域 -->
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

    <!-- 底部按钮 -->
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取 消</el-button>
      <el-button class="filter-item primary-btn hasIcon-btn" type="primary" @click="handleConfirm">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import CommonListApi from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'

export default {
  name: 'SelectReturnOrderDialog',
  components: {
    CommonTable
  },
  data() {
    return {
      visible: false,
      searchForm: {
        invoice_from_name: '',
        company_name: '',
        provider_company_name: '',
        provider_company_code: '',
        time_start: '',
        time_end: '',
        account_no: '',
        order_no: ''
      },
      list: [],
      fieldConf: {},
      listLoading: false,
      selectedRows: [],
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
      }
    }
  },
  props: {
    query: {
      type: Object,
      default: () => ({})
    },
    ingoreIdSets: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    /**
     * 打开弹窗并初始化表单数据
     * @returns {Promise<void>}
     */
    async open() {
      this.visible = true
      
      // 需要同步的字段映射
      const formFields = {
        invoice_from_name: 'invoice_from_name',
        company_name: 'company_name',
        provider_company_name: 'provider_company_name',
        provider_company_code: 'provider_company_code'
      }

      try {
        // 创建新的表单数据对象
        const newSearchForm = { ...this.searchForm }
        
        // 批量更新数据
        Object.entries(formFields).forEach(([key, queryKey]) => {
          if (this.query[queryKey] !== undefined) {
            newSearchForm[key] = this.query[queryKey]
          }
        })

        // 一次性更新整个表单对象
        this.searchForm = newSearchForm
        
        await this.getList()
      } catch (error) {
        console.error('初始化表单数据失败:', error)
        this.$message.error('初始化数据失败，请重试')
      }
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
          queryName: `Apply.Relation.${this.searchForm.invoice_from_name}.OrderList`,
          Query: {
            id: Number(this.query.id),
            ...this.searchForm,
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

    // 关闭弹窗
    handleClose() {
      this.visible = false
      this.selectedRows = []
    },

    /**
     * 选择行
     */
    handleSelectionChange(val) {
      this.selectedRows = val
    },

    /**
     * 确认选择
     */
    handleConfirm() {
      if (!this.selectedRows.length) {
        this.$message.warning('请选择退货订单')
        return
      }
      this.$emit('confirm', this.selectedRows)
      this.handleClose()
    }
  }
}
</script>

<style lang="scss" scoped>
.search-form {
  margin-bottom: 20px;
}
.pagination-container {
  margin-top: 20px;
  text-align: right;
}
</style> 