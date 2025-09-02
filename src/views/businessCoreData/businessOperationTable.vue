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
        v-model="listQuery.BrandCode"
        class="filter-item wth_150"
        placeholder="请选择品牌"
        filterable
        clearable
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
        v-model="listQuery.IsOverview"
        class="filter-item wth_150"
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
      <!-- <el-button
        :icon="exportLoading ? 'el-icon-loading' : 'el-icon-download'"
        class="filter-item hasIcon-btn"
        round
        type="default"
        @click="handleExport"
      >导出</el-button
      > -->
      <el-button class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <div class="filter-item" @click="isShowDialog = true">
        <svg-icon
          class="report filter-item"
          icon-class="businessAnalysis"
          style="margin: 0px 10px"
          @click="isShowDialog = true"
        />
      </div>

      <el-button
        class="filter-item"
        type="text"
        @click="isShowDialog = true"
      >经营利润分析</el-button
      >
    </div>
    <div class="sum-info">
      合计：
      <span>收入：{{ sumInfo ? sumInfo.income : "" }}</span>
      <span>成本：{{ sumInfo ? sumInfo.cost : "" }}</span>
      <span>营销费用：{{ sumInfo ? sumInfo.marketingCost : "" }}</span>
      <span>净利润：{{ sumInfo ? sumInfo.netProfit : "" }}</span>
      <span>净利率：{{ sumInfo ? sumInfo.netInterestRate : "" }}</span>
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
    <el-dialog
      v-if="isShowDialog"
      :visible.sync="isShowDialog"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="月度经营利润分析"
      show-close
      width="50%"
    >
      <el-table
        v-loading="tableLoading"
        :data="monthList.analysisValues"
        border
        style="width: 100%"
      >
        <el-table-column
          v-for="item in monthList.analysisFields"
          :fixed="frozenFields.includes(item)"
          :prop="item.toString()"
          :key="item.toString()"
          :label="item.toString()"
          :width="'auto'"
        />
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isShowDialog = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetBrandList, GetBaseData } from '@/api/common'
import { CostBenefitAnalysis } from '@/api/businessCoreData'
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
      // 月度经营利润分析
      monthList: {
        analysisFields: [],
        analysisValues: []
      },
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
        BrandCode: '',
        month: '',
        IsOverview: 'false',
        TimeDimension: '0',
        GoalsVisible: false
      },
      frozenFields: [], // 冻结列
      exportLoading: false,
      isShowDialog: false,
      baseInfo: {},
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
      }
    }
  },
  watch: {
    'listQuery.IsOverview': {
      handler(newVal, oldVal) {
        if (this.list.values.length > 0) {
          this.businessTableLoading = true
          if (this.listQuery.IsOverview === 'true') {
            this.list.values = [...this.filterList]
          } else {
            this.list.values = [...this.originList]
          }
          // 需重新合并行,否则会合并数据错乱
          this.spanObj = this.dataMethod(this.list.values, [
            '类别',
            '一级',
            '二级',
            '三级'
          ])
          this.businessTableLoading = false
        }
      }
    }
  },
  created() {
    this.initInfo()
  },
  mounted() {
    var height = document.body.clientHeight
    this.tableHeight = height - 350
  },
  methods: {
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
          `${'品牌维度业务经营损益表'}.xlsx`
        )
      } catch (e) {
        if (typeof console !== 'undefined') console.log(e, wbout)
      }
      return wbout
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
        codetypes: 'DisplayMode,AnalysisDataMaxTimespan,CostBenefitBrands'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          this.displayModeList = this.baseInfo.DisplayMode
          this.AnalysisDataMaxTimespan = this.baseInfo.AnalysisDataMaxTimespan
          this.brandList = this.baseInfo.CostBenefitBrands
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
      this.monthList = {
        analysisFields: [],
        analysisValues: []
      }
    },
    getList() {
      if (!this.listQuery.month) {
        this.$message.error('请选择时间范围')
        return
      }
      if (!this.listQuery.BrandCode) {
        this.$message.error('请选择品牌')
        return
      }

      this.businessTableLoading = true
      const startMonth = this.listQuery.month[0]
      const EndMonth = this.listQuery.month[1]
      const { BrandCode, IsOverview, TimeDimension, GoalsVisible } = this.listQuery
      const params = {
        startMonth,
        EndMonth,
        BrandCode,
        IsOverview,
        TimeDimension,
        GoalsVisible
      }
      CostBenefitAnalysis(params).then((res) => {
        if (res.data.res_status_code === '0') {
          // 无数据无须渲染动态列表、列名
          if (res.data.res_content === '无数据') {
            this.resetData()
            this.businessTableLoading = false
            return
          }
          const {
            fields,
            values,
            total,
            frozenFields,
            analysisFields,
            analysisValues
          } = res.data.res_content
          this.monthList = { analysisFields, analysisValues }
          this.columns = fields.map((item, index) => {
            let temp
            if (!item.children) {
              temp = {
                key: item.key,
                field: item.key,
                title: item.title,
                align: index > 4 ? 'right' : 'left',
                width: index <= 4 ? index === 4 ? 170 : 160 : 140
              }
            } else {
              const children = item.children.map((item) => {
                return {
                  key: item.key,
                  field: item.key,
                  title: item.title,
                  align: index > 4 ? 'right' : 'left',
                  width: index <= 4 ? index === 4 ? 170 : 160 : 140
                }
              })
              temp = {
                title: item.title,
                align: 'center',
                width: index <= 4 ? index === 4 ? 170 : 160 : 140,
                children
              }
            }

            if (index <= 4) {
              temp['fixed'] = frozenFields.includes(item.key) ? 'left' : ''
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
          this.frozenFields = frozenFields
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
    }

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
