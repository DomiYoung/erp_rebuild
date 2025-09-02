<!--
 * @Author: etong
 * @Date: 2023-05-10 16:52:55
 * @LastEditTime: 2023-05-11 20:32:46
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\Charts\ChartList.vue
 * Think first, Program later
-->
<template>
  <div style="height:72vh;overflow-y:auto">
    <div
      v-for="(item, index) in chartSourceList"
      :key="index"
      :id="`charts${index}`"
      class="chart-container">
    </div>
  </div>
</template>

<script>
import echarts from 'echarts'

export default {
  name: 'GeneralChart',
  props: {
    chartSourceList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      baseOption: {
        title: { text: '', left: 'left' },
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow', label: { show: true }}},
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
        legend: { data: [], type: 'scroll', width: '60%' },
        grid: { top: '12%', left: '1%', right: '10%', containLabel: true },
        xAxis: { type: 'category', data: [], axisLabel: { interval: 0, rotate: 20 }},
        yAxis: { type: 'value' },
        dataZoom: [
          { show: true, start: 0, end: 20 },
          { type: 'inside', start: 0, end: 20 },
          { show: true, yAxisIndex: 0, filterMode: 'empty', width: 30, height: '80%', showDataShadow: false, left: '93%' }
        ],
        series: []
      },
      pieOption: {
        title: { text: '饼图', left: 'center' },
        tooltip: { trigger: 'item' },
        legend: { orient: 'vertical', left: 'left' },
        series: [
          { type: 'pie', radius: '50%', data: [], emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' }}}
        ]
      }
    }
  },
  watch: {
    chartSourceList: {
      handler() {
        this.$nextTick(this.initCharts)
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.initCharts()
  },
  methods: {
    initCharts() {
      this.chartSourceList.forEach((source, index) => {
        const chart = echarts.init(document.getElementById('charts' + index))
        const options = this.generateOptions(source)
        chart.setOption(options, true)
      })
    },
    generateOptions(item) {
      const option = item.type === 'pie' ? this.pieOption : this.baseOption
      const len = item['xAxis'] && item['xAxis']['data'] && item['xAxis']['data'].length
      if (option.dataZoom) {
        const dataZoom = option.dataZoom.map(zoom => {
          if ('end' in zoom) {
            zoom['end'] = len > 40 ? 60 : 100
          }
          return zoom
        })
        option.dataZoom = dataZoom
      }

      option.title.text = item.chart_name
      if (item.type !== 'pie') {
        option.xAxis.data = item.xAxis.data
        option.series = item.series
      } else {
        option.series[0].data = item.pie_data
      }

      if (item.multiple_yAxis) {
        let [left, right] = [0, 0]
        item.multiple_yAxis.forEach(o => {
          o.type = 'value'
          o.axisLine = { show: true }
          if (o.position === 'left') left++
          if (o.position === 'right') right++
        })
        if (right === 1) {
          right = 10
        } else if (right > 1) {
          right = right * 5
        } else if (right < 1) {
          right = 5
        }
        left = left > 2 ? left * 5 : left > 0 ? 5 : 0
        option.grid = {
          left: left + '%',
          right: right + '%'
        }
        option.yAxis = item.multiple_yAxis
      }

      return { ...option }
    }
  }
}

</script>
<style lang="scss" scoped>
.chart-container {
  max-width: 100%;
  height: 70vh;
  margin-bottom: 20px;
}
</style>
