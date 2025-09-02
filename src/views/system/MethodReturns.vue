<template>
  <div class="app-container method-returns-wapper">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.function_name" placeholder="方法名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.function_method" placeholder="方法(唯一)" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.field_name" placeholder="列名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="方法名" sortable="custom" prop="function_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.function_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="方法(唯一)" sortable="custom" prop="function_method" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.function_method }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="创建时间" sortable="custom" prop="create_time" align="center"/>
      <el-table-column :formatter="parseTime" label="修改时间" sortable="custom" prop="update_time" align="center"/>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow,'edit')">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document-copy" @click.native="handleEdit(activeTableRow,'copy')">
          <span>复制</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" width="100%">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label="方法名" prop="function_name">
              <el-input v-trim v-model="formdata.function_name" placeholder="方法名"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="方法(唯一)" prop="function_method">
              <el-input v-trim v-model="formdata.function_method" placeholder="方法(唯一)"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-button v-waves class="handle-add-new-col" @click="handleAddNewCol">+ 添加更多table列</el-button>
            <el-button v-waves class="handle-add-new-col" @click="handleInitialize">初始化</el-button>
            <el-popover placement="left" title="代码案例" width="675" trigger="hover">
              <img :src="BASE_CDN_API+'/erpapi/Uploads/20210204/image863b0ab0cb8741ab82ef810fe8a31e0b_50266103-c47d-4d86-8b32-9baeeb90889f.png'" alt=""/>
              <code>
                ///
                <summary>
                  /// 创建人 /// </summary>
                [FieldConfig(Description = "创建人")] public string create_user_name { get; set; }
              </code>
              <code>
                [ResponseType(typeof(SearchToolsView))]
              </code>
              <i slot="reference" class="el-icon-info"></i>
            </el-popover>

          </el-col>
        </el-row>
        <el-row>
          <el-table key="1" :data="formdata.default_field_list" border fit stripe highlight-current-row style="width: 100%;" height="433">
            <el-table-column label="列值" width="140" prop="field_code" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.field_code" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="列名" width="120" prop="field_name" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.field_name" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="列宽" width="80" prop="default_field_width" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.default_field_width" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="靠边" width="70" prop="text_align" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.text_align" clearable placeholder="靠边" style="width: 100%;" class="filter-item">
                  <el-option v-for="item in text_align_list" :key="item.value" :label="item.label" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="排序号" width="80" prop="default_field_sort" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.default_field_sort" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="固定列" width="100" prop="freeze_type" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.freeze_type" clearable placeholder="靠边" style="width: 100%;" class="filter-item">
                  <el-option v-for="item in freeze_type_list" :key="item.value" :label="item.label" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="列类型" width="100" prop="field_input_type" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.field_input_type" clearable placeholder="列类型" style="width: 100%;" class="filter-item">
                  <el-option v-for="item in field_input_type_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="字段类型" width="150" prop="field_type" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.field_type" clearable placeholder="字段类型" style="width: 100%;" class="filter-item" @change="changeFieldType(scope.row)">
                  <el-option v-for="item in field_type_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="编辑类型" width="120" prop="field_value_type" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-if="scope.row.field_input_type == 'caninput'" v-model="scope.row.field_value_type" clearable placeholder="编辑类型" style="width: 100%;" class="filter-item">
                  <el-option v-for="item in field_value_type_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="数据源" width="120" prop="field_data_value" align="center">
              <template slot-scope="scope">
                <el-button
                  v-trim
                  v-if="scope.row.field_value_type == 'select'"
                  v-model="scope.row.field_data_value"
                  size="mini"
                  style="width:100%"
                  @click="openDataSource($event, scope.row, scope.$index)"
                >{{
                  !scope.row.data_source_name
                    ? "选择数据源"
                    : scope.row.data_source_name
                }}</el-button
                >
              </template>
            </el-table-column>
            <el-table-column label="默认是否可见" width="100" prop="user_visible" align="center">
              <template slot-scope="scope">
                <el-checkbox v-trim v-model="scope.row.user_visible" :true-label="1" :false-label="0"/>
              </template>
            </el-table-column>
            <el-table-column label="是否隐藏过长内容" width="120" prop="show_tooltip" align="center">
              <template slot-scope="scope">
                <el-checkbox v-trim v-model="scope.row.show_tooltip" :true-label="1" :false-label="0"/>
              </template>
            </el-table-column>
            <el-table-column label="是否插槽" width="80" prop="is_slot" align="center">
              <template slot-scope="scope">
                <el-checkbox v-trim v-model="scope.row.is_slot" :true-label="1" :false-label="0"/>
              </template>
            </el-table-column>
            <el-table-column label="是否合计" width="80" prop="is_sum" align="center">
              <template slot-scope="scope">
                <el-checkbox v-trim v-model="scope.row.is_sum" :true-label="1" :false-label="0"/>
              </template>
            </el-table-column>
            <el-table-column label="是否固定列宽" width="100" prop="is_fixed_colwidth" align="center">
              <template slot-scope="scope">
                <el-checkbox v-trim v-model="scope.row.is_fixed_colwidth" :true-label="1" :false-label="0"/>
              </template>
            </el-table-column>
            <el-table-column label="是否排序" width="80" prop="is_sort" align="center">
              <template slot-scope="scope">
                <el-checkbox v-trim v-model="scope.row.is_sort" :true-label="1" :false-label="0"/>
              </template>
            </el-table-column>
            <el-table-column label="备注" width="150" prop="memo" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.memo" type="textarea" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="操作" prop="default_field_sort" align="center">
              <template slot-scope="scope">
                <el-button type="danger" @click="handleDeleteCol(scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button v-waves @click="dialogFormVisible = false">取消</el-button>
        <el-button v-waves @click="handleReset">重置</el-button>
        <el-button v-waves type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>

    <!-- 数据源弹窗 -->
    <DataSourceConfiguration
      ref="DataSourceConfiguration"
      @getDataSource="getDataSource"
    />
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetListFieldConf,
  SaveMasterTable,
  GetListFieldconfdetail,
  GetPropertyByAPIName
} from '@/api/system'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import DataSourceConfiguration from '../system/components/DataSourceConfiguration'
import Contextmenu from '@/components/Contextmenu'
import _ from 'lodash'
export default {
  name: 'MethodReturns',
  components: { Pagination, Contextmenu, DataSourceConfiguration },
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
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      text_align_list: [
        { label: '左', value: 'left' },
        { label: '右', value: 'right' },
        { label: '中', value: 'center' }
      ], // 靠边
      freeze_type_list: [
        { label: '不固定', value: '' },
        { label: '左边固定', value: 'left' },
        { label: '右边固定', value: 'right' }
      ], // 固定列
      activeTableRow: {},
      type: 'create',
      dialogFormVisible: false,
      formdata: {
        function_name: '',
        function_method: '',
        default_field_list: [
          {
            field_code: '',
            field_name: '',
            default_field_width: '100',
            text_align: 'left',
            default_field_sort: 10,
            can_visible: '1',
            field_type: 'string',
            show_tooltip: '0',
            is_slot: '0',
            is_sum: 0,
            is_fixed_colwidth: 0,
            is_sort: '1',
            freeze_type: '',
            user_visible: 1
          }
        ]
      },
      rules: {
        function_name: [
          { required: true, message: '请填写方法名', trigger: 'blur' }
        ],
        function_method: [
          { required: true, message: '请填写方法(唯一)', trigger: 'blur' }
        ]
      },
      field_type_list: [],
      field_input_type_list: [],
      field_value_type_list: [],
      BASE_CDN_API: process.env.BASE_CDN_API

    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getList()
    this.getInfo()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetListFieldConf(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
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
      GetBaseDataByCodetype({ codetype: 'conf_field_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.field_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'field_input_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.field_input_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'field_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.field_value_type_list = response.data.res_content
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
    // 新增
    handleAdd() {
      this.dialogFormVisible = true
      this.type = 'create'
      // 新增的时候重置数据格式
      this.formdata = {
        function_name: '',
        function_method: '',
        default_field_list: [
          {
            field_code: '',
            field_name: '',
            default_field_width: '100',
            text_align: 'left',
            default_field_sort: 10,
            can_visible: '1',
            field_type: 'string',
            show_tooltip: '0',
            is_slot: '0',
            is_sum: 0,
            is_fixed_colwidth: 0,
            is_sort: '1',
            freeze_type: '',
            user_visible: 1
          }
        ]
      }
    },
    // 重置
    handleReset() {
      const dataObj = {
        function_name: '',
        function_method: '',
        default_field_list: [
          {
            field_code: '',
            field_name: '',
            default_field_width: '100',
            text_align: 'left',
            default_field_sort: 10,
            can_visible: '1',
            field_type: 'string',
            show_tooltip: '0',
            is_slot: '0',
            is_sum: 0,
            is_fixed_colwidth: 0,
            is_sort: '1',
            freeze_type: '',
            user_visible: 1
          }
        ]
      }
      this.formdata = Object.assign({}, dataObj)
    },
    // 编辑
    handleEdit(activeTableRow, type) {
      GetListFieldconfdetail({ master_id: activeTableRow.id }).then(
        res => {
          if (res.data.res_status_code == 0) {
            const formdata = _.cloneDeep(res.data.res_content)
            formdata.default_field_list.map(
              item => (item.can_visible = item.can_visible + '')

            )
            this.formdata = _.cloneDeep(formdata)
            this.dialogFormVisible = true
            this.type = type
            if (type === 'copy') {
              this.formdata.id = ''
              this.formdata.function_method = ''
              this.formdata.default_field_list.forEach(item => {
                item.master_id = ''
                item.id = ''
              })
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    // 提交
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          let formdata
          formdata = _.cloneDeep(this.formdata)
          SaveMasterTable(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              // this.dialogFormVisible = false;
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
    handleAddNewCol() {
      const default_field_sort_len = this.formdata.default_field_list.length - 1
      const default_field_sort =
        Number(
          this.formdata.default_field_list[default_field_sort_len]
            .default_field_sort
        ) + 10
      this.formdata.default_field_list.push({
        field_code: '',
        field_name: '',
        default_field_width: '100',
        text_align: 'left',
        default_field_sort,
        can_visible: '1',
        field_type: 'string',
        show_tooltip: '0',
        is_slot: '0',
        is_sum: 0,
        is_fixed_colwidth: 0,
        is_sort: '1',
        freeze_type: '',
        user_visible: 1
      })
    },
    handleInitialize() {
      GetPropertyByAPIName({ api_name: this.formdata.function_method }).then(
        response => {
          if (response.data.res_status_code == 0) {
            response.data.res_content.forEach((element, index) => {
              if (element.field_type == 'System.String') {
                element.field_type = 'string'
              }
              this.$set(element, 'default_field_sort', index * 10)
              this.$set(element, 'default_field_width', '100')
              this.$set(element, 'text_align', 'left')
              this.$set(element, 'show_tooltip', '0')
              this.$set(element, 'is_slot', '0')
              this.$set(element, 'is_sum', 0)
              this.$set(element, 'is_fixed_colwidth', 0)
              this.$set(element, 'is_sort', '1')
              this.$set(element, 'freeze_type', '')
              this.$set(element, 'user_visible', 1)
              this.$set(element, 'can_visible', '1')
            })
            this.formdata.default_field_list = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    handleDeleteCol(item) {
      const index = this.formdata.default_field_list.indexOf(item)
      if (index !== -1) {
        this.formdata.default_field_list.splice(index, 1)
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    async openDataSource(e, row, index) {
      this.index = index
      this.$refs.DataSourceConfiguration.handleOpenDialog()
    },
    // 获取数据源
    getDataSource(item) {
      this.formdata.default_field_list.forEach((ele, index) => {
        if (index === this.index) {
          ele.data_source_name = item.data_name
          ele.field_data_value = item.data_source_code
          this.$set(this.formdata.default_field_list, index, ele)
        }
      })
    },
    changeFieldType(item) {
      item.text_align = ['int', 'int4', 'int6', 'int8', 'int3', 'number'].includes(item.field_type) ? 'right' : ('statusTag'.includes(item.field_type) ? 'center' : 'left')
      this.$set(item, 'text_align', !item.is_slot ? item.text_align : 'left')
    }
  }
}
</script>

<style lang="scss" scoped>
.handle-add-new-col {
  margin-left: 30px;
}
</style>
