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
          <el-input
            v-trim
            v-model="listQuery.file_name"
            placeholder="文件名称"
            clearable
            filterable
            class="filter-item wth_200"
          />
          <el-input
            v-trim
            v-model="listQuery.path"
            placeholder="分类路径"
            clearable
            filterable
            class="filter-item wth_200"
          />
          <el-select
            v-model="listQuery.template_status"
            class="filter-item wth_150"
            clearable
            placeholder="模板状态"
            filterable
          >
            <el-option
              v-for="item in baseInfo.general_upload_config_status_options"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.file_type"
            class="filter-item wth_150"
            clearable
            placeholder="模板类型"
            filterable
          >
            <el-option
              v-for="item in baseInfo.GeneralUploadFileType"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            v-waves
            class="filter-item primary-btn"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"/>
          <el-button
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            round
            type="primary"
            icon="el-icon-plus"
            @click="handleCreater">新建模板</el-button>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px"/>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :total="total"
      :list-loading="listLoading"
      :list-query="listQuery"
      :height="tableHeight"
      field-conf-method="ERPAssistant.Api.Controllers.GeneralUploadController.GetGeneralUploadConfigList"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation">
      <template slot="file_template_path" slot-scope="slotProps">
        <el-link
          :href="slotProps.row.file_template_path"
          class="lh-color"
          type="primary"
          target="_blank">点击下载</el-link>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-turn-off"
          @click.native="handleToggleStatus(activeTableRow)">
          <span>模板{{ +activeTableRow.template_status === 0 ?'禁用':'开启' }}</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-set-up"
          @click.native="handleUpdateTmplatePath(activeTableRow)">
          <span>分配路径</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <GeneralFileTemCreate
      ref="GeneralFileTemCreate"
      :type="type"
      :id="activeTableRow.id"
      @getList="getList"/>
    <el-dialog
      v-if="isShowPath"
      :visible.sync="isShowPath"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="修改分配路径"
      width="400px">
      <el-form
        ref="depForm"
        :model="formdata"
        :rules="rules"
        label-position="right" >
        <el-form-item label="路径" prop="path" label-width="50px">
          <el-select
            v-model.trim="formdata.path"
            :remote-method="getTemplatePathList"
            class="filter-item"
            remote
            filterable
            clearable
            allow-create
            placeholder="请选择分配路径">
            <el-option
              v-for="item in templatePathList"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button
          @click="closeTemplatePath">取消</el-button>
        <el-button
          :loading="submitLoading"
          type="primary"
          @click="updateTemplatePath">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetGeneralUploadConfigList,
  DeleteGeneralUploadConfig,
  ToggleTemplateStatus,
  QueryTemplatePath,
  UpdateTemplateFileCategoryPath
} from '@/api/toolBox/generalFileTemConf'
import { GetBaseData } from '@/api/common'
import { parseTime } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import GeneralFileTemCreate from './components/GeneralFileTemCreate'
import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'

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
    CommonTable
  },
  mixins: [resizableTableMixin],
  data() {
    const validatePath = (rule, value, callback) => {
      if (!value) {
        return callback(new Error('请选择路径'))
      }
      const pathSplits = value.split('/')
      const regRule = /^[a-zA-Z0-9_\/\.\-\u4e00-\u9fa5]+$/
      const isTrue = regRule.test(value)
      if (isTrue) {
        if (pathSplits.includes('')) {
          return callback(new Error('路径节点名称不能为空'))
        } else {
          return pathSplits.length > 4 ? callback(new Error('路径层级最高为4级')) : value.indexOf('/') < 0 ? callback(new Error('至少两级目录')) : callback()
        }
      } else {
        return !isTrue && callback(new Error('格式如下：“-，下滑线、文字、英文、数字、小数点”'))
      }
    }

    return {
      tableKey: 1,
      listLoading: false,
      baseInfo: {},
      list: [],
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        path: '',
        template_status: ''
      }, // 搜索条件
      type: 'create',
      activeTableRow: {},
      fieldConf: {},
      templatePathList: [],
      isShowPath: false,
      formdata: {
        path: ''
      },
      rules: { path: [{ validator: validatePath, trigger: ['blur', 'change'] }] },
      submitLoading: false
    }
  },
  created() {
    this.getInfo()
  },

  methods: {
    /**
     * @description: 获取下拉数据源
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes: 'general_upload_config_status_options,GeneralUploadFileType'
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
      this.getList()
    },

    /**
     * @description: 获取第一页列表数据
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 列表查询
     * @param {*}
     * @return {*}
     */
    getList() {
      this.listLoading = true
      GetGeneralUploadConfigList({ ...this.listQuery }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },

    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    handleCreater() {
      this.type = 'create'
      this.$refs['GeneralFileTemCreate'].handleOpen()
    },

    /**
     * @description: 编辑
     * @param {*}
     * @return {*}
     */
    async handleEdit() {
      this.type = 'edit'
      this.$nextTick()
      this.$refs['GeneralFileTemCreate'].handleOpen()
    },

    /**
     * @description: 删除
     * @param {Object} row - 当前行数据
     * @return {*}
     */
    handleDelete(row) {
      this.$confirm('确定删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteGeneralUploadConfig({ id: row.id }).then(response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {})
    },

    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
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
     * @description: 状态切换操作
     * @param {Object} row - 当前行数据
     * @return {*}
     */
    handleToggleStatus(row) {
      ToggleTemplateStatus({ templateId: row.id }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 状态切换操作
     * @param {Object} data - 当前行数据
     * @return {*}
     */
    handleUpdateTmplatePath(data) {
      const { path } = data
      this.$set(this.formdata, 'path', path)
      this.isShowPath = true
    },

    /**
     * @description: 关闭修改路径弹框
     * @param {*}
     * @return {*}
     */
    closeTemplatePath() {
      this.isShowPath = false
      this.templatePathList = []
      this.$set(this.formdata, 'path', '')
    },

    /**
     * @description: 保存修改的路径
     * @param {*}
     * @return {*}
     */
    updateTemplatePath() {
      const { path } = this.formdata
      this.$refs['depForm'].validate(valid => {
        if (valid) {
          this.submitLoading = true
          UpdateTemplateFileCategoryPath({ templateId: this.activeTableRow.id, path }).then(response => {
            this.submitLoading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功!'
              })
              this.closeTemplatePath()
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },

    /**
     * @description: 获取模板下拉数据源
     * @param {*} query
     * @return {*}
     */
    getTemplatePathList(query, cb) {
      if (query === '') {
        this.templatePathList = []
        return
      }
      const listQueryData = {
        page_no: 1,
        page_size: 99999,
        path: query
      }
      QueryTemplatePath({
        ...listQueryData
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.templatePathList = response.data.res_content
        } else {
          this.templatePathList = []
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    parseTime
  }
}
</script>
