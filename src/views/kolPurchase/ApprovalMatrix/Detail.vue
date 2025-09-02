<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container" align="middle">
          <div class="opr-header-container">
            <el-col :span="8">
              <el-button
                size="mini"
                class="hasIcon-btn color333"
                type="default"
                icon="el-icon-back"
                @click="handleCloseCurrentPage"
              >返回</el-button>
              <!-- 保存按钮 -->
              <el-button
                v-if="flagType !== 3"
                v-waves
                :loading="submitLoading"
                size="mini"
                class="hasIcon-btn primary-btn"
                type="primary"
                @click="handleStartSubmit"
              >保存</el-button>
              <!-- 编辑按钮 -->
              <el-button
                v-if="flagType === 3"
                icon="el-icon-edit"
                size="mini"
                class="hasIcon-btn primary-btn"
                type="primary"
                @click="handleEdit"
              >去编辑</el-button>
            </el-col>
          </div>
        </el-row>
      </div>

      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw pd10">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <p class="brder_top"></p>
              <el-form
                ref="formSlots"
                :rules="rules"
                :model="formData"
                :disabled="disabled"
                label-width="110px"
                class="form"
              >
                <el-row :gutter="10">
                  <el-col :span="8">
                    <el-form-item label="矩阵编号" prop="matrix_code">
                      <el-input v-model="formData.matrix_code" placeholder="请输入" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="状态" prop="status">
                      <el-select v-model="formData.status" placeholder="请选择" style="width: 100%">
                        <el-option
                          v-for="item in baseInfo.action_flag"
                          :key="+item.value"
                          :label="item.name"
                          :value="+item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item label="矩阵名称" prop="matrix_name">
                      <el-input v-model="formData.matrix_name" placeholder="请输入" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item label="备注" prop="description">
                      <el-input v-model="formData.description" placeholder="请输入" />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>

              <el-row v-if="flagType !== 3 " class="mg_bom_10">
                <el-col :span="14">
                  <el-button
                    v-waves
                    :disabled="!multipleSelection.length"
                    class="filter-item"
                    round
                    type="default"
                    icon="el-icon-close"
                    @click="handleRemove"
                  >删除
                    <span
                      v-if="multipleSelection.length"
                    >( {{ multipleSelection.length }} )</span>
                  </el-button>
                  <el-button
                    v-waves
                    class="filter-item hasIcon-btn"
                    round
                    type="default"
                    icon="el-icon-plus"
                    @click="referenceDocuments()"
                  >添加</el-button>
                </el-col>
              </el-row>
              <el-form
                ref="tableSlots"
                :model="formData"
                :disabled="disabled"
                :show-message="false"
                :rules="rules"
                label-width="0px"
              >
                <CommonTable
                  ref="table"
                  :height="tableHeight"
                  :list="formData.fieldList"
                  :total="0"
                  :field-conf-method="'Jinjia.Approve.API.Matrix.GetFlowMatrixFieldPageList'"
                  :list-loading="tableLoading"
                  :selection="flagType !== 3"
                  @getSelectionData="getSelectionData"
                >
                  <!-- 字段类型 -->
                  <template slot="field_type_name" slot-scope="scope">
                    <el-form-item
                      :prop="'fieldList.' + scope.index + '.field_type'"
                      :rules="rules.field_type"
                    >
                      <el-select
                        v-model="scope.row.field_type"
                        placeholder="请选择"
                        style="width: 100%"
                        @change="(val) => handleFieldTypeChange(val, scope.row)"
                      >
                        <el-option
                          v-for="item in baseInfo.FlowMatrixFieldType"
                          :key="+item.value"
                          :label="item.name"
                          :value="+item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                  <!-- 字段名称 -->
                  <template slot="field_name" slot-scope="scope">
                    <el-form-item
                      :prop="'fieldList.' + scope.index + '.field_name'"
                      :rules="rules.field_name"
                    >
                      <el-input
                        v-model="scope.row.field_name"
                        placeholder="请输入"
                      />
                    </el-form-item>
                  </template>
                  <!--字段code-->
                  <template slot="field_code" slot-scope="scope">
                    <el-form-item
                      :prop="'fieldList.' + scope.index + '.field_code'"
                      :rules="rules.field_code"
                    >
                      <el-input
                        v-model="scope.row.field_code"
                        placeholder="请输入参考值"
                      />
                    </el-form-item>
                  </template>
                  <!-- 数据源类型 -->
                  <template slot="datasource_type" slot-scope="scope">
                    <el-form-item
                      :prop="'fieldList.' + scope.index + '.datasource_type'"
                      :rules="scope.row.field_type === 1 ? []: rules.datasource_type"
                    >
                      <el-select
                        v-model="scope.row.datasource_type"
                        placeholder="请选择"
                        :disabled="scope.row.field_type === 1"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in baseInfo.FlowMatrixFieldDatasourceType"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                  <template slot="datasource_code" slot-scope="scope">
                    <el-form-item
                      :prop="'fieldList.' + scope.index + '.datasource_code'"
                      :rules="scope.row.datasource_type == 'datasource' ? rules.datasource_code : []"
                    >
                      <el-button
                        v-if="scope.row.datasource_type == 'datasource'"
                        v-model="scope.row.datasource_code"
                        :disabled="scope.row.field_type === 1 || flagType === 3"
                        size="mini"
                        style="width:100%"
                        @click="openDataSource($event, scope.row, scope.index)"
                      >{{
                        !scope.row.datasource_name
                          ? "选择数据源"
                          : scope.row.datasource_name
                      }}</el-button>
                    </el-form-item>
                  </template>
                  <template slot="description" slot-scope="scope">
                    <el-input
                      v-model="scope.row.description"
                      placeholder="请输入"
                    />
                  </template>
                </CommonTable>
              </el-form>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>

    <DataSourceConfiguration
      ref="DataSourceConfiguration"
      @getDataSource="getDataSource"
    />
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'
import waves from '@/directive/waves'
import commonMixin from '@/utils/mixins/commonMixin.js'
import DataSourceConfiguration from '@/views/system/components/DataSourceConfiguration'
import { SaveMatrix, GetFlowMatrixPageList, GetFlowMatrixFieldList } from '@/api/shortcut'

export default {
  name: 'ApprovalMatrixDetail',
  components: {
    CommonTable,
    DataSourceConfiguration
  },
  directives: { waves },
  mixins: [resizableTableMixin, commonMixin],
  data() {
    return {
      formData: {
        matrix_code: '',
        matrix_name: '',
        type: '',
        status: 1, // 默认草稿
        description: '',
        fieldList: []
      },
      flagType: '', // 1 新增, 2 编辑 3查看
      disabled: false, // 表单是否禁用
      multipleSelection: [], // 表格选中项
      tableLoading: false,
      selectedRows: [],
      loading: false,
      submitLoading: false,
      baseInfo: {},
      deleteRuleIds: [],
      rules: {
        matrix_code: [
          { required: true, message: '请输入矩阵编号', trigger: 'blur' }
        ],
        matrix_name: [
          { required: true, message: '请输入矩阵名称', trigger: 'blur' }
        ],
        status: [
          { required: true, message: '请选择状态', trigger: 'blur' }
        ],
        field_name: [
          { required: true, message: '请输入字段名称', trigger: 'blur' }
        ],
        field_type: [
          { required: true, message: '请选择字段类型', trigger: 'blur' }
        ],
        field_code: [
          { required: true, message: '请输入参考值', trigger: 'blur' }
        ],
        datasource_type: [
          { required: true, message: '请选择数据源类型', trigger: 'blur' }
        ],
        datasource_code: [
          { required: true, message: '请选择数据源', trigger: 'blur' }
        ]
      },
      index: 0,
      selection: true
    }
  },
  created() {
    this.getInfo()
    this.initPageStatus()
    if (this.$route.query.id) {
      this.getDetail()
    }
  },
  methods: {
    // 获取详情
    async getDetail() {
      try {
        const res = await GetFlowMatrixPageList({ id: this.$route.query.id })
        if (res.data.res_status_code === '0' && res.data.res_content.data_list.length > 0) {
          const detail = res.data.res_content.data_list[0]
          this.formData = {
            ...detail,
            fieldList: [] // 清空fieldList，等待GetFlowMatrixFieldList接口返回数据
          }
          // 获取表格字段数据
          await this.getFieldList()
        }
      } catch (error) {
        console.error('获取详情失败:', error)
      }
    },

    // 获取表格字段列表
    async getFieldList() {
      try {
        const res = await GetFlowMatrixFieldList({ matrix_id: this.$route.query.id })
        if (res.data.res_status_code === '0') {
          this.formData.fieldList = res.data.res_content.data_list || []
          // 处理数据源类型和字段类型的显示
          this.formData.fieldList = this.formData.fieldList.map(item => {
            return {
              ...item,
              field_type: +item.field_type, // 确保字段类型是数字
              datasource_type: item.datasource_type || '', // 确保数据源类型有默认值
              datasource_code: item.datasource_code || '', // 确保数据源编码有默认值
              datasource_name: item.datasource_name || '' // 确保数据源名称有默认值
            }
          })
        }
      } catch (error) {
        console.error('获取字段列表失败:', error)
        this.$message.error('获取字段列表失败')
      }
    },

    // 初始化页面状态
    initPageStatus() {
      this.flagType = +this.$route.query.type || 1
      // 如果是查看模式，禁用整个表单
      this.disabled = this.flagType === 3

      // 如果是新增模式，初始化一个空的字段列表
      if (this.flagType === 1) {
        this.formData.fieldList = []
      }
    },

    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('action_flag,FlowMatrixFieldType,FlowMatrixFieldDatasourceType') || {}
    },
    // 添加行
    handleAddRow() {
      this.formData.fieldList.push({
        id: 0,
        field_type: '',
        field_name: '',
        field_code: '',
        datasource_type: '',
        datasource_code: '',
        description: ''
      })
    },

    /**
     * @description: 处理表格选择数据
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 处理表格删除
     */
    handleRemove() {
      this.formData.fieldList.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item) => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formData.fieldList
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(index) < 0) {
              newList.push(element)
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                this.deleteRuleIds.push(element.id)
              }
            }
          })
          this.$set(this.formData, 'fieldList', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 打开导入弹窗
    handleImport() {
      this.$refs.uploadTemplate.show()
    },

    // 导入文件提交
    handleSubmitFile(fileData) {
      if (fileData && fileData.length > 0) {
        // 处理导入的数据
        const importData = fileData.map((item, index) => {
          return {
            id: this.formData.fieldList.length + index + 1,
            field_type: item.field_type,
            field_type_name: item.field_type_name,
            field_name: item.field_name,
            datasource_type: item.datasource_type,
            datasource_code: item.datasource_code,
            description: item.description
          }
        })

        this.formData.fieldList = [...this.formData.fieldList, ...importData]
        this.$message.success('导入成功')
      }
    },

    // 平铺嵌套数据
    flattenNestedData(data) {
      const result = {}
      const line_no = data.line_no

      // 添加行号
      if (line_no) {
        result.line_no = line_no
      }

      // 遍历对象的每个键值对
      Object.keys(data).forEach(key => {
        // 跳过line_no字段和null值
        if (key === 'line_no' || data[key] === null) return

        // 如果值是对象，提取其中的字段
        if (typeof data[key] === 'object' && data[key] !== null) {
          const item = data[key]
          // 设置主键与rule_value的映射
          result[key] = item.rule_value || ''

          // 遍历对象的所有属性，添加前缀
          Object.keys(item).forEach(prop => {
            if (prop !== 'rule_value') { // 可以选择是否跳过rule_value
              result[`${key}_${prop}`] = item[prop]
            }
          })
        }
      })

      return result
    },

    // 将扁平化数据转换回嵌套结构
    unFlattenData(flatData) {
      const result = {}

      // 初始化一个所有类型字段的映射
      const fieldMap = {}

      // 获取所有键
      const keys = Object.keys(flatData)

      // 保留行号
      if (flatData.line_no) {
        result.line_no = flatData.line_no
      }

      // 第一步：解析所有键，识别主键和属性关系
      keys.forEach(key => {
        // 跳过行号
        if (key === 'line_no') return

        // 判断是否包含下划线（属性键）
        if (key.includes('_')) {
          // 尝试提取前缀和属性名
          const parts = key.split('_')

          // 至少需要两部分才能形成前缀+属性
          if (parts.length >= 2) {
            // 最后一部分是属性名
            const propName = parts[parts.length - 1]

            // 前面所有部分组成前缀（主键）
            const prefix = parts.slice(0, parts.length - 1).join('_')

            // 将属性存入映射
            if (!fieldMap[prefix]) {
              fieldMap[prefix] = {}
            }

            fieldMap[prefix][propName] = flatData[key]
          }
        }
      })

      // 第二步：处理普通键（可能是rule_value的值）
      keys.forEach(key => {
        if (key !== 'line_no' && !key.includes('_')) {
          // 这应该是一个主键，其值是rule_value

          // 检查这个主键是否在fieldMap中有记录
          if (fieldMap[key]) {
            // 创建或更新嵌套对象
            result[key] = {
              ...fieldMap[key],
              rule_value: flatData[key]
            }
          } else {
            // 处理可能的null值或没有附加属性的字段
            result[key] = flatData[key] === null ? null : {
              rule_value: flatData[key]
            }
          }
        }
      })

      // 第三步：处理可能在第二步中漏掉的主键（没有简单值的主键）
      Object.keys(fieldMap).forEach(prefix => {
        if (!result[prefix]) {
          result[prefix] = {
            ...fieldMap[prefix]
          }
        }
      })

      // 第四步：处理特殊情况，如字段名本身包含下划线的情况
      // 例如 out_manager_user_id: null
      keys.forEach(key => {
        if (key.endsWith('_id') && !key.startsWith('line_') && flatData[key] === null && !result[key]) {
          result[key] = null
        }
      })

      return result
    },

    // 表单必填校验
    checkFormRequired() {
      return new Promise((resolve, reject) => {
        this.$refs.formSlots.validate(valid => {
          if (valid) {
            if (!this.formData.matrix_name) {
              reject('请输入矩阵名称')
              return
            }
            const formDataCopy = { ...this.formData }
            resolve({
              type: 'form',
              valid: true,
              formData: formDataCopy
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    },

    // 表格明细必填校验
    checkTableRequired() {
      return new Promise((resolve, reject) => {
        this.$refs.tableSlots.validate(valid => {
          if (valid) {
            // 检查是否有数据
            if (this.formData.fieldList.length === 0) {
              reject('请添加至少一条审批条件')
              return
            }

            // 检查条件列（field_type = 0）的数量
            const conditionColumns = this.formData.fieldList.filter(item => item.field_type === 0)
            if (conditionColumns.length !== 1) {
              reject('审批矩阵有且仅有一个条件列，请修改后重试！')
              return
            }

            const fieldListCopy = [...this.formData.fieldList]
            resolve({
              type: 'table',
              valid: true,
              tableData: fieldListCopy
            })
          } else {
            reject({
              valid: false,
              message: '明细表格校验不通过'
            })
          }
        })
      })
    },

    // 保存
    handleSave() {
      Promise.all([this.checkFormRequired(), this.checkTableRequired()])
        .then(([formResult, tableResult]) => {
          // 构建保存的数据
          const saveData = {
            ...formResult.formData,
            fieldList: tableResult.tableData,
            deleteFieldIds: this.deleteRuleIds
          }

          SaveMatrix(saveData).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message.success('保存成功')
              // 返回列表页
              this.handleCancel()
            } else {
              this.$message.error(res.data.res_message || '保存失败')
            }
          })
        })
        .catch(error => {
          if (typeof error === 'string') {
            this.$message.warning(error)
          } else {
            this.$message.error(error.message || '表单校验不通过')
          }
        })
    },

    // 获取数据源
    getDataSource(item) {
      this.formData.fieldList.forEach((ele, index) => {
        if (index === this.index) {
          ele.datasource_name = item.data_name
          ele.datasource_code = item.data_source_code
          this.$set(this.formData.fieldList, index, ele)
        }
      })
    },

    async openDataSource(e, row, index) {
      this.index = index
      this.$refs.DataSourceConfiguration.handleOpenDialog()
    },

    // 取消/返回
    handleCancel() {
      this.$router.push({
        path: '/kolPurchase/ApprovalMatrix'
      })
    },

    handleCloseCurrentPage() {
      this.handleCancel()
    },

    handleStartSubmit() {
      this.handleSave()
    },

    handleEdit() {
      const { path, query } = this.$route
      this.$router.replace({
        path,
        query: {
          ...query,
          type: 2
        }
      })
    },

    referenceDocuments() {
      this.handleAddRow()
    },

    // 处理字段类型变化
    handleFieldTypeChange(val, row) {
      // 清空数据源相关字段
      row.datasource_type = ''
      row.datasource_code = ''
      row.datasource_name = ''
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
