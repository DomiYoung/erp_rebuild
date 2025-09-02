<!-- 方案节奏 -->
<template>
   <div :class="{'border chart_kol':this.isShowTitle}">
    <div v-if="this.item.xdata" :id="'myChartBar' + index" style="width: 95%;" :style="`height:${this.height}px;`"></div>
  </div>
</template>
<script>
import echarts from 'echarts'
import { number_format,getAmountProcessing
} from '@/utils/index'
export default {
  name: 'ChartPage',
  data() {
    return {
    };
  },
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: 0
    },
    height: {
      type: Number,
      default: 320
    },
    isShowTitle: {
      type: Boolean,
      default: true
    },
    barWidth: {
      type: String,
      default: '20px' // 柱状宽度
    },
    bottom: {
      type: String,
      default: '15%' // 图表距离底部的距离
    }
  },
  mounted() {
    this.initChart();
  },
  watch: {
    item: {
      handler: function () {
        this.initChart();
      },
      deep: true
    }
  },
  methods: {
    number_format,
    getAmountProcessing,

    initChart() {
      const id = 'myChartBar' + this.index
      const myChart = echarts.init(document.getElementById(id))
      let option = {
        
        tooltip: {
          trigger: 'axis',
          show: this.isShowTitle,          // 显示提示框
          axisPointer: {
            type: 'none' // 显示阴影指示
          },
          formatter: function (params) {
            //循环params，当name为花费时，需要进行w单位转换
            let result = '';
            params.forEach(function (item) {
              const { value, seriesName } = item;
              const val = seriesName === '花费' ? getAmountProcessing(value) : number_format(value,0);
              result += `${seriesName}:${val}<br/>`;
            });
            return result;
          }
        },
        legend: {
          show: this.isShowTitle,            // 显示图例
          orient: 'horizontal', // 图例水平排列
          bottom: '10px',        // 图例位置在底部
          data: ['花费', '数量']  // 图例内容
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: this.bottom,
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: this.item.xdata
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: '花费',
            type: 'bar',
            barWidth: this.barWidth,
            data: this.item.constList,
            label: {
              show: true,          // 显示标签
              position: 'top',     // 标签显示在柱状顶部
              formatter: function (params) {
                const value = params.value;
                return getAmountProcessing(value); // 格式化数值
              }
            },
            itemStyle: {
              color: '#5273C5'     // 柱状颜色（深蓝色）
            }
          },
          {
            name: '数量',
            type: 'bar',
            barWidth: this.barWidth,
            data: this.item.numList,
            label: {
              show: true,          // 显示标签
              position: 'top',     // 标签显示在柱状顶部
              formatter: function (params) {
                const value = params.value;
                return number_format(value,0); // 格式化数值
              }
            },
            itemStyle: {
              color: '#FF6347'     // 柱状颜色（橙红色）
            }
          }
        ]
      };
      if (this.isShowTitle) {
        option.title = {
          text: `${this.item.platformName}达人内容类型`,
          left: 'center',
          textStyle: {
            fontSize: 14 // 设置标题的字体大小
          }
        }
      }

      myChart.setOption(option);
  }
}
}
</script>
<style lang='scss' scoped>
.chart_kol{
  margin-top: 5px;
    margin-bottom: 10px;
    padding: 10px;
}
</style>