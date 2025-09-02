<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogChartVisible"
      :visible.sync="dialogChartVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="图表显示"
      width="60%">
      <!-- 图表 -->
      <Specific :specific-field-result="specificFieldResult" />
      <div style="overflow-y:auto">
        <div v-for="(item, index) in chartList" :key="index">
          <Charts :options="item" :id="'charts' + index" :index="index"/>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { deepClone } from '@/utils/index'
import Charts from '@/views/toolBox/components/Charts'
import Specific from '@/views/toolBox/components/Specific'
import waves from '@/directive/waves' // Waves directive
import {
  GetViewChartDataBySearchID
} from '@/api/system'
export default {
  components: { Charts, Specific },
  directives: { waves },
  props: {
    colorRemarkList: {
      type: Array,
      default: () => []
    },
    chartObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogChartVisible: false,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        search_id: 615
      }, // 搜索条件
      start_week: '',
      end_week: '',
      option: {
        title: {
          text: '店铺销售图',
          left: 'left'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
            label: {
              show: true
            }
          }
        },
        toolbox: {
          show: true,
          feature: {
            mark: { show: true },
            dataView: { show: true, readOnly: false },
            magicType: { show: true, type: ['line', 'bar'] },
            restore: { show: true },
            saveAsImage: { show: true }
          }
        },
        legend: {
          data: []
        },
        grid: {
          top: '12%',
          left: '1%',
          right: '10%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: []
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        dataZoom: [
          {
            show: true,
            start: 0,
            end: 20
          },
          {
            type: 'inside',
            start: 0,
            end: 20
          },
          {
            show: true,
            yAxisIndex: 0,
            filterMode: 'empty',
            width: 30,
            height: '80%',
            showDataShadow: false,
            left: '93%'
          }
        ],
        series: []
      },
      option1: {
        title: {
          text: '店铺销售图',
          left: 'left'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
            label: {
              show: true
            }
          }
        },
        toolbox: {
          show: true,
          feature: {
            mark: { show: true },
            dataView: { show: true, readOnly: false },
            magicType: { show: true, type: ['line', 'bar'] },
            restore: { show: true },
            saveAsImage: { show: true }
          }
        },
        legend: {
          data: []
        },
        grid: {
          top: '12%',
          left: '1%',
          right: '10%',
          containLabel: true
        },
        xAxis: [],
        dataZoom: [
          {
            show: true,
            start: 0,
            end: 20
          },
          {
            type: 'inside',
            start: 0,
            end: 20
          },
          {
            show: true,
            yAxisIndex: 0,
            filterMode: 'empty',
            width: 30,
            height: '80%',
            showDataShadow: false,
            left: '93%'
          }
        ]
      },
      option2: {
        title: {
          text: '饼图',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          left: 'left'
        },
        series: [
          {
            type: 'pie',
            radius: '50%',
            data: [],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      },
      option3: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          }
        },
        grid: {
          right: '20%'
        },
        toolbox: {
          feature: {
            dataView: { show: true, readOnly: false },
            restore: { show: true },
            saveAsImage: { show: true }
          }
        },
        legend: {
          data: []
        },
        xAxis: [
          {
            type: 'category',
            axisTick: {
              alignWithLabel: true
            },
            axisLabel: {
              interval: 0,
              rotate: 20 // 角度顺时针计算的
            },
            data: []
          }
        ],
        yAxis: [],
        series: []
      },
      chartList: [],
      flag: 0,
      specificFieldResult: [] // 合计字段及汇总值
    }
  },
  watch: {
    dialogChartVisible: {
      handler(val) {
        if (val) {
          this.searcHandle()
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    // 备注弹框
    openHandle() {
      this.dialogChartVisible = true
    },
    closeHandle() {
      this.dialogChartVisible = false
    },
    deepClone,
    // 获取图表数据
    getList() {
      GetViewChartDataBySearchID(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          const list = deepClone(response.data.res_content)
          if (list && list[0]) {
            this.specificFieldResult = list[0].specific_field_result
          }
          list.forEach((item, index) => {
            if (
              item.type == 'line'
            ) {
              const len = item['xAxis'] && item['xAxis']['data'] && item['xAxis']['data'].length
              const dataZoom = this.option.dataZoom.map(item => {
                if ('end' in item) {
                  item['end'] = len > 40 ? 60 : 100
                }
                return item
              })
              this.$set(item, 'tooltip', this.option.tooltip)
              this.$set(item, 'toolbox', this.option.toolbox)
              this.$set(item, 'grid', this.option.grid)
              this.$set(item, 'dataZoom', dataZoom)
              this.$set(item, 'legend', {
                data: item.legend.data,
                type: 'scroll',
                width: '60%'
              })
              item.xAxis.axisLabel = {
                interval: 0,
                rotate: 20 // 角度顺时针计算的
              }
            } else if (
              item.type === 'bar'
            ) {
              const len = item['xAxis'] && item['xAxis']['data'] && item['xAxis']['data'].length
              const dataZoom = this.option1.dataZoom.map(item => {
                if ('end' in item) {
                  item['end'] = len > 40 ? 60 : 100
                }
                return item
              })
              this.$set(item, 'tooltip', this.option1.tooltip)
              this.$set(item, 'toolbox', this.option1.toolbox)
              this.$set(item, 'grid', this.option1.grid)
              this.$set(item, 'dataZoom', dataZoom)
              this.$set(item, 'legend', {
                data: item.legend.data,
                type: 'scroll',
                width: '60%'
              })
              item.xAxis.axisLabel = {
                interval: 0,
                rotate: 20 // 角度顺时针计算的
              }
            } else if (item.type == 'pie') {
              this.$set(item, 'tooltip', this.option2.tooltip)
              this.$set(item, 'legend', this.option2.legend)
              this.$set(item, 'series', this.option2.series)
            }

            if (item.multiple_yAxis) {
              this.$set(item, 'tooltip', this.option3.tooltip)
              this.$set(item, 'dataZoom', this.option.dataZoom)
              this.$set(item, 'legend', {
                data: item.legend.data,
                type: 'scroll',
                width: '60%'
              })
              this.$set(this.option3.xAxis[0], 'data', item.xAxis.data)
              this.$set(item, 'xAxis', this.option3.xAxis)
              this.$set(item, 'yAxis', [])
              let left = 0
              let right = 0
              item.multiple_yAxis.forEach(o => {
                this.$set(o, 'type', 'value')
                this.$set(o, 'axisLine', { show: true })
                if (o.position == 'left') left++
                if (o.position == 'right') right++
              })
              if (right == 1) {
                right = 10
              } else if (right > 1) {
                right = right * 5
              } else if (right < 1) {
                right = 5
              }
              left = left > 2 ? left * 5 : left > 0 ? 5 : 0
              this.$set(item, 'grid', {
                left: left + '%',
                right: right + '%'
              })
              this.$set(item, 'yAxis', item.multiple_yAxis)
            }
          })
          this.chartList = deepClone(list)
          const pieList = []
          this.chartList.forEach((element, index) => {
            this.$set(element, 'title', {
              text: element.chart_name,
              left: 'left'
            })

            if (element.pie_data && element.type == 'pie') {
              this.$set(element, 'title', {
                text: element.chart_name,
                left: 'center'
              })
              pieList.push(element)
            }
          })
          pieList.forEach(v => {
            v.series[0].data = deepClone(v.pie_data)
          })
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    searcHandle() {
      this.listQuery = Object.assign(this.listQuery, this.chartObj)
      this.getList()
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
