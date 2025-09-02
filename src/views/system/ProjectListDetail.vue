<!-- 项目列表detail -->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <tag v-if="baseInfo.PMS_Project_Execution_Status" :scene="changeType(this,baseInfo.PMS_Project_Execution_Status ,'execution_status',['name','style_label'])[1] ">{{ changeType(this,baseInfo.PMS_Project_Execution_Status,'execution_status',['name','style_label'])[0] }}</tag>
                <span v-if="flag!=3">
                  <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="savePurchaseApplyForOrder(1)">保存</el-button>
                  <el-button type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                </span>
                <span v-if="flag==3&&formdata.is_project_manager&&formdata.execution_status!=100">
                  <el-button v-waves class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="toEdit">编辑</el-button>
                </span>
              </el-col>
              <el-col :span="8" class="el-dropdown-container">
                <div class="flex_center_center">
                  <el-dropdown v-if="flag==3" trigger="click" placement="bottom-start">
                    <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item icon="el-icon-document-copy" @click.native="getDetailforCopy">复制</el-dropdown-item>
                      <el-dropdown-item v-if="formdata.execution_status!=10&&formdata.is_project_manager" icon="el-icon-close" @click.native="handleDelOpr">删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </el-col>
              <el-col v-if="flag==3" :span="8">
                <div class="flex_end_center pd0_5">
                </div>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
                <el-row class="form-main-body-class">
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="类别" prop="project_type">
                        <el-select v-trim v-model="formdata.project_type" :disabled="flag == 3" class="w100" clearable filterable placeholder="类别">
                          <el-option v-for="(item) in baseInfo.PMS_Project_Type " :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="项目编号" prop="project_id">
                        <el-input v-trim v-model="formdata.project_id" class="border_trans" disabled clearable placeholder="项目编号"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="项目名称" prop="project_name">
                        <el-input v-trim v-model="formdata.project_name" :disabled="flag == 3" class="border_trans" clearable placeholder="项目名称" />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="项目经理" prop="project_manager_id">
                        <el-select v-trim v-model="formdata.project_manager_id" :remote-method="(query)=>remoteGetUser(query,'userList')" :disabled="flag == 3" remote class="w100" clearable filterable placeholder="项目经理">
                          <el-option v-for="(item) in userList " :key="item.id" :label="item.user_name" :value="+item.id"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="预计开始时间" prop="estimated_start_time">
                        <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.estimated_start_time" type="date" placeholder="预计开始时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="预计结束时间" prop="estimated_finish_time">
                        <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.estimated_finish_time" type="date" placeholder="预计结束时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="实际开始时间" prop="actual_start_time">
                        <el-date-picker v-trim v-model="formdata.actual_start_time" disabled type="date" placeholder="实际开始时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="实际结束时间" prop="actual_finish_time">
                        <el-date-picker v-trim v-model="formdata.actual_finish_time" disabled type="date" placeholder="实际结束时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="执行状态" prop="execution_status">
                        <el-select v-trim v-model="formdata.execution_status" :disabled="flag == 3" class="w100" clearable filterable placeholder="执行状态">
                          <el-option v-for="(item) in baseInfo.PMS_Project_Execution_Status" :disabled="item.value<execution_status" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="项目描述" prop="project_description">
                        <el-input v-trim v-model="formdata.project_description" :disabled="flag == 3" type="textarea" autosize placeholder="项目描述" clearable class="w100" />
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-row>
              </el-form>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :active_status="formdata.execution_status"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :doc-model="docModel"
                :is-show-sp-btn="false"
                :active-name="approveActiveName"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                parent-component-name="ProjectListDetail">
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>
<script>
import '@/styles/purchaseSettlement/index.scss'
import lowCodeApis from '@/api/commonPage/commonForm'
import CommonApis from '@/api/commonPage/common'
import { number_format, parseTime, deepClone, changeType, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import { mapGetters } from 'vuex'
import { GetUserList } from '@/api/system'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import { ViewLog, GetBaseData } from '@/api/common'

export default {
  name: 'ProjectListDetail',
  directives: { waves },
  components: { DetailMultiTabsContainer },
  data() {
    return {
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看 4 复制
      backPath: this.$route.query.backPath,
      detailId: +this.$route.query.id,
      formdata: {
        project_manager_id: []
      },
      modular_key: '',
      logData: {},
      loading: false,
      saveLoading: false,
      baseInfo: {},
      baseInfoInt: {},
      docModel: 'PmsProjectOrder',
      QueryName: 'PMSProjectById',
      module: 'pms',
      approvePermissionData: {},
      approveActiveName: 'approveAndComment',
      needShowTabName: ['checkLog', 'operationLog'],
      fieldConf: {
        field_list: []
      },
      function_method: '',
      rules: {
        estimated_finish_time: [{ required: true, message: '请选择预计结束时间', trigger: 'change' }],
        estimated_start_time: [{ required: true, message: '请选择预计开始时间', trigger: 'change' }],
        project_type: [{ required: true, message: '请选择类别', trigger: 'change' }],
        execution_status: [{ required: true, message: '请选择执行状态', trigger: 'change' }],
        project_manager_id: [{ required: true, message: '请选择项目经理', trigger: 'change' }],
        project_description: [{ required: true, message: '请输入项目描述', trigger: 'change' }],
        project_name: [{ required: true, message: '请输入项目名称', trigger: 'change' }]
      },
      userList: [],
      execution_status: '0'
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    ...mapGetters(['jjflowModalIsShow'])
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow
    }
  },
  watch: {
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  async created() {
    if (this.flag != 1) {
      await this.getDetail()
    } else {
      const formdata = {
        project_manager_id: '', // 项目经理
        execution_status: '0', // 执行状态
        project_type: '', // 类别
        project_id: '待生成', // 项目编号
        project_name: '', // 项目名称
        estimated_start_time: null, // 预计开始时间
        estimated_finish_time: null, // 预计结束时间
        actual_start_time: null, // 实际开始时间
        actual_finish_time: null, // 实际结束时间
        project_description: '' // 项目描述
      }
      this.$set(this, 'formdata', formdata)
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
    }
    // if (this.flag == 3) this.GetPageTurningId(this.detailId, 0)
    this.getInfo()
  },
  methods: {
    number_format,
    changeType,
    parseTime,
    addClac,
    getInfo() {
      GetBaseData({
        codetypes:
          'PMS_Project_Type,PMS_Project_Execution_Status'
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
    async remoteGetUser(query, arr) {
      if (query !== '') {
        await this.getUserName(query, arr)
      } else {
        this[arr] = []
      }
    },
    getUserName(query, arr) {
      // 调用后台接口方法
      GetUserList({ user_name: query, page_size: 999999, page_no: 1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this[arr] = [...response.data.res_content.data_list]
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    async getDetail() {
      const queryData = {
        DocModel: this.docModel,
        id: this.detailId,
        QueryName: this.QueryName
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.$set(this, 'loading', true)
      await lowCodeApis['GetDocumentById'](params).then((response) => {
        if (response.data.res_status_code === '0') {
          const formdata = response.data.res_content.info
          this.formatData(formdata)
          this.remoteGetUser(formdata.project_manager_name, 'userList')
          if (this.flag == 3) {
            this.logData = {
              listQuery: {
                key: formdata.id,
                table: 'jj_project_tbl',
                serviceCode: this.module
              }
            }
          }
          if ((this.flag == 3 || this.flag == 2) && formdata.id) this.addViewLog(formdata.id) // 详情和编辑状态 记录查阅日志
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.$set(this, 'loading', false)
      })
    },
    // 初始化数据
    formatData(formdata) {
      const newFormdata = deepClone(formdata)
      if (!newFormdata.id) { newFormdata.id = null }
      if (!newFormdata.id || this.flag == 4) {
        newFormdata.project_id = '待生成'
        newFormdata.execution_status = '0'
      }
      newFormdata.estimated_start_time = parseTime(newFormdata.estimated_start_time, '{y}-{m}-{d}')
      newFormdata.estimated_finish_time = parseTime(newFormdata.estimated_finish_time, '{y}-{m}-{d}')
      newFormdata.actual_start_time = parseTime(newFormdata.actual_start_time, '{y}-{m}-{d}')
      newFormdata.actual_finish_time = parseTime(newFormdata.actual_finish_time, '{y}-{m}-{d}')
      if (this.flag == 4) {
        newFormdata.id = 0
        newFormdata.project_type = 'P'
        newFormdata.execution_status = '0'
        newFormdata.actual_start_time = null
        newFormdata.actual_finish_time = null
        newFormdata.operation_type = 'copy'
        newFormdata.source_project_id = formdata.project_id
      }
      this.execution_status = newFormdata.execution_status
      this.$set(this, 'formdata', Object.assign({}, newFormdata))
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
      setTimeout(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate('id')
      }, 100)
    },
    // 编辑
    toEdit() {
      this.$router.push({
        name: 'editProjectListDetail',
        query: {
          backPath: this.backPath,
          flag: 2,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    // 复制
    getDetailforCopy() {
      this.$router.push({
        name: 'addProjectListDetail',
        query: {
          backPath: this.backPath,
          flag: 4,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    // 删除
    handleDelOpr() {
      const params = {
        module: this.module,
        params: {
          id: this.detailId,
          docModel: this.docModel
        }
      }
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CommonApis.DeleteDocumentById({
              ...params
            }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.closeCurrentPage()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },
    // 处理低代码保存参数
    getSaveParams() {
      const formdata = deepClone(this.formdata)
      const formData = {
        docModel: this.docModel,
        'formData': JSON.stringify({ ...formdata })
      }
      const params = {
        module: this.module,
        params: { ...formData }
      }
      return params
    },
    savePurchaseApplyForOrder(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          // 预计结束不能小于预计开始时间
          if (this.formdata.estimated_finish_time < this.formdata.estimated_start_time) {
            return this.$message({
              type: 'error',
              message: '预计结束不能不能小于预计开始时间'
            })
          }
          this[`${type === 1 ? 'saveLoading' : 'saveAndPushLoading'}`] = true
          lowCodeApis[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](this.getSaveParams()).then(res => {
            this[`${type === 1 ? 'saveLoading' : 'saveAndPushLoading'}`] = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              // this.closeCurrentPage()
              this.handleOpenDetail({ id: res.data.res_content })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 5000
              })
            }
          })
        }
      })
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    },
    // 添加查阅记录
    addViewLog() {
      ViewLog({
        biz_order_id: this.detailId,
        doc_model: this.docModel
      }).then(response => {
        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/pms/viewProjectList/PmsProjectOrder',
        query: {
          id: row.id,
          flag: 3, // 1 新增, 2 编辑 3查看 4复制
          backPath: '/pms/projectList/PmsProjectOrder',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    }
  }
}
</script>
