<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select
        v-model="listQuery.goodsNo"
        :remote-method="remoteSkuGoodsList"
        clearable
        style="width:220px;"
        class="filter-item"
        placeholder="SKU"
        remote
        filterable
        @keyup.enter.native="getLine" >
        <el-option
          v-for="item in skuGoodsList"
          :key="item.wdt_spec_no"
          :label="item.goods_name"
          :value="item.wdt_spec_no"/>
      </el-select>
      <el-input
        v-trim
        v-model="goods_no"
        class="filter-item"
        clearable
        style="width:220px;"
        placeholder="编码"
        filterable
        @keyup.enter.native="getLine" />

      <el-select
        v-model.trim="listQuery.platform"
        filterable
        clearable
        class="filter-item"
        style="width:150px;"
        placeholder="销售渠道分类"
        @keyup.enter.native="getLine" >
        <el-option
          v-for="item in platformList"
          :key="item.value"
          :label="item.name"
          :value="item.value"/>
      </el-select>
      <el-button
        v-waves
        icon="el-icon-search"
        class="hasIcon-btn primary-btn filter-item"
        type="primary"
        @click="getLine()" />
      <el-button class="filter-item" @click="resetForm()">重置</el-button>
    </div>
    <el-divider/>
    <el-form ref="formdata" :model="formdata">
      <el-row :gutter="10">
        <el-col :span="4">
          <el-form-item label="明细编码" prop="goods_no">
            {{ formdata.goods_no }}
          </el-form-item>
        </el-col>
        <el-col :span="4">
          <el-form-item label="销售渠道分类" prop="platform">
            {{ formdata.platform }}
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="今年同比偏差率" prop="deviation_ratio">
            <span slot="label">
              今年同比偏差率
              <el-tooltip class="item" content="当前值与去年同期比" placement="top-start">
                <i class="el-icon-warning-outline"></i>
              </el-tooltip>
            </span>
            {{ number_format(formdata.deviation_ratio *100,0) }} %
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item label="产品名称" prop="goods_name">
            {{ formdata.goods_name }}
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-divider/>
    <el-row :gutter="10">
      <el-col :span="24">
        <div id="chart" style="height: 400px;width:100%"> </div>
      </el-col>
    </el-row>
    <el-row v-if="false" :gutter="10">
      <el-col :span="24">
        <span class="arrowDesc download" >
          <a @click="handleExport">
            <span>导出</span>
            <em
              :class="{
                'el-icon-download': true,
              }"
            ></em>
          </a>
        </span>
        <el-table
          v-loading="listLoading"
          id="table"
          ref="table"
          :height="300"
          :key="0"
          :data="list"
          class="tableStyle2 bgfff"
          border
          fit
          stripe
          highlight-current-row
          style="width:100%;"
          header-cell-class-name="headerstyle2"
        >
          <el-table-column width="60" label="年" prop="year" align="left"/>
          <el-table-column width="80" label="类型" prop="type" align="left">
            <template slot-scope="scope">
              <span v-if="scope.row.type === 1">销售</span>
              <span v-if="scope.row.type === 2">需求计划</span>
              <span v-if="scope.row.type === 3">预测</span>
            </template>
          </el-table-column>
          <el-table-column :formatter="numberFormat" prop="january" label="一月" align="right" />
          <el-table-column :formatter="numberFormat" label="二月" prop="february" align="right" />
          <el-table-column :formatter="numberFormat" label="三月" prop="march" align="right" />
          <el-table-column :formatter="numberFormat" label="四月" prop="april" align="right" />
          <el-table-column :formatter="numberFormat" label="五月" prop="may" align="right" />
          <el-table-column :formatter="numberFormat" label="六月" prop="june" align="right" />
          <el-table-column :formatter="numberFormat" label="七月" prop="july" align="right" />
          <el-table-column :formatter="numberFormat" label="八月" prop="august" align="right" />
          <el-table-column :formatter="numberFormat" label="九月" prop="september" align="right" />
          <el-table-column :formatter="numberFormat" label="十月" prop="october" align="right" />
          <el-table-column :formatter="numberFormat" label="十一月" prop="november" align="right" />
          <el-table-column :formatter="numberFormat" label="十二月" prop="december" align="right" />
          <el-table-column :formatter="numberFormat" label="合计" prop="sum" align="right" />
        </el-table>
      </el-col>
    </el-row>
  </div>
</template>
<script>

import waves from '@/directive/waves' // Waves directive
import echarts from 'echarts'
import { GetGoodsList } from '@/api/materialListing'
import XLSX from 'xlsx'
import FileSaver from 'file-saver'
import { cloneDeep } from 'lodash'
import { parseTime, number_format } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'

import {
  GetSkuSalesHistoryListByGoodsNo
} from '@/api/stockcontrol'
export default {
  name: 'CommodityDemandPlan',
  components: { },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {

      }, // 搜索条件
      formdata: {},
      list: [],
      showTab: true,
      platformList: [],
      skuGoodsList: [],
      goods_no: '',
      MONTH:
      [{ key: '1月', value: '01' }, { key: '2月', value: '02' }, { key: '3月', value: '03' },
        { key: '4月', value: '04' }, { key: '5月', value: '05' }, { key: '6月', value: '06' },
        { key: '7月', value: '07' }, { key: '8月', value: '08' },
        { key: '9月', value: '09' }, { key: '10月', value: '10' }, { key: '11月', value: '11' }, { key: '12月', value: '12' }],
      legendSelected: {}
    }
  },
  created() {
    // 获取信息
    // this.getLine()
    this.getInfo()
  },
  mounted() {
    this.chart = echarts.init(document.getElementById('chart'))
    this.chart.on('legendselectchanged', this.handleLegendChange)
  },
  methods: {
    number_format,
    /**
     * @description: sku远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteSkuGoodsList(query) {
      if (query) {
        this.GetSkuGoodsList(query)
      } else {
        this.skuGoodsList = []
      }
    },
    GetSkuGoodsList(query) {
      // LA girl/洛杉矶女孩 EYE LUX EYESHADOW 4色眼影 5.2g GES463 Sensualize   LAG011
      GetGoodsList({ page_size: 50, page_no: 1, goods_type: 1, organization_id: 3, goods_name: query }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.skuGoodsList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 重置表单
     * @return {*}
     */
    resetForm() {
      this.skuGoodsList = []
      this.$set(this.listQuery, 'goodsNo', '')
      this.$set(this, 'goods_no', '')
      this.$set(this.listQuery, 'platform', '')
    },

    getInfo() {
      GetBaseDataByCodetype({ codetype: 'shop_sales_platform' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.platformList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取图标数据
     * @return {*}
     */

    getLine() {
      if (!this.listQuery.goodsNo && !this.goods_no) {
        return this.$message.error('请先选择sku或填写编码')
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
      const params = { ...this.listQuery }
      if (!this.listQuery.goodsNo && this.goods_no) {
        // 如果 sku 下拉没有数据，就把编码文本框赋值给
        params.goodsNo = this.goods_no
      }

      GetSkuSalesHistoryListByGoodsNo(params).then(response => {
        this.loading = false
        const { res_status_code, res_content } = response.data
        if (+res_status_code === 0) {
          this.$nextTick(() => {
            res_content && this.drawLine(res_content)
            this.list = res_content && (res_content.sum_List)
            this.formdata = res_content
          })
        } else {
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
      // 创建一个哈希表以快速查找 array 中的元素
      const hashMap = Object.create(null)
      array.forEach(el => {
        const monthValue = parseTime(el.date, '{m}')
        hashMap[monthValue] = { nums: el.nums, date: el.date }
      })
      this.MONTH.forEach(month => { // 遍历所有月份
        const dataForMonth = hashMap[month.value]

        const point = {
          name: month.key,
          value: dataForMonth ? dataForMonth.nums : null,
          date: dataForMonth ? dataForMonth.date : null
        }
        tempArray.push(point)
      })

      return tempArray
    },
    handleLegendChange(params) {
      this.legendSelected = params.selected
    },
    transformData(originalData) {
      const currentMonth = new Date().getMonth() + 1 // 获取当前月份
      const insertPosition = (currentMonth - 6 + 12) % 12 // 计算插入位置，加12确保不会出现负索引

      // 插入null值
      const transformedData = [...originalData]
      transformedData.splice(insertPosition, 0, [{
        name: null,
        value: null
      }])

      // 将最后一个元素移动到数组开头
      transformedData.unshift(transformedData.pop())
      return this.formatterData(transformedData)
    },
    /**
     * @description: 格式化数据
     * @param {*} originalData
     * @return {*}
     */
    formatterData(originalData) {
      // 格式化数据
      const formattedData = originalData.map(item => {
        return item.value === null ? { name: null, value: null, date: item.date } : { name: item.name, value: item.value, date: item.date }
      })
      const nullIndex = formattedData.findIndex(item => item.name === null)
      // 如果没有找到，返回原始数组
      if (nullIndex === -1) return formattedData
      const swappedData = formattedData.slice(nullIndex + 1).concat(formattedData.slice(0, nullIndex))
      return swappedData
    },
    /**
      * @description: 绘制图表
      * @param {*} data
      * @return {*}
      */
    drawLine(data) {
      const currentMonth = new Date().getMonth() + 1 // 获取当前月份
      const startIndex = (currentMonth + 6) % 12
      const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
      const titleText = `销售趋势`
      const seriesData = []
      const temp = cloneDeep(data)
      const xAxisData = [...months.slice(startIndex), ...months.slice(0, startIndex)]
      const planM1List = cloneDeep(temp.plan_m1_List.sort((a, b) => new Date(a.date) - new Date(b.date)))
      const predictM1List = cloneDeep(temp.predict_List.sort((a, b) => new Date(a.date) - new Date(b.date)))

      seriesData.push(
        // 明年计划
        {
          name: `历史真实`,
          type: 'line',
          data: xAxisData.map(label => {
            const foundItem = this.transformData(this.forEachData(temp.actual_List)).slice(6).find(item => item.name === label)
            return foundItem || { value: null }
          }) || [],
          connectNulls: false, // 不连接值为null的数据点
          itemStyle: {
            normal: {
              color: '#2c3005',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#2c3005'
              }
            }
          }
        },
        // 明年计划
        {
          name: `历史真实`,
          type: 'line',
          data: xAxisData.map(label => {
            const foundItem = this.transformData(this.forEachData(temp.actual_List)).slice(0, 6).find(item => item.name === label)
            return foundItem || { value: null }
          }) || [],
          connectNulls: false, // 不连接值为null的数据点
          itemStyle: {
            normal: {
              color: '#2c3005',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#2c3005'
              }
            }
          }
        },
        // 人工M1
        {
          name: `人工M1`,
          type: 'line',
          data: xAxisData.map(label => {
            const foundItem = this.formatterData(this.forEachData(planM1List.slice(0, 6))).find(item => item.name === label)
            return foundItem || { value: null }
          }) || [],
          connectNulls: false, // 不连接值为null的数据点
          itemStyle: {
            normal: {
              color: '#8c5472',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#8c5472'
              }
            }
          }
        },
        // 人工M1
        {
          name: `人工M1`,
          type: 'line',
          data: xAxisData.map(label => {
            const foundItem = this.forEachData(planM1List.slice(6)).find(item => item.name === label)
            return foundItem || { value: null }
          }) || [],
          connectNulls: false, // 不连接值为null的数据点
          itemStyle: {
            normal: {
              color: '#983bed',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#983bed'
              }
            }
          }
        },
        // 机器M1
        {
          name: `机器M1`,
          type: 'line',
          data: xAxisData.map(label => {
            const foundItem = this.formatterData(this.forEachData(predictM1List.slice(0, 6))).find(item => item.name === label)
            return foundItem || { value: null }
          }) || [],
          connectNulls: false, // 不连接值为null的数据点
          itemStyle: {
            normal: {
              color: '#0954d5',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#0954d5'
              }
            }
          }
        },
        // 机器M1
        {
          name: `机器M1`,
          type: 'line',
          data: xAxisData.map(label => {
            const foundItem = this.forEachData(predictM1List.slice(6)).find(item => item.name === label)
            return foundItem || { value: null }
          }) || [],
          connectNulls: false, // 不连接值为null的数据点
          itemStyle: {
            normal: {
              color: '#eeae5f',
              lineStyle: {
                width: 2,
                type: 'solid', // 'dotted'虚线 'solid'实线
                color: '#eeae5f'
              }
            }
          }
        },
      )

      this.chart.hideLoading() // 在绘制图标之前取消loading

      // 绘制图表
      this.chart.setOption({
        title: { text: titleText },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          },
          formatter: (params) => {
            let htmlStr = ''
            htmlStr += `<span style="padding: 12px; line-height: 25px;font-size: 14px;font-family: Roboto, Roboto-Regular;
                      font-weight: 400;text-align: left;color: #fff;">【时间】${params[0].axisValue} </span></br>`
            const valMap = {}
            for (let i = 0; i < params.length; i++) {
              const { seriesName, marker, data: { name, value, date }} = params[i]

              // 过滤无效值
              if (value === '-') {
                continue
              }

              // 过滤重叠值
              if (valMap[seriesName] === value) {
                continue
              }
              if (value !== null) {
                htmlStr += `<span style="padding: 12px; line-height: 25px;font-size: 14px;font-family: Roboto, Roboto-Regular;
                      font-weight: 400;text-align: left;color: #fff;" >
                         ${marker} ${seriesName}：【${parseTime(date, '{y}-{m}-{d}')}】${value}
                      </span></br>`
              }
              valMap[seriesName] = value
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
          top: '7%', // 与上方的距离 可百分比% 可像素px
          selected: this.legendSelected // 新增记录选择的图例
        },
        xAxis: {
          type: 'category',
          axisLabel: {
            rotate: 30 // 倾斜30度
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

      window.onresize = function() {
        this.chart.resize()
      }
    },

    /**
       * @description: 前端导出
       * @return {*}
       */
    handleExport() {
      const wb = XLSX.utils.table_to_book(document.querySelector(`#table`))
      const wbout = XLSX.write(wb, { bookType: 'xlsx', bookSST: true, type: 'array' })
      const newTime = new Date()
      const time = `${newTime.getFullYear()}${newTime.getMonth()}${newTime.getDate()}${newTime.getHours()}${newTime.getMinutes()}${newTime.getSeconds()}`
      try {
        FileSaver.saveAs(new Blob([wbout], { type: 'application/octet-stream' }), `销售趋势数据_${time}.xlsx`)
      } catch (e) { if (typeof console !== 'undefined') console.log(e, wbout) }
      return wbout
    },

    /**
       * @description: 格式化千分符
       * @param {*} row
       * @param {*} column
       * @return {*}
       */
    numberFormat(row, column) {
      if (row.january !== null && column.property === 'january') return number_format(row.january, 0)
      if (row.february !== null && column.property === 'february') return number_format(row.february, 0)
      if (row.march !== null && column.property === 'march') return number_format(row.march, 0)
      if (row.april !== null && column.property === 'april') return number_format(row.april, 0)
      if (row.may !== null && column.property === 'may') return number_format(row.may, 0)
      if (row.june !== null && column.property === 'june') return number_format(row.june, 0)
      if (row.july !== null && column.property === 'july') return number_format(row.july, 0)
      if (row.august !== null && column.property === 'august') return number_format(row.august, 0)
      if (row.september !== null && column.property === 'september') return number_format(row.september, 0)
      if (row.october !== null && column.property === 'october') return number_format(row.october, 0)
      if (row.november !== null && column.property === 'november') return number_format(row.november, 0)
      if (row.december !== null && column.property === 'december') return number_format(row.december, 0)
      if (row.sum !== null && column.property === 'sum') return number_format(row.sum, 0)
    }

  }
}
</script>

<style scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.arrowTransform {
  transition: 0.2s;
  transform-origin: center;
  transform: rotateZ(180deg);
  top: 80px;
}
.arrowTransformReturn {
  transition: 0.2s;
  transform-origin: center;
  transform: rotateZ(0deg);
}

.arrowDesc{
  margin-left: 5px;
  font-size: 12px;
  color: #409eff

}
.download{
  float: right;
  margin: -10px 10px 5px 0px
}

</style>
