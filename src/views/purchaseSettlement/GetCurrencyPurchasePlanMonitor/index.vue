<template>
  <div class="checkList app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker :clearable="false" v-model.trim="listQuery.purchase_date" type="date" style="width: 150px" format="yyyy-MM-dd" value-format="yyyy-MM-dd"/>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :list="list" :total="total" :field-conf="fieldConf" :list-query="listQuery" :list-loading="listLoading" height="72vh" @rightMenuOperation="rightMenuOperation" @refresh="getList"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleOpenReasonDialog()">
          <span>修改差异原因</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <RessonDialog ref="RessonDialog" @refresh="handleFilter" />
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/getCurrencyStockMonitor'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import RessonDialog from '../GetCurrencyStockMonitor/components/RessonDialog'
import { number_format, deepClone, parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'GetCurrencyStockMonitor',
  directives: { waves },
  components: {
    Contextmenu,
    AdvancedSearch,
    CommonTable,
    RessonDialog
  },
  data() {
    return {
      total: 0,
      list: [],
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        purchase_date: this.parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
      },
      activeTableRow: {},
      fieldConf: {}
    }
  },
  created() {
    this.getList()
  },
  methods: {
    number_format,
    deepClone,
    parseTime,
    /**
     * @description: 列表查询
     * @param {Object} data - 翻页等参数
     * @return {*}
     */
    getList(data = {}) {
      const listQuery = Object.assign(this.listQuery, data.tableListQuery)
      this.listLoading = true
      Api.GetCurrencyPurchasePlanMonitor({ ...listQuery }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, total_count, field_conf } = res.data.res_content
          this.list = data_list
          this.total = total_count
          this.fieldConf = field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 查询初始化
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    // 清空查询条件
    clearQuery() {
      this.$set(this.listQuery, 'purchase_date ', '')
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.commonTable.setCurrentRow(row)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 打开修改差异原因弹框
     * @param {*}
     * @return {*}
     */
    handleOpenReasonDialog() {
      this.$refs.RessonDialog.openDialog(this.activeTableRow)
    }
  }
}
</script>

