<template>
  <div>
    <div class="filter-container">
      <el-select
        v-model="listQuery.id"
        :remote-method="remotePurposeList"
        remote
        clearable
        class="filter-item wth250"
        placeholder="目的名称"
        filterable
      >
        <el-option
          v-for="item in purposeList"
          :key="item.id"
          :label="item.purpose"
          :value="item.id"
        />
      </el-select>
      <el-select
        v-model="listQuery.status"
        class="filter-item wth180"
        clearable
        placeholder="状态"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.status"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
      <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
      <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" @click="handleExport()">导出</el-button>
    </div>

    <CommonTable
      ref="table"
      :list="list"
      :total="total"
      :field-conf="field_conf"
      :height="tableHeight + 'px'"
      :list-loading="listLoading"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    />

    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status === 0" size="mini" icon="el-icon-edit" @click.native="handleToggleStatus(activeTableRow,1)">
          <span>恢复</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status === 1" size="mini" icon="el-icon-edit" @click.native="handleToggleStatus(activeTableRow,0)">
          <span>停用</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(activeTableRow)">
          <Log
            :is-custom="isCustom"
            :is-low-code-tablelist="isCustom"
            :is-low-code-type="true"
            :custom-data="logData"
            show-type="text"
            title="操作日志"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <!-- 新增目的管理弹框 -->
    <purposeManagementDialog ref="purposeManagementDialog" :obj-data="activeTableRow" @update-list="getList" />
  </div>

</template>

<script>
import Apis from '@/api/ypOrder/baseConfig'
import commonListApis from '@/api/commonPage/commonList.js'
import {
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { deepClone, exportBlob } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import purposeManagementDialog from './components/purposeManagementDialog'
import Log from '@/components/Log'
import _ from 'lodash'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'AimManagement',
  components: {
    Contextmenu,
    CommonTable,
    Log,
    purposeManagementDialog
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {},
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      total: 0,
      listLoading: false,
      field_conf: {},
      purposeList: [],
      activeTableRow: {},
      baseInfo: {},
      logData: {},
      isCustom: true,
      exportFlag: false
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    exportBlob,

    /**
     * @description: 目的名称的远程搜索
     * @param {*} query
     * @return {*}
     */
    remotePurposeList(query) {
      if (query) {
        this.GetPurposeList(query)
      } else {
        this.purposeList = []
      }
    },

    GetPurposeList: _.debounce(async function(query) {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'MapGoodsSampleApplyList',
          queryName: 'MapGoodsSamplePurposeConfigList',
          Query: {
            purpose: query
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'maple',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.purposeList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes: 'status'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    async getList() {
      try {
        this.listLoading = true // 开始加载，设置为 true

        const { page_size, page_no, ...Query } = this.listQuery
        const PageInfo = {
          page_size,
          page_no
        }
        const params = {
          DocModel: 'MapGoodsSampleApplyList',
          queryName: 'MapGoodsSamplePurposeConfigList',
          Query: Query,
          ...PageInfo
        }
        const paramsObj = {
          module: 'maple',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('请求数据失败，请稍后重试')
      } finally {
        this.listLoading = false // 请求完成，无论成功或失败都要将加载状态设置为 false
      }
    },

    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 新增
     * @return {*}
     */
    handleCreate() {
      this.activeTableRow = {}
      this.$refs.purposeManagementDialog.handleOpenDialog()
    },

    /**
     * @description: 编辑
     * @param {*} row
     * @return {*}
     */
    handleEdit(row) {
      this.activeTableRow = deepClone(row)
      this.$refs.purposeManagementDialog.handleOpenDialog()
    },

    /**
     * @description: 停用/恢复
     * @param {*} row
     * @return {*}
     */
    async handleToggleStatus(activeTableRow, status) {
      try {
        const message = status === 1 ? '恢复后，关联的用途需人工自行恢复' : '停用后，关联的用途也将自动停用'
        // 使用 $confirm 弹窗确认
        await this.$confirm(`${message}`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        // 调用异步函数进行恢复操作
        const response = await Apis.UpdataPurposeStatus({
          id: activeTableRow.id,
          status
        })

        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: `${status === 1 ? '恢复' : '停用'}成功`
          })
          this.getList() // 更新列表
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      } catch (error) {
        if (error === 'cancel') {
          // 用户取消操作
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        } else {
          // 其他错误
          this.$message({
            type: 'error',
            message: '操作失败，请稍后再试'
          })
        }
      }
    },

    /**
     * @description: 打开操作日志
     * @param {*} row
     * @return {*}
     */
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'goods_sample_purpose_config_tbl',
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'MapGoodsSampleApplyList',
        queryName: 'MapGoodsSamplePurposeConfigList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'maple',
        params: { ...params }
      }
      commonListApis.ExportDocumentList(paramsObj).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      }).finally(() => {
        this.exportFlag = false
      })
    }

  }
}
</script>

