<!-- 品牌活动管理 -->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-form :model="listQuery" class="ruleForm">
        <el-select v-trim v-model="listQuery.brand_name" clearable filterable placeholder="请选择品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in brand_list" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name"/>
        </el-select>
        <el-select v-trim v-model="listQuery.create_user_id" clearable filterable placeholder="请选择创建人" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in create_user_list" :key="item.create_user_id" :label="item.create_user_name" :value="item.create_user_id"/>
        </el-select>
        <el-select v-trim v-model="listQuery.activity_status" clearable filterable placeholder="请选择活动状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in activity_status_list" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreateActive">新增活动</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleImport">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
        </el-button>
      </el-form>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="品牌名称" sortable="custom" prop="brand_name" align="left" >
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="活动说明" sortable="custom" prop="activity_description" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.activity_description }}</span>
        </template>
      </el-table-column>
      <el-table-column label="开始时间" sortable="custom" prop="activity_start_time" align="left">
        <template slot-scope="scope">
          <div>开始时间:{{ parseTime(scope.row.activity_start_time, '{y}-{m}-{d}') }}</div>
        </template>
      </el-table-column>
      <el-table-column label="结束时间" sortable="custom" prop="activity_start_time" align="left">
        <template slot-scope="scope">
          <div>结束时间:{{ parseTime(scope.row.activity_end_time, '{y}-{m}-{d}') }}</div>
        </template>
      </el-table-column>
      <el-table-column label="活动状态" sortable="custom" prop="activity_status" align="center" width="150">
        <template slot-scope="scope">
          <span v-if="scope.row.activity_status==0">未开始</span>
          <span v-if="scope.row.activity_status==1">进行中</span>
          <span v-if="scope.row.activity_status==2">已暂停</span>
          <span v-if="scope.row.activity_status==3">已结束</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人/时间" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <div>{{ scope.row.create_user_name }}</div>
          <div>{{ parseTime(scope.row.create_time) }}</div>
        </template>
      </el-table-column>
      <el-table-column label="更新人/时间" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <div>{{ scope.row.update_user_name }}</div>
          <div>{{ parseTime(scope.row.update_time) }}</div>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.activity_status==1" size="mini" icon="el-icon-video-pause" @click.native="handlePause(activeTableRow)">
          <span>暂停</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.activity_status==2" size="mini" icon="el-icon-video-play" @click.native="handlePlay(activeTableRow)">
          <span>开启</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 编辑需求 -->
    <el-dialog :title="titleType == 'edit' ? '修改品牌活动' : '新增品牌活动'" :visible.sync="dialogVisible" :append-to-body="true" width="700px">
      <el-form v-loading="dialogLoading" ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right" label-width="80px">
        <el-form-item label="品牌名称" prop="brand_name" >
          <el-select v-trim v-model="ruleForm.brand_name" clearable filterable placeholder="请选择品牌" style="width:100%;">
            <el-option v-for="item in brand_list" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name"/>
          </el-select>
        </el-form-item>
        <el-form-item label="活动时间" prop="time">
          <el-date-picker
            v-trim
            v-model="ruleForm.time"
            type="daterange"
            unlink-panels
            value-format="yyyy-MM-dd"
            style="width: 100%;"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"/>
        </el-form-item>
        <el-form-item label="活动说明" prop="activity_description">
          <el-input
            v-trim
            :rows="4"
            v-model="ruleForm.activity_description"
            type="textarea"
            placeholder="请输入活动说明"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </span>
    </el-dialog>
    <!-- 导入 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="导入品牌活动">
      <el-form ref="send" :model="formdata" :rules="formRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetBrandList } from '@/api/common'
import { GetBrandActivityManagementPageList, GetBrandActivityManagementCreateUserList, ImportBrandActivityManagement, EditBrandActivityManagement, DeleteBrandActivityManagementById, UpdateActivityStatusById } from '@/api/order'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'BrandActiveList',
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      dialogLoading: true, // 新增/编辑分销商loading
      titleType: 'create',
      dialogVisible: false,
      exampleFile: process.env.BASE_Download_API + 'Templates/brand_activity_management_import.xlsx',
      dialogUploadVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      brand_list: [], // 品牌下拉
      create_user_list: [], // 创建人下拉
      activity_status_list: [
        { label: '未开始', value: 0 },
        { label: '进行中', value: 1 },
        { label: '已暂停', value: 2 },
        { label: '已结束', value: 3 }
      ],
      ruleForm: {},
      rules: {
        brand_name: [
          { required: true, message: '请输入品牌名称', trigger: 'blur' }
        ],
        time: [
          { required: true, message: '请选择活动时间', trigger: 'change' }
        ],
        activity_description: [
          { required: true, message: '请输入活动说明', trigger: 'blur' }
        ]
      },
      formdata: {},
      formRules: {}
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },

  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,

    // 获取列表
    getList() {
      this.listLoading = true
      GetBrandActivityManagementPageList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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
    },
    getInfo() {
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBrandActivityManagementCreateUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.create_user_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 新增需求
    handleCreateActive() {
      this.titleType = 'create'
      this.dialogVisible = true
      this.ruleForm = Object.assign({}, {})
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate()
        this.dialogLoading = false
      })
    },
    // 修改需求
    handleEdit(row) {
      this.titleType = 'edit'
      this.dialogVisible = true
      this.dialogLoading = true
      this.$nextTick(() => {
        this.ruleForm = row
        this.$set(this.ruleForm, 'time', [this.ruleForm.activity_start_time, this.ruleForm.activity_end_time])
        this.$refs.ruleForm.clearValidate()
        this.dialogLoading = false
      })
    },
    // 提交需求
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.ruleForm.activity_start_time = this.ruleForm.time[0]
          this.ruleForm.activity_end_time = this.ruleForm.time[1]
          EditBrandActivityManagement(this.ruleForm).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogVisible = false
              this.getInfo()
              this.getList()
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
    // 导入button
    handleImport() {
      this.dialogUploadVisible = true
      this.$set(this.formdata, 'file_path', '')
    },
    changeFile(i) {
      this.formdata.file_path = i
    },
    // 提交导入
    submitFile() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          ImportBrandActivityManagement(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.getInfo()
              this.getList()
              this.dialogUploadVisible = false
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
    // 暂停
    handlePause(row) {
      this.$confirm('是否暂停活动?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        UpdateActivityStatusById({
          id: row.id,
          activity_status: 2
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '暂停成功！'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch((err) => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },
    // 开启
    handlePlay(row) {
      this.$confirm('是否开启活动?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        UpdateActivityStatusById({
          id: row.id,
          activity_status: 1
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '开启成功！'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },
    // 列表删除
    handleDelete(row) {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteBrandActivityManagementById({
            id: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    }
  }
}
</script>

<style lang="scss" scoped>
a {
  text-decoration: underline;
}
</style>
