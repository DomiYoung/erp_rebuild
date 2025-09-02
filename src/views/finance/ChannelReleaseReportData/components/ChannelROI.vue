<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more = "false" class="filter-item">
        <div slot="searchHeader">
          <el-date-picker
            v-trim
            :clearable="false"
            v-model="listQuery.year"
            class="filter-item"
            type="year"
            value-format="yyyy"
            style="width:150px;"
            placeholder="请选择年"/>
          <el-select v-trim v-model="listQuery.brand_code" clearable filterable collapse-tags placeholder="品牌" style="width:180px;" class="filter-item">
            <el-option v-for="item in brandList" :key="item.code" :label="item.name" :value="item.code"/>
          </el-select>
          <el-select v-trim v-model="listQuery.plateform" clearable filterable collapse-tags placeholder="投放平台" style="width:180px;" class="filter-item">
            <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.classify" clearable filterable collapse-tags placeholder="投放分类" style="width:180px;" class="filter-item">
            <el-option v-for="item in classifyList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves :loading="exportLoading" class="filter-item" type="primary" @click="handleExport()">导出</el-button>
        </div>
        <div slot="searchList" class="filter-container">
        </div>
      </AdvancedSearch>
      <el-table
        v-loading="listLoading"
        ref="table"
        :span-method="objectSpanMethod"
        :height="'72vh'"
        :key="0"
        :data="list"
        class="tableStyle2 bgfff mg_top_10"
        border
        fit
        stripe
        highlight-current-row
        style="width:100%;"
        header-cell-class-name="headerstyle2"
      >
        <el-table-column label="投放平台" align="left" width="100" prop="plateform_name" />
        <el-table-column label="投放分类" align="left" width="160" prop="classify_name"/>
        <el-table-column label="收入/投放类型" align="left" width="160" prop="type_name"/>
        <el-table-column label="项目明细" align="left" width="160" prop="project_details_name"/>
        <el-table-column label="全年" align="left" prop="year_cost"/>
        <template v-for="( item,index ) in months">
          <el-table-column v-if="currentMonth >= item.key" :label="item.label" :prop="'month_'+item.key" :key="index" align="left" />
        </template>
      </el-table>
    </div>
  </div>
</template>
<script>
import { parseTime } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import { GetBaseData } from '@/api/common'
import { sortMonth } from '@/utils/brandTarget'
import { GetDyRoiIncomeList, GetOwnBrand, ExportDyRoiIncomeList } from '@/api/ChannelReleaseReportData/channelLaunchROI'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'LogisticsInfoConfig',
  components: {
    AdvancedSearch
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default: 600
    }
  },
  data() {
    return {
      listQuery: {
        year: parseTime(new Date(), '{y}'),
        order_by: '',
        direction: '',
        is_income: 0,
        brand_code: 'B2214'

      },
      listLoading: false,
      list: [],
      brandList: [],
      months: sortMonth(),
      currentMonth: new Date().getMonth() + 1, // 当前月
      // baseInfo: {},
      plateformList: [],
      classifyList: [],
      spanObj: {},
      exportLoading: false

    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.handleFilter()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    parseTime,
    checkPermissionByMeta,
    sortMonth,

    handleFilter() {
      this.getHeaderMonth()
      this.getList()
    },

    /**
     * @description: 查询
     * @return {*}
     */
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetDyRoiIncomeList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.spanObj = this.dataMethod(this.list, ['plateform_name', 'classify_name', 'type_name'])
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    getInfo() {
      // 自有品牌下拉数据源
      GetOwnBrand().then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = Object.freeze(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes:
          'celeb_dy_roi_plateform,celeb_dy_roi_classify'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          const { celeb_dy_roi_classify, celeb_dy_roi_plateform } = response.data.res_content
          this.plateformList = celeb_dy_roi_plateform.filter(item => item.action_flag === '1')
          this.classifyList = celeb_dy_roi_classify.filter(item => item.action_flag === '1')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    getHeaderMonth() {
      const currentYear = new Date().getFullYear()
      if (this.listQuery.year < currentYear) {
        this.months = sortMonth(false)
        this.currentMonth = new Date().getMonth() + 12
      } else {
        this.months = sortMonth(true)
        this.currentMonth = new Date().getMonth() + 1
      }
    },

    dataMethod(data, isH) {
      // 循环数据
      const [spanObj, pos] = [{}, {}]
      for (const i in data) {
        const dataI = data[i]
        // 循环数据内对象，查看有多少key
        for (const j in dataI) {
          // 如果只有一条数据时默认为1即可，无需合并
          if (+i === 0) {
            spanObj[j] = [1]
            pos[j] = 0
          } else {
            const [e, k] = [dataI, data[i - 1]]
            // 判断上一级别是否存在 ，
            // 存在当前的key是否和上级别的key是否一样
            // 判断是否有数组规定只允许那几列需要合并单元格的
            if (k && e[j] == k[j] && ((!isH || isH.length == 0) || isH.includes(j))) {
              // 如果上一级和当前一级相当，数组就加1 数组后面就添加一个0
              spanObj[j][pos[j]] += 1
              spanObj[j].push(0)
            } else {
              spanObj[j].push(1)
              pos[j] = i
            }
          }
        }
      }
      return spanObj
    },

    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      // 列合并
      const _row = this.spanObj[column.property] ? this.spanObj[column.property][rowIndex] : 1
      const _col = _row > 0 ? 1 : 0
      return {
        rowspan: _row,
        colspan: _col
      }
    },

    /**
      * @description:  导出
      * @return {*}
      */
    handleExport() {
      this.exportLoading = true
      ExportDyRoiIncomeList(this.listQuery).then(response => {
        this.exportLoading = false
        if (+response.data.res_status_code === 0) {
          window.open(response.data.res_content)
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

} // 生命周期 - 销毁完成
// activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发

</script>
<style lang='scss' scoped>
.padding-10-container.app-container{
  background-color:#fff
}
.mg_top_10{
  margin-top: 10px;
}
</style>
