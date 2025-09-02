<template>
  <el-dialog
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    width="90%"
    height="580px"
  >
    <div class="head_title">{{ headerTitle }}</div>
    <div
      id="chart"
      style="height: 550px;width:100%">
    </div>
  </el-dialog>
</template>

<script>
import { cloneDeep } from 'lodash'
import { parseTime } from '@/utils/index'
import echarts from 'echarts'
import {
  GetStockPlanList
} from '@/api/oemGoodsListTableList'
export default {
  name: 'InventoryChart',
  props: {
    headerTitle: {
      type: String,
      default: ''
    },
    wdtSpecNo: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogVisible: false,
      loading: false,
      leadTimeVisible: false,
      currentData: []
    }
  },
  methods: {
    openHandle() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.getLine()
      })
    },
    /**
     * @description: 获取图标数据
     * @return {*}
     */

    getLine() {
      const params = {
        wdt_spec_no: this.wdtSpecNo,
        front_month: 5,
        after_month: 17,
        lead_day: ''
      }
      this.$nextTick(() => {
        this.chart = echarts.init(document.getElementById('chart'))
        this.chart.clear()
        this.chart.showLoading({
          text: 'loading',
          color: '#c23531',
          textColor: '#000',
          maskColor: 'rgba(255, 255, 255, 0.2)',
          zlevel: 0
        })
      })
      GetStockPlanList(params).then(response => {
        this.loading = false
        this.leadTimeVisible = false
        const { res_status_code, res_content } = response.data
        if (+res_status_code === 0) {
          this.$nextTick(() => {
            res_content && this.drawLine(res_content)
          })
        } else {
          this.dialogVisible = false
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 循环处理日期和二维数组
     * @param {*} array
     * @return {*}
     */
    forEachData(array, type) {
      const tempArray = []
      array && array.forEach(el => {
        el.date = parseTime(el.date, '{y}-{m}-{d}') // 格式化日期格式
        const t = []
        t.push(el.date)
        t.push(type === 'productionDataVM' ? el.new_num : el.num)
        t.push(el)
        tempArray.push(Object.values(t))
        // const EL = Object.values(el) // 把对象变成数组
        // EL.push(el) // 需要把源数据 push 进去，方便后面 echarts tooltip 展示
        // tempArray.push(Object.values(EL)) // 把对象变成数组变成二维数组
      })
      return tempArray
    },

    /**
     * @description: 拿到每一天的数据
     * @param {*} startDay
     * @param {*} endDay
     * @return {*}
     */
    formatEveryDay(startDay, endDay) {
      let startVal = this.$moment(new Date(startDay)).format('YYYY-MM-DD')
      const dayArr = []
      while (this.$moment(startVal).isBefore(endDay)) {
        dayArr.push(startVal)
        // 自增
        startVal = this.$moment(new Date(startVal)).add(1, 'day').format('YYYY-MM-DD')
      }
      // 将结束日期的天放进数组
      dayArr.push(this.$moment(new Date(endDay)).format('YYYY-MM-DD'))
      return dayArr
    },

    /**
      * @description: 绘制图表
      * @param {*} data
      * @return {*}
      */
    drawLine(data) {
      // const titleText = `库存计划图`
      const seriesData = []
      const temp = cloneDeep(data)
      // 取到后端 leadDayVM 中的x 轴数据，排序拿到第一天和最后一天数据，然后列出每一天的数据组成 X 轴
      const xDates = []
      temp.leadDayVM && temp.leadDayVM.forEach(el => {
        if (el.hasOwnProperty('xAxis')) {
          xDates.push(parseTime(el.xAxis, '{y}-{m}-{d}'))
        }
      })
      const xSort = xDates.sort((a, b) => { return new Date(a).getTime() - new Date(b).getTime() }) // 排序
      const xAxisData = this.formatEveryDay(xSort.shift(), xSort.pop()) // 拿到X轴起始和开始时间,结束时间，然后拿到每一天的数据

      // 处理提前期和安全库存的数据
      const markLineAllData = [...temp.leadDayVM, ...temp.safeStockVM]
      markLineAllData.forEach(el => {
        if (el.hasOwnProperty('xAxis')) {
          el.xAxis = parseTime(el.xAxis, '{y}-{m}-{d}') // 格式化日期格式
          // if (el.name === '提前期') {
          //   // el.lineStyle = { color: 'red' }
          //   // el.fontSize = '10'
          // }
        }
      })
      const LeadTimeMarkData = markLineAllData.filter(el => el.name === '提前期') // 分离出提前期的数据
      const markLineData = markLineAllData.filter(el => el.name !== '提前期') // 分离不是提前期的数据

      // 处理每条线对应的数据结构
      const DemandPlansVM_lineData = this.forEachData(temp.demandPlanVM) // 处理需求+安全库存(黑线)的数据
      const productionDataVM_lineData = this.forEachData(temp.productionDataVM, 'productionDataVM') // 处理需求+安全库存(蓝线)的数据
      const stockHistoryVM_lineData = this.forEachData(temp.stockHistoryVM) // 处理可发库存(红线)的数据
      // const planStockHistoryVM_lineData = this.forEachData(temp.planStockHistoryVM) // 处理可发库存预期(红线虚线)的数据
      const updateDemandPlansVM_lineData = this.forEachData(temp.updateDemandPlansVM) // 调整后的需求计划(绿线)
      seriesData.push(

        // 需求+安全库存
        {
          name: '需求+安全库存',
          type: 'line',
          data: DemandPlansVM_lineData,
          itemStyle: {
            normal: {
              color: '#000',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#000'
              }
            }
          }
        },
        // 未来预期
        {
          name: '未来预期',
          type: 'line',
          data: productionDataVM_lineData,
          itemStyle: {
            normal: {
              color: '#1EB9F2',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#1EB9F2'
              }
            }
          }
        },
        // 可发库存
        {
          name: '可发库存',
          type: 'line',
          data: stockHistoryVM_lineData,
          itemStyle: {
            normal: {
              color: 'red',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: 'red'
              }
            }
          }
        },

        // 可发库存预期
        // {
        //   name: '可发库存预期',
        //   type: 'line',
        //   data: planStockHistoryVM_lineData,
        //   itemStyle: {
        //     color: 'red',
        //     normal: {
        //       lineStyle: {
        //         width: 3,
        //         type: 'dotted', // 'dotted'虚线 'solid'实线
        //         color: 'red'
        //       }
        //     }
        //   }
        // },
        // 调整后的需求计划
        {
          name: '调整后的需求计划+实际',
          type: 'line',
          data: updateDemandPlansVM_lineData,
          itemStyle: {
            normal: {
              color: '#00b050',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#00b050'
              }
            }
          }
        },

        {
          name: '提前期',
          type: 'line',
          markLine: {
            symbol: ['none', 'none'],
            itemStyle: {
              normal: {
                color: '#ff1d1d',
                lineStyle: {
                  type: 'dotted',
                  color: '#ff1d1d'
                },
                label: {
                  show: true,
                  position: 'start',
                  distance: 20,
                  // textStyle: { fontSize: 14 },
                  formatter: function(e) {
                    return ''
                  }
                }
              }
            },
            data: LeadTimeMarkData
          }

        },

        // markLine 标线
        {
          name: '安全库存和月份',
          type: 'line',
          markLine: {
            silent: true, // 取消标线的点击事件
            symbol: ['none', 'none'],
            itemStyle: {
              normal: {
                color: '#000',
                lineStyle: {
                  type: 'dotted',
                  color: '#000'
                },
                label: {
                  show: true,
                  position: 'start',
                  distance: 20,
                  textStyle: { fontSize: 12 },
                  formatter: function(e) {
                    return e.data.name === `安全库存` ? `安全库存(${e.data.value})` : ''
                  }
                }
              }
            },
            data: markLineData
          }

        },

      )

      this.chart.hideLoading() // 在绘制图标之前取消loading

      // 清除鼠标移入和移出事件，防止多次触发
      if (this.chart._$handlers.mouseover) {
        this.chart._$handlers.mouseover.length = 0
      }

      if (this.chart._$handlers.mouseout) {
        this.chart._$handlers.mouseout.length = 0
      }

      this.chart.on('mouseover', (params) => {
        // 鼠标移入获取点前的 x y 数据
        if (params.componentType === 'series') {
          this.$set(this, 'currentData', params.data)
        } else if (params.componentType === 'markLine' && params.name === '提前期') { // 组装提前期的悬浮展示
          const htmlMark = `提前期：</br>日期：${params.data.xAxis} 单号：${params.data.order_no} 提前期：${params.data.lead_day}天 `
          this.markLineHtml = `<span style="padding: 12px; line-height: 25px;font-size: 14px;font-family: Roboto, Roboto-Regular;
                      font-weight: 400;text-align: left;color: #fff;">${htmlMark} </span></br>`
        }
      })
      // 鼠标移出事件清除当前坐标点

      this.chart.on('mouseout', (params) => {
        this.$set(this, 'currentData', []) // 清空数据
        this.markLineHtml = '' // 清空标线的数据
      })

      // 绘制图表
      this.chart.setOption({
        // title: { text: titleText },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          },
          formatter: (params) => {
            if (this.markLineHtml) { return this.markLineHtml } // markLineHtml 有值，就悬浮展示 标线的的数据(点没有数据，不代表 markLine 标线没有数据)
            if (this.currentData.length === 0) return // 如果没有拿到点的数据，就不展示悬浮框的数据
            // currentData 当前坐标对应的 点的数据，防止鼠标悬浮展示了不相关的点的数据
            const validParams = params.filter(el => el.data[0] === this.currentData[0] && el.data[1] === this.currentData[1])
            let htmlStr = ''
            // 用于 markLine 上的鼠标悬浮提示
            htmlStr += `<span style="padding: 12px; line-height: 25px;font-size: 14px;font-family: Roboto, Roboto-Regular;
                      font-weight: 400;text-align: left;color: #fff;">${params[0].axisValue} </span></br>`
            // const valMap = {}
            for (let i = 0; i < validParams.length; i++) {
              const param = validParams[i]
              const seriesName = param.seriesName // 图例名称
              const descData = param.data[param.data.length - 1] //  拿到数据中原始数据对象

              // 鼠标悬浮提示信息
              var desc = ''

              if (param.seriesName === '需求+安全库存' || param.seriesName === '调整后的需求计划+实际' || param.seriesName === '可发库存预期') {
                desc = `时间：${descData.date} 数量：${descData.num} 旺店通编码：${descData.wdt_spec_no}`
              }
              if (param.seriesName === '可发库存') {
                desc = `时间：${descData.date} 数量：${descData.num}`
              }

              // 未来预期的提示信息
              if (param.seriesName === '未来预期') {
                if (descData.is_virtually === false) {
                  const src_order_no = descData.order_type === 1 ? `源：${descData.src_order_no}` : ''
                  desc = `${descData.order_type === 1 ? '【委外单】' : (descData.order_type === 5 ? '【源单号】' : '【生产单】')} ${descData.order_no} ${src_order_no}  时间:${descData.date}  数量:${descData.new_num} 本期交货量:${descData.delivery_num}`
                } else {
                  desc = `时间：${descData.date} 数量：${descData.new_num}`
                }
              }

              htmlStr += `<span style="padding: 12px; line-height: 25px;font-size: 14px;font-family: Roboto, Roboto-Regular;
                      font-weight: 400;text-align: left;color: #fff;" >
                        ${param.marker} ${seriesName}：${desc}
                      </span></br>`

              // valMap[seriesName] = nums
            }
            return htmlStr
          },
          backgroundColor: 'rgba(50,50,50,0.7)'
        },

        toolbox: {
          show: true,
          feature: {
            saveAsImage: {
            }
          }
        },
        legend: {
          top: '7%' // 与上方的距离 可百分比% 可像素px
        },
        xAxis: {
          type: 'category',
          axisLabel: {
            rotate: 30, // 倾斜30度
            interval: 6
          },
          data: xAxisData
        },
        yAxis: {
          type: 'value',
          splitLine: {
            show: true
          }
        },
        series: seriesData
      })
    }

  }
}
</script>

<style lang='scss' scoped>
.head_title{
 text-align: center;
 font-size: 16px;
 font-weight:800
}
</style>

