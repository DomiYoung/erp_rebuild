<template>
  <div class="qaq" style="padding: 20px 20px 0px 20px">
    <div class="filter-container">
      <el-radio-group
        v-model="listQuery.TimeDimension"
        class="filter-item"
        @change="changeTime"
      >
        <el-radio-button label="0">周</el-radio-button>
        <el-radio-button label="1">月</el-radio-button>
      </el-radio-group>
      <span class="filter-item date-picker-smaller">
        <el-date-picker
          v-trim
          v-model="listQuery.month"
          :picker-options="pickerOptions1"
          type="monthrange"
          size="mini"
          value-format="yyyy-MM"
          format="yyyy-MM"
          range-separator="至"
          start-placeholder="开始月份"
          end-placeholder="结束月份"
          @change="changeCreateTime"
        />
      </span>

      <el-select
        v-trim
        v-model="listQuery.ShowDimension"
        class="filter-item wth_100"
        placeholder="请选择"
        filterable
        @change="changeShowDimension"
      >
        <el-option
          v-for="item in baseInfo.CostBenefitAnalysisShowDimension"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.brandCode"
        class="filter-item wth_200"
        placeholder="请选择品牌"
        filterable
        multiple
        collapse-tags
        clearable
        @change="changeBrand"

      >
        <el-option
          v-for="item in brandList"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.CategoryNos"
        :multiple-limit="listQuery.ShowDimension==='0'?AnalysisDataMaxCategoryCount:999"
        class="filter-item wth_200"
        placeholder="请选择品类"
        filterable
        multiple
        collapse-tags
        @change="changeCategoryNo"

      >
        <el-option
          v-for="item in comCategoryList"
          :key="item.categoryNo"
          :label="item.categoryName"
          :value="item.categoryNo"
        />
      </el-select>
      <el-select
        v-trim
        v-if="listQuery.ShowDimension==='1'"
        v-model="listQuery.SpuNos"
        :multiple-limit="AnalysisDataMaxSpuCount"
        multiple
        collapse-tags
        class="filter-item wth_250"
        placeholder="请选择产品"
        filterable
      >
        <el-option
          v-for="item in comSpusList"
          :key="item.spuNo"
          :label="item.spuName"
          :value="item.spuNo"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.IsOverview"
        class="filter-item wth_100"
        placeholder="请选择"
        filterable
      >
        <el-option
          v-for="item in displayModeList"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-checkbox v-model="listQuery.GoalsVisible">显示预算</el-checkbox>
      <el-button
        type="primary"
        class="filter-item"
        icon=" el-icon-search"
        @click="getList()"
      >搜索</el-button
      >
      <el-button class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>

    <div v-loading="businessTableLoading">
      <ve-table
        id="table"
        :columns="columns"
        :table-data="list.values"
        :border-around="true"
        :border-x="true"
        :border-y="true"
        :cell-span-option="cellSpanOption"
        :column-width-resize-option="columnWidthResizeOption"
        :scroll-width="1000"
        max-height="calc(100vh - 210px)"
        row-key-field-name="rowKey"
        stripe
        fixed-header
      />
      <div
        v-show="list.values.length === 0"
        class="empty-data"
      >
        暂无数据
      </div>
    </div>

  </div>
</template>
<script>
import { GetBaseData } from '@/api/common'
import { QueryProductDimension, GetCategoriesAndSpus } from '@/api/businessCoreData'
import XLSX from 'xlsx'
import FileSaver from 'file-saver'
export default {
  name: 'BusinessOperationTable',
  data() {
    return {
      virtualScrollOption: {
        // 是否开启
        enable: true
      },
      brandList: [],
      tableLoading: false,
      businessTableLoading: false,
      profitAnalysisTableLoading: false,
      list: {
        values: []
      },

      originList: [],
      filterList: [],
      tableHeight: 750,
      spanObj: {},
      // 合计
      sumInfo: {
        Income: '',
        Cost: '',
        MarketingCost: '',
        NetProfit: '',
        NetInterestRate: ''
      },
      listQuery: {
        month: '',
        IsOverview: 'false',
        TimeDimension: '0',
        CategoryNos: [],
        GoalsVisible: false,
        SpuNos: '',
        ShowDimension: '1',
        brandCode: []
      },
      frozenFields: [
        '类别',
        '一级',
        '二级',
        '三级'
      ], // 冻结列
      exportLoading: false,
      categories: [], // 下拉选择内容
      spus: [],
      baseInfo: {
        CostBenefitAnalysisShowDimension: []
      },
      displayModeList: [],
      AnalysisDataMaxTimespan: [],
      pickerOptions1: {
        onPick: ({ maxDate, minDate }) => {
          if (minDate) {
            let limitMonth =
              this.listQuery.TimeDimension === '0'
                ? this.baseInfo.AnalysisDataMaxTimespan[0].value - 1
                : this.baseInfo.AnalysisDataMaxTimespan[1].value - 1
            limitMonth = Number(limitMonth)
            this.pickerMinDate = new Date(minDate).setMonth(
              new Date(minDate).getMonth() - limitMonth
            )
            this.pickerMaxDate = new Date(minDate).setMonth(
              new Date(minDate).getMonth() + limitMonth
            )
          }
        },
        // 禁用时间 打开选择器就调用
        disabledDate: (time) => {
          if (this.pickerMinDate != null) {
            // 点击月份后只允许选前后1年的时间
            return (
              time.getTime() < this.pickerMinDate ||
              this.pickerMaxDate < time.getTime()
            )
          }
        }
      },
      cellSpanOption: {
        bodyCellSpan: this.objectSpanMethod
      },
      columns: [],
      columnWidthResizeOption: {
        enable: true,
        minWidth: 30
      },

      AnalysisDataMaxSpuCount: 0, // spu限制选择数量
      AnalysisDataMaxCategoryCount: 0 // 类别限制选择数量
    }
  },
  computed: {
    // 分类选择项根据品牌动态筛选
    comCategoryList() {
      if (this.listQuery.brandCode.length === 0) {
        return this.categories
      } else {
        return this.categories.filter(item => this.listQuery.brandCode.includes(item.brandCode))
      }
    },
    // spu选择项根据分类及品牌动态变化
    comSpusList() {
      var filterArr = [...this.spus]
      if (this.listQuery.brandCode.length > 0) {
        filterArr = filterArr.filter(item => this.listQuery.brandCode.includes(item.brandCode))
      }
      if (this.listQuery.CategoryNos.length > 0) {
        filterArr = filterArr.filter(item => this.listQuery.CategoryNos.includes(item.categoryNo))
      }
      return filterArr
    }

  },
  watch: {
    'listQuery.IsOverview': {
      handler(newVal, oldVal) {
        if (this.list.values.length > 0) {
          this.businessTableLoading = true
          if (this.listQuery.IsOverview === 'true') {
            this.list.values = this.filterList
          } else {
            this.list.values = this.originList
          }
          this.businessTableLoading = false
        }
      }
    }
  },
  async created() {
    await this.initInfo()
    this.$forceUpdate()
  },
  mounted() {
    var height = document.body.clientHeight
    this.tableHeight = height - 350
  },
  methods: {
    // 切换品牌时，已选择分类及spu根据品牌筛选
    changeBrand(value) {
      const filterCategoryNos = this.categories.filter(item => this.listQuery.brandCode.includes(item.brandCode)).map(item => item.categoryNo)
      this.listQuery.CategoryNos = this.listQuery.CategoryNos.filter(item => filterCategoryNos.includes(item))
      const filterSpus = this.spus.filter(item => this.listQuery.brandCode.includes(item.brandCode)).map(item => item.spuNo)
      this.listQuery.SpuNos = this.listQuery.SpuNos.filter(item => filterSpus.includes(item))
    },
    // 切换分类时，已选择商品根据分类筛选
    changeCategoryNo(value) {
      const filterSpus = this.spus.filter(item => this.listQuery.CategoryNos.includes(item.categoryNo)).map(item => item.spuNo)
      this.listQuery.SpuNos = this.listQuery.SpuNos.filter(item => filterSpus.includes(item))
    },
    // 显示维度更换为分类时，分类需清空，否则限制失效
    changeShowDimension(value) {
      if (value === '0') {
        this.listQuery.CategoryNos = []
      }
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      // 列合并
      const _row = this.spanObj[column.field]
        ? this.spanObj[column.field][rowIndex]
        : 0
      const _col = _row > 0 ? 1 : 0
      return {
        rowspan: _row,
        colspan: _col
      }
    },

    initInfo() {
      /**
       * @description: 获取品牌
       * @param {*} name
       * @return {*}
       */
      GetBaseData({
        codetypes: 'DisplayMode,AnalysisDataMaxTimespan,CostBenefitBrands,AnalysisDataMaxSpuCount,AnalysisDataMaxCategoryCount,CostBenefitAnalysisShowDimension'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          this.displayModeList = this.baseInfo.DisplayMode
          this.AnalysisDataMaxTimespan = this.baseInfo.AnalysisDataMaxTimespan
          this.brandList = this.baseInfo.CostBenefitBrands
          this.AnalysisDataMaxSpuCount = Number(this.baseInfo.AnalysisDataMaxSpuCount[0].value)
          this.AnalysisDataMaxCategoryCount = Number(this.baseInfo.AnalysisDataMaxCategoryCount[0].value)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetCategoriesAndSpus().then((response) => {
        if (response.data.res_status_code === '0') {
          const { categories, spus } = response.data.res_content
          this.categories = categories
          this.spus = spus
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    changeTime() {
      this.listQuery.month = null
      this.changeCreateTime()
    },
    changeCreateTime() {
      if (!this.listQuery.month) {
        this.pickerMinDate = null
      }
    },
    // 清空列表数据
    resetData() {
      this.list = {
        values: []
      }
      this.columns = []
      this.sumInfo = {
        Income: '',
        Cost: '',
        MarketingCost: '',
        NetProfit: '',
        NetInterestRate: ''
      }
    },
    handleDownload() {
      var wb = XLSX.utils.table_to_book(document.querySelector('#table'), { raw: true })
      var wbout = XLSX.write(wb, {
        bookType: 'xlsx',
        bookSST: true,
        type: 'array'
      })
      try {
        const time = new Date().getTime()
        FileSaver.saveAs(
          new Blob([wbout], { type: 'application/octet-stream' }),
          `${'产品维度业务经营损益表'}.xlsx`
        )
      } catch (e) {
        if (typeof console !== 'undefined') console.log(e, wbout)
      }
      return wbout
    },
    getList() {
      if (!this.listQuery.month) {
        this.$message.error('请选择时间范围')
        return
      }
      // 显示维度为单品时，单品选择框必须有值
      if (this.listQuery.ShowDimension === '1') {
        if (this.listQuery.SpuNos.length === 0) {
          this.$message.error('请选择单品')
          return
        }
      } else {
        // 显示维度为品类时，品类选择框必须有值
        if (this.listQuery.CategoryNos.length === 0) {
          this.$message.error('请选择品类')
          return
        }
      }
      this.businessTableLoading = true
      const startMonth = this.listQuery.month[0]
      const EndMonth = this.listQuery.month[1]
      const { TimeDimension, IsOverview, CategoryNos, GoalsVisible, ShowDimension
      } = this.listQuery
      var params = {
        startMonth,
        EndMonth,
        IsOverview,
        TimeDimension,
        ShowDimension,
        CategoryNos: CategoryNos.join(','),
        GoalsVisible
      }
      if (ShowDimension === '1') {
        params['SpuNos'] = this.listQuery.SpuNos.join(',')
      }

      QueryProductDimension(params).then((res) => {
        if (res.data.res_status_code === '0') {
          // 无数据无须渲染动态列表、列名
          if (res.data.res_content === '无数据') {
            // 列名重置
            this.resetData()
            this.businessTableLoading = false
            return
          }
          const {
            fields,
            values,
            total,
            frozenFields
          } = res.data.res_content
          this.frozenFields = frozenFields
          // 格式化表头
          this.columns = fields.map((item, index) => {
            let temp
            if (!item.children) {
              temp = {
                key: item.key,
                field: item.key,
                title: item.title,
                align: index > 4 ? 'right' : 'left',
                width: index <= 4 ? 160 : 140
              }
            } else {
              const children = item.children.map((item) => {
                return {
                  key: item.key,
                  field: item.key,
                  title: item.title,
                  align: 'right',
                  width: 140
                }
              })
              temp = {
                title: item.title,
                align: 'center',
                width: 140,
                children
              }
            }
            if (index <= 4) {
              temp['fixed'] = this.frozenFields.includes(item.key) ? 'left' : ''
            }
            return temp
          })
          this.sumInfo = total
          const tempArr = values
          if (tempArr.length > 0) {
            this.filterList = tempArr.filter(
              (item) => item.isOverview === 'True'
            )
            this.originList = [...tempArr]
            if (this.listQuery.IsOverview === 'true') {
              this.list.values = this.filterList
            } else {
              this.list.values = this.originList
            }
          }
          this.spanObj = this.dataMethod(this.list.values, [
            '类别',
            '一级',
            '二级',
            '三级'
          ])
          this.businessTableLoading = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    dataMethod(data, isH) {
      // 循环数据
      const [spanObj, pos] = [{}, {}]
      for (const i in data) {
        const dataI = data[i]
        // 循环数据内对象，查看有多少key
        for (const j in dataI) {
          // 如果只有一条数据时默认为1即可，无需合并
          if (+i === 0) {
            spanObj[j] = [1]
            pos[j] = 0
          } else {
            const [e, k] = [dataI, data[i - 1]]
            // 判断上一级别是否存在 ，
            // 存在当前的key是否和上级别的key是否一样
            // 判断是否有数组规定只允许那几列需要合并单元格的
            // null时无需合并
            if (
              k &&
              e[j] == k[j] &&
              (!isH || isH.length == 0 || isH.includes(j)) &&
              e[j] != null
            ) {
              // 如果上一级和当前一级相当，数组就加1 数组后面就添加一个0
              spanObj[j][pos[j]] += 1
              spanObj[j].push(0)
            } else {
              spanObj[j].push(1)
              pos[j] = i
            }
          }
        }
      }
      return spanObj
    },

    // 导出
    handleExport() {}
  }
}
</script>
<style lang="scss"  scoped>
.report {
  width: 20px;
  height: 20px;
}
.filter-container {
  padding-bottom: 0;
}
.wth_200{
  width: 220px;
}
.wth_100{
  width: 100px;
}
.wth_250{
  width: 330px;
}
.sum-info {
  padding-bottom: 10px;
  font-size: 14px;
}
.common-flex {
  display: flex;
  align-items: center;
}
/deep/ .el-range-separator {
  width: 30px;
}
::v-deep .showRow {
  visibility: false;
}

.empty-data {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  color: #666;
  height: calc(100vh - 210px);
  font-size: 16px;
  border: 1px solid #eee;
  border-top: 0;
}
</style>
