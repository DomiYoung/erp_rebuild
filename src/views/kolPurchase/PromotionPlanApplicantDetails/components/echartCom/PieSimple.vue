<!-- 方案节奏 -->
<template>
  <div :class="{'border chart_kol':this.isShowTitle}">
    <div v-if="list.length > 0" :id="'myChart' + index" style="width: 100%;" :style="`height:${this.height}px;`" ></div>
    <el-empty v-else description="这里还没有数据，去方案明细看看吧"></el-empty>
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
    list: {
      type: Array,
      default: () => []
    },
    index: {
      type: Number,
      default: 0
    },
    height: {
      type: Number,
      default: 320
    },
    radius: {
      type: String,
      default: '60%'
    },
    isShowTitle: {
      type: Boolean,
      default: true
    },
    position: {
      type: String,
      default: 'outside'
    }
  },
  mounted() {
    this.initChart();
  },
  watch: {
    list: {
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
      const id = 'myChart' + this.index
      const myChart = echarts.init(document.getElementById(id))
      let showNumber = this.isShowTitle
      let option = {
        tooltip: {
          trigger: 'item',
          // 自定义 tooltip 的展示内容
          formatter: function (params) {
            const { expectedAmount,expectedCount,name } = params.data;
            const valueInMillion = getAmountProcessing(expectedAmount)  // 将值转换为以 'w' 为单位的金额
            return  showNumber ? `${params.seriesName}<br/>${name}: ${valueInMillion} : ${number_format(expectedCount,0)}个` : `${name}: ${valueInMillion}`
          },
          distance: 10,          // 标签与图的距离
          overflow: 'none',  // 超出部分截断
        },
        legend: {
          show: false
        },
        series: [
          {
            name: '金额占比',
            type: 'pie',
            radius: this.radius,
            label: {
              show: true,            // 显示标签
              position: this.position,  // 标签放在图外面
              formatter: '{b}:\n{d}%' // 格式化标签，显示名称和百分比
            },
            data: this.list,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ],
        avoidLabelOverlap: true // 避免标签重叠
      };
      if (this.isShowTitle) {
        option.title = {
          text: '达人量级金额占比',
          left: 'center',
          textStyle: {
            fontSize: 12, // 设置字体大小为12px
            marginBottom: 15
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
  margin-bottom: 20px;
  padding: 10px;
}
</style>