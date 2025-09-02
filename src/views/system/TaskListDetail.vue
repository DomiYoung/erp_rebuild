<!-- 项目列表detail -->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <tag v-if="baseInfo.PMS_Task_Execution_Status" :scene="changeType(this,baseInfo.PMS_Task_Execution_Status ,'execution_status',['name','style_label'])[1] ">{{ changeType(this,baseInfo.PMS_Task_Execution_Status,'execution_status',['name','style_label'])[0] }}</tag>
                <span v-if="flag!=3">
                  <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(1)">保存</el-button>
                  <el-button type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                </span>
                <span v-if="flag==3">
                  <el-button v-waves v-if="(formdata.is_director||formdata.is_executor)&&execution_status!=100" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="toEdit">编辑</el-button>
                  <el-button v-waves v-if="formdata.is_executor&&execution_status==10" :loading="executeLoading" class="hasIcon-btn primary-btn" type="primary" size="mini" @click="handleImplement('20')">任务执行</el-button>
                  <el-button v-waves v-if="formdata.is_executor&&execution_status==20" :loading="executeLoading" class="hasIcon-btn primary-btn" type="primary" size="mini" @click="handleImplement('90')">执行完成</el-button>
                  <el-button v-waves v-if="formdata.is_director&&execution_status==90" :loading="executeLoading" class="hasIcon-btn primary-btn" type="primary" size="mini" @click="handleImplement('100')">执行验收</el-button>
                </span>
              </el-col>
              <el-col :span="8" class="el-dropdown-container">
                <div class="flex_center_center">
                  <el-dropdown v-if="flag==3" trigger="click" placement="bottom-start">
                    <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                    <el-dropdown-menu slot="dropdown">
                      <!-- <el-dropdown-item icon="el-icon-document-copy" @click.native="getDetailforCopy">复制</el-dropdown-item> -->
                      <el-dropdown-item v-if="formdata.execution_status!=20&&formdata.is_director" icon="el-icon-close" @click.native="handleDelOpr">删除</el-dropdown-item>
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
                      <el-form-item label="任务编号" prop="task_id">
                        <el-input v-trim v-model="formdata.task_id" class="" disabled clearable placeholder="任务编号"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="任务名称" prop="task_name">
                        <el-input v-trim v-model="formdata.task_name" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" class="" clearable placeholder="任务名称" />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="类别" prop="task_type">
                        <el-select v-trim v-model="formdata.task_type" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" class="w100" clearable filterable placeholder="类别">
                          <el-option v-for="(item) in baseInfo.PMS_Task_Type" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="项目" prop="project_id">
                        <el-select v-trim v-model="formdata.project_id" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" class="w100" clearable filterable placeholder="项目" @change="handleProjectChange">
                          <el-option v-for="(item) in projectList" :key="item.project_id" :label="item.project_name" :value="item.project_id"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="项目编号" prop="project_id">
                        <el-input v-trim v-model="formdata.project_id" class="" disabled clearable placeholder="项目编号"/>
                      </el-form-item>
                    </el-col>

                    <el-col :span="6">
                      <el-form-item label="父级任务" prop="parent_task_id">
                        <el-select v-trim v-model="formdata.parent_task_id" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" class="w100" clearable filterable placeholder="父级任务" @change="handleParentTaskChange">
                          <el-option v-for="(item) in taskList" :key="item.task_id" :label="item.task_name" :value="item.task_id"/>
                        </el-select>
                      </el-form-item>
                    </el-col>

                    <!-- </el-row>
                  <el-row :gutter="20"> -->
                    <el-col v-if="formdata.task_type=='T'" :span="6">
                      <el-form-item label="任务子类别" prop="task_sub_type">
                        <el-select v-trim v-model="formdata.task_sub_type" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" class="w100" clearable filterable placeholder="任务子类别">
                          <el-option v-for="(item) in baseInfo.PMS_Sub_Task_Type" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.task_type=='T'" :span="6">
                      <el-form-item label="执行状态" prop="execution_status">
                        <el-select v-trim v-model="formdata.execution_status" :disabled="execution_status>10" class="w100" clearable filterable placeholder="执行状态">
                          <el-option v-for="(item) in baseInfo.PMS_Task_Execution_Status" :disabled="item.value>10" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>

                    <!-- </el-row>
                  <el-row :gutter="20"> -->
                    <el-col :span="6">
                      <el-form-item label="预计开始时间" prop="estimated_start_time">
                        <el-date-picker v-trim :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" v-model="formdata.estimated_start_time" type="date" placeholder="预计开始时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.task_type=='T'" :span="6">
                      <el-form-item label="预计结束时间" prop="estimated_finish_time">
                        <el-date-picker v-trim :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" v-model="formdata.estimated_finish_time" type="date" placeholder="预计结束时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="实际开始时间" prop="actual_start_time">
                        <el-date-picker v-trim v-model="formdata.actual_start_time" disabled type="date" placeholder="实际开始时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.task_type=='T'" :span="6">
                      <el-form-item label="实际结束时间" prop="actual_finish_time">
                        <el-date-picker v-trim v-model="formdata.actual_finish_time" disabled type="date" placeholder="实际结束时间" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>

                    <el-col :span="6">
                      <el-form-item label="负责人" prop="director_id">
                        <el-select v-trim v-model="formdata.director_id" :remote-method="(query)=>remoteGetUser(query,'directorList')" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" remote class="w100" multiple clearable filterable placeholder="负责人">
                          <el-option v-for="(item) in directorList " :key="item.id" :label="item.user_name" :value="+item.id"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="执行人" prop="executor_id">
                        <el-select v-trim v-model="formdata.executor_id" :remote-method="(query)=>remoteGetUser(query,'executorList')" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" remote class="w100" multiple clearable filterable placeholder="执行人">
                          <el-option v-for="(item) in executorList " :key="item.id" :label="item.user_name" :value="+item.id"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="任务排序编号" prop="task_sort_no">
                        <el-input v-trim v-model="formdata.task_sort_no" :min="0" :max="99" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" type="number" class="w100" clearable filterable placeholder="任务排序编号"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="12">
                      <el-form-item label="任务描述" prop="task_description">
                        <el-input v-trim v-model="formdata.task_description" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" type="textarea" autosize placeholder="任务描述" clearable class="w100" />
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.task_type=='T'&&formdata.task_sub_type==2" :span="12">
                      <el-form-item label="指令集" prop="instruction">
                        <el-input v-trim v-model="formdata.instruction" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" type="textarea" autosize placeholder="指令集" clearable class="w100" />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="24" class="">
                      <el-form-item label="交付成果" prop="deliverables">
                        <wangeditor v-if="flag!=3" ref="editor" :editor-content.sync="formdata.deliverables" v-model="formdata.deliverables" height="200px" />
                        <div v-else id="deliverables" v-html="formdata.deliverables"></div>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="24">
                      <el-form-item label="附件" prop="file_list">
                        <UploadFileV1 id="logo" :is-allow="flag!=3" :disabled="flag==3" :files="formdata.file_list" :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx,.csv'" :version="2" :max-files="999" class-name1="PMS" class-name2="ProjectManagement" @changeFileList="changeFileList"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <!-- 新增、编辑时并有负责人权限可添加，删除 -->
                  <el-row v-if="(flag==1||(flag==2&&formdata.is_director))&&formdata.task_type=='T'" class="mg_bom_10">
                    <!-- 查看状态 以及 完善状态时不可修改 -->
                    <el-row>
                      <el-col :span="14">
                        <el-button v-waves :disabled="multipleSelection.length == 0" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
                          <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                        </el-button>
                      </el-col>
                      <el-col :span="10" class="text-right">
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAdd">新增关联关系</el-button>
                      </el-col>
                    </el-row>
                  </el-row>
                  <el-form v-if="formdata.relationship_list&&formdata.task_type=='T'" ref="formData" :model="formdata" style="position: relative;">
                    <el-table
                      v-loading="loading"
                      id="detail"
                      ref="table1"
                      :key="999"
                      :data="formdata.relationship_list"
                      class="tableStyle2"
                      border
                      fit
                      stripe
                      highlight-current-row
                      @selection-change="handleSelectionChange"
                    >
                      <el-table-column v-if="+flag!=3" type="selection" align="center" width="40"/>
                      <el-table-column v-if="+flag===3" label="  " align="center" width="40" prop="index" type="index"/>
                      <el-table-column label="依赖任务" prop="related_task_id" align="left">
                        <template slot-scope="scope">
                          <span v-if="+flag===3">{{ scope.row.related_task_name }}</span>
                          <el-form-item v-else :prop="`relationship_list[${scope.$index}].related_task_id`" :rules="[{ required: true, message: '', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                            <el-select v-trim v-model="scope.row.related_task_id" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" class="w100" clearable filterable placeholder="依赖任务">
                              <el-option v-for="(item) in allTaskList" :key="item.task_id" :label="item.task_name" :value="item.task_id"/>
                            </el-select>
                          </el-form-item>
                        </template>
                      </el-table-column>
                      <el-table-column label="关系类别" prop="relationship_type" align="left">
                        <template slot-scope="scope">
                          <span v-if="+flag===3">{{ scope.row.relationship_type_name }}</span>
                          <el-form-item v-else :prop="`relationship_list[${scope.$index}].relationship_type`" :rules="[{ required: true, message: '', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                            <el-select v-trim v-model="scope.row.relationship_type" :disabled="!!(flag == 3||(formdata.is_executor&&!formdata.is_director))" class="w100" clearable filterable placeholder="关系类别">
                              <el-option v-for="(item) in baseInfo.PMS_Task_Relationship_Type" :key="item.value" :label="item.name" :value="item.value"/>
                            </el-select>
                          </el-form-item>
                        </template>
                      </el-table-column>
                    </el-table>
                  </el-form>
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
                parent-component-name="TaskListDetail">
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
import { number_format, parseTime, deepClone, changeType, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import { mapGetters } from 'vuex'
import { GetUserList } from '@/api/system'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import { ViewLog, GetBaseData } from '@/api/common'
import { GetProjectDic, GetAggregateListByProject, GetTaskDic, ChangeTaskStatus, DeleteTask } from '@/api/system'
import wangeditor from '@/views/warehouse/components/wangeditor'
import UploadFileV1 from '@/components/UploadFileV1'

export default {
  name: 'TaskListDetail',
  directives: { waves },
  components: { DetailMultiTabsContainer, wangeditor, UploadFileV1 },
  data() {
    return {
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看 4 复制
      backPath: this.$route.query.backPath,
      detailId: +this.$route.query.id,
      formdata: {
        director_id: [],
        executor_id: [],
        relationship_list: []
      },
      modular_key: '',
      logData: {},
      loading: false,
      saveLoading: false,
      baseInfo: {},
      baseInfoInt: {},
      docModel: 'PmsProjectTaskOrder',
      QueryName: 'PMSTaskDetail',
      module: 'pms',
      approvePermissionData: {},
      approveActiveName: 'approveAndComment',
      needShowTabName: ['checkLog', 'operationLog'],
      fieldConf: {
        field_list: []
      },
      function_method: '',
      rules: {
        project_id: [{ required: true, message: '请选择项目', trigger: 'change' }],
        estimated_finish_time: [{ required: true, message: '请选择预计结束时间', trigger: 'change' }],
        estimated_start_time: [{ required: true, message: '请选择预计开始时间', trigger: 'change' }],
        task_type: [{ required: true, message: '请选择类别', trigger: 'change' }],
        execution_status: [{ required: true, message: '请选择执行状态', trigger: 'change' }],
        director_id: [{ required: true, message: '请选择负责人', trigger: 'change' }],
        executor_id: [{ required: true, message: '请选择执行人', trigger: 'change' }],
        task_description: [{ required: true, message: '请输入任务描述', trigger: 'change' }],
        task_name: [{ required: true, message: '请输入任务名称', trigger: 'change' }],
        task_sub_type: [{ required: true, message: '请选择任务子类别', trigger: 'change' }],
        task_sort_no: [{ required: true, message: '请输入任务排序编号', trigger: 'change' }]
      },
      directorList: [],
      executorList: [],
      execution_status: '0',
      projectList: [], // 项目
      taskList: [], // 集合任务
      allTaskList: [], // 所有任务+里程碑
      multipleSelection: [],
      executeLoading: false,
      userinfo: {}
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
        project_id: '', // 项目编号
        director_id: '', // 负责人
        executor_id: '', // 执行人
        execution_status: '0', // 执行状态
        task_type: '', // 类别
        task_sub_type: '', // 任务子类别
        task_id: '待生成', // 任务编号
        task_name: '', // 任务名称
        estimated_start_time: null, // 预计开始时间
        estimated_finish_time: null, // 预计结束时间
        actual_start_time: null, // 实际开始时间
        actual_finish_time: null, // 实际结束时间
        task_description: '', // 任务描述
        relationship_list: [],
        deliverables: ''
      }
      if (this.$route.query.project_id) {
        this.$set(formdata, 'project_id', this.$route.query.project_id)
        this.getTaskListByProject(formdata.project_id)
        this.getTaskDic(formdata.project_id)
      }
      if (this.$route.query.task_id) {
        this.$set(formdata, 'parent_task_id', this.$route.query.task_id)
      }
      if (this.$route.query.task_sub_type) {
        this.userinfo = this.$store.getters.userinfo
        this.$set(formdata, 'task_sub_type', this.$route.query.task_sub_type)
        this.$set(formdata, 'task_type', 'T')
        this.$set(formdata, 'estimated_start_time', parseTime(new Date()))
        this.$set(formdata, 'estimated_finish_time', parseTime(new Date()))
        this.remoteGetUser(this.userinfo.login_id, 'directorList')
        this.$set(formdata, 'director_id', [this.userinfo.id])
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
          'PMS_Task_Type,PMS_Task_Execution_Status,PMS_Sub_Task_Type,PMS_Task_Relationship_Type'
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
      // 获取项目下拉
      GetProjectDic().then(response => {
        if (+response.data.res_status_code === 0) {
          this.projectList = response.data.res_content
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
    // 获取项目下的集合任务
    getTaskListByProject(project_id) {
      GetAggregateListByProject({ project_id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.taskList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取项目下的所有任务和里程碑
    getTaskDic(project_id) {
      GetTaskDic({ project_id, current_task_id: this.formdata.task_id, current_parent_task_id: this.formdata.parent_task_id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.allTaskList = response.data.res_content
          this.formdata.relationship_list.forEach(item => {
            if (this.formdata.parent_task_id && item.related_task_id && this.formdata.parent_task_id == item.related_task_id) {
              this.$set(item, 'related_task_id', '')
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleParentTaskChange() {
      this.getTaskDic(this.formdata.project_id)
    },
    handleProjectChange(val) {
      this.getTaskListByProject(val)
      this.getTaskDic(val)
    },
    // 上传附件
    changeFileList(arr) {
      this.$set(this.formdata, 'file_list', arr)
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 删除明细行数据
    handleBatchDel() {
      const list = [...this.formdata.relationship_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.related_task_id === item.related_task_id) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'relationship_list', list)
        })
    },
    handleAdd() {
      const obj = {
        'task_id': this.flag == 2 ? this.formdata.task_id : '',
        'related_task_id': '',
        'relationship_type': ''
      }
      // this.$set(this.formdata, 'relationship_list', [])
      this.formdata.relationship_list.push(obj)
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
          this.getTaskListByProject(formdata.project_id)
          this.getTaskDic(formdata.project_id)
          if (formdata.director_name && formdata.director_name.length > 0) {
            formdata.director_name.forEach(item => {
              this.remoteGetUser(item, 'directorList')
            })
          }
          if (formdata.executor_name && formdata.executor_name.length > 0) {
            formdata.executor_name.forEach(item => {
              this.remoteGetUser(item, 'executorList')
            })
          }
          if (this.flag == 3) {
            this.logData = {
              listQuery: {
                key: formdata.id,
                table: 'jj_project_task_tbl',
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
      if (!newFormdata.task_id || this.flag == 4) newFormdata.task_id = '待生成'
      newFormdata.estimated_start_time = parseTime(newFormdata.estimated_start_time, '{y}-{m}-{d}')
      newFormdata.estimated_finish_time = parseTime(newFormdata.estimated_finish_time, '{y}-{m}-{d}')
      newFormdata.actual_start_time = parseTime(newFormdata.actual_start_time, '{y}-{m}-{d}')
      newFormdata.actual_finish_time = parseTime(newFormdata.actual_finish_time, '{y}-{m}-{d}')
      // this.deliverables.txt.html(newFormdata.deliverables)
      if (this.flag == 4) {
        newFormdata.id = 0
        newFormdata.task_type = 'P'
        newFormdata.execution_status = '0'
        newFormdata.actual_start_time = null
        newFormdata.actual_finish_time = null
        newFormdata.relationship_list = []
        newFormdata.deliverables = ''
        newFormdata.file_list = []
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
        name: 'editTaskListDetail',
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
        name: 'addTaskListDetail',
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
        id: this.formdata.id
      }
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            DeleteTask({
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
      // this.$refs.editor ? this.formdata.deliverables = this.$refs.editor.getWords() : ''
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
    checkForm(formName) {
      return new Promise((resolve, reject) => {
        this.$refs[formName].validate(valid => {
          if (valid) {
            resolve()
          } else reject()
        })
      })
    },
    handleSave(type) {
      const list = []
      list.push(this.checkForm('ruleForm'))
      this.$refs.formData && list.push(this.checkForm('formData'))
      Promise.all(list).then(() => {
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
      ).catch(e => {
        return e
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
    // 任务执行，执行完成，执行验收
    handleImplement(status) {
      this.executeLoading = true
      ChangeTaskStatus({ execution_status: status, id: this.formdata.id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.executeLoading = false
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          // this.closeCurrentPage()
          this.handleOpenDetail({ id: this.formdata.id })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 查看详情
    handleOpenDetail(row) {
      this.flag != 3 && this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/pms/viewTaskListDetail/PmsProjectTaskOrder',
        query: {
          id: row.id,
          flag: 3, // 1 新增, 2 编辑 3查看 4复制
          t: +new Date(),
          parent_t: +new Date(),
          backPath: '/pms/taskList/PmsProjectTaskOrder'
        }
      })
    }
  }
}
</script>
