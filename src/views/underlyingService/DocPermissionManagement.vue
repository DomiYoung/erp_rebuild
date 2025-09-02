<!-- 文件权限管理 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.FileDirectoryId" class="filter-item" clearable filterable placeholder="文件目录" style="width: 180px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in fileDirtoryList" :key="item.id" :label="item.className" :value="item.id"/>
          </el-select>
          <el-select v-trim v-model="listQuery.FileAccessPermission" class="filter-item" clearable filterable placeholder="权限" style="width: 120px;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in sharePermissionsList" :key="item.value" :label="item.name" :value="item.value"/>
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
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <!-- 编辑 -->
    <el-dialog :title="type=='create'?'新增权限':'修改权限'" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" :close-on-click-modal="false" label-width="50px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="权限" prop="powerType">
              <el-select v-trim v-model="formdata.powerType" filterable clearable placeholder="权限" class="w100">
                <el-option v-for="item in sharePermissionsList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.powerType === '2'" :span="24">
            <el-form-item label="时效" prop="visitLimitTime">
              <el-input v-trim v-model="formdata.visitLimitTime" placeholder="时效">
                <span
                  slot="suffix"
                  style="height: 100%; display: inline-block; color: #000; font-size: 13px; margin-top: 5px;">天</span>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div v-if="formdata.powerType === '2'">有效期自文件上传时开始计算</div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="submitBtnLoading" type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetFileAccessPermission, GetFileClassDirtory, fileclasspower } from '@/api/underlyingService'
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
        order_by: ''
      }, // 搜索条件
      list: Object.freeze([]),
      activeTableRow: {},
      field_conf: {
        function_method: 'JinJia.FILE.API.Controllers.FileSYSController.GetFileAccessPermission'
      },
      action_flag: [
        { label: '全部状态', value: '' },
        { label: '停用', value: '0' },
        { label: '正常', value: '1' }
      ],
      type: 'create',
      multipleSelection: [],
      fileDirtoryList: Object.freeze([]),
      sharePermissionsList: Object.freeze([]),
      dialogFormVisible: false,
      submitBtnLoading: false,
      formdata: {
        id: '',
        powerType: '',
        visitLimitTime: ''
      },
      rules: {
        powerType: [{ required: true, message: '请选择权限', trigger: 'change' }],
        visitLimitTime: [{ required: true, message: '请填写时效', trigger: 'blur' }]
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
        this.listQuery.sdate_create = this.listQuery.createTime[0]
        this.listQuery.sdate_create = this.listQuery.createTime[1]
      } else {
        this.listQuery.sdate_create = ''
        this.listQuery.edate_create = ''
      }
    },
    async getInfo() {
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
    },
    // 获取列表
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.initListQuery()
      GetFileAccessPermission({ ...this.listQuery, ...tableListQuery }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          // this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleEdit(row) {
      this.type = 'edit'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
        this.$set(this.formdata, 'powerType', row.fileAccessPermissionId + '')
        this.$set(this.formdata, 'visitLimitTime', row.visitLimitTime)
        this.$set(this.formdata, 'id', row.fileDirectoryId)
      })
    },
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.submitBtnLoading = true
          fileclasspower(this.formdata).then(res => {
            this.submitBtnLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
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
