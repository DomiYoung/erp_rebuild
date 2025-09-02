<template>
  <div class="kol_home fS12">
    <!-- 收藏功能 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          :is-show-more="false"
          class="filter-item"
        >
          <div slot="searchHeader">
            <el-date-picker
              v-model="listQuery.month"
              type="month"
              placeholder="时间范围"
              value-format="yyyy-MM"
              class="filter-item"
              style="width: 200px"
            />
            <el-select
              v-model="listQuery.receipt_warehouse_code"
              class="filter-item"
              clearable
              style="width: 150px"
              placeholder="品牌"
            >
              <el-option
                v-for="item in baseInfo.celeb_promote_work_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.receipt_warehouse_code"
              class="filter-item"
              clearable
              style="width: 150px"
              placeholder="推广商品"
            >
              <el-option
                v-for="item in baseInfo.celeb_promote_work_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.status"
              clearable
              filterable
              placeholder="单据状态"
              class="wth120 filter-item"
            >
              <el-option
                v-for="item in baseInfo.celeb_promote_work_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.order_status"
              clearable
              filterable
              placeholder="推广状态"
              class="wth120 filter-item"
            >
              <el-option
                v-for="item in baseInfo.celeb_promote_work_order_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.platform_code"
              clearable
              filterable
              placeholder="平台"
              class="wth120 filter-item"
            >
              <el-option
                v-for="item in baseInfo.cele_plateform_code"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-button
              icon="el-icon-search"
              class="filter-item"
              type="primary"
              @click="handleFilter"
            />
          </div>
        </AdvancedSearch>
      </div>
      <!-- 表格组件 -->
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
              :suppress-row-transform="true"
              :enable-cell-text-selection="true"
              :style="{ height: (tableHeight) + 'px' }"
              enable_enterprise_modules="false"
              class="ag-theme-alpine table_ag"
            />
          </div>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from "@/components/AdvancedSearch";
import commonMixin from "@/utils/mixins/commonMixin.js";
import CustomCellRenderer from "./CustomCellRenderer.vue";
// ag-grid配置
import { AgGridVue } from 'ag-grid-vue'
import { ModuleRegistry } from 'ag-grid-community'
import { RangeSelectionModule } from 'ag-grid-enterprise'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
export default {
  components: {
    AdvancedSearch,
    AgGridVue,
    CustomCellRenderer
  },
  mixins: [commonMixin],
  data() {
    return {
      listQuery: {
        month: "",
        receipt_warehouse_code: "",
        platform_code: "",
      },
      baseInfo: {},
      headerData: [],
      tableData: [],
      gridOptions: {},
      showTable: true,
      getRowId: null,
      windowHeight: document.documentElement.clientHeight, // 实时屏幕高度
      tableHeight: 600, // 初始高度
    };
  },
  created() {
    this.getInfo();
    ModuleRegistry.register(RangeSelectionModule)
    this.getRowId = (params) => {
      return params.data.id
    }
    this.getInfo();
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
      defaultColDef: {
        flex: 1, // 自动填充
        suppressMenu: true, // 禁用表头菜单功能
        suppressMovable: true, // 禁止拖动列
        lockPosition: true, // 禁止拖动列的位置
        resizable: false // 是否开启调整列大小，就是拖动改变列大小
      }
    }
  },
  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - fetchBaseInfo()  查询base数据源
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
    // 公共接口获取字段
    async getInfo() {
      this.baseInfo =
        (await this.fetchBaseInfo(
          "cele_plateform_code,celeb_promote_work_order_status,celeb_promote_work_status"
        )) || {}; // 使用混入方法并处理返回结果
      // 需要根据后端返回数据过滤 sortList  过滤掉 this.baseInfo.celeb_promote_work_sort 中 action_flag 为 '0' 的数据
      this.sortList =
        this.baseInfo.celeb_promote_work_sort &&
        this.baseInfo.celeb_promote_work_sort.filter(
          (item) => item.action_flag !== "0"
        );
    },

    handleFilter() {},

    getInfo() {
      const list = [{
        headerName:'星期一',
        field:'monday',
        cellRenderer: 'CustomCellRenderer',
      },
      {
        headerName:'星期二',
        field:'tuesday',
        cellRenderer: 'CustomCellRenderer',
      },
      {
        headerName:'星期三',
        field:'wednesday',
        cellRenderer: 'CustomCellRenderer',
      },
      {
        headerName:'星期四',
        field:'thursday',
        cellRenderer: 'CustomCellRenderer',
      },
      {
        headerName:'星期五',
        field:'friday',
        cellRenderer: 'CustomCellRenderer',
      },
      {
        headerName:'星期六',
        field:'saturday',
        cellRenderer: 'CustomCellRenderer',
      },
      {
        headerName:'星期日',
        field:'sunday',
      }]
      this.$set(this, 'headerData', list)

      this.tableData = [{
        id: 1,
        monday: null,
        tuesday: null,
        wednesday: '1',
        thursday: '2',
        friday: '3',
        saturday: '4',
        sunday: '5',
        wednesdayExpectList:[{name:'腰部',value:'5'}, {name:'头部',value:'5'}, {name:'KOC',value:'5'}],
        wednesdayCompletedList:[{name:'腰部',value:'10'}, {name:'头部',value:'51'}, {name:'肩部',value:'5'}],
        thursdayExpectList:[{name:'腰部',value:'5'}, {name:'头部',value:'5'}, {name:'KOC',value:'5'}],
        thursdayCompletedList:[{name:'腰部',value:'10'}, {name:'头部',value:'51'}, {name:'肩部',value:'5'}],
        fridayExpectList:[{name:'腰部',value:'5'}, {name:'头部',value:'5'}, {name:'KOC',value:'5'}],
        fridayCompletedList:[{name:'腰部',value:'10'}, {name:'头部',value:'51'}, {name:'肩部',value:'5'}]
      }]
    },
  },
};
</script>

<style>
</style>