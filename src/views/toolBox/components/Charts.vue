<!--
 * @Author: etong
 * @Date: 2023-05-09 13:13:01
 * @LastEditTime: 2023-05-10 19:32:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\toolBox\components\Charts.vue
 * Think first, Program later
-->
<template>
  <div :id="id" class="chart-container"></div>
</template>

<script>
import echarts from 'echarts'

export default {
  name: 'Charts',
  props: ['options', 'index', 'id'],
  data() {
    return {}
  },
  watch: {
    options: {
      handler(val) {
        if (val) {
          this.$nextTick(() => {
            this.initOption()
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this.initOption()
  },
  methods: {
    initOption() {
      // 基于准备好的dom，初始化echarts实例
      var myChart = echarts.init(
        document.getElementById('charts' + this.index)
      )

      // 指定图表的配置项和数据
      var option = this.options

      // 使用刚指定的配置项和数据显示图表。
      myChart.setOption(option, true)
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
