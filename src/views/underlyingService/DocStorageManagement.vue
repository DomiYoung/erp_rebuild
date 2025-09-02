<!-- 文件存储管理 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-input v-model="listQuery.file_id" placeholder="文件id" clearable filterable style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-model="listQuery.file_name" placeholder="文件名称" clearable filterable style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.file_type" class="filter-item" clearable filterable placeholder="文件类型" style="width: 100px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in fileTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.file_suffix" class="filter-item" clearable filterable placeholder="后缀名" style="width: 100px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in fileSuffixList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.file_can_access" class="filter-item" clearable filterable placeholder="禁止访问" style="width: 100px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in fileCanAccessList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.file_dirtory_id" class="filter-item" clearable filterable placeholder="文件目录" style="width: 100px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in fileDirtoryList" :key="item.id" :label="item.className" :value="item.id"/>
          </el-select>
          <el-input v-model="listQuery.create_user" placeholder="创建人" clearable filterable style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <span class="filter-item">
            <el-date-picker
              v-model="listQuery.createTime"
              style="width: 250px;"
              type="daterange"
              unlink-panels
              range-separator="-"
              start-placeholder="创建开始时间"
              end-placeholder="创建结束时间"
              value-format="yyyy-MM-dd"
              @keyup.enter.native="handleFilter"/>
          </span>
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
      @rightMenuOperation="openMenu">
      <template slot="fileId" slot-scope="scope">
        <a target="_blank" rel="noopener noreferrer" @click="handleToDetail(scope.row)">{{ scope.row.fileId }}</a>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleToDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEnableOrDisable(activeTableRow)">
          <span>{{ activeTableRow.fileCanAccess === 1 ? '禁止访问': '解禁访问' }}</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEnableOrDisable(activeTableRow)">
          <span>解禁访问</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleGetFileLog(activeTableRow)">
          <span>访问日志</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.fileId" :is-custom="true" :custom-data="customData" :is-low-code-type="true" api-log-type="BusinessLog" title="操作日志" show-type="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <!-- 访问日志 -->
    <el-dialog :title="'访问日志 '+activeTableRow.fileId+' | '+ activeTableRow.fileDictory" :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" width="800px">
      <el-table v-loading="fileLogListLoading" :key="tableKey" :data="fileLogList" stripe border fit highlight-current-row style="width: 100%;" height="400">
        <el-table-column label="序号" type="index" prop="id" align="center"/>
        <el-table-column label="用户" align="center" prop="accessUser" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.accessUser }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.accessType }}【{{ scope.row.accessResult }}】分享人：{{ scope.row.shareMan }} ip：{{ scope.row.ip }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作时间" align="left" prop="accessTime" width="130">
          <template slot-scope="scope">
            <span>{{ scope.row.accessTime }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="fileLogQuery.total>0" :total="fileLogQuery.total" :page.sync="fileLogQuery.page_no" :limit.sync="fileLogQuery.page_size" @pagination="getFileLog" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetFiles, vistlimit, GetFileClassDirtory, GetFileLog, file } from '@/api/underlyingService'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Log from '@/components/Log'
export default {
  name: 'DocStorageManagement',
  components: { Pagination, AdvancedSearch, Contextmenu, CommonTable, Log },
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
        function_method: 'JinJia.FILE.API.Controllers.FileSYSController.GetFiles'
      },
      action_flag: [
        { label: '全部状态', value: '' },
        { label: '停用', value: '0' },
        { label: '正常', value: '1' }
      ],
      type: 'create',
      multipleSelection: [],
      fileTypeList: Object.freeze([]),
      fileSuffixList: Object.freeze([]),
      fileDirtoryList: Object.freeze([]),
      fileCanAccessList: Object.freeze([]),
      dialogFormVisible: false,
      fileLogList: Object.freeze([]),
      fileLogListLoading: false,
      customData: { serviceCode: 'file', table: 'filesys_tbl' },
      fileLogQuery: {
        page_size: 20,
        page_no: 1,
        total: 0
      }
    }
  },
  mounted() {

  },
  async created() {
    // 获取信息
    await this.getInfo()
    await this.getList()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.createTime) {
        this.listQuery.begin_create_date = this.listQuery.createTime[0]
        this.listQuery.end_create_date = this.listQuery.createTime[1]
      } else {
        this.listQuery.begin_create_date = ''
        this.listQuery.end_create_date = ''
      }
    },
    async getInfo() {
      GetBaseDataByCodetype({ codetype: 'file_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.fileTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'file_extension' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.fileSuffixList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetFileClassDirtory().then(response => {
        if (response.data.res_status_code === '0') {
          this.fileDirtoryList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'file_can_access' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.fileCanAccessList = response.data.res_content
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
      GetFiles({ ...this.listQuery, ...tableListQuery }).then(response => {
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
    handleToDetail(row) {
      // const url = `${location.origin}/#/getFile?id=${row.fileId}`
      file({ id: row.fileId }).then(res => {
        if (res.data.res_status_code === '0') {
          const url = res.data.res_content.fileUrl
          window.open(url)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleGetFileLog() {
      this.dialogFormVisible = true
      this.fileLogListLoading = true
      this.getFileLog()
    },
    getFileLog() {
      const { page_size, page_no } = this.fileLogQuery
      GetFileLog({ file_id: this.activeTableRow.fileId, page_size, page_no }).then(response => {
        this.fileLogListLoading = false
        if (response.data.res_status_code === '0') {
          this.fileLogList = response.data.res_content.data_list
          this.fileLogQuery.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleEnableOrDisable(row) {
      this.$confirm(`${row.fileCanAccess === 1 ? '确定禁止访问？' : '确定允许访问？'}`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        vistlimit({ fileId: row.fileId, fileLimitAccess: row.fileCanAccess === 1 ? 2 : 1 }).then(response => {
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '修改成功'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {

      })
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
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>

</style>
