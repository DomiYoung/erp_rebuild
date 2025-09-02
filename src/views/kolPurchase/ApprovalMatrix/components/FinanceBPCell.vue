<!--
 * @Descripttion: 表格财务BP选择单元格组件
 * @Author: Claude
 * @Date: 2023-08-01
 * @LastEditTime: 2023-08-01
-->
<template>
  <div class="finance-bp-cell">
    <div v-if="!visible" class="display-content" @click="startEditing">
      <div v-if="hasSelectedItems" class="selected-tags">
        <div class="tag-list">
          <div v-for="(items, type) in groupedSelectedItems" v-show="items.length > 0 && isCurrentSelectedType(type)" :key="type" class="grouped-tags">
            <div class="type-tags">
              <el-tag
                v-for="item in items"
                :key="`${type}-${item.strValue || item.role_code || item.id}`"
                size="small"
                closable
                @close.stop="handleRemoveSelectedTag(item)"
              >
                {{ getTypeName(type) }}:{{ item.strKey ||item.name || item.user_name || item.role_name }}
              </el-tag>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="empty-content">
        <i class="el-icon-plus"></i>
        <span>请选择</span>
      </div>
    </div>

    <!-- 编辑状态弹窗 -->
    <el-dialog
      title="选择财务BP"
      :visible.sync="visible"
      width="550px"
      :append-to-body="true"
      :close-on-click-modal="false"
      :before-close="cancelEditing"
    >
      <div class="selector-container">
        <el-form :inline="true" label-width="120px" label-position="right" size="small">
          <el-form-item label="节点人员方式" required>
            <el-select v-model="findUserType" filterable clearable class="filter-item" style="width: 300px;" placeholder="请选择" @change="handleModeChange">
              <el-option v-for="item in baseInfo.JJFlowNodeRoleTypeEnum" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>

          <!-- 根据不同的人员方式显示对应的选择项 -->
          <el-form-item v-if="findUserType === '2'" label="角色" required>
            <el-select v-model="roleValueList" class="filter-item" style="width: 300px;" filterable placeholder="请选择" multiple clearable @change="handleRoleSelectChange">
              <el-option
                v-for="p in roleList"
                :key="p.role_code"
                :label="p.role_name"
                :value="p.role_code"
              />
            </el-select>
          </el-form-item>

          <el-form-item v-if="findUserType === '1'" label="人员" required>
            <el-select v-model="personnelValueList" class="filter-item" style="width: 300px;" filterable placeholder="请选择" multiple clearable @change="handlePersonnelSelectChange">
              <el-option
                v-for="p in userList"
                :key="p.strValue"
                :label="p.strKey"
                :value="p.strValue"
              />
            </el-select>
          </el-form-item>

          <el-form-item v-if="findUserType === '3'" label="架构层级" required>
            <el-select v-model="orgLevel" class="filter-item" style="width: 300px;" filterable placeholder="请选择" @change="handleOrgLevelChange">
              <el-option
                v-for="item in baseInfo.JJFlowNodeRoleOrgTypeEnum"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item v-if="findUserType === '4'" label="方法获取" required>
            <el-input v-model="methodName" class="filter-item" style="width: 300px;" placeholder="请输入方法名称" />
          </el-form-item>

          <el-form-item v-if="findUserType === '5'" label="远程方法获取" required>
            <el-select v-model="remoteMethod" class="filter-item" style="width: 300px;" filterable placeholder="请选择" clearable @change="handleRemoteMethodChange">
              <el-option
                v-for="item in remoteInterfaceList"
                :key="item.interfaceCode"
                :label="item.interfaceCodeName"
                :value="item.interfaceCode"
              />
            </el-select>
          </el-form-item>

        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelEditing">取 消</el-button>
        <el-button type="primary" @click="confirmEditing">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'FinanceBPCell',
  props: {
    // 当前值
    value: {
      type: [Array, String],
      default: () => []
    },
    // 行数据
    row: {
      type: Object,
      default: () => ({})
    },
    // 列配置
    column: {
      type: Object,
      default: () => ({})
    },
    // 显示高度
    displayHeight: {
      type: Number,
      default: 60
    },
    // 从父组件传入的预加载用户列表
    preloadedUserList: {
      type: Array,
      default: () => []
    },
    // 从父组件传入的预加载角色列表
    preloadedRoleList: {
      type: Array,
      default: () => []
    },
    // 从父组件传入的预加载基础信息
    preloadedBaseInfo: {
      type: Object,
      default: () => ({})
    },
    // 从父组件传入的预加载远程接口列表
    preloadedRemoteList: {
      type: Array,
      default: () => []
    },
    // 用户列表是否已加载
    userListLoaded: {
      type: Boolean,
      default: false
    },
    // 角色列表是否已加载
    roleListLoaded: {
      type: Boolean,
      default: false
    },
    // 基础信息是否已加载
    baseInfoLoaded: {
      type: Boolean,
      default: false
    },
    // 远程接口列表是否已加载
    remoteListLoaded: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      visible: false,
      selectedItems: [],
      editingItems: [],
      baseInfo: {},
      userList: [],
      roleList: [],
      remoteInterfaceList: [],
      findUserType: '1', // 默认为指定人员模式
      orgLevel: '',
      methodName: '',
      remoteMethod: '',
      loading: false,
      selectedPersonnel: [],
      selectedRoles: [],
      selectedOrg: null,
      selectedMethod: null,
      selectedRemote: null,
      roleValueList: [],
      personnelValueList: [],
      // 用于保存编辑前的原始状态
      originalState: {
        findUserType: '1',
        selectedPersonnel: [],
        selectedRoles: [],
        selectedOrg: null,
        selectedMethod: null,
        selectedRemote: null,
        roleValueList: [],
        personnelValueList: []
      }
    }
  },
  computed: {
    // 判断是否有已选择的项
    hasSelectedItems() {
      return this.selectedPersonnel.length > 0 ||
             this.selectedRoles.length > 0 ||
             this.selectedOrg ||
             this.selectedMethod ||
             this.selectedRemote
    },

    // 获取所有已选择的项
    groupedSelectedItems() {
      return {
        personnel: this.selectedPersonnel || [],
        roles: this.selectedRoles || [],
        org: this.selectedOrg ? [this.selectedOrg] : [],
        method: this.selectedMethod ? [this.selectedMethod] : [],
        remote: this.selectedRemote ? [this.selectedRemote] : []
      }
    }
  },
  watch: {
    value: {
      handler(newVal) {
        // 初始化为空数组
        let valueToProcess = []

        // 根据类型处理值
        if (typeof newVal === 'string') {
          try {
            // 尝试解析JSON字符串
            if (newVal && newVal.trim()) {
              valueToProcess = JSON.parse(newVal)
            }
          } catch (e) {
            console.error('无法解析value字符串:', newVal, e)
          }
        } else if (Array.isArray(newVal)) {
          valueToProcess = [...newVal]
        }

        this.selectedItems = valueToProcess

        // 如果对话框没有打开，才初始化选中项
        // 这样可以确保在对话框打开时不会受到外部变化的影响
        if (!this.visible) {
          this.initSelectedFromValue()
          // 初始化完成后，保存状态用于取消恢复
          this.saveOriginalState()
        }
      },
      immediate: true,
      deep: true
    },
    // 监听父组件传入的预加载数据，更新本地数据
    preloadedUserList: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.userList = newVal
        }
      },
      immediate: true
    },
    preloadedRoleList: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.roleList = newVal
        }
      },
      immediate: true
    },
    preloadedBaseInfo: {
      handler(newVal) {
        if (newVal && Object.keys(newVal).length > 0) {
          this.baseInfo = newVal
        }
      },
      immediate: true
    },
    preloadedRemoteList: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.remoteInterfaceList = newVal
        }
      },
      immediate: true
    }
  },
  created() {
    // 初始化选中项
    this.initSelectedFromValue()
    // 初始化完成后，保存状态用于取消恢复
    this.saveOriginalState()
  },
  methods: {
    // 初始化选中项
    initSelectedFromValue() {
      // 如果是字符串，尝试解析为JSON数组
      if (typeof this.value === 'string') {
        try {
          const parsedValue = this.value ? JSON.parse(this.value) : []
          this.handleParsedValue(parsedValue)
        } catch (e) {
          console.error('无法解析value字符串为JSON:', e)
          this.resetSelectedItems()
        }
      } else if (this.value && Array.isArray(this.value)) {
        this.handleParsedValue(this.value)
      } else {
        this.resetSelectedItems()
      }
    },

    // 处理解析后的值
    handleParsedValue(parsedValue) {
      // 清空原有数据
      this.resetSelectedItems()

      // 根据类型分组存储
      if (Array.isArray(parsedValue) && parsedValue.length > 0) {
        // 获取第一个元素的类型
        const firstItem = parsedValue[0]
        const type = firstItem.type

        // 根据类型设置findUserType
        if (type === 'personnel') {
          this.findUserType = '1'
        } else if (type === 'roles') {
          this.findUserType = '2'
        } else if (type === 'org') {
          this.findUserType = '3'
        } else if (type === 'method') {
          this.findUserType = '4'
        } else if (type === 'remote') {
          this.findUserType = '5'
        }
        // 只处理当前选择的类型数据
        parsedValue.forEach(item => {
          if (item.type === type) {
            if (type === 'personnel') {
              // 将用户名或名称保存到对应字段
              const personItem = {
                id: item.id,
                strValue: item.id,
                strKey: item.name,
                name: item.name
              }
              this.selectedPersonnel.push(personItem)
              const id = item.id && Number(item.id)
              this.personnelValueList.push(id)
            } else if (type === 'roles') {
              // 将角色名或名称保存到对应字段
              const roleItem = {
                id: item.id,
                role_code: item.id,
                role_name: item.name,
                name: item.name
              }
              this.selectedRoles.push(roleItem)
              this.roleValueList.push(item.id)
            } else if (type === 'org') {
              this.selectedOrg = item
              this.orgLevel = item.id
            } else if (type === 'method') {
              this.selectedMethod = item
              this.methodName = item.name
            } else if (type === 'remote') {
              this.selectedRemote = item
              this.remoteMethod = item.id
            }
          }
        })
      }
    },

    // 重置所有选中项
    resetSelectedItems() {
      this.selectedPersonnel = []
      this.selectedRoles = []
      this.roleValueList = []
      this.personnelValueList = []
      this.selectedOrg = null
      this.selectedMethod = null
      this.selectedRemote = null
    },

    // 模式改变时更新查找类型并清除之前的选择
    handleModeChange(value) {
      if (this.findUserType !== value) {
        this.resetSelectedTypeData()
        this.findUserType = value
      }
    },

    // 重置所有选择数据
    resetSelectedTypeData() {
      // 清空所有选中数据
      this.selectedPersonnel = []
      this.personnelValueList = []
      this.selectedPersonnel = null
      this.roleValueList = []
      this.selectedRoles = null
      this.orgLevel = []
      this.selectedOrg = null
      this.selectedMethod = null
      this.methodName = ''
      this.selectedRemote = null
      this.remoteMethod = ''
    },

    // 组织架构层级变更
    handleOrgLevelChange(level) {
      this.orgLevel = level
      if (level) {
        const levelItem = this.baseInfo.JJFlowNodeRoleOrgTypeEnum.find(item => item.value === level)
        if (levelItem) {
          this.selectedOrg = {
            id: level,
            name: levelItem.name
          }
        }
      } else {
        this.selectedOrg = null
      }
    },

    // 添加方法
    handleAddMethod() {
      if (!this.methodName) {
        this.$message.warning('请输入方法名称')
        return
      }
      this.selectedMethod = {
        id: this.methodName,
        name: this.methodName,
        type: 'method'
      }
    },

    // 选择远程方法
    handleRemoteMethodChange(method) {
      if (method) {
        const methodItem = this.remoteInterfaceList.find(item => item.interfaceCode === method)
        if (methodItem) {
          this.selectedRemote = {
            id: method,
            name: methodItem.interfaceCodeName
          }
        }
      } else {
        this.selectedRemote = null
      }
    },

    // 移除标签
    handleRemoveTag(item, type) {
      if (type === 'personnel') {
        const index = this.selectedPersonnel.findIndex(i => i.strValue === item.id)
        if (index !== -1) {
          this.selectedPersonnel.splice(index, 1)
          this.personnelValueList = this.personnelValueList.filter(id => id !== item.strValue)
        }
      } else if (type === 'roles') {
        const index = this.selectedRoles.findIndex(i => i.id === item.id || i.role_code === item.id)
        if (index !== -1) {
          this.selectedRoles.splice(index, 1)
          this.roleValueList = this.roleValueList.filter(id => id !== (item.role_code || item.id))
        }
      } else if (type === 'org') {
        this.selectedOrg = null
        this.orgLevel = ''
      } else if (type === 'method') {
        this.selectedMethod = null
        this.methodName = ''
      } else if (type === 'remote') {
        this.selectedRemote = null
        this.remoteMethod = ''
      }
    },

    // 获取类型名称
    getTypeName(type) {
      const typeMap = {
        personnel: '人员',
        roles: '角色',
        org: '组织架构',
        method: '方法',
        remote: '远程方法'
      }
      return typeMap[type] || type
    },

    // 开始编辑
    async startEditing(skipSaveState = false) {
      // 保存当前状态，以便取消时恢复
      if (!skipSaveState) {
        this.saveOriginalState()
      }
      this.visible = true
    },

    // 保存原始状态
    saveOriginalState() {
      this.originalState = {
        findUserType: this.findUserType,
        selectedPersonnel: JSON.parse(JSON.stringify(this.selectedPersonnel || [])),
        selectedRoles: JSON.parse(JSON.stringify(this.selectedRoles || [])),
        selectedOrg: this.selectedOrg ? JSON.parse(JSON.stringify(this.selectedOrg)) : null,
        selectedMethod: this.selectedMethod ? JSON.parse(JSON.stringify(this.selectedMethod)) : null,
        selectedRemote: this.selectedRemote ? JSON.parse(JSON.stringify(this.selectedRemote)) : null,
        roleValueList: [...(this.roleValueList || [])],
        personnelValueList: [...(this.personnelValueList || [])],
        orgLevel: this.orgLevel,
        methodName: this.methodName,
        remoteMethod: this.remoteMethod
      }
    },

    // 恢复原始状态
    restoreOriginalState() {
      this.findUserType = this.originalState.findUserType
      this.selectedPersonnel = [...this.originalState.selectedPersonnel]
      this.selectedRoles = [...this.originalState.selectedRoles]
      this.selectedOrg = this.originalState.selectedOrg ? { ...this.originalState.selectedOrg } : null
      this.selectedMethod = this.originalState.selectedMethod ? { ...this.originalState.selectedMethod } : null
      this.selectedRemote = this.originalState.selectedRemote ? { ...this.originalState.selectedRemote } : null
      this.roleValueList = [...this.originalState.roleValueList]
      this.personnelValueList = [...this.originalState.personnelValueList]
      this.orgLevel = this.originalState.orgLevel
      this.methodName = this.originalState.methodName
      this.remoteMethod = this.originalState.remoteMethod
    },

    // 取消编辑
    cancelEditing() {
      // 恢复原始状态
      this.restoreOriginalState()
      this.visible = false
    },

    // 确认编辑
    confirmEditing() {
      // 获取当前所有选中的项目
      const allSelected = this.getAllSelectedItems()

      // 验证是否有选择的项目
      if (allSelected.length === 0) {
        if (this.findUserType === '4' && this.methodName) {
          // 如果是方法获取模式且有输入值，则自动添加
          this.handleAddMethod()
          const allSelected = this.getAllSelectedItems()
          if (allSelected.length > 0) {
            // 更新原始状态
            this.saveOriginalState()
            // 如果原始值是字符串类型，则输出JSON字符串
            if (typeof this.value === 'string') {
              this.$emit('input', JSON.stringify(allSelected))
              this.$emit('change', JSON.parse(JSON.stringify(allSelected)), this.row, this.column)
            } else {
              this.$emit('input', JSON.parse(JSON.stringify(allSelected)))
              this.$emit('change', JSON.parse(JSON.stringify(allSelected)), this.row, this.column)
            }
            this.visible = false
            return
          }
        }
        this.$message.warning('请至少选择一项')
        return
      }

      // 更新原始状态，这样下次取消时会保持当前确认的状态
      this.saveOriginalState()

      // 如果原始值是字符串类型，则输出JSON字符串
      if (typeof this.value === 'string') {
        this.$emit('input', JSON.stringify(allSelected))
        this.$emit('change', JSON.parse(JSON.stringify(allSelected)), this.row, this.column)
      } else {
        this.$emit('input', JSON.parse(JSON.stringify(allSelected)))
        this.$emit('change', JSON.parse(JSON.stringify(allSelected)), this.row, this.column)
      }

      this.visible = false
    },

    // 处理角色选择
    handleRoleSelectChange(value) {
      this.selectedRoles = this.roleList.filter(item => value.includes(item.role_code))
    },

    // 处理人员选择
    handlePersonnelSelectChange(value) {
      this.selectedPersonnel = this.userList.filter(item => value.includes(item.strValue))
    },

    // 移除已选择的标签
    handleRemoveSelectedTag(item) {
      // 获取当前行的所有字段
      const fieldKeys = Object.keys(this.row)
      // 找到当前类型对应的字段
      const currentField = fieldKeys.find(key => {
        const value = this.row[key]
        if (Array.isArray(value)) {
          return value.some(v => v.id === item.id)
        }
        return false
      })

      if (currentField) {
        // 获取对应的 rule_id
        const ruleIdKey = `${currentField}_rule_id`
        const ruleId = this.row[ruleIdKey]

        // 如果存在 rule_id，将其添加到 deleteRuleIds 中
        if (ruleId) {
          // 通过事件通知父组件更新 deleteRuleIds
          this.$emit('update-delete-rule-ids', ruleId)
        }

        // 直接从当前值中移除选中的项
        const newValue = this.value.filter(val => {
          // 根据不同类型的数据使用不同的标识符来比较
          const itemId = val.strValue || val.role_code || val.id
          const valId = item.strValue || item.role_code || item.id
          return itemId !== valId
        })

        // 更新值并触发change事件
        this.$emit('input', newValue)
        this.$emit('change', newValue, this.row, this.column)
      }
    },

    // 获取已选择项的类型
    getItemType(item) {
      if (item.strKey || this.selectedPersonnel.some(i => i.strValue === item.strValue)) {
        return 'personnel'
      } else if (item.role_name || item.role_code || this.selectedRoles.some(i => i.id === item.id || i.role_code === item.id)) {
        return 'roles'
      } else if (this.selectedOrg && this.selectedOrg.id === item.id) {
        return 'org'
      } else if (this.selectedMethod && this.selectedMethod.id === item.id) {
        return 'method'
      } else if (this.selectedRemote && this.selectedRemote.id === item.id) {
        return 'remote'
      }
      return ''
    },

    // 判断是否为当前选中的类型
    isCurrentSelectedType(type) {
      const typeMap = {
        personnel: this.findUserType === '1',
        roles: this.findUserType === '2',
        org: this.findUserType === '3',
        method: this.findUserType === '4',
        remote: this.findUserType === '5'
      }
      return typeMap[type]
    },

    // 获取所有选中的项目，根据当前findUserType返回相应类型的数据
    getAllSelectedItems() {
      const allSelected = []

      // 根据findUserType返回相应类型的数据
      switch (this.findUserType) {
      case '1': // 人员

        this.selectedPersonnel.forEach(item => {
          allSelected.push({
            id: item.strValue,
            name: item.strKey,
            type: 'personnel'
          })
        })
        break
      case '2': // 角色
        this.selectedRoles.forEach(item => {
          allSelected.push({
            id: item.id || item.role_code,
            name: item.role_name || item.name,
            type: 'roles'
          })
        })
        break
      case '3': // 组织
        if (this.selectedOrg && this.selectedOrg.id) {
          allSelected.push({
            id: this.selectedOrg.id,
            name: this.selectedOrg.name,
            type: 'org'
          })
        }
        break
      case '4': // 方法
        if (this.selectedMethod && this.selectedMethod.id) {
          allSelected.push({
            id: this.selectedMethod.id,
            name: this.selectedMethod.name,
            type: 'method'
          })
        }
        break
      case '5': // 远程接口
        if (this.selectedRemote && this.selectedRemote.id) {
          allSelected.push({
            id: this.selectedRemote.id,
            name: this.selectedRemote.name,
            type: 'remote'
          })
        }
        break
      }

      return allSelected
    }
  }
}
</script>

<style lang="scss" scoped>
.finance-bp-cell {
  width: 100%;

  .display-content {
    min-height: 34px;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    transition: background-color 0.3s;

    &:hover {
      background-color: #F5F7FA;
    }

    .selected-tags {
      display: flex;

      .tag-list {
        flex: 1;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 8px;

        .grouped-tags {
          display: flex;
          align-items: flex-start;
          margin-bottom: 4px;

          .type-prefix {
            color: #606266;
            font-size: 12px;
            white-space: nowrap;
            margin-right: 5px;
            line-height: 24px;
          }

          .type-tags {
            display: flex;
            flex-wrap: wrap;
            flex: 1;
            gap: 4px;

            .el-tag {
              margin: 2px;
            }
          }
        }
      }

      .tag-count {
        display: flex;
        align-items: flex-start;
        padding: 2px;
      }
    }

    .empty-content {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #909399;
      height: 34px;

      i {
        margin-right: 5px;
      }
    }
  }

  .selector-container {
    .selected-items-container {
      margin-top: 15px;
      padding: 10px;
      border: 1px solid #EBEEF5;
      border-radius: 4px;
      background-color: #F8F9FB;

      .selected-title {
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 10px;
        color: #606266;
      }

      .selected-cards {
        display: flex;
        flex-wrap: wrap;

        .selected-card {
          width: calc(33.33% - 10px);
          margin: 5px;
          padding: 10px;
          border: 1px solid #EBEEF5;
          border-radius: 4px;
          background-color: #FFFFFF;

          .card-header {
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 10px;
            color: #606266;
          }

          .card-body {
            .tag-item {
              margin: 2px 5px 2px 0;
            }
          }
        }
      }
    }
  }
}
</style>
