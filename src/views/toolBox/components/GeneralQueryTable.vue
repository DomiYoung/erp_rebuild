<template>
  <div>
    <CustomSearch :init-list="initList" :query-type="queryType" :list-loading="listLoading" @refresh="handleSearch" />
    <CommonTable
      v-if="initList.stop_status == 0"
      ref="table"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :summary-method="summaryMethod"
      :class="specificFieldResult&&specificFieldResult.length>0&&(initList.is_after_end_sum||initList.specific_field)?'':'display-n'"
      :height="'700px'"
      @refresh="getList"
    />
    <img
      v-if="initList.stop_status && initList.stop_status !== 0"
      src="http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/ing.gif"
      alt="程序员努力开发中..."
      srcset=""
    />
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import {
  ExecuteSearchToolInstance
} from '@/api/system'
import CustomSearch from './CustomSearch'
import Specific from './Specific'
import { addClac, number_format } from '@/utils/index'
import numberPrecision from 'number-precision'

export default {
  name: 'GeneralQueryTable',
  components: { CommonTable, CustomSearch, Specific },
  directives: { waves },
  props: {
    initList: {
      type: Object
    },
    queryType: {
      type: Number, // 0业务核心数据中心 1报表中心-图表 2报表中心-表格
      default: 2
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        search_id: null
      }, // 搜索条件
      list: [],
      fieldConf: {},
      specificFieldResult: [] // 合计字段及汇总值
    }
  },
  created() {},
  mounted() {},
  methods: {
    addClac,
    number_format,
    // 获取图表数据
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      ExecuteSearchToolInstance({ ...this.listQuery, ...tableListQuery }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          this.specificFieldResult = response.data.res_content.specific_field_result
          if (this.fieldConf.field_list.length === 0) this.fn()
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    fn() {
      const confList = []
      if (this.list.length > 0) {
        for (const key in this.list[0]) {
          const obj = {}
          this.$set(obj, 'field_name', key)
          this.$set(obj, 'field_code', key)
          this.$set(obj, 'can_visible', 1)
          this.$set(obj, 'text_align', 'left')
          this.$set(obj, 'field_type', 'string')
          this.$set(obj, 'show_tooltip', 0)
          this.$set(obj, 'freeze_type', null)
          this.$set(obj, 'is_slot', 0)
          this.$set(obj, 'is_sort', 1)
          this.$set(obj, 'field_sort', 0)
          this.$set(obj, 'is_show', 1)
          this.$set(obj, 'field_width', 100)
          this.$set(obj, 'id', 0)
          this.$set(obj, 'base_master_id', 0)
          this.$set(obj, 'base_detail_id', 0)
          this.$set(obj, 'user_id', 0)
          this.$set(obj, 'update_time', '0001-01-01T00:00:00')
          confList.push(obj)
        }
        this.fieldConf.field_list = confList
      }
    },
    handleSearch(queryData) {
      this.listQuery = Object.assign(this.listQuery, queryData)
      delete this.listQuery.click
      const { is_default_load } = this.initList
      if (this.listQuery.search_id && ['load', 'handleFilter'].includes(queryData.click)) {
        !(queryData.click === 'load' && !is_default_load) && this.getList()
      }
    },
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    summaryMethod(param) {
      const {
        columns,
        data
      } = param
      const sums = []
      const values = {}
      this.specificFieldResult && this.specificFieldResult.forEach(s => {
        values[s.specific_field] = data.map(item => Number(item[s.specific_field]))
        this.fieldConf.field_list.forEach(item => {
          if (item['field_code'] === s.specific_field) {
            columns.forEach((column, index) => {
              if (index === 0) {
                sums[index] = '合计'
                return
              }
              switch (column.property) {
                case s.specific_field:
                  sums[index] = this.initList.is_after_end_sum ? this.sumFormat(item['field_type'], s.specific_value) : this.sumFormat(item['field_type'], this.sum(values[s.specific_field]))
                  break
                default:
                  break
              }
            })
          }
        })
      })

      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    sumFormat(type, val) {
      if (type === 'number') {
        return this.number_format(val)
      } else if (type === 'int') {
        return this.number_format(val, 0)
      } else if (type === 'int3') {
        return this.number_format(val, 3)
      } else if (type === 'int4') {
        return this.number_format(val, 4)
      } else if (type === 'int6') {
        return this.number_format(val, 6)
      } else if (type === 'int8') {
        return this.number_format(val, 8)
      } else if (type === 'percent') {
        return numberPrecision.times(val, 100) + '%'
      } else {
        return val
      }
    }
  }
}

</script>

<style lang="scss" scoped>
.display-n {
  /deep/ .el-table__footer-wrapper{
    display: none;
  }
}
</style>
