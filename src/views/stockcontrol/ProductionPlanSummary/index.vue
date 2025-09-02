<template>
  <div>
    <!-- 生产计划 -->
    <div class="app-container">
      <div class="filter-container flex-container">
        <div>
          <el-select
            v-model.trim="providerArr"
            clearable
            filterable
            collapse-tags
            multiple
            placeholder="委外供应商"
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in providerList" :key="item.provider_id" :label="item.provider_name" :value="item.provider_id"/>
          </el-select>
          <el-input
            v-model="listQuery.process_no"
            placeholder="生产单号"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.wdt_spec_no"
            placeholder="产品编号"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.goods_name"
            placeholder="产品名称"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-model="dateArr"
            :clearable="false"
            value-format="yyyy-MM-dd"
            style="width: 250px;vertical-align: middle;margin-bottom: 10px;"
            type="daterange"
            range-separator="—"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            @keyup.enter.native="handleFilter"
            @change="changeTime"
          />
          <el-button
            v-waves
            :loading="!showTable"
            type="primary"
            icon="el-icon-search"
            class="filter-item primary-btn hasIcon-btn"
            @click="handleFilter"/>
        </div>
        <span>
          <el-button v-waves :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" round class="filter-item" @click.native="handleExportExcel">导出</el-button>
        </span>
      </div>
      <div v-loading="!showTable" :style="{height:windowHeight + 'px'}" class="loading-div">
        <el-table
          v-loading="listTableLoading"
          v-if="showTable"
          ref="table"
          :header-cell-class-name="headerColumnClass"
          :cell-class-name="cellColumnClass"
          :key="1"
          :data="list"
          :height="tableHeight"
          :summary-method="summaryMethod"
          show-summary
          class="tableStyle3"
          border
          fit
          stripe
          highlight-current-row
          style="width:99%;"
        >
          <el-table-column sortable label="产品编号" align="center" width="100" prop="wdt_spec_no" fixed/>
          <el-table-column label="产品名称" align="left" width="230" prop="goods_name" fixed show-overflow-tooltip/>
          <el-table-column label="委外供应商" sortable align="left" width="110" prop="provider_name" show-overflow-tooltip fixed/>
          <el-table-column label="生产单号" prop="process_nos" align="left" width="120" fixed>
            <template slot-scope="scope">
              <el-popover :width="filterBoolObj(scope.row.process_nos).length>1?'220':'135'" placement="left" trigger="hover">
                <el-row :gutter="8">
                  <el-col
                    v-for="(temp,index) in filterBoolObj(scope.row.process_nos)"
                    :key="index"
                    :span="scope.row.process_nos&&filterBoolObj(scope.row.process_nos).length>4?12:24">
                    {{ temp }}
                  </el-col>
                </el-row>
                <span
                  v-show="filterBoolObj(scope.row.process_nos)&&filterBoolObj(scope.row.process_nos).length>1"
                  slot="reference"
                  :class="['primarycolor', 'cp']">
                  ({{ filterBoolObj(scope.row.process_nos).length }}){{ filterBoolObj(scope.row.process_nos)[0] }}</span>
              </el-popover>
              <span
                v-show="scope.row.process_nos&&filterBoolObj(scope.row.process_nos).length==1"
                class="primarycolor cp">{{ filterBoolObj(scope.row.process_nos)[0] }}</span>
            </template>
          </el-table-column>
          <el-table-column :formatter="numberFormatter" label="未交订单" align="right" prop="un_instock_num" width="70" fixed/>
          <el-table-column :formatter="numberFormatter" label="未来已排产" align="right" prop="coming_plan_num" width="90" fixed/>

          <!-- v-if 和 v-for 循环结合使用，源码里v-for 的优先级大于 v-if ；必须分开写，先让 v-if 执行判断，否则非常浪费性能开销 -->
          <template v-for="(item, index) in headerData">
            <el-table-column :key="`date_${index}`" :prop="item.key_str" align="right" min-width="130">
              <template slot="header" slot-scope="{ row }">
                <span>{{ item.date }}({{ item.title }})</span>
              </template>
              <template slot-scope="{ row }">
                <div class="content-row text-align-right pading-first">
                  <span class="label">排产:</span>
                  <span v-if="row[`${item.key_str}`].num !== null" class="content bold-14px">
                    {{ number_format((row[`${item.key_str}`].num),0) }}
                  </span>
                  <span v-else class="content">
                    -
                  </span>
                </div>
                <div class="content-row text-align-right pading-seconed">
                  <span class="label">达成:</span>
                  <span class="content slot_content">
                    <content-template
                      :row="row"
                      :item="item"
                      field="achieved_num"
                      @input="handleInput"
                    />
                  </span>
                </div>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <pagination
          v-show="total>0 && showTable"
          :total="total"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          @pagination="getList"/>
      </div>
    </div>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import {
  GetOutProvider
} from '@/api/baseInfo'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { parseTime, number_format } from '@/utils/index'
import {
  SaveMapleProcessPlanAchieved,
  GetMapleProcessPlanCapacitySumList,
  ExportMapleProcessPlanCapacitySumList
} from '@/api/stockControl/productionPlanList'
import waves from '@/directive/waves' // Waves directive
import ContentTemplate from '@/views/stockcontrol/components/ContentTemplate.vue'
export default {
  name: 'ProductionPlanSummary',
  components: {
    // 组件的引用
    CommonTable,
    Pagination,
    ContentTemplate
  },
  directives: {
    waves
  },

  props: {
    // 父辈向子辈传参
  },

  data() {
    const oneWeekInMillis = 7 * 24 * 60 * 60 * 1000 // 一周的毫秒数
    const nowInMillis = new Date().getTime()
    return {
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      listQuery: {
        page_size: 50,
        process_no: '',
        page_no: 1,
        process_plan_type: 0
      },
      providerArr: [],
      list: [],
      total: 0,
      listTableLoading: false,
      loading: false,
      showTable: false,
      headerData: [],
      providerList: [],
      dateArr: [parseTime(new Date(nowInMillis - oneWeekInMillis), '{y}-{m}-{d}'), // 当前时间减去一周
        parseTime(new Date(nowInMillis + oneWeekInMillis), '{y}-{m}-{d}')], // 当前时间加上一周,
      tableHeight: 0, // 初始高度
      exportExcelFlag: false // 导出excel事件
    }
  },

  computed: {},

  created() {},

  async mounted() {
    // 页面进入时加载内容时干些事情
    const { process_no, wdt_spec_no } = this.$route.query
    if (wdt_spec_no) {
      this.listQuery.wdt_spec_no = wdt_spec_no
      this.listQuery.process_no = process_no
    }
    await this.handleFilter()
    this.getInfo()

    this.$nextTick(() => {
      this.showTable && this.resizeTable()
    })
    // 监听窗口调整大小事件
    this.showTable && window.addEventListener('resize', this.resizeTable)
  },

  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  activated() {
    // 解决 切换菜单栏fixed表头渲染不同步问题
    this.$refs.table && this.$refs.table.doLayout()
  },

  methods: {
    // 方法
    parseTime,
    number_format,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      this.tableHeight = window.innerHeight - offsetTop - 65
    },

    filterBoolObj(obj) {
      // 字符串用逗号分隔
      return obj ? obj.indexOf(',') > 0 ? obj.split(',') : [obj] : []
    },

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    async handleFilter() {
      this.showTable = false
      this.listQuery.page_no = 1
      await this.getList()
    },

    /**
     * @description:触发时间
     * @return {*}
     */
    async changeTime() {
      this.showTable = false
      await this.handleFilter()
    },

    /**
     * @description: 格式化参数
     * @return {*}
     */
    updateListQuery() {
      this.listQuery.provider_id = this.providerArr.length > 0 ? this.providerArr.join(',') : ''
      const [startDate, endDate] = this.dateArr
      this.listQuery.start_date = startDate
      this.listQuery.end_date = endDate
    },

    async getList() {
      this.updateListQuery()
      await GetMapleProcessPlanCapacitySumList(this.listQuery).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.pageList.data_list
          this.list = this.handleTransformList(list) // 格式化数据格式
          this.total = res.data.res_content.pageList.total_count
          this.headerData = res.data.res_content.titleList
          this.$nextTick(() => {
            this.$refs.table && this.$refs.table.doLayout()
          })
        } else {
          this.$message.error(res.data.res_message)
        }
      })

        .finally(() => {
          this.showTable = true
        })
    },

    /**
       * @description: 查询客商
       * @return {*}
       */
    getInfo() {
      GetOutProvider({
        is_outsource: 1 // 委外
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.providerList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    /**
     * @description: 转换list
     * @return {*}
     */
    handleTransformList(list) {
      const result = list.map((item) => {
        const newObj = item.obj_list.reduce((acc, obj) => {
          acc[obj.key] = { num: obj.num, achieved_num: obj.achieved_num }
          return acc
        }, {})
        return { ...item, ...newObj }
      })
      return result
    },

    /**
     * @description: 鼠标失焦事件
     * @param {*} row
     * @return {*}
     */
    handleInput(data) {
      const { row, plan_num, plan_date, key } = data
      const params = {
        goods_no: row.oak_spec_no,
        provider_id: row.provider_id,
        achieved_date: plan_date,
        achieved_num: plan_num
      }
      SaveMapleProcessPlanAchieved(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(row[key], 'achieved_num', plan_num)
          this.$message({
            type: 'success',
            message: '操作成功'
          })
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(_ => {
      })
    },

    headerColumnClass({ columnIndex, row, rowIndex, column }) {
      let classes = 'headerstyle2' // 默认类
      if (rowIndex === 0 && columnIndex < 6) {
        return classes // 对于前6列，直接返回空样式
      }
      // 假设你的 headerData 是可访问的
      const adjustedIndex = rowIndex === 0 ? columnIndex - 6 : columnIndex
      const item = this.headerData[adjustedIndex]
      if (item && (item.title === '六' || item.title === '日')) {
        classes += ' red-background'
      }
      return classes
    },

    cellColumnClass({ rowIndex, columnIndex, row, column }) {
      if (columnIndex < 6) {
        return '' // 对于前6列，直接返回空样式
      }
      // 假设你的 headerData 是可访问的
      const adjustedIndex = columnIndex - 6
      const item = this.headerData[adjustedIndex]
      if (item && (item.title === '六' || item.title === '日')) {
        return 'red-background'
      }
      return ''
    },

    /**
     * @description: 格式化千分符
     * @param {*} row
     * @param {*} column
     * @param {*} cellValue
     * @param {*} index
     * @return {*}
     */
    numberFormatter(row, column, cellValue, index) {
    //  格式化千分符
      return number_format(cellValue, 0)
    },

    /**
     * @description: 合计列
     * @param {*} param
     * @return {*}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        // 第一列通常用于显示“合计”标签
        if (index === 0) {
          sums[index] = '达成率'
        } else {
          // 找到对应的 headerData 项
          const headerItem = this.headerData.find(item => item.key_str === column.property)
          // 将对应列的 rate 值添加到合计行
          sums[index] = headerItem ? number_format(headerItem.rate * 100, 4) + '%' : ''
        }
      })

      return sums
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    async handleExportExcel() {
      this.exportExcelFlag = true
      try {
        this.updateListQuery()
        const res = await ExportMapleProcessPlanCapacitySumList(this.listQuery)
        if (res.data.res_status_code && res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        }
      } catch (err) {
        console.log(err)
      } finally {
        this.exportExcelFlag = false
      }
    }

  }
}
</script>
<style scoped lang="scss">
::v-deep .filter-container {
  padding-bottom: 0px !important;
}

.flex-container{
  display: flex;
  justify-content:space-between
}
.loading-div {
  width: 100%;
  position: absolute;
}
.el-check{
  margin-top:10px;
}

/deep/ .red-background {
    background: rgba(249, 241, 222, 0.7) !important
}

/deep/ .red-background .cell {
  background: rgba(249, 241, 222, 0.7) !important
}

/deep/ .red-background .el-table__header .cell {
  background: rgba(249, 241, 222, 0.7) !important
}

.content-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.label {
    flex: 1;
    text-align: left;
}

.content {
    flex: 2;
}

.text-align-right{
  text-align: right;
}

/deep/ .tableStyle3 .el-input--mini .el-input__inner{
  height: 18px;
  text-align: right;
  padding: 0 1px;
 }

 .bold-14px {
    font-size: 14px;
    font-weight: bold;
}

/deep/ .slot_content{
//  -webkit-appearance: none;
    background-color: #FFFFFF;
    background-image: none;
    border-radius: 4px;
    height: 18px;
    // padding: 0 1px;
    border: 1px solid #DCDFE6;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    color: #606266;
    display: inline-block;
    font-size: inherit;
    outline: none;
    -webkit-transition: border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
    transition: border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
}

/deep/ .slot_content .hover-div{
  height: 18px;
}

.pading-first{
  margin-bottom: 3px;
  margin-top: 5px;
}

.pading-seconed{
   margin-top: 3px;
  margin-bottom: 5px;
}

::v-deep .tableStyle3 .el-table__body .el-table__cell{
  padding: 0px 0px !important;
}

::v-deep .el-table__body tr.current-row > td.red-background.el-table__cell {
   background: #B8cfce !important;
}

::v-deep .el-table__footer-wrapper{
    font-weight: bold;
}

</style>
