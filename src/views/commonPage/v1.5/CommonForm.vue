<!--
 * @Author: etong
 * @Date: 2021-07-01 15:49:03
 * @LastEditTime: 2024-07-30 16:58:12
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\views\commonPage\commonForm\index.vue
 * Think first, Program later
-->
<template>
  <div v-loading="detailLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div v-if="!isMobile" class="header">
        <el-row class="headInfo-container" align="middle">
          <div class="opr-header-container">
            <el-col
              :xs="24"
              :sm="24"
              :md="24"
              :lg="19"
              :xl="19"
            >
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <!-- 优先级1: 父组件传递的插槽 -->
                  <slot v-if="hasSlot('formTopLeftBtnSlots')" name="formTopLeftBtnSlots">
                  </slot>
                  <!-- 优先级2: JSON配置的插槽 -->
                  <SlotRenderer
                    v-else-if="hasJsonSlot('formTopLeftBtnSlots')"
                    :slot-config="getJsonSlotConfig('formTopLeftBtnSlots')"
                    :slot-props="{ formValue, flagType, commonModelData }"
                    :context-data="configData"
                    @slot-event="handleSlotEvent"
                  />
                  <!-- 默认内容 -->
                  <template v-else>
                    <tag v-if="+flagType === 3 && commonModelData['orderStatusCode'] && formValue[`${commonModelData['orderStatusCode']}_name`]" :scene="formValue[`${commonModelData['orderStatusCode']}_style`]">
                      {{ formValue[`${commonModelData['orderStatusCode']}_name`] }}
                    </tag>
                    <el-button
                      size="mini"
                      class="hasIcon-btn color333"
                      type="default"
                      icon="el-icon-back"
                      @click="closeCurrentPage"
                    >返回</el-button>
                    <el-button
                      v-if="+flagType === 3 && +formValue[commonModelData['orderStatusCode']] === 0
                        && checkPermissionByMeta('submitReviePower',$route.meta.page_functions)=='9'"
                      v-preventReClick
                      :loading="checkLoading"
                      size="mini"
                      class="hasIcon-btn primary-btn"
                      type="primary"
                      @click="onSubmitCheck"
                    >提交审核</el-button>
                    <el-button
                      v-if="+flagType !== 3 && +formValue[commonModelData['orderStatusCode']] === 0
                        && checkPermissionByMeta('submitReviePower',$route.meta.page_functions)=='9'"
                      v-preventReClick
                      :loading="submitAndSaveLoading"
                      size="mini"
                      class="hasIcon-btn primary-btn"
                      type="primary"
                      @click="onSaveAndSubmitCheck"
                    >保存并提交审核</el-button>
                    <el-button
                      v-if="![3, 5].includes(flagType)"
                      v-preventReClick
                      :loading="submitLoading"
                      size="mini"
                      class="hasIcon-btn primary-btn"
                      type="primary"
                      @click="onSubmit"
                    >保存</el-button>
                    <el-button
                      v-if="isAlwaysShowEditBtn
                        && checkPermissionByMeta('detailToEditPower',$route.meta.page_functions)=='9'"
                      v-preventReClick
                      size="mini"
                      icon="el-icon-edit"
                      class="hasIcon-btn primary-btn"
                      type="primary"
                      @click="toEdit"
                    >去编辑</el-button>
                    <el-button
                      v-if="modular_key && approvePermissionData.is_revoke"
                      v-preventReClick
                      v-waves
                      :loading="revokeLoading"
                      class="hasIcon-btn primary-btn"
                      size="mini"
                      type="primary"
                      @click="handleRevoke"
                    ><svg-icon class-name="unredo" icon-class="unredo" /> <span>撤回</span> </el-button>
                    <!-- 额外的按钮插槽 -->
                    <slot v-if="hasSlot('formTopLeftBtnItemSlots')" name="formTopLeftBtnItemSlots"></slot>
                    <SlotRenderer
                      v-else-if="hasJsonSlot('formTopLeftBtnItemSlots')"
                      :slot-config="getJsonSlotConfig('formTopLeftBtnItemSlots')"
                      :slot-props="{ formValue, flagType, commonModelData }"
                      :context-data="configData"
                      @slot-event="handleSlotEvent"
                    />
                  </template>
                  <!-- <span style="font-size:12px" class="bold">订单号:{{ formdata.trade_no }}</span> -->
                </el-col>
                <el-col :span="4" class="el-dropdown-container">
                  <!-- 优先级1: 父组件传递的插槽 -->
                  <slot v-if="hasSlot('formTopCenterBtnSlots')" name="formTopCenterBtnSlots">
                  </slot>
                  <!-- 优先级2: JSON配置的插槽 -->
                  <SlotRenderer
                    v-else-if="hasJsonSlot('formTopCenterBtnSlots')"
                    :slot-config="getJsonSlotConfig('formTopCenterBtnSlots')"
                    :slot-props="{ formValue, flagType, commonModelData }"
                    :context-data="configData"
                    @slot-event="handleSlotEvent"
                  />
                  <!-- 默认内容 -->
                  <template v-else>
                    <el-dropdown
                      v-if="+flagType === 3&&commonModelData['detail']&&commonModelData['detail']['isShowOrderOprBtn']"
                      trigger="click"
                      style=""
                      placement="bottom-start"
                    >
                      <span class="el-dropdown-link">
                        操作
                        <i class="el-icon-arrow-down el-icon--right"></i>
                      </span>
                      <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item
                          v-if="isShowOrderBtn(formValue,commonModelData,'delete')"
                          icon="el-icon-close"
                          @click.native="handleDelOpr"
                        >删除</el-dropdown-item>
                        <el-dropdown-item
                          v-if="isShowOrderBtn(formValue,commonModelData,'copy')"
                          icon="el-icon-tickets"
                          @click.native="handleCopyOpr"
                        >复制</el-dropdown-item>
                        <!-- 额外的下拉菜单项 -->
                        <slot v-if="hasSlot('formDropdownItemnSlots')" name="formDropdownItemnSlots"></slot>
                        <SlotRenderer
                          v-else-if="hasJsonSlot('formDropdownItemnSlots')"
                          :slot-config="getJsonSlotConfig('formDropdownItemnSlots')"
                          :slot-props="{ formValue, flagType, commonModelData }"
                          :context-data="configData"
                          @slot-event="handleSlotEvent"
                        />
                      </el-dropdown-menu>
                    </el-dropdown>
                  </template>
                </el-col>
                <el-col :span="8">
                  <!-- 优先级1: 父组件传递的插槽 -->
                  <slot v-if="hasSlot('formTopRightBtnSlots')" name="formTopRightBtnSlots">
                  </slot>
                  <!-- 优先级2: JSON配置的插槽 -->
                  <SlotRenderer
                    v-else-if="hasJsonSlot('formTopRightBtnSlots')"
                    :slot-config="getJsonSlotConfig('formTopRightBtnSlots')"
                    :slot-props="{ formValue, flagType, commonModelData }"
                    :context-data="configData"
                    @slot-event="handleSlotEvent"
                  />
                  <!-- 默认内容 -->
                  <template v-else>
                    <el-row
                      :gutter="2"
                      type="flex"
                      justify="end"
                      class="flex_end_center pd0_5"
                    >
                      <ApproveBtnGroup
                        v-if="detailId && modular_key"
                        :id="detailId"
                        ref="approveBtnGroup"
                        :modular_key="modular_key"
                        :back-btn-disable="backBtnDisable"
                        :is-show-btn="Boolean(modular_key && approvePermissionData.is_reciew)"
                        parent-component-name="CommonForm"
                        @spBtnOprFunc="spBtnOprFunc"
                      />
                      <DetailPreNextBtn
                        v-if="formConfig.isShowDetailPreNextBtn"
                        :btn-prev="btnPrev"
                        :btn-next="btnNext"
                        :cannot-tab-change="loading || jjflowModalIsShow"
                        @handleArrowDown="handleArrowDown"
                        @handleArrowUp="handleArrowUp"
                      />
                    </el-row>
                  </template>
                </el-col>
              </el-row>
            </el-col>
            <el-col
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
              class="flex_start_center"
            >
              <!-- 右上角额外插槽 -->
              <slot v-if="hasSlot('formTopRightSlots')" name="formTopRightSlots"></slot>
              <SlotRenderer
                v-else-if="hasJsonSlot('formTopRightSlots')"
                :slot-config="getJsonSlotConfig('formTopRightSlots')"
                :slot-props="{ formValue, flagType, commonModelData }"
                :context-data="configData"
                @slot-event="handleSlotEvent"
              />
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card class="pd10">
          <el-row class="flex_between_stretch fw">
            <el-col
              :xs="24"
              :sm="24"
              :md="24"
              :lg="19"
              :xl="19"
            >
              <div>
                <!-- 优先级1: 父组件传递的表单项插槽 -->
                <slot
                  v-if="hasSlot('formItemsSlots')"
                  :formProps="thisObjCp"
                  :slotsFormValue="slotsFormValue"
                  name="formItemsSlots"
                >
                </slot>
                <!-- 优先级2: JSON配置的表单项插槽 -->
                <SlotRenderer
                  v-else-if="hasJsonSlot('formItemsSlots')"
                  :slot-config="getJsonSlotConfig('formItemsSlots')"
                  :slot-props="{ formProps: thisObjCp, slotsFormValue, formValue, flagType, commonModelData }"
                  :context-data="configData"
                  @slot-event="handleSlotEvent"
                />
                <jj-form
                  v-else
                  ref="ruleForm"
                  v-model.trim="formValue"
                  v-trim
                  :del-ids="delIds"
                  :module="module"
                  :form-config="formConfig"
                  :flow-form="FlowForm"
                  @openSubmitLoading="openSubmitLoading"
                  @closeSubmitLoading="closeSubmitLoading"
                  @openSubmitAndSaveLoading="openSubmitAndSaveLoading"
                  @closeSubmitAndSaveLoading="closeSubmitAndSaveLoading"
                  @submitBeforeFn="submitBeforeFn"
                  @submitSuccessCb="submitSuccessCb"
                  @submitErrorCb="submitErrorCb"
                />
              </div>
              <el-row v-if="+flagType !== 3" class="import-opr-container">
                <el-row :gutter="10">
                  <el-col :span="14">
                    <!-- 优先级1: 父组件传递的插槽 -->
                    <slot v-if="hasSlot('tableTopLeftBtnSlots')" name="tableTopLeftBtnSlots">
                    </slot>
                    <!-- 优先级2: JSON配置的插槽 -->
                    <SlotRenderer
                      v-else-if="hasJsonSlot('tableTopLeftBtnSlots')"
                      :slot-config="getJsonSlotConfig('tableTopLeftBtnSlots')"
                      :slot-props="{ multipleData, flagType, commonModelData }"
                      :context-data="configData"
                      @slot-event="handleSlotEvent"
                    />
                    <!-- 默认内容 -->
                    <template v-else>
                      <el-button
                        v-if="isCanDel"
                        v-waves
                        class="filter-item hasIcon-btn"
                        round
                        type="default"
                        icon="el-icon-close"
                        @click="handleRemove"
                      >删除<span v-if="multipleData.length">( {{ multipleData.length }} )</span></el-button>
                    </template>
                  </el-col>
                  <el-col :span="10" class="right-opr-container flex_end">
                    <!-- 优先级1: 父组件传递的插槽 -->
                    <slot v-if="hasSlot('tableTopRightBtnSlots')" name="tableTopRightBtnSlots">
                    </slot>
                    <!-- 优先级2: JSON配置的插槽 -->
                    <SlotRenderer
                      v-else-if="hasJsonSlot('tableTopRightBtnSlots')"
                      :slot-config="getJsonSlotConfig('tableTopRightBtnSlots')"
                      :slot-props="{ flagType, commonModelData }"
                      :context-data="configData"
                      @slot-event="handleSlotEvent"
                    />
                    <!-- 默认内容 -->
                    <template v-else>
                      <el-button
                        v-if="isShowTableAddBtn"
                        v-waves
                        class="filter-item hasIcon-btn"
                        round
                        type="default"
                        icon="el-icon-plus"
                        @click="tableAddHandler"
                      >新增</el-button>
                    </template>
                  </el-col>
                </el-row>
              </el-row>
              <div>
                <div v-if="isShowDetailByTabs">
                  <LowcodeTabs
                    :list="detailTabsList"
                    :module-prop="module"
                    :detail-data="formValue"
                    :is-show-search-btn-details-by-tabs="isShowSearchBtnDetailsByTabs"
                  />
                </div>
                <div v-else>
                  <!-- 优先级1: 父组件传递的插槽 -->
                  <slot v-if="hasSlot('tableItemsSlots')" name="tableItemsSlots">
                  </slot>
                  <!-- 优先级2: JSON配置的插槽 -->
                  <SlotRenderer
                    v-else-if="hasJsonSlot('tableItemsSlots')"
                    :slot-config="getJsonSlotConfig('tableItemsSlots')"
                    :slot-props="{ list, total, fieldConf, flagType, commonModelData }"
                    :context-data="configData"
                    @slot-event="handleSlotEvent"
                  />
                  <!-- 默认内容 -->
                  <template v-else>
                    <JJCommonTable
                      v-if="commonModelData['detailIsShowDetailList']"
                      ref="table"
                      :del-ids="delIds"
                      :list-query="listQuery"
                      :summary-method="summaryMethod"
                      :is-show-detail-pager="isShowDetailPager"
                      :is-edit-type-table="+flagType !== 3"
                      :is-form="commonModelData['isShowDetailEditBtn']"
                      :list="list"
                      :total="total"
                      :field-conf="fieldConf"
                      :list-loading="listLoading"
                      :selection="isShowCheckbox"
                      row-key="id"
                      height="50vh"
                      @getDelList="getDelList"
                      @getEditList="getEditList"
                      @getSelectionData="getSelectionData"
                      @handleSelectionChangeAll="handleSelectionChangeAll"
                      @refresh="getList"
                    />
                  </template>
                </div>

              </div>
              <!-- 网络插槽 -->
              <slot v-if="hasSlot('netWorkSlot')" name="netWorkSlot"></slot>
              <SlotRenderer
                v-else-if="hasJsonSlot('netWorkSlot')"
                :slot-config="getJsonSlotConfig('netWorkSlot')"
                :slot-props="{ formValue, flagType, commonModelData }"
                :context-data="configData"
                @slot-event="handleSlotEvent"
              />
              <JJVisNetwork v-if="commonModelData['isShowNetWork']" :nodes-array="nodesArray" :edges-array="edgesArray" />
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
                  v-if="detailId && formConfig.isShowDetailMultiTabsContainer && flagType!='4'"
                  :id="detailId"
                  :modular_key="modular_key"
                  :doc-model="docModel"
                  :is-fefresh-jjflow="isFefreshJJflow"
                  :is-show-tabs="true"
                  :is-approve-show-top-slot="true"
                  :is-reject-show-top-slot="false"
                  :is-low-code-type="true"
                  :is-custom="true"
                  :log-data="logData"
                  :is-show-sp-btn="modular_key && approvePermissionData.is_reciew"
                  :back-btn-disable="backBtnDisable"
                  :active-name="activeName"
                  :need-show-tab-name="needShowTabName"
                  parent-component-name="CommonForm"
                  @spBtnOprFunc="spBtnOprFunc"
                >
                  <template slot="tab_body"></template>
                </DetailMultiTabsContainer>
              </div>
            </el-col>
          </el-row>
        </el-card>
        <!-- 提交审批选择部门 -->
        <Approvedepartment ref="approvedepartment" :user-id="formValue[formValue['department_code']]" @DepIdFunc="DepIdFunc" />
      </div>
    </div>
  </div>
</template>

<script>
// elsint-disable
import Approvedepartment from '@/components/Approvedepartment'
import { GetUserListField } from '@/api/erpCommon'
import { mapGetters } from 'vuex'
import { MultipleShortToLongUrl, CheckUserPower, SendBack } from '@/api/common'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import waves from '@/directive/waves' // Waves directive
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import SlotRenderer from '@/components/LowCodeComponents/v1.5/core/SlotRenderer.vue'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import CommonApis from '@/api/commonPage/common.js'
import Apis from '@/api/commonPage/commonList.js'
import FormApis from '@/api/commonPage/commonForm.js'
// import { GetFunctionJson } from '@/api/commonPage/lowcode' // 1.5版本新增：服务器端配置API
import JJCommonTable from '@/components/JJCommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
// import { merge, cloneDeep } from 'lodash'
import LowcodeTabs from '@/components/LowcodeTabs'
import isShowOrderBtn from '@/utils/lowcodeUtil/commonForm'
import commonMixin from '@/utils/mixins/commonMixin.js'

import {
  EexcuteDataSource
} from '@/api/system'
import {
  createUuid,
  isMobilePlatform,
  number_format
} from '@/utils/index'

export default {
  name: 'CommonForm',
  components: {
    Approvedepartment,
    DetailPreNextBtn,
    ApproveBtnGroup,
    DetailMultiTabsContainer,
    JJCommonTable,
    LowcodeTabs,
    SlotRenderer
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  props: {
    // 配置数据（包含插槽配置）
    configData: {
      type: Object,
      default: () => ({})
    },
    // 标志类型（1:新增 2:编辑 3:详情）
    flagType: {
      type: [String, Number],
      default: ''
    },
    // 外部传进来的code
    modelCode: {
      type: String,
      default: ''
    },
    // 外部传进来的docmodel
    docModelProp: {
      type: String,
      default: ''
    },
    // 外部传递进来的module
    moduleProp: {
      type: String,
      default: ''
    },
    // 外部传递进来的单据key 不同业务前端自己定义的 用于创建下游单据
    docKey: {
      type: String,
      default: ''
    },
    // 1.5版本新增：路由URL参数，用于从服务器获取配置
    routerUrl: {
      type: String,
      default: ''
    },
    // 从父页面返回的处理后的表单数据
    slotsFormData: {
      type: Object,
      default: () => ({})
    },
    // 是否是自定义的返回路径 区别于统一的低代码表单列表路径 场景：当前组件不作为页面而作为子组件处理
    isCustomBackPath: {
      type: Boolean,
      default: false
    },
    // 自定义路径
    customBackPath: {
      type: String,
      default: ''
    },
    // 父组件传递进来的删除Id 明细列表部分
    slotDelIds: {
      type: String,
      default: ''
    },
    // 是否显示合计
    summaryMethod: {
      type: Function,
      default: null
    },
    // 是否为预览模式
    isPreviewMode: {
      type: Boolean,
      default: false
    },
    // 预览模式下的数据
    previewData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    const { query, path } = this.$route

    // 优先级 外部传递>内部解析
    const Module = this.moduleProp || (/\/commonForm\//.test(path)) && path.split('/')[1]
    return {
      module: Module, // 业务所属模块 doc
      // 表单值
      formValue: {},
      // 表单配置
      formConfig: {

      },
      slotsFormValue: {}, //
      loading: false,
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isFefreshJJflow: false, // 是否刷新审批流程
      btnPrev: false,
      btnNext: false,
      detailId: +query.id,
      baseInfo: {}, // 下拉框
      modular_key: '', // 审批流需要的
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      isSubmitAgainConfirm: false, // 是否需要二次确认
      approvePermissionData: {}, // 获取当前人员的审批权限
      localFlagType: this.flagType || +query.type, // 1 新增 2 编辑 3 详情 4 复制 再来一单等
      docModel: '',
      submitLoading: false, // 保存loading
      submitAndSaveLoading: false, // 保存并提交loading
      checkLoading: false, // 提交审核loading
      list: [],
      total: 0,
      fieldConf: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        delete_ids: ''
      },
      listLoading: false, // 列表loading
      //   节点数组
      nodesArray: [],
      //   关系线数组
      edgesArray: [],
      // 审批流组件数据 用于撤回 同意 驳回操作
      flowOperationData: {},
      commonModelData: {},
      activeName: 'approveAndComment', // 右侧选项卡 默认审批流
      revokeLoading: false, // 撤回Loading
      multipleData: [], // 明细表多选数据
      commonQueryData: {}, // 通用查询参数 包含 docModel id
      del_list: [], // 多选的删除数据行集合
      detail_list: [], // 修改行数据集合
      logData: {}, // 日志查询参数
      formMockDataObj: {}, // 表单数据配置
      commonModel: {}, // 通用模型配置
      detailLoading: false, // 详情loading
      cbNumCount: 0, // 接口初始化回调成功次数 用于关闭详情loading
      FlowForm: {}, // 审批相关的其他参数
      operateType: 1, // 1提交审批，2保存并提交审批
      oldDetailList: [], // 由外部传入获取改为内部获取
      delUuidsArr: [], // 页面假删除自定义uuid合集
      delIds: '', // 删除id集合
      detailPageCode: '', // 详情页面code
      detailDocModel: '', // 详情docModel
      detailQueryName: '', // 详情queryName
      detailTabsList: [], // 多Tabs标签页数据源
      formValueConfigObj: {}, // code或docModel做key 设置当前页面的Value值和配置
      isMobile: false,
      settlement_id_list: [] // 结算单id集合
    }
  },
  computed: {
    ...mapGetters([
      'jjflowModalIsShow'
    ]),
    // 是否采用 code代替docModel
    isCodeVersion: function() {
      const { path } = this.$route
      return path && path.indexOf('V2') >= 0
    },
    // 需要展示审批流退回按钮
    backBtnDisable: function(ctx) {
      const { commonModelData } = ctx
      if (!commonModelData || !commonModelData['detail']) {
        return false
      }
      return commonModelData['detail'] && commonModelData['detail']['isShowBackBtn']
    },
    // 需要展示tab标签页的名称
    needShowTabName: function(ctx) {
      const { commonModelData: {
        detail: {
          tabs: {
            needShowTabsName = []
          }
        }
      }} = ctx
      return needShowTabsName
    },
    // 是否显示明细表分页器
    isShowDetailPager: function(ctx) {
      if (!ctx.commonModelData || !ctx.commonModelData['detail']) {
        return true
      }
      const {
        detail: {
          detailList: {
            isShowDetailPager = true
          }
        }
      } = ctx.commonModelData
      return isShowDetailPager
    },
    // 是否显示明细表删除
    isCanDel: function(ctx) {
      if (!ctx.commonModelData || !ctx.commonModelData['detail']) {
        return false
      }
      const {
        detail: {
          detailList: {
            isCanDel = false
          }
        },
        editIsShowDetailList = false
      } = ctx.commonModelData
      return isCanDel && editIsShowDetailList
    },
    // 是否显示表单表格明细新增按钮
    isShowTableAddBtn: function(ctx) {
      if (!ctx.commonModelData || !ctx.commonModelData['detail']) {
        return false
      }
      const {
        detail: {
          detailList: {
            isCanAdd = false
          }
        },
        editIsShowDetailList = false
      } = ctx.commonModelData
      return isCanAdd && editIsShowDetailList
    },
    // 是否显示明细表复选框
    isShowCheckbox: function(ctx) {
      if (!ctx.commonModelData || !ctx.commonModelData['detail']) {
        return false
      }
      const { flagType, commonModelData: {
        detail: {
          detailList: {
            isShowCheckbox = false
          }
        }
      }} = ctx
      return flagType !== 3 && isShowCheckbox
    },
    // 判断是否调用files_list 接口
    isNeedGetFilesList: function(ctx) {
      const { flagType, formConfig: {
        formItemList = []
      }} = ctx
      return formItemList.some(item => item.type + '_' + item.key === 'file_file_list') && +flagType !== 1
    },
    // 判断是否一直显示编辑按钮
    isAlwaysShowEditBtn: function(ctx) {
      if (!ctx.commonModelData || !ctx.commonModelData['detail']) {
        return false
      }
      const { formValue, flagType, commonModelData: {
        detail: {
          isAlwaysShowEditBtn = false
        },
        isShowDetailEditBtn = false,
        orderStatusCode = ''
      }} = ctx
      const OrderStatusCodeArr = ctx.commonModelData['isOtherOrderStatusCode'] || [0]
      const OrderStatusCodeFlag = OrderStatusCodeArr.indexOf(formValue[orderStatusCode]) > -1
      return flagType === 3 && isShowDetailEditBtn && (isAlwaysShowEditBtn || OrderStatusCodeFlag)
    },
    // this 对象副本
    thisObjCp(ctx) {
      return Object.assign({}, ctx)
    },
    // 是否以标签页形式 展示详情明细列表
    isShowDetailByTabs: function(ctx) {
      const { commonModelData } = ctx
      if (!commonModelData || !commonModelData['detail']) {
        return false
      }
      return commonModelData['detail'] && commonModelData['detail']['isShowDetailsByTabs']
    },
    isShowSearchBtnDetailsByTabs: function(ctx) {
      const { commonModelData } = ctx
      if (!commonModelData || !commonModelData['detail']) {
        return false
      }
      return commonModelData['detail'] && commonModelData['detail']['isShowSearchBtnDetailsByTabs']
    }
  },
  /*eslint-disable */
    provide() {
      return {
        returnIsShowSpModal: () => this.isShowSpModal,
        returnIsRefreshJJflow: () => this.isRefreshJJflow,
        returnIsSubmitAgainConfirm: () => this.isSubmitAgainConfirm,
        returnIsRefreshBackNode: () => this.isRefreshBackNode,
        lowcodeFormInstance: this
      }
    },
    watch: {
  
      $route: {
        handler(newVal, oldVal) {
          if (newVal) {
            const { type } = newVal['query']
            this.formConfig['disabled'] = +type === 3
          }
        },
        immediate: true,
        deep: true
      },
      // 是否需要调用获取附件列表的接口
      isNeedGetFilesList: {
        handler(newVal, oldVal) {
          if (newVal) {
            this.getFilesList()
          }
        },
        immediate: true,
        deep: true
      }
    },
    beforeCreate() {
  
    },
    // 生命周期 - 创建完成（可以访问当前this实例）
    created() {
      // 判断浏览器
      this.isMobile = isMobilePlatform()
      const { path } = this.$route
      
      // v1.5版本：判断数据来源
      if (this.isPreviewMode && this.previewData) {
        // 预览模式：使用外部传入的数据
        console.log('[CommonForm] 预览模式')
        this.initWithPreviewData()
      } else {
        // 正常模式：从API获取配置
        console.log('[CommonForm] API模式')
        this.initWithApiData()
      }
    },
    mounted() {
      this.$nextTick(() => {
        this.$refs['ruleForm'] && this.$refs['ruleForm'].$refs['ruleForm'].clearValidate()
      })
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
      // 预览模式初始化
      initWithPreviewData() {
        const { previewData, configData } = this
        const { path } = this.$route
        
        // 优先使用configData（低代码编辑器传入的完整配置）
        const config = configData && configData.config || previewData
        
        // 设置页面代码
        const configFileName = this.modelCode || this.docModelProp || (/\/commonForm\//.test(path)) && path.split('/')[4]
        this.detailPageCode = configFileName
        if (!(configFileName in this.formValueConfigObj)) {
          this.formValueConfigObj[configFileName] = {}
        }
        
        // 应用配置
        if (config) {
          this.applyServerConfig(config)
        }
      },
      
      // API模式初始化
      async initWithApiData() {
        const { path } = this.$route
        
        // 设置页面代码
        const configFileName = this.modelCode || this.docModelProp || (/\/commonForm\//.test(path)) && path.split('/')[4]
        this.detailPageCode = configFileName
        if (!(configFileName in this.formValueConfigObj)) {
          this.formValueConfigObj[configFileName] = {}
        }
        
        // 尝试从服务器加载配置
        const serverConfig = await this.tryLoadServerConfig()
        if (serverConfig) {
          console.log('[CommonForm] 使用服务器配置')
          this.applyServerConfig(serverConfig)
        } else {
          // 如果没有配置，使用默认初始化
          console.log('[CommonForm] 无服务器配置，使用默认初始化')
          this.initWithDefaults()
        }
      },
      
      // 使用默认值初始化
      initWithDefaults() {
        const { path } = this.$route
        const formValueConfigObj = this.formValueConfigObj[this.detailPageCode]
        
        // 设置默认值
        this.$set(formValueConfigObj, 'formMockDataObj', {})
        this.$set(formValueConfigObj, 'commonModel', {})
        this.formMockDataObj = {}
        this.commonModel = {}
        
        // 设置模块信息
        this.module = this.moduleProp || (/\/commonForm\//.test(path)) && path.split('/')[1]
        this.modular_key = ''
        
        // 继续初始化流程
        if (this.modelCode || this.isCodeVersion) {
          this.getCodeDocModel(path, this.isCodeVersion)
        } else {
          this.docModel = this.docModelProp || (/\/commonForm\//.test(path)) && path.split('/')[4]
          this.init()
          this.initOrder()
        }
      },
      
      // 判断插槽是否存在
      hasSlot(slotName) {
        // 检查父组件是否传递了该插槽
        return !!(this.$slots[slotName] || this.$scopedSlots[slotName])
      },

      // 判断JSON配置中是否定义了插槽
      hasJsonSlot(slotName) {
        const slotConfigs = (this.configData && this.configData.slotConfigs && this.configData.slotConfigs.form) || {}
        return !!(slotConfigs[slotName] || (slotConfigs.custom && slotConfigs.custom[slotName]))
      },

      // 获取JSON插槽配置
      getJsonSlotConfig(slotName) {
        const slotConfigs = (this.configData && this.configData.slotConfigs && this.configData.slotConfigs.form) || {}
        return slotConfigs[slotName] || (slotConfigs.custom && slotConfigs.custom[slotName]) || null
      },

      // 判断是否应该渲染插槽（父组件插槽或JSON配置插槽）
      shouldRenderSlot(slotName) {
        return this.hasSlot(slotName) || this.hasJsonSlot(slotName)
      },

      // 处理插槽事件
      handleSlotEvent(eventData) {
        // 转发插槽事件到父组件
        this.$emit('slot-event', eventData)
        
        // 根据事件类型执行特定操作
        if (eventData.eventName === 'save') {
          this.onSubmit()
        } else if (eventData.eventName === 'saveAndSubmit') {
          this.onSaveAndSubmitCheck()
        } else if (eventData.eventName === 'submit') {
          this.onSubmitCheck()
        } else if (eventData.eventName === 'back') {
          this.closeCurrentPage()
        }
      },
      /**
       * 该组件使用以下混入:
       *
       * 混入方法:
       *
       * commonMixin:
       * - onViewLog()  继续查阅日志
       *
       * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
       */
      checkPermissionByMeta,
      isShowOrderBtn,
      number_format,
  
      // 1.5版本新增：尝试从服务器加载配置
      async tryLoadServerConfig() {
        try {
          const { meta, query, path } = this.$route
          
          // 获取功能ID或路由URL
          const functionId = meta.functionId || query.id
          const routerUrl = this.getRouterUrl()
          
          if (!functionId && !routerUrl) {
            return null
          }
          
          // 动态导入API
          const { GetFunctionJson } = await import('@/api/commonPage/lowcode')
          
          // 构建请求参数
          const params = {
            supplier_flag: this.getSupplierFlag()
          }
          
          if (functionId) {
            params.id = functionId
            console.log('[CommonForm] 尝试从服务器加载配置，id:', functionId)
          } else if (routerUrl) {
            params.router_url = routerUrl
            console.log('[CommonForm] 尝试从服务器加载配置，router_url:', routerUrl)
          }
  
          const response = await GetFunctionJson(params)
  
          if (response.data && response.data.res_status_code === 0 && response.data.res_content) {
            const serverConfig = response.data.res_content
            
            if (serverConfig.lowcode_json) {
              try {
                const config = JSON.parse(serverConfig.lowcode_json)
                console.log('[CommonForm] 服务器配置加载成功')
                return config
              } catch (parseError) {
                console.error('[CommonForm] 服务器配置JSON解析失败:', parseError)
              }
            }
          }
        } catch (error) {
          console.error('[CommonForm] 加载服务器配置失败:', error)
        }
        
        return null
      },
  
      // 1.5版本新增：获取router_url，优先级：传入参数 > route.path
      getRouterUrl() {
        // 优先使用传入的routerUrl参数
        if (this.routerUrl) {
          return this.routerUrl
        }
        
        // 其次使用当前路由的path
        if (this.$route && this.$route.path) {
          return this.$route.path
        }
        
        return null
      },
  
      // 1.5版本新增：应用服务器配置
      applyServerConfig(config) {
        try {
          const { commonFormData, commonModelData } = config
  
          if (commonFormData) {
            this.formMockDataObj = commonFormData
          }
  
          if (commonModelData) {
            this.commonModel = commonModelData
            this.modular_key = commonModelData.modular_key || ''
            this.module = this.moduleProp || commonModelData.moduleName || this.module
          }
  
          // 继续原有的初始化逻辑
          if (this.modelCode || this.isCodeVersion) {
            this.getCodeDocModel(this.$route.path, this.isCodeVersion)
          } else {
            this.docModel = this.docModelProp || (/\/commonForm\//.test(this.$route.path)) && this.$route.path.split('/')[4]
            this.init()
            this.initOrder()
          }
        } catch (error) {
          console.error('[CommonForm] 应用服务器配置失败:', error)
          // 回退到mock配置
          // v1.5版本已移除mock加载
          // this.loadMockConfig(this.$route.path, this.detailPageCode)
          console.log('[CommonForm] Mock加载已废弃，请使用API或预览模式')
        }
      },
  
      // 1.5版本新增：获取供应商标识
      getSupplierFlag() {
        const urlParams = new URLSearchParams(window.location.search)
        const supplierFlag = urlParams.get('supplier_flag')
        if (supplierFlag) {
          return supplierFlag
        }
        return '2' // oak系统
      },
  
      /* v1.5版本已废弃：原有的mock配置加载逻辑
      loadMockConfig(path, configFileName) {
        const getDefaultConfigMockData = () => import(`@/mock/lowcodeDefaultConfigMock.js`)
        const getMockData = () => import(`@/mock/${configFileName}`)
        
        Promise.all([getDefaultConfigMockData, getMockData]).then((values) => {
          getDefaultConfigMockData().then((defaultConfigData) => {
            const defaultConfigDataCp = cloneDeep(defaultConfigData.default)
            const formValueConfigObj = this.formValueConfigObj[this.detailPageCode]
            this.$set(formValueConfigObj, 'defaultConfigData', defaultConfigDataCp)
            const { formDefaultData, modelDefaultData } = formValueConfigObj['defaultConfigData'] || {}
            getMockData().then((cbData) => {
              const formValueConfigObj = this.formValueConfigObj[this.detailPageCode]
              const cbDataCp = cloneDeep(cbData.default)
              this.$set(formValueConfigObj, 'cbData', cbDataCp)
              const formDefaultDataCp = cloneDeep(formDefaultData)
              const modelDefaultDataCp = cloneDeep(modelDefaultData)
              const { commonModelData, commonFormData } = formValueConfigObj['cbData'] || {}
              this.$set(formValueConfigObj, 'formMockDataObj', merge({}, formDefaultDataCp, commonFormData))
              this.$set(formValueConfigObj, 'commonModel', merge({}, modelDefaultDataCp, commonModelData))
              this.formMockDataObj = formValueConfigObj['formMockDataObj']
              this.commonModel = formValueConfigObj['commonModel']
  
              const modular_key = this.commonModel && this.commonModel['modular_key'] || ''
              this.module = this.moduleProp || this.commonModel['moduleName'] || (/\/commonForm\//.test(path)) && path.split('/')[1]
              this.modular_key = modular_key
              if (this.modelCode || this.isCodeVersion) {
                this.getCodeDocModel(path, this.isCodeVersion)
              } else {
                this.docModel = this.docModelProp || (/\/commonForm\//.test(path)) && path.split('/')[4]
                this.init()
                this.initOrder()
              }
            }).catch((err) => {
              console.log('自定义mock数据无法正常获取，原因：:' + err.message)
            })
          }).catch((err) => {
            console.log('默认的配置mock数据无法正常获取，原因：:' + err.message)
          })
        }).catch((err) => {
          console.log('mock数据无法正常获取，原因：', +err.message)
        })
      }, */
      init() {
        const { id, type,settlement_id_list } = this.$route.query
        this.settlement_id_list = settlement_id_list
        const formValueConfigObj = this.formValueConfigObj[this.detailPageCode]
        this.$set(formValueConfigObj, 'commonModelData', {
          ...this.commonModel
        })
        this.$set(formValueConfigObj, 'formValue', { ...this.slotsFormData })
        this.$set(formValueConfigObj, 'formConfig', {
          ...this.commonModel,
          ...this.formMockDataObj,
          disabled: +type === 3
        })
        this.$set(formValueConfigObj, 'commonQueryData', {
          id: this.detailId,
          docModel: this.docModel
        })
  
        this.formValue = formValueConfigObj['formValue']
        this.formConfig = formValueConfigObj['formConfig']
        this.commonModelData = formValueConfigObj['commonModelData']
        this.commonQueryData = formValueConfigObj['commonQueryData']
  
        id && this.modular_key && this.checkUserPermission()
        id && this.getDetail(this.detailId || id, 0)
        this.hastablesSlots = this.$slots['tableItemsSlots'] && this.$slots['tableItemsSlots'].length > 0
        this.docModel && !this.hastablesSlots && this.getFieldList()
        id && this.needShowTabName.includes('checkLog') && this.onViewLog(this.docModel, this.detailId)
        /**
         * 是否调用明细列表接口
         * 1、显示明细列表
         * 2、不是插槽
         * 3、不是以多标签页方式展示
         */
        if (this['commonModelData']['detailIsShowDetailList'] && !this.isShowDetailByTabs) {
          id && this.getDetailList(this.detailId, 0)
        }
        if (this.isShowDetailByTabs) {
          id && this.getDetailTabsList(this.detailId)
        }
        // 是否调用关系网接口
        if (this['commonModelData']['isShowNetWork']) {
          id && this.getDocumentNodeRelationInfo()
        }
        this.$emit('handleInitCb', this._data) // 初始化事件回调
      },
      /**
       * @description: 初始化单据
       * @param {*}
       * @return {*}
       */
      initOrder() {
        const { relationId, businessId, type } = this.$route.query
        const params = {
          module: this.module,
          params: { relationId, businessId }
        }
        if (relationId && type < 3) {
          // 不是下游单据并且不是新增编辑状态
          Apis.InitDownstreamDocument({
            ...params
          }).then(response => {
          // this.listLoading = false
            if (this['commonModelData']['detailIsShowDetailList']) {
              this.detailLoading = false
            }
            if (+response.data.res_status_code === 0) {
              const { res_content } = response.data
              this.setRemoteSource(res_content)
              this.list = res_content.detail_list.slice().map(item => {
                item['$uuidCode'] = createUuid(8, 16)
                return item
              })
              delete res_content.detail_list
              this.$set(this, 'formValue', res_content)
              this.$nextTick(() => {
                this.$refs['ruleForm'] && this.$refs['ruleForm'].$refs['ruleForm'].clearValidate()
              })
              this.$emit('initDownstreamCb', this._data)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      },
      /**
       * @description: 获取文件files_list列表
       * @param {*}
       * @return {*}
       */
      getFilesList() {
        const params = {
          module: this.module,
          params: { ...this.commonQueryData }
        }
        FormApis.GetDocFileList({
          ...params
        }).then((res) => {
          const { res_status_code, res_content = [] } = res.data
          if (+res_status_code === 0) {
            this.$set(this.formValue, 'file_list', res_content)
            this.$emit('getFilesListData', this._data) // 获取文件列表回调
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      },
      /**
       * @description: 获取页面配置
       * @param {*}
       * @return {*}
       */
      getPageConfig() {
  
      },
      /**
       * @description: 保存
       * @param {*}
       * @return {*}
       */
      onSubmit(eventsCallback) {
        // 表单插槽有值
        const len = this.$slots['formItemsSlots'] && Object.keys(this.$slots['formItemsSlots']).length || 0
        const detailSlotsLen = this.$slots['tableItemsSlots'] && Object.keys(this.$slots['tableItemsSlots']).length || 0
        // 表单为插槽 或者
        if ((this.$slots['formItemsSlots'] && len > 0) || (this.$slots['tableItemsSlots'] && detailSlotsLen > 0)) {
          this.slotsFormSubmit({
            type: 'submit'
          }, eventsCallback)
        } else {
          this.$refs['ruleForm'].onSubmit({
            type: 'submit',
            data: {
              detail_list: this.detail_list || [],
              del_list: this.del_list || []
            }
          }, eventsCallback)
        }
      },
      /**
       * @description: 保存并提交审核
       * @param {*}
       * @return {*}
       */
      onSaveAndSubmitCheck(eventsCallback) {
        this.operateType = 2
        // 表单插槽有值
        const len = this.$slots['formItemsSlots'] && Object.keys(this.$slots['formItemsSlots']).length || 0
        const detailSlotsLen = this.$slots['tableItemsSlots'] && Object.keys(this.$slots['tableItemsSlots']).length || 0
        // 表单为插槽 或者
        if ((this.$slots['formItemsSlots'] && len > 0) || (this.$slots['tableItemsSlots'] && detailSlotsLen > 0)) {
          this.slotsFormSubmit({
            type: 'submitAndSubmit'
          }, eventsCallback)
        } else {
          this.$refs['ruleForm'].onSubmit({
            type: 'submitAndSubmit',
            data: {
              detail_list: this.detail_list || [],
              del_list: this.del_list || []
            }
          }, eventsCallback)
        }
      },
      /**
       * @description:插槽数据回调提交
       * @param {*}
       * @return {*}
       */
      async slotsFormSubmit(data, eventsCallback) {
        /**
         * successFn {Function} - 成功回调
         * handleBeforeSubmit {Function} - 保存前操作
         * errorFn {Function} - 失败回调
         */
        const { successFn, handleBeforeSubmit, errorFn } = eventsCallback
        const { type } = data
        const promiseArr = []
        // 插槽数据回调 列表数据
        const delete_ids = this.slotDelIds ? this.slotDelIds : ''
        const isSubmit = type === 'submit' // 是否是单纯保存
        const formItemsSlots = this.$slots['formItemsSlots']
        const tableItemSlots = this.$slots['tableItemsSlots']
        // 判断是否有form 插槽
        const hadFormSlots = formItemsSlots && formItemsSlots.length > 0
        // 判断是否有表格插槽
        const hasTableSlots = tableItemSlots && tableItemSlots.length > 0
        if (hadFormSlots && formItemsSlots[0]) {
          const _formContext = formItemsSlots[0]['context']
          _formContext.slotsFormValidate && promiseArr.push(_formContext.slotsFormValidate())
        }
        if (hasTableSlots && tableItemSlots[0]) {
          const _tableContext = tableItemSlots[0]['context']
          _tableContext.slotsTableValidate && promiseArr.push(_tableContext.slotsTableValidate())
        }
        Promise.all(promiseArr).then((result) => {
          const formItemData = result.find(item => item.type === 'form') || {}
          const tableItemData = result.find(item => item.type === 'table') || {}
          const formParams = Object.keys(formItemData).length > 0 ? formItemData['formData'] : this.formValue // 插槽或者非插槽主表数据
          const detailListParams = Object.keys(tableItemData).length > 0 ? tableItemData['tableData'] : this.detail_list //  插槽或者非插槽明细数据
          isSubmit && this.openSubmitLoading() // 打开提交loading
          !isSubmit && this.openSubmitAndSaveLoading() // 打开提交并保存loading
          // 整理提交表单数据
          let formData = null
          formData = {
            'DocModel': this.docModel,
            'FormData': JSON.stringify({ ...data, ...formParams,
              ...{ detail_list: detailListParams, delete_ids }})
          }
          // 若其他参数为空则不传递
          Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
          const params = {
            module: this.module,
            params: { ...formData }
          }
          if (handleBeforeSubmit) {
            handleBeforeSubmit(this, params)
            return
          }
          FormApis[isSubmit ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval']({ ...params }).then(res => {
            // this.submitCb() // 成功回调
            isSubmit && this.closeSubmitLoading() // 关闭提交loading
            !isSubmit && this.closeSubmitAndSaveLoading() // 关闭提交并保存loading
            if (+res.data.res_status_code === 0) {
              this.submitSuccessCb(res.data, successFn &&
              successFn.bind(null, Object.assign({}, res.data), this))
              // this.submitSuccessCb(res.data)
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
            } else {
              this.$emit('submitErrorCbData', this._data, Object.assign({}, res.data)) // 当前实例数据 返回结果
              this.submitErrorCb(res.data, errorFn &&
              errorFn.bind(null, Object.assign({}, res.data), this)) // 失败回调
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            this.$emit('submitErrorCbData', this._data, Object.assign({}, {
              type: 'systemError'
            })) // 当前实例数据 返回结果系统报错
            /**
             * 500 场景:
             * 这时后端无任何错误数据抛出 所以回调时 只将当前实例传出
             */
            this.submitErrorCb({}, errorFn && errorFn.bind(null, {}, this)) // 失败回调
            console.log('通用表单保存或保存并提交失败原因：', err)
  
            isSubmit && this.closeSubmitLoading() // 关闭提交loading
            !isSubmit && this.closeSubmitAndSaveLoading() // 关闭提交并保存loading
          })
        })
      },
      /**
       * @description: 去编辑
       * @param {*}
       * @return {*}
       */
      toEdit() {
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
      /**
       * @description:
       * @param {*} data
       * @return {*}
       */
      getList(data = {}) {
        const { tableListQuery = {}} = data
        const listQuery = Object.assign({}, this.listQuery)
        const queryObj = {
          ...listQuery,
          ...tableListQuery
        }
        this.listQuery = queryObj
        this.detailId && this.getDetailList(this.detailId, 0)
      },
      /**
       * @description: 获取页面列表数据
       * @param {*} id
       * @param {*} offset 偏移量
       * @return {*}
       */
      getDetail(id, offset = 0) {
        this.detailLoading = true
        
        // 预览模式下，直接使用预览数据
        if (this.isPreviewMode) {
          this.detailLoading = false
          
          // 从预览数据中提取表单数据
          let mockFormData = {}
          
          // 尝试从不同的配置路径获取数据
          if (this.previewData.mockData && this.previewData.mockData.form) {
            mockFormData = this.previewData.mockData.form
          } else if (this.previewData.exampleData && this.previewData.exampleData.form) {
            mockFormData = this.previewData.exampleData.form
          } else if (this.previewData.formData) {
            mockFormData = this.previewData.formData
          } else if (this.previewData.commonFormData && this.previewData.commonFormData.mockData) {
            mockFormData = this.previewData.commonFormData.mockData
          }
          
          // 设置模拟数据
          this.formValue = mockFormData.info || {}
          this.fileList = mockFormData.file_list || []
          this.list = mockFormData.detail_list || []
          this.total = mockFormData.total_count || 0
          this.enableBackForward = false
          this.enableForward = false
          
          this.$emit('getDocumentPageListData', {
            formValue: this.formValue,
            list: this.list,
            total: this.total
          })
          
          return
        }
        
        // 非预览模式，正常调用接口
        // this.setJJflowData([]) // 清空审批流数据
        // 安全地获取 queryName
        let queryName = ''
        if (this.commonModelData && this.commonModelData.detail && this.commonModelData.detail.queryName) {
          queryName = this.commonModelData.detail.queryName
        }
        const queryData = {
          DocModel: this.docModel,
          id,
          queryName,
          isInit: +this.flagType === 4
        }
        if (id === '0' && this.settlement_id_list) {
          const { settlement_id_list } = this
          queryData['query'] = { settlement_id_list}
        }
        const params = {
          module: this.module,
          params: { ...queryData }
        }
        FormApis.GetDocumentById({
          ...params
        }).then(response => {
          this.$nextTick(async() => {
            if (+response.data.res_status_code === 0) {
              this.detailLoading = false
              if (response.data.res_content) {
                if (response.data.res_content.info) {
                  // 复制
                  if (+this.flagType === 3 && this.detailId !== response.data.res_content.info.id) {
                    this.editRoute(response.data.res_content.info.id)
                  }
                }
                // 安全地获取 detail 配置
                let table = ''
                let functionMethod
                let isHandleDetailHeader
                if (this.commonModelData && this.commonModelData.detail) {
                  const detail = this.commonModelData.detail
                  if (detail.log) {
                    table = detail.log.table || ''
                  }
                  functionMethod = detail.functionMethod
                  isHandleDetailHeader = detail.isHandleDetailHeader
                }
                const res_content = Object.freeze(response.data.res_content)
                this.flagType > 1 && this.setRemoteSource(res_content.info) // 设置在详情和再来一单 复制情况下的下拉数据源
  
                const detailObj = await this.detailHeaderHandle({ isHandleDetailHeader, functionMethod }, res_content.info)
                this.formValue = { ...this.formValue, ...detailObj }
                res_content && res_content.info && this.shortToLongUrl(res_content.info.url)
                const logKey = (res_content && res_content.info && res_content.info.id) || ''
  
                this.logData = {
                  listQuery: {
                    key: logKey,
                    table: table,
                    serviceCode: this.module || 'doc'
                  }
  
                }
                this.checkUserPermission()
                this.$forceUpdate()
                this.$nextTick(() => {
                  this.$refs['ruleForm'] && this.$refs['ruleForm'].$refs['ruleForm'].clearValidate()
                })
                //
                this.$emit('getDocumentByIdData', this._data) // 获取详情数据回调
              }
            } else {
              this.detailLoading = false
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
      },
  
      detailHeaderHandle(data, formValue) {
        const { isHandleDetailHeader, functionMethod } = data
  
        // 如果不需要处理详情头或者 flagType 不是 3，则直接返回 formValue
        if (this.flagType !== 3 || !isHandleDetailHeader) {
          return formValue
        }
  
        // 调用 API 获取字段列表并进行处理
        return GetUserListField({ function_method: functionMethod }).then(response => {
          if (+response.data.res_status_code !== 0) {
            return formValue
          }
  
          const { field_list } = response.data.res_content
  
          // 遍历字段列表并对字段值进行格式化
          field_list.forEach(item => {
            const fieldCode = item.field_code
            const fieldType = item.field_type
            const value = formValue[fieldCode]
  
            if (value !== undefined) {
              // 通过字段类型进行不同的千位符格式化
              const formatMap = {
                'number': () => number_format(value),
                'int': () => number_format(value, 0),
                'int3': () => number_format(value, 3),
                'int4': () => number_format(value, 4),
                'int6': () => number_format(value, 6),
                'int8': () => number_format(value, 8)
              }
  
              // 执行对应的格式化函数
              if (formatMap[fieldType]) {
                formValue[fieldCode] = formatMap[fieldType]()
              }
            }
          })
  
          return formValue
        })
      },
      /**
       * @description: 获取页面列表数据
       * @param {*} id
       * @param {*} offset 偏移量
       * @return {*}
       */
      getDetailList(id, offset = 0) {
        // 预览模式下，使用预览数据
        if (this.isPreviewMode) {
          this.detailLoading = false
          
          // 从预览数据中提取明细列表数据
          let mockDetailList = []
          
          // 尝试从不同的配置路径获取数据
          if (this.previewData.mockData && this.previewData.mockData.detailList) {
            mockDetailList = this.previewData.mockData.detailList
          } else if (this.previewData.exampleData && this.previewData.exampleData.detailList) {
            mockDetailList = this.previewData.exampleData.detailList
          } else if (this.previewData.detail_list) {
            mockDetailList = this.previewData.detail_list
          }
          
          // 设置模拟数据
          this.list = Array.isArray(mockDetailList) ? mockDetailList.map(item => ({
            ...item,
            '$uuidCode': createUuid(8, 16)
          })) : []
          this.total = this.list.length
          
          return
        }
        
        // 非预览模式，正常调用接口
        // 从分页器返回的查询数据
        const { delete_ids, ...listQuery } = this.listQuery
        const { page_size, page_no, direction, order_by } = listQuery
  
        // 安全地获取 detailList 配置
        let queryOderBy = ''
        let queryDirection = ''
        let queryPageSize
        let queryName = ''
        if (this.commonModelData && this.commonModelData.detail && this.commonModelData.detail.detailList) {
          const detailList = this.commonModelData.detail.detailList
          queryOderBy = detailList.queryOderBy || ''
          queryDirection = detailList.queryDirection || ''
          queryPageSize = detailList.queryPageSize
          queryName = detailList.queryName
        }
        /**
         * NOTE: 与后端沟通过（tff）：目前不需要支持多个，如果遇到多个后端会自行加字段进行拼接处理
         */
        listQuery['order_by'] = queryOderBy || order_by // order_by {string} - 排序字段
        listQuery['direction'] = queryDirection || direction // direction {string} - 升降序
        listQuery['page_size'] = queryPageSize || page_size// page_size {number} - 条数
        listQuery['page_no'] = page_no // page_no {number} - 页数
        const queryData = {
          DocModel: this.docModel,
          isInit: +this.flagType === 4,
          ...listQuery,
          Query: {
            id,
            delete_ids
          },
          // 只要 调用getCodeDocModel 证明是使用新版code版本
          queryName: this.detailQueryName || queryName
        }
        const params = {
          module: this.module,
          params: { ...queryData }
        }
        Apis.GetDocumentPageList({
          ...params
        }).then(response => {
        // this.listLoading = false
          if (this['commonModelData']['detailIsShowDetailList']) {
            this.detailLoading = false
          }
          if (+response.data.res_status_code === 0) {
            const { data_list, total_count } = response.data.res_content
            this.list = data_list.slice().map(item => {
              item['$uuidCode'] = createUuid(8, 16)
              return item
            })
            this.oldDetailList = data_list.slice().map(item => {
              item['$uuidCode'] = createUuid(8, 16)
              return item
            }) // 赋值对比的数据源 用来做更新数据收集
            Object.assign(this._data, {
              'list': data_list.slice().map(item => {
                item['$uuidCode'] = createUuid(8, 16)
                return item
              }),
              'total': total_count
            })
            this.$emit('getDocumentPageListData', this._data) // 获取明细数据列表回调
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      },
      /**
       * @description: 获取详情多标签页数据列表
       * @param {*}
       * @return {*}
       */
      getDetailTabsList() {
        const { path } = this.$route
        // 优先级 外部传递>内部解析
        const configFileName = this.modelCode || this.docModelProp || (/\/commonForm\//.test(path)) && path.split('/')[4]
        const queryData = {
          queryCode: configFileName || ''
        }
  
        CommonApis.QueryTabList({
          ...queryData
        }).then(response => {
          if (+response.data.res_status_code === 0) {
            const data = response.data.res_content || []
            this.detailTabsList = data.slice(0)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      },
      editRoute(Id) {
        const route = Object.assign({}, this.$route)
        const linkStr = 'id=' + route.query.id
        const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
  
        route.query = {
          backUrl: this.$route.query.backUrl,
          id: Id,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
        window.history.pushState({}, '', '/#' + link)
        route.fullPath = link
        this.$store.dispatch('editVisitedViews', route)
      },
      /**
       * @description: 短连接转长连接
       * @param {*}
       * @return {*}
       */
      shortToLongUrl(url) {
      // 查看截图
      // 如果是短链就转，不是就不转
        if (url && url.indexOf('http://ziggie.cn') > -1) {
          MultipleShortToLongUrl({
            shorturl: url
          }).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$set(this.formValue, 'url', res.data.res_content)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          this.$set(this.formValue, 'url', url)
        }
      },
      /**
       * @description: 关闭当前页
       * @param {*}
       * @return {*}
       */
      closeCurrentPage() {
        const { path } = this.$route
        // 安全地获取 innerCustomBackPath
        let innerCustomBackPath = ''
        if (this.commonModelData && this.commonModelData.detail && this.commonModelData.detail.innerCustomBackPath) {
          innerCustomBackPath = this.commonModelData.detail.innerCustomBackPath
        }
  
        const key = this.docKey || (/\/commonForm\//.test(path)) && path.split('/')[3]
        // v1 使用docMoel v2 使用code 同时拼接v2
        const v2path = `${this.isCodeVersion ? (this.detailPageCode + '/V2') : (this.docModel)}`
        // 判断是否自定义返回路径
        const backPath = this.isCustomBackPath ? this.customBackPath : (innerCustomBackPath || `/${this.module}/commonList/${key}/${v2path}`)
        this.$store.dispatch('delView', this.$route)
  
        this.$router.push({
          path: backPath || 'commonList',
          query: {
            t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          }
        })
      },
      /**
       * @description: 审批按钮组件
       * @param {*} data
       * @return {*}
       */
      spBtnOprFunc(data) {
        const { spType, spBtnFormData } = data
        const { reason: remark, node_id } = spBtnFormData
        this.flowOperationData = { remark, docModel: this.docModel, id: this.detailId }
        spType === '100' ? this.sendBack(node_id) : spType === '99' ? this.successCheck() : this.rejectCheck()
      },
      /**
       * @description: 上一条数据
       * @param {type}
       * @return {type}
       */
      handleArrowUp() {
        if (!this.btnPrev) {
          this.$message({
            type: 'error',
            message: '没有上一条了'
          })
          return
        }
        // this.getDetail(this.detailId, -1)
        this.GetPageTurningId(this.detailId, -1)
      },
      /**
       * @description: 下一条数据
       * @param {type}
       * @return {type}
       */
      handleArrowDown() {
        if (!this.btnNext) {
          this.$message({
            type: 'error',
            message: '没有下一条了'
          })
          return
        }
        // this.getDetail(this.detailId, 1)
        this.GetPageTurningId(this.detailId, 1)
      },
      /**
       * @description: 审核退回
       * @param {*}
       * @return {*}
       */
      sendBack(node_id) {
        SendBack({
          biz_order_id: this.detailId.toString(),
          modular_key: this.modular_key,
          node_id: node_id,
          remark: this.flowOperationData.remark
        }).then(async(response) => {
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '退回成功！'
            })
            this.spCallBack()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      },
  
      /**
       * @description: 审核通过
       * @param {*}
       * @return {*}
       */
      successCheck() {
        const params = {
          module: this.module,
          params: { ...this.flowOperationData }
        }
        FormApis.commonApprove({
          ...params
        }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '审核成功！'
            })
            this.spCallBack(2)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      },
      /**
       * @description: 审核驳回
       * @param {*}
       * @return {*}
       */
      rejectCheck() {
        const params = {
          module: this.module,
          params: { ...this.flowOperationData }
        }
        FormApis.commonReject({ ...params }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '驳回成功！'
            })
            this.spCallBack(3)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      },
      /**
       * @description: 撤回操作
       * @param {*}
       * @return {*}
       */
      revokeCheck() {
        const params = {
          module: this.module,
          params: { ...this.flowOperationData }
        }
        this.$confirm('确认撤销?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          beforeClose: (action, instance, done) => {
            if (action === 'confirm') {
              instance.confirmButtonLoading = true
              FormApis.commonReCall({
                ...params
              }).then(res => {
                if (+res.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '撤销成功！'
                  })
                  this.spCallBack(4)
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
        }).then(() => {
        }).catch(err => {
          console.log('撤回', err)
        })
      },
      /**
       * @description: 提交审核
       * @param {*}
       * @return {*}
       */
      onSubmitCheck() {
        this.operateType = 1
        let params = {}
        params = {
          docModel: this.docModel,
          id: this.detailId
        }
        // 若其他参数为空则不传递
        Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
        const paramsData = {
          module: this.module,
          params: { ...params }
        }
        this.checkLoading = true
        FormApis.CreateJJFlow({
          ...paramsData
        }).then(res => {
          this.checkLoading = false
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.spCallBack(1)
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
      },
      /**
       * @description: 审批驳回撤回 提交审核的回调
       * @param { Number } type- 1 提交审核
       * @param { Number } type - 2审核同意
       * @param { Number } type - 3 审核驳回
       * @param { Number } type - 4 审核撤销
       * @return {*}
       */
      spCallBack(type) {
        this.isShowSpModal = true
        if (this.commonModel && this.commonModel['detail']) {
          const { isNeedBackListAfterSq } = this.commonModel['detail']
          // 配置审核后返回列表属性 同时是审核操作 同意或驳回 ==  ||  ==
          if (isNeedBackListAfterSq && (type === 2 || type === 3)) {
            this.closeCurrentPage()
          } else {
            const { id } = this.$route.query
            this.isRefreshJJflow = true // 是否刷新审批流程
            this.flowOperationData = null
            this.isRefreshBackNode = true
            id && this.checkUserPermission()
            // 提交审批后获取详情需要刷新页面
            this.handleOpenDetail({ id: this.detailId })
            // this.getDetail(this.detailId, 0)
          }
        }
      },
      /**
       * @description: 开启表单提交loading
       * @param {*}
       * @return {*}
       */
      openSubmitLoading() {
        this.submitLoading = true
      },
      /**
       * @description: 关闭提交loading
       * @param {*}
       * @return {*}
       */
      closeSubmitLoading() {
        this.submitLoading = false
      },
      /**
       * @description: 开启表单提交并保存loading
       * @param {*}
       * @return {*}
       */
      openSubmitAndSaveLoading() {
        this.submitAndSaveLoading = true
      },
      /**
       * @description: 关闭提交并保存loading
       * @param {*}
       * @return {*}
       */
      closeSubmitAndSaveLoading() {
        this.submitAndSaveLoading = false
      },
  
      /**
       * @description: 提交保存前
       * @param {*}
       * @return {*}
       */
      submitBeforeFn() {
        this.submitLoading = false
      },
      /**
       * @description: 提交保存后成功回调
       * @param fn {Function} 成功的回调函数
       * @return {*}
       */
      submitSuccessCb(data, fn) {
        const { res_content } = data
  
        fn ? fn(res_content) : this.handleOpenDetail({ id: res_content })
      },
      /**
       * @description: 提交保存后失败回调
       * @param fn {Function} 失败的回调函数
       * @return {*}
       */
      submitErrorCb(data, fn) {
        const { res_content } = data
        if (fn) {
          fn(res_content)
        } else {
          if (+data.res_status_code === 99099) {
            this.$refs.approvedepartment.getDepartmentList()
          }
        }
      },
      /**
       * @description: 获取当前操作人的权限
       * @param {*}
       * @return {*}
       */
      checkUserPermission() {
        CheckUserPower({
          biz_order_id: this.flagType === 4 ? 0 : this.detailId,
          modular_key: this.modular_key
        }).then(async response => {
          if (+response.data.res_status_code === 0) {
            const { res_content } = response.data
            this.$set(this, 'approvePermissionData', res_content)
            this.$emit('getApprovePermissionData', this._data) // 获取权限后的回调
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      },
      /**
       * @description: 撤回
       * @param {*}
       * @return {*}
       */
      handleRevoke() {
        this.revokeLoading = true
        const params = {
          module: this.module,
          params: { ...this.commonQueryData }
        }
        FormApis.commonReCall({
          ...params
        }).then(res => {
          this.revokeLoading = false
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '撤回成功！'
            })
            this.spCallBack(4)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      },
      /**
       * @description: 全选
       * @param {*}
       * @return {*}
       */
      handleSelectionChangeAll(data) {
        data && this.callbackData(data)
      },
      /**
       * @description: 获取子组件多选确定后的值
       * @param {*} data
       * @return {*}
       */
      getSelectionData(data) {
        data && this.callbackData(data)
      },
      /**
       * @description: 返回数据处理
       * @param {*}
       * @return {*}
       */
      callbackData(data) {
        let cpData = [] // 子组件返回数据
        cpData = data.slice(0)
        this.multipleData = cpData
      },
      /**
       * @description: 关系网图
       * @param {*}
       * @return {*}
       */
      getDocumentNodeRelationInfo() {
        const params = {
          module: this.module,
          params: { ...this.commonQueryData }
        }
        FormApis.GetDocumentNodeRelationInfo({
          ...params
        }).then(response => {
          this.$nextTick(() => {
            if (+response.data.res_status_code === 0) {
              const res_content = Object.freeze(response.data.res_content)
              const { nodesArray, edgesArray } = res_content
              this.nodesArray = nodesArray
              this.edgesArray = edgesArray
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
      },
      /**
       * @description: 获取删除的数据行
       * @param {*} data
       * @return {*}
       */
      getDelList(data) {
        const delList = data.length > 0 ? [...data] : []
        this.del_list = delList
      },
      /**
       * @description: 获取修改的数据行
       * @param {*} data
       * @return {*}
       */
      getEditList(data) {
        const delUuidsArr = this.delUuidsArr || []
        const detailList = data.length > 0 ? [...data] : []
        this.detail_list = detailList.filter(item => !delUuidsArr.includes(item['$uuidCode']))
      },
      /**
       * @description: 获取列表动态表头配置
       * @param {*}
       * @return {*}
       */
      getFieldList() {
        if (this.commonModel && this.commonModel['detail']) {
          const { detailList } = this.commonModel['detail']
          if (detailList && detailList['functionMethod']) {
            GetUserListField({
              function_method: detailList.functionMethod
            }).then(response => {
              if (+response.data.res_status_code === 0) {
                const res_content = response.data.res_content
                const temp = Object.assign({}, res_content)
                // this.fieldConf = temp
                if (this['commonModelData']['isShowDetailEditBtn']) {
                  this.handleTableDataSource(temp, this)
                } else {
                  this.fieldConf = temp
                }
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        }
      },
      /**
       * @description: 处理含有表单的列表 收集需要下拉框数据源 存储到sessionStorage
       * @param {*} conf
       * @return {*}
       */
      handleTableDataSource(conf, $vm) {
        const { field_list = [] } = conf
        const data_source_code_list = [...field_list.map(item => item.field_data_value)].filter(item => item)
        const promiseArr = []
        let i = data_source_code_list.length - 1
        while (i >= 0) {
          const code = data_source_code_list[i]
          if (code) {
            const options = JSON.parse(sessionStorage.getItem(code))
            if (options && Object.keys(options).length > 0) {
              i--
              continue
            }
            promiseArr.push(
              new Promise((resolve, reject) => {
                EexcuteDataSource({ data_source_code: code }).then(response => {
                  if (+response.data.res_status_code === 0) {
                    const listData = response.data.res_content
                    sessionStorage.setItem(code, JSON.stringify([...listData]))
                    resolve()
                  } else {
                    this.$message.error(response.data.res_message)
                    reject()
                  }
                }).catch(err => {
                  console.log(code + '数据源获取失败原因:', err)
                  reject()
                })
              })
            )
          }
          i--
        }
        Promise.all(promiseArr).then(res => {
          Object.assign(this._data, {
            'fieldConf': conf
          })
        })
      },
      /**
       * @description: 查看详情
       * @param {*} row
       * @return {*}
       */
      handleOpenDetail(row) {
        // 安全地获取 goToDetailPath
        let goToDetailPath = ''
        if (this.commonModel && this.commonModel.list && this.commonModel.list.goToDetailPath) {
          goToDetailPath = this.commonModel.list.goToDetailPath
        }
        const { query: { backPath }} = this.$route
        this.$router.push({
          path: goToDetailPath || '',
          query: {
            id: row.id,
            t: +new Date(),
            parent_t: this.$route.query.t,
            type: 3, // 1 新增 2 修改 3 查看 4 复制
            backPath
          }
        })
      },
      /**
       * @description: 页面明细列表假删除
       * @param {*}
       * @return {*}
       */
      handleRemove() {
        if (this.commonModel && this.commonModel['detail']) {
          const { detailList } = this.commonModel['detail']
          const listCp = this.list
          const detailListCp = this.detail_list
          const { isNeedManualDel } = detailList
  
          const delIds = this.multipleData.filter(item => item.id).map(item => item.id).join(',') // 后端需要的删除id 查询字段
          /*eslint-disable */
          if (this.delIds != '') {
            if (delIds != '') {
              this.delIds = this.delIds + ',' + delIds
            }
          } else {
            if (delIds != '') {
              this.delIds = delIds
            }
          }
  
          const delUuidsArr = this.multipleData.map(item => item.$uuidCode) // 需要删除的索引 前端假删除
          if (this.delUuidsArr.length > 0) {
            if (delUuidsArr.length > 0) {
              this.delUuidsArr = this.delUuidsArr.concat(delUuidsArr)
            }
          } else {
            if (delUuidsArr.length > 0) {
              this.delUuidsArr = [].concat(delUuidsArr)
            }
          }
          this.$set(this.listQuery, 'delete_ids', this.delIds)
          this.del_list = this.multipleData.slice(0)
  
          if (isNeedManualDel) {
            // 手动删除时 取不在选中的数据的 页面数据进行删除
            this.list = listCp.filter(item => !delUuidsArr.includes(item['$uuidCode']))
            // 选中数据 进行删除
            this.multipleData = this.multipleData.filter(item => !delUuidsArr.includes(item['$uuidCode']))
            // 传递后端的修改数据 进行删除
            this.detail_list = detailListCp.filter(item => !delUuidsArr.includes(item['$uuidCode']))
          } else {
            this.getDetailList(this.detailId, 0)
          }
        }
      },
      /**
       * @description: 列表明细数据新增
       * @param {*}
       * @return {*}
       */
      tableAddHandler() {
        const config = this.fieldConf
        const dataObj = config['field_list'].reduce((pre, cur) => {
          pre[cur['field_code']] = ''
          return pre
        }, {})
        this.list = [{ ...dataObj }, ...this.list].slice().map(item => {
          item['$uuidCode'] = createUuid(8, 16)
          return item
        })
      },
      /**
       * @description: 单据删除
       * @param {*}
       * @return {*}
       */
      handleDelOpr() {
        const params = {
          module: this.module,
          params: { ...this.commonQueryData }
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
      handleCopyOpr() {
        const { path, query: { id, backPath }} = this.$route
        this.$router.push({
          path,
          query: {
            id,
            type: '4',
            t: +new Date(),
            parent_t: this.$route.query.t,
            backPath
          }
        })
      },
      /**
       * @description: 获取部门id后，再次调用提交审批或保存并提交接口
       * @param {*}
       * @return {*}
       */
      DepIdFunc(data) {
        if (data) {
        // 审批的其他参数统一放到FlowForm里
        // department_id 部门id
          this.$set(this.FlowForm, 'department_id', data)
        }
        this.operateType === 1 ? this.onSubmitCheck() : this.onSaveAndSubmitCheck({})
      },
      test() {
        const len = this.list.length
        for (let i = 0; i < len; i++) {
          this.$set(this.list[i], 'upload_tax_amount', '100')
        }
      },
      /**
       * @description: 根据code获取 docModel和Queryname
       * @param {*} isV2 是否 采用新版本
       * @param {*}
       * @return {*}
       */
      getCodeDocModel(code, isV2) {
        const { path } = this.$route
        // 优先级 外部传递>内部解析
        const configFileName = this.modelCode || this.docModelProp || (/\/commonForm\//.test(path)) && path.split('/')[4]
        Apis.GetQueryInfo({
          queryCode: configFileName || ''
        }).then(response => {
          if (+response.data.res_status_code === 0) {
            const { res_content } = response.data
            if (res_content) {
              const { docModel, queryName } = res_content
              this.docModel = docModel
              this.detailDocModel = docModel
              this.detailQueryName = queryName
              this.init()
              this.initOrder()
            } else {
              return {}
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      },
      /**
       * @description: 处理复制 再来一单设置下拉数据源
       * @param {*}
       * @return {*}
       */
      setRemoteSource(data) {
        if (!data) {
          return
        }
        const { formItemList = [] } = this.formConfig || {}
        const remoteSelectItemList = formItemList.filter(item => (item.remote || item.isSelectLinked) && item.type === 'select')
        const listLen = remoteSelectItemList.length
        for (let i = 0; i < listLen; i++) {
          const label = remoteSelectItemList[i]['label']
          const strKey = data[remoteSelectItemList[i]['keyName']]
          const strValue = data[remoteSelectItemList[i]['key']]
          if (!strKey) {
            console.warn(label + '远程搜索下拉数据源缺少文本字段【key】')
          }
          if (!strValue) {
            console.warn(label + '远程搜索下拉数据源缺少值字段【keyName】')
          }
          remoteSelectItemList[i]['options'] = []
          remoteSelectItemList[i]['options'] = [
            {
              strValue,
              strKey
            }
          ]
          this.$forceUpdate()
        }
      },
      // 翻页
      GetPageTurningId(Id, offset) {
        let params = {}
        // 安全地获取 queryName
        let queryName = ''
        if (this.commonModelData && this.commonModelData.detail && this.commonModelData.detail.queryName) {
          queryName = this.commonModelData.detail.queryName
        }
        params = Object.assign({}, {
          docModel: this.docModel,
          queryName,
          id: +Id,
          offset
        })
        const paramsData = {
          module: this.module,
          params: { ...params }
        }
        FormApis.GetPageTurningId({
          ...paramsData
        }).then((response) => {
          this.loading = false
          if (response.data.res_status_code === '0') {
            // 不为0时更新detailId和路由
            const res_content = response.data.res_content
            this.btnNext = res_content.enable_forward
            this.btnPrev = res_content.enable_backforward
            if (offset !== 0) {
              this.$set(this, 'detailId', res_content.info)
              this.getDetail(this.detailId, offset)
              this.editRoute(this.detailId)
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    }
  }
  </script>
  <style lang='scss' scoped>
    .import-opr-container {
      margin-bottom: 10px;
    }
  
    .flex_end {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      justify-content: flex-end;
      align-items: center;
    }
  
    /deep/.tableStyle2{
      .elx-table .is--checked.elx-cell--checkbox .elx-checkbox--icon:before,
      .elx-table .is--indeterminate.elx-cell--checkbox .elx-checkbox--icon:before,
      .is--checked.elx-table--filter-option .elx-checkbox--icon:before,
      .is--indeterminate.elx-table--filter-option .elx-checkbox--icon:before {
        background-color: #4D939F;
        border-color: #4D939F;
      }
    }
  
    @media (min-width: 1400px) {
      /deep/.tableStyle2 {
        .elx-table .elx-cell--checkbox .elx-checkbox--icon,
        .elx-table--filter-option .elx-checkbox--icon {
          font-size: 16px!important;
        }
      }
    }
  </style>
  