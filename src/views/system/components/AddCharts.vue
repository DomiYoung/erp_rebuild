<template>
  <!-- 新增图表 -->
  <div>
    <el-dialog
      :title="chartType == 0 ? '新增图表' : '编辑图表'"
      :close-on-click-modal="false"
      :visible.sync="dialogFormVisible"
      :append-to-body="true"
      width="50%"
      top="1vh"
    >
      <el-form
        ref="chartForm"
        :model="formdata"
        label-position="left"
      >
        <el-form-item
          :rules="[
            {
              required: true,
              message: '图表名称类型必填',
              trigger: 'change'
            }
          ]"
          label="图表名称类型"
          prop="chart_name"
          label-width="110px">
          <el-input
            v-trim
            v-model="formdata.chart_name"
            clearable
            placeholder="图表名称类型"
          />
        </el-form-item>
        <el-form-item
          :rules="[
            {
              required: true,
              message: '',
              trigger: 'change'
            }
          ]"
          label="选择图表类型"
          prop="chart_type"
          label-width="100%"
          class="ml0"
        >
          <el-row :gutter="10" class="chart-p">
            <el-col v-for="item in chartList" :span="4" :key="item.id">
              <div class="chart-item" @click="chooseChart(item.id, item.type)">
                <el-image
                  :src="BASE_CDN_API + item.url"
                  fit="contain"
                />
                <el-radio
                  v-trim
                  v-model="formdata.chart_type"
                  :label="item.type"
                  style="display:none"
                />
                <i
                  v-if="item.type == formdata.chart_type"
                  class="el-icon-circle-check check"
                ></i>
              </div>
            </el-col>
          </el-row>
        </el-form-item>
        <!-- 折线图/柱状图/多y轴 -->
        <div
          v-for="(item, index) in formdata.viewchart_param_list"
          :key="item.axis_type"
          class="ib"
        >
          <el-form-item
            :label="item.label"
            :label-width="item.axis_type != 'countlimit_value' ? '50px' : '0px'"
            :rules="
              item.axis_type != 'countlimit_value' &&
                item.axis_type != 'countlimit_type'
                ? [
                  {
                    required: true,
                    message: '',
                    trigger: 'change'
                  }
                ]
                : [{ required: false }]
            "
          >
            <el-select
              v-trim
              v-if="
                item.axis_type != 'countlimit_type' &&
                  item.axis_type != 'countlimit_value'
              "
              v-model="formdata.viewchart_param_list[index].param_name"
              :placeholder="`${item.label}字段`"
              style="width:130px"
              size="mini"
              filterable
              clearable
              @change="currOperatorChange($event, item)"
            >
              <el-option
                v-for="v in paramList"
                :key="v"
                :label="v"
                :value="v"
              />
            </el-select>
            <el-select
              v-trim
              v-if="item.axis_type == 'countlimit_type'"
              v-model="formdata.viewchart_param_list[index].param_name"
              size="mini"
              style="width:120px"
              filterable
              clearable
              placeholder="范围"
              @change="currOperatorChange($event, item)"
            >
              <el-option
                v-for="item in countlimitTypeList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <el-input
              v-trim
              v-if="item.axis_type == 'countlimit_value'"
              v-model="formdata.viewchart_param_list[index].param_name"
              type="number"
              min="0"
              style="width:100px"
              clearable
              placeholder="条数"
              @change="currOperatorChange($event, item)"
            />
          </el-form-item>
        </div>

        <el-row v-if="formdata.chart_type == 'multiple_y'" class="mg_bom_10">
          <el-col>
            <el-button
              v-waves
              style="float:left"
              type="success"
              size="small"
              round
              @click="addData"
            >+ 新增Y轴</el-button
            >
          </el-col>
        </el-row>
        <el-row v-if="formdata.chart_type == 'multiple_y'" class="mg_bom_10">
          <el-col>
            <el-table
              v-loading="dataLoading"
              ref="yTable"
              key="2"
              :data="formdata.yAxisList || []"
              border
              fit
              stripe
              highlight-current-row
              style="width: 100%;"
              row-key="id"
              height="15vh"
            >
              <el-table-column
                label="操作"
                prop="field_code"
                align="center"
                width="50px"
              >
                <template slot-scope="scope">
                  <i
                    class="el-icon-delete ico pointer"
                    style="color:#b74747"
                    @click="delData(scope.$index)"
                  ></i>
                </template>
              </el-table-column>
              <!-- 字段 -->
              <el-table-column label="字段">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="
                      `yAxisList[${scope.$index}].field`
                    "
                    :rules="[
                      {
                        required: true,
                        message: '',
                        trigger: 'change'
                      }
                    ]"
                  >
                    <el-select
                      v-trim
                      v-model="scope.row.field"
                      placeholder="字段"
                      clearable
                      filterable
                      class="w100">
                      <el-option
                        v-for="v in paramList"
                        :key="v"
                        :label="v"
                        :value="v"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
              <!-- y轴位置 -->
              <el-table-column label="y轴位置">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="
                      `yAxisList[${scope.$index}].y_axis_position`
                    "
                    :rules="[
                      {
                        required: true,
                        message: '',
                        trigger: 'change'
                      }
                    ]"
                  >
                    <el-select
                      v-trim
                      v-model="scope.row.y_axis_position"
                      placeholder="请选择y轴位置"
                      filterable
                      clearable
                      class="w100"
                    >
                      <el-option
                        v-for="item in yAxisPosition"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
              <!-- 展示方式 -->
              <el-table-column label="展示方式">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="`yAxisList[${scope.$index}].display_mode`"
                    :rules="[
                      {
                        required: true,
                        message: '',
                        trigger: 'change'
                      }
                    ]"
                  >
                    <el-select
                      v-trim
                      v-model="scope.row.display_mode"
                      placeholder="请选择展示方式"
                      filterable
                      clearable
                      class="w100"
                    >
                      <el-option
                        v-for="item in displayMode"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
        <el-row>
          <el-col>
            <el-button
              :loading="loading"
              round
              type="success"
              icon="el-icon-refresh"
              @click="hanldePreview"
            >预览</el-button
            >
          </el-col>
        </el-row>
        <el-row v-loading="loading" class="mt10">
          <el-col>
            <div id="main" class="chart-container"></div>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import echarts from 'echarts'
import { deepClone, parseTime } from '@/utils/index'
import {
  GetViewChartByParam,
  GetViewChartDataByChartID
} from '@/api/system'
export default {
  name: 'AddCharts',
  directives: { waves },
  props: {
    searchId: {
      type: [Number, String]
    },
    chartType: {
      type: [Number]
    },
    chartObj: {
      type: Object
    },
    paramList: {
      type: [Array]
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      dialogFormVisible: false,
      formdata: {
        viewchart_param_list: [
          { axis_type: 'x_axis', param_name: '', param_code: '', label: 'X轴' },
          { axis_type: 'y_axis', param_name: '', param_code: '', label: 'Y轴' },
          {
            axis_type: 'groupby',
            param_name: '',
            param_code: '',
            label: '分组'
          },
          {
            axis_type: 'countlimit_type',
            param_name: '',
            param_code: '',
            label: '范围'
          },
          {
            axis_type: 'countlimit_value',
            param_name: '',
            param_code: '',
            label: ''
          }
        ],
        search_id: null,
        chart_type: 'line_chart',
        chart_name: '',
        yAxisList: []
      },
      viewchart_param_list: [
        { axis_type: 'x_axis', param_name: '', param_code: '', label: 'X轴' },
        { axis_type: 'y_axis', param_name: '', param_code: '', label: 'Y轴' },
        {
          axis_type: 'groupby',
          param_name: '',
          param_code: '',
          label: '分组'
        },
        {
          axis_type: 'countlimit_type',
          param_name: '',
          param_code: '',
          label: '范围'
        },
        {
          axis_type: 'countlimit_value',
          param_name: '',
          param_code: '',
          label: ''
        }
      ],
      viewchart_param_list2: [
        {
          axis_type: 'tag_type',
          param_name: '',
          param_code: '',
          label: '标签'
        },
        {
          axis_type: 'groupby',
          param_name: '',
          param_code: '',
          label: '值'
        },
        {
          axis_type: 'countlimit_type',
          param_name: '',
          param_code: '',
          label: '范围'
        },
        {
          axis_type: 'countlimit_value',
          param_name: '',
          param_code: '',
          label: ''
        }
      ],
      rules: {
        chart_type: [
          { required: true, message: '请选择图表类型', trigger: 'change' }
        ],
        chart_name: [
          {
            required: true,
            message: '请输入图表名称',
            trigger: ['change', 'blur']
          }
        ]
      },
      option: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
            label: {
              show: true
            }
          }
        },
        toolbox: {
          show: true,
          feature: {
            mark: { show: true },
            dataView: { show: true, readOnly: false },
            magicType: { show: true, type: ['line', 'bar'] },
            restore: { show: true },
            saveAsImage: { show: true }
          }
        },
        legend: {
          data: [],
          type: 'scroll',
          width: '60%'
        },
        grid: {
          top: '12%',
          left: '1%',
          right: '10%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: []
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        dataZoom: [
          {
            show: true,
            start: 0,
            end: 100
          },
          {
            type: 'inside',
            start: 0,
            end: 100
          },
          {
            show: true,
            yAxisIndex: 0,
            filterMode: 'empty',
            width: 30,
            height: '80%',
            showDataShadow: false,
            left: '93%'
          }
        ],
        series: []
      },
      option1: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
            label: {
              show: true
            }
          }
        },
        toolbox: {
          show: true,
          feature: {
            mark: { show: true },
            dataView: { show: true, readOnly: false },
            magicType: { show: true, type: ['line', 'bar'] },
            restore: { show: true },
            saveAsImage: { show: true }
          }
        },
        legend: {
          data: []
        },
        grid: {
          top: '12%',
          left: '1%',
          right: '10%',
          containLabel: true
        },
        xAxis: [],
        dataZoom: [
          {
            show: true,
            start: 0,
            end: 100
          },
          {
            type: 'inside',
            start: 0,
            end: 100
          },
          {
            show: true,
            yAxisIndex: 0,
            filterMode: 'empty',
            width: 30,
            height: '80%',
            showDataShadow: false,
            left: '93%'
          }
        ]
      },
      option2: {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          left: 'left'
        },
        series: [
          {
            type: 'pie',
            radius: '50%',
            data: [],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      },
      option3: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          }
        },
        grid: {
          right: '20%'
        },
        toolbox: {
          feature: {
            dataView: { show: true, readOnly: false },
            restore: { show: true },
            saveAsImage: { show: true }
          }
        },
        legend: {
          data: [],
          type: 'scroll',
          width: '60%'
        },
        xAxis: [
          {
            type: 'category',
            axisTick: {
              alignWithLabel: true
            },
            axisLabel: {
              interval: 0,
              rotate: 20 // 角度顺时针计算的
            },
            data: []
          }
        ],
        yAxis: [{
          type: 'value',
          name: '蒸发量',
          position: 'right',
          axisLine: {
            show: true
          }
        }],
        series: [{
          name: '蒸发量',
          type: 'bar',
          data: [2.0, 4.9, 7.0, 23.2, 25.6, 76.7, 135.6, 162.2, 32.6, 20.0, 6.4, 3.3]
        }]
      },
      multiple_yAxis: [],
      multiple_series: [],
      chartList: [
        {
          id: 1,
          url:
            '/erpapi/Uploads/20210607/linechart_730d5a12-bddb-4f2e-acd2-9cf85af81535.png',
          type: 'line_chart'
        },
        {
          id: 2,
          url:
            '/erpapi/Uploads/20210607/barchart_7faaf89a-dec6-4707-824c-42ec5dcde785.png',
          type: 'bar_chart'
        },
        {
          id: 3,
          url:
            '/erpapi/Uploads/20210607/piechart_79c1bec8-5dce-4af2-80c4-1aa49efd46c0.png',
          type: 'pie_chart'
        },
        {
          id: 4,
          url:
            '/erpapi/Uploads/20210922/echarts5_6840728c-dc57-4407-888a-493578360244.png',
          type: 'multiple_y'
        }
      ],
      loading: false,
      countlimitTypeList: [
        { label: '默认不处理', value: 'default' },
        { label: '最大', value: 'des' },
        { label: '最小', value: 'asc' }
      ],
      dataLoading: false,
      yAxisPosition: [
        {
          name: '左',
          value: 'left'
        },
        {
          name: '右',
          value: 'right'
        }
      ],
      displayMode: [
        {
          name: '柱状',
          value: 'bar'
        },
        {
          name: '折线',
          value: 'line'
        }
      ]
    }
  },
  mounted() {},
  methods: {
    deepClone,
    handleDiaShow() {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.getInfo()
        if (this.chartType == 0) {
          this.$refs['chartForm'].resetFields()
          this.$set(this.formdata, 'search_id', this.searchId)
          this.formdata.chart_type = 'line_chart'
          this.formdata.id = 0
          this.formdata.chart_name = ''
          this.formdata.viewchart_param_list = deepClone(
            this.viewchart_param_list
          )
          this.formdata.yAxisList = []
          this.$nextTick(() => {
            this.initChart(0)
          })
        } else if (this.chartType == 1) {
          if (this.chartObj && !this.chartObj.id) {
            this.formdata = deepClone(this.chartObj)
            this.getPreviewData()
          } else if (this.chartObj && this.chartObj.id) {
            GetViewChartDataByChartID({ chart_id: this.chartObj.id }).then(
              response => {
                if (response.data.res_status_code == 0) {
                  this.formdata = deepClone(response.data.res_content)
                  this.formdata.viewchart_param_list.forEach((item, index) => {
                    if (this.formdata.chart_type != 'pie_chart') {
                      if (this.formdata.chart_type == 'multiple_y') {
                        this.formdata.viewchart_param_list = this.formdata.viewchart_param_list.filter(item => item.axis_type != 'y_axis')
                      }
                      const obj = this.viewchart_param_list.find(o => item.axis_type == o.axis_type)
                      item.label = obj.label
                    } else {
                      const obj = this.viewchart_param_list2.find(o => item.axis_type == o.axis_type)
                      item.label = obj.label
                    }
                  })
                  if (this.formdata.viewchart_param_list.length <= 3) {
                    this.formdata.viewchart_param_list.push(
                      {
                        axis_type: 'countlimit_type',
                        param_name: '',
                        param_code: '',
                        label: '范围'
                      },
                      {
                        axis_type: 'countlimit_value',
                        param_name: '',
                        param_code: '',
                        label: ''
                      }
                    )
                  }
                  this.getPreviewData()
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              }
            )
          }
        }
      })
    },
    getInfo() {},
    initChart(type) {
      // type为0 弹窗刚打开初始化无数据，为1预览
      // 基于准备好的dom，初始化echarts实例
      const myChart = echarts.init(document.getElementById('main'))
      // 指定图表的配置项和数据
      let option
      if (type == 0) {
        option = {}
      } else if (this.formdata.chart_type == 'line_chart') {
        option = this.option
      } else if (this.formdata.chart_type == 'bar_chart') {
        option = this.option1
      } else if (this.formdata.chart_type == 'pie_chart') {
        option = this.option2
      } else if (this.formdata.chart_type == 'multiple_y') {
        option = this.option3
      } else {
        option = {}
      }
      // 使用刚指定的配置项和数据显示图表。
      myChart.setOption(option, true)
    },
    chooseChart(id, type) {
      this.formdata.chart_type = type
      if (type != 'pie_chart') {
        this.formdata.viewchart_param_list = deepClone(this.viewchart_param_list)
        if (type == 'multiple_y') {
          this.formdata.viewchart_param_list = this.formdata.viewchart_param_list.filter(item => item.axis_type != 'y_axis')
          !this.formdata.yAxisList.length && this.addData()
        }
      } else {
        this.formdata.viewchart_param_list = this.viewchart_param_list2
      }
    },
    check() {
      const flag = this.formdata.viewchart_param_list.every(item => {
        if (
          item.axis_type != 'countlimit_type' &&
          item.axis_type != 'countlimit_value'
        ) {
          if (!item.param_name) {
            this.$message.warning('请选择字段')
            return item.param_name
          } else {
            return true
          }
        } else {
          return true
        }
      })
      return flag
    },
    // 预览
    hanldePreview() {
      this.$refs['chartForm'].validate(async valid => {
        if (valid) {
          if (this.check()) {
            this.getPreviewData()
          }
        }
      })
    },
    getPreviewData() {
      const queryInfo = deepClone(this.formdata)
      this.loading = true
      GetViewChartByParam(queryInfo).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          // 折线图
          if (queryInfo.chart_type == 'line_chart') {
            this.option = Object.assign(this.option, response.data.res_content)
            this.option.legend.type = 'scroll'
            this.option.legend.width = '60%'
            this.option.xAxis.axisLabel = {
              interval: 0,
              rotate: 20 // 角度顺时针计算的
            }
          }
          // 柱状图
          if (queryInfo.chart_type == 'bar_chart') {
            this.option1 = Object.assign(
              this.option1,
              response.data.res_content
            )
            this.option1.legend.type = 'scroll'
            this.option1.legend.width = '60%'
            this.option1.xAxis.axisLabel = {
              interval: 0,
              rotate: 20 // 角度顺时针计算的
            }
          }
          // 饼图
          if (
            queryInfo.chart_type == 'pie_chart' ||
            response.data.res_content.type == 'pie'
          ) {
            this.option2.series[0].data = deepClone(
              response.data.res_content.pie_data
            )
          }
          // 多Y轴
          if (queryInfo.chart_type == 'multiple_y') {
            const res = response.data.res_content
            let left = 0
            let right = 0
            res.multiple_yAxis.forEach(item => {
              this.$set(item, 'type', 'value')
              this.$set(item, 'axisLine', { show: true })
              if (item.position == 'left') left++
              if (item.position == 'right') right++
            })
            if (right > 1) {
              right = right * 5
            } else if (right <= 1) {
              right = 5
            }
            this.multiple_yAxis = deepClone(res.multiple_yAxis)
            this.multiple_series = deepClone(res.series)
            this.$set(this.option3, 'yAxis', this.multiple_yAxis)
            this.$set(this.option3, 'series', this.multiple_series)
            this.$set(this.option3.xAxis[0], 'data', res.xAxis.data)
            this.$set(this.option3, 'grid', {
              left: (left * 5) + '%',
              right: right + '%'
            })
            this.option3.legend = Object.assign(this.option3.legend, res.legend)
          }
          this.$nextTick(() => {
            this.initChart(1)
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    currOperatorChange(e, obj) {
      this.formdata.viewchart_param_list.forEach(item => {
        if (item.axis_type == obj.axis_type) {
          this.$nextTick(() => {
            this.$set(item, 'param_code', e)
            this.$set(item, 'param_name', e)
          })
        }
        if (obj.axis_type == 'countlimit_type' && e == '') {
          if (item.axis_type == 'countlimit_value') {
            this.$set(item, 'param_name', '')
            this.$set(item, 'param_code', '')
          }
        }
      })
    },
    submitApply() {
      this.$refs['chartForm'].validate(valid => {
        if (valid) {
          if (this.check()) {
            this.$emit('handleSuccess', this.formdata)
            this.dialogFormVisible = false
          }
        }
      })
    },
    addData() {
      if (!this.formdata.yAxisList) this.formdata.yAxisList = []
      this.formdata.yAxisList.push({
        field: '',
        y_axis_position: '',
        display_mode: ''
      })
    },
    delData(index) {
      // 删除参数
      this.formdata.yAxisList.length > 1 && this.formdata.yAxisList.splice(index, 1)
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/ .el-form-item--mini .el-form-item__label {
  line-height: 28px;
}
/deep/ .ml0 .el-form-item__content {
  margin-left: 0 !important;
}
.chart-container {
  width: 100%;
  height: 400px;
  padding: 10px;
  border: 2px solid #ebecf2;
  overflow: hidden;
  overflow-x: auto;
}
.chart-item {
  border: 1px solid #d0d0d0;
  position: relative;
  width: 100%;
  .check {
    font-size: 32px;
    color: #67c23a;
    position: absolute;
    right: 0;
    bottom: 0;
    transition: all 0.2s linear;
  }
}
.mt10 {
  margin-top: 10px;
}
.ib {
  display: inline-block;
  margin-right: 10px;
}
/deep/ {
  /*在谷歌下移除input[number]的上下箭头*/
  input[type="number"]::-webkit-outer-spin-button,
  input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none !important;
    margin: 0;
  }
  /*在firefox下移除input[number]的上下箭头*/
  input[type="number"] {
    -moz-appearance: textfield;
  }
}
/deep/ .el-image img{
  height: 65px;
}
/deep/ .el-dialog__body{
 padding: 0 20px;
  max-height: 780px;
  overflow: auto;
  overflow-y: auto;
 .el-table .el-form-item--mini.el-form-item{
   margin-bottom: 0;
 }
}

</style>
