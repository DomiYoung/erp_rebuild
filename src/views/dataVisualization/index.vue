<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-12-07 16:44:49
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-17 13:52:40
-->
<template>
  <div v-loading="loading" class="visualization-container echarts_bg">
    <div class="title flex_between_start">
      <div class="border-line line1">
        <div class="current-time fz-ll"><span>{{ currentDate }}</span>&emsp;00:00:00 -
        <span>{{ currentTime }}</span></div>
      </div>
      <div class="border-line line2 rotate1"></div>
      <div class="border-line line3 text-center">
        <!-- <div class="fz-26 title-text">数据大屏</div> -->
      </div>
      <div class="border-line line2 rotate2"></div>
      <div class="border-line line1"></div>
    </div>
    <div class="flex_between_start">
      <div class="left-content">
        <div class="ml_10">
          <p class="fz-20">今日发货订单</p>
          <count-to v-if="todayConsignTradeAndGoodsCountObj.consign_trade_quantity" :start-val="todayConsignTradeAndGoodsCountObj.consign_trade_quantity[0]" :end-val="todayConsignTradeAndGoodsCountObj.consign_trade_quantity[1]" :duration="5000" class="card-panel-num"/>
          <span class="fz-ll">单</span>
        </div>
        <div class="slides-bg1 slide1 mg_10_0">
          <p class="fz-20 text-center">当月销售统计</p>
          <div class="flex_start_center mg_05_0">
            <div class="icon-bg main-color"><span class="fz-30 inline-block" style="margin-top:10px">￥</span></div>
            <div>
              <count-to v-if="monthlySalesStatisticsObj.total_sale_amount" :start-val="monthlySalesStatisticsObj.total_sale_amount[0]" :end-val="monthlySalesStatisticsObj.total_sale_amount[1]" :duration="5000" class="card-panel-num"/>
              <span>元</span>
              <p class="fz-13">销售金额</p>
            </div>
          </div>
          <div class="flex_start_center mg_bom_05">
            <div class="icon-bg purple"><img src="../../assets/dataVisualization/order.png" /></div>
            <div>
              <count-to v-if="monthlySalesStatisticsObj.consign_trade_quantity" :start-val="monthlySalesStatisticsObj.consign_trade_quantity[0]" :end-val="monthlySalesStatisticsObj.consign_trade_quantity[1]" :duration="5000" class="card-panel-num"/>
              <span>单</span>
              <p class="fz-13">发货订单数</p>
            </div>
          </div>
          <div class="flex_start_center">
            <div class="icon-bg green"><img src="../../assets/dataVisualization/shop.png" /></div>
            <div>
              <count-to v-if="monthlySalesStatisticsObj.total_goods_count" :start-val="monthlySalesStatisticsObj.total_goods_count[0]" :end-val="monthlySalesStatisticsObj.total_goods_count[1]" :duration="5000" class="card-panel-num"/>
              <span>件</span>
              <p class="fz-13">发货商品件数</p>
            </div>
          </div>
        </div>
        <div class="slides-bg1 slide2 mg_10_0">
          <p class="fz-20 text-center" style="font-size:18px">当月仓库发货单量</p>
          <div id="warehouseBar"></div>
        </div>
        <div class="slides-bg1 slide2">
          <p class="fz-20 text-center">今日交易渠道</p>
          <div id="pie"></div>
        </div>
      </div>
      <div class="main-content">
        <div class="text-center main-color">
          <h2>今日销售额</h2>
          <p class="salesCont">
            <span class="fz-36">￥</span>
            <count-to v-if="todaySalesAmountObj.total_sale_amount" :start-val="todaySalesAmountObj.total_sale_amount[0]" :end-val="todaySalesAmountObj.total_sale_amount[1]" :decimals="2" :duration="5000" class="card-panel-num2"/>
            <span class="fz-30">元</span>
          </p>
        </div>
        <div class="chinaMap">
          <div id="chinaMap"></div>
        </div>
        <div class="provinceBar">
          <chart
            :id="'provinceBar'"
            :grid-setting="provinceGridSetting"
            :color-list="chartColorList"
            :height="'100%'"
            :width="'90%'"
            :bar-list-len="10"
            :chart-list-x="province_name_list"
            :chart-list-y="province_consign_trade_quantity_list"
            :axis-label-setting="axisLabelSetting2"
            :title="provinceTitle"
          />
        </div>

        <div class="slides-bg2 orderBarLine">
          <p class="fz-20 text-center">今日订单走势</p>
          <div id="orderBarLine"></div>
        </div>
      </div>
      <div class="right-content">
        <div class="ml_10">
          <p class="fz-20">今日发货商品件数</p>
          <count-to v-if="todayConsignTradeAndGoodsCountObj.total_goods_count" :start-val="todayConsignTradeAndGoodsCountObj.total_goods_count[0]" :end-val="todayConsignTradeAndGoodsCountObj.total_goods_count[1]" :duration="5000" class="card-panel-num"/>
          <span class="fz-ll">件</span>
        </div>
        <div class="slides-bg1 slide1 mg_10_0">
          <p class="fz-20 text-center">今日下单人数</p>
          <div class="flex_start_center tradeNumLine">
            <div class="tradeCont">
              <div id="tradeNumLine"></div>
            </div>
            <div class="tradeAmount">
              <div class="flex_start_center mt_45">
                <div class="user-bg today"></div>
                <div class="ml_05">
                  <p class="fz-20">{{ number_format(todayTradetotalAmount,0) }}</p>
                  <p class="fz-m">今日客户数</p>
                </div>
              </div>
              <div class="flex_start_center mt_45">
                <div class="user-bg yesterday"></div>
                <div class="ml_05">
                  <p class="fz-20">{{ number_format(yesterdayTradetotalAmount,0) }}</p>
                  <p class="fz-m">昨日客户数</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="slides-bg1 slide2 mg_10_0">
          <p class="fz-20 text-center">TOP20店铺</p>
          <chart
            :id="'shopBar'"
            :color-list="chartColorList"
            :height="'90%'"
            :width="'100%'"
            :bar-list-len="8"
            :chart-list-x="shop_name_list"
            :chart-list-y="shop_total_sale_amount_list"
            :axis-label-setting="axisLabelSetting2"
            :title="top20Title"
          />
        </div>
        <div class="slides-bg1 slide2">
          <p class="fz-20 text-center">TOP20商品</p>
          <chart
            :id="'goodsBar'"
            :color-list="chartColorList"
            :height="'90%'"
            :width="'100%'"
            :bar-list-len="8"
            :chart-list-x="goods_name_list"
            :chart-list-y="goods_total_sale_amount_list"
            :axis-label-setting="axisLabelSetting2"
            :title="top20Title"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import echarts from 'echarts'
import 'echarts/map/js/china.js'
import CountTo from 'vue-count-to'
import { number_format, parseTime, deepClone } from '@/utils/index'
import Api from '@/api/dataVisualization'
import Chart from './barEchart'
export default {
  components: { CountTo, Chart },
  data() {
    return {
      loading: false,
      currentDate: parseTime(new Date(), '{y}-{m}-{d}'),
      currentTime: '',
      todaySalesAmountObj: {}, // 今日销售额
      todayConsignTradeAndGoodsCountObj: {}, // 今日发货订单和发货商品件数
      monthlySalesStatisticsObj: {}, // 当月销售统计
      todayTradetotalAmount: 0, // 今日下单人数
      yesterdayTradetotalAmount: 0, // 昨日下单人数
      shop_name_list: [], // 店铺名称
      shop_total_sale_amount_list: [], // 店铺销售额
      goods_name_list: [], // 商品名称
      goods_total_sale_amount_list: [], // 商品名称
      province_name_list: [], // 省份名称
      province_consign_trade_quantity_list: [], // 省份订单数
      chartColorList: ['#36A9CE', '#70B603', '#8080FF', '#0000FF', '#C280FF', '#EC808D', '#8400FF', '#B5C6E7', '#833C0B', '#E100D0',
        '#FEC000', '#007F7F', '#7F6000', '#F4B183', '#A8D08D', '#FACD91', '#EC808D', '#19C2B6', '#C018B5'],
      axisLabelSetting1: {
        color: '#fff',
        fontSize: 14,
        formatter: function(params) {
          return params.slice(0, 5)
        }
      },
      axisLabelSetting2: {
        color: '#fff',
        fontSize: 12,
        formatter: function(params) {
          return params.length > 10 ? params.substring(0, 10) + '...' : params
        }
      },
      provinceGridSetting: {
        top: '25%',
        bottom: 0,
        left: 10,
        right: '20%',
        containLabel: true
      },
      provinceTitle: {
        top: '15%',
        right: 0,
        text: '单位:件',
        textStyle: {
          fontSize: 14,
          color: '#fff'
        }
      },
      top20Title: {
        right: 0,
        text: '单位：元',
        textStyle: {
          fontSize: 14,
          color: '#fff'
        }
      }
    }
  },
  created() {
    var _this = this
    setTimeout(() => {
      _this.loading = true
      _this.getCurrentTime()
      _this.getDataList()
    }, 0)
    setInterval(function() {
      _this.getCurrentTime()
    }, 1000)
    setInterval(function() {
      _this.getDataList()
    }, 2 * 60 * 1000)
    _this.$once('hook:beforeDestroy', () => {
      clearInterval(_this.getDataList())
      clearInterval(_this.getCurrentTime())
    })
  },
  methods: {
    number_format,
    parseTime,
    deepClone,
    getDataList() {
      this.getSalesCount('GetTodaySalesAmount', 'todaySalesAmountObj') // 获取今日销售额
      this.getSalesCount('GetMonthlySalesStatistics', 'monthlySalesStatisticsObj') // 获取当月销售统计
      this.getSalesCount('GetTodayConsignTradeAndGoodsCount', 'todayConsignTradeAndGoodsCountObj') // 获取今日发货订单和发货商品件数
      this.getListAndinitCharts('GetTodayProvinceConsignTop', 'getListTodayTop', 'province', ['name', 'consign_trade_quantity']) // 获取发货量top10的省份
      this.getListAndinitCharts('GetTodayShopSalesAmountTop', 'getListTodayTop', 'shop', ['name', 'total_sale_amount']) // 获取销售额top20的店铺
      this.getListAndinitCharts('GetTodayGoodsSalesAmountTop', 'getListTodayTop', 'goods', ['name', 'total_sale_amount']) // 获取销售额top20的商品
      this.getListAndinitCharts('GetMonthlyWarehouseOrderQuantity', 'initwarehouseBarChart') // 获取当月仓库发货单量
      this.getListAndinitCharts('GetTodayTransactionChannel', 'initPieCharts') // 获取今日交易渠道
      this.getListAndinitCharts('GetTodayOrderTrend', 'initOrderChart') // 获取今日订单走势
      this.getListAndinitCharts('GetTodayTradeNum', 'initLineChart') // 获取今日下单人数
    },
    // 获取当日时分秒
    getCurrentTime() {
      this.$set(this, 'currentTime', parseTime(new Date().getTime(), '{h}:{i}:{s}'))
    },
    // 排序方法
    compare(property) {
      return function(a, b) {
        var value1 = a[property]
        var value2 = b[property]
        return value2 - value1
      }
    },
    /**
     * @description: 获取滚动数字
     * @param {*} 接口方法名，接口返回数据
     * @return {*}
     */
    getSalesCount(resName, resData) {
      Api[resName]().then(res => {
        if (+res.data.res_status_code === 0) {
          for (const i in res.data.res_content[0]) {
            var arr = []
            if (this[resData][i]) {
              if (this[resData][i].length > 0) {
                arr.push(this[resData][i][1])
              }
            } else {
              arr.push(res.data.res_content[0][i])
            }
            arr.push(res.data.res_content[0][i])
            this.$set(this[resData], i, arr)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 调接口并初始化echarts数据
     * @param {[type]} resName：接口方法名
     * @param {[type]} successFn：成功回调方法
     * @param {[type]} param: 返回数据拼接参数
     * @param {[type]} eachArr: 数组循环返回字段
     * @return
     */
    getListAndinitCharts(resName, successFn, param, eachArr) {
      Api[resName]().then(res => {
        this.loading = false
        if (+res.data.res_status_code === 0) {
          const axisList = res.data.res_content
          axisList && axisList.length > 0 && this[successFn] && this[successFn](axisList, param, eachArr)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取top20数据(省份、商品、店铺)
    getListTodayTop(axisList, param, eachArr) {
      const arri = []
      const arrj = []
      const mapDataList = []
      axisList.forEach(element => {
        if (param === 'shop') {
          const shopName = element.shop_name.substr(element.shop_name.indexOf('|') + 1)
          arri.push(shopName)
        } else {
          arri.push(element[param + '_' + eachArr[0]])
        }
        // 获取地图坐标和省份简称
        if (param === 'province') {
          mapDataList.push({
            value: element.coord.split(','),
            name: element.province_abbreviation
          })
          this.getMapCharts(mapDataList)
        }
        arrj.push(element[eachArr[1]])
      })
      this[param + '_' + eachArr[0] + '_list'] = arri
      this[param + '_' + eachArr[1] + '_list'] = arrj
    },
    // 获取昨日和今日客户总数
    getTradetotalAmount(axisList) {
      let todayAmount = 0
      let yesterdayAmount = 0
      axisList.forEach(element => {
        todayAmount += element.customer_quantity
        yesterdayAmount += element.old_customer_quantity
      })
      this.$set(this, 'todayTradetotalAmount', todayAmount)
      this.$set(this, 'yesterdayTradetotalAmount', yesterdayAmount)
    },
    // 今日交易渠道(饼图)
    initPieCharts(axisList) {
      const myChart2 = echarts.init(document.getElementById('pie'))
      const channelList = []
      let totalAmount = 0
      axisList && axisList.forEach(element => {
        totalAmount += element.total_sale_amount
        channelList.push({
          value: element.total_sale_amount,
          name: element.channel_name
        })
      })
      const option2 = {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          bottom: 30,
          left: 'center',
          textStyle: {
            color: '#fff'
          }
        },
        label: {
          formatter: function(params) {
            return params.name + '：' + number_format((params.data.value / Number(totalAmount.toFixed(0))) * 100, 2) + '%'
          }
        },
        series: [
          {
            type: 'pie',
            radius: '50%',
            center: ['45%', '45%'],
            itemStyle: {
              borderRadius: 0,
              borderColor: '#fff'
            },
            data: channelList
          }
        ],
        color: this.chartColorList
      }
      myChart2.setOption(option2)
    },
    // 今日下单人数(折线图)
    initLineChart(axisList) {
      const lineChart = echarts.init(document.getElementById('tradeNumLine'))
      const lineOption = {
        grid: {
          left: '3%',
          top: '10%',
          containLabel: true
        },
        title: {
          top: 5,
          right: 10,
          text: '单位：人',
          textStyle: {
            fontSize: 12,
            color: '#fff'
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          axisTick: { show: false },
          axisLine: {
            lineStyle: {
              color: '#fff'
            }
          },
          data: axisList.map(item => item.xs)
        },
        yAxis: {
          splitLine: { show: false },
          axisTick: { show: false },
          type: 'value',
          axisLine: {
            lineStyle: {
              color: '#fff'
            }
          }
        },
        series: [
          {
            name: '今日客户数',
            type: 'line',
            data: axisList.map(item => item.customer_quantity)
          },
          {
            name: '昨日客户数',
            type: 'line',
            data: axisList.map(item => item.old_customer_quantity)
          }
        ],
        legend: {
          bottom: 30,
          left: 'center',
          textStyle: {
            color: '#fff'
          }
        },
        color: ['#00aaee', '#95f204']
      }
      lineChart.setOption(lineOption)
      this.getTradetotalAmount(axisList)
    },
    // 当月仓库发货单量(象形柱图)
    initwarehouseBarChart(axisList) {
      const myWarehouseChart = echarts.init(document.getElementById('warehouseBar'))
      const carIcon = 'path://M896 490.666667V768h-89.6c-8.533333 25.6-34.133333 42.666667-59.733333 42.666667s-51.2-17.066667-59.733334-42.666667H337.066667c-8.533333 25.6-34.133333 42.666667-59.733334 42.666667s-51.2-17.066667-59.733333-42.666667H128V256h597.333333v128h64l106.666667 106.666667zM682.666667 384V298.666667H170.666667v426.666666h512V384z m42.666666 42.666667v298.666666h128v-213.333333l-85.333333-85.333333h-42.666667z'
      let xAxisDataList = []
      axisList.forEach(element => {
        xAxisDataList.push({
          value: element.consign_trade_quantity,
          symbol: carIcon
        })
      })
      xAxisDataList = xAxisDataList.sort(this.compare('value'))
      const labelSetting = {
        show: true,
        position: 'right',
        offset: [10, 0],
        fontSize: 16,
        textStyle: {
          color: '#fff'
        },
        formatter: function(params) {
          return number_format(params.value, 0)
        }
      }
      const warehouseOption = {
        title: {
          top: 0,
          right: 0,
          text: '单位：单',
          textStyle: {
            fontSize: 14,
            color: '#fff'
          }
        },
        grid: {
          containLabel: true,
          top: '15%',
          left: 10,
          right: '20%'
        },
        yAxis: {
          color: '#7cffb2',
          data: axisList.map(item => item.warehouse_name),
          inverse: true,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: this.axisLabelSetting1
        },
        xAxis: {
          splitLine: { show: false },
          axisLabel: { show: false },
          axisTick: { show: false },
          axisLine: { show: false }
        },
        series: [
          {
            type: 'pictorialBar',
            label: labelSetting,
            symbolRepeat: true,
            symbolSize: ['80%', '60%'],
            barCategoryGap: '40%',
            data: xAxisDataList
          }
        ],
        color: '#76f2ab'
      }
      myWarehouseChart.setOption(warehouseOption)
    },
    // 今日订单走势(折柱结合)
    initOrderChart(axisList) {
      const orderChart = echarts.init(document.getElementById('orderBarLine'))
      const orderOpton = {
        grid: {
          containLabel: true,
          top: '13%',
          bottom: '10%',
          left: '5%',
          right: '5%'
        },
        xAxis: {
          axisLabel: {
            fontSize: 14,
            color: '#fff'
          },
          axisLine: {
            lineStyle: {
              color: '#fff'
            }
          },
          splitLine: { show: false },
          axisTick: { show: false },
          type: 'category',
          data: axisList.map(item => item.xs),
          axisPointer: {
            type: 'shadow'
          }
        },
        yAxis: [
          {
            axisLine: { show: false },
            splitLine: { show: false },
            axisTick: { show: false },
            type: 'value',
            name: '订单数',
            min: 0,
            nameTextStyle: {
              color: '#fff'
            },
            axisLabel: {
              fontSize: 14,
              color: '#fff'
            }
          },
          {
            axisLine: { show: false },
            splitLine: { show: false },
            axisTick: { show: false },
            type: 'value',
            name: '订单金额',
            min: 0,
            nameTextStyle: {
              color: '#fff'
            },
            axisLabel: {
              fontSize: 14,
              color: '#fff'
            }
          }
        ],
        series: [
          {
            name: '订单数',
            type: 'line',
            itemStyle: {
              normal: {
                color: '#3cd3a7'
              }
            },
            data: axisList.map(item => item.consign_trade_quantity)
          },
          {
            name: '订单金额',
            type: 'bar',
            yAxisIndex: 1,
            itemStyle: {
              normal: {
                color: '#3d7eff'
              }
            },
            data: axisList.map(item => item.total_sale_amount)
          }
        ]
      }
      orderChart.setOption(orderOpton)
    },
    // 地图
    getMapCharts(mapDataList) {
      var myChart5 = echarts.init(document.getElementById('chinaMap'))
      var allData = {
        citys: [...mapDataList],
        moveLines: [...mapDataList]
      }
      // citys数据格式：地图上标点为citys，value为经纬度，symbolSize为标记点的大小
      allData.citys.forEach((item, index) => {
        mapDataList.forEach(element => {
          item.value = item.value.map(Number)
          item.symbolSize = 3
          if (item.name === element.name) {
            item.label = {
              color: this.chartColorList[index]
            }
            item.itemStyle = {
              normal: {
                color: this.chartColorList[index]
              }
            }
          }
        })
      })
      allData.citys.push({
        'name': '',
        'value': [120.311108, 31.594577],
        'symbolSize': 2,
        'label': { 'textStyle': { 'color': 'rgb(0,0,0,0)' }},
        'itemStyle': { 'normal': { 'color': '#F58158' }}
      })

      // moveLines数据格式：coords为数组经纬度，第一个为出发点经纬度，第二个为到达点经纬度
      allData.moveLines.forEach((element, index) => {
        element.coords = []
        mapDataList.forEach(item => {
          if (element.name === item.name) {
            element.coords.push([120.311108, 31.594577])
            element.coords.push([...item.value])
            element.lineStyle = {
              normal: {
                color: this.chartColorList[index]
              }
            }
            element.effect = {
              color: this.chartColorList[index]
            }
          }
        })
      })
      const option5 = {
        geo: {
          show: true, // 是否显示
          map: 'china', // 地图类型。world世界地图，china中国地图
          zoom: 2.5, // 缩放比例
          center: [109.812287, 30.437063], // 当前视角的中心点，用经纬度表示
          label: {
            normal: { // 普通状态下的标签文本样式。(省份名称)
              show: false // 是否在普通状态下显示标签。
            },
            emphasis: { // 是否在高亮状态下显示标签。(省份名称)
              show: false
            }
          },
          roam: true, // 是否开启鼠标缩放和平移漫游
          itemStyle: { // 地图板块区域的多边形 图形样式
            normal: { // 默认板块信息
              areaColor: '#214278',
              borderColor: '#3d7eff'
            },
            emphasis: { // 高亮版板块信息
              show: false
            }
          }
        },
        series: [{
          name: '地点',
          type: 'effectScatter', // 特效散点图
          coordinateSystem: 'geo', // 'cartesian2d'使用二维的直角坐标系。'geo'使用地理坐标系
          zlevel: 2, // 所有图形的 zlevel 值。
          label: {
            normal: {
              show: true, // 是否显示标签。
              position: 'inside', // 标签的位置。// 绝对的像素值[10, 10]
              offset: [-10, -10], // 是否对文字进行偏移。默认不偏移。例如：[30, 40] 表示文字在横向上偏移 30，纵向上偏移 40。
              formatter: '{b}' // 标签内容格式器。模板变量有 {a}、{b}、{c}，分别表示系列名，数据名，数据值。
            }
          },
          symbolSize: 2, // 标记的大小，可以设置成诸如 10 这样单一的数字，也可以用数组分开表示宽和高，例如 [20, 10] 表示标记宽为20，高为10。
          showEffectOn: 'render', // 配置何时显示特效。可选：'render' 绘制完成后显示特效。'emphasis' 高亮（hover）的时候显示特效。
          data: allData.citys
        },
        {
          name: '线路',
          type: 'lines',
          coordinateSystem: 'geo', // 'cartesian2d'使用二维的直角坐标系。'geo'使用地理坐标系
          zlevel: 2,
          large: true, // 是否开启大规模散点图的优化
          effect: {
            show: true,
            period: 10, // 箭头指向速度，值越小速度越快
            constantSpeed: 50, // 点移动的速度
            symbol: 'circle', // 箭头图标
            symbolSize: 3,
            trailLength: 0.1 // 特效尾迹长度[0,1]值越大，尾迹越长重
          },
          lineStyle: { // 尾迹线条的颜色、宽度，样式设置
            normal: {
              width: 0.5, // 尾迹线条宽度
              opacity: 0.5, // 尾迹线条透明度
              curveness: 0.1 // 尾迹线条区制度
            }
          },
          data: allData.moveLines
        }]
      }
      allData.moveLines && allData.citys && myChart5.setOption(option5)
    }
  }
}
</script>
<style lang='scss' scoped>
.visualization-container {
  padding: 10px 10px 0 10px;
  color: #fff;
  height: 100%;
  .main-color{
    color: #FFB359;
  }
  .purple{
    color: #C280FF;
  }
  .green{
    color: #00FFFF;
  }
  p,h2{
    margin: 0;
  }
  .fz-20 {
    font-size: 20px;
  }
  .fz-26 {
    font-size: 26px;
  }
  .fz-30 {
    font-size: 30px;
  }
  .fz-36 {
    font-size: 36px;
  }
  .mt_45 {
    margin-top: 45px;
  }
  .mg_05_0 {
    margin: 5px 0;
  }
  #pie,#sortShopBar,#region,#warehouseBar,.tradeNumLine, #tradeNumLine{
    width: 100%;
    height: 100%;
  }
  .tradeAmount{
    height: 100%;
  }
  .tradeCont{
    width: 70%;
    height: 100%;
  }
  .card-panel-num{
    font-size: 36px;
    font-weight: bold;
    letter-spacing: 2px
  }
  .card-panel-num2{
    font-size: 50px;
    font-weight: bold;
    letter-spacing:3px
  }
  .slide1 {
    width: 100%;
    height: 25%;
  }
  .slide2 {
    width: 100%;
    height: 32%;
  }
  .slides-bg1 {
    background: url("../../assets/dataVisualization/slidesBg1.png")0 0 no-repeat;
    background-size: 100% 100%;
  }
  .slides-bg2 {
    background: url("../../assets/dataVisualization/slidesBg2.png")0 0 no-repeat;
    background-size: 100% 100%;
  }
  .user-bg {
    background: url("../../assets/dataVisualization/user.png")0 0 no-repeat;
    background-size: 100% 100%;
    height: 35px;
    width: 35px;
    border-radius: 5px;
  }
}
.echarts_bg {
  background: url("../../assets/dataVisualization/bg.png")0 0 no-repeat;
  background-size: 100% 100%;
  height: 100vh;
  overflow: hidden;
}
.title {
  overflow: hidden;
  padding: 10px 0 0;
  .border-line {
    background-color: #80ffff;
    height: 2px;
  }
  .line1 {
    position: relative;
    flex: 1
  }
  .line2 {
    width: 60px;
    margin: 15px -4px 0;
  }
  .line3 {
    position: relative;
    margin-top: 30px;
    width: 330px;
  }
  .current-time{
    top: -10px;
    left: 20px;
    padding: 0 10px;
    position: absolute;
    background-color: #00085c;
  }
  .title-text{
    width: 330px;
    position: absolute;
    top: -30px;
  }
  .rotate1{
    transform:rotate(30deg) translateZ(0);
    -ms-transform:rotate(30deg) translateZ(0); 	/* IE 9 */
    -moz-transform:rotate(30deg) translateZ(0); 	/* Firefox */
    -webkit-transform:rotate(30deg) translateZ(0); /* Safari 和 Chrome */
  }
  .rotate2{
    transform:rotate(-30deg) translateZ(0);
    -ms-transform:rotate(-30deg) translateZ(0); 	/* IE 9 */
    -moz-transform:rotate(-30deg) translateZ(0); 	/* Firefox */
    -webkit-transform:rotate(-30deg) translateZ(0); /* Safari 和 Chrome */
  }
}
.left-content,.right-content,.main-content{
  position: relative;
  height: calc(100vh - 60px);
}
.left-content,.right-content {
  width: 25%;
  .icon-bg {
    width: 50px;
    height: 50px;
    margin: 0 10px 0 30px;
    text-align: center;
    background-color: #002252;
    -moz-border-radius: 50px;
    -webkit-border-radius: 50px;
    border-radius: 50px;
    img{
      width: 70%;
      height: 70%;
      margin-top: 7px;
    }
  }
  .today{
    background-color: #00aaee;
  }
  .yesterday{
    background-color: #95f204;
  }
}
.main-content {
  flex: 1;
  position: relative;
  margin: 0 15px;
  .chinaMap {
    width: 100%;
    height: 500px;
    margin: 0 auto;
  };
  .orderBarLine{
    width: 100%;
    height: 32%;
    position: absolute;
    bottom: 0;
  }
  #chinaMap,#orderBarLine {
    width: 100%;
    height: 100%;
  }
  .provinceBar {
    position: absolute;
    bottom: 33%;
    width: 30%;
    height: 40%
  }
}
</style>

