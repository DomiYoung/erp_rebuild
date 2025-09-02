<template>
  <div class="kol_home">
    <div class="app-container padding-10-container">
      <!-- 头部 -->
      <div class="header flex_start_center jc_sb border pdT10 pdL10 pdR10 pdB30 mgB10">
        <div class="flex w75">
          <el-button
            class="hgt28 mgR15"
            size="mini"
            type="default"
            @click="closeCurrentPage"
          >返回</el-button
          >
          <div v-loading="headerLoading" class="col w75">
            <div class="fS12 mgB5">
              <span>{{ formData.project_no }}</span>
              <span class="mgR15 mgL15">{{ formData.project_name }}</span>
              <span v-if="formData.promote_time" class="fontW">{{ parseTime(formData.promote_time, "{y}-{m}-{d}") }}~{{ parseTime(formData.promote_time_end, "{y}-{m}-{d}") }}</span
              >
            </div>
            <div class="shopFlex maxh60 scroll_y oHodden">
              <div
                v-for="(item,index) in formData.project_product_list"
                :key="index"
                class="bgc span_pd block line1 shop_title w48 fS12 mgT5 mgR10 wth200"
              >
                <el-tooltip
                  :open-delay="500"
                  :disabled="item.length < 45 ? true : false"
                  :content="item"
                  class="item"
                  effect="dark"
                  placement="right-start"
                >
                  <span>{{ item }}</span>
                </el-tooltip>
              </div>
            </div>
          </div>
        </div>
        <div class="fS12 col wth420">
          <el-row>
            <el-col :span="10">
              <LabelValue
                :value="formData.submit_approval_count"
                label="已提审(合作数)"
              />
              <LabelValue
                :value="formData.successes_approval_count"
                label="已过审(合作数)"
              />
              <LabelValue
                v-if="formData.project_type === 2"
                :value="formData.target_cooperation_num"
                label="目标合作数"
              />
            </el-col>
            <el-col :span="12">
              <LabelValue
                :value="formData.submit_approval_amount_num"
                label="已提审(推广金额)"
              />
              <LabelValue
                :value="formData.successes_approval_amount_num"
                label="已过审(推广金额)"
              />
              <LabelValue
                v-if="formData.project_type === 2"
                :value="formData.cost_num"
                label="方案目标花费"
              />
            </el-col>
          </el-row>
        </div>
      </div>
      <el-tabs v-model="activeName" class="kol_tab" @tab-click="handleClick">
        <el-tab-pane label="方案概况" name="OverviewPlan">
          <OverviewPlan ref="OverviewPlan" :base-info="baseInfo" :detailInfo="formData"/>
        </el-tab-pane>
        <el-tab-pane label="方案明细" name="PlanDetails">
          
          <Search
            :status="formData.status"
            action-type="PromotionPlanApplicantDetails"
            :multipleSelection="multipleSelection"
            :agreeTextList="agreeTextList"
            :refuseTextList="refuseTextList"
            @search="searchHandle"
            @create="createPromotionHandle"
          />
          <div
            v-loading="!showTable"
            :style="{ height: (tableHeight) + 'px' }"
            class="w100"
          >
            <ag-grid-vue
              ref="table"
              :column-defs="headerData"
              :row-data="tableData"
              :grid-options="gridOptions"
              :get-row-id="getRowId"
              :tooltip-show-delay="tooltipShowDelay"
              :tooltip-hide-delay="tooltipHideDelay"
              :tooltip-interaction="true"
              :get-context-menu-items="getContextMenuItems"
              :tooltip-mouse-track="true"
              :suppress-row-transform="true"
              :enable-cell-text-selection="true"
              :get-row-class="getRowClass"
              :style="{ height: (tableHeight) + 'px' }"
              :locale-text="localeText"
              enable_enterprise_modules="false"
              class="ag-theme-alpine table_ag"
              @grid-ready="onGridReady"
              @rowClicked="rowClicked"
            />
          </div>
          <pagination
            v-if="total > 0 && showTable"
            :total="total"
            :page.sync="listQuery.page_no"
            :limit.sync="listQuery.page_size"
            :page-sizes="[10, 20, 30, 50, 100]"
            @pagination="getList('page')"
          />
        </el-tab-pane>
      </el-tabs>
    </div>
    <div class="drawerKol">
      <!-- 选择红人 -->
      <el-drawer
        :visible.sync="drawerAddVisible"
        :append-to-body="true"
        :wrapper-closable="false"
        custom-class="drawer-container"
        size="65%"
        direction="rtl"
        style="height: calc(100vh)"
        title="选择红人"
      >
        <AddCom
          v-if="drawerAddVisible"
          ref="AddCom"
          :package-status="formData.status"
          @selectEdit="selectAndEditHandle"
          @selectCopy="selectAndCopy"
        />
      </el-drawer>

      <!-- 创建推广 -->
      <el-drawer
        :visible.sync="drawerEditVisible"
        :append-to-body="true"
        :wrapper-closable="false"
        :before-close="handleClose"
        :title="title"
        custom-class="drawer-container"
        size="85%"
        direction="rtl"
        style="height: calc(100vh)"
      >
        <EditCom
          v-if="drawerEditVisible"
          ref="EditCom"
          :project-type="formData.project_type"
          :row="row"
          :brand-code="formData.brand_code"
          :brand-name="formData.brand_name"
          :drawer-type="drawerType"
          :tabs-list="tabsList"
          :base-info="baseInfo"
          :standard-currency="formData.standard_currency"
          :tax-rate-list="taxRateList"
          :zbvalue-list="GetServiceContentZBValueList"
          :mb-list="GetServiceContentMBList"
          @finsh="finshHandle"
        />
      </el-drawer>
    </div>
    <!-- 变更记录弹框 -->
    <ChangeRecord ref="ChangeRecord" />
    <!-- 审批流程记录 -->
    <ApprovalProcessRecord ref="ApprovalProcessRecord" />
    <!-- 更换方案 -->
    <ReplacementPlan ref="ReplacementPlan"  @refresh="finshHandle"/>
  </div>
</template>

<script>
// 组件
import Pagination from '@/components/Pagination'
import LabelValue from '@/views/kolPurchase/components/LabelValue'
import Search from '@/views/kolPurchase/components/Search'
import CustomCellRenderer from '@/views/kolPurchase/components/CustomCellRenderer'
import CustomHeaderComponent from '@/views/kolPurchase/components/CustomHeaderComponent'
import CustomTooltip from '@/views/kolPurchase/components/CustomTooltip'
import ReasonsTooltip from '@/views/kolPurchase/components/ReasonsTooltip'
import ApprovalProcessRecord from '@/views/kolPurchase/components/ApprovalProcessRecord'
import ReplacementPlan from '@/views/kolPurchase/components/ReplacementPlan'
import AddCom from './components/AddComponent'
import EditCom from './components/EditComponent'
import ChangeRecord from './components/ChangeRecord'
import OverviewPlan from './components/OverviewPlan'
import { AgGridVue } from 'ag-grid-vue'

// 公共方法
import { parseTime,createUuid } from '@/utils/index'
import {
  GetProjectInfo,
  GetPromoteWorkRecordTabList
} from '@/api/kolPurchase/PromotionplanDetail'
// 混入
import kolMixin from '@/utils/mixins/KolModular/kolMixin.js'  // kol公共方法
import schemeApprovalMixin from '@/utils/mixins/KolModular/schemeApprovalMixin.js'  // kol公共方法
import resizableTableMixin from '@/utils/resizableTableMixin' // 表格高度自适应
import commonMixin from '@/utils/mixins/commonMixin.js' // 公共方法
import agGridScrollTopTable from '@/utils/mixins/agGridScrollTopTable.js'   // ag-grid滚动条置顶
export default {
  components: {
    LabelValue,
    Search,
    AgGridVue,
    CustomCellRenderer,
    Pagination,
    AddCom,
    EditCom,
    CustomTooltip,
    ReasonsTooltip,
    ChangeRecord,
    ApprovalProcessRecord,
    OverviewPlan,
    ReplacementPlan,
    CustomHeaderComponent
  },
  mixins: [kolMixin,schemeApprovalMixin, resizableTableMixin, agGridScrollTopTable, commonMixin],
  data() {
    return {
      tooltipShowDelay: 500, // 鼠标悬浮0.5秒后显示轻提示
      tooltipHideDelay: 3600000, // 鼠标悬浮1小时
      formData: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        project_id: +this.$route.query.id,
        router_type: 'PromotionPlanApplicantDetails'
      },
      total: 10,
      headerData: [],
      tableData: [],
      gridOptions: {},
      showTable: true,
      getRowId: null,
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      tableHeight: 0, // 初始高度
      drawerAddVisible: false,
      drawerEditVisible: false,
      direction: 'rtl',
      title: '',
      tabsList: [],
      celePlateformCodeList: [],
      drawerType: '',
      packageId: null,
      isLoading: false,
      headerLoading: true,
      refuseTextList: [],
      agreeTextList: [],
      row: {},
      localeText: {
        // 自定义本地化文本
        noRowsToShow: '暂无数据'
      },
      samePackageList: [],
      oldPackageId: null,
      activeName:'PlanDetails'
    }
  },
  created() {
    // 获取公共下拉数据源
    this.infoMixin()
    this.getFieldList()
    this.GetProjectInfoFn()
    this.getInfo()

    if (this.$route.query.name) {
      this.activeName = this.$route.query.name
    }
  },
  beforeMount() {
    /**
     * @description: 表格配置项
     * @param {*} row
     * @return {*}
     */
    this.gridOptions = {
      rowHeight: 140, // 行高
      headerHeight: 31, // 表头高度
      getRowHeight: (params) => {
        return 140
      },
      components: {
        CustomTooltip: CustomTooltip, // 自定义提示组件
        ReasonsTooltip: ReasonsTooltip // 自定义提示组件
      },
      context: {
        componentParent: this // 传递父组件
      },
      defaultColDef: {
        suppressMenu: true, // 禁用表头菜单功能
        suppressMovable: true, // 禁止拖动列
        lockPosition: true, // 禁止拖动列的位置
        resizable: false // 是否开启调整列大小，就是拖动改变列大小
      }
    }
  },
  // 所有逻辑参考PromotionPlanApplicantDetails\index.vue页面的注释
  /**
     * 该组件使用以下混入schemeApprovalMixin，kolMixin:
     *  
     * 大部分公用接口和方法都在kolMixin，schemeApprovalMixin中
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
  methods: {
    parseTime,

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$router.push({
        path: '/celeb/commonList/kolPurchase/PromotionPlanModule',
        query: {
          t: +new Date() // 防止缓存
        }
      })
    },

    handleClick(tab, event) {
      if (tab.name === 'OverviewPlan') {
        this.$refs.OverviewPlan.getProjectOverviewInfo()
      }else {
        this.resizeTable()
      }
    },


    // 修改方案
    handleReplacementPlan(data) {
      this.$refs.ReplacementPlan.openHandle(data)
    },

    // 查看详情处理
    handleOperate(row) {
      this.drawerType = 'detail'
      this.title = `查看推广(${this.formData.project_name})`
      this.onViewLog('CelebPromoteRecordModule', row.package_id)
      this.detalDataHandle(row)
    },


    /**
     * @description: 推广方案明细列表抬头显示
     */
    GetProjectInfoFn() {
      const params = {
        projectId: this.$route.query.id
      }
      GetProjectInfo(params).then((res) => {
        if (res.data.res_status_code === '0') {
          const obj = { ...this.formData, ...res.data.res_content }
          this.$set(this, 'formData', obj)
          this.getServiceContent(this.formData)
          // 处理金额数据，保留两位小数，standard_currency === 'CNY' 为$，否则为¥
          const currency = this.formData.standard_currency === 'USD' ? '$ ' : '¥ '
          this.formData.submit_approval_amount_num = this.formData.submit_approval_amount ? currency + this.formData.submit_approval_amount.toFixed(2) : 0
          this.formData.successes_approval_amount_num = this.formData.successes_approval_amount ? currency + this.formData.successes_approval_amount.toFixed(2) : 0
          // 方案目标花费：保留两位小数，大于等于10000转化为W，小于10000保留两位小数
          this.formData.cost_num = this.formData.cost ? this.formData.cost >= 10000 ? currency + (this.formData.cost / 10000).toFixed(2) + 'W' : currency+this.formData.cost.toFixed(2) : 0
          
          // 目标合作数
          if (this.activeName === 'OverviewPlan') {
            this.$nextTick(() => {
              this.$refs.OverviewPlan.getProjectOverviewInfo()
            })
          }
        }
      }).finally(() => {
        this.headerLoading = false
      })
    },

    // 新增平台，修改平台，查看详情 获取tabs数据
    GetPromoteWorkRecordTabListFn(row) {
      const params = {
        projectId: this.$route.query.id,
        packageId: row.package_id || this.packageId 
      }
      GetPromoteWorkRecordTabList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.tabsList = res.data.res_content.map(item => ({
            ...item,
            indexes: createUuid(8, 16),
            is_edit: this.drawerType === 'detail' ? false : item.is_edit
          }));

          if (this.drawerType === 'addMore') {
            this.addTabs(row);
          } else {
            setTimeout(() => {
              this.$refs.EditCom.tabsChange("first")
            }, 100)
          }
        }
      })
    },




  }
}
</script>

<style lang='scss' scoped>
.flex_title {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: right;
}



/deep/.el-drawer__body {
  overflow: visible;
  padding: 0px 20px;
}
/deep/.el-drawer.rtl{
  overflow: hidden !important;
}

/deep/ .borderL {
  border-left: 1px solid #d7d7d7 !important;
}
.kol_tab {
  margin-top: -50px;
  font-size: 12px;
  /deep/ .el-tabs__item {
    line-height: 45px !important;
    font-size: 12px;
  }
  /deep/.el-tabs__nav{
    left: 10px;
  }
}
</style>
