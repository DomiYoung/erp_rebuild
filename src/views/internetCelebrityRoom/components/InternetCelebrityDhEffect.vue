<template>
  <div>
    <!-- 带货效果 -->
    <CommonTable
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="40vh"
      @refresh="getList"
    />
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import {
  GetHrEcomLiveScoreList,
  GetEcomLiveScoreList
} from '@/api/internetCelebrityRoom'

export default {
  name: 'InternetCelebrityDhEffect',
  components: { CommonTable },
  props: {
    celebrity_id: {
      type: [String, Number],
      default: null
    },
    work_id: {
      type: [String, Number],
      default: null
    },
    work_type: {
      type: [Number],
      default: 0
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
        celeb_id: null
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      apiList: [
        GetHrEcomLiveScoreList,
        GetEcomLiveScoreList
      ]
    }
  },
  watch: {
    celebrity_id: {
      handler(val) {
        if (val) {
          this.getList()
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    // this.getList()
  },
  methods: {
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.$set(this.listQuery, 'celeb_id', this.celebrity_id)
      this.work_id && this.$set(this.listQuery, 'work_id', this.work_id)
      const listQuery = Object.assign({}, this.listQuery)
      this.apiList[this.work_type]({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          // this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
