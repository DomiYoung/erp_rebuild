<!-- 生产分析-下半部分 -->
<template>
  <div>
    <div class="analysis flex_between_center">
      <div>
        <el-button :disabled="canAnalysis || details.length<=0" type="primary" round size="mini" @click.native="handleAnalysis">分析</el-button>
      </div>
      <div>
        <el-button :disabled="finalDetail.length<=0" type="primary" round size="mini" @click="handleExport">导出</el-button>
      </div>
    </div>
    <div class="table-wrapper">
      <el-table
        v-loading="listLoading"
        id="out-first"
        key="out-first"
        ref="table_first"
        :data="finalDetail"
        class="tableStyle2"
        element-loading-text="拼命加载中"
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        height="100%"
        header-cell-class-name="headerstyle2"
        @row-contextmenu="openMenu"
      >
        <template>
          <el-table-column :sortable="false" label="商品编号" prop="wdt_goods_no" align="left" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.wdt_goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="商品名称" prop="goods_name" align="left" min-width="240">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="交货日期" prop="delivery_date" sortable align="left" >
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.delivery_date, '{y}-{m}-{d}') }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="总需求数量" prop="total_analysis_nums" align="right" width="80">
            <template slot-scope="scope">
              <span>{{ scope.row.total_analysis_nums }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="预测总需求数量" prop="total_predict_nums" align="right" width="80">
            <template slot-scope="scope">
              <span>{{ scope.row.total_predict_nums }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="理论下单量" prop="total_nums" align="right" width="80">
            <template slot-scope="scope">
              <span v-if="scope.row.total_nums>0">{{ scope.row.total_nums }}</span>
              <span v-else style="color: red; font-weight">{{ scope.row.total_nums }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="第1预测点" prop="predict_num0" align="right" width="110">
            <template slot="header" slot-scope="scope">
              <p><span>第1预测点</span></p>
              <p v-if="dateList[0]"><span>({{ parseTime(dateList[0], '{y}-{m}-{d}') }})</span></p>
            </template>
            <template v-if="scope.row.predict_num0>0" slot-scope="scope">
              <span><b>{{ scope.row.predict_num0 }}</b></span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="第2预测点" prop="predict_num1" align="right" width="110">
            <template slot="header" slot-scope="scope">
              <p><span>第2预测点</span></p>
              <p v-if="dateList[1]"><span>({{ parseTime(dateList[1], '{y}-{m}-{d}') }})</span></p>
            </template>
            <template v-if="scope.row.predict_num1>0" slot-scope="scope">
              <span><b>{{ scope.row.predict_num1 }}</b></span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="第3预测点" prop="predict_num2" align="right" width="110">
            <template slot="header" slot-scope="scope">
              <p><span>第3预测点</span></p>
              <p v-if="dateList[2]"><span>({{ parseTime(dateList[2], '{y}-{m}-{d}') }})</span></p>
            </template>
            <template v-if="scope.row.predict_num2>0" slot-scope="scope">
              <span><b>{{ scope.row.predict_num2 }}</b></span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="第4预测点" prop="predict_num3" align="right" width="110">
            <template slot="header" slot-scope="scope">
              <p><span>第4预测点</span></p>
              <p v-if="dateList[3]"><span>({{ parseTime(dateList[3], '{y}-{m}-{d}') }})</span></p>
            </template>
            <template v-if="scope.row.predict_num3>0" slot-scope="scope">
              <span><b>{{ scope.row.predict_num3 }}</b></span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="第5预测点" prop="predict_num4" align="right" width="110">
            <template slot="header" slot-scope="scope">
              <p><span>第5预测点</span></p>
              <p v-if="dateList[4]"><span>({{ parseTime(dateList[4], '{y}-{m}-{d}') }})</span></p>
            </template>
            <template v-if="scope.row.predict_num4>0" slot-scope="scope">
              <span><b>{{ scope.row.predict_num4 }}</b></span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="第6预测点" prop="predict_num5" align="right" width="110">
            <template slot="header" slot-scope="scope">
              <p><span>第6预测点</span></p>
              <p v-if="dateList[5]"><span>({{ parseTime(dateList[5], '{y}-{m}-{d}') }})</span></p>
            </template>
            <template v-if="scope.row.predict_num5>0" slot-scope="scope">
              <span><b>{{ scope.row.predict_num5 }}</b></span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="采购在途" prop="purchase_num" align="right" width="80">
            <template slot-scope="scope">
              <span>{{ scope.row.purchase_num }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="调拨在途" prop="transfer_num" align="right" width="80">
            <template slot-scope="scope">
              <span>{{ scope.row.transfer_num }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="生产下单" prop="product_num" align="right" width="80">
            <template slot-scope="scope">
              <span>{{ scope.row.product_num }}</span>
            </template>
          </el-table-column>
          <el-table-column :sortable="false" label="库存" prop="stock_num" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.stock_num }}</span>
            </template>
          </el-table-column>
        </template>
      </el-table>
      <Contextmenu ref="menu" :offset-x="0" :offset-y="370">
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-pie-chart"
            @click.native="handleChart(activeTableRow)">
            <span>查看图表</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <el-dialog
      :visible.sync="dialogChartVisible"
      :append-to-body="true"
      width="60%"
      height="480px"
    >
      <div
        id="chart"
        style="height: 400px;width:100%"></div>
    </el-dialog>
  </div>
</template>

<script>
import {
  PredictBySku
} from '@/api/production'
import { GetWarehouseList } from '@/api/common'
import { parseTime, amountFormat } from '@/utils/index'
import FileSaver from 'file-saver'
import XLSX from 'xlsx'
import Contextmenu from '@/components/Contextmenu'
import { GetTimeLineDataListByGoodsNo } from '@/api/statistic'
import echarts from 'echarts'
import { cloneDeep } from 'lodash'
import resize from '@/components/Charts/mixins/resize'

export default {
  name: 'MaterialAnalysis',
  components: { Contextmenu },
  mixins: [resize],
  props: {
    data: {
      type: Object,
      default: () => {}
    },
    details: {
      type: Array,
      default: () => []
    },
    organization_id: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      listLoading: false,
      canAnalysis: false,
      activeName: 'first',
      formdata: {
        // warehouse_no: ['054']
      },
      blankDetail: [],
      finalDetail: [],
      materialDetail: [],
      packingDetail: [],
      warehouseList: [],
      activeTableRow: {},
      dateList: [],
      dialogChartVisible: false,
      linelist1_x: [],
      linelist1_y: [],
      linename1: '',
      chart: null
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    parseTime, amountFormat,
    getInfo() {
      // 仓库
      GetWarehouseList({ outsource_flag: 1, org_id: this.organization_id, is_defective_goods: 0, no_name_like: '实验室' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleExport() {
      const wb = XLSX.utils.table_to_book(document.querySelector(`#out-${this.activeName}`))
      const wbout = XLSX.write(wb, { bookType: 'xlsx', bookSST: true, type: 'array' })
      const newTime = new Date()
      const time = `${newTime.getFullYear()}${newTime.getMonth()}${newTime.getDate()}${newTime.getHours()}${newTime.getMinutes()}${newTime.getSeconds()}`
      try {
        FileSaver.saveAs(new Blob([wbout], { type: 'application/octet-stream' }), `单品销售预测_${time}.xlsx`)
      } catch (e) { if (typeof console !== 'undefined') console.log(e, wbout) }
      return wbout
    },
    // 分析
    handleAnalysis() {
      this.canAnalysis = true
      this.finalDetail = []
      const goods_nos = []
      // this.$set(this.formdata, 'is_process', this.data.is_process)
      // this.$set(this.formdata, 'warehouse_nos', this.formdata.warehouse_no ? this.formdata.warehouse_no.join() : '')
      // 如果没有选bom/需求数量为0不传给后端
      this.details.forEach((item, index) => {
        if (item.bill_type !== '产品' && item.analysis_num === 0) return
        debugger
        if (goods_nos.length > 0) {
          const sameSpecNoTemp = goods_nos.find(temp => temp.wdt_goods_nos === item.wdt_spec_no)
          if (sameSpecNoTemp && Object.keys(sameSpecNoTemp).length > 0) {
            sameSpecNoTemp['analysis_nums'] += item['analysis_num']
            sameSpecNoTemp['delivery_date'] = (item['delivery_date'].replace(/T/g, '') > sameSpecNoTemp['delivery_date'].replace(/T/g, '')) ? item['delivery_date'] : sameSpecNoTemp['delivery_date']
          } else {
            goods_nos.push({
              bill_type: item.bill_type,
              wdt_goods_no: item.wdt_spec_no,
              total_analysis_nums: item.analysis_num,
              goods_name: item.goods_name,
              delivery_date: item.delivery_date,
              unit_name: item.unit_name
            })
          }
        } else {
          goods_nos.push({
            bill_type: item.bill_type,
            wdt_goods_no: item.wdt_spec_no,
            total_analysis_nums: item.analysis_num,
            goods_name: item.goods_name,
            delivery_date: item.delivery_date,
            unit_name: item.unit_name
          })
        }
      })

      // if (goods_nos.length === 0) {
      //   return this.$message.error('请选择BOM或填写数量')
      // }
      // const arrSet = [...new Set(goods_nos)]
      this.$set(this.formdata, 'skus', goods_nos)

      this.listLoading = true

      PredictBySku(this.formdata.skus).then(response => {
        if (response.data.res_status_code === '0') {
          const { dateList, predictList = [] } = response.data.res_content
          this.dateList = dateList || []
          this.finalDetail = predictList || []
          this.$message({
            type: 'success',
            message: '分析成功'
          })
          this.listLoading = false
          this.canAnalysis = false
        } else {
          this.canAnalysis = false
          this.listLoading = false
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      }).catch((err) => {
        this.canAnalysis = false
        this.listLoading = false
        console.log('分析结果出错：', err)
      })
    },

    handleChart(i) {
      this.dialogChartVisible = true
      this.getLine()
    },

    getLine() {
      this.linename1 = ''
      this.linelist1_x = []
      this.linelist1_y = []
      const linequery = {}
      linequery.wdt_goods_no = this.activeTableRow['wdt_goods_no']
      GetTimeLineDataListByGoodsNo(linequery).then(response => {
        const { res_status_code, res_content } = response.data
        if (+res_status_code === 0) {
          this.$nextTick(() => {
            this.chart = echarts.init(document.getElementById('chart'))

            this.chart.showLoading({
              text: 'loading',
              color: '#c23531',
              textColor: '#000',
              maskColor: 'rgba(255, 255, 255, 0.2)',
              zlevel: 0
            })

            this.drawLine(res_content && res_content.data_List)
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    drawLine(data) {
      const { goods_name, wdt_goods_no } = this.activeTableRow
      const titleText = `${goods_name}【${wdt_goods_no}】销售预测图`
      const len = data.length
      const xAxisData = []
      const seriesData = []
      const y1 = []
      const y2 = []
      for (let i = 0; i < len; i++) {
        const temp = cloneDeep(data[i])
        const tempCp = cloneDeep(data[i])
        if (data[i].isPredictNum > 0) {
          temp.nums = '-'
        }
        y1.push(temp)
        if (i + 1 < len - 1 && data.find((ele, idx) => idx === i + 1).isPredictNum <= 0) {
          tempCp.nums = '-'
        }
        y2.push(tempCp)
        // const { date, isPredictNum, nums } = temp
        xAxisData.push(parseTime(data[i]['date'], '{y}-{m}-{d}'))
        console.log(
          y1.map(i => i.nums),
          'Final'
        )
        console.log(
          y2.map(i => i.nums),
          'Predict'
        )
      }
      seriesData.push({
        name: '销量',
        type: 'line',
        data: y1.map(i => i.nums),
        itemStyle: {
          normal: {
            lineStyle: {
              width: 1,
              type: 'solid', // 'dotted'虚线 'solid'实线
              color: 'rgba(18, 108, 234, 0.9)'
            }
          }
        }
      }, {
        name: '销量',
        type: 'line',
        data: y2.map(i => i.nums),
        itemStyle: {
          normal: {
            lineStyle: {
              width: 3,
              type: 'dotted', // 'dotted'虚线 'solid'实线
              color: 'rgba(11, 228, 138, 0.9)'
            }
          }
        }
      })
      this.chart.hideLoading()
      // 绘制图表
      this.chart.setOption({
        title: { text: titleText },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          },
          formatter: function(params) {
            console.log('params', params)
            let htmlStr = ''
            htmlStr += `<span style="padding: 12px; line-height: 25px;font-size: 14px;font-family: Roboto, Roboto-Regular;
                      font-weight: 400;text-align: left;color: #fff;">${params[0].data !== '-' ? '【历史】' : '【预测】'} ${params[0].axisValue} </span></br>`
            const valMap = {}
            for (let i = 0; i < params.length; i++) {
              const param = params[i]
              const seriesName = param.seriesName // 图例名称
              const nums = param.value // y轴值

              // 过滤无效值
              if (nums === '-') {
                continue
              }

              // 过滤重叠值
              if (valMap[seriesName] === nums) {
                continue
              }

              htmlStr += `<span style="padding: 12px; line-height: 25px;font-size: 14px;font-family: Roboto, Roboto-Regular;
                      font-weight: 400;text-align: left;color: #fff;" >
                         ${param.marker} ${seriesName}：${nums}
                      </span></br>`

              valMap[seriesName] = nums
            }
            return htmlStr
          },
          backgroundColor: 'rgba(50,50,50,0.7)'
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: {}
          }
        },
        legend: {
          top: '7%' // 与上方的距离 可百分比% 可像素px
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

    openMenu(row, column, event) {
      console.log('12344')
      console.log('this.$refs', this.$refs)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>

<style lang="scss" scoped>
.analysis{
  line-height: 28px;
  width: 100%;
  padding: 10px 0;
}
.table-wrapper{
  height: calc(50vh - 110px);
  overflow: scroll;
}
</style>
