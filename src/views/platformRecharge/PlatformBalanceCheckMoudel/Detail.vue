<template>
  <!-- =系统账户余额对账单详情 -->
  <div
    v-loading="detailLoading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container" align="middle">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <tag :scene="changeType()[1]">{{ changeType()[0] }}</tag>

                  <el-button
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    type="default"
                    @click="returnPage"
                  >返回</el-button>
                  <el-button
                    v-if="+psFormData.status === 0"
                    :loading="onSubmitCheckLoading"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    size="mini"
                    @click="onSubmitCheck"
                  >提交审批</el-button>
                  <el-button
                    v-if="modular_key && approvePermissionData.is_revoke"
                    v-preventReClick
                    v-waves
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    @click="revokeCheck"
                  ><svg-icon class-name="unredo" icon-class="unredo" /> 撤回
                  </el-button>
                </el-col>
                <el-col :span="4" />
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <span
                      v-if="approvePermissionData.is_reciew"
                      class="fz-13"
                    >待您审批：</span>
                    <ApproveBtnGroup
                      v-if="psFormData.id && approvePermissionData.is_reciew"
                      v-bind="$attrs"
                      :id="psFormData.id"
                      ref="ApproveBtnGroup"
                      :modular_key="modular_key"
                      :is-show-btn-continue-approve="false"
                      :back-btn-disable="true"
                      :is-show-btn="approvePermissionData.is_reciew"
                      parent-component-name="AccountBalanceStatementDetail"
                      @spBtnOprFunc="spBtnOprFunc"
                    />
                    <el-button
                      v-if="+psFormData.status === 0"
                      v-waves
                      :loading="refreshLoading"
                      class="color333 hasIcon-btn"
                      size="mini"
                      round
                      type="default"
                      icon="el-icon-refresh"
                      @click="handleOperate"
                    >更新</el-button>
                  </div>
                </el-col>
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="">
        <el-card class="pd10">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <DetailInfo
                ref="DetailInfo"
                :type="type"
                :total="total"
                :form-data="psFormData"
                @refresh="getDetail"
                @isClickBtn="changeIsClickBtn"
              />
              <el-tabs v-model.trim="activeName" @tab-click="handleTabClick">
                <el-tab-pane label="系统账户流水" name="systemAccount">
                  <keep-alive>
                    <CommonList
                      v-if="activeName == 'systemAccount'"
                      ref="detailInfoCommonList"
                      :tabs-query="tabsQuery"
                      :table-height="tableHeight"
                      :module-prop="modules"
                      :doc-model-prop="'PlatformBalanceCheckSystemFlowMoudel'"
                    />
                  </keep-alive>
                </el-tab-pane>
                <el-tab-pane label="平台账户流水" name="platformAccount">
                  <keep-alive>
                    <CommonList
                      v-if="activeName == 'platformAccount'"
                      ref="commonList"
                      :tabs-query="tabsQuery"
                      :table-height="tableHeight"
                      :module-prop="modules"
                      :doc-model-prop="'PlatformBalanceCheckPlatformFlowMoudel'"
                    >
                      <template
                        slot="customSearchHeader"
                        slot-scope="slotProps"
                      >
                        <el-select
                          v-model="slotProps.scopeData.listQueryDatas.flow_type_value"
                          v-trim
                          class="filter-item"
                          clearable
                          style="width: 200px"
                          placeholder="源交易类型"
                          filterable
                        >
                          <el-option
                            v-for="item in tradeTypeList"
                            :key="item.value"
                            :label="item.name"
                            :value="item.value"
                          />
                        </el-select>
                      </template>
                    </CommonList>
                  </keep-alive>
                </el-tab-pane>
              </el-tabs>
            </el-col>
            <el-col
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
            >
              <div class="left_border">
                <DetailMultiTabsContainer
                  v-if="psFormData.id && modular_key"
                  :id="psFormData.id"
                  :is-low-code-type="true"
                  :is-custom="true"
                  :log-data="logData"
                  :is-fefresh-jjflow="isRefreshJJflow"
                  :modular_key="modular_key"
                  :need-show-tab-name="needShowTabName"
                  :doc-model="docModel"
                  :is-show-sp-btn="approvePermissionData.is_reciew"
                  parent-component-name="AccountBalanceStatementDetail"
                  @spBtnOprFunc="spBtnOprFunc"
                >
                  <template slot="tab_body"></template>
                </DetailMultiTabsContainer>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <!-- 提交审批选择部门 -->
      <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
      <el-dialog
        :show-close="false"
        :visible.sync="dialogVisible"
        :close-on-click-modal="false"
        :append-to-body="true"
        :before-close="handleClose"
        title="提示"
        width="30%"
      >
        <span>{{ dialogMessage }}</span>
        <span slot="footer" class="dialog-footer">
          <el-button @click="handleClose">好的，我知道了!</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>
<script>
import FormApis from '@/api/commonPage/commonForm.js'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import lowCodeApis from '@/api/commonPage/commonForm'
import DetailInfo from './components/DetailInfo'
import waves from '@/directive/waves' // Waves directive
import CommonList from '@/views/commonPage/commonList'
import Approvedepartment from '@/components/Approvedepartment'
import APIS from '@/api/platformRecharge/index'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import { CheckUserPower, ViewLog, SendBack } from '@/api/common'
import { EexcuteDataSource } from '@/api/system'
export default {
  name: 'PlatformBalanceCheckMoudelDetail',
  components: {
    DetailMultiTabsContainer,
    Approvedepartment,
    DetailInfo,
    CommonList,
    ApproveBtnGroup
  },
  directives: {
    waves
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsRefreshBackNode: () => this.isRefreshBackNode
    }
  },
  data() {
    return {
      dialogMessage: '',
      tradeTypeList: [],
      id: '',
      modules: 'celeb',
      psFormData: {},
      activeName: 'systemAccount',
      detailLoading: false,
      docModel: 'PlatformBalanceCheckMoudel',
      queryName: 'GetPlatformBalanceCheckById',
      module: 'celeb',
      onSubmitCheckLoading: false,
      logData: {},
      approvePermissionData: {}, // 判断是否显示审批按钮
      modular_key: 'platform_balance_check_jjflow',
      needShowTabName: [
        'approveAndComment',
        'reviewProcess',
        'checkLog',
        'operationLog'
      ],
      detailsList: Object.freeze([]),
      total: 0,
      refreshLoading: false,
      tableHeight: '24vh',
      flowOperationData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      tabsQuery: {},
      FlowForm: {},
      dialogVisible: false,
      isClickBth: false
    }
  },
  created() {
    const { type, id } = this.$route.query
    this.id = id
    this.type = type
    this.tabsQuery = { id }
    this.getDetail()
  },
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
        this.isRefreshBackNode = false
      }
    })
  },
  methods: {
    /**
     * 检查平衡流程状态。根据状态决定是否可以继续提交审批。
     * @returns {Boolean} 返回是否存在正在处理的流程。
     */
    CheckBalanceFlowStatus() {
      return new Promise((resolve, reject) => {
        APIS.CheckBalanceFlowStatus({ id: +this.id })
          .then((res) => {
            this.refreshLoading = false
            if (+res.data.res_status_code === 0) {
              const { isUpdate, message } = res.data.res_content
              if (isUpdate) {
                this.dialogVisible = true // 显示对话框
                this.dialogMessage = message // 设置对话框消息
              }
              resolve(isUpdate) // 使用resolve返回是否有更新
            } else {
              this.$message.error(res.data.res_message)
              resolve(false) // 在错误情况下返回false
            }
          })
          .catch((error) => {
            this.$message.error('网络错误或服务器问题')
            reject(error) // 在网络错误时reject这个Promise
          })
      })
    },

    /**
     * @description: 更新信息弹框关闭会执行详情数据更新
     */
    handleClose() {
      this.dialogVisible = false
      this.handleOperate()
    },

    /**
     * @description: 下拉框 - 交易类型。
     */
    getInfo() {
      if (this.id) {
        EexcuteDataSource({
          data_source_code: 'GetPlatformBalanceFlowMapingList',
          keyword_value: this.id || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.tradeTypeList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },

    /**
     * @description: 获取当前人的审批权限。
     */
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: +this.id,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'approvePermissionData', response.data.res_content)
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
     * @description: 返回当前单据的状态名称和样式。获取当前单据状态。
     * @return {Array} 包含状态名称和样式的数组。
     */
    changeType() {
      return [
        this.psFormData.status_name || '草稿',
        this.psFormData.style_label || 'start'
      ]
    },

    /**
     * @description: 提交审批请求。首先检查流程状态，如果流程可以继续，则提交审批数据。
     */
    async onSubmitCheck() {
      // 使用 await 等待检查流程状态
      const flowActive = await this.CheckBalanceFlowStatus()
      if (flowActive) {
        return // 如果有流程在处理中，则不继续执行
      }

      // 构建提交参数
      const params = {
        docModel: this.docModel,
        id: this.id,
        ...(Object.keys(this.FlowForm).length > 0 ? { FlowForm: this.FlowForm } : {})
      }

      // 设置加载状态，并调用API
      this.onSubmitCheckLoading = true
      lowCodeApis.CreateJJFlow({ module: this.module, params })
        .then((res) => {
          this.onSubmitCheckLoading = false // 重置加载状态
          if (res.data.res_status_code === '0') {
            this.$message.success('操作成功！')
            this.isRefreshJJflow = true // 标记需要刷新流程
            this.getDetailContent() // 重新获取详细内容
          } else if (+res.data.res_status_code === 99099) {
            // 找不到上级审批人，调用选择部门组件
            this.$refs.approvedepartment.getDepartmentList()
          } else {
            this.$message({
              dangerouslyUseHTMLString: true, // 重点代码
              message: res.data.res_message,
              type: 'error'
            })
          }
        })
        .catch((error) => {
          this.onSubmitCheckLoading = false
          this.$message.error('提交失败：' + error.message)
        })
    },

    /**
     * @description: 选择部门后提交审批
     * @param { Object } data - 选择的部门信息。
     */
    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      // 多部门选择
      this.onSubmitCheck() // 选择的部门id
    },

    /**
     * @description: 获取部门列表
     */
    getDepartmentList() {
      this.$refs.approvedepartment.getDepartmentList()
    },

    /**
     * @description: 获取详情明细
     */
    async getDetail() {
      const queryData = {
        docModel: this.docModel,
        id: +this.id,
        queryName: this.queryName
      }

      this.detailLoading = true
      try {
        const res = await FormApis.GetDocumentById({ module: this.module, params: queryData })
        if (res.data.res_status_code === '0') {
          this.psFormData = res.data.res_content.info
          this.detailLoading = false
          this.logData = {
            listQuery: {
              key: this.id,
              table: 'celeb_platform_balance_check_tbl',
              serviceCode: this.module
            }
          }
          // 如果没有点击操作按钮，且表单状态为0，则检查流程状态
          if (this.psFormData.status === 0) {
            if (!this.isClickBth) {
              await this.CheckBalanceFlowStatus()
            } else {
              this.handleOperate()
            }
          }

          this.addViewLog()
          this.checkUserPermission()
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('Error fetching details: ' + error.message)
      } finally {
        this.isClickBth = false
        this.detailLoading = false
      }
    },

    /**
     * @description: 关闭当前页。
     */
    returnPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/celeb/commonList/platformRecharge/PlatformBalanceCheckMoudel',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },

    /**
     * 切换Tab时触发的事件。
     * @description: 切换Tab。
     * @param { Object } tab - 被点击的tab项。
     */
    handleTabClick(tab) {
      this.activeName = tab.name
      this.getInfo()
    },

    /**
     * @description: 获取详情主表数据和明细数据
     */
    getDetailContent() {
      this.getDetail()
      this.$refs.detailInfoCommonList && this.$refs.detailInfoCommonList.getList()
    },

    /**
     * @description: 更新对账单
     */
    handleOperate() {
      this.refreshLoading = true
      APIS.UpdateBalanceCheck({ id: +this.id })
        .then((res) => {
          this.refreshLoading = false
          if (+res.data.res_status_code === 0) {
            this.$message.success('操作成功！')
            this.getDetailContent()
          } else {
            this.$message.error(res.data.res_message)
          }
        })
    },

    /**
     * @description: 添加查看日志
     */
    addViewLog() {
      ViewLog({
        biz_order_id: +this.id,
        doc_model: this.docModel
      }).then((response) => {
        if (response.data.res_status_code !== '0') {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
     * @description: 根据操作类型（同意、驳回、退回）进行审批操作。
     * @param { Object } data - 包含审批操作信息的对象。
     */
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = { remark, docModel: this.docModel, id: this.id }
      spType === '100'
        ? this.sendBack(node_id)
        : spType === '99'
          ? this.successCheck()
          : this.rejectCheck()
    },

    /**
     * @description: 将审批退回到指定的节点。
     * @param { String } node_id - 目标节点ID
     */
    sendBack(node_id) {
      SendBack({
        biz_order_id: this.id.toString(),
        modular_key: this.modular_key,
        node_id: node_id,
        remark: this.flowOperationData.remark
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message.success('退回成功！')
          this.getStatusContinueChecked('100')
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
     * @description: 审核通过当前审批流程。
     */
    successCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonApprove({ ...params }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message.success('审核成功！')
          this.getStatusContinueChecked('99')
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 驳回当前审批流程。
     */
    rejectCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonReject({ ...params }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message.success('驳回成功！')
          this.getStatusContinueChecked('10')
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 撤回当前的审批请求。
     */
    revokeCheck() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            this.flowOperationData = {}
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: {
                docModel: this.docModel,
                id: this.id
              }
            }
            FormApis.commonReCall({
              ...params
            }).then((res) => {
              if (res.data.res_status_code === '0') {
                this.$message.success('撤回成功！')
                this.getStatusContinueChecked()
              } else {
                this.$message.error(res.data.res_message)
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      })
        .catch((err) => {
          this.$message.error(err)
        })
    },

    /**
     * @description: 在审批操作完成后决定是否继续审批流程。
     * @param {String} status - 审批操作后的状态。
     */
    getStatusContinueChecked(status) {
      this.isShowSpModal = true
      this.$refs.ApproveBtnGroup && this.$refs.ApproveBtnGroup.closeModal()
      this.getDetail(this.id, 0)
      this.$refs.detailInfoCommonList && this.$refs.detailInfoCommonList.getList() // 刷新账户流水
      this.isRefreshJJflow = true // 是否刷新审批流程
      this.isRefreshBackNode = true // 是否刷新退回节点列表
    },

    /**
     * @description: 点击调整动作。
     */
    changeIsClickBtn() {
      this.isClickBth = true
    },

    /**
     * @description: 导出
     */
    handleExport() {
      this.exportLoading = true
      this.$refs[this.activeName === 'systemAccount' ? 'detailInfoCommonList' : 'commonList'].handleExport()
    }
  }
}
</script>
