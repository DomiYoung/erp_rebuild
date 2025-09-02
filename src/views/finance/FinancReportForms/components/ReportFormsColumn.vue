<!--
 * @Author: Lucreziacici 854873422@qq.com
 * @Date: 2021-08-10 15:55:08
 * @LastEditors: Lucreziacici 854873422@qq.com
 * @LastEditTime: 2022-07-14 14:44:12
 * @FilePath: \oakcopy\src\views\finance\FinancReportForms\components\ReportFormsColumn.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-table-column
    :prop="col.prop"
    :label="col.value"
    min-width="150"
    align="left">
    <template slot="header" slot-scope="scope">
      <div :style="{color: col.text_color? col.text_color:'#000', background: col.backgroud_color?col.backgroud_color:'#fff'}" class="title-wrapper">
        <span>{{ col.value }}</span>
      </div>
    </template>

    <template v-if="col.head_children">
      <ReportFormsColumn v-for="(item, index) in col.head_children" :key="index" :col="item"/>
    </template>

    <template slot-scope="scope">
      <span v-if="scope.row[col.prop] && scope.row[col.prop].value">
        <span v-if="scope.row[col.prop].datatype === 'string'">{{ scope.row[col.prop].value }}</span>
        <span v-else-if="scope.row[col.prop].datatype === 'int'">{{ number_format(scope.row[col.prop].value,0) }}</span>
        <span v-else-if="scope.row[col.prop].datatype === 'decimal_2'">{{ number_format(scope.row[col.prop].value,2) }}</span>
        <span v-else-if="scope.row[col.prop].datatype === 'decimal_4'">{{ number_format(scope.row[col.prop].value,4) }}</span>
        <span v-else-if="scope.row[col.prop].datatype === 'date'">{{ parseTime(scope.row[col.prop].value) }}</span>
        <span v-else-if="scope.row[col.prop].datatype === 'percentage'">{{ number_format((scope.row[col.prop].value * 1000000) / 10000, 0) }}%</span>
        <span v-else-if="scope.row[col.prop].datatype === 'percentage_2'">{{ number_format((scope.row[col.prop].value * 1000000) / 10000, 2) }}%</span>
        <span v-else="scope.row[col.prop] && scope.row[col.prop].value">{{ scope.row[col.prop].value }}</span>
      </span>
    </template>
  </el-table-column>
</template>

<script>
import ReportFormsColumn from './ReportFormsColumn'
import { number_format, parseTime } from '@/utils/index'
export default {
  name: 'ReportFormsColumn',
  components: {
    ReportFormsColumn
  },
  props: {
    col: {
      type: Object
    }
  },
  data() {
    return {

    }
  },
  methods: {
    number_format,
    parseTime
  }
}
</script>

<style scoped>
.title-wrapper {
  align-items: center;
  display: flex;
  padding: 6px 5px;
  height: 100%;
}
</style>
