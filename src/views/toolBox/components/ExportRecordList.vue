<!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2022-07-07 15:39:40
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\toolBox\components\ExportRecordList.vue
-->
<template>
  <div class="">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.user_id"
            class="filter-item"
            clearable
            filterable
            multiple
            placeholder="通知人"
          >
            <el-option
              v-for="item in user_list"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            />
          </el-select>
          <el-date-picker
            v-trim
            v-model="listQuery.start_time"
            value-format="yyyy-MM-dd"
            style="width: 150px;vertical-align: middle;"
            type="date"
            class="filter-item"
            placeholder="创建时间开始"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker
            v-trim
            v-model="listQuery.end_time"
            value-format="yyyy-MM-dd"
            style="width: 150px;vertical-align: middle;"
            type="date"
            class="filter-item"
            placeholder="创建时间结束"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-trim
            v-model="listQuery.status"
            class="filter-item"
            clearable
            filterable
            placeholder="状态"
          >
            <el-option
              v-for="item in exportTaskStatusList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
        </div>
      </advancedsearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list="listData.list"
      :total="listData.total || 0"
      :field-conf="listData.fieldConf"
      :list-loading="listLoading"
      table-class-name="tableStyle2"
      @refresh="getList"
    >
      <template slot="operator" slot-scope="scope">
        <a
          v-if="+scope.row.result_status === 1"
          :href="scope.row.file_url"
          target="view_window">
          <svg-icon
            class-name="link"
            icon-class="link"/>
          下载
        </a>
        <el-button
          v-if="+scope.row.result_status === -1"
          type="text"
          round
          size="mini"
          @click="handleReStart(scope.row.id)">重新执行
        </el-button>
      </template>
    </CommonTable>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import { GetUserList, GetBaseDataByCodetype } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import {
  ExecuteSearchToolInstance,
  GetExportTaskList
} from '@/api/system'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'ExportRecordList',
  components: {
    AdvancedSearch,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    searchId: { // 自定义配置id
      type: [Number, String],
      default: ''
    }
  },
  data() {
    return {
      baseInfo: {},
      listLoading: false, // 列表loading
      listQuery: {
        user_id: '',
        start_time: '',
        end_time: '',
        status: ''
      },
      listData: {
        total: 0
      },
      user_list: [], // 用户列表
      status_list: [], // 状态列表
      exportTaskStatusList: [] // 历史导出记录状态数据源
    }
  },
  computed: {

  },
  watch: {

  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {

  },
  destroyed() {},
  methods: {
    /**
     * @description: 高级搜索
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 初始化数据
     * @return {*}
     */
    getInfo() {
      GetUserList().then(response => {
        if (+response.data.res_status_code === 0) {
          this.user_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'export_task_status'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.exportTaskStatusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 查询历史导出记录表
     * @param {type}
     * @return {type}
     */
    getList(pageObj = {}) {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery, pageObj)
      listQuery['search_id'] = this.searchId
      GetExportTaskList(listQuery).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.$set(this, 'listData', { list: data_list, total: total_count || 0, fieldConf: field_conf })
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 重新执行
     * @param {*} id
     * @return {*}
     */
    handleReStart(id) {
      ExecuteSearchToolInstance({
        export_id: id
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '已执行'
          })
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.subLoading = false
      })
    }

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
</style>
