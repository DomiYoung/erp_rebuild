<template>
  <!-- 天气数据监控 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim v-model="listQuery.area"
            class="filter-item"
            style="width: 150px"
            placeholder="地域"
            filterable
            clearable
            multiple
            @keyup.enter.native="handleFilter"
          >
            <el-option v-for="item in areaArr" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
          <el-select
            v-trim v-model="listQuery.province"
            class="filter-item"
            style="width: 150px"
            placeholder="省份"
            filterable
            clearable
            multiple
            @keyup.enter.native="handleFilter"
          >
            <el-option v-for="item in provinceArr" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
          <el-select
            v-trim v-model="listQuery.city"
            class="filter-item"
            style="width: 150px"
            placeholder="城市"
            filterable
            clearable
            multiple
            @keyup.enter.native="handleFilter"
          >
            <el-option v-for="item in cityArr" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
          <el-date-picker v-trim v-model="listQuery.start_date" :picker-options="pickerOptionsStart" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;vertical-align: middle;" type="date" placeholder="开始时间" @keyup.enter.native="handleFilter" />
          <el-date-picker v-trim v-model="listQuery.stop_date" :picker-options="pickerOptionsStop" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;vertical-align: middle;" type="date" placeholder="结束时间" @keyup.enter.native="handleFilter" />
          <el-checkbox v-trim v-model="listQuery.show_capital" class="filter-item" >只显示省会</el-checkbox>
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">
          <div>
            <el-button :loading="listLoading" type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
            <el-dropdown split-button type="primary" class="filter-item ml_10">
              导出
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item size="mini" @click.native="handleExport(0)">导出当前页</el-dropdown-item>
                <el-dropdown-item size="mini" @click.native="handleExport(1)">导出最高气温页和最低气温页</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
          <el-button v-waves class="filter-item" @click="showColorTips">颜色提示</el-button>
        </div>
      </AdvancedSearch>
    </div>
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane v-for="item in tabList" :label="item.name" :name="item.value" :key="item.value">
        <WeatherData ref="WeatherData" :active-name="activeName" :color-list="colorList" :field_list="field_list" :list="list" :total="total" :list-loading="listLoading" @getList="getList" />
      </el-tab-pane>
    </el-tabs>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" :close-on-click-modal="false" title="颜色提示" width="40%">
      <el-table
        ref="table"
        :key="0"
        :data="colorList"
        :height="204"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column label="背景颜色" width="150" prop="background_color" align="center">
          <template slot-scope="scope">
            <div :style="`background:${scope.row.background_color};`" class="position-abs"></div>
          </template>
        </el-table-column>
        <el-table-column label="温度范围" prop="feel" align="center">
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.feel }}:</span>
              <span>{{ !scope.row.low_temperature&&scope.row.low_temperature!=0?'小于':scope.row.low_temperature+'℃ ~' }}</span>
              <span>{{ !scope.row.high_temperature&& scope.row.high_temperature!=0? '大于' :scope.row.high_temperature+'℃' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="衣服穿着" prop="clothes" align="center"/>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import waves from '@/directive/waves' // Waves directive
import WeatherData from './components/WeatherData'
import { parseTime, deepClone, exportBlob } from '@/utils/index'
import { GetWeather, GetPositionInfoAboutWeather, GetAllWeatherClothesTips, ExportWeather } from '@/api/cstore'
export default {
  name: 'WeatherDataMonitoring',
  directives: { waves },
  components: {
    // 组件的引用
    // 高级搜索
    AdvancedSearch,
    WeatherData,
    Pagination
  },
  data() {
    return {
      tableKey: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        start_date: parseTime(new Date(), '{y}-{m}-{d}'),
        stop_date: parseTime(new Date(), '{y}-{m}-{d}'),
        show_capital: true
      },
      pickerOptionsStart: {
        disabledDate: this.disabledStartDate
      },
      pickerOptionsStop: {
        disabledDate: this.disabledStopDate
      },
      // 表格数据
      list: [],
      listLoading: false,
      total: 0,
      field_list: [],
      exportLoading: false,
      areaArr: [],
      provinceArr: [],
      cityArr: [],
      tabList: [
        {
          name: '最高气温',
          value: 'high'
        },
        {
          name: '最低气温',
          value: 'low'
        }
      ],
      activeName: 'high',
      dialogTableVisible: false,
      colorList: []
    }
  },
  created() {
    // this.$set(this.listQuery, 'start_date', '2022-03-11')
    // this.$set(this.listQuery, 'stop_date', '2022-03-26')
    this.$set(this.listQuery, 'start_date', parseTime(new Date(), '{y}-{m}-{d}'))
    this.$set(this.listQuery, 'stop_date', this.getDay(14, this.listQuery.start_date))
    this.getColorList()
    this.getInfo()
    this.getList()
  },
  methods: {
    // 方法
    parseTime,
    deepClone,
    exportBlob,
    getDay(day, date) {
      var today = new Date(date)
      var targetday_milliseconds = today.getTime() + 1000 * 60 * 60 * 24 * day
      today.setTime(targetday_milliseconds)
      var tYear = today.getFullYear()
      var tMonth = today.getMonth()
      var tDate = today.getDate()
      tMonth = this.doHandleMonth(tMonth + 1)
      tDate = this.doHandleMonth(tDate)
      return tYear + '-' + tMonth + '-' + tDate
    },
    doHandleMonth(month) {
      var m = month
      if (month.toString().length == 1) {
        m = '0' + month
      }
      return m
    },
    // 时间跨度最长为30天
    disabledStartDate(time) {
      if (this.listQuery.stop_date) {
        const start_date = new Date(this.getDay(-30, this.listQuery.stop_date)).getTime()
        const stop_date = new Date(this.listQuery.stop_date).getTime()
        return time.getTime() < start_date - 8.64e7 || time.getTime() > stop_date
      }
    },
    // 时间跨度最长为30天
    disabledStopDate(time) {
      if (this.listQuery.start_date) {
        const start_date = new Date(this.listQuery.start_date).getTime()
        const stop_date = new Date(this.getDay(30, this.listQuery.start_date)).getTime()
        return time.getTime() < start_date - 8.64e7 || time.getTime() > stop_date
      }
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['listQuery'].resetFields()
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 请求地区，省，市下拉菜单的数据
    getInfo() {
      GetPositionInfoAboutWeather({ input: 'area' }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.areaArr = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetPositionInfoAboutWeather({ input: 'province' }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.provinceArr = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetPositionInfoAboutWeather({ input: 'city' }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.cityArr = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getColorList() {
      return new Promise((resolve) => {
        GetAllWeatherClothesTips().then((res) => {
          if (+res.data.res_status_code === 0) {
            this.colorList = res.data.res_content
            resolve(this.colorList)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    initListQuery() {
      const listQuery = Object.assign({}, this.listQuery)
      listQuery.area = this.listQuery.area && this.listQuery.area.join(',')
      listQuery.province = this.listQuery.province && this.listQuery.province.join(',')
      listQuery.city = this.listQuery.city && this.listQuery.city.join(',')
      return listQuery
    },
    // 列表查询
    getList(data = {}) {
      this.listLoading = true
      const listQuery = Object.assign({}, this.initListQuery(), data.tableListQuery)
      GetWeather(listQuery).then(async res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          let list = []
          list = res.data.res_content.data_list[0].data_list
          this.list = deepClone(list)
          this.field_list = []
          this.field_list = deepClone(res.data.res_content.data_list[0].head_list)
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    // 导出数据
    handleExport(type) {
      const current_show = type ? 3 : this.activeName == 'high' ? 1 : 2
      ExportWeather({
        ...this.initListQuery(),
        current_show: current_show
      }).then((res) => {
        this.exportBlob(res)
      })
    },
    showColorTips() {
      this.dialogTableVisible = true
    }
  }
}
</script>

<style lang='scss' scoped>
.position-abs {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
.filter-container .filter-item /deep/{
  .el-button-group > .el-button:not(:last-child){
    padding-bottom: 8px;
  }
  .el-button-group .el-button--primary:last-child{
    margin-left: 0px;
  }
}

</style>
