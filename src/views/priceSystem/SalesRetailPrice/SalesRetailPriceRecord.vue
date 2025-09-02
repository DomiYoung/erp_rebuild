<template>
  <div class="app-container padding-tabs kol_home">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item search" @clearQuery="clearQuery">
        <div slot="searchHeader" class="promotion-date">
          <el-select
            v-model="listQuery.status"
            v-trim
            class="filter-item"
            clearable
            style="width: 100px;"
            placeholder="单据状态"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.SuggestRetailStatusEnum"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.business_type"
            v-trim
            class="filter-item"
            clearable
            style="width: 150px;"
            placeholder="业务类型"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.sell_price_type"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.line_status"
            v-trim
            class="filter-item"
            clearable
            style="width: 100px;"
            placeholder="行状态"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.PriceStatusEnum"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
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
          <el-input
            v-model="listQuery.create_user_name"
            v-trim
            placeholder="创建人"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker
            v-model="listQuery.check_time_start"
            type="date"
            clearable
            placeholder="审核日期起"
            value-format="yyyy-MM-dd 00:00:00"
            format="yyyy-MM-dd"
            class="filter-item"
            style="width: 150px;"
          />
          <el-date-picker
            v-model="listQuery.check_time_end"
            type="date"
            clearable
            placeholder="审核日期止"
            value-format="yyyy-MM-dd 23:59:59"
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
              v-if="checkPermissionByMeta('batchInvalidation', $route.meta.page_functions) === '9'"
              class="filter-item"
              type="primary"
              :loading="batchLoading"
              icon="el-icon-circle-close"
              @click="handleBatchInvalidation"
            >
              批量操作失效
            </el-button>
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
                <el-form-item label="调整单号">
                  <el-input
                    v-model="listQuery.apply_no"
                    v-trim
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调整标题">
                  <el-input
                    v-model="listQuery.title"
                    v-trim
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="更新人">
                  <el-input
                    v-model="listQuery.update_user_name"
                    v-trim
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select
                    v-model="listQuery.currency_code"
                    clearable
                    filterable
                    placeholder="币种"
                  >
                    <el-option
                      v-for="item in baseInfo.currency"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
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
                <el-form-item label="行生效时间起">
                  <el-date-picker
                    v-model="listQuery.effect_time_start"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 00:00:00"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="行生效时间止">
                  <el-date-picker
                    v-model="listQuery.effect_time_end"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 23:59:59"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="行失效时间起">
                  <el-date-picker
                    v-model="listQuery.lose_effect_time_start"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 00:00:00"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="行失效时间止">
                  <el-date-picker
                    v-model="listQuery.lose_effect_time_end"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 23:59:59"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="行创建时间起">
                  <el-date-picker
                    v-model="listQuery.create_time_start"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 00:00:00"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="行创建时间止">
                  <el-date-picker
                    v-model="listQuery.create_time_end"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 23:59:59"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="行更新时间起">
                  <el-date-picker
                    v-model="listQuery.update_time_start"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 00:00:00"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="行更新时间止">
                  <el-date-picker
                    v-model="listQuery.update_time_end"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd 23:59:59"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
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
      :list="list"
      :total="total"
      :field-conf="fileConfig"
      :cell-class-name="cellClassName"
      :list-loading="listLoading"
      :selection="true"
      :select-init="selectInit"
      @refresh="getList"
      @getSelectionData="handleSelectionChange"
      @handleSelectionChangeAll="handleSelectAll"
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
      </template>
    </CommonTable>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { BatchLoseEffectRetailPrice } from '@/api/priceSystem'
import { EexcuteDataSource } from '@/api/system'
import resizableTableMixin from '@/utils/resizableTableMixin'
import { parseTime, number_format } from '@/utils/index'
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
        goods_no: '',
        goods_name: '',
        curreny_code: '',
        goods_code: '',
        customer_name: '',
        page_no: 1,
        page_size: 50
      },
      baseInfo: {},
      exportFlag: false,
      GetBrandListAndSort: [],
      multipleSelection: [], // 多选数据
      list: [],
      total: 0,
      listLoading: false,
      batchLoading: false, // 批量操作loading
      priceFields: ['d_daily_price', 'd_a_level_price', 'd_s_level_price', 'd_private_domain_price', 'f_daily_price', 'f_a_level_price', 'f_s_level_price', 'f_private_domain_price'],
      // 字段类型映射
      fieldTypes: {
        price: [],
        time: [],
        status: []
      },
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
    // 获取列表
    this.getList()
    this.getInfo()
  },

  methods: {
    checkPermissionByMeta,
    parseTime,
    number_format,
    // 获取表格高度
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (column.property === 'd_daily_price' || column.property === 'f_daily_price') {
        return 'thick-left-border'
      } else if (column.property === 'f_private_domain_price') {
        return 'thick-right-border'
      }
      return ''
    },
    // 判断字段类型
    isFieldType(fieldCode, type) {
      if (!fieldCode) return false

      if (type === 'price') {
        return fieldCode.includes('price') && fieldCode !== 'recommended_retail_price'
      }

      return false
    },

    // 初始数据
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('SuggestRetailStatusEnum,sell_price_type,PriceStatusEnum,currency')

      EexcuteDataSource({ data_source_code: 'GetBrandListAndSort' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.GetBrandListAndSort = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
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
        module: 'sales',
        docModel: 'SalesRetailPrice',
        queryName: 'GetRetailPriceRecord',
        Query: { ...this.listQuery },
        ...PageInfo
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        const { data_list, total_count, field_conf } = res_content
        this.list = data_list
        this.fileConfig = field_conf
        this.total = total_count

        this.listLoading = false
        this.$nextTick(() => {
          // 恢复选中状态
          if (this.multipleSelection.length > 0) {
            this.list.forEach(item => {
              if (this.multipleSelection.includes(item.id)) {
                this.$refs.table.toggleRowSelection(item, true)
              }
            })
          }
        })
      } else {
        this.listLoading = false
      }
    },

    handleFilter() {
      this.multipleSelection = []
      this.listQuery.page_no = 1
      this.getList()
    },

    clearQuery() {
      this.listQuery = {
        goods_no: '',
        goods_name: '',
        curreny_code: '',
        goods_code: '',
        customer_name: '',
        page_no: 1,
        page_size: 50
      }
    },

    // 批量操作失效
    handleBatchInvalidation() {
      if (this.multipleSelection.length === 0) {
        this.$message({
          type: 'warning',
          message: '请至少选择一行数据'
        })
        return
      }
      this.$confirm('确定要批量操作失效吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.batchLoading = true
        BatchLoseEffectRetailPrice({ ids: this.multipleSelection }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              message: '批量操作成功',
              type: 'success'
            })
            this.getList()
          }
        }).finally(() => {
          this.batchLoading = false
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },

    // 处理多选数据
    handleSelectionChange(selection) {
      this.multipleSelection = selection.map(item => item.id)
    },

    // 处理全选/取消全选
    handleSelectAll(selection) {
      this.multipleSelection = selection.map(item => item.id)
    },

    // 多选条件限制
    selectInit(row) {
      return [10, 20].includes(row.status) && [0, 10].includes(row.line_status)
    },

    // 导出excel事件
    handleExport() {
      const params = {
        module: 'sales',
        docModel: 'SalesRetailPrice',
        queryName: 'GetRetailPriceRecord',
        Query: { ...this.listQuery }
      }
      // 使用来自 commonMixin 混入的 onExportExcel 方法
      this.onExportExcel(params)
    },

    // 分析表格字段，找出需要特殊处理的字段
    getSpecialFields() {
      // 重置字段类型映射
      this.fieldTypes = {
        price: [],
        time: [],
        status: []
      }

      // 获取表格配置
      const tableConfig = this.$refs.table.fieldConf
      if (!tableConfig || !tableConfig.field_list) return

      // 遍历表格配置，找出特殊字段
      tableConfig.field_list.forEach(item => {
        if (item.field_code !== 'recommended_retail_price' && item.field_code.includes('price')) {
          this.fieldTypes.price.push(item.field_code)
        }
        if (item.field_type === 'time') {
          this.fieldTypes.time.push(item.field_code)
        }
        if (item.field_type === 'statusTag') {
          this.fieldTypes.status.push(item.field_code)
        }
      })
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

::v-deep .cell .el-button+.el-button {
  margin-left: 4px;
}

::v-deep .thick-left-border {
  border-left: 1px solid #ddd !important;
}

::v-deep .thick-right-border {
  border-right: 1.5px solid #ddd !important;
}

</style>
