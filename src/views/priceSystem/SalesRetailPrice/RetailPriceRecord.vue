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
            v-model="listQuery.currency_code"
            clearable
            filterable
            class="filter-item"
            placeholder="币种"
          >
            <el-option
              v-for="item in baseInfo.currency"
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
              v-if="checkPermissionByMeta('exportPower', $route.meta.page_functions) === '9'"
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
                <el-form-item label="建议零售价起">
                  <el-input
                    v-model="listQuery.recommended_retail_price_start"
                    v-trim
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="建议零售价止">
                  <el-input
                    v-model="listQuery.recommended_retail_price_end"
                    v-trim
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="行备注">
                  <el-input
                    v-model="listQuery.remark"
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
      :cell-class-name="cellClassName"
      :field-conf="fileConfig"
      :list-loading="listLoading"
      @refresh="getList"
    >
      <!-- 建议零售价 -->
      <template slot="recommended_retail_price" slot-scope="scope">
        <span class="align-right">{{ scope.row.recommended_retail_price }} {{ scope.row.currency_code }}</span>
      </template>
      <template v-for="field in priceFields" :slot="field" slot-scope="scope">
        <div :key="field">
          <span>{{ showContent(scope.row[field]) }}</span><br />
          <span class="blue">{{ RateCom(scope.row[`${field}_rate`]) }}</span>
        </div>
      </template></CommonTable>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetRetailPriceFeturePageList, GetRetailPriceHistoryPageList, RetailPriceHistoryExport, GetRetailPriceFetureExport } from '@/api/priceSystem'
import { EexcuteDataSource } from '@/api/system'
import { getDateprocessing, number_format, exportBlob } from '@/utils'
import resizableTableMixin from '@/utils/resizableTableMixin'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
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
      priceFields: ['d_daily_price', 'd_a_level_price', 'd_s_level_price', 'd_private_domain_price', 'f_daily_price', 'f_a_level_price', 'f_s_level_price', 'f_private_domain_price', 'retail_warning_price', 'retail_live_warning_price'],
      rowData: [],
      total: 0,
      listLoading: false,
      tableHeight: 700, // 初始高度
      fileConfig: {}
    }
  },

  computed: {
    showContent() {
      return (value) => {
        if (value === null || value === undefined) {
          return ''
        } else if (typeof value === 'number') {
          return number_format(value)
        } else if (typeof value === 'string') {
          return value
        }
        return ''
      }
    },

    RateCom() {
      return (rate) => {
        // 将小数转换为百分比格式,并且保留两位小数
        return rate ? `${number_format(rate * 100)}%` : ''
      }
    }
  },
  created() {
    this.listQuery.effect_time = getDateprocessing(0)
    this.getList()
    this.getInfo()
  },

  methods: {
    number_format,
    exportBlob,
    checkPermissionByMeta,

    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('currency')
      EexcuteDataSource({ data_source_code: 'GetBrandListAndSort' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.GetBrandListAndSort = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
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
        GetRetailPriceFeturePageList(params).then(res => {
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
        GetRetailPriceHistoryPageList(params).then(res => {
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
        GetRetailPriceFetureExport(params).then(res => {
          this.exportBlob(res)
          this.exportFlag = false
        })
      } else {
        RetailPriceHistoryExport(params).then(res => {
          this.exportBlob(res)
          this.exportFlag = false
        })
      }
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (column.property === 'd_daily_price' || column.property === 'f_daily_price' || column.property === 'retail_warning_price') {
        return 'thick-left-border'
      } else if (column.property === 'retail_live_warning_price') {
        return 'thick-right-border'
      }
      return ''
    }
  }
}
</script>

<style lang="scss" scoped>
.loading-div {
  width: 97.5%;
  position: absolute;
}

.align-right {
  text-align: right;
  display: block;
}

::v-deep .thick-left-border {
  border-left: 1px solid #ddd !important;
}

::v-deep .thick-right-border {
  border-right: 1.5px solid #ddd !important;
}
</style>
