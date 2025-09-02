<template>
  <div>
    <div>
      <el-collapse v-trim v-model="activeName" @change="changeActiveName">
        <el-collapse-item name="1">
          <template slot="title">
            基础信息<i class="header-icon el-icon-info" ></i>
          </template>
          <div>

            <el-form :inline="true" label-width="120px" label-position="right" size="small">
              <el-form-item label="节点id">
                <el-input v-trim v-model="id" disabled />
              </el-form-item>
              <el-form-item label="节点名称" required>
                <el-input v-trim v-model="name" />
              </el-form-item>
              <el-form-item label="备注">
                <el-input v-trim v-model="documentation" :rows="3" type="textarea" @change="updateDocumentation($event)" />
              </el-form-item>
            </el-form>
          </div>
        </el-collapse-item>
        <el-collapse-item name="2">
          <template slot="title">
            权限配置<i class="header-icon el-icon-info" ></i>
          </template>
          <div>
            <el-form :inline="true" label-width="120px" label-position="right" size="small">
              <el-form-item label="节点人员方式" required>
                <el-select v-trim v-model="findUserType" filterable clearable placeholder="请选择" @change="createOrUpdateCustomProperties('findUserType',$event)">
                  <el-option v-for="item in baseInfo.JJFlowNodeRoleTypeEnum" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
              <el-form-item v-if="findUserType === '2'" label="角色" required>
                <el-select v-trim v-model="roleCode" filterable placeholder="请选择" multiple clearable>
                  <el-option v-for=" p in roleList" :key="p.role_code" :label="p.role_name" :value="p.role_code" />
                </el-select>
              </el-form-item>
              <el-form-item v-if="findUserType === '1'" label="人员" required>
                <el-select v-trim v-model="userIdList" filterable placeholder="请选择" multiple clearable>
                  <el-option v-for=" p in userList" :key="p.id" :label="p.user_name" :value="p.id" />
                </el-select>
              </el-form-item>
              <el-form-item v-if="findUserType === '4'" label="方法获取" required>
                <el-input v-trim v-model="assigneeField" />
              </el-form-item>
              <el-form-item v-if="findUserType === '5'" label="远程方法获取" required>
                <el-select v-trim v-model="assigneeField" filterable placeholder="请选择" clearable>
                  <el-option v-for="item in JJFlowTemplateRemoteInterface" :key="item.interfaceCode" :label="item.interfaceCodeName" :value="item.interfaceCode"/>
                </el-select>
              </el-form-item>
              <el-form-item v-if="findUserType === '3'" label="架构层级" required>
                <el-select v-trim v-model="orgLevel" filterable placeholder="请选择">
                  <el-option v-for="item in baseInfo.JJFlowNodeRoleOrgTypeEnum" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
              <el-form-item v-if="findUserType === '6'" label="审批矩阵" required>
                <el-select v-trim v-model="matrixId" filterable placeholder="请选择" clearable @change="updateMatrixFields($event)">
                  <el-option v-for="item in matrixDrowList" :key="item.id" :label="item.matrix_name" :value="item.id"/>
                </el-select>
              </el-form-item>
              <el-form-item v-if="findUserType === '6'" label="矩阵条件" required>
                <el-select v-trim v-model="matrixVariate" filterable placeholder="请选择" clearable>
                  <el-option v-for="item in matrixVariatList" :key="item.id" :label="item.dictcode_name" :value="item.dictcode_key"/>
                </el-select>
              </el-form-item>
              <el-form-item v-if="findUserType === '6' && matrixId" label="矩阵结果" required>
                <el-select v-trim v-model="matrixFieldIds" filterable placeholder="请选择" multiple clearable>
                  <el-option v-for="item in matrixFieldDrowList" :key="item.id" :label="item.field_name" :value="item.id"/>
                </el-select>
              </el-form-item>
              <el-form-item label="完成策略" required>
                <el-radio-group v-trim v-model="signType">
                  <el-radio v-for="item in baseInfo.JJFlowNodeEmpTypeEnum" :key="item.value" :label="item.value">{{ item.name }}</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="节点按钮" required>
                <el-checkbox-group v-trim v-model="actionList">
                  <el-checkbox v-for="item in baseInfo.JJFlowNodeActionTypeEnum" :key="item.value" :label="item.value">{{ item.name }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-form>
          </div>
        </el-collapse-item>
        <el-collapse-item name="3" class="automatic-approval">
          <template slot="title">
            自动审批<i class="header-icon el-icon-info" ></i>
          </template>
          <div>
            <el-form label-width="120px" label-position="right" size="small">
              <div class="is-automatic">
                <el-checkbox v-model="autoApprove" true-label="1" false-label="0" />相邻节点自动审批（当前节点人员为上一节点人员时，自动审批）
              </div>
              <el-form-item label="设置同意规则">
                <el-input v-trim v-model="approveRule" :rows="3" type="textarea" />
              </el-form-item>
              <el-form-item label="设置驳回规则">
                <el-input v-trim v-model="rejectRule" :rows="3" type="textarea" />
              </el-form-item>
            </el-form>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
    <div>
    </div>
  </div>
</template>

<script>
import bpmnHelper from '../js/helper/BpmnHelper'
import elementHelper from '../js/helper/ElementHelper'
import { GetShopByUser, GetBaseData, GetUserPower } from '@/api/common'
import { GetUserList, GetRoleList, GetDropDownListHandle, GetFlowMatrixDrowList, GetFlowMatrixFieldDrowList } from '@/api/system'
import Apis from '@/api/jjFlowModule/bpmVariableList'

// 用户任务属性组件
export default {
  components: {},
  props: ['element'],
  inject: ['bpmnModeler'],
  data() {
    return {
      modeling: null,
      id: this.element.id || '',
      name: '',
      findUserType: '1',
      assigneeField: 'bpm_' + this.element.id + '_assignee_field',
      activeName: ['1', '2', '3'],
      userIdList: '',
      roleCode: '',
      matrixId: '',
      matrixFieldIds: [],
      matrixVariate: '',
      signType: '0',
      actionList: [],
      userTaskList: [],
      roleList: [],
      baseInfo: {},
      orgLevel: '1',
      userList: [],
      documentation: '',
      approveRule: '',
      rejectRule: '',
      autoApprove: '0',
      JJFlowTemplateRemoteInterface: [],
      matrixDrowList: [],
      matrixFieldDrowList: [],
      matrixVariatList: [],
      listQuery: {
        page_size: 999,
        page_no: 1,
        order_by: '',
        direction: '',
        dictcode_key: '',
        dictcode_name: '',
        template_id: ''
      }
    }
  },
  watch: {
    $route(to, from) {
      if (to.name === 'jjFlowTemplateList') {
        this.beforeunloadHandler()
      }
    },
    name: {
      handler(newVal, oldVal) {
        this.modeling.updateProperties(this.element, {
          name: newVal
        })
      }
    },
    // 监视元素变化
    element: {
      deep: true,
      immediate: true,
      handler(newVal, oldVal) {
        if (newVal.type === 'bpmn:UserTask') {
          const businessObject = newVal.businessObject
          // 名称
          this.name = businessObject.name
          // 备注
          this.documentation =
            (businessObject.documentation &&
              businessObject.documentation[0] &&
              businessObject.documentation[0].get('text')) ||
            ''
          // 设置初始值
          const bpmnModeler = this.bpmnModeler()
          const bpmnFactory = bpmnModeler.get('bpmnFactory')
          let extensionElements = businessObject.get('extensionElements')
          if (!extensionElements) {
            extensionElements = elementHelper.createElement(
              'bpmn:ExtensionElements',
              null,
              this.element,
              bpmnFactory
            )
          }
          const length = extensionElements.get('values').length
          let customProperties
          for (let i = 0; i < length; i++) {
            if (
              extensionElements.get('values')[i] &&
              extensionElements.get('values')[i].$type ===
                'flowable:CustomProperties'
            ) {
              customProperties = extensionElements.get('values')[i]
            }
          }
          console.log(12, customProperties)
          if (!customProperties) {
            customProperties = elementHelper.createElement(
              'flowable:CustomProperties',
              null,
              this.element,
              bpmnFactory
            )
            extensionElements.get('values').push(customProperties)
          }

          const modeling = bpmnModeler.get('modeling')
          modeling.updateProperties(this.element, {
            extensionElements: extensionElements
          })

          if (this.getPropertieByName(customProperties, 'findUserType')) {
            this.findUserType = this.getPropertieByName(
              customProperties,
              'findUserType'
            )
          } else {
            this.createOrUpdateCustomProperties(
              'findUserType',
              this.findUserType
            )
          }

          if (this.getPropertieByName(customProperties, 'assigneeField')) {
            this.assigneeField = this.getPropertieByName(
              customProperties,
              'assigneeField'
            )
          } else {
            this.createOrUpdateCustomProperties(
              'assigneeField',
              'bpm_' + newVal.id + '_assignee_field'
            )
          }

          if (this.getPropertieByName(customProperties, 'userIdList')) {
            var userStr = this.getPropertieByName(
              customProperties,
              'userIdList'
            )
            this.userIdList = (userStr.length > 0 && userStr.split(',')) || []
          } else {
            this.createOrUpdateCustomProperties('userIdList', this.userIdList)
          }
          if (this.getPropertieByName(customProperties, 'roleCode')) {
            var roleStr = this.getPropertieByName(customProperties, 'roleCode')
            this.roleCode = (roleStr.length > 0 && roleStr.split(',')) || []
          } else {
            this.createOrUpdateCustomProperties('roleCode', this.roleCode)
          }

          var matrixIdStr = this.getPropertieByName(customProperties, 'matrixId');
          console.log('matrixIdStr', matrixIdStr)
          matrixIdStr
            ? (this.matrixId = matrixIdStr)
            : this.createOrUpdateCustomProperties('matrixId', this.matrixId);

          var matrixFieldIdsStr = this.getPropertieByName(customProperties, 'matrixFieldIds');
          matrixFieldIdsStr
            ? (this.matrixFieldIds = (matrixFieldIdsStr.length > 0 && matrixFieldIdsStr.split(',')) || [])
            : this.createOrUpdateCustomProperties('matrixFieldIds', this.matrixFieldIds);

          var matrixVariateStr = this.getPropertieByName(customProperties, 'matrixVariate');
          matrixVariateStr
            ? (this.matrixVariate = matrixVariateStr)
            : this.createOrUpdateCustomProperties('matrixVariate', this.matrixVariate);

          if (this.getPropertieByName(customProperties, 'signType')) {
            this.signType = this.getPropertieByName(
              customProperties,
              'signType'
            )
          } else {
            this.createOrUpdateCustomProperties('signType', this.signType)
          }

          if (this.getPropertieByName(customProperties, 'orgLevel')) {
            this.orgLevel = this.getPropertieByName(
              customProperties,
              'orgLevel'
            )
          } else {
            this.createOrUpdateCustomProperties('orgLevel', this.orgLevel)
          }

          if (this.getPropertieByName(customProperties, 'actionList')) {
            var actionStr = this.getPropertieByName(
              customProperties,
              'actionList'
            )
            this.actionList =
              (actionStr.length > 0 && actionStr.split(',')) || []
          } else {
            this.createOrUpdateCustomProperties(
              'actionList',
              (this.actionList.length > 0 && this.actionList.join(',')) || ''
            )
          }
          // 自动审批
          if (this.getPropertieByName(customProperties, 'autoApprove')) {
            this.autoApprove = this.getPropertieByName(
              customProperties,
              'autoApprove'
            )
          } else {
            this.createOrUpdateCustomProperties('autoApprove', this.autoApprove)
          }

          // 同意规则
          if (this.getPropertieByName(customProperties, 'approveRule')) {
            this.approveRule = this.getPropertieByName(
              customProperties,
              'approveRule'
            )
          } else {
            this.createOrUpdateCustomProperties('approveRule', this.approveRule)
          }

          // 驳回规则
          if (this.getPropertieByName(customProperties, 'rejectRule')) {
            this.rejectRule = this.getPropertieByName(
              customProperties,
              'rejectRule'
            )
          } else {
            this.createOrUpdateCustomProperties('rejectRule', this.rejectRule)
          }
        }
      }
    },
    findUserType: {
      handler(newVal, oldVal) {
        if (newVal === '4') {
          this.assigneeField = 'bpm_' + this.element.id + '_assignee_field'
        }
        if (newVal === '5') {
          this.assigneeField = ''
        }
      }
    },
    assigneeField: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties('assigneeField', newVal)
      }
    },
    userIdList: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties(
          'userIdList',
          (newVal && newVal.join(',')) || ''
        )
      }
    },
    roleCode: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties(
          'roleCode',
          (newVal && newVal.join(',')) || ''
        )
      }
    },
    matrixId: {
      handler(newVal) {
        console.log('matrixId', newVal)
        this.createOrUpdateCustomProperties('matrixId', newVal)
      }
    },
    matrixFieldIds: {
      handler(newVal) {
        this.createOrUpdateCustomProperties('matrixFieldIds', (newVal && newVal.join(',')) || '')
      }
    },
    matrixVariate: {
      handler(newVal) {
        this.createOrUpdateCustomProperties('matrixVariate', newVal)
      }
    },
    signType: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties('signType', newVal)
      }
    },
    orgLevel: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties('orgLevel', newVal)
      }
    },
    actionList: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties('actionList', newVal)
      }
    },
    approveRule: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties('approveRule', newVal)
      }
    },
    rejectRule: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties('rejectRule', newVal)
      }
    },
    autoApprove: {
      handler(newVal, oldVal) {
        this.createOrUpdateCustomProperties('autoApprove', newVal)
      }
    }
  },
  mounted() {},
  created() {
    const bpmnModeler = this.bpmnModeler()
    this.modeling = bpmnModeler.get('modeling')
    window.addEventListener('beforeunload', (e) => this.beforeunloadHandler(e))
    this.getVariateList()
    this.getInfo()
  },
  destroyed() {
    window.removeEventListener('beforeunload', (e) =>
      this.beforeunloadHandler(e)
    )
  },
  methods: {

    /**
     * @description: 获取审批流变量列表
     * @param {*}
     * @return {*}
     */
    async getVariateList() {

      await this.updateMatrixFields(this.matrixId)

      var variateListQuery = { ...this.listQuery };
      variateListQuery['template_id'] = this.$route && this.$route.query && this.$route.query.id

      await Apis.GetDictCodePageList(variateListQuery).then(response => {
        if (response.data.res_status_code == 0) {
          const { data_list } = response.data.res_content
          this.matrixVariatList = [...data_list]
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      const getMemoryInfo = this.getSessionStorage('userTask_baseInfo')
      const baseInfoObj = (getMemoryInfo && JSON.parse(getMemoryInfo)) || {}
      const { userList, roleList } = baseInfoObj
      await GetBaseData({
        codetypes:
          'JJFlowNodeRoleTypeEnum,JJFlowNodeRoleOrgTypeEnum,JJFlowNodeActionTypeEnum,JJFlowNodeEmpTypeEnum'
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetDropDownListHandle().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.JJFlowTemplateRemoteInterface = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await GetFlowMatrixDrowList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.matrixDrowList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      if (!userList) {
        await GetUserList({
          page_size: 999999,
          page_no: 1
        }).then((response) => {
          if (response.data.res_status_code == 0) {
            this.userList = response.data.res_content.data_list.filter(
              (item) => item.action_flag > 0
            )
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.userList = userList
      }

      if (!roleList) {
        await GetRoleList({
          page_size: 999999,
          page_no: 1
        }).then((response) => {
          if (response.data.res_status_code == 0) {
            this.roleList = response.data.res_content.data_list
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.roleList = roleList
      }

      if (roleList && userList) {
        return
      }
      const baseInfoStr = JSON.stringify({
        userList: this.userList,
        roleList: this.roleList
      })
      this.setSessionStorage('userTask_baseInfo', baseInfoStr)
    },

    setSessionStorage(key, value) {
      window.sessionStorage.setItem(key, value)
    },

    getSessionStorage(key) {
      return window.sessionStorage.getItem(key)
    },

    beforeunloadHandler() {
      sessionStorage.removeItem('userTask_baseInfo')
    },

    getPropertieByName(customProperties, name) {
      return customProperties.get(name) || customProperties.$attrs[name]
    },

    updateDocumentation(value) {
      bpmnHelper.updateDocumentation(this.bpmnModeler(), this.element, value)
    },

    async updateMatrixFields(value) {
      if (!value) {
        this.matrixFieldDrowList = []
        return
      }

      const response = await GetFlowMatrixFieldDrowList({
        matrix_id: value
      });

      if (response.data.res_status_code == 0) {
        this.matrixFieldDrowList = response.data.res_content
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },

    createOrUpdateCustomProperties(property, value) {
      const that = this
      const bpmnModeler = that.bpmnModeler()
      const bpmnFactory = bpmnModeler.get('bpmnFactory')
      let extensionElements = bpmnHelper.getPropertie(
        that.element,
        'extensionElements'
      )

      if (!extensionElements) {
        extensionElements = elementHelper.createElement(
          'bpmn:ExtensionElements',
          null,
          this.element,
          bpmnFactory
        )
      }
      const length = extensionElements.get('values').length
      let customProperties
      let customPropertiesIndex = -1
      for (let i = 0; i < length; i++) {
        if (
          extensionElements.get('values')[i] &&
          extensionElements.get('values')[i].$type ===
            'flowable:CustomProperties'
        ) {
          customProperties = extensionElements.get('values')[i]
          customPropertiesIndex = i
        }
      }
      if (!customProperties) {
        customProperties = elementHelper.createElement(
          'flowable:CustomProperties',
          null,
          this.element,
          bpmnFactory
        )
      }

      const data = {}
      data[property] = value
      customProperties[property] = value

      if (customPropertiesIndex > -1) {
        extensionElements.get('values')[customPropertiesIndex] =
          customProperties
      } else {
        extensionElements.get('values').push(customProperties)
      }
      console.log('extensionElements===', extensionElements)
      const modeling = bpmnModeler.get('modeling')
      modeling.updateProperties(this.element, {
        extensionElements: extensionElements
      })
    },
    changeActiveName(activeNames) {
      this.activeName = ['1', '2', '3']
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/ .el-form--inline .el-form-item {
  display: block;
}

/deep/ .automatic-approval .el-form-item__content {
  width: 100%;
}
.automatic-approval {
  .is-automatic {
    margin-left: 120px;
  }
}
</style>
