<template>
  <div>
    <el-dialog
      :title="type=='create'?'新增':'编辑'"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      width="80%"
      top="2vh">
      <el-form
        ref="ruleForm"
        :model="formdata"
        :rules="rules"
        label-width="90px"
        class="demo-ruleForm">
        <el-row>
          <el-col :span="5">
            <el-form-item label="文件名" prop="file_name">
              <el-input v-trim v-model="formdata.file_name" placeholder="文件名" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="文件描述" prop="description">
              <el-input v-trim v-model="formdata.description" placeholder="文件描述" type="textarea" rows="1" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="处理类型" prop="process_type">
              <el-select v-trim v-model="formdata.process_type" class="filter-item w100" filterable clearable placeholder="请选择处理类型">
                <el-option v-for="item in baseInfo.GeneralUploadProcessType" :key="item.value" :label="item.name" :value="+item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item v-if="isSinglefileType" label="是否支持多sheet" prop="is_multi_sheet" label-width="150px">
              <el-checkbox v-trim v-model="formdata.is_multi_sheet" :true-label="1" :false-label="0"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="checkPermissionByMeta('class_name', this.$route.meta.page_functions) == '9'">
          <el-col :span="5">
            <el-form-item label="类型" prop="file_type">
              <el-select v-trim v-model="formdata.file_type" class="filter-item w100" filterable placeholder="请选择处理类型">
                <el-option v-for="item in baseInfo.GeneralUploadFileType" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item v-if="isSinglefileType" label="classname" prop="class_name">
              <el-input v-trim v-model="formdata.class_name" placeholder="class_name" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="模板code" prop="temp_code">
              <el-input v-trim v-model="formdata.temp_code" placeholder="temp_code" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="分配路径" prop="path">
              <span style="width:20px;">
                <el-tooltip content="手动输入模板层级关系，每一级请用/分隔。例如：财务/账单/TM" placement="top-start">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </span>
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
          </el-col>
        </el-row>
        <el-row>
          <div class="mg_bom_10">
            <el-button v-waves v-if="isSinglefileType" @click="handleAddNewRow('detail_list')">+ 添加更多table列</el-button>
            <el-button v-waves v-else @click="handleAddNewRow('multi_config_list')">+ 添加更多模板</el-button>
          </div>
          <el-table v-if="isSinglefileType" key="1" :data="formdata.detail_list" border fit stripe highlight-current-row height="430">
            <el-table-column label="文件列名" prop="column_name" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.column_name" placeholder="列名" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="文件列宽" prop="column_width" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.column_width" placeholder="列宽" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="字段类型" prop="column_type" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.column_type" clearable placeholder="字段类型" class="filter-item w100">
                  <el-option v-for="item in column_type_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="排序号" prop="column_sort" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.column_sort" placeholder="排序号" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="是否可为空" prop="nullable" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.nullable" clearable placeholder="是否可为空" style="width: 100%;" class="filter-item">
                  <el-option v-for="item in nullable_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="操作" prop="default_field_sort" width="90" align="center">
              <template slot-scope="scope">
                <el-button type="danger" @click="handleDeleteRow('detail_list',scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-table v-else key="2" :data="formdata.multi_config_list" border fit stripe highlight-current-row height="430">
            <el-table-column label="模板名" prop="detail_config_id">
              <template slot-scope="scope">
                <el-select
                  v-model="scope.row.detail_config_id"
                  :remote-method="(query)=>{remoteMethod(query,scope.row)}"
                  remote
                  filterable
                  clearable
                  placeholder="请选择"
                  class="w100"
                >
                  <el-option v-for="item in scope.row.fileConfigList" :key="item.Key" :label="item.Value" :value="item.Key"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="排序号" prop="order_by" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.order_by" placeholder="排序号" size="mini"/>
              </template>
            </el-table-column>
            <el-table-column label="是否可为空" prop="is_empty" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.is_empty" clearable placeholder="是否可为空" class="filter-item w100">
                  <el-option v-for="item in nullable_list" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="操作" prop="default_field_sort" width="90" align="center">
              <template slot-scope="scope">
                <el-button type="danger" @click="handleDeleteRow('multi_config_list',scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button
          v-waves
          @click="dialogFormVisible = false">取消</el-button>
        <el-button
          v-waves
          :loading="btnloading"
          type="primary"
          @click="submitApply">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { SaveGeneralUploadConfig, GetGeneralUploadConfigList, QueryTemplatePath, GetGeneralUploadFileList } from '@/api/toolBox/generalFileTemConf'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { cloneDeep } from 'lodash'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { debounce } from 'lodash'
export default {
  name: 'GeneralFileTemCreate',
  directives: { waves },
  props: {
    type: {
      type: String,
      default: 'create'
    },
    // eslint-disable-next-line vue/require-default-prop
    id: [String, Number]
  },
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
      dialogFormVisible: false,
      btnloading: false,
      formdata: {
        file_name: '',
        description: '',
        process_type: 0,
        is_multi_sheet: 0,
        path: '',
        detail_list: [
          {
            column_name: '',
            column_width: 4000,
            column_type: 0,
            column_sort: '10',
            nullable: 0
          }
        ]
      },
      rules: {
        file_name: [
          { required: true, message: '请填写文件名', trigger: 'blur' }
        ],
        description: [
          { required: true, message: '请填写文件描述', trigger: 'blur' }
        ],
        process_type: [
          { required: true, message: '请填选择处理类型', trigger: 'change' }
        ],
        is_multi_sheet: [
          { required: true, message: '请填选择是否支持多sheet', trigger: 'change' }
        ],
        path: [
          { validator: validatePath, trigger: ['blur', 'change'] }
        ],
        file_type: [
          { required: true, message: '请填选择模板', trigger: 'change' }
        ]
      },
      column_type_list: [
        { name: '文字', value: 0 },
        { name: '时间', value: 1 },
        { name: '整数', value: 2 },
        { name: '小数', value: 3 }
      ],
      nullable_list: [
        { name: '否', value: 0 },
        { name: '是', value: 1 }
      ],
      baseInfo: {},
      templatePathList: []
    }
  },
  computed: {
    isSinglefileType() {
      return this.formdata.file_type === '0'
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    checkPermissionByMeta,
    getInfo() {
      GetBaseData({
        codetypes: 'GeneralUploadProcessType,GeneralUploadFileType'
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
    async handleOpen() {
      this.dialogFormVisible = true
      await this.$nextTick()
      if (this.type === 'create') {
        this.$refs['ruleForm'].resetFields()
        this.formdata = {
          file_type: '0',
          file_name: '',
          description: '',
          process_type: 0,
          is_multi_sheet: 0,
          path: '',
          detail_list: [
            {
              column_name: '',
              column_width: 4000,
              column_type: 0,
              column_sort: '10',
              nullable: 0
            }
          ],
          multi_config_list: [{
            detail_config_id: undefined,
            order_by: '10',
            is_empty: 0
          }]
        }
        this.templatePathList = []
      } else {
        this.getDetail()
      }
    },
    handleAddNewRow(list) {
      const detail_list = this.formdata[list]
      const default_field_sort_len = detail_list.length - 1
      const sort = detail_list[default_field_sort_len] ? detail_list[default_field_sort_len][list === 'detail_list' ? 'column_sort' : 'order_by'] : 0
      const column_sort = Number(sort) + 10
      const obj1 = {
        column_name: '',
        column_width: 4000,
        column_type: 0,
        column_sort,
        nullable: 0
      }
      const obj2 = {
        detail_config_id: undefined,
        order_by: column_sort,
        is_empty: 0
      }
      this.formdata[list].push(list === 'detail_list' ? obj1 : obj2)
    },
    handleDeleteRow(detail_list, record) {
      const index = this.formdata[detail_list].indexOf(record)
      if (index !== -1) {
        this.formdata[detail_list].splice(index, 1)
      }
    },

    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const formdata = cloneDeep(this.formdata)
          const noColumnName = formdata.detail_list && formdata.detail_list.some(item => !item.column_name)
          const nofileConfigName = formdata.detail_list && formdata.multi_config_list.some(item => !item.detail_config_id)
          if (this.isSinglefileType) {
            if (noColumnName) {
              return this.$message({
                type: 'error',
                message: '请填写文件列名'
              })
            }
          } else {
            if (nofileConfigName) {
              return this.$message({
                type: 'error',
                message: '请填写模板名'
              })
            }
          }
          this.btnloading = true
          SaveGeneralUploadConfig(formdata).then(response => {
            this.btnloading = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.$emit('getList')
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
    getDetail() {
      GetGeneralUploadConfigList({ id: this.id }).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list } = res.data.res_content
          const data = data_list && data_list[0]
          data.multi_config_list = data.multi_config_list || []
          data.detail_list = data.detail_list || []
          if (data.multi_config_list && data.multi_config_list.length > 0) {
            data.multi_config_list.forEach(item => {
              item.fileConfigList = []
              item.fileConfigList.push({
                Key: item.detail_config_id,
                Value: item.detail_config_name
              })
            })
          }
          this.formdata = data
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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
    remoteMethod(query, item) {
      if (query) {
        this.getFileConfigList(query, item)
      } else {
        item.fileConfigList = []
      }
    },

    getFileConfigList: debounce(async function(query, item) {
      try {
        const except_ids = this.formdata.multi_config_list.map(el => el.detail_config_id).filter(detail_config_id => detail_config_id !== null && detail_config_id !== undefined)
        const res = await GetGeneralUploadFileList({
          file_name: query,
          except_ids
        })
        if (+res.data.res_status_code === 0) {
          this.$set(item, 'fileConfigList', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500)
  }
}
</script>
