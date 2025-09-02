<!-- 通用文件上传 -->
<template>
  <div>
    <el-tabs v-model="activeName" type="card" @tab-click="handleTabClick">
      <el-tab-pane label="全部文件" name="allFile"/>
      <el-tab-pane label="我上传的文件" name="myUploadFile"/>
    </el-tabs>
    <div class="app-container">
      <el-row :gutter="6">
        <el-col :span="3" class="tree-container">
          <el-row>
            <span class="title">
              分类路径
            </span>
          </el-row>
          <el-row>
            <el-input
              v-trim
              v-model="filterText"
              prefix-icon="el-icon-search"
              placeholder="请输入"
              class="filterInput"
            />
          </el-row>
          <el-row class="btn-container">
            <el-button
              type="text"
              style="width: 100%;text-align: left;"
              icon="el-icon-collection"
              @click="handleAllFilter"
            >
              全部
            </el-button>
          </el-row>
          <el-row
            v-loading="treeListLoading"
            class="tree-node_container"
          >
            <el-tree
              ref="tree"
              :data="treeNodeList"
              :props="defaultProps"
              :filter-node-method="filterNode"
              node-key="id"
              class="filter-tree"
              default-expand-all
              @node-click="treenodeClick"
            >
              <span slot-scope="{ node, data }" class="tree-node_text">
                <i
                  v-if="data.children !== undefined"
                  class="el-icon-folder" ></i>
                {{ node.label }}
              </span>
            </el-tree>
          </el-row>
        </el-col>
        <el-col :span="21" class="right-table_container">
          <div class="filter-container">
            <AdvancedSearch
              ref="advancedSearch"
              :is-show-more="false"
              class="filter-item"
              @clearQuery="clearQuery"
            >
              <div slot="searchHeader">
                <el-select
                  v-trim
                  v-model="listQuery.config_id"
                  :remote-method="getTemplateInfoForCurrentUser"
                  class="filter-item"
                  filterable
                  clearable
                  remote
                  placeholder="请选择模板"
                  @change="handleQueryTemplateChange"
                >
                  <el-option
                    v-for="item in configList"
                    :key="item.template_id"
                    :label="item.template_name"
                    :value="item.template_id"
                  />
                </el-select>
                <el-input
                  v-trim
                  v-model="listQuery.file_name"
                  class="filter-item"
                  clearable
                  placeholder="文件名称"
                  style="width:180px;"
                />
                <el-select
                  v-trim
                  v-model="listQuery.deal_status"
                  class="filter-item"
                  filterable
                  clearable
                  placeholder="处理状态"
                  style="width: 150px"
                >
                  <el-option
                    v-for="item in baseInfo.GeneralUploadDealStatus"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
                <el-input
                  v-trim
                  v-model="listQuery.creator"
                  class="filter-item"
                  clearable
                  placeholder="创建人"
                  style="width:100px;"
                />
                <el-date-picker v-trim v-model="listQuery.create_time_from" type="date" style="width:150px" class="filter-item" value-format="yyyy-MM-dd" placeholder="创建时间起" />
                <el-date-picker v-trim v-model="listQuery.create_time_to" type="date" style="width:150px" class="filter-item" value-format="yyyy-MM-dd" placeholder="创建时间止" />
                <el-tooltip v-if="description" placement="top" effect="light">
                  <div slot="content">{{ description }}</div>
                  <i class="el-icon-info">模板描述</i>
                </el-tooltip>
              </div>
              <div slot="searchButton" class="searchButton">
                <div>
                  <el-button
                    v-waves
                    class="filter-item primary-btn"
                    type="primary"
                    icon="el-icon-search"
                    @click="handleFilter"
                  />
                </div>
                <div>
                  <el-button
                    v-waves
                    class="filter-item primary-btn hasIcon-btn"
                    round
                    type="primary"
                    icon="el-icon-plus"
                    @click="handleUpload"
                  >上传文件</el-button
                  >
                </div>
              </div>
              <div slot="searchList" class="filter-container">
                <el-form
                  ref="searchForm"
                  :model="listQuery"
                  label-position="right"
                  label-width="100px"
                />
              </div>
            </AdvancedSearch>
          </div>
          <CommonTable
            ref="table"
            :list="list"
            :list-query="listQuery"
            :total="total"
            :list-loading="listLoading"
            :height="tableHeight"
            field-conf-method="ERPAssistant.Api.Controllers.GeneralUploadController.GetGeneralUploadFileInfoPageList"
            style="padding-top: 10px"
            @refresh="getList"
            @rightMenuOperation="rightMenuOperation"
          >
            <template slot="file_name" slot-scope="scope">
              <span class="cp linkcolor" @click="handleView(scope.row)">{{ scope.row.file_name }}</span>
            </template>
            <template slot="progress_num" slot-scope="scope">
              <el-progress
                :percentage="precisePrecent(scope.row)"
                :text-inside="true"
                :stroke-linecap="'square'"
                :format="formatPrecent(scope.row)"
                :stroke-width="26"
                text-color="#3e84e9"
                color="#c6e2ff"/>
            </template>
            <template slot="download_file" slot-scope="scope">
              <el-link
                v-if="scope.row.file_url"
                :href="scope.row.file_url && scope.row.file_url.indexOf('://')>=0 ? scope.row.file_url : (upyun + scope.row.file_url)"
                class="lh-color"
                type="primary"
                target="_blank"
              >点击下载</el-link>
            </template>
            <template slot-scope="scope" slot="deal_status">
              <div v-if="!scope.row.error_message">
                <span>{{ dealName(scope.row.deal_status) }}</span>
              </div>
              <el-tooltip
                v-else
                :content="scope.row.error_message"
                :open-delay="300"
                class="item"
                effect="light"
                placement="top-start"
              >
                <span>{{ dealName(scope.row.deal_status) }}</span>
              </el-tooltip>
            </template>
          </CommonTable>
        </el-col>
      </el-row>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-view"
            @click.native="handleView(activeTableRow)"
          >
            <span>查看</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-delete"
            @click.native="handleDelete(activeTableRow)"
          >

            <span>删除</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-download"
            @click.native="handleDownload(activeTableRow)"
          >
            <span>导出</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
          >
            <Log
              :id="activeTableRow.id"
              title="操作日志"
              show-type="text"
              type="general_upload_file_info_tbl"
            />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <el-dialog
        v-if="dialogFormVisible"
        :title="type == 'create' ? '新增' : '编辑'"
        :visible.sync="dialogFormVisible"
        :append-to-body="true"
        :close-on-click-modal="false"
        width="600px"
      >
        <el-form
          ref="ruleForm"
          :model="formdata"
          :rules="templateRules"
          label-width="100px"
          class="demo-ruleForm"
        >
          <el-row>
            <el-col :span="12">
              <el-form-item label="选择模板" prop="temp_id">
                <el-select
                  v-trim
                  v-model="formdata.temp_id"
                  :remote-method="getTemplateInfoForCurrentUser"
                  class="filter-item"
                  filterable
                  clearable
                  remote
                  placeholder="请选择模板"
                  @change="handleTemplateChange"
                >
                  <el-option
                    v-for="item in configList"
                    :key="item.template_id"
                    :label="item.template_name"
                    :value="item.template_id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row v-if="formdata.temp_id">
            <el-col :span="12">
              <el-form-item label=" " prop="">
                <a :href="exampleFile" target="view_window">
                <i class="el-icon-document"></i>下载模板</a
                >
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <!-- 字段 上传 -->
            <el-col :span="12">
              <el-form-item label="上传文件" prop="file_path">
                <!-- <UploadFile
                  id="logo1"
                  :files="formdata.file_path"
                  :accepted-files="'.xlsx,.xls,.csv'"
                  :max-files="1"
                  @changeFile="changeFile"
                /> -->
                <UploadFileV1
                  id="logo"
                  :files="formdata.file_list"
                  :accepted-files="'.xlsx,.xls,.csv'"
                  :version="2"
                  :max-files="1"
                  class-name1="OAK"
                  class-name2="GeneralUploadFileManager"
                  @changeFileList="changeFileList"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button
            :loading="btnloading"
            type="primary"
            @click="submitApply('ruleForm')"
          >保存</el-button
          >
        </div>
      </el-dialog>
    </div>
  </div>

</template>

<script>
import { mapGetters } from 'vuex'
import { GetBaseData } from '@/api/common'
import {
  GetGeneralUploadFileInfoPageList,
  GeneralUploadFile,
  GeneralUploadFile_New,
  DeleteUploadFile,
  ExportFileInfoDetailPageList,
  GetFileCategoryTree,
  GetTemplateInfoForCurrentUser
} from '@/api/toolBox/GeneralFileUpload'
import { parseTime, number_format, excClac } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import Log from '@/components/Log'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import UploadFileV1 from '@/components/UploadFileV1'
import numberPrecision from 'number-precision'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'GeneralFileUpload',
  directives: {
    waves
  },
  components: { Contextmenu, Pagination, AdvancedSearch, UploadFile, Log, CommonTable, UploadFileV1 },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableKey: 1,
      listLoading: false,
      dialogFormVisible: false,
      btnloading: false,
      list: [],
      total: 0,
      treeNodeList: [],
      defaultProps: {
        children: 'children',
        label: 'label'
      },
      listQuery: {
        create_time_from: this.getDate(-7), // 一周前
        create_time_to: this.getDate(0), // 当天
        page_size: 50,
        page_no: 1,
        tab: 0 // 0 表示全部文件 1 表示我上传的文件
      }, // 搜索条件
      type: 'create',
      activeTableRow: {},
      configList: [],
      description: '', // 模板描述
      formdata: {
        temp_id: '',
        file_path: ''
      },
      rules: {
        // temp_id: [{ required: true, message: '请选择模板', trigger: 'change' }],
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      exampleFile: '', // 模板下载地址
      baseInfo: {},
      activeName: 'allFile', //
      treeListLoading: false, // 树的loading
      filterText: ''
    }
  },
  computed: {
    ...mapGetters(['name', 'userinfo']),
    upyun() {
      return process.env.BASE_CDN_API
    },
    templateRules() {
      const rules = this.rules
      const isDeveloper = this.userinfo.roles.some(item => item.role_code === 'developer')
      rules['temp_id'] = !isDeveloper ? [{ required: true, message: '请选择模板', trigger: 'change' }] : []
      return rules
    }
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val)
    }
  },
  created() {
    this.getInfo()
    this.getTreeNodeList()
  },
  methods: {
    parseTime,
    number_format,
    excClac,
    // 获取从当前日期偏移指定天数的日期
    getDate(days) {
      const date = new Date()
      date.setDate(date.getDate() + days)
      return date.toISOString().split('T')[0] // 格式化为'yyyy-MM-dd'
    },

    /**
     * @description: 查询列表
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 点击全部查询
     * @return {*}
     */
    handleAllFilter() {
      this.$set(this.listQuery, 'file_category_node_id', '')
      this.treeNodeCode = ''
      this.handleFilter()
      this.getTreeNodeList()
    },

    /**
     * @description: 获取下拉数据源
     * @param {*}
     * @return {*}
     */
    getInfo() {
      // 处理状态
      GetBaseData({
        codetypes: 'GeneralUploadDealStatus'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
          this.handleAllFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取列表数据
     * @param {*}
     * @return {*}
     */
    getList() {
      this.listLoading = true
      GetGeneralUploadFileInfoPageList({ ...this.listQuery }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    /**
     * @description: 左侧模板对应的文件树
     * @return {*}
     */
    getTreeNodeList() {
      this.treeListLoading = true
      const params = {
        tab: this.listQuery.tab
      }
      // tab: this.listQuery.tab
      GetFileCategoryTree(params).then(res => {
        this.treeListLoading = false
        if (+res.data.res_status_code === 0) {
          this.treeNodeList = res.data.res_content || []
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch((err) => {
        console.log('树节点', err)
      })
    },

    dealName(status) {
      const record = this.baseInfo.GeneralUploadDealStatus.filter(
        item => item.value == status
      )
      return record[0].name
    },

    handleUpload() {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.configList = []
        this.$set(this.formdata, 'temp_id', '')
        this.$set(this.formdata, 'file_path', '')
        this.$set(this.formdata, 'file_list', [])
        this.$refs['ruleForm'].clearValidate()
      })
    },

    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.btnloading = true
          const apiMap = {
            'GeneralUploadFile': GeneralUploadFile,
            'GeneralUploadFile_New': GeneralUploadFile_New
          }
          const api = this.formdata.temp_id ? 'GeneralUploadFile' : 'GeneralUploadFile_New'

          const params = {
            file_id: this.formdata.file_id,
            temp_id: this.formdata.temp_id,
            file_path: this.formdata.file_path
          }
          apiMap[api](params).then(response => {
            this.btnloading = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.handleAllFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },

    handleDelete(row) {
      this.$confirm('确定删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteUploadFile({ id: row.id }).then(response => {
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
        })
        .catch(() => {})
    },

    // 明细
    handleView(record) {
      this.$router.push({
        path: 'GeneralFileUploadDetail',
        query: {
          id: record.id,
          config_id: record.config_id,
          parent_t: this.$route.query.t,
          t: +new Date(),
          backUrl: 'generalFileUpload'
        }
      })
    },

    // 右键导出
    handleDownload(row) {
      ExportFileInfoDetailPageList({ id: row.id }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 查询模板
     * @param {*} val
     * @return {*}
     */
    handleTemplateChange(val) {
      if (!val) return (this.exampleFile = '')
      const record = this.configList.filter(item => item.template_id === val)
      this.$set(this.formdata, 'temp_id', val)
      this.exampleFile = record[0].file_template_path
    },

    /**
     * @description: 查询模板数据源
     * @param {*} val
     * @return {*}
     */
    handleQueryTemplateChange(val) {
      if (!val) return (this.description = '')
      this.$set(this.listQuery, 'config_id', val)
      const record = this.configList.filter(item => item.template_id === val)
      this.description = record[0].description
      this.exampleFile = record[0].file_template_path
    },

    changeFileList(i) {
      const { file_id, file_url } = i[0]
      this.$set(this.formdata, 'file_path', file_url)
      this.$set(this.formdata, 'file_list', i)
      this.$set(this.formdata, 'file_id', file_id)
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.update_time = ''
      this.handleFilter()
    },

    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 标签页点击
     * @return {*}
     */
    handleTabClick(tab, event) {
      const { name } = tab
      this.$set(this.listQuery, 'tab', name === 'allFile' ? 0 : 1)
      this.description = ''
      this.$set(this.listQuery, 'config_id', '')
      this.configList = []
      this.filterText = ''
      this.handleAllFilter()
    },

    filterNode(value, data) {
      if (!value) return true
      return data.label.indexOf(value) !== -1
    },

    /**
     * @description: 树节点
     * @param {*} data
     * @param {*} node
     * @param {*} item
     * @return {*}
     */
    treenodeClick(data, node, item) {
      this.treeNodeCode = data.id
      this.$set(this.listQuery, 'file_category_node_id', data.id)
      this.$set(this.listQuery, 'config_id', '')
      this.description = ''
      this.configList = []
      this.handleFilter()
    },

    /**
     * @description: 远程搜索模板
     * @param {*} query
     * @return {*}
     */
    getTemplateInfoForCurrentUser(query) {
      let params = {}
      params = {
        template_name: query,
        file_category_node_id: (this.dialogFormVisible ? '' : this.treeNodeCode),
        filter: this.dialogFormVisible ? 1 : 0
      }
      !this.dialogFormVisible && (params['tab'] = this.listQuery.tab)
      GetTemplateInfoForCurrentUser(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.configList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 展示已处理明细行数/总明细行数
     * @param {*} row - 当前行数据
     * @return {*} 已处理明细行数/总明细行数
     */
    formatPrecent(row) {
      return () => { return `${row.progress_num}/${row.total_num}` }
    },

    /**
     * @description: 进度条百分比计算
     * @param {*} row - 当前行数据
     * @return {*} 百分比
     */
    precisePrecent(row) {
      const completion_rate = this.excClac(row.progress_num, row.total_num)
      return numberPrecision.times(completion_rate, 100)
    }
  }
}
</script>
<style lang="scss" scoped>
/* 点击后的当前节点的样式 */
.tree-container {
  .title {
    font-weight: bold;

  }
  /deep/ .tree-node_text {
    font-size: 12px;
  }
  /deep/ .el-tree-node.is-current > .el-tree-node__content {
    background: #B8CFCE;
  }

  /deep/ .el-tree {
    .el-tree-node {
      border-left: none;
      border-right: none;
      &:last-child {
        border-bottom: none;
      }
    }
    > .el-tree-node {
      border-top: none;
    }
  }
  .tree-node_container {
    overflow: auto;
    height: 60vh;
  }
}

/deep/ .filterInput {
  margin: 14px 0;
  .el-input__inner {
    border-radius: 14px;
  }
}

.btn-container {
  border: 1px solid #DCDFE6;
  border-top: none;
  border-left: none;
  border-right: none;
  margin-bottom: 6px;
  padding-bottom: 4px;
  .el-button--text {
    margin-top: 0;
  }
}

/deep/ .filter-container {
  padding-bottom: 0;
}

/deep/ .advancedBtn  {
  margin-top: 0
}

/deep/ .app-container {
  padding: 0px 20px;
}
.right-table_container {
  padding-top: 32px;
}

</style>
