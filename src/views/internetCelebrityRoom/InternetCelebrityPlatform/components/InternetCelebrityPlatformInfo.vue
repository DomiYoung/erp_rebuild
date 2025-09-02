<template>
  <div>
    <el-row :gutter="10">
      <el-col :span="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>基础信息</span>
          </div>
          <div class="container-wrapper">
            <el-form ref="formSend" :model="formdata" :rules="formRules" label-position="right" label-width="110px">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="对应红人:" prop="celebrity_name">
                    <span class="cp back_url_color" @click="handleView">{{ formdata.celebrity_name }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="平台昵称:" prop="nick_name">
                    {{ formdata.nick_name }}
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="红人平台ID:" prop="platform_id">
                    {{ formdata.platform_id }}
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="平台:" prop="platform_name">
                    {{ formdata.platform_name }}
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="主页链接:" prop="link_url">
                    <a :href="formdata.link_url" target="_blank" style="width: 100%;display: inline-block;word-break: break-all;">{{ formdata.link_url }}</a>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="粉丝数:" prop="fans_num">
                    <span v-if="formdata.fans_num<10000">{{ formdata.fans_num }}</span>
                    <span v-else>{{ amountFormat(formdata.fans_num/10000) }}w</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="可投粉丝数:" prop="actual_fans_num">
                    <span v-if="formdata.actual_fans_num<10000">{{ formdata.actual_fans_num }}</span>
                    <span v-else>{{ amountFormat(formdata.actual_fans_num/10000) }}w</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="对应阶级:" prop="level">
                    {{ formdata.level }}
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="创建人:" prop="create_user_name">
                    <span>{{ formdata.create_user_name }}</span>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="创建时间:" prop="level">
                    {{ parseTime(formdata.create_time) }}
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="更新人:" prop="update_user_name">
                    {{ formdata.update_user_name }}
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="更新时间:" prop="update_time">
                    {{ parseTime(formdata.update_time) }}
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>粉丝趋势图</span>
          </div>
          <div class="container-wrapper">
            <div>
              <el-date-picker
                v-trim
                v-model="listQuery.dateTime"
                :clearable="false"
                style="width: 250px;"
                type="daterange"
                unlink-panels
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd"
                @keyup.enter.native="getCelebrityPlatformFansTrend"/>
              <el-button icon="el-icon-search" class="filter-item" type="primary" @click="getCelebrityPlatformFansTrend"/>
            </div>
            <div id="chartbox" style="height: 250px;margin-top: 10px;"></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { CelebrityPlatformFansTrendChart } from '@/api/internetCelebrityRoom'
import { GetCelebrityPlatformInfo } from '@/api/internetCelebrityRoom/internetCelebrityPlatform'
import { parseTime, amountFormat } from '@/utils'
import echarts from 'echarts'
export default {
  name: 'InternetCelebrityPlatformInfo',
  props: {
    platform_id: {
      type: [String, Number],
      require: true
    }
  },
  data() {
    return {
      activeName: 'info',
      formdata: {},
      formRules: {},
      listQuery: {
        dateTime: []
      },
      chartData: [],
      xAxisData: [],
      seriesData: [],
      chartData1: [],
      seriesData1: []
    }
  },
  mounted() {

  },
  methods: {
    initDateTime() {
      const currentDate = new Date()
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth() - 3
      const day = currentDate.getDate()
      const threeMothAgoDate = new Date(year, month, day)
      this.$set(this.listQuery, 'dateTime', [parseTime(threeMothAgoDate, '{y}-{m}-{d}'), parseTime(currentDate, '{y}-{m}-{d}')])
    },
    initListQuery() {
      if (this.listQuery.dateTime) {
        this.$set(this.listQuery, 'beginDate', this.listQuery.dateTime[0])
        this.$set(this.listQuery, 'endDate', this.listQuery.dateTime[1])
      } else {
        this.$set(this.listQuery, 'beginDate', '')
        this.$set(this.listQuery, 'endDate', '')
      }
    },
    getDetail() {
      this.initDateTime()
      this.getCelebrityPlatformInfo()
      this.getCelebrityPlatformFansTrend()
    },
    // 获取info
    getCelebrityPlatformInfo() {
      GetCelebrityPlatformInfo({ id: this.platform_id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取粉丝趋势
    getCelebrityPlatformFansTrend() {
      this.initListQuery()
      CelebrityPlatformFansTrendChart({ id: this.platform_id, ...this.listQuery }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.chartData = res.data.res_content.Fans // 粉丝数
          this.chartData1 = res.data.res_content.ActualFans // 可投粉丝数
          this.xAxisData = []
          this.seriesData = []
          this.seriesData1 = []
          this.chartData.forEach(item => {
            this.xAxisData.push(this.parseTime(item.date, '{m}-{d}'))
            this.seriesData.push(item.fans_num)
          })
          this.chartData1.forEach(item => {
            this.seriesData1.push(item.fans_num)
          })
          console.log(this.xAxisData)
          this.initChart()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 生成折线图
    initChart() {
      var myChart = echarts.init(document.getElementById('chartbox'))
      // 指定图表的配置项和数据
      var option = {
        xAxis: {
          type: 'category',
          data: this.xAxisData
        },
        grid: {
          top: '8%',
          left: '0',
          right: '0',
          bottom: '1%',
          containLabel: true
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: {
              backgroundColor: '#6a7985'
            }
          }
          // formatter: "{a} <br/>{b} : {c}"
        },
        dataZoom: [
          {
            type: 'slider', // slider表示有滑动块的，inside表示内置的
            show: true,
            xAxisIndex: [0],
            start: 10,
            end: 90
          }
        ],
        // lineStyle: { color: 'rgba(132,164,225,0.8)' }, // 折线颜色
        yAxis: {
          type: 'value',
          // min(value) {
          //   return value.min
          // },
          axisLabel: {
            formatter(value) {
              var texts = []
              texts.push(`${value / 10000}w`)
              return texts
            }
          }
        },
        legend: {
          data: ['粉丝数', '可投粉丝数']
        },
        series: [{
          name: '粉丝数',
          data: this.seriesData,
          type: 'line',
          smooth: true // 平滑
        },
        {
          name: '可投粉丝数',
          data: this.seriesData1,
          type: 'line',
          smooth: true // 平滑
        }]
      }
      // 使用刚刚指定的配置项和数据项显示图表
      myChart.setOption(option)
    },
    // 对应红人详情
    handleView() {
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: this.formdata.celebrity_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'internetCelebrityLibrary'
        }
      })
    },
    parseTime,
    amountFormat
  }
}
</script>

<style lang="scss" scoped>
/deep/.el-card__header {
  padding: 10px 20px;
}
.container-wrapper {
  width: 100%;
  height: 300px;
  overflow: scroll;
}
/deep/.el-form-item--mini .el-form-item__content {
    line-height: 28px;
  }
</style>
