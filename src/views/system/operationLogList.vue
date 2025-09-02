<template>
  <!-- 操作日志页面列表 -->
  <div>
    <div class="app-container">
      <div class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          :is-show-more="false"
          class="filter-item"
          @clearQuery="clearQuery"
        >
          <div slot="searchHeader">
            <el-input
              v-trim v-model="listQuery.userId"
              placeholder="用户ID"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.userName"
              placeholder="用户姓名"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
            <el-date-picker
              v-trim v-model="listQuery.executeStartTime"
              type="date"
              placeholder="时间起"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd 00:00:00"
              class="filter-item"
              style="width: 200px;"/>
            <el-date-picker
              v-trim v-model="listQuery.executeEndTime"
              type="date"
              placeholder="时间止"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd 23:59:59"
              class="filter-item"
              style="width: 200px;"/>
            <el-input
              v-trim v-model="listQuery.clientIP"
              placeholder="IP地址"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.eventDescription"
              placeholder="事件描述"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            />
          </div>
          <!-- 表格得查询条件 -->
          <div slot="searchList" class="filter-container"></div>
        </AdvancedSearch>
      </div>
      <div class="tips">
        <span>
          由于宽带运营商不定期调整网络，我们获取IP所在地可能不准确！
        </span>
      </div>
      <el-table
        v-loading="listLoading"
        ref="groupTable"
        key="0"
        :data="list"
        height="72vh"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2"
      >
        <el-table-column label="事件ID" prop="id" width="200" />
        <el-table-column
          label="事件描述"
          prop="eventDescription"
          min-width="100"
        />
        <el-table-column label="时间" prop="time" width="160">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="用户ID" prop="userId" width="120"/>
        <el-table-column
          label="用户姓名"
          prop="userName"
          width="120"
        />
        <el-table-column
          label="IP"
          prop="ip"
          width="140"
        />
        <el-table-column
          label="登录平台"
          prop="platform"
          width="140"
        />
        <el-table-column
          label="登录设备"
          prop="device"
          width="160"
        />
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />

      <!-- <Contextmenu
        ref="menu"
        :offset-y="0"
        :offset-x="0"
      >
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-edit"
            @click.native="handleEdit(activeTableRow)"
          >
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-delete"
            @click.native="handleDel(activeTableRow)"
          >
            <span>删除</span>
          </el-dropdown-item>
        </div>
      </Contextmenu> -->
    </div>
  </div>
</template>

<script>
import {
  operation
} from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { deepClone, parseTime } from '@/utils/index'

export default {
  name: 'PageList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Pagination,
    HeaderContextmenu
  },
  directives: {
    waves
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        executeStartTime: '',
        executeEndTime: ''
      },
      activeTableRow: {},
      fieldConf: {},
      baseInfo: {},
      type: 0
    }
  },
  watch: {
  },
  created() {
    this.$set(this.listQuery, 'executeStartTime', this.parseTime(Date.now(), '{y}-{m}-{d} 00:00:00'))
    this.$set(this.listQuery, 'executeEndTime', this.parseTime(Date.now(), '{y}-{m}-{d} 23:59:59'))
  },
  mounted() {
    this.getList()
  },
  methods: {
    parseTime,
    deepClone,
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openMenu(row, column, event) {
      row.is_master && this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      operation({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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

<style lang="scss" scoped>
  .tips {
    color: #aaa;
    margin-bottom: 10px;
  }
</style>
