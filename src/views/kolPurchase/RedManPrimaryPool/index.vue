<template>
  <div class="kol_home">
    <div class="app-container padding-10-container">
      <!-- 搜索 -->
      <Search
        action-type="RedManPrimaryPool"
        @search="searchHandle"
        @create="createPromotionHandle"
        @finsh="finshHandle"
        @batchAdoption="batchAdoptionHandle"
        @batchDelete="batchDeleteHandle"
      />
      <div v-loading="!showTable" :style="{ height: (tableHeight + 10) + 'px' }" class="w100">
        <!-- 表格 -->
        <ag-grid-vue
          ref="table"
          :column-defs="headerData"
          :row-data="tableData"
          :grid-options="gridOptions"
          :get-row-id="getRowId"
          :tooltip-show-delay="tooltipShowDelay"
          :tooltip-mouse-track="true"
          :suppress-row-transform="true"
          :get-row-class="getRowClass"
          :enable-cell-text-selection="true"
          :locale-text="localeText"
          :style="{ height: (tableHeight + 10) + 'px' }"
          enable_enterprise_modules="false"
          class="ag-theme-alpine table_ag"
          @grid-ready="onGridReady"
        />
      </div>
      <pagination
        v-if="total > 0 && showTable"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList()"
      />
    </div>
    <!-- 新增弹框 -->
    <AddRedCom ref="AddRedCom" @getList="getList" />
    <!-- 选择方案弹框 -->
    <PromotionplanCom ref="PromotionplanCom" :show="false" @select="selectPromotionplanHandle" />
    <!-- 详情侧边栏 -->
    <div class="drawerKol">
      <el-drawer
        :visible.sync="drawerEditVisible"
        custom-class="drawer-container"
        size="85%"
        direction="rtl"
        style="height: calc(100vh)"
        :append-to-body="true"
        :wrapper-closable="false"
        title="创建推广"
      >
        <EditCom
          v-if="drawerEditVisible"
          ref="EditCom"
          :project-type="row.project_type"
          :tabs-list="tabsList"
          :base-info="baseInfo"
          :tax-rate-list="taxRateList"
          :row="row"
          :zbvalue-list="GetServiceContentZBValueList"
          :mb-list="GetServiceContentMBList"
          drawer-type="edit"
          @finsh="finshHandle"
        />
      </el-drawer>
    </div>
    <!-- 批量采纳的弹框 -->
    <BatchAdoptionCom ref="BatchAdoptionCom" @handleSubmit="getList" />
  </div>
</template>

<script>
import Pagination from '@/components/Pagination'
import Search from '@/views/kolPurchase/RedManPrimaryPool/components/Search'
import PromotionplanCom from '@/views/kolPurchase/RedManPrimaryPool/components/PromotionplanCom'
import CustomCellRenderer from '@/views/kolPurchase/RedManPrimaryPool/components/CustomCellRenderer'
import CustomHeaderComponent from '@/views/kolPurchase/components/CustomHeaderComponent'
import BatchAdoptionCom from '@/views/kolPurchase/RedManPrimaryPool/components/BatchAdoptionCom'
import { AgGridVue } from 'ag-grid-vue'
import { ModuleRegistry } from 'ag-grid-community'
import { RangeSelectionModule } from 'ag-grid-enterprise'
import { deepClone, createUuid } from '@/utils/index'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { GetUserListField } from '@/api/erpCommon'
import AddRedCom from './components/AddRedCom.vue'
import EditCom from '@/views/kolPurchase/PromotionPlanApplicantDetails/components/EditComponent'
import Apis from '@/api/commonPage/commonList.js'
import { GetBaseDataInt } from '@/api/common'
import kolMixin from '@/utils/mixins/KolModular/kolMixin.js'
import resizableTableMixin from '@/utils/resizableTableMixin'
import agGridScrollTopTable from '@/utils/mixins/agGridScrollTopTable.js'
import { BatchAdoptsOperate } from '@/api/kolPurchase/RedSelectionPool'
export default {

  components: {
    Search,
    AgGridVue,
    // eslint-disable-next-line
    CustomCellRenderer,
    // eslint-disable-next-line
    CustomHeaderComponent,
    Pagination,
    AddRedCom,
    PromotionplanCom,
    EditCom,
    BatchAdoptionCom
  },
  mixins: [kolMixin, resizableTableMixin, agGridScrollTopTable],
  data() {
    return {
      drawerEditVisible: false,
      localeText: {
        // 自定义本地化文本
        noRowsToShow: '暂无数据'
      },
      tooltipShowDelay: 500,
      tabsList: [],
      row: {},
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      multipleSelection: [],
      total: 10,
      headerData: [],
      tableData: [],
      gridOptions: {},
      showTable: true,
      getRowId: null,
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      tableHeight: 700, // 初始高度
      packageId: null,
      isLoading: false,
      loadingName: '',
      PickpoolBelongingStage: []
    }
  },
  created() {
    // 获取表头信息
    this.getFieldList()
    this.getInfo()
    this.infoMixin()

    ModuleRegistry.register(RangeSelectionModule)
    this.getRowId = (params) => {
      return params.data.id
    }
  },
  beforeMount() {
    /**
     * @description: 表格配置项
     * @param {*} row
     * @return {*}
     */
    this.gridOptions = {
      rowHeight: 150,
      headerHeight: 31,
      getRowHeight: (params) => {
        return 150
      },
      context: {
        componentParent: this
      },
      defaultColDef: {
        suppressMenu: true, // 禁用表头菜单功能
        suppressMovable: true,
        lockPosition: true, // 禁止拖动列的位置
        resizable: false // 是否开启调整列大小，就是拖动改变列大小
      },
      suppressContextMenu: true // 禁用右键菜单
    }
  },
  methods: {
    deepClone,
    createUuid,

    // 公共接口获取字段
    async getInfo() {
      await GetBaseDataInt({
        codetypes: 'PickpoolBelongingStage'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.PickpoolBelongingStage = response.data.res_content.PickpoolBelongingStage
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取表头信息
     * @return {*}
     */
    getFieldList() {
      // 获取红人列表表头
      GetUserListField({
        function_method: 'GetRedManPrimaryPool'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const list = this.generateColumnDefs(
            response.data.res_content.field_list
          )
          this.$set(this, 'headerData', list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 匹配ag-grid_vue表格
     */
    generateColumnDefs(list) {
      return list.map((item, index) => ({
        field: item.field_code,
        headerName: item.field_name,
        cellRenderer: 'CustomCellRenderer',
        headerComponent: 'CustomHeaderComponent',
        cellClass: () => this.getCellClass(index), // 单元格类名
        headerClass: () => { return this.getHeaderClass(index) }, // 表头类名
        width: index === 1 ? 630 : index === 2 ? 550 : 220,
        flex: [1, 2].includes(index) ? 0 : 1,
        minWidth: [3].includes(index) ? 180 : 220,
        pinned: index === 3 ? 'right' : null // 固定列
      }))
    },

    /**
      * @description: 设置表头单元格类名
      * @params {Number} index - 列的下标
      * @return {*}
      */
    getHeaderClass(index) {
      const headerClass = index === 3 ? 'header-center' : ''
      return headerClass
    },

    getCellClass(index) {
      let classes = '' // 初始为空

      // 基于 index 的基础类
      if ([2, 3].includes(index)) {
        classes += ' borderL bg list_pdL10 '
      } else {
        classes += ' bg list_pdL10 '
      }

      // // 额外条件
      if (index === 3) {
        classes += ' custom-center-class  flex_center_center' // 注意前面加空格
      }

      return classes.trim() // 移除首尾多余空格
    },

    /**
      * @description: 设置行类名
      * @params {Object} params - Api数据
      * @return {*}
      */
    getRowClass(params) {
      if (params.node.rowIndex % 2 === 1) {
        return 'ag-grid-striped-row'
      }
    },

    // 获取列表信息
    getList() {
      this.showTable = false
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'celeb',
        params: {
          DocModel: 'CelebKolPickpool',
          queryName: 'GetCelebKolPickpool',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            // 做字段转换
            res.data.res_content.data_list.forEach(item => {
              item.celebrity_platform_name = item.nick_name
              item.label_name_list = item.label_name_str && item.label_name_str.split(',')
            })
            this.handleData(res.data.res_content.data_list)
            this.total = res.data.res_content.total_count
            this.multipleSelection = [] // 清空选中数据
            // 确保在DOM更新后再重新绘制行
            // 确保在DOM更新后再重新绘制行
            this.$nextTick(() => {
              // 刷新列表
              this.gridOptions.api.redrawRows()
              // 刷新表头，针对多选框的问题
              this.gridOptions.api.refreshHeader()
            })
          } else {
            this.$message.error(res.data.res_message)
          }
        })
        .finally(() => {
          this.showTable = true
        })
    },

    // 处理数据
    handleData(data) {
      // is_show_check = true,is_show_check=false通过字段is_show_check判断多选框是否展示，通过is_check标识选中
      const list = data.map((item) => {
        return {
          ...item,
          is_show_check: true,
          is_check: false
        }
      })
      this.tableData = list
    },
    // 创建红人初选池
    createPromotionHandle() {
      this.$nextTick(() => {
        this.$refs.AddRedCom.handleOpen()
      })
    },

    // 搜索
    searchHandle(listQuery) {
      this.listQuery = { ...this.listQuery, ...listQuery }
      this.listQuery.page_no = 1
      this.getList()
    },

    // 保存完成，=关闭弹框
    finshHandle() {
      this.drawerEditVisible = false
      this.getList()
    },

    // 采纳功能
    adoptHandle(row) {
      this.row = deepClone(row)
      this.row.status = 1
      if (row.pick_order) {
        this.updatePlateform(row)
      } else {
        this.$refs.PromotionplanCom.handleOpen()
      }
    },

    addTab(project_id) {
      this.tabsList = []
      this.tabsList.push({
        work_id: '0',
        indexes: createUuid(8, 16), // 生成唯一标识
        celebrity_platform_id: this.row.celebrity_platform_id,
        celeb_plateform_code: this.row.platform_code,
        celeb_plateform_name: this.row.platform_name,
        celebrity_id: this.row.celebrity_id,
        loadStatus: true,
        is_edit: true,
        project_id
      })
    },

    updatePlateform(row) {
      this.getServiceContent(row)
      this.addTab(row.project_id)
      this.drawerEditVisible = true
      // 调用详情接口
      this.$nextTick(() => {
        this.$refs.EditCom.GetByCelebKolPickpoolIdFn(this.row.id, row.project_id, row.project_type)
        this.$refs.EditCom.GetWorkSettlementListByCelebKolPickpoolIdFn(this.row.id, row.project_id)
      })
    },
    // 确认
    selectPromotionplanHandle(row) {
      this.updatePlateform(row)
    },
    handleClose(done) {
      // 删除标签
      this.$confirm('确定要关闭?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          done()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    // 处理多选数组
    handleMultipleSelection() {
      // 保存选中的数据中的package_id,并且 去重
      this.multipleSelection = this.tableData.filter(item => item.is_check)
    },

    // 单选
    selectHandle(row, type) {
      // 根据package_id判断是否选中
      this.tableData.forEach(item => {
        if (item.id === row.id) {
          item.is_check = type
        }
      })
      this.handleMultipleSelection()
    },

    handleSelectAll(selected) {
      // 全选或全不选
      this.tableData.forEach(item => {
        item.is_check = selected
      })
      this.handleMultipleSelection()
    },

    // 处理单选
    batchAdoptionHandle() {
      if (this.multipleSelection.length === 0) {
        this.$message({
          type: 'warning',
          message: '请至少选择一条数据'
        })
        return false
      }
      // 仅已提交并且手工创建的数据可进行删除操作！         return this.formData.status !== 10 || this.formData.source_way !== 20
      if (this.multipleSelection.some(item => item.status !== 10 || item.source_way !== 20)) {
        this.$message({
          type: 'warning',
          message: '仅已提交且文件导入的数据可进行批量采纳操作！'
        })
        return false
      }
      // 限制50条
      if (this.multipleSelection.length > 50) {
        this.$message({
          type: 'warning',
          message: '批量采纳最多选择50条数据'
        })
        return false
      }
      // 处理出id
      const ids = this.multipleSelection.map(item => item.id)
      this.$refs.BatchAdoptionCom.handleOpen(ids)
    },

    batchDeleteHandle() {
      if (this.multipleSelection.length === 0) {
        this.$message({
          type: 'warning',
          message: '请至少选择一条数据'
        })
        return false
      }
      // 仅已提交并且手工创建的数据可进行删除操作！ status === 10  is_main === 1
      if (this.multipleSelection.some(item => item.status !== 10)) {
        this.$message({
          type: 'warning',
          message: '仅已提交的数据可进行删除操作！'
        })
        return false
      }

      // 二次提示删除
      this.$confirm('确定要删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 调用删除接口 BatchAdoptsOperate
          const ids = this.multipleSelection.map(item => item.id)
          const params = {
            ids
          }
          BatchAdoptsOperate(params).then((response) => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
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
