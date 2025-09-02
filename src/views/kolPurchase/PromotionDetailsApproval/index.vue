<template>
  <div class="kol_home">
    <div class="app-container padding-10-container">
      <!-- 切换框 -->
      <!-- 搜索 -->
      <Search
        :multiple-selection="multipleSelection"
        :agree-text-list="agreeTextList"
        :refuse-text-list="refuseTextList"
        action-type="PromotionDetailsApproval"
        @search="searchHandle"
      />
      <div
        v-loading="!showTable"
        :style="{ height: (tableHeight+10) + 'px' }"
        class="w100"
      >
        <!-- 表格 -->
        <ag-grid-vue
          ref="table"
          :column-defs="headerData"
          :row-data="tableData"
          :grid-options="gridOptions"
          :get-row-id="getRowId"
          :tooltip-show-delay="tooltipShowDelay"
          :tooltip-hide-delay="tooltipHideDelay"
          :get-context-menu-items="getContextMenuItems"
          :tooltip-mouse-track="true"
          :suppress-row-transform="true"
          :enable-cell-text-selection="true"
          :style="{ height: (tableHeight+10) + 'px' }"
          :locale-text="localeText"
          :get-row-class="getRowClass"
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
    </div>
    <div class="drawerKol">
      <!-- 选择红人 -->
      <el-drawer
        :visible.sync="drawerAddVisible"
        :append-to-body="true"
        :wrapper-closable="false"
        size="65%"
        direction="rtl"
        style="height: calc(100vh)"
        title="选择红人"
      >
        <AddCom
          v-if="drawerAddVisible"
          ref="AddCom"
          :package-status="row.status"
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
          :project-type="row.project_type"
          :row="row"
          :drawer-type="drawerType"
          :tabs-list="tabsList"
          :base-info="baseInfo"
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
    <ReplacementPlan ref="ReplacementPlan" @refresh="finshHandle" />
  </div>
</template>

<script>
import Pagination from '@/components/Pagination'
import Search from '@/views/kolPurchase/components/Search'
import CustomCellRenderer from '@/views/kolPurchase/components/CustomCellRenderer'
import CustomHeaderComponent from '@/views/kolPurchase/components/CustomHeaderComponent'
import CustomTooltip from '@/views/kolPurchase/components/CustomTooltip'
import ReasonsTooltip from '@/views/kolPurchase/components/ReasonsTooltip'
import { parseTime, deepClone, createUuid } from '@/utils/index'
import { AgGridVue } from 'ag-grid-vue'
import AddCom from '@/views/kolPurchase/PromotionPlanApplicantDetails/components/AddComponent'
import EditCom from '@/views/kolPurchase/PromotionPlanApplicantDetails/components/EditComponent'
import ApprovalProcessRecord from '@/views/kolPurchase/components/ApprovalProcessRecord'
import ReplacementPlan from '@/views/kolPurchase/components/ReplacementPlan'
import ChangeRecord from '@/views/kolPurchase/PromotionPlanApplicantDetails/components/ChangeRecord'

import kolMixin from '@/utils/mixins/KolModular/kolMixin.js'
import schemeApprovalMixin from '@/utils/mixins/KolModular/schemeApprovalMixin.js' // kol公共方法
import resizableTableMixin from '@/utils/resizableTableMixin'
import commonMixin from '@/utils/mixins/commonMixin.js'
import {
  GetPromoteWorkRecordTabList
} from '@/api/kolPurchase/PromotionplanDetail'
import agGridScrollTopTable from '@/utils/mixins/agGridScrollTopTable.js'

export default {
  components: {
    Search,
    AgGridVue,
    // eslint-disable-next-line
    CustomCellRenderer,
    Pagination,
    AddCom,
    EditCom,
    // eslint-disable-next-line
    CustomTooltip,
    // eslint-disable-next-line
    ReasonsTooltip,
    ChangeRecord,
    ApprovalProcessRecord,
    ReplacementPlan,
    // eslint-disable-next-line
    CustomHeaderComponent
  },
  mixins: [kolMixin, schemeApprovalMixin, resizableTableMixin, agGridScrollTopTable, commonMixin],
  data() {
    return {
      tooltipShowDelay: 500,
      tooltipHideDelay: 3600000,
      row: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        project_id: '',
        router_type: 'PromotionDetailsApproval'
      },
      total: 10,
      headerData: [],
      tableData: [],
      activeName: 'shenpi',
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
      localeText: {
        // 自定义本地化文本
        noRowsToShow: '暂无数据'
      },
      samePackageList: [],
      oldPackageId: null
    }
  },
  created() {
    // 获取表头信息
    this.getFieldList()
    this.getInfo()
    this.infoMixin()
  },
  beforeMount() {
    /**
     * @description: 表格配置项
     * @param {*} row
     * @return {*}
     */
    this.gridOptions = {
      rowHeight: 140,
      headerHeight: 31,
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
        suppressMovable: true,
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
    deepClone,

    // 查看详情处理
    handleOperate(row) {
      this.drawerType = 'detail'
      this.title = `查看推广(${row.project_name})`
      this.onViewLog('CelebPromoteRecordModule', row.package_id)
      this.detalDataHandle(row)
    },

    /**
     * @description: 表格自适应
     * @param {Object} params - 表格实例
     * @return {*}
     */

    onGridSizeChanged() {
      this.gridApi.sizeColumnsToFit()
    },

    // 获取详情tabs数据
    GetPromoteWorkRecordTabListFn(row) {
      const params = {
        projectId: this.row.project_id,
        packageId: this.row.package_id
      }
      GetPromoteWorkRecordTabList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          //  新增的时候，前端拼接tabs
          // 明细页面，需要自己处理方案id
          this.tabsList = res.data.res_content.map(item => ({
            ...item,
            indexes: `${createUuid(8, 16)}${item.work_id}`,
            project_id: this.row.project_id,
            is_edit: this.drawerType === 'detail' ? false : item.is_edit
          }))

          if (this.drawerType === 'addMore') {
            this.addTabs(row)
          } else {
            setTimeout(() => {
              this.$refs.EditCom.tabsChange('first')
            }, 100)
          }
        }
      })
    }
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
.pd {
  padding: 10px 10px 30px 10px;
}
.tabs {
  margin-top: -40px;
  font-size: 12px;
  /deep/ .el-tabs__item {
    line-height: 45px !important;
    font-size: 12px;
  }
  /deep/.el-tabs__nav {
    left: 10px;
  }
}

/deep/.el-drawer__body {
  overflow: visible;
  padding: 0px 20px;
}
/deep/.el-drawer.rtl {
  overflow: hidden !important;
}

/deep/ .borderL {
  border-left: 1px solid #d7d7d7 !important;
}
</style>
