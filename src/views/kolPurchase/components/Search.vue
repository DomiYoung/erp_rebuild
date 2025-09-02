<template>
  <div class="filter-container">
    <AdvancedSearch ref="advancedSearch" class="filter-item search" @clearQuery="clearQuery">
      <div slot="searchHeader" class="promotion-date">
        <el-select
          v-if="isPromotionDetailsList || isPromotionDetailsApproval"
          v-model="listQuery.sort_fields"
          clearable
          filterable
          placeholder="排序方式"
          class="wth110 filter-item"
        >
          <el-option v-for="item in sortList" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <el-select
          v-model="listQuery.bpm_approval_status"
          clearable
          filterable
          placeholder="审批状态"
          class="wth120 filter-item"
        >
          <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <el-select
          v-if="!isPromotionDetailsList"
          v-model="listQuery.status"
          clearable
          multiple
          collapse-tags
          filterable
          placeholder="单据状态"
          class="wth180 filter-item"
        >
          <el-option v-for="item in baseInfo.celeb_promote_work_status" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <el-select
          v-if="isPromotionDetailsList"
          v-model="listQuery.order_status"
          clearable
          multiple
          collapse-tags
          filterable
          placeholder="业务状态"
          class="wth190 filter-item"
        >
          <el-option v-for="item in baseInfo.celeb_promote_work_order_status" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <el-input
          v-model="listQuery.work_no"
          v-trim
          placeholder="推广号"
          clearable
          class="wth130 filter-item"
          @keyup.enter.native="searcHandle"
        />
        <el-input
          v-model="listQuery.celebrity_platform_name"
          v-trim
          placeholder="红人昵称/红人平台昵称"
          clearable
          class="wth180 filter-item"
          @keyup.enter.native="searcHandle"
        />
        <span v-if="isPromotionDetailsList || isPromotionDetailsApproval">
          <el-date-picker v-model="listQuery.begin_publish_time" v-trim type="date" class="filter-item" style="width: 140px;" value-format="yyyy-MM-dd" placeholder="发布时间起" />
          <el-date-picker v-model="listQuery.end_publish_time" v-trim type="date" class="filter-item" style="width: 140px;" format="yyyy-MM-dd" value-format="yyyy-MM-dd 23:59:59" placeholder="发布时间止" />
          <el-select v-model="listQuery.platform_code" clearable filterable placeholder="平台" class="wth100 filter-item ">
            <el-option v-for="item in baseInfo.cele_plateform_code" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </span>
        <span v-else>
          <el-select v-model="listQuery.platform_code" clearable filterable placeholder="平台" class="wth100 filter-item ">
            <el-option v-for="item in baseInfo.cele_plateform_code" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <!-- 方案审批详情 -->
          <el-select
            v-if="isPromotionDetails"
            v-model="listQuery.purpose_type_value"
            clearable
            filterable
            collapse-tags
            multiple
            placeholder="合作目的"
            class="wth180 filter-item "
          >
            <el-option v-for="item in baseInfo.celeb_work_purpose_type" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select
            v-if="isPromotionDetails"
            v-model="listQuery.cooperation_type_value"
            clearable
            filterable
            placeholder="内容形式"
            class="wth150 filter-item"
          >
            <el-option v-for="item in baseInfo.celeb_work_cooperation_type" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </span>
        <el-input
          v-model="listQuery.exec_user_name"
          v-trim
          placeholder="执行人"
          clearable
          class="wth130 filter-item"
          @keyup.enter.native="searcHandle"
        />
      </div>
      <div slot="searchButton" style="margin-left: 10px" class="searchButton">
        <div class="button">
          <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="searcHandle" />
        </div>
        <div>
          <el-button v-if="status === 10" v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="createPromotionHandle">创建推广</el-button>
          <el-button v-if="!isPromotionDetailsList && multipleSelection.length > 0 && checkPermissionByMeta('batchApprovalPassed', $route.meta.page_functions) === '9'" v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" @click="batchApprovalPassed">批量审批通过</el-button>
          <el-button v-if="!isPromotionDetailsList && multipleSelection.length > 0 && checkPermissionByMeta('batchApprovalRejected', $route.meta.page_functions) === '9'" v-waves class="filter-item  hasIcon-btn" round type="danger" @click="batchApprovalRejected">批量审批驳回</el-button>
          <el-button v-if="isPromotionDetailsList && multipleSelection.length > 0 && checkPermissionByMeta('batchSettlementConfirmation', $route.meta.page_functions) === '9'" v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" @click="batchSettlementConfirmation">批量结算确认</el-button>
          <el-button v-if="isPromotionDetailsList && checkPermissionByMeta('exportPower', $route.meta.page_functions) === '9'" v-waves :loading="exportFlag" round icon="el-icon-download" class="filter-item hasIcon-btn" type="default" @click="handleExport()">导出</el-button>
          <el-button v-if="isPromotionDetailsList && checkPermissionByMeta('import', $route.meta.page_functions) === '9'" v-waves round icon="el-icon-plus" class="filter-item hasIcon-btn" type="default" @click="handleImport()">导入发布</el-button>
        </div>
      </div>
      <div slot="searchList" class="filter-container kol_container">
        <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="品牌">
                <el-select
                  v-model="listQuery.brand_code"
                  clearable
                  placeholder="请选择"
                  filterable
                >
                  <el-option
                    v-for="item in brandList"
                    :key="item.brand_code"
                    :label="item.brand_name"
                    :value="item.brand_code"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="推广商品">
                <el-input v-model="listQuery.goods_name" v-trim placeholder="请填写" clearable class="filter-item" />
              </el-form-item>
            </el-col>
            <span v-if="isPromotionDetailsList">
              <el-col :span="12">
                <el-form-item label="单据类型" class="work_type">
                  <el-select v-model="listQuery.work_type" clearable filterable placeholder="请选择">
                    <el-option v-for="item in baseInfo.celeb_promote_work_type" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="合作目的">
                  <el-select
                    v-model="listQuery.purpose_type_value"
                    clearable
                    filterable
                    multiple
                    placeholder="请输入"
                  >
                    <el-option v-for="item in baseInfo.celeb_work_purpose_type" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="内容形式">
                  <el-select
                    v-model="listQuery.cooperation_type_value"
                    clearable
                    filterable
                    placeholder="请输入"
                    class="wth_180 filter-item"
                  >
                    <el-option v-for="item in baseInfo.celeb_work_cooperation_type" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="采购方式">
                  <el-select
                    v-model="listQuery.purchase_type_value"
                    clearable
                    filterable
                    placeholder="请输入"
                    class="wth_100 filter-item"
                  >
                    <el-option v-for="item in baseInfo.celeb_work_purchase_type" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </span>
            <span v-else>
              <el-col :span="12">
                <el-form-item label="合作形式">
                  <el-cascader
                    v-model="listQuery.promote_type"
                    :options="promoteTypeTree"
                    :props="defaultProps"
                    class="filter-item w100"
                    placeholder="请选择"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="采购方式">
                  <el-select
                    v-model="listQuery.purchase_type_value"
                    clearable
                    filterable
                    placeholder="请输入"
                    class="wth_100 filter-item"
                  >
                    <el-option v-for="item in baseInfo.celeb_work_purchase_type" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </span>
            <el-col :span="12">
              <el-form-item label="硬广/软广">
                <el-select v-model="listQuery.has_link_type_name" clearable filterable placeholder="请选择">
                  <el-option v-for="item in baseInfo.celeb_work_has_link_type_name_type" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="挂链形式">
                <el-select v-model="listQuery.has_link" clearable filterable placeholder="请选择">
                  <el-option v-for="item in baseInfo.celeb_work_has_link_type" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="是否走平台">
                <el-select v-model="listQuery.platform_type_value" clearable filterable placeholder="请选择">
                  <el-option v-for="item in baseInfo.celeb_work_platform_type" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item v-if="!isPromotionDetailsList" label="达人量级">
                <el-select v-model="listQuery.level" clearable filterable placeholder="请选择">
                  <el-option v-for="item in baseInfo.platform_level" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="供应商">
                <el-input v-model="listQuery.testimonials_provider_name" v-trim placeholder="请填写" clearable class="filter-item" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="红人平台id">
                <el-input v-model="listQuery.platform_id" v-trim placeholder="请填写" clearable class="filter-item" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item v-if="!isPromotionDetailsList" label="是否授权">
                <el-select v-model="listQuery.video_auth_type_value" clearable filterable placeholder="请选择">
                  <el-option v-for="item in baseInfo.celeb_promote_authorize_type" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="选定发布时间">
                <el-select v-model="listQuery.is_publish_time" clearable filterable class=" filter-item" placeholder="请选择">
                  <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <span v-if="!isPromotionDetailsList">
              <el-col :span="12">
                <el-form-item v-if="isPromotionDetails" label="发布时间起">
                  <el-date-picker v-model="listQuery.begin_publish_time" v-trim type="date" class="filter-item" value-format="yyyy-MM-dd" placeholder="请选择" />
                </el-form-item>
                <el-form-item v-if="isPromotionDetailsApproval" label="合作目的">
                  <el-select
                    v-model="listQuery.purpose_type_value"
                    clearable
                    filterable
                    collapse-tags
                    multiple
                    placeholder="请选择"
                    class="filter-item "
                  >
                    <el-option v-for="item in baseInfo.celeb_work_purpose_type" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item v-if="isPromotionDetails" label="发布时间止">
                  <el-date-picker
                    v-model="listQuery.end_publish_time"
                    v-trim
                    type="date"
                    class="filter-item"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd 23:59:59"
                    placeholder="请选择"
                  />
                </el-form-item>

                <el-form-item v-if="isPromotionDetailsApproval" label="内容形式">
                  <el-select
                    v-model="listQuery.cooperation_type_value"
                    clearable
                    filterable
                    placeholder="请选择"
                    class="filter-item"
                  >
                    <el-option v-for="item in baseInfo.celeb_work_cooperation_type" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="合作次数起">
                  <el-input v-model="listQuery.begin_cooperation_count" v-trim placeholder="请填写" clearable class="filter-item" @input="value =>listQuery.begin_cooperation_count = handleInput(value, 2)" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="合作次数止">
                  <el-input v-model="listQuery.end_cooperation_count" v-trim placeholder="请填写" clearable class="w100 filter-item" @input="(value) =>(listQuery.end_cooperation_count = handleInput(value, 2))" />
                </el-form-item>
              </el-col>
            </span>
            <el-col :span="12">
              <el-form-item label="推广金额起">
                <el-input v-model="listQuery.begin_cost" v-trim placeholder="请填写" clearable class="filter-item" @input="(value) =>(listQuery.begin_cost = handleInput(value, 2))" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="推广金额止">
                <el-input v-model="listQuery.end_cost" v-trim placeholder="请填写" clearable class="w100 filter-item" @input="(value) =>(listQuery.end_cost = handleInput(value, 2))" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="返利金额起">
                <el-input v-model="listQuery.begin_rebate" v-trim placeholder="请填写" clearable class="filter-item" @input="(value) =>(listQuery.begin_rebate = handleInput(value, 2))" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="返利金额止">
                <el-input v-model="listQuery.end_rebate" v-trim placeholder="请填写" clearable class="w100 filter-item" @input="(value) =>(listQuery.end_rebate = handleInput(value, 2))" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="佣金比例起(%)">
                <el-input v-model="listQuery.begin_commission_rate" v-trim placeholder="请填写" clearable class="filter-item" @input="(value) =>(listQuery.begin_commission_rate = handleInput(value, 2))" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="佣金比例止(%)">
                <el-input v-model="listQuery.end_commission_rate" v-trim placeholder="请填写" clearable class="w100 filter-item" @input="(value) =>(listQuery.end_commission_rate = handleInput(value, 2))" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </AdvancedSearch>
    <!-- 批量弹框 -->
    <BatchApprovalCom ref="BatchApprovalCom" @submit="submitHandle" />
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import commonMixin from '@/utils/mixins/commonMixin.js'
import waves from '@/directive/waves' // Waves directive
import { deepClone, handleInput, getDateprocessing } from '@/utils'
import {
  GetPromoteTypeTree,
  BatchApproval
} from '@/api/kolPurchase/PromotionplanDetail'
import { GetUserPower } from '@/api/common'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import BatchApprovalCom from './BatchApprovalCom'

export default {
  name: 'Search',
  components: {
    AdvancedSearch,
    BatchApprovalCom
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  props: {
    status: {
      type: Number,
      default: null
    },
    actionType: {
      type: String,
      default: ''
    },
    multipleSelection: {
      type: Array,
      default: () => []
    },
    refuseTextList: {
      type: Array,
      default: () => []
    },
    agreeTextList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      listQuery: {
        begin_publish_time: null,
        end_publish_time: '',
        work_no: '',
        exec_user_name: '',
        order_status: null
      },
      baseInfo: {},
      promoteTypeTree: [],
      brandList: [],
      defaultProps: {
        value: 'value',
        label: 'name',
        children: 'children'
      },
      sortList: [],
      exportFlag: false,
      batchType: ''
    }
  },
  computed: {
    // 是否为推广执行明细列表
    isPromotionDetailsList() {
      return this.actionType === 'PromotionDetailsList' // 是否为推广执行明细列表
    },
    // 是否是方案明细审批列表  PromotionDetailsApproval
    isPromotionDetailsApproval() {
      return this.actionType === 'PromotionDetailsApproval'
    },
    // 是否是推广详情 PromotionPlanApplicantDetails
    isPromotionDetails() {
      return this.actionType === 'PromotionPlanApplicantDetails'
    }

  },
  created() {
    this.getInfo()
    this.GetPromoteTypeTreeFn()
    this.defaultSearchHandle()
  },
  /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - fetchBaseInfo()  查询base数据源
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
  methods: {
    deepClone,
    handleInput,
    getDateprocessing,
    checkPermissionByMeta,

    // 获取是否有审核权限
    getGetUserPower() {
      GetUserPower({
        modular_key: 'jjFlowCelebPromotePackageKey'
      }).then((response) => {
        const { res_content, res_status_code, res_message } = response.data
        if (res_status_code === '0') {
          // 如果有审核权限，默认为待办审核
          if (res_content) {
            this.type !== 'oneSearch' && this.$set(this.listQuery, 'bpm_approval_status', '10')
            this.$set(this.listQuery, 'begin_publish_time', '')
          }
          this.searcHandle()
        } else {
          this.$message({
            type: 'error',
            message: res_message
          })
        }
      })
    },

    // 默认搜索项处理
    defaultSearchHandle() {
      const { work_no, bpm_approval_status = '', name, beginDate, endDate, order_status, brandCodes, type } = this.$route.query
      this.handleExecUser()
      this.initializePublishTime()
      this.handleWorkNo(work_no)
      this.handleApprovalStatus()
      this.handleDashboardNavigation(name, beginDate, endDate, order_status, brandCodes)
      this.handleHomePageNavigation(bpm_approval_status)
      // 如果从执行页面跳转到推广审批页面，会包含work_no和type
      this.type = type
      type === 'oneSearch' && this.handleDetailsListWorkNo(work_no)
    },

    // 执行人处理:kol媒介专员执行人默认为当前登录人
    handleExecUser() {
      const { userinfo, roles } = this.$store.getters
      if (userinfo && roles && roles.includes('Media_Coordinator')) {
        this.listQuery.exec_user_name = userinfo.login_id || ''
      }
    },

    // 初始化发布时间: 如果当前页面是PromotionDetailsApproval页面。那么listQuery.begin_publish_time进行初始化，日期为本日往前90天
    initializePublishTime() {
      if (!this.isPromotionDetails) {
        this.listQuery.begin_publish_time = getDateprocessing(90)
      }
    },

    // 推广号处理:明细审批页面，并且包含推广号work_no，将work_no赋值给listQuery.work_no,并且将listQuery.begin_publish_time清空
    handleWorkNo(work_no) {
      if (this.isPromotionDetailsApproval && work_no) {
        this.$set(this.listQuery, 'work_no', work_no)
        this.$set(this.listQuery, 'begin_publish_time', '')
      }
    },

    handleDetailsListWorkNo(work_no) {
      // 如果是推广详情列表，并且包含work_no和type，将work_no赋值给listQuery.work_no
      this.$set(this.listQuery, 'work_no', work_no)
      this.$set(this.listQuery, 'begin_publish_time', '')
      this.$set(this.listQuery, 'bpm_approval_status', null)
    },

    // 审批状态处理:如果审批状态是待办审批时，将发布时间置为空
    handleApprovalStatus() {
      if (this.listQuery.bpm_approval_status === '10') {
        this.$set(this.listQuery, 'begin_publish_time', '')
      }
    },

    // 仪表盘导航处理
    handleDashboardNavigation(name, beginDate, endDate, order_status, brandCodes) {
      if (this.isPromotionDetailsList) {
        if (['待发布金额', '待发布数'].includes(name)) {
          this.$set(this.listQuery, 'begin_publish_time', beginDate)
          this.$set(this.listQuery, 'end_publish_time', `${endDate} 23:59:59`)
          this.$set(this.listQuery, 'order_status', order_status && order_status.split(','))
        }
        // 品牌:将brandCodes转化为数组，只存在一个品牌时，才将品牌赋值给listQuery.brand_code
        if (['待发布金额', '待发布数', '24h内临近发布', '超时发布数'].includes(name)) {
          const list = brandCodes && brandCodes.split(',')
          if (list.length === 1) {
            this.$set(this.listQuery, 'brand_code', list[0])
          }
        }
        // begin_publish_time = 发布时间起，24h内临近发布 ? end_publish_time=当前+1天 : end_publish_time=当前-1天
        if (['24h内临近发布', '超时发布数'].includes(name)) {
          const count = name === '24h内临近发布' ? -1 : 1
          this.$set(this.listQuery, 'begin_publish_time', beginDate)
          const endDate = getDateprocessing(count)
          this.$set(this.listQuery, 'end_publish_time', `${endDate} 23:59:59`)
          // 业务状态默认10,15,20
          this.$set(this.listQuery, 'order_status', ['10', '15', '20'])
        }
      }
    },

    // 首页导航处理
    handleHomePageNavigation(bpm_approval_status) {
      if (bpm_approval_status) {
        this.$set(this.listQuery, 'bpm_approval_status', bpm_approval_status)
        this.searcHandle()
      } else if (this.isPromotionDetailsApproval || this.isPromotionDetails) {
        this.getGetUserPower()
      } else {
        this.searcHandle()
      }
    },

    // 搜索
    searcHandle() {
      const listQuery = this.searchTermHandle()
      this.$emit('search', listQuery)
    },

    // 处理搜索数据逻辑
    searchTermHandle() {
      const listQuery = deepClone(this.listQuery)
      listQuery.purpose_type_value = listQuery.purpose_type_value && listQuery.purpose_type_value.join(',')
      // status，order_status 多选处理 转化为字符串
      if (this.isPromotionDetailsList) {
        listQuery.order_status = listQuery.order_status && listQuery.order_status.join(',')
      } else {
        listQuery.status = listQuery.status && listQuery.status.join(',')
        listQuery.work_status = listQuery.status || ''
      }

      const { begin_commission_rate: foramtBeginRate, end_commission_rate: foramtEndRate } = listQuery
      listQuery.begin_commission_rate = foramtBeginRate === '' ? null : foramtBeginRate / 100
      listQuery.end_commission_rate = foramtEndRate === '' ? null : foramtEndRate / 100

      // 处理合作形式
      if (Array.isArray(listQuery.promote_type)) {
        listQuery.promote_type = listQuery.promote_type[listQuery.promote_type.length - 1]
      }
      return listQuery
    },

    createPromotionHandle() {
      this.$emit('create')
    },

    clearQuery() {
      // 定义公共字段
      const commonFields = ['bpm_approval_status', 'order_status', 'work_no', 'celebrity_platform_name', 'exec_user_name', 'platform_code']

      // 根据是否为推广详情列表，定义额外字段
      const additionalFields = this.isPromotionDetails
        ? ['purchase_type_value', 'purpose_type_value', 'cooperation_type_value']
        : ['begin_publish_time', 'end_publish_time']

      // 合并公共字段和额外字段
      const noClearFieldList = [...commonFields, ...additionalFields]

      // 遍历 listQuery 的键，将不在 formatFieldList 中的键值设置为 ''
      Object.keys(this.listQuery).forEach(key => {
        if (!noClearFieldList.includes(key)) {
          this.listQuery[key] = ''
        }
      })
      this.searcHandle()
    },

    handleExport() {
      this.exportFlag = true
      const listQuery = this.searchTermHandle()
      this.$emit('export', listQuery)
    },

    // 导入
    handleImport() {
      this.$emit('import')
    },

    // 公共接口获取字段
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('common_bool,platform_level,celeb_promote_work_order_status,bpm_approval_status,celeb_promote_work_status,celeb_work_purchase_type,celeb_work_purpose_type,celeb_work_cooperation_type,celeb_work_cooperation_type,celeb_work_has_link_type_name_type,celeb_work_platform_type,celeb_promote_authorize_type,cele_plateform_code,celeb_work_has_link_type,celeb_promote_work_type,celeb_promote_work_sort') || {} // 使用混入方法并处理返回结果
      // 需要根据后端返回数据过滤 sortList  过滤掉 this.baseInfo.celeb_promote_work_sort 中 action_flag 为 '0' 的数据
      this.sortList = this.baseInfo.celeb_promote_work_sort && this.baseInfo.celeb_promote_work_sort.filter(item => item.action_flag !== '0')

      // 获取品牌
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteBrandModule',
        queryName: 'GetCelebPromoteBrandPageList',
        Query: {
          status: 0
        }
      }

      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list } = res
        this.brandList = data_list
      }
    },

    /**
     * @description: 获取合作形式
     */
    GetPromoteTypeTreeFn() {
      const params = {
        projectId: this.$route.query.id || null
      }
      GetPromoteTypeTree(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.promoteTypeTree = res.data.res_content
        }
      })
    },

    // 批量审批通过
    batchApprovalPassed() {
      this.batchType = 'agree'
      this.$refs.BatchApprovalCom.openHandle('通过', this.agreeTextList)
    },

    // 批量审批驳回
    batchApprovalRejected() {
      this.batchType = 'reject'
      this.$refs.BatchApprovalCom.openHandle('驳回', this.refuseTextList)
    },
    batchSettlementConfirmation() {
      this.$emit('batchSettlementConfirmation', this.multipleSelection)
    },
    submitHandle(remark) {
      const params = {
        packageIds: this.multipleSelection,
        operateEnum: this.batchType === 'agree' ? 1 : 2,
        remark
      }
      BatchApproval(params).then((res) => {
        if (res.data.res_status_code === '0') {
          const str = this.batchType === 'agree' ? '通过' : '驳回'
          this.$message.success(`批量审批${str}成功`)
          this.$emit('search')
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.$refs.BatchApprovalCom.closeHandle()
      })
    }
  }
}
</script>
