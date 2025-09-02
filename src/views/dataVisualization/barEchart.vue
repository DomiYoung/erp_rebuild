<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-12-10 14:19:20
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-17 13:08:47
-->
<template>
  <div :id="id" :style="{height:height,width:width}"></div>
</template>

<script>
import echarts from 'echarts'
import { number_format } from '@/utils/index'
export default {
  props: {
    id: {
      type: String,
      default: 'chart'
    },
    width: {
      type: String,
      default: '200px'
    },
    height: {
      type: String,
      default: '200px'
    },
    chartListX: {
      type: Array,
      default: () => []
    },
    chartListY: {
      type: Array,
      default: () => []
    },
    // 展示个数
    barListLen: {
      type: [String, Number],
      default: 0
    },
    // 颜色List
    colorList: {
      type: Array,
      default: () => []
    },
    // 饼图区域设置
    gridSetting: {
      type: Object,
      default: () => {
        return {
          top: '6%',
          bottom: '5%',
          left: '2%',
          right: '15%',
          containLabel: true
        }
      }
    },
    // x轴文字样式
    axisLabelSetting: {
      type: Object,
      default: () => {}
    },
    // 标题
    title: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      loading: false,
      chart: null,
      series: [],
      legends: [],
      listX: [],
      listY: [],
      index: 0,
      arr_length: 0,
      max_length: 0,
      timer: null

    }
  },
  watch: {
    chartListX: {
      handler(newValue, oldValue) {
        if (newValue.length > 0) {
          this.getseries()
          this.loading = false
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this.chart = echarts.init(document.getElementById(this.id))
  },
  beforeDestroy() {
    if (!this.chart) {
      return
    }
    this.chart.dispose()
    this.chart = null
  },
  methods: {
    // 初始化数据
    getchartData() {
      const newChartListX = this.chartListX
      const newChartListY = this.chartListY
      this.arr_length = this.chartListX.length
      this.max_length = Number((this.arr_length - this.barListLen - 1).toFixed(0))
      this.listX = newChartListX.slice(this.index, Number((this.index + this.barListLen).toFixed(0)))
      this.listY = newChartListY.slice(this.index, Number((this.index + this.barListLen).toFixed(0)))
      this.index = this.index > this.max_length ? this.index = 0 : this.index + 1

      this.initChart()
    },
    getseries() {
      if (this.timer) clearInterval(this.timer)
      this.timer = setInterval(() => {
        this.getchartData()
      }, 2 * 1000)
    },
    initChart() {
      const colorList = this.colorList
      const axisLine = {
        lineStyle: {
          color: '#fff'
        }
      }
      this.chart && this.chart.setOption({
        title: this.title,
        grid: this.gridSetting,
        xAxis: {
          max: 'dataMax',
          splitLine: {
            show: false
          },
          axisLine: axisLine,
          axisTick: {
            show: false
          },
          show: false
        },
        yAxis: {
          type: 'category',
          data: this.listX,
          splitLine: {
            show: false
          },
          axisLine: axisLine,
          axisTick: {
            show: false
          },
          inverse: true,
          axisLabel: this.axisLabelSetting
        },
        series: [{
          realtimeSort: true,
          name: 'X',
          type: 'bar',
          barWidth: '60%', // 设置柱状图的柱状的宽度
          data: this.listY,
          label: {
            show: true,
            position: 'right',
            valueAnimation: true,
            formatter: function(params) {
              return number_format(params.value, 0)
            }
          },
          showBackground: true,
          itemStyle: {
            normal: {
              color: function(params) {
                return colorList[params.dataIndex]
              }
            }
          }
        }],
        animationEasing: 'linear',
        animationEasingUpdate: 'linear',
        textStyle: {
          color: '#fff'
        }
      })
    },
    number_format
  }

}

</script>
