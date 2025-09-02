<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item search">
        <div slot="searchHeader" class="promotion-date">
          <el-select
            v-model="listQuery.warehouse_no"
            v-trim
            clearable
            filterable
            placeholder="请选择发货仓库"
            class="wth_180 filter-item"
          >
            <el-option v-for="item in warehouseNoList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="searcHandle">搜索</el-button>
          <div>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
          </div>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <CommonTable
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit()">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLog()">
          <Log :id="activeTableRow.id" :is-custom="true" :custom-data="customData" :is-low-code-type="true" title="操作日志" api-log-type="BusinessLog" show-type="text" type="erpa_search_tools_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增 -->
    <addCom ref="addCom" :type="type" :detail-obj="detailObj" @submit="submitHandle" />
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import getListUploadMinix from '@/utils/getListUploadMinix'
import FormApis from '@/api/commonPage/commonForm.js'
import CommonTable from '@/components/CommonTable'
import addCom from './components/addCom'
import Log from '@/components/Log' // 操作日志
import Api from '@/api/repertory/settlementParameter'
export default {
  components: {
    Contextmenu,
    AdvancedSearch,
    CommonTable,
    addCom,
    Log
  },
  directives: { waves },
  mixins: [getListUploadMinix],
  data() {
    return {
      listQuery: {
        warehouse_no: '',
        page_size: 50,
        page_no: 1
      },
      customData: { serviceCode: 'erp', table: 'warehouse_variance_config_tbl' },
      warehouseNoList: [],
      activeTableRow: {},
      list: [],
      total: 0,
      fieldConf: {},
      listLoading: false,
      module: 'nc',
      type: '',
      detailObj: {}
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },

  methods: {
    getInfo() {
      // 仓库
      Api.GetWareHouseInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseNoList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    clearQuery() {

    },
    // 修改
    handleEdit() {
      this.$refs.addCom.openHandle()
      this.detailObj = this.activeTableRow
      this.type = 'edit'
    },
    handleLog() {
      this.$refs.logCom.openHandle()
    },
    // 新增
    handleAdd() {
      this.$refs.addCom.openHandle()
      this.type = 'add'
    },
    submitHandle(item) {
      const formData = {
        docModel: 'WarehouseVarianceConfig',
        'formData': JSON.stringify({ ...item })
      }
      const params = {
        module: this.module,
        params: { ...formData }
      }
      console.log('params', params)
      FormApis.SaveDocument(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.$refs.addCom.closeHandle()
      })
    },
    searcHandle() {
      this.listQuery.page_no = 1
      this.getList()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 公共方法：构造分页查询参数
    buildPageQueryParams(activeName, listQuery) {
      const pageInfo = {
        page_size: listQuery.page_size,
        page_no: listQuery.page_no
      }
      return {
        module: 'nc',
        params: {
          docModel: 'WarehouseVarianceConfig',
          queryName: 'WarehouseVarianceConfigList',
          ...pageInfo,
          query: listQuery
        }
      }
    }
  }
}
</script>
<style lang="scss" scoped>

</style>
