<template>
  <div class="container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.shop_no" class="filter-item" multiple collapse-tags style="width: 220px;" filterable clearable placeholder="请选择店铺" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <span class="filter-item" style="margin-right:10px;">
            <el-date-picker v-trim v-model="listQuery.year" :clearable="false" style="width: 100px; " format="yyyy" value-format="yyyy" type="year" placeholder="选择年"/>
          </span>
        </div>
        <div slot="searchButton">
          <el-button v-waves icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <div class="chart-wrapper">
      <div id="yearSummary"></div>
      <div id="halfYearSummary"></div>
      <div id="seasonSummary"></div>
    </div>
  </div>
</template>

<script>
import { GetCshopSettleMap } from '@/api/finance'
import { GetShopByClearingShop } from '@/api/common'
import echarts from 'echarts'
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import _ from 'lodash'

export default {
  name: 'SummaryChart',
  components: { AdvancedSearch },
  directives: {
    waves
  },
  data() {
    return {
      listQuery: {
        shop_no: [],
        year: new Date().getFullYear().toString()
      },
      shopList: [],
      yearSummaryLegend: [],
      yearSummarySeries: [],
      halfYearSummaryXAxis: [],
      halfYearSummarySeriesH1: [],
      halfYearSummarySeriesH2: [],
      seasonSummarySeriesH1: [],
      seasonSummarySeriesH2: [],
      seasonSummarySeriesH3: [],
      seasonSummarySeriesH4: []
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      GetShopByClearingShop({ shop_type: 'Cshop,Tmall', realizable_method: -1, is_kol_clearing: 1 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
          this.$set(this.listQuery, 'shop_no', [this.shopList[0].shop_no])
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      const listQuery = _.cloneDeep(this.listQuery)
      listQuery.shop_no = listQuery.shop_no.join()
      this.getYearSummaryData(listQuery)
      this.getHalfYearSummary(listQuery)
      this.getSeasonSummary(listQuery)
    },
    handleFilter() {
      if (!this.listQuery.shop_no.length) {
        return this.$message({
          type: 'error',
          message: '请先选择店铺',
          duration: 3000
        })
      }
      this.getList()
    },
    // 获取年度统计数据
    getYearSummaryData(listQuery) {
      GetCshopSettleMap({ query_type: 'Monthly', ...listQuery }).then(res => {
        if (res.data.res_status_code == '0') {
          const data = res.data.res_content
          this.yearSummaryLegend = []
          data.map(item => {
            item.name = item.shop_name
            item.type = 'line'
            item.data = item.values.split(',')
            this.yearSummaryLegend.push(item.name)
          })
          this.yearSummarySeries = data
          this.initYearSummaryChart()
          // [this.legend, this.series] = this.initChartData(data);
          // this.getAllMonth()
          // this.initYearSummaryChart();
          // console.log(this.legend,this.series) // ['CD|super小超店'] [name: 'CD|super小超店', data: [100]]
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取半年度统计数据
    getHalfYearSummary(listQuery) {
      GetCshopSettleMap({ query_type: 'HalfYear', ...listQuery }).then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          this.halfYearSummaryXAxis = []
          this.halfYearSummarySeriesH1 = []
          this.halfYearSummarySeriesH2 = []
          data.map(item => {
            item.name = item.shop_name
            item.type = 'bar'
            item.data = item.values.split(',')
            this.halfYearSummaryXAxis.push(item.name)
            this.halfYearSummarySeriesH1.push(item.data[0])
            this.halfYearSummarySeriesH2.push(item.data[1])
          })
          this.halfYearSummarySeries = data
          this.initHalfYearSummary()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取季度统计数据
    getSeasonSummary(listQuery) {
      GetCshopSettleMap({ query_type: 'Quarter', ...listQuery }).then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          this.seasonSummaryXAxis = []
          this.seasonSummarySeriesH1 = []
          this.seasonSummarySeriesH2 = []
          this.seasonSummarySeriesH3 = []
          this.seasonSummarySeriesH4 = []
          data.map(item => {
            item.name = item.shop_name
            item.type = 'bar'
            item.data = item.values.split(',')
            this.seasonSummaryXAxis.push(item.name)
            this.seasonSummarySeriesH1.push(item.data[0])
            this.seasonSummarySeriesH2.push(item.data[1])
            this.seasonSummarySeriesH3.push(item.data[2])
            this.seasonSummarySeriesH4.push(item.data[3])
            console.log(this.seasonSummarySeriesH1, this.seasonSummarySeriesH2, this.seasonSummarySeriesH3, this.seasonSummarySeriesH4)
          })
          this.halfYearSummarySeries = data
          this.initSeasonSummary()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 初始化年度统计折线图
    initYearSummaryChart() {
      const yearSummary = document.getElementById('yearSummary')
      const yearSummaryChart = echarts.init(yearSummary)
      yearSummaryChart.clear()
      let option
      option = {
        title: {
          text: '年度统计',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: this.yearSummaryLegend,
          y: 'bottom'
        },
        grid: {
          left: '2%',
          right: '2%',
          bottom: 30,
          containLabel: true
        },
        toolbox: {
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: this.getAllMonth()
        },
        yAxis: {
          type: 'value'
        },
        series: this.yearSummarySeries
      }
      option && yearSummaryChart.setOption(option, { notMerge: true })
      window.onresize = yearSummaryChart.resize
    },
    // 初始化半年度统计
    initHalfYearSummary() {
      const halfYearSummary = document.getElementById('halfYearSummary')
      const halfYearSummaryChart = echarts.init(halfYearSummary)
      halfYearSummaryChart.clear()
      let option
      option = {
        title: {
          text: '半年度统计',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        legend: {
          data: ['h1', 'h2'],
          bottom: 0
        },
        grid: {
          left: '2%',
          right: '2%',
          bottom: 40,
          containLabel: true
        },
        toolbox: {
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: [
          {
            type: 'category',
            data: this.halfYearSummaryXAxis
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: 'h1',
            type: 'bar',
            data: this.halfYearSummarySeriesH1
          },
          {
            name: 'h2',
            type: 'bar',
            data: this.halfYearSummarySeriesH2
          }
        ],
        dataZoom: [
          {
            // type: 'inside',
            show: true, // dataZoom，框选区域缩放，自动与存在的dataZoom控件同步，分别是启用，缩放后退
            start: 0,
            end: 100
          }
        ],
        color: ['#3AA1FF', '#4CCA73']
      }
      halfYearSummaryChart.setOption(option)
    },
    // 初始季度统计统计
    initSeasonSummary() {
      const seasonSummary = document.getElementById('seasonSummary')
      const seasonSummaryChart = echarts.init(seasonSummary)
      seasonSummaryChart.clear()
      let option
      option = {
        title: {
          text: '季度统计',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
          }
        },
        legend: {
          data: ['q1', 'q2', 'q3', 'q4'],
          bottom: 0
        },
        grid: {
          left: '2%',
          right: '2%',
          bottom: 40,
          containLabel: true
        },
        toolbox: {
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: [
          {
            type: 'category',
            data: this.seasonSummaryXAxis
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: 'q1',
            type: 'bar',
            data: this.seasonSummarySeriesH1
          },
          {
            name: 'q2',
            type: 'bar',
            data: this.seasonSummarySeriesH2
          },
          {
            name: 'q3',
            type: 'bar',
            data: this.seasonSummarySeriesH3
          },
          {
            name: 'q4',
            type: 'bar',
            data: this.seasonSummarySeriesH4
          }
        ],
        dataZoom: [
          {
            // type: 'inside',
            show: true, // dataZoom，框选区域缩放，自动与存在的dataZoom控件同步，分别是启用，缩放后退
            start: 0,
            end: 100
          }
        ],
        color: ['#3AA1FF', '#4CCA73', '#FBD437', '#435188']
      }
      seasonSummaryChart.setOption(option)
    },
    // 获取折线图月数组
    getAllMonth() {
      let year = this.listQuery.year
      const currentYear = new Date().getFullYear().toString()
      let monthArr = [], monthLen = 0
      if (year > currentYear) return monthArr
      if (year < currentYear) {
        monthLen = 12
      } else if (year = currentYear) {
        monthLen = new Date().getMonth() + 1
      }
      for (let i = 0; i < monthLen; i++) {
        const str = `0${i + 1}`
        const date = `${year}-${('00' + str).substr(str.length)}`
        monthArr.push(date)
      }
      return monthArr
    },
    // 处理chart数据(现后端处理)
    initChartData(data) {
      const dataMap = {}
      let legend = [], series = []
      data.forEach(item => {
        if (!item.shop_no || !item.shop_name) return
        if (dataMap[item.shop_no]) {
          dataMap[item.shop_no].dataList.push(item.total_bill_amount)
        } else {
          dataMap[item.shop_no] = {}
          dataMap[item.shop_no].dataList = []
          dataMap[item.shop_no].shop_name = item.shop_name
          dataMap[item.shop_no].dataList.push(item.total_bill_amount)
        }
      })
      for (const key in dataMap) {
        if (Object.hasOwnProperty.call(dataMap, key)) {
          const element = dataMap[key]
          legend.push(element.shop_name)
          const obj = {
            name: element.shop_name,
            type: 'line',
            stack: '总量',
            data: element.dataList
          }
          series.push(obj)
        }
      }
      return [legend, series]
    }
  }
}
</script>

<style lang="scss" scoped>
.filter-container {
  padding-bottom: 10px;
  margin-top: 10px;
}
.chart-wrapper {
  div {
    width:100%;
    height: 500px;
    margin-bottom: 40px;
  }
}
</style>
