<template>
  <div class="app-container padding-tabs kol_home">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item search" @clearQuery="clearQuery">
        <div slot="searchHeader" class="promotion-date">
          <el-select
            v-model="listQuery.brand_code"
            v-trim
            class="filter-item"
            clearable
            style="width: 150px;"
            placeholder="品牌"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in GetBrandListAndSort"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
          <el-input
            v-model="listQuery.wdt_goods_no"
            v-trim
            placeholder="货品编码"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.goods_name"
            v-trim
            placeholder="货品名称"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.customer_category_no"
            placeholder="客户分类"
            clearable
            class="filter-item"
            style="width: 150px;"
          >
            <el-option
              v-for="item in categoryList"
              :key="item.customer_category_no"
              :label="item.customer_category_name"
              :value="item.customer_category_no"
            />
          </el-select>
          <el-input
            v-model="listQuery.customer_code"
            v-trim
            placeholder="客户编码"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.seller_nickname"
            v-trim
            placeholder="客户名称"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.business_mode"
            placeholder="请选择"
            class="filter-item"
            style="width: 150px;"
          >
            <el-option
              v-for="item in baseInfo.purchase_mode"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-date-picker
            v-model="listQuery.effect_time"
            type="date"
            :clearable="false"
            placeholder="生效日期"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            class="filter-item"
            style="width: 150px;"
          />
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">
          <div class="button">
            <el-button
              class="filter-item ml_05"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            />
          </div>
          <div>
            <el-button
              :loading="exportFlag"
              round
              icon="el-icon-download"
              class="filter-item hasIcon-btn"
              type="default"
              @click="handleExport()"
            >导出</el-button>
          </div>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container kol_container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="销售渠道">
                  <el-select
                    v-model="listQuery.sales_channel"
                    placeholder="请选择"
                    clearable
                    class="w100"
                  >
                    <el-option
                      v-for="item in salesChannelList"
                      :key="item.sales_channel"
                      :label="item.sales_channel_name"
                      :value="item.sales_channel"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="客户等级">
                  <el-input
                    v-model="listQuery.customer_level_name"
                    v-trim
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="可售状态">
                  <el-select
                    v-model="listQuery.can_sell_type"
                    placeholder="请选择"
                    clearable
                    class="w100"
                  >
                    <el-option
                      v-for="item in baseInfo.can_sell_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="供货价状态">
                  <el-select
                    v-model="listQuery.supply_set_type"
                    placeholder="请选择"
                    clearable
                    class="w100"
                  >
                    <el-option
                      v-for="item in baseInfo.supply_set_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="组合装编码">
                  <el-input
                    v-model="listQuery.suite_no"
                    v-trim
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <CommonTable
      ref="table"
      :height="tableHeight"
      :list="rowData"
      :total="total"
      field-conf-method="SalesGoodsSupplySearch"
      :list-loading="listLoading"
      @refresh="getList"
    >
      <!-- 建议零售价 -->
      <template slot="supply_price" slot-scope="scope">
        <span>{{ scope.row.supply_price }}</span><br />
        <span class="blue">{{ RateCom(scope.row.supply_rate) }}</span>
      </template>
    </CommonTable>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import {
  GetSalesChannelList // 销售渠道下拉数据源
} from '@/api/distributionStatement/distributionStatementTableList'
import { GetSupplyPriceFeturePageList, GetSupplyPriceFetureExport } from '@/api/priceSystem'
import { EexcuteDataSource } from '@/api/system'
import { getDateprocessing, number_format, exportBlob } from '@/utils'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'SalesRetailPriceRecord',
  components: {
    AdvancedSearch,
    CommonTable
  },
  mixins: [commonMixin, resizableTableMixin],
  data() {
    return {
      listQuery: {
        effect_time: '',
        brand_code: '',
        wdt_goods_no: '',
        goods_name: '',
        currency_code: '',
        recommended_retail_price_start: '',
        recommended_retail_price_end: '',
        remark: '',
        page_no: 1,
        page_size: 50
      },
      baseInfo: {},
      GetBrandListAndSort: [],
      exportFlag: false,
      rowData: [],
      total: 0,
      listLoading: false,
      tableHeight: 700, // 初始高度
      fileConfig: {},
      salesChannelList: [],
      categoryList: [] // 客户分类列表
    }
  },

  computed: {
    RateCom() {
      return (rate) => {
        // 将小数转换为百分比格式,并且保留两位小数
        return rate ? `${number_format(rate * 100)}%` : ''
      }
    }
  },
  created() {
    this.listQuery.effect_time = getDateprocessing(0)
    this.getInfo()
  },

  methods: {
    number_format,
    exportBlob,

    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('supply_set_type,can_sell_type,purchase_mode') || {} // 使用混入方法并处理返回结果
      // 如果purchase_mode数据存在，设置默认值
      if (this.baseInfo.purchase_mode && this.baseInfo.purchase_mode.length > 0) {
        const defaultValue = this.baseInfo.purchase_mode[0].value
        this.listQuery.business_mode = defaultValue || ''
        this.getList()
      }
      EexcuteDataSource({ data_source_code: 'GetBrandListAndSort' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.GetBrandListAndSort = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
      // 销售渠道下拉列表
      GetSalesChannelList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.salesChannelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      const PageInfo = {
        page_size: 200,
        page_no: 1
      }
      // 销售渠道下拉列表
      const params = {
        module: 'sales',
        docModel: 'SalesCustomerCategory',
        queryName: 'SalesCustomerCategoryList',
        Query: {
          status: 1
        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res.data_list && res.data_list.length) {
        this.categoryList = res.data_list || []
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message
        })
      }
    },
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      if (tableListQuery) {
        const { page_size, page_no } = tableListQuery
        this.listQuery.page_size = page_size
        this.listQuery.page_no = page_no
      }
      this.listLoading = true
      const params = {
        ...this.listQuery,
        page_no: this.listQuery.page_no,
        page_size: this.listQuery.page_size
      }
      const date1 = new Date(getDateprocessing(0))
      const date2 = new Date(this.listQuery.effect_time)
      if (date2 >= date1) {
        GetSupplyPriceFeturePageList(params).then(res => {
          if (res.data.res_status_code === '0') {
            const { data_list, total_count, field_conf } = res.data.res_content
            this.rowData = data_list
            this.fileConfig = field_conf
            this.total = total_count
            this.listLoading = false
          } else {
            this.$message.error(res.data.res_message)
          }
        })
      } else {
        this.getHistoryList(params)
      }
    },

    async getHistoryList() {
      const { page_size, page_no } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      // 获取品牌数据
      const params = {
        module: 'sales',
        docModel: 'SalesGoodsSupplySearch',
        queryName: 'SalesGoodsSupplySearchPageList',
        Query: { ...this.listQuery },
        ...PageInfo
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        const { data_list, total_count, field_conf } = res_content
        this.rowData = data_list
        this.fileConfig = field_conf
        this.total = total_count
        this.listLoading = false
      }
    },
    handleFilter() {
      this.getList()
    },
    clearQuery() {
      this.listQuery = {
        goods_no: '',
        goods_name: '',
        curreny_code: '',
        goods_code: '',
        customer_name: ''
      }
    },
    handleExport() {
      this.exportFlag = true
      const params = {
        ...this.listQuery,
        page_no: this.listQuery.page_no,
        page_size: this.listQuery.page_size
      }
      const date1 = new Date(getDateprocessing(0))
      const date2 = new Date(this.listQuery.effect_time)
      if (date2 >= date1) {
        GetSupplyPriceFetureExport(params).then(res => {
          this.exportBlob(res)
          this.exportFlag = false
        })
      } else {
        this.handleExportHistory()
      }
    },

    // 导出excel事件
    handleExportHistory() {
      const params = {
        module: 'sales',
        docModel: 'SalesGoodsSupplySearch',
        queryName: 'SalesGoodsSupplySearchPageList',
        Query: { ...this.listQuery }
      }
      // 使用来自 commonMixin 混入的 onExportExcel 方法
      this.onExportExcel(params)
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
