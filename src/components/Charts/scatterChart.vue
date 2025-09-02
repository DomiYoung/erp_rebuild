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
      default: "800px"
    },
    dataList: {
      type: Array,
      default: "200px"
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
      itemStyle: {
        normal: {
          opacity: 1,
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowOffsetY: 0,
          shadowColor: "rgba(0, 0, 0, 0.5)"
        }
      },
      legendList: [],
      schema: [
        { name: "price", index: 0, text: "单价" },
        { name: "num", index: 2, text: "销量" },
        { name: "amount", index: 1, text: "销售总金额" },
        { name: "goods_name", index: 3, text: "商品名称" }
      ],
      max: 0
    };
  },
  mounted() {
    this.chart = echarts.init(document.getElementById(this.id));
    if (this.dataList.length) this.getseries();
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
      series = Object.assign(this.dataList);
      this.max = series[0].data[0].amount;
      series.forEach(element => {
        element.type = "scatter";
        element.itemStyle = this.itemStyle;
        this.legendList.push(element.name);
        let dataList = [];
        element.data.forEach(a => {
          let data = [];
          if (a.amount > this.max) {
            this.max = a.amount;
          }
          data.push(a.price);
          data.push(a.num);
          data.push(a.amount);
          data.push(a.goods_name);
          dataList.push(data);
        });
        element.data = dataList;
      });

      this.series = series;
      this.initChart();
    },
    initChart() {
      this.chart.setOption({
        backgroundColor: "#fff",
        color: [
          "#dd4444",
          "#fec42c",
          "#80F1BE",
          "#000066",
          "#006633",
          "#0066CC",
          "#660099",
          "#666699",
          "#6699CC",
          "#990033",
          "#999933",
          "#99CCCC",
          "#CC6666",
          "#CC6633",
          "#CCCC33",
          "#00CC99",
          "#660033",
          "#990033",
          "#6600FF",
          "#6600CC",
          "#006600",
          "#660000",
          "#66CC00",
          "#990000",
          "#993300",
          "#CC6600",
          "#CC0000",
          "#CCCC00",
          "#FF0000",
          "#660099",
          "#CC0099",
          "#00CC66",
          "#009900"
        ],
        legend: {
          y: "top",
          bottom: 50,
          data: this.legendList,
          textStyle: {
            color: "#333",
            fontSize: 12
          }
        },
        grid: {
          x: "10%",
          x2: 150,
          y: "18%",
          y2: "10%"
        },
        tooltip: {
          padding: 10,
          backgroundColor: "#222",
          borderColor: "#777",
          borderWidth: 1,
          formatter: obj => {
            var value = obj.value;
            return (
              '<div style="border-bottom: 1px solid rgba(255,255,255,.3); font-size: 18px;padding-bottom: 7px;margin-bottom: 7px">' +
              obj.seriesName +
              " " +
              value[3] +
              "</div>" +
              this.schema[0].text +
              "：" +
              value[0] +
              "<br>" +
              this.schema[1].text +
              "：" +
              value[1] +
              "<br>" +
              this.schema[2].text +
              "：" +
              value[2] +
              "<br>" +
              this.schema[3].text +
              "：" +
              value[3] +
              "<br>"
            );
          }
        },
        xAxis: {
          type: "value",
          name: "单价",
          nameGap: 16,
          nameTextStyle: {
            color: "#666",
            fontSize: 12
          },
          splitLine: {
            show: false
          },
          axisLine: {
            lineStyle: {
              color: "#333"
            }
          }
        },
        yAxis: {
          type: "value",
          name: "销量",
          nameLocation: "end",
          nameGap: 20,
          nameTextStyle: {
            color: "#666",
            fontSize: 12
          },
          axisLine: {
            lineStyle: {
              color: "#333"
            }
          },
          splitLine: {
            show: false
          }
        },
        dataZoom: [
          {
            show: true,
            height: 30,
            showDataShadow: false,
            xAxisIndex: [0],
            bottom: 30,
            start: 0,
            end: 100,
            handleIcon:
              "path://M306.1,413c0,2.2-1.8,4-4,4h-59.8c-2.2,0-4-1.8-4-4V200.8c0-2.2,1.8-4,4-4h59.8c2.2,0,4,1.8,4,4V413z",
            handleSize: "110%",
            handleStyle: {
              color: "#666"
            },
            textStyle: {
              color: "#666"
            },
            borderColor: "#90979c"
          },
          {
            type: "inside",
            show: true,
            height: 15,
            start: 1,
            end: 35
          },
          {
            type: "inside",
            orient: "vertical"
          },
          {
            type: "slider",
            orient: "vertical",
            showDataShadow: false,
            bottom: 100,
            right: 120,
            handleIcon:
              "path://M306.1,413c0,2.2-1.8,4-4,4h-59.8c-2.2,0-4-1.8-4-4V200.8c0-2.2,1.8-4,4-4h59.8c2.2,0,4,1.8,4,4V413z",
            handleSize: "110%",
            handleStyle: {
              color: "#666"
            },
            textStyle: {
              color: "#666"
            },
            borderColor: "#90979c"
          }
        ],
        visualMap: [
          {
            left: "right",
            top: "10%",
            dimension: 2,
            min: 0,
            max: this.max,
            itemWidth: 30,
            itemHeight: 120,
            calculable: true,
            precision: 0.1,
            text: ["圆形大小:销售总金额"],
            textGap: 30,
            textStyle: {
              color: "#666"
            },
            inRange: {
              symbolSize: [10, 70]
            },
            outOfRange: {
              symbolSize: [10, 70],
              color: ["rgba(0,0,0,.2)"]
            },
            controller: {
              inRange: {
                color: ["#c23531"]
              },
              outOfRange: {
                color: ["#444"]
              }
            }
          }
        ],
        series: this.series
      });
    }
  },
  watch: {
    dataList: {
      handler(newValue, oldValue) {
        this.getseries();
        this.loading = false;
      }
    }
  }
};
</script>
