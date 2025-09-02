<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item search">
        <div slot="searchHeader">
          <el-select v-model="listQuery.material_category" class="filter-item wth_150" clearable filterable placeholder="物料类型">
            <el-option v-for="item in baseInfo.material_category" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入物料编码" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入物料名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-model="listQuery.end_date"
            type="date"
            clearable
            class="filter-item"
            style="width:150px"
            placeholder="选择日期"
            value-format="yyyy-MM-dd HH:mm:ss"/>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button v-waves class="filter-item ml_10" type="primary" icon="el-icon-search" @click="handleFilter"/>
            <el-checkbox v-model="listQuery.use_stock" class="wth_180 filter-item " @change="useStockHandle">考虑半成品库存</el-checkbox>
          </div>
          <div>
            <el-button v-waves :loading="recalculateLoading" class="filter-item" type="primary" icon="el-icon-refresh" @click="handleRecalculate">计算</el-button>
            <el-select v-model="listQuery.version" class="filter-item wth_180" clearable filterable @change="handleFilter">
              <el-option v-for="item in versionList" :key="item.version" :label="item.version" :value="item.version"/>
            </el-select>
            <el-button v-waves :loading="downloadLoading" class="filter-item" icon="el-icon-download" @click="handleDownload">导出</el-button>
          </div>

        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <CommonTable
      ref="table"
      :list="list"
      :total="total"
      :height="tableHeight"
      :list-loading="listLoading"
      :field-conf-method="functionMmethod"
      @refresh="getList"
    />
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import {
  ExecMrpGoodsNetDemandOperation,
  GetMrpGoodsNetDemandSumList,
  GetMrpGoodsNetDemandVersionList,
  ExportMrpGoodsNetDemandList
} from '@/api/stockControl/rawMaterialPackagingMaterialsList'
import resizableTableMixin from '@/utils/resizableTableMixin'
import { GetBaseData } from '@/api/common'
import { exportBlob } from '@/utils/index'
export default {
  name: 'RawMaterialPackagingMaterialsList',
  components: {
    CommonTable,
    AdvancedSearch
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      list: [],
      total: 0,
      functionMmethod: 'GetRawMaterialPackagingMaterials',
      listQuery: {
        material_category: '',
        wdt_spec_no: '',
        goods_name: '',
        end_date: '',
        version: '',
        use_stock: false,
        page_no: 1,
        page_size: 50
      },
      baseInfo: {},
      versionList: [],
      recalculateLoading: false,
      downloadLoading: false,
      listLoading: false
    }
  },
  created() {
    this.getVersion()
    this.getInfo()
  },
  methods: {
    exportBlob,

    /**
     * @description: 获取版本号数据
     * @param {*} row
     * @return {*}
     */
    getVersion(type) {
      GetMrpGoodsNetDemandVersionList().then(res => {
        if (+res.data.res_status_code === 0) {
          const { res_content } = res.data
          // 处理数据格式
          this.versionList = res_content.map((version) => ({ version }))
          this.$set(this.listQuery, 'version', res_content[0])
          if (type) {
            this.getList()
          }
        }
      })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} row
     * @return {*}
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'material_category'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 搜索
     * @param {*} row
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_size = 50
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 获取列表接口
     * @param {*} row
     * @return {*}
     */
    getList(data = {}) {
      this.listLoading = true
      const { tableListQuery = {}} = data
      if (data.tableListQuery) {
        const { page_size, page_no } = tableListQuery
        this.listQuery.page_size = page_size
        this.listQuery.page_no = page_no
      }
      GetMrpGoodsNetDemandSumList({ ...this.listQuery }).then(res => {
        if (+res.data.res_status_code === 0) {
          const { data_list, total_count } = res.data.res_content
          this.total = total_count
          this.list = data_list
        }
      }).finally(() => {
        this.listLoading = false
      })
    },

    /**
     * @description: 计算
     * @param {*} row
     * @return {*}
     */
    handleRecalculate() {
      this.recalculateLoading = true
      ExecMrpGoodsNetDemandOperation().then(res => {
        if (res.data.res_status_code === '0') {
          this.getVersion(true)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.recalculateLoading = false
      })
    },

    /**
     * @description: 导出
     * @param {*} row
     * @return {*}
     */
    handleDownload() {
      this.downloadLoading = true
      ExportMrpGoodsNetDemandList({ ...this.listQuery }).then(res => {
        this.exportBlob(res)
      }).finally(() => {
        this.downloadLoading = false
      })
    },

    /**
     * @description: 切换半成品
     * @param {*} row
     * @return {*}
     */
    useStockHandle(val) {
      this.use_stock = val
      this.getList()
    }
  }
}
</script>
