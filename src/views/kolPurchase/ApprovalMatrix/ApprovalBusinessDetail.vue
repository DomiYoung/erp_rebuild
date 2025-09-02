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
              <!-- 类似于保存 -->
              <el-button
                v-if="+flagType !== 3"
                v-waves
                :loading="submitLoading"
                size="mini"
                class="hasIcon-btn primary-btn"
                type="primary"
                @click="handleStartSubmit"
              >保存</el-button>
              <el-button
                v-if="+flagType == 3"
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
                    <el-form-item label="矩阵编号" prop="shortCode" required>
                      <el-input v-model="formData.shortCode" disabled placeholder="请输入" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item label="矩阵名称" prop="shortName" required>
                      <el-input v-model="formData.shortName" disabled placeholder="请输入" />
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
                :show-message="false"
                :rules="rules"
                label-width="0px"
              >
                <el-table
                  ref="table"
                  v-loading="tableLoading"
                  :data="formData.ruleList"
                  :height="tableHeight"
                  @selection-change="handleSelectionChange"
                >
                  <el-table-column type="selection" width="40" align="left" />
                  <el-table-column
                    v-for="item in field_conf.field_list"
                    :key="item.field_code"
                    :prop="item.field_code"
                    :label="item.field_name"
                    :width="item.field_code === 'line_no' ? 50 : item.field_width"
                    :align="item.field_align || 'center'"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="'ruleList.' + scope.$index + '.' + item.field_code"
                        :rules="getTableFieldRules(item, scope.row)"
                      >
                        <!-- 行号直接显示文本 -->
                        <template v-if="item.field_code === 'line_no'">
                          <span>{{ scope.row[item.field_code] }}</span>
                        </template>
                        <!-- 数据源类型显示下拉框 -->
                        <template v-else-if="item.field_value_type === 'datasource'">
                          <el-select
                            v-model="scope.row[item.field_code]"
                            :loading="dropdownLoading[item.field_code]"
                            placeholder="请选择"
                            filterable
                            clearable
                            @focus="getDataSourceOptions(item.field_data_value, item.field_code)"
                            @change="handleDropdownChange(scope.row, item.field_code, $event)"
                          >
                            <el-option
                              v-for="option in dropdownOptions[item.field_code] || dataSourceCache[item.field_data_value] || []"
                              :key="option.strValue"
                              :label="option.strKey"
                              :value="option.strValue"
                            />
                          </el-select>
                        </template>
                        <!-- 审批人类型使用FinanceBPCell组件 -->
                        <template v-else-if="item.field_type === '1'">
                          <FinanceBPCell
                            v-model="scope.row[item.field_code]"
                            :display-height="60"
                            :preloaded-user-list="preloadedUserList"
                            :preloaded-role-list="preloadedRoleList"
                            :preloaded-base-info="baseInfo"
                            :preloaded-remote-list="preloadedRemoteList"
                            :user-list-loaded="userListLoaded"
                            :role-list-loaded="roleListLoaded"
                            :base-info-loaded="baseInfoLoaded"
                            :remote-list-loaded="remoteListLoaded"
                            :row="scope.row"
                            :column="item"
                            @change="handleFinanceBPChange(scope.row, item.field_code, $event)"
                            @update-delete-rule-ids="handleUpdateDeleteRuleIds"
                          />
                        </template>
                        <!-- 默认显示普通文本框 -->
                        <template v-else>
                          <el-input
                            v-model="scope.row[item.field_code]"
                            placeholder="请输入"
                          />
                        </template>
                      </el-form-item>
                    </template>
                  </el-table-column>
                </el-table>
              </el-form>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
// import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'
import waves from '@/directive/waves'
import commonMixin from '@/utils/mixins/commonMixin.js'
import FinanceBPCell from '@/views/kolPurchase/ApprovalMatrix/components/FinanceBPCell'
// /api/JJFlowMatrix/GetFlowMatrixRuleList
import { GetFlowMatrixRuleList, GetFlowMatrixPageList, SaveMatrixRules } from '@/api/shortcut'
import { GetRoleList, GetDropDownListHandle, EexcuteDataSource } from '@/api/system'
import { createUuid } from '@/utils/index'
import { GetBaseData } from '@/api/common'

export default {
  name: 'ApprovalMatrixDetail',
  components: {
    // CommonTable,
    FinanceBPCell
  },
  directives: { waves },
  mixins: [resizableTableMixin, commonMixin],
  data() {
    return {
      formData: {
        shortCode: '',
        shortName: '',
        deleteRuleIds: [],
        ruleList: []
      },
      dataSourceCache: {}, // 新增：用于缓存数据源的响应数据
      flagType: +this.$route.query.type, // 1 新增, 2 编辑 3查看
      disabled: false, // 表单是否禁用
      multipleSelection: [], // 表格选中项
      ruleList: [],
      tableLoading: false,
      selectedRows: [],
      loading: false,
      submitLoading: false,
      baseInfo: {},
      // 预加载的用户数据
      preloadedUserList: [],
      // 预加载的角色数据
      preloadedRoleList: [],
      // 预加载的远程接口列表
      preloadedRemoteList: [],
      // 各类数据加载状态
      userListLoading: false,
      userListLoaded: false,
      roleListLoading: false,
      roleListLoaded: false,
      remoteListLoading: false,
      remoteListLoaded: false,
      baseInfoLoading: false,
      baseInfoLoaded: false,
      // 所有数据是否已加载完成
      allDataLoaded: false,
      rules: {
        shortCode: [
          { required: true, message: '请输入矩阵编号', trigger: 'blur' }
        ],
        shortName: [
          { required: true, message: '请输入矩阵名称', trigger: 'blur' }
        ]
      },
      index: 0,
      field_conf: {},
      dropdownOptions: {}, // 存储数据源的下拉选项
      dropdownLoading: {} // 存储数据源加载状态
    }
  },
  computed: {
    operationType() {
      return this.$route.query.type
    },
    matrixId() {
      return this.$route.query.id
    },
    isShow() {
      return this.multipleSelection.length
    }
  },
  created() {
    // 先加载所有基础数据，然后再获取详情数据
    this.loading = true
    Promise.all([
      this.getBaseInfo(),
      this.preloadUserData(),
      this.preloadRoleData(),
      this.preloadRemoteList()
    ]).then(() => {
      this.allDataLoaded = true
      // 判断是否有ID，有则获取详情数据
      if (this.$route.query.id) {
        this.getDetail()
      }
    }).finally(() => {
      this.loading = false
    })
  },
  methods: {
    createUuid,
    // 获取基础信息
    async getBaseInfo() {
      if (this.baseInfoLoading || this.baseInfoLoaded) return this.baseInfo

      this.baseInfoLoading = true
      try {
        const res = await GetBaseData({
          codetypes: 'common_bool,JJFlowNodeRoleTypeEnum,JJFlowNodeRoleOrgTypeEnum,JJFlowNodeActionTypeEnum,JJFlowNodeEmpTypeEnum'
        })
        if (res.data.res_status_code === '0') {
          this.baseInfo = res.data.res_content
          this.baseInfoLoaded = true
          if (this.baseInfo.JJFlowNodeRoleTypeEnum) {
            // 删除最后一个
            this.baseInfo.JJFlowNodeRoleTypeEnum = this.baseInfo.JJFlowNodeRoleTypeEnum.slice(0, -1)
          }
          return this.baseInfo
        }
      } catch (error) {
        this.$message.error('获取基础数据失败')
      } finally {
        this.baseInfoLoading = false
      }
      return {}
    },

    // 预加载用户列表数据
    async preloadUserData() {
      // 避免重复加载
      if (this.userListLoading || this.userListLoaded) return this.preloadedUserList

      this.userListLoading = true
      try {
        const res = await EexcuteDataSource({ data_source_code: 'GetUserList' })
        if (res.data.res_status_code === '0') {
          this.preloadedUserList = res.data.res_content
          this.userListLoaded = true
          return this.preloadedUserList
        } else {
          this.$message.error(res.data.res_message || '获取用户列表失败')
        }
      } catch (error) {
        this.$message.error('获取用户列表失败')
      } finally {
        this.userListLoading = false
      }
      return []
    },

    // 预加载角色列表数据
    async preloadRoleData() {
      // 避免重复加载
      if (this.roleListLoading || this.roleListLoaded) return this.preloadedRoleList

      this.roleListLoading = true
      try {
        const res = await GetRoleList({
          page_size: 999999,
          page_no: 1
        })
        if (res.data.res_status_code === '0' && res.data.res_content) {
          this.preloadedRoleList = res.data.res_content.data_list
          this.roleListLoaded = true
          return this.preloadedRoleList
        } else {
          this.$message.error(res.data.res_message || '获取角色列表失败')
        }
      } catch (error) {
        this.$message.error('获取角色列表失败')
      } finally {
        this.roleListLoading = false
      }
      return []
    },

    // 预加载远程接口列表数据
    async preloadRemoteList() {
      // 避免重复加载
      if (this.remoteListLoading || this.remoteListLoaded) return this.preloadedRemoteList

      this.remoteListLoading = true
      try {
        const res = await GetDropDownListHandle()
        if (res.data.res_status_code === '0') {
          this.preloadedRemoteList = res.data.res_content
          this.remoteListLoaded = true
          return this.preloadedRemoteList
        } else {
          this.$message.error(res.data.res_message || '获取远程接口列表失败')
        }
      } catch (error) {
        this.$message.error('获取远程接口列表失败')
      } finally {
        this.remoteListLoading = false
      }
      return []
    },

    // 获取详情
    async getDetail() {
      try {
        const res = await GetFlowMatrixPageList({ id: this.$route.query.id })
        if (res.data.res_status_code === '0' && res.data.res_content.data_list.length > 0) {
          const detail = res.data.res_content.data_list[0]
          this.formData = {
            shortCode: detail.matrix_code,
            shortName: detail.matrix_name,
            ruleList: detail.items || [],
            deleteRuleIds: []
          }
          // 获取字段列表和规则数据
          this.getRuleList()
        } else {
          this.$message.error(res.data.res_message || '获取详情失败')
        }
      } catch (error) {
        this.$message.error('获取详情失败')
      }
    },

    // 获取审批规则列表
    async getRuleList() {
      this.tableLoading = true
      try {
        const res = await GetFlowMatrixRuleList({ matrix_id: this.$route.query.id })
        if (res.data.res_status_code === '0') {
          // 获取字段配置
          const field_list = res.data.res_content.field_conf.field_list || []
          this.field_conf = {
            field_list: field_list.map(item => ({
              ...item,
              is_show: 1,
              is_slot: 1
            }))
          }

          // 预加载所有数据源
          const dataSourceCodes = new Set()
          this.field_conf.field_list.forEach(field => {
            if (field.field_value_type === 'datasource' && field.field_data_value) {
              dataSourceCodes.add(field.field_data_value)
            }
          })
          // 一次性加载所有不同的数据源
          await Promise.all(Array.from(dataSourceCodes).map(code =>
            this.preloadDataSource(code)
          ))

          // 预处理数据，统一格式
          const ruleList = (res.data.res_content.data_list || []).map(item => {
            const flattenedData = this.flattenNestedData(item)
            const standardizedData = {}

            // 处理每个字段的数据
            this.field_conf.field_list.forEach(field => {
              const fieldCode = field.field_code
              if (fieldCode !== 'line_no') {
                // 添加字段基础信息前缀
                standardizedData[`${fieldCode}_field_id`] = flattenedData[`${fieldCode}_field_id`] || field.id || 0
                standardizedData[`${fieldCode}_field_name`] = field.field_name
                standardizedData[`${fieldCode}_field_type`] = field.field_type
                standardizedData[`${fieldCode}_datasource_type`] = field.field_value_type
                standardizedData[`${fieldCode}_datasource_code`] = field.field_data_value
                standardizedData[`${fieldCode}_rule_id`] = flattenedData[`${fieldCode}_rule_id`] || 0
                standardizedData[`${fieldCode}_rule_parent_id`] = flattenedData[`${fieldCode}_rule_parent_id`] || 0
                standardizedData[`${fieldCode}_rule_type`] = flattenedData[`${fieldCode}_rule_type`] || 99

                const ruleType = flattenedData[`${fieldCode}_rule_type`] ? String(flattenedData[`${fieldCode}_rule_type`]) : '99'
                // 存储一下field.field_data_value，如果下次循环存在相等的field.field_data_value，不要进行调用

                field.field_data_value && this.getDataSourceOptions(field.field_data_value, fieldCode)
                // 根据规则类型处理数据
                const handleMultipleValues = (ids, type, findObj) => {
                  if (!ids) return null
                  return ids.toString().split(',').map(id => {
                    const obj = findObj(id)
                    return obj ? {
                      id,
                      name: type === 'org' ? obj.name : (obj.strKey || obj.user_name || obj.role_name || obj.interfaceCodeName || obj.id),
                      type
                    } : null
                  }).filter(Boolean)
                }

                switch (ruleType) {
                case '1': // 人员
                  standardizedData[fieldCode] = handleMultipleValues(
                    flattenedData[fieldCode],
                    'personnel',
                    id => this.preloadedUserList.find(u => u.strValue === Number(id))
                  )
                  break
                case '2': // 角色
                  standardizedData[fieldCode] = handleMultipleValues(
                    flattenedData[fieldCode],
                    'roles',
                    id => this.preloadedRoleList.find(r => r.role_code === id)
                  )
                  break
                case '3': // 组织
                  standardizedData[fieldCode] = handleMultipleValues(
                    flattenedData[fieldCode],
                    'org',
                    id => this.baseInfo.JJFlowNodeRoleOrgTypeEnum.find(r => r.value === String(id))
                  )
                  break
                case '4': // 方法
                  standardizedData[fieldCode] = handleMultipleValues(
                    flattenedData[fieldCode],
                    'method',
                    id => ({ id, name: id }) // 方法直接使用输入值作为id和name
                  )
                  break
                case '5': // 远程方法
                  standardizedData[fieldCode] = handleMultipleValues(
                    flattenedData[fieldCode],
                    'remote',
                    id => this.preloadedRemoteList.find(r => r.interfaceCode === id)
                  )
                  break

                default:
                  standardizedData[fieldCode] = flattenedData[fieldCode]
                }
              } else {
                standardizedData[fieldCode] = flattenedData[fieldCode]
              }
            })

            return {
              ...standardizedData,
              uuid: createUuid(8, 16)
            }
          })
          this.formData.ruleList = ruleList
        } else {
          this.$message.error(res.data.res_message || '获取审批规则列表失败')
        }
      } catch (error) {
        this.$message.error('获取审批规则列表失败')
      } finally {
        this.tableLoading = false
      }
    },

    // 新增：预加载数据源方法
    async preloadDataSource(dataSourceCode) {
      if (!dataSourceCode || this.dataSourceCache[dataSourceCode]) return

      try {
        const res = await EexcuteDataSource({ data_source_code: dataSourceCode })
        if (res.data.res_status_code === '0') {
          const options = res.data.res_content.map(item => ({
            strValue: String(item.strValue),
            strKey: item.strKey
          }))
          this.dataSourceCache[dataSourceCode] = options
        }
      } catch (error) {
        console.error('预加载数据源失败:', dataSourceCode, error)
      }
    },

    // 平铺嵌套数据
    flattenNestedData(data) {
      const result = {}
      const line_no = data.line_no

      // 添加行号
      if (line_no) {
        result.line_no = line_no
        result.uuid = createUuid(8, 16)
      }

      // 遍历对象的每个键值对
      Object.keys(data).forEach(key => {
        // 跳过line_no字段和null值
        if (key === 'line_no' || data[key] === null) return

        // 如果值是对象，提取其中的字段
        if (typeof data[key] === 'object' && data[key] !== null) {
          const item = data[key]

          // 遍历对象的所有属性，添加前缀
          Object.keys(item).forEach(prop => {
            if (prop !== 'rule_value') { // 可以选择是否跳过rule_value
              result[`${key}_${prop}`] = item[prop]
            } else {
              result[key] = item[prop]
            }
          })
        }
      })

      return result
    },

    // 添加行
    handleAddRow() {
      const newRow = {
        uuid: createUuid(8, 16),
        line_no: this.formData.ruleList.length + 1
      }

      // 为每个字段添加标准化的前缀数据
      this.field_conf.field_list.forEach(field => {
        const fieldCode = field.field_code
        if (fieldCode !== 'line_no') {
          // 添加字段基础信息前缀
          newRow[`${fieldCode}_field_id`] = field.id
          newRow[`${fieldCode}_field_name`] = field.field_name
          newRow[`${fieldCode}_field_type`] = field.field_type ? Number(field.field_type) : 0
          newRow[`${fieldCode}_datasource_type`] = field.field_value_type
          newRow[`${fieldCode}_datasource_code`] = field.field_data_value
          newRow[`${fieldCode}_rule_id`] = 0
          newRow[`${fieldCode}_rule_parent_id`] = 0

          // 根据field_value_type设置rule_type
          if (field.field_value_type === 'datasource' || field.field_value_type === 'text') {
            newRow[`${fieldCode}_rule_type`] = 99
          } else {
            // 从baseInfo中获取节点人员方式对应的值
            // 假设baseInfo.JJFlowNodeRoleTypeEnum中存储了节点人员方式的枚举值
            const defaultRoleType = this.baseInfo.JJFlowNodeRoleTypeEnum && this.baseInfo.JJFlowNodeRoleTypeEnum[0] && this.baseInfo.JJFlowNodeRoleTypeEnum[0].value || 99
            newRow[`${fieldCode}_rule_type`] = defaultRoleType
          }

          // 初始化字段值
          newRow[fieldCode] = field.field_type === '1' ? [] : ''
        }
      })

      this.formData.ruleList.push(newRow)
    },

    // 选择行变化
    handleSelectionChange(selection) {
      this.multipleSelection = selection
    },

    // 删除选中行
    handleRemove() {
      if (this.multipleSelection.length === 0) {
        this.$message.warning('请选择要删除的行')
        return
      }

      this.$confirm('确认删除选中行?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 获取选中行的uuid
        const selectedUuids = this.multipleSelection.map(row => row.uuid)
        // 收集要删除的rule_ids
        this.multipleSelection.forEach(row => {
          // 遍历每一行的所有字段
          Object.entries(row).forEach(([key, value]) => {
            // 检查字段名是否包含_rule_id
            if (key.includes('_rule_id') && value) {
              this.formData.deleteRuleIds.push(value)
            }
          })
        })

        // 从ruleList中移除选中的行
        const list = this.formData.ruleList.filter(row => !selectedUuids.includes(row.uuid))
        this.$set(this.formData, 'ruleList', list)
        this.$message.success('删除成功')
      }).catch(() => {
        // 取消删除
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
            id: this.formData.ruleList.length + index + 1,
            field_type: item.field_type || '',
            field_type_name: item.field_type_name || '',
            field_name: item.field_name || '',
            datasource_type: item.datasource_type || '是',
            datasource_code: item.datasource_code || '应用',
            remark: item.remark || ''
          }
        })

        this.formData.ruleList = [...this.formData.ruleList, ...importData]
        this.$message.success('导入成功')
      }
    },

    checkFormRequired() {
      return new Promise((resolve, reject) => {
        this.$refs.formSlots.validate(valid => {
          if (valid) {
            if (!this.formData.shortName) {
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

    checkTableRequired() {
      return new Promise((resolve, reject) => {
        this.$refs.tableSlots.validate(valid => {
          if (valid) {
            if (this.formData.ruleList.length === 0) {
              reject('请添加至少一条规则数据')
              return
            }
            resolve({
              type: 'table',
              valid: true,
              ruleList: [...this.formData.ruleList]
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

    // 转换单个单元格数据为规则对象
    transformCellToRule(field, cellValue, lineNo) {
      // 如果值为空，返回null
      if (cellValue === undefined || cellValue === null || cellValue === '') {
        return null
      }

      // 创建基础规则对象
      const ruleObject = {
        field_id: field.id || 0,
        field_code: field.field_code || '',
        field_name: field.field_name || '',
        field_type: field.field_type || '',
        field_type_name: field.field_type_name || '',
        datasource_type: field.field_value_type || '',
        datasource_code: field.field_data_value || '',
        line_no: lineNo,
        rule_id: 0,
        rule_parent_id: 0,
        rule_value: '',
        rule_type: 99
      }

      // 处理数组类型的值
      if (Array.isArray(cellValue)) {
        ruleObject.rule_value = cellValue.map(item => item.id).join(',')
        if (cellValue[0] && cellValue[0].type) {
          const typeMap = {
            personnel: 1,
            roles: 2,
            org: 3,
            method: 4,
            remote: 5
          }
          ruleObject.rule_type = typeMap[cellValue[0].type] || 99
        }
      } else {
        ruleObject.rule_value = cellValue.toString()
      }

      return ruleObject
    },

    // 处理新增场景的数据转换
    transformAddData(formData) {
      const transformedRuleList = []

      formData.ruleList.forEach(row => {
        this.field_conf.field_list.forEach(field => {
          if (field.field_code === 'line_no') return

          const ruleObject = this.transformCellToRule(field, row[field.field_code], row.line_no)
          if (ruleObject) {
            transformedRuleList.push(ruleObject)
          }
        })
      })

      return {
        ...formData,
        ruleList: transformedRuleList
      }
    },

    // 处理编辑场景的数据转换
    transformEditData(formData) {
      const transformedData = {
        shortCode: formData.shortCode,
        shortName: formData.shortName,
        matrix_id: formData.matrix_id,
        deleteRuleIds: formData.deleteRuleIds || [],
        ruleList: []
      }

      // 处理每一行数据
      formData.ruleList.forEach(row => {
        const processedRules = []

        // 根据field_conf中的field_list处理每个字段
        this.field_conf.field_list.forEach(field => {
          // 跳过行号字段
          if (field.field_code === 'line_no') return

          // 构建字段前缀，用于匹配行数据中的字段
          const fieldPrefix = field.field_code
          const fieldKeys = Object.keys(row).filter(key => key.startsWith(`${fieldPrefix}_`) || key === fieldPrefix)

          if (fieldKeys.length > 0) {
            const rule = {
              line_no: row.line_no || '0',
              field_id: row[`${fieldPrefix}_field_id`] || field.field_id || 0,
              field_code: fieldPrefix,
              field_name: row[`${fieldPrefix}_field_name`] || field.field_name || '',
              field_type: row[`${fieldPrefix}_field_type`] || field.field_type || 0,
              datasource_type: row[`${fieldPrefix}_datasource_type`] || field.field_value_type || '',
              datasource_code: row[`${fieldPrefix}_datasource_code`] || field.field_data_value || '',
              rule_id: row[`${fieldPrefix}_rule_id`] || 0,
              rule_parent_id: row[`${fieldPrefix}_rule_parent_id`] || 0,
              rule_type: row[`${fieldPrefix}_rule_type`] || 99
            }

            // 处理字段值
            const fieldValue = row[fieldPrefix]
            if (Array.isArray(fieldValue)) {
              // 如果是数组类型，将id提取出来并用逗号连接
              rule[fieldPrefix] = fieldValue.map(item => item.id).join(',')
            } else {
              // 如果不是数组类型，直接使用值
              rule[fieldPrefix] = fieldValue || ''
            }

            processedRules.push(rule)
          }
        })

        transformedData.ruleList.push(...processedRules)
      })

      return transformedData
    },

    async handleSave() {
      try {
        const [formResult] = await Promise.all([
          this.checkFormRequired(),
          this.checkTableRequired()
        ])

        // 使用统一的数据转换方法
        const saveData = this.transformData(formResult.formData)
        saveData.matrix_id = this.$route.query.id
        saveData.deleteRuleIds = this.formData.deleteRuleIds

        const res = await SaveMatrixRules(saveData)

        if (res.data.res_status_code === '0') {
          this.$message.success('保存成功')
          this.handleCancel()
        } else {
          this.$message.error(res.data.res_message || '保存失败')
        }
      } catch (error) {
        if (typeof error === 'string') {
          this.$message.warning(error)
        } else {
          this.$message.error(error.message || '表单校验不通过')
        }
      }
    },

    // 统一的数据转换方法
    transformData(formData) {
      const transformedData = {
        shortCode: formData.shortCode,
        shortName: formData.shortName,
        matrix_id: formData.matrix_id,
        deleteRuleIds: formData.deleteRuleIds || [],
        ruleList: []
      }

      // 处理每一行数据
      formData.ruleList.forEach(row => {
        const processedRules = []

        // 根据field_conf中的field_list处理每个字段
        this.field_conf.field_list.forEach(field => {
          if (field.field_code === 'line_no') return

          const rule = {
            line_no: row.line_no,
            field_id: row[`${field.field_code}_field_id`] || 0,
            field_code: field.field_code,
            field_name: row[`${field.field_code}_field_name`] || field.field_name,
            field_type: row[`${field.field_code}_field_type`] || field.field_type,
            datasource_type: row[`${field.field_code}_datasource_type`] || field.field_value_type,
            datasource_code: row[`${field.field_code}_datasource_code`] || field.field_data_value,
            rule_id: row[`${field.field_code}_rule_id`] || 0,
            rule_parent_id: row[`${field.field_code}_rule_parent_id`] || 0,
            rule_type: row[`${field.field_code}_rule_type`] || 99
          }

          // 处理字段值
          const fieldValue = row[field.field_code]
          if (Array.isArray(fieldValue)) {
            rule.rule_value = fieldValue.map(item => item.id).join(',')
          } else {
            rule.rule_value = fieldValue || ''
          }

          processedRules.push(rule)
        })

        transformedData.ruleList.push(...processedRules)
      })

      return transformedData
    },

    // 获取数据源
    getDataSource(item) {
      this.formData.ruleList.forEach((ele, index) => {
        if (index === this.index) {
          ele.data_source_name = item.data_name
          ele.datasource_code = item.data_source_code
          this.$set(this.formData.ruleList, index, ele)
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
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '2',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },

    referenceDocuments() {
      this.handleAddRow()
    },

    importData() {
      this.$refs.uploadTemplate.show()
    },

    handleFinanceBPChange(row, field, value) {
      // 更新对应行和字段的值
      this.$set(row, field, value)

      // 如果value是数组且有值，根据type更新rule_type
      if (Array.isArray(value) && value.length > 0) {
        const typeMap = {
          personnel: 1, // 人员
          roles: 2, // 角色
          org: 3, // 组织
          method: 4, // 方法
          remote: 5 // 远程
        }
        const type = value[0].type
        if (type in typeMap) {
          this.$set(row, `${field}_rule_type`, typeMap[type])
        }
      }

      // 触发其他必要的更新逻辑
      this.$emit('data-change', { row, field, value })
    },

    // 修改：获取数据源下拉选项
    async getDataSourceOptions(dataSourceCode, fieldCode) {
      if (!dataSourceCode) return

      // 如果已经有这个字段的数据，直接返回
      if (this.dropdownOptions[fieldCode]) return

      this.$set(this.dropdownLoading, fieldCode, true)
      try {
        // 使用缓存的数据
        if (this.dataSourceCache[dataSourceCode]) {
          this.$set(this.dropdownOptions, fieldCode, this.dataSourceCache[dataSourceCode])
          return
        }

        // 如果缓存中没有，才请求新数据（这种情况理论上不会发生，因为已经预加载）
        await this.preloadDataSource(dataSourceCode)
        if (this.dataSourceCache[dataSourceCode]) {
          this.$set(this.dropdownOptions, fieldCode, this.dataSourceCache[dataSourceCode])
        }
      } catch (error) {
        this.$message.error('获取下拉数据失败')
      } finally {
        this.$set(this.dropdownLoading, fieldCode, false)
      }
    },

    // 处理下拉框变化
    handleDropdownChange(row, fieldCode, value) {
      this.$set(row, fieldCode, value)
    },

    // 获取表格字段校验规则
    getTableFieldRules(item, row) {
      // 可根据 item 或 row 动态返回规则
      if (item.field_code === 'line_no') return []
      if (item.field_value_type === 'datasource') return this.rules.datasource_code
      if (item.field_type === '1') return this.rules.field_type
      if (item.field_code === 'field_name') return this.rules.field_name
      if (item.field_code === 'field_code') return this.rules.field_code
      return []
    },

    // 处理删除规则ID的更新
    handleUpdateDeleteRuleIds(ruleId) {
      if (!this.formData.deleteRuleIds) {
        this.$set(this.formData, 'deleteRuleIds', [])
      }
      if (!this.formData.deleteRuleIds.includes(ruleId)) {
        this.formData.deleteRuleIds.push(ruleId)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep {
  .el-table {
    // 调整表格行高以匹配输入框高度
    .el-table__row {
      height: 40px;  // 标准输入框高度
      line-height: 40px;
    }

    // 调整表格单元格内容垂直居中
    .cell {
      display: flex;
      align-items: center;

      .el-form-item {
        margin-bottom: 0;
        width: 100%;
      }

      // 调整输入框在单元格中的位置
      .el-input, .el-select {
        .el-input__inner {
          height: 32px;
          line-height: 32px;
        }
      }
    }

    // 调整多选框列的样式
    .el-table-column--selection .cell {
      padding-left: 10px !important;  // 增加左边距
      justify-content: flex-start;  // 左对齐
    }

    // 调整多选框的位置
    .el-checkbox {
      margin-right: 0;  // 移除右边距
      height: 40px;     // 设置与行高一致
      display: flex;
      align-items: center;
    }
  }
}
</style>
