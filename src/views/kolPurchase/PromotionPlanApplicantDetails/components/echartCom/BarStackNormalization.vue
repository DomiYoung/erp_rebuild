<!-- 方案节奏 -->
<template>
  <div>
    <div id="echart" style="height: 380px;"></div>
  </div>
</template>
<script>
import echarts from 'echarts'

export default {
  name: 'ChartPage',
  props: {
    item: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      chartInstance: null,
    };
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      this.chartInstance =  echarts.init(document.getElementById('echart'))

      let option = {
        grid:{
          left: 60,
          right: 150,
          top: 20,
          bottom: 70
        },
        yAxis: {
          type: 'value'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'none' // 显示阴影指示
          },
        },
        legend: {
          selectedMode: false,
          left: 'right',
          top: 'middle',
          width: 20,
          data: ['抖音已发布', '小红书已发布', '抖音预计发布', '小红书预计发布'],
        },
        xAxis: {
          type: 'category',
          data: this.item.xAxisData,
        },
        dataZoom: [
          {
            type: 'slider', // slider表示有滑动块的，inside表示内置的
            show: true,
            xAxisIndex: [0],
            start: 0,
            end: 100
          }
        ],
        series: [
          {
            name: '抖音已发布',
            type: 'bar',
            stack: 'total',
            barWidth: '20px',
            data: this.item.seriesData.dy.published,
            itemStyle: { color: '#ee822f' }, // Customize the color
          },
          {
            name: '小红书已发布',
            type: 'bar',
            stack: 'total',
            barWidth: '20px',
            data: this.item.seriesData.xhs.published,
            itemStyle: { color: '#5273C5' }, // Customize the color
          },
          {
            name: '抖音预计发布',
            type: 'bar',
            stack: 'total',
            barWidth: '20px',
            data: this.item.seriesData.dy.expected,
            itemStyle: {
              color: '#75bd42',
              decal: {
                symbol: 'rect', // 使用条纹花纹
                symbolSize: 2, // 条纹大小
                color: '#75bd42', // 条纹的颜色
              },
            }
          },
          {
            name: '小红书预计发布',
            type: 'bar',
            stack: 'total',
            barWidth: '20px',
            data: this.item.seriesData.xhs.expected,
            itemStyle: {
              color: '#f2b902',
              decal: {
                symbol: 'rect', // 使用条纹花纹
                symbolSize: 2, // 条纹大小
                color: '#f2b902', // 条纹的颜色
              },
            }
          },
        ],
      };

      this.chartInstance.setOption(option);
    },
  },
};
</script>
<style lang='scss' scoped>
#echart {
  width: 100%;
  height: 400px; /* Adjust height as needed */
}
</style>