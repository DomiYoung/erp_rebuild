<template>
  <div>
    <el-card class="box-card mg_bom_10" shadow="never">
      <template v-if="!showChart">
        <div slot="header" class="clearfix">
          <span>{{ reportObj.search_name }}</span>
          <el-popover
            v-if="reportObj.tips"
            placement="right"
            width="400"
            trigger="click">
            <div
              style="overflow:hidden;whtie-space:nowrap;text-overflow:ellipsis"
              v-html="preText(reportObj.tips)"></div>
            <i slot="reference" class="el-icon-warning-outline pointer"></i>
          </el-popover>
          <div class="btn_style">
            <el-button
            class="filter-item"
            type="primary"
            @click="subscribeHandle"
          >
            我的订阅
          </el-button>

          <el-button
            v-if="reportObj.export_flag"
            class="filter-item"
            type="primary"
            @click="handleDownload(reportObj)">导出</el-button>
          </div>

        </div>
        <CommonTable
          ref="table"
          :table-key="`${reportObj.id}`"
          :list="list"
          :total="total"
          :field-conf="fieldConf"
          :list-loading="listLoading"
          :offset-x="0"
          :offset-y="0"
          :summary-method="summaryMethod"
          :class="displayClass"
          :style="{ marginBottom: total > 0 ? '-10px' : '25px' }"
          :height="tableHeight + 'px'"
          @refresh="getList"
        />
      </template>
      <template v-else>
        <div slot="header" class="clearfix">
          <span>{{ reportObj.search_name }}</span>
          <el-popover
            v-if="reportObj.tips"
            placement="right"
            width="400"
            trigger="click">
            <div
              style="overflow:hidden;whtie-space:nowrap;text-overflow:ellipsis"
              v-html="preText(reportObj.tips)"></div>
            <i slot="reference" class="el-icon-warning-outline pointer"></i>
          </el-popover>
        </div>
        <ChartList :chart-source-list="chartList" :is-sum-page="1" />
      </template>

    </el-card>
    <!-- 我的订阅弹框 -->
    <SubscribeTableCom ref="SubscribeTableCom" :search-id="listQuery.search_id" :report-obj="reportObjCp" :tabId="tabId" :param_list="param_list"/>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import ChartList from '@/components/Charts/ChartList'
import { ExecuteSearchToolInstance } from '@/api/system'
import numberPrecision from 'number-precision'
import { addClac, number_format } from '@/utils/index'
import {
  GetViewChartDataBySearchID
} from '@/api/system'
import SubscribeTableCom from '@/views/toolBox/components/SubscribeTableCom'

export default {
  name: 'ReportForm',
  components: { CommonTable, ChartList,SubscribeTableCom },
  props: {
    reportObj: {
      type: Object,
      default: () => {}
    },
    listQuery: {
      type: Object,
      default: () => {}
    },
    isSumPage: {
      type: [Number, String],
      default: 1
    },
    tabId:{
      type: [Number, String],
      default: null
    },
    param_list: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      searchData: {
        page_no: 1,
        page_size: 50
      },
      list: [],
      fieldConf: {},
      total: 0,
      listLoading: false,
      specificFieldResult: [], // 合计字段
      chartList: [],
      reportObjCp: {},
      tableHeight: 0
    }
  },
  computed: {
    showChart() {
      if (!this.reportObjCp || !this.reportObjCp.viewchart_list) return false
      return this.reportObjCp.viewchart_list.some(item => item.main_view > 0)
    },
    displayClass() {
      if (this.specificFieldResult && this.specificFieldResult.length > 0 && (this.reportObj.is_after_end_sum || this.reportObj.specific_field)) {
        return ''
      } else {
        return 'display-n'
      }
    }
  },
  watch: {
    listQuery: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.searchData = {
            page_no: 1,
            page_size: 50
          }
          this.searchData = Object.assign(this.searchData, newVal)
        }
      },
      deep: true,
      immediate: true
    },
    reportObj: {
      deep: true,
      immediate: true, // 用于观察 reportObj 内部属性的变化
      handler(newVal, oldVal) {
        // 在这里，你可以检测 reportObj 对象或其属性的变化
        this.reportObjCp = newVal
      }
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {
    resizeTable() {
      // 自适应高度的逻辑
      this.$nextTick(() => {
        const table = this.$refs.table.$el
        const offsetTop = table.getBoundingClientRect().top
        this.tableHeight = window.innerHeight - offsetTop - 125
      })
    },
    addClac,
    number_format,
    // 导出
    async handleDownload(obj) {
      await this.$confirm(
        '本次导出最多只能导出100000行数据，如有特殊需求请联系管理人员。',
        '确认导出？',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
      ExecuteSearchToolInstance({
        ...this.searchData,
        search_id: obj.id,
        export_flag: '1'
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    renderPage(type) {
      const { is_default_load } = this.reportObjCp
      if ((type === 'load' && is_default_load > 0) || type === 'handleFilter') {
        !this.showChart ? this.getList() : this.getChartList()
      }
    },
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.$set(this.searchData, 'search_id', this.reportObj.id)
      const response = await ExecuteSearchToolInstance({ ...this.searchData, ...tableListQuery })
      if (+response.data.res_status_code === 0) {
        this.list = response.data.res_content.data_list
        this.total = response.data.res_content.total_count
        this.fieldConf = response.data.res_content.field_conf
        this.specificFieldResult = response.data.res_content.specific_field_result
        if (+this.fieldConf.field_list.length === 0) this.fn()
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
      this.listLoading = false
    },
    // 我的订阅
    subscribeHandle(){
      this.$refs.SubscribeTableCom.openHandle()
    },
    // 获取图表数据
    getChartList() {
      GetViewChartDataBySearchID({ is_sum_page: this.isSumPage, ...this.listQuery }).then(response => {
        this.listLoading = false
        if (Number(response.data.res_status_code) === 0) {
          this.chartList = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    fn() {
      if (!this.list || this.list.length === 0) {
        return
      }

      const confList = Object.keys(this.list[0]).map(key => ({
        field_name: key,
        field_code: key,
        can_visible: 1,
        text_align: 'left',
        field_type: 'string',
        show_tooltip: 0,
        freeze_type: null,
        is_slot: 0,
        is_sort: 1,
        field_sort: 0,
        is_show: 1,
        field_width: 100,
        id: 0,
        base_master_id: 0,
        base_detail_id: 0,
        user_id: 0,
        update_time: '0001-01-01T00:00:00'
      }))

      this.fieldConf.field_list = confList
    },

    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    summaryMethod({ columns, data }) {
      const sums = []
      const values = {}

      this.specificFieldResult && this.specificFieldResult.forEach(e => {
        values[e.specific_field] = data.map(item => Number(item[e.specific_field]))
        this.fieldConf.field_list.forEach(f => {
          if (f['field_code'] === e.specific_field) {
            columns.forEach((column, index) => {
              if (index === 0) {
                sums[index] = '合计'
                return
              }
              if (column.property === e.specific_field) {
                const value = this.reportObj.is_after_end_sum ? e.specific_value : this.sum(values[e.specific_field])
                sums[index] = this.sumFormat(f['field_type'], value)
              }
            })
          }
        })
      })
      return sums
    },
    sum(val) {
      return val
        .filter(item => !isNaN(item))
        .reduce((prev, curr) => this.addClac(prev, curr), 0)
    },
    sumFormat(type, val) {
      const formatFunctions = {
        'number': () => this.number_format(val),
        'int': () => this.number_format(val, 0),
        'int4': () => this.number_format(val, 4),
        'int6': () => this.number_format(val, 6),
        'percent': () => numberPrecision.times(val, 100) + '%'
      }

      return (formatFunctions[type] && formatFunctions[type]()) || val
    },
    preText(pretext) {
      return pretext.split('\n').join('<br/>')
    }
  }
}
</script>

<style lang="scss" scoped>
.display-n {
  /deep/ .el-table__footer-wrapper{
    display: none;
  }
}
.btn_style {
  display: flex;
  float: right;
}
</style>
