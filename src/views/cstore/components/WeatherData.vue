<template>
  <div>
    <div class="filter-container">
      <el-input
        v-trim v-model="low"
        type="number"
        placeholder="最低温度"
        class="filter-item"
        clearable
        filterable
        style="width: 150px"
      />
      <span class="separator">-</span>
      <el-input
        v-trim v-model="top"
        type="number"
        placeholder="最高温度"
        class="filter-item"
        clearable
        filterable
        style="width: 150px"
      />
    </div>

    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="listArr"
      :row-class-name="tableRowClassName"
      :header-cell-class-name="headerstyle"
      :cell-style="cellStyle"
      height="66vh"
      class="tableStyle2"
      fit
      border
      stripe
      highlight-current-row
      style="width: 100%;"
      @sort-change="handleSort">
      <div>
        <template v-for="(item,index) in field_list">
          <el-table-column v-if="index<3" :fixed="index<3" :label="item.value" :key="index" :sortable="false" :prop="item.key" align="left" min-width="80">
            <template slot-scope="scope">
              <div>{{ scope.row[item.key] }}</div>
            </template>
          </el-table-column>
          <!-- :sort-change="sortMethod" -->
          <el-table-column
            v-else
            :label="item.value"
            :key="index"
            :column-key="item.week"
            :prop="item.key"
            :render-header="renderHeader"
            sortable="custom"
            align="center"
            min-width="100">
            <template slot-scope="scope">
              <el-tooltip class="item" effect="dark" placement="bottom-start">
                <div slot="content">
                  <span>最高温度
                    <span v-if="scope.row[item.key]&&(scope.row[item.key].temperature_day||scope.row[item.key].temperature_day==0 )">
                      {{ scope.row[item.key].temperature_day }}℃
                    </span>
                    <span v-else>-</span>:
                    <span>{{ scope.row[item.key]&&scope.row[item.key]['high_tips'].clothes }}</span>
                  </span>
                  <br/>
                  <span>最低温度
                    <span v-if="scope.row[item.key]&&(scope.row[item.key].temperature_night||scope.row[item.key].temperature_night==0) ">
                      {{ scope.row[item.key].temperature_night }}℃
                    </span>
                    <span v-else>-</span>:
                    <span>{{ scope.row[item.key]&&scope.row[item.key]['low_tips'].clothes }}</span>
                    <span></span>
                  </span>
                </div>
                <div v-if="scope.row[item.key]" :style="scope.row[item.key][activeName+'_tips'].background_color?`background:${scope.row[item.key][activeName+'_tips'].background_color};`:''" class="position-abs">
                  <div v-if="activeName==='high'" :class="{flex_center_center:true,bold_max:(low&&!top&&scope.row[item.key].temperature_day>=low)||(top&&!low&&scope.row[item.key].temperature_day<=top)||(low&&top&&scope.row[item.key].temperature_day>=low&&scope.row[item.key].temperature_day<=top)}" style="height:100%">{{ +scope.row[item.key].temperature_day }}</div>
                  <div v-else :class="{flex_center_center:true,bold_max:(low&&!top&&scope.row[item.key].temperature_night>=low)||(top&&!low&&scope.row[item.key].temperature_night<=top)||(low&&top&&scope.row[item.key].temperature_night>=low&&scope.row[item.key].temperature_night<=top)}" style="height:100%">{{ +scope.row[item.key].temperature_night }}</div>
                </span>
              </div></el-tooltip>
            </template>
          </el-table-column>
        </template>
      </div>
    </el-table>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
  </div>
</template>

<script>
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { deepClone } from '@/utils/index'

export default {
  name: 'WeatherData',
  components: {
    // 组件的引用
    Pagination
  },
  props: {
    activeName: {
      type: [String],
      default: ''
    },
    field_list: {
      type: Array,
      default: () => []
    },
    list: {
      type: Array,
      default: () => []
    },
    total: {
      type: [String, Number],
      default: 0
    },
    listLoading: {
      type: Boolean,
      default: false
    },
    colorList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      tableKey: 0,
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      top: null,
      low: null,
      weekData: {
        0: '天',
        1: '一',
        2: '二',
        3: '三',
        4: '四',
        5: '五',
        6: '六'
      },
      listArr: []
    }
  },
  watch: {
    list: {
      handler(val) {
        if (val) {
          this.listArr = []
          this.$nextTick(() => {
            this.listArr = deepClone(val)
            this.$refs.table.doLayout()
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    deepClone,
    tableRowClassName(row, index) {
      // 给每条数据添加一个索引
      row.row.index = row.rowIndex
      row.row.onlyId = row.rowIndex
    },
    headerstyle({ row, column, rowIndex, columnIndex }) {
      if (columnIndex < 3 || (column.columnKey && (column.columnKey == 0 || column.columnKey == 6))) {
        return 'bgc-e6 headerstyle2'
      } else {
        return 'headerstyle2'
      }
    },
    // 设置单元格颜色
    cellStyle({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 0) {
        return 'background:#dce0f1!important;'
      }
    },
    // getList() {
    //   const data = {
    //     tableListQuery: this.listQuery
    //   }
    //   this.$emit('getList', data)
    // }

    // 自定义表格排序
    handleSort({ column, prop, order }) {
      const key = this.activeName == 'high' ? 'temperature_day' : 'temperature_night'
      // prop：排序的字段、order：升序（ascending）、降序（descending）、取消排序（null）
      const copyTableDate = deepClone(this.list) // 拷贝表格数据
      let reserveData = [] // 过滤后保留的数据
      const filterData = [] // 过滤掉的数据
      // 开始进行数据过滤：将空数据过滤到filterData数组中，剩余数值型数据保留到reserveData中。
      copyTableDate.forEach(item => {
        if (!item[prop][key] && item[prop][key] != 0) { // item[prop][key]：将要排序那个字段的值
          filterData.push(item) // item：表格中的这条数据，即row
        } else {
          reserveData.push(item)
        }
      })
      // 排序
      if (order !== null) {
        if (order == 'descending') { // 降序
          // 冒泡排序
          reserveData = reserveData.sort((a, b) => b[prop][key] - a[prop][key])
        } else { // 升序
          reserveData = reserveData.sort((a, b) => a[prop][key] - b[prop][key])
        }
        // 过滤掉的数据添加到数组末尾
        filterData.forEach(item => {
          reserveData.push(item)
        })
        this.listArr = reserveData
      } else {
        // 取消排序
        // this.list用来还原取消排序时的表格数据
        this.listArr = this.list
      }
    },
    renderHeader(h, { column, $index }) {
      return h('span', {}, [
        h('span', {}, column.label),
        h('span', {}, `(${this.weekData[+column.columnKey]})`)
      ])
    }

  }
}
</script>

<style lang='scss' scoped>
.separator {
  display: inline-block;
  height: 100%;
  padding: 0 5px;
  margin: 0;
  text-align: center;
  line-height: 28px;
  font-size: 14px;
  color: #303133;
  vertical-align: top;
}
/deep/ .el-table {
  .bgc-e6{
    background-color:#e7e6e6
  }
  .bgc-0f1{
    background-color:#dce0f1
  }
}
.position-abs {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
.bold_max{
 font-weight: 1000;
}
</style>
