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
    },
    left: {
      type: String,
      default: "10%"
    },
    right: {
      type: String,
      default: "20%"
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
    initChart() {
      this.chart.setOption({
        title: {
          text: this.name,
          left: "center"
        },
        tooltip: {
          trigger: "item",
          triggerOn: "mousemove"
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
            type: "tree",
            data: this.list,
            top: "1%",
            left: this.left,
            bottom: "1%",
            right: this.right,
            symbolSize: 10,
            initialTreeDepth: 2,
            label: {
              normal: {
                position: "left",
                verticalAlign: "middle",
                align: "right",
                fontSize: 16,
                height: 15
              }
            },

            leaves: {
              label: {
                normal: {
                  position: "right",
                  verticalAlign: "middle",
                  align: "left"
                }
              }
            },
            expandAndCollapse: true,
            animationDuration: 550,
            animationDurationUpdate: 750
          }
        ]
      });
      setTimeout(() => {
        window.onresize = () => {
          document.getElementById(this.id).style.width =
            window.innerWidth + "px";
          this.chart.resize();
        };
      }, 200);
      this.chart.on("click", params => {
        var allNode = 0;
        var nodes = this.chart._chartsViews[0]._data._graphicEls;
        for (var i = 0, count = nodes.length; i < count; i++) {
          var node = nodes[i];
          if (node === undefined) continue;
          allNode++;
        }
        var height = window.innerHeight;
        var currentHeight = 20 * allNode;
        var newWidth = Math.max(currentHeight, height);
        document.getElementById(this.id).style.width = window.innerWidth + "px";
        document.getElementById(this.id).style.height = newWidth + "px";
        this.chart.resize();
      });
      this.chart.on("dblclick", params => {
        this.$emit("clicktree", params.data);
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
