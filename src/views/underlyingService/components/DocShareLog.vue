<!-- 分享日志 -->
<template>
  <div>
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <span class="filter-item">
            <el-date-picker
              v-model="listQuery.createTime"
              style="width: 250px;"
              type="daterange"
              unlink-panels
              range-separator="-"
              start-placeholder="分享开始时间"
              end-placeholder="分享结束时间"
              value-format="yyyy-MM-dd"
              @keyup.enter.native="handleFilter"/>
          </span>
          <el-input v-model="listQuery.FileId" placeholder="文件id" clearable filterable style="width: 90px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-model="listQuery.FileName" placeholder="文件名称" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.SharePermissions" class="filter-item" clearable filterable placeholder="分享权限" style="width: 130px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in sharePermissionsList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-model="listQuery.ShareUser" placeholder="分享人" clearable filterable style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-select v-trim v-model="listQuery.ShareChannel" class="filter-item" clearable filterable placeholder="分享渠道" style="width: 120px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shareChannelList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          </div>
        </div>
        <div slot="searchList" class="searchList" >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px"/>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :list-query="listQuery"
      :selection="false"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :field-conf-method="field_conf.function_method"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @select="handleSelection"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @rightMenuOperation="openMenu"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleToDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import { GetFileShareLog } from '@/api/underlyingService'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'DocStorageManagement',
  components: { Pagination, AdvancedSearch, Contextmenu, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        createTime: []
      }, // 搜索条件
      list: Object.freeze([]),
      activeTableRow: {},
      field_conf: {
        function_method: 'JinJia.FILE.API.Controllers.FileSYSController.GetFileShareLog'
      },
      action_flag: [
        { label: '全部状态', value: '' },
        { label: '停用', value: '0' },
        { label: '正常', value: '1' }
      ],
      type: 'create',
      multipleSelection: [],
      accessResultList: Object.freeze([]),
      sharePermissionsList: Object.freeze([]),
      shareChannelList: Object.freeze([])
    }
  },
  mounted() {
    console.log(this.$route)
  },
  async created() {
    // 获取信息
    await this.getInfo()
    await this.getList()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.createTime) {
        this.listQuery.ShareBeginTime = this.listQuery.createTime[0]
        this.listQuery.ShareEndTime = this.listQuery.createTime[1]
      } else {
        this.listQuery.ShareBeginTime = ''
        this.listQuery.ShareEndTime = ''
      }
    },
    async getInfo() {
      GetBaseDataByCodetype({ codetype: 'file_share_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.sharePermissionsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'file_access_result' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.accessResultList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'share_channel' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.shareChannelList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取列表
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.initListQuery()
      GetFileShareLog({ ...this.listQuery, ...tableListQuery }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    closeFloatHeader() {
      const table = this.$refs['table'].$refs['table']
      table.clearSelection()
      this.multipleSelection = []
    },
    handleSelection(val, row) {
      this.multipleSelection = val
    },
    handleSelectionChangeAll(val) {
      this.multipleSelection = val
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 右键表头
    openMenu(childProps) {
      /*    const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row */
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>

</style>
