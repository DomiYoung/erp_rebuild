<!--
 * @Author: etong
 * @Date: 2023-05-09 13:13:01
 * @LastEditTime: 2023-06-14 14:09:59
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\views\toolBox\components\GeneralQueryChart.vue
 * Think first, Program later
-->
<template>
  <div v-loading="listLoading">
    <CustomSearch :init-list="initList" :query-type="1" @refresh="handleSearch"/>
    <Specific :specific-field-result="specificFieldResult" />
    <ChartList :chart-source-list="chartList" />
  </div>
</template>

<script>
import Specific from './Specific'
import { deepClone } from '@/utils/index'
import ChartList from '@/components/Charts/ChartList'
import waves from '@/directive/waves' // Waves directive
import {
  GetViewChartDataBySearchID
} from '@/api/system'
import CustomSearch from './CustomSearch'

export default {
  name: 'GeneralQueryChart',
  components: { ChartList, CustomSearch, Specific },
  directives: { waves },
  props: {
    initList: {
      type: Object,
      default: () => {}
    },
    activeName: {
      type: [String],
      default: ''
    },
    isSumPage: {
      type: [Number, String],
      default: 0
    }
  },
  data() {
    return {
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        search_id: null
      }, // 搜索条件
      chartList: [],
      flag: 0,
      specificFieldResult: [] // 合计字段及汇总值
    }
  },
  methods: {
    deepClone,
    // 获取图表数据
    getList() {
      this.listLoading = true
      GetViewChartDataBySearchID({ is_sum_page: this.isSumPage, ...this.listQuery }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          const list = deepClone(response.data.res_content)
          if (list && list[0]) {
            this.specificFieldResult = list[0].specific_field_result
          }
          this.chartList = list
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    handleSearch(queryData) {
      this.listQuery = Object.assign(this.listQuery, queryData)
      delete this.listQuery.click
      const { is_default_load } = this.initList
      if (['load', 'handleFilter'].includes(queryData.click)) {
        (queryData.click === 'load' && is_default_load > 0) || queryData.click === 'handleFilter' ? this.getList() : null
      }
    }

  }
}
</script>

<style lang="scss" scoped></style>
