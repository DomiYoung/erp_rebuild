<template>
    <div v-loading="loading" :class="className" :id="id" :style="{height:height,width:width}" />
</template>

<script>
import echarts from "echarts";
import resize from "./mixins/resize";

export default {
  mixins: [resize],
  props: {
    className: {
      type: String,
      default: "chart"
    },
    id: {
      type: String,
      default: "chart"
    },
    width: {
      type: String,
      default: "200px"
    },
    height: {
      type: String,
      default: "200px"
    },
    listx: {
      type: Array,
      required: true
    },
    listy: {
      type: Array,
      required: true
    },
    name: {
      type: String,
      default: "图表"
    }
  },
  data() {
    return {
      chart: null,
      loading: false,
      series: [],
      legends: [],
      listz: [
        "类型：2",
        "类型：3",
        "类型：2",
        "类型：3",
        "类型：44",
        "类型：11",
        "类型：21",
        "类型：341",
        "类型：51",
        "类型：61",
        "类型：17"
      ],
      color0: [
        0,
        255,
        222,
        171,
        222,
        197,
        179,
        198,
        216,
        114,
        94,
        253,
        242,
        100,
        255,
        255
      ],
      color1: [
        90,
        66,
        125,
        92,
        156,
        31,
        214,
        205,
        164,
        148,
        201,
        199,
        125,
        98,
        201,
        83
      ],
      color2: [
        171,
        93,
        44,
        37,
        83,
        31,
        110,
        247,
        153,
        212,
        219,
        101,
        81,
        204,
        0,
        56
      ]
    };
  },
  mounted() {
    this.chart = echarts.init(document.getElementById(this.id));
    this.getseries();
  },
  beforeDestroy() {
    if (!this.chart) {
      return;
    }
    this.chart.dispose();
    this.chart = null;
  },
  methods: {
    getseries() {
      var series = [];
      var legends = [];
      this.series = this.listy;
      this.legends = this.listx;
      this.initChart();
    },
    initChart() {
      this.chart.setOption({
        backgroundColor: "#fff",
        title: {
          top: 2,
          text: this.name,
          textStyle: {
            fontWeight: "normal",
            fontSize: 14,
            color: "#333333"
          },
          left: "center"
        },
         toolbox: {
          show: true,
          left: "right",
          top: "0",
          bottom: "30",
          feature: {
            dataView: { readOnly: false },
            restore: {},
            saveAsImage: {}
          }
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            lineStyle: {
              color: "#57617B"
            }
          }
        },
        legend: {},
        grid: {
          top: 50,
          left: "2%",
          right: "2%",
          bottom: "2%",
          containLabel: true
        },
        xAxis: [
          {
            type: "category",
            silent: false,
            axisLine: {
              lineStyle: {
                color: "#333"
              }
            },
            axisLabel: {
              interval: 0,
              rotate: 90,
              fontSize:9
            },
            data: this.listx
          }
        ],
        yAxis: { type: "value" },
        series: [
          {
            data: this.series,
            type: "bar",
          }
        ]
      });
    }
  },
  watch: {
    listx: {
      handler(newValue, oldValue) {
        this.getseries();
        this.loading = false;
      }
    }
  }
};
</script>
