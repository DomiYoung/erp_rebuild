<template>
  <div v-loading="loading" :id="id" :class="className" :style="{height:height,width:width}" />
</template>

<script>
import echarts from "echarts";
require("echarts/theme/macarons"); // echarts theme
import { debounce } from "@/utils";

export default {
  props: {
    className: {
      type: String,
      default: "chart"
    },
    width: {
      type: String,
      default: "100%"
    },
    height: {
      type: String,
      default: "300px"
    },
    chartdata: {
      type: Array,
      required: true
    },
    name: {
      type: String
    },
    id: {
      type: String,
      default: "chart"
    }
  },
  data() {
    return {
      chart: null,
      loading: false,
      legends: []
    };
  },
  mounted() {
    this.chart = echarts.init(this.$el, "macarons");
    this.getseries();
  },
  beforeDestroy() {
    if (!this.chart) {
      return;
    }
    window.removeEventListener("resize", this.__resizeHandler);
    this.chart.dispose();
    this.chart = null;
  },
  methods: {
    getseries() {
      this.chartdata.forEach(element => {
        this.legends.push(element.name);
      });
      this.initChart();
    },
    initChart() {
      this.chart.setOption({
        title: {
          text: this.name,
          textStyle: {
            color: "#333",
          bottom: "10",
            fontSize:'12'
          },
          x: "center"
        },
        tooltip: {
          trigger: "item",
          formatter: "{a} <br/>{b} : {c} ({d}%)"
        },
        legend: {
          left: "center",
          bottom: "10",
          data: this.legends
        },
        calculable: true,
        series: [
          {
            name: this.name,
            type: "pie",
            radius: "55%",
            center: ["50%", "50%"],
            data: this.chartdata,
            animationEasing: "cubicInOut",
            animationDuration: 2600
          }
        ]
      });
    }
  },
  watch: {
    chartdata: {
      handler(newValue, oldValue) {
        this.getseries();
        this.loading = false;
      }
    }
  }
};
</script>
