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
      color2: [171,93,44, 37, 83, 31, 110, 247, 153, 212, 219, 101, 81, 204, 0, 56]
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
      var color = 0;
      var color1 = 255;
      var color2 = 255;
    //   this.listy.forEach((element, index) => {
    //     // var name = element[0];
    //     // element.splice(0, 1);
    //     color = this.color0[index];
    //     color1 = this.color1[index];
    //     color2 = this.color2[index];
    //     var serie = {
    //       name: name,
    //       type: "line",
    //       smooth: true,
    //       symbol: "circle",
    //       symbolSize: 5,
    //       showSymbol: false,
    //       lineStyle: {
    //         normal: {
    //           width: 1
    //         }
    //       },
    //       areaStyle: {
    //         normal: {
    //           color: new echarts.graphic.LinearGradient(
    //             0,
    //             0,
    //             0,
    //             1,
    //             [
    //               {
    //                 offset: 0,
    //                 color:
    //                   "rgba(" + color + ", " + color1 + ", " + color2 + ", 0.3)"
    //               },
    //               {
    //                 offset: 0.8,
    //                 color:
    //                   "rgba(" + color + ", " + color1 + ", " + color2 + ",  0)"
    //               }
    //             ],
    //             false
    //           ),
    //           shadowColor: "rgba(0, 0, 0, 0.1)",
    //           shadowBlur: 10
    //         }
    //       },
    //       itemStyle: {
    //         normal: {
    //           color: "rgba(" + color + ", " + color1 + ", " + color2 + ", 1)",
    //           borderColor:
    //             "rgba(" + color + ", " + color1 + ", " + color2 + ", 0.27)",
    //           borderWidth: 12
    //         }
    //       },
    //       data: element
    //     };

    //     series.push(serie);
    //     legends.push(name);
    //     console.log(series);
    //   });
      this.series = series;
      this.legends = legends;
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
        tooltip: {
          trigger: "axis",
          axisPointer: {
            lineStyle: {
              color: "#57617B"
            }
          }
        },
        legend: {
          top: 10,
          icon: "rect",
          itemWidth: 14,
          itemHeight: 5,
          itemGap: 13,
          data: this.legends,
          right: "4%",
          textStyle: {
            fontSize: 12,
            color: "rgba(77, 147, 159, 1)"
          }
        },
        grid: {
          top: 30,
          left: "2%",
          right: "2%",
          bottom: "2%",
          containLabel: true
        },
        xAxis: [
          {
            type: "category",
            boundaryGap: false,
            axisLine: {
              lineStyle: {
                color: "#333"
              }
            },
            data: this.listx
          }
        ],
        yAxis: [
          {
            type: "value",
            name: "",
            axisTick: {
              show: false
            },
            axisLine: {
              lineStyle: {
                color: "#333"
              }
            },
            axisLabel: {
              margin: 10,
              textStyle: {
                fontSize: 12
              }
            },
            splitLine: {
              lineStyle: {
                color: "#f3f3f3"
              }
            }
          }
        ],
        series: [{data:this.listy,type:'line'}]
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
