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
    list: {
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
      legends: []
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
      this.initChart();
    },
    getLevelOption() {
      return [
        {
          itemStyle: {
            normal: {
              borderWidth: 0,
              gapWidth: 5
            }
          }
        },
        {
          itemStyle: {
            normal: {
              gapWidth: 1
            }
          }
        },
        {
          colorSaturation: [0.35, 0.5],
          itemStyle: {
            normal: {
              gapWidth: 1,
              borderColorSaturation: 0.6
            }
          }
        }
      ];
    },
    initChart() {
      this.chart.setOption({
        title: {
          text: this.name,
          left: "center"
        },
        toolbox: {
          show: true,
          left: "center",
          top: "30",
          bottom: "30",
          feature: {
            dataView: { readOnly: false },
            restore: {},
            saveAsImage: {}
          }
        },
        series: [
          {
            name: this.name,
            type: "treemap",
            visibleMin: 300,
            label: {
              show: true,
              formatter: "{b}"
            },
            upperLabel: {
              normal: {
                show: true,
                height: 30
              }
            },
            itemStyle: {
              normal: {
                borderColor: "#e69d87",
                borderWidth: 5,
                gapWidth: 1
              }
            },
            levels: this.getLevelOption(),
            data: this.list
          }
        ]
      });
    }
  },
  watch: {
    list: {
      handler(newValue, oldValue) {
        this.getseries();
        this.loading = false;
      }
    }
  }
};
</script>
