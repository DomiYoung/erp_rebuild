<template>
    <div v-loading="loading" :id="id" :class="className" :style="{height:height,width:width}" />
</template>
<script>
import echarts from "echarts";
import { parseTime } from "@/utils/index";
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
        },
    },
    data(){
        return {
            loading: false,
            chart: null
        }
    },
    mounted() {
        this.chart = echarts.init(document.getElementById(this.id));
        this.init();     
    },

    methods:{
        parseTime,
        init(){
            let chartdata = this.chartdata;
            let listY = [];
            let listX = [];
            chartdata.forEach(item => {
                listY.push(item.real_fans_count);
                listX.push(this.parseTime(item.day,'{y}-{m}-{d}'));
            })
            let options = {
                title: {
                    text: this.name,
                    left: "center"
                },
                xAxis: {
                    type: 'category',
                    data: listX
                },
                yAxis: {
                    type: 'value'
                },
                tooltip: {
                    trigger: 'axis'
                },
                series: [{
                    data: listY,
                    type: 'line',
                    showSymbol: true
                }]
            } 
            this.chart.setOption(options);
        },
    },
    watch: {
        chartdata: {
            handler(newValue, oldValue) {
                this.init();
                this.loading = false;
            },
        },
        name:{
            handler(newValue, oldValue) {
            this.init();
            this.loading = false;
        } 
        }
  }
}
</script>