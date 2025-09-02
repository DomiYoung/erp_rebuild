<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-11-16 15:23:37
 * @LastEditors: WangQi
 * @LastEditTime: 2023-11-20 15:52:53
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.goodsNo" placeholder="请输入sku编码" clearable class="filter-item wth_200"/>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            v-waves
            class="filter-item"
            type="primary primary-btn"
            icon="el-icon-search"
            @click="handleFilter"/>
          <el-button
            v-waves
            :loading="exportLoading"
            class="filter-item hasIcon-btn"
            round
            type="default"
            icon="el-icon-download"
            @click="handleExport">导出</el-button>
        </div>
      </AdvancedSearch>

    </div>
    <CommonTable
      ref="table"
      :list="list"
      :total="0"
      :list-query="listQuery"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :height="tableHeight+50"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail()">
          <span>查看明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import commonApis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves'
import resizableTableMixin from '@/utils/resizableTableMixin'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import { exportBlob } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'

export default {
  name: 'StockBoardBrandSku',
  components: {
    CommonTable,
    Contextmenu,
    AdvancedSearch
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      listQuery: {
        goodsNo: ''
      },
      list: [],
      fieldConf: {},
      listLoading: false,
      exportLoading: false,
      docModel: 'NcAssetImpairmentStockBoard',
      queryName: 'StockBoardBrandSku',
      module: 'nc'
    }
  },

  created() {
    const { isFromOtherDetail, fieldCode, statisticDate, wdtBrandId } = this.$route.query
    if (isFromOtherDetail) {
      const listQuery = {
        fieldCode, statisticDate, wdtBrandId
      }
      this.listQuery = listQuery
      this.getList()
    }
  },
  methods: {
    exportBlob,
    /**
     * @description: 列表获取
     * @param {*} 翻页数据
     * @return {*}
     */
    getList(data) {
      this.list = []
      if (data && data.tableListQuery) var tableListQuery = data.tableListQuery
      const listQuery = Object.assign(this.listQuery, tableListQuery)
      const { module, docModel, queryName } = this
      this.listLoading = true
      const params = {
        module,
        params: {
          docModel,
          queryName,
          Query: {
            ...listQuery
          },
          page_no: 1,
          page_size: 99999
        }
      }
      commonApis.GetDocumentPageList(params).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf } = res.data.res_content
          this.fieldConf = field_conf
          this.list = data_list
          this.resizeTable()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.listLoading = false
      })
    },

    /**
     * @description: 搜索
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 查看明细
     * @param {*}
     * @return {*}
     */
    handleOpenDetail() {
      const { fieldCode, statisticDate, wdtBrandId } = this.listQuery
      const { goods_no, goods_name } = this.activeTableRow
      const flag1 = fieldCode.includes('detail') // 风险库存看板表头名包含：风险、期末、期初
      const flag2 = fieldCode.includes('change') //  风险库存看板表头名包含：入库 其他、入库 采购、消耗 销售、消耗 其他、消耗
      const path1 = '/finance/StockBoardBrandSkuDetailList'
      const path2 = '/finance/StockBoardBrandSkuChangeList'
      const path = flag1 ? path1 : flag2 ? path2 : ''

      if (flag1 || flag2) {
        this.$router.push({
          path,
          query: {
            fieldCode,
            statisticDate,
            wdtBrandId,
            goods_no,
            goods_name,
            isFromOtherDetail: true,
            t: +new Date()
          }
        })
      }
    },

    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      const { ...Query } = this.listQuery
      const { module, docModel, queryName } = this
      const params = {
        module,
        params: {
          docModel,
          queryName,
          Query
        }
      }
      commonApis.ExportDocumentList({
        ...params
      }).then(res => {
        this.exportBlob(res)
      }).catch((err) => {
        console.log('导出出错原因：' + err)
      }).finally(() => {
        this.exportLoading = false
      })
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.table.setCurrentRow(row)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }

}
</script>
