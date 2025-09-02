<template>
  <div class="app-container padding-10-container margin_10">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-model="listQuery.business_type" v-trim clearable filterable placeholder="业务单据" class="filter-item">
            <el-option v-for="item in baseInfo.stockio_doctype_config_business_type" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input
            v-model="listQuery.type_code"
            v-trim
            placeholder="单据类型编码"
            clearable
            filterable
            class="filter-item"
            style="width: 200px"
            @keyup.enter.native="handleFilter"
          />
          <el-input v-model="listQuery.type_name" v-trim placeholder="单据类型名称" clearable filterable class="filter-item" style="width: 180px" @keyup.enter.native="handleFilter" />
          <el-select v-model="listQuery.status" v-trim filterable clearable placeholder="状态" class="filter-item">
            <el-option v-for="item in baseInfo.BasicDataStatus" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">
          <div class="button">
            <el-button class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter" />
          </div>
          <div>
            <!-- 新增 -->
            <el-button class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
          </div>

        </div>
        <div slot="searchList" class="filter-container">
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <CommonTable
      ref="table"
      :height="tableHeight"
      :list="list"
      :total="total"
      :field-conf="field_conf"
      :list-loading="listLoading"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    />
    <!-- 右侧 -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="detailHandle(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status !== 10" size="mini" icon="el-icon-document" @click.native="editHandle(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="toggleStatus(activeTableRow)">
          <span>{{ activeTableRow.status === 40 ? '停用' : '启用' }}</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.id"
            :is-custom="true"
            :custom-data="customData"
            :is-low-code-type="true"
            title="操作日志"
            api-log-type="BusinessLog"
            show-type="text"
            type="stockio_doctype_config_tbl"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增 -->
    <AddTypeConfigCom ref="addTypeConfigCom" @refresh="getList" />
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
import commonMixin from '@/utils/mixins/commonMixin.js'
import AddTypeConfigCom from './components/AddTypeConfigCom.vue'
import { EnableDocType, DisableDocType } from '@/api/supplyChain.js'
import Log from '@/components/Log'

export default {
  name: 'DocumentTypeconfig',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    AddTypeConfigCom,
    Log
  },
  mixins: [resizableTableMixin, commonMixin],
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        type: '',
        file_name: '',
        user_name: '',
        status: ''
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      baseInfo: {},
      customData: { serviceCode: 'erp', table: 'stockio_doctype_config_tbl' }

    }
  },
  created() {
    this.getBaseInfo()
    this.getList()
  },
  methods: {
    // 获取基础信息
    async getBaseInfo() {
      this.baseInfo = await this.fetchBaseInfo('BasicDataStatus,stockio_doctype_config_business_type')
    },
    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    // 查看操作日志
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    // 获取列表
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      if (tableListQuery) {
        const { page_size, page_no } = tableListQuery
        this.listQuery.page_size = page_size
        this.listQuery.page_no = page_no
      }
      this.listLoading = true
      const { page_size, page_no } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      // 获取品牌数据
      const params = {
        module: 'nc',
        docModel: 'StockIoDocTypeConfig',
        queryName: 'GetStockIoDocTypeConfigList',
        Query: { ...this.listQuery },
        ...PageInfo
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        const { data_list, total_count, field_conf } = res_content
        this.list = data_list
        this.field_conf = field_conf
        this.total = total_count

        this.listLoading = false
      } else {
        this.listLoading = false
      }
    },

    // 打开弹框
    handleAdd() {
      this.$refs['addTypeConfigCom'].open()
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    // 查看详情
    detailHandle(row) {
      this.$refs['addTypeConfigCom'].open(row, true, true)
    },

    // 编辑
    editHandle(row) {
      this.$refs['addTypeConfigCom'].open(row, true, false)
    },

    // 启用/停用
    toggleStatus(row) {
      const isEnable = row.status !== 40
      const actionText = isEnable ? '启用' : '停用'

      this.$confirm(`是否${actionText}该单据类型？`, '提示', {
        type: 'warning'
      }).then(async() => {
        try {
          const api = isEnable ? EnableDocType : DisableDocType
          const res = await api({ id: row.id })
          if (res.data.res_status_code === '0') {
            this.$message.success('操作成功')
            this.getList()
          } else {
            this.$message.error(res.data.res_message || '操作失败')
          }
        } catch (error) {
          this.$message.error('操作失败')
          console.error(error)
        }
      }).catch(() => {})
    },

    // 查看操作日志
    lookLog(row) {
    }

  }
}
</script>
<style scoped lang="scss">
.margin_10{
  margin-top: 10px;
}
</style>
