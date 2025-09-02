<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2022-11-09 16:17:44
-->
<template>
  <div v-loading="pageLoading" class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more = "false"
        class="filter-item"
        @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input
            v-trim
            v-model="listQuery.TradeNo"
            placeholder="订单编号"
            clearable
            filterable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.GoodsNo"
            placeholder="商品编号"
            clearable
            filterable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            v-waves
            :disabled="!queryId"
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          >
            明细查询
          </el-button>
          <el-button
            v-waves
            :loading="exportFlag"
            :disabled="!queryId"
            class="filter-item hasIcon-btn"
            type="default"
            round
            icon="el-icon-download"
            @click="handleExport">导出</el-button>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :total="total"
      :list="list"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
    />
  </div>

</template>

<script>
import { GetPageList } from '@/api/systemApi/orderChangeWarehouseMark.js'
import { parseTime, deepClone } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'

export default {
  name: 'DetailList',
  components: {
    CommonTable,
    AdvancedSearch
  },
  directives: {
    waves
  },
  props: {
    loading: {
      type: Boolean,
      default: false // 是否禁用
    },
    queryId: {
      type: [String, Number],
      default: '' // 是否禁用
    }
  },
  data() {
    return {
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: ''
      }, // 搜索条件
      list: [],
      fieldConf: {},
      total: 0,
      baseInfo: {},
      pageLoading: false,
      exportFlag: false,
      docModel: 'TradeTransferWarehousePrintLabel',
      queryName: 'TradeTransferWarehouseOrderList'
    }
  },
  computed: {},
  watch: {
    loading: function(newVal, oldVal) {
      this.pageLoading = newVal
    },
    queryId: function(newVal, oldVal) {
      newVal ? this.getList() : (this.list = [], this.total = 0)
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.queryId && this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    exportBlob,
    deepClone,
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      listQuery['docModel'] = this.docModel
      listQuery['queryName'] = this.queryName
      listQuery['query'] = {
        AnalysisId: this['queryId'],
        TradeNo: listQuery['TradeNo'],
        GoodsNo: listQuery['GoodsNo']
      }

      GetPageList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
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
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const params = {
        docModel: this.docModel,
        queryName: this.queryName,
        Query: {
          AnalysisId: this['queryId']
        }
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }

      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        this.exportBlob(res)
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
/deep/ .el-tabs__header {
  margin: 0px;
}
</style>
