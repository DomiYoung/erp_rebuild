<!-- 通用文件模板配置 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.templateId"
            :remote-method="getQueryTemplateList"
            class="filter-item"
            clearable
            style="width: 150px;"
            placeholder="请选择模板名"
            filterable
            remote
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in templateList"
              :key="item.template_id"
              :label="item.template_name"
              :value="item.template_id"/>
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.path"
            placeholder="分类路径"
            clearable
            filterable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-trim
            v-model="listQuery.roleCode"
            :remote-method="getQueryRoleList"
            class="filter-item"
            clearable
            style="width: 150px;"
            placeholder="请选择角色名"
            filterable
            remote
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in roleList"
              :key="item.role_code"
              :label="item.role_name"
              :value="item.role_code"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"/>
        </div>
      </AdvancedSearch>
    </div>
    <el-row :gutter="10">
      <el-col :span="14" >
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          field-conf-method="ERPAssistant.Api.Controllers.GeneralUploadController.GetGeneralUploadTemplateForRoleList"
          height="72vh"
          @refresh="getList"
          @rowClick="rowClick"
          @rightMenuOperation="rightMenuOperation">
          <!-- 操作 -->
          <template slot-scope="scope" slot="operate">
            <el-button
              round
              type="primary"
              @click.prevent="setTemplateRole(1)">新增角色</el-button>
            <el-button
              round
              type="primary"
              @click.prevent="setTemplateRole(2)">复用模板角色</el-button>
          </template>
        </CommonTable>
      </el-col>
      <el-col :span="10">
        <el-table
          v-loading="roleListLoading"
          ref="table"
          :key="tableKey"
          :data="tempRoleList"
          height="72vh"
          class="tableStyle2"
          style="width: 100%;"
          border
          fit
          highlight-current-row
          stripe
          header-cell-class-name="headerstyle2"
          @row-contextmenu = "getRowContextmenu"
        >
          <el-table-column
            label="角色名称"
            prop="file_name"
            align="left"
            width="230">
            <template slot-scope="scope">
              <span>{{ scope.row.role_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="状态" prop="status" align="left" >
            <template slot-scope="scope">
              <el-switch
                v-model="scope.row.status"
                :active-value="0"
                :inactive-value="1"
                active-color="#13ce66"
                inactive-color="#7F7F7F"
                @change="toggleStatus($event, scope.row, 1)"
              />
            </template>
          </el-table-column>
          <el-table-column label="上传功能" prop="can_upload" align="left" >
            <template slot-scope="scope">
              <el-switch
                v-if="scope.row.status<1"
                v-model="scope.row.can_upload"
                :active-value="0"
                :inactive-value="1"
                active-color="#13ce66"
                inactive-color="#7F7F7F"
                @change="toggleStatus($event, scope.row, 3)"
              />
            </template>
          </el-table-column>
          <el-table-column label="查看全部文件" prop="can_inspect" align="left" >
            <template slot-scope="scope">
              <el-switch
                v-if="scope.row.status<1"
                v-model="scope.row.can_inspect"
                :active-value="0"
                :inactive-value="1"
                active-color="#13ce66"
                inactive-color="#7F7F7F"
                @change="toggleStatus($event, scope.row, 2)"
              />
            </template>
          </el-table-column>
        </el-table>
        <pagination
          v-show="roleTotal>0"
          :total="roleTotal"
          :page.sync="roleListQuery.page_no"
          :limit.sync="roleListQuery.page_size"
          @pagination="getCurrentRole" />
      </el-col>
    </el-row>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log
            :id="activeTableRow.id"
            title="操作日志"
            show-type="text"
            type="general_upload_config_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <Contextmenu ref="roleMenu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete"
        >
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log
            :id="roleActiveRow.id"
            title="操作日志"
            show-type="text"
            type="general_file_template_role_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <GeneralFileTemCreate
      ref="GeneralFileTemCreate"
      :type="type"
      :id="activeTableRow.id"
      @getList="getList"/>

    <el-dialog
      v-if="isShowRole"
      :visible.sync="isShowRole"
      :close-on-click-modal="false"
      :append-to-body="true"
      :title="currentRow.opType === 1?'新增角色':'复用模板角色'"
      width="800px">
      <div
        v-if="currentRow.opType === 1"
        class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          :is-show-more="false"
          class="filter-item"
          @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input
              v-trim
              v-model="roleSourceListQuery.role_code"
              placeholder="请输入角色代码"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="getRoleList"
            />
            <el-input
              v-trim
              v-model="roleSourceListQuery.role_name"
              placeholder="请输入角色名称"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="getRoleList"
            />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="getRoleList"/>
          </div>
        </AdvancedSearch>
      </div>
      <template v-if="currentRow.opType === 1">
        <el-table
          v-loading="roleSourceListLoading"
          ref="table"
          :key="tableKey"
          :data="roleSourceList"
          height="400px"
          class="tableStyle2"
          border
          fit
          highlight-current-row
          stripe
          header-cell-class-name="headerstyle2"
          @selection-change="handleSelectionChange"
        >
          <!-- opType 1新增角色 2复用模板角色  -->
          <template>
            <el-table-column
              type="selection"
              width="40"/>
            <el-table-column
              label="角色名称"
              prop="role_name"
              align="left"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.role_name }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="角色代码"
              prop="role_code"
              align="left"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.role_code }}</span>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <pagination
          v-show="roleSourceTotal>0"
          :total="roleSourceTotal"
          :page.sync="roleSourceListQuery.page_no"
          :limit.sync="roleSourceListQuery.page_size"
          @pagination="getRoleList" />
      </template>
      <el-form
        v-else
        ref="auditForm"
        :model="formData"
        :rules="rules"
        label-position="right" >
        <el-form-item label="模板名" prop="template_id">
          <el-select
            v-trim
            v-model="formData.template_id"
            :remote-method="getQueryTemplateList"
            class="filter-item"
            clearable
            style="width: 300px;"
            placeholder="请选择模板名"
            filterable
            remote
          >
            <el-option
              v-for="item in templateList"
              :key="item.template_id"
              :label="item.template_name"
              :value="item.template_id"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeTemplatePath">取消</el-button>
        <el-button
          :disabled="currentRow.opType === 1 && multiRoleList.length<=0"
          :loading="saveRoleLoading"
          type="primary"
          @click="setTempRole">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetGeneralUploadTemplateForRoleList,
  GetTemplateAndRoleByTemplateId,
  SaveTemplateAndRoleRelationship,
  GetRolesForTemplateByCodeOrName,
  DeleteRelationshipBetweenTemplateAndRole,
  ToggleStatusBetweenTemplateAndRole,
  GetAllTemplate,
  CopyTemplateRoleToAnotherTemplate
} from '@/api/toolBox/generalFileRoleConf'

import { GetBaseData } from '@/api/common'
import { GetRoleList } from '@/api/system'
import { parseTime } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import GeneralFileTemCreate from './components/GeneralFileTemCreate'
import CommonTable from '@/components/CommonTable'
import Log from '@/components/Log'

export default {
  name: 'GeneralFileTemConf',
  directives: {
    waves
  },
  components: {
    Contextmenu,
    Pagination,
    AdvancedSearch,
    GeneralFileTemCreate,
    CommonTable,
    Log
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 1,
      listLoading: false,
      baseInfo: {},
      list: [],
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        path: ''
      }, // 搜索条件
      type: 'create',
      activeTableRow: {},
      fieldConf: {},
      roleList: [],
      tempRoleList: [],
      roleListLoading: false,
      roleListQuery: {
        page_no: 1,
        page_size: 50
      },
      roleTotal: 0,
      isShowRole: false,
      multipleSelection: [],
      currentRow: {}, // 当前点击的这条数据
      roleBindTemp: {}, // 模板对应的角色
      roleSourceList: [],
      roleSourceTotal: 0,
      roleSourceListQuery: {
        page_no: 1,
        page_size: 50
      },
      roleSourceListLoading: false,
      multiRoleList: [],
      radio: '',
      roleActiveRow: {}, // 当前选中角色行
      templateList: [],
      formData: {}, // 返回数据 备注
      rules: {
        template_id: [
          {
            required: true, message: '请选择模板', trigger: 'change'
          }
        ]
      },
      saveRoleLoading: false
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {
  },
  methods: {
    async getInfo() {
      await GetBaseData({
        codetypes: 'general_upload_config_status_options'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 远程搜索角色
     * @param {*} query
     * @return {*}
     */
    getQueryRoleList(query) {
      GetRoleList({
        role_name: query,
        page_size: 99999,
        page_no: 1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const { data_list } = response.data.res_content
          this.roleList = data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 远程搜索模板
     * @param {*} query
     * @return {*}
     */
    getQueryTemplateList(query) {
      GetAllTemplate({
        template_name: query,
        page_size: 99999,
        page_no: 1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.templateList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList(data = {}) {
      this.listLoading = true
      const { tableListQuery = {}} = data
      // 模板列表重新获取或者刷新的时候 右侧角色数据清空
      this.activeTableRow = {}
      this.tempRoleList = []
      this.roleTotal = 0
      GetGeneralUploadTemplateForRoleList({ ...this.listQuery, ...tableListQuery }).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 删除角色与模板的关联
     * @param {*} row
     * @return {*}
     */
    handleDelete(row) {
      this.$confirm('确定删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteRelationshipBetweenTemplateAndRole({
          template_id: this.activeTableRow.id,
          role_code: this.roleActiveRow.role_code
        }).then(response => {
          this.listLoading = false
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getCurrentRole()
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
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.update_time = ''
      this.handleFilter()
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
     * @description: 点击当前行操作
     * @param {*} childProps
     * @return {*}
     */
    rowClick(childProps) {
      const { row, column, event } = childProps
      this.activeTableRow = row
      this.getCurrentRole()
    },
    /**
     * @description: 获取当前行对应的角色数据
     * @param {*} row
     * @return {*}
     */
    getCurrentRole(row) {
      this.roleListLoading = true
      GetTemplateAndRoleByTemplateId({ template_id: this.activeTableRow.id, ...this.roleListQuery }).then(response => {
        this.roleListLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count } = response.data.res_content
          this.tempRoleList = data_list
          this.roleTotal = total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 设置角色
     * @return {*}
     */
    setTempRole() {
      let params = {}
      const { opType } = this.currentRow
      if (opType === 1) {
        const ids = this.multiRoleList.length > 0 && this.multiRoleList.map(item => item.role_code)
        params = {
          template_id: this.activeTableRow.id,
          role_code_list: ids || []
        }
      } else {
        // 将origin_template_id的角色复制给target_template_id
        params = {
          origin_template_id: this.formData.template_id, //
          target_template_id: this.activeTableRow.id //
        }
      }
      if (opType === 2) {
        this.$refs.auditForm.validate((valid) => {
          if (!valid) {
            return false
          } else {
            this.copyTemplateRoleToAnotherTemplate(params)
          }
        })
      } else {
        this.saveRoleTemplateLink(params)
      }
    },
    /**
     * @description: 模板角色关联操作
     * @param {*} params
     * @return {*}
     */
    saveRoleTemplateLink(params) {
      this.saveRoleLoading = true
      SaveTemplateAndRoleRelationship({ ...params }).then(response => {
        this.saveRoleLoading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.closeTemplatePath()
          this.getCurrentRole()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 复制模板
     * @param {*} params
     * @return {*}
     */
    copyTemplateRoleToAnotherTemplate(params) {
      this.saveRoleLoading = true
      CopyTemplateRoleToAnotherTemplate({ ...params }).then(response => {
        this.saveRoleLoading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.closeTemplatePath()
          this.getCurrentRole()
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
     * @param {*} row
     * @return {*}
     */
    getCurrentRow(row) {
      this.roleBindTemp = row
    },
    /**
     * @description: 设置、复用模板角色
     * @param {*} type 1 新增模板角色 2 复用模板角色
     * @return {*}
     */
    setTemplateRole(type) {
      this.$set(this.currentRow, 'opType', type)
      this.isShowRole = true
      this.roleBindTemp = {}
      this.multiRoleList = []
      this.getRoleList()
    },
    /**
     * @description: 获取角色列表
     * @return {*}
     */
    getRoleList() {
      this.roleSourceListLoading = true
      GetRolesForTemplateByCodeOrName({ template_id: this.activeTableRow.id, ...this.roleSourceListQuery }).then(response => {
        this.roleSourceListLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count } = response.data.res_content
          this.roleSourceList = data_list
          this.roleSourceTotal = total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 关闭设置角色弹窗
     * @return {*}
     */
    closeTemplatePath() {
      this.$set(this.currentRow, 'opType', 0)
      this.isShowRole = false
      this.roleSourceListQuery = {
        page_no: 1,
        page_size: 50
      }
      this.$set(this.formData, 'template_id', '')
      this.templateList = []
    },
    handleSelectionChange(data) {
      this.multiRoleList = data
    },
    /**
     * @description: 开关角色权限功能
     * @return {*}
     */
    toggleStatus(value, row, type) {
      ToggleStatusBetweenTemplateAndRole({
        operation_type: type,
        template_id: this.activeTableRow.id,
        role_code: row.role_code
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.getCurrentRole()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 当前选中角色行
     * @param {*} data
     * @return {*}
     */
    getRowContextmenu(row, column, event) {
      this.$refs.roleMenu.openMenu(row, column, event)
      this.roleActiveRow = row
    },
    parseTime
  }
}
</script>
