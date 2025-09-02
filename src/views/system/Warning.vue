<template>
  <!-- 预警页面 -->
  <div class="app-container">
    <div class="filter-container">
      <el-input
        v-trim
        v-model="listQuery.warning_content"
        placeholder="预警内容"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim
        v-model="listQuery.warning_user_names"
        placeholder="预警责任人"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim
        v-model="listQuery.warning_contact"
        placeholder="请选择预警方式"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.warning_page_contact"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.execute_period"
        placeholder="请选择检查频次"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.warning_page_period"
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
      >搜索</el-button
      >
      <div style="float:right">
        <el-button
          v-waves
          :disabled="multipleSelection.length < 1"
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          round
          @click="triggerWarning(1)"
        >批量触发</el-button
        >
      </div>
    </div>
    <CommonTable
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      :select-init="selectInit"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @selectChange="selectChange"
    />
    <!-- 右键 -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-warning-outline"
          @click.native="triggerWarning(0)"
        >
          <span>触发预警</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete(activeTableRow)"
        >
          <span>删除预警</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="修改预警内容"
      width="30%"
      top="15vh"
    >
      <el-form :model="formdata1" width="100%">
        <el-row>
          <WarningContent
            ref="WarningContent"
            :obj-data="formdata1"
            style="padding-right:30px"
            @getFormData="getFormData"
          />
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button v-waves @click="dialogVisible = false">取 消</el-button>
        <el-button
          v-waves
          :loading="loading"
          type="primary"
          @click="handleSave(false)"
        >保 存</el-button
        >
        <el-button
          v-waves
          :loading="loading1"
          type="primary"
          @click="handleSave(true)"
        >保存并立即触发</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import WarningContent from './components/WarningContent'
import waves from '@/directive/waves' // Waves directive
import { GetBaseData } from '@/api/common'
import {
  GetWarningPageProcessinglist,
  UpdateWarningInfo,
  ExecuteWarningTaskByID,
  DeleteWarningInfo
} from '@/api/system'
import { deepClone } from '@/utils/index'

export default {
  name: 'Warning',
  components: { WarningContent, Contextmenu, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      loading: false,
      dialogVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        shop_no: '',
        order_by: '',
        direction: '',
        warning_content: '',
        warning_user_names: '',
        warning_contact: '',
        execute_period: ''
      }, // 搜索条件
      list: [],
      fieldConf: {},
      baseInfo: {},
      formdata1: {},
      activeTableRow: {},
      multipleSelection: [],
      loading1: false
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取查询列表数据
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const response = await GetWarningPageProcessinglist({
        ...this.listQuery,
        ...tableListQuery
      })
      if (response.data.res_status_code == 0) {
        this.list = response.data.res_content.data_list
        this.total = response.data.res_content.total_count
        this.fieldConf = response.data.res_content.field_conf
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0
        }
      } else {
        this.$message.error(response.data.res_message)
      }
      this.listLoading = false
    },
    // 获取下拉框数据
    getInfo() {
      GetBaseData({
        codetypes: 'warning_page_period,warning_page_contact'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    // 右键
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
      this.disabled = this.activeTableRow.stop_status == 0
    },
    // 编辑
    handleEdit(row) {
      this.dialogVisible = true
      this.$nextTick(() => {
        // this.formdata1 = Object.assign({}, row);
        this.$refs.WarningContent.getObjData(row.id)
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    async handleSave(execute) {
      await this.$refs.WarningContent.handleSure()
      if (execute) {
        this.loading1 = true
      } else {
        this.loading = true
      }
      this.formdata1.is_execute = execute
      const response = await UpdateWarningInfo(this.formdata1)
      if (response.data.res_status_code == 0) {
        this.dialogVisible = false
        this.getList()
        this.$message.success('保存成功')
      } else {
        this.$message.error(response.data.res_message)
      }
      this.loading = false
      this.loading1 = false
    },
    getFormData(val) {
      this.formdata1 = Object.assign(this.formdata1, val)
    },
    async triggerWarning(type) {
      let warning_ids
      if (type == 0) {
        warning_ids = [this.activeTableRow.id]
      } else {
        warning_ids = this.multipleSelection.map(item => {
          if (item) return item.id
        })
      }
      await this.$confirm('是否立刻触发预警?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      const response = await ExecuteWarningTaskByID({ warning_ids })
      if (response.data.res_status_code == 0) {
        this.$message.success('触发成功!')
        this.getList()
      } else {
        this.$message.error(response.data.res_message)
      }
    },
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    selectInit(row, index) {
      return true
    },
    handleSelectionChangeAll(data) {
      // let cpdata = deepClone(data);
    },
    selectChange() {},
    async handleDelete(row) {
      await this.$confirm('确认删除?', '确认删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      const response = await DeleteWarningInfo({ id: row.id })
      if (response.data.res_status_code == 0) {
        this.$message.success('删除成功!')
        this.getList()
      } else {
        this.$message.error(response.data.res_message)
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
