<template>
  <div>
    <div class="filter-container">
      <el-select
        v-model="listQuery.id"
        :remote-method="remoteUseList"
        remote
        clearable
        class="filter-item wth250"
        placeholder="用途名称"
        filterable
      >
        <el-option
          v-for="item in useList"
          :key="item.id"
          :label="item.use"
          :value="item.id"
        />
      </el-select>
      <el-select
        v-model="listQuery.purpose_id"
        :remote-method="remotePurposeList"
        remote
        clearable
        class="filter-item wth250"
        placeholder="关联目的"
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
        v-model="listQuery.financial_entry_account"
        class="filter-item wth200"
        clearable
        placeholder="财务入账科目"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.GoodsSampleFinancialEntryAccount"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.auxiliary_accounting_project"
        class="filter-item wth150"
        clearable
        placeholder="辅助核算项目"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.auxiliary_accounting_project"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.is_refund_tax"
        class="filter-item wth150"
        clearable
        placeholder="是否补推税费"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.refund_tax"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.is_return_sample"
        class="filter-item wth150"
        clearable
        placeholder="是否需归还样品"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.common_bool"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.status"
        class="filter-item wth150"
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
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      />
      <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
      <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" @click="handleExport()">导出</el-button>
    </div>

    <CommonTable
      ref="table"
      :list="list"
      :total="total"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :height="tableHeight + 'px'"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    />

    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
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

    <!-- 新增用途管理弹框 -->
    <useManagementDialog ref="useManagementDialog" :obj-data="activeTableRow" @update-list="getList" />

  </div>
</template>

<script>
import Apis from '@/api/ypOrder/baseConfig'
import commonListApis from '@/api/commonPage/commonList.js'
import { deepClone, exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Log from '@/components/Log'
import useManagementDialog from './components/useManagementDialog'
import _ from 'lodash'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'UseManagement',
  components: {
    Contextmenu,
    CommonTable,
    Log,
    useManagementDialog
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
      listLoading: false,
      field_conf: {},
      activeTableRow: {},
      useList: [], // 用途名称下拉搜索
      purposeList: [],
      baseInfo: {},
      total: 0,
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
          queryName: 'MapGoodsSampleUseList',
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
     * @description: 用途名称的远程下拉
     * @param {*} query
     * @return {*}
     */
    remoteUseList(query) {
      if (query) {
        this.GetUseList(query)
      } else {
        this.useList = []
      }
    },

    GetUseList: _.debounce(async function(query) {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'MapGoodsSampleApplyList',
          queryName: 'MapGoodsSampleUseList',
          Query: {
            use: query
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'maple',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.useList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 关联目的的远程下拉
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
        codetypes: 'status,GoodsSampleFinancialEntryAccount,auxiliary_accounting_project,refund_tax,common_bool'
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
      this.$refs.useManagementDialog.handleOpenDialog()
    },

    /**
     * @description: 编辑
     * @param {*} row
     * @return {*}
     */
    handleEdit(row) {
      this.activeTableRow = deepClone(row)
      this.$refs.useManagementDialog.handleOpenDialog()
    },

    /**
     * @description: 停用/恢复
     * @param {*} row
     * @return {*}
     */
    async handleToggleStatus(activeTableRow, status) {
      try {
        // 使用 $confirm 弹窗确认
        await this.$confirm(`是否${status === 1 ? '恢复' : '停用'}该用途?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        // 调用异步函数进行恢复操作
        const response = await Apis.UpdataUseStatus({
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
          table: 'goods_sample_use_config_tbl',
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
        queryName: 'MapGoodsSampleUseList',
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
