<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogChartVisible"
      :visible.sync="dialogChartVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      :before-close="handleClose"
      title=""
      width="85%">
      <div class="head_title">{{ chartObj.title }}</div>
      <!-- 表格 -->
      <div id="chart" ref="chart" style="height: 450px;width:100%"> </div>
    </el-dialog>
  </div>
</template>

<script>
import echarts from 'echarts'
export default {
  props: {
    list: {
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
      dialogChartVisible: false
    }
  },
  created() {
  },
  methods: {
    /**
     * @description: 打开弹框
     * @param {*} row
     * @return {*}
     */
    openHandle() {
      this.dialogChartVisible = true
      this.$nextTick(() => {
        this.drawLine()
      })
    },

    /**
     * @description: 保存
     * @param {*} row
     * @return {*}
     */
    handleSubmit() {
      this.$emit('submit', this.multipleSelection)
      this.dialogChartVisible = false
    },

    /**
     * @description: 关闭
     * @param {*} row
     * @return {*}
     */
    handleClose() {
      this.dialogChartVisible = false
    },

    /**
      * @description: 绘制图表
      * @param {*} data
      * @return {*}
      */
    drawLine() {
      this.chart = echarts.init(document.getElementById('chart'))
      this.chart.clear()
      this.chart.setOption({
        grid: {
          containLabel: true // 自动调整上下边距
        },
        title: {
          text: ''
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: {
              name: this.chartObj.title,
              excludeComponents: ['dataZoom']
            }
          }
        },
        tooltip: {
          trigger: 'axis',
          formatter: function(params) {
            var axisValue = params[0].axisValue // 获取当前数据点的索引
            var value = params[0].value // 获取当前数据点的值
            return '<div style="padding: 5px;">' +
              '<div>数量：' + axisValue + '</div>' +
              '<div>花费价格：' + value + '</div>' +
              '</div>' // 返回自定义内容
          }
        },
        xAxis: {
          name: '数量',
          data: this.chartObj.chart_x,
          splitLine: {
            show: true,
            lineStyle: {
              type: 'dotted',
              color: '#000'
            }
          }
          // axisLabel: {
          //   rotate: 60,
          //   height: 150,
          //   interval: 1 // 全部标签显示
          // }

        },
        yAxis: {
          name: '花费价格',
          min: this.chartObj.is_min_num
        },
        dataZoom: [
          {
            type: 'slider',
            show: true, // flase直接隐藏图形
            xAxisIndex: [0],
            left: '12%' // 滚动条靠左侧的百分比
          }
        ],
        series: [
          {
            name: '数量：花费价格',
            type: 'line',
            smooth: true,
            data: this.chartObj.chart_y
          }
        ]
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.head_title {
  text-align: center;
  font-size: 16px;
  font-weight: 800;
}
</style>
