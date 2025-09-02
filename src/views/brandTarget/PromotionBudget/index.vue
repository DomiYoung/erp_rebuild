<template>
  <div class="pigget app-container">
    <!-- 功能栏 -->
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker v-trim v-model="listQuery.year" :clearable="false" type="year" value-format="yyyy" style="width: 100px;" @keyup.enter.native="handleFilter"/>
          </span>
          <el-select v-trim v-model="listQuery.order_by" class="filter-item" clearable filterable placeholder="请选择排序方式" collapse-tags style="width:180px;">
            <el-option v-for="item in baseInfoData.brand_budget_order_by" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_codes" :options="options" clearable multiple filterable placeholder="请选择品牌（可多选）" collapse-tags style="width:180px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in list" :key="item.value" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click.native="handleImportOpen(1)">导入站外预算</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click.native="handleImportOpen(2)">导入站内预算</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
          </div>
          <el-popover placement="bottom-start" width="500" trigger="click" offset="100">
            <el-row v-for="(item) in baseInfoData.brand_budget_tips" :gutter="8" :key="item.value" class="pd5_0">
              <el-col :span="4" class="gray">{{ item.value }}</el-col>
              <el-col :span="20">{{ item.name }}</el-col>
            </el-row>
            <span slot="reference" class="filter-item mr_20 pd5_0 bluepro">字段说明</span>
          </el-popover>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 主列表数据 -->
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column fixed="left" prop="date" label="品牌名称" width="160">
        <!-- 状态共6个  只显示4个  拒绝和变更为红色 审批中与未配置预算为黄色  -->
        <template slot-scope="scope" :height="150">
          <div class="text-center bold">
            {{ scope.row.brand_name }}
          </div>
          <div v-show="scope.row.status == 5||scope.row.status == 30" class="text-center colorlightRed">
            {{ scope.row.status_name }}
          </div>

          <div v-show="scope.row.status == -1||scope.row.status == 10" class="text-center budget-yellow">
            {{ scope.row.status_name }}
          </div>
          <div v-show="scope.row.has_shop==1&&(scope.row.status_in == 5||scope.row.status_in == 30)" class="text-center colorlightRed">
            {{ scope.row.status_in_name }}
          </div>

          <div v-show="scope.row.has_shop==1&&(scope.row.status_in == -1||scope.row.status_in == 10)" class="text-center budget-yellow">
            {{ scope.row.status_in_name }}
          </div>
        </template>
      </el-table-column>
      <template v-for="(item, index) in months">
        <el-table-column :label="item.lable" :key="index" :prop="item.Salestarget" :fixed="item.fixed" width="145">
          <template slot-scope="scope" height="150">
            <div class="sales-target ">
              <div class="flex_between_center">
                <span>销售目标</span>
                <span>
                  {{ number_format( scope.row.sales_target[item.name + "_target"], 0 ) }}
                </span>
              </div>
              <el-row class="flex_between_center">
                <el-col :span="13">
                  <el-progress
                    :show-text="false"
                    :percentage="
                      scope.row.sales_target[item.name + '_complete_rate'] > 1
                        ? 100
                        : scope.row.sales_target[item.name + '_complete_rate'] *
                          100
                    "
                    color="#409eff"/>
                </el-col>
                <el-col :span="11" align="right">{{ ( scope.row.sales_target[item.name + "_complete_rate"] * 100 ).toFixed(1) }} %
                </el-col>
              </el-row>
              <div class="flex_between_center">
                <span>已完成</span>
                <span>
                  <span>{{ number_format( scope.row.sales_target[item.name + "_finish"], 0 ) }}
                  </span>
                </span>
              </div>
            </div>
            <!-- 站外预算 -->
            <div class="offset-bugget ">
              <div class="flex_between_center">
                <span v-if="currentMonth == item.id">可用预算</span>
                <span v-if="currentMonth == item.id">
                  {{ number_format( scope.row.budget_cost[item.name + "_budget"] + scope.row.budget_cost[item.name + "_add_budget"], 0 ) }}
                </span>
                <span v-if="currentMonth != item.id">站外预算</span>
                <span v-if="currentMonth != item.id">
                  {{ number_format( scope.row.budget_cost[item.name + "_budget"], 0 ) }}
                </span>
              </div>
              <el-row class="flex_between_center">
                <el-col :span="13">
                  <!-- {{scope.row.budget_cost[item.name + '_use_rate']}} -->
                  <el-progress
                    :show-text="false"
                    :percentage="
                      scope.row.budget_cost[item.name + '_use_rate'] * 100 > 100
                        ? 100
                        : scope.row.budget_cost[item.name + '_use_rate'] * 100
                    "
                    color="#67C23A"/>
                </el-col>
                <el-col :span="11" align="right">
                  <span>{{ ( scope.row.budget_cost[item.name + "_use_rate"] * 100 ).toFixed(1) }} %
                  </span>
                </el-col>
              </el-row>
              <div class="flex_between_center">
                <span>已审批</span>
                <span>
                  <span>
                    <span style="margin-left:16px">
                      {{ number_format( scope.row.budget_cost[item.name + "_cost"], 0 ) }}
                    </span>
                  </span>
                </span>
              </div>
              <el-row class="flex_between_center">
                <el-col :span="13">
                  <!-- {{scope.row.budget_cost[item.name + '_publish_use_rate']}} -->
                  <el-progress
                    :show-text="false"
                    :percentage="
                      scope.row.budget_cost[item.name + '_publish_use_rate'] * 100 > 100
                        ? 100
                        : scope.row.budget_cost[item.name + '_publish_use_rate'] * 100
                    "
                    color="#67C23A"/>
                </el-col>
                <el-col :span="11" align="right">
                  <span>{{ ( scope.row.budget_cost[item.name + "_publish_use_rate"] * 100 ).toFixed(1) }} %
                  </span>
                </el-col>
              </el-row>
              <div class="flex_between_center">
                <span>已发布</span>
                <span>
                  <span>
                    <span style="margin-left:16px">
                      {{ number_format( scope.row.budget_cost[item.name + "_publish_cost"], 0 ) }}
                    </span>
                  </span>
                </span>
              </div>
            </div>
            <!-- 站内预算 -->
            <div v-if="scope.row.has_shop==1" class="offset-bugget ">
              <div class="flex_between_center">
                <span v-if="currentMonth == item.id">可用预算</span>
                <span v-if="currentMonth == item.id">
                  {{ number_format( scope.row.budget_cost_in[item.name + "_budget"] + scope.row.budget_cost_in[item.name + "_add_budget"], 0 ) }}
                </span>
                <span v-if="currentMonth != item.id">站内预算</span>
                <span v-if="currentMonth != item.id">
                  {{ number_format( scope.row.budget_cost_in[item.name + "_budget"], 0 ) }}
                </span>
              </div>
              <el-row class="flex_between_center">
                <el-col :span="13">
                  <!-- {{scope.row.budget_cost_in[item.name + '_use_rate']}} -->
                  <el-progress
                    :show-text="false"
                    :percentage="
                      scope.row.budget_cost_in[item.name + '_use_rate'] * 100 > 100
                        ? 100
                        : scope.row.budget_cost_in[item.name + '_use_rate'] * 100
                    "
                    color="#67C23A"/>
                </el-col>
                <el-col :span="11" align="right">
                  <span>{{ ( scope.row.budget_cost_in[item.name + "_use_rate"] * 100 ).toFixed(1) }} %
                  </span>
                </el-col>
              </el-row>
              <div class="flex_between_center">
                <span>已投放</span>
                <span>
                  <span>
                    <span style="margin-left:16px">
                      {{ number_format( scope.row.budget_cost_in[item.name + "_cost"], 0 ) }}
                    </span>
                  </span>
                </span>
              </div>
            </div>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <!-- 右击组件Contextmenu -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-show="activeTableRow.status != 10 && checkPermissionByMeta('adjust_budget',this.$route.meta.page_functions)==='9'" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow,1)">
          <span>调整站外预算</span><br />
        </el-dropdown-item>
        <el-dropdown-item v-show="activeTableRow.has_shop&&activeTableRow.status_in != 10 && checkPermissionByMeta('adjust_budget',this.$route.meta.page_functions)==='9'" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow,2)">
          <span>调整站内预算</span><br />
        </el-dropdown-item>
        <el-dropdown-item v-show="activeTableRow.status != -1" size="mini" icon="el-icon-edit" modal="false" @click.native="channelBudget(activeTableRow)">
          <span>站外预算使用详情</span><br />
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" modal="false" @click.native="channelBudgetInside(activeTableRow)">
          <!-- v-show="activeTableRow.status != -1" -->
          <span>站内预算使用详情</span><br />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 站外预算抽屉-->
    <el-drawer :visible.sync="drawer" :append-to-body="true" :modal="false" :close-on-click-modal="false" direction="btt" size="50%" style="font-wight:bold" show-close>
      <span slot="title" >
        {{ drawerTitle + (BudgetType=='inside'?'站内预算使用详情':'站外预算使用详情') }}
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExportDetil()">导出</el-button>
      </span>
      <div class="mg_5">
        <el-table
          v-loading="drawerListlodaing"
          ref="tabless"
          :key="tableKeys"
          :data="drawerList"
          class="tableStyle2"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle2"
          height="40vh"
          @row-contextmenu="openMenu"
          @row-click="openMenu"
          @sort-change="sortChange">
          <el-table-column fixed="left" prop="date" label="分类" width="160" align="center">
            <template slot-scope="scope" :height="150">
              <span style="font-weight:bold; text-align: center">{{ scope.row.channel }}
              </span><br />
            </template>
          </el-table-column>
          <template v-for="(item, index) in months">
            <el-table-column :label="item.lable" :key="index" :fixed="item.fixed" width="145">
              <template slot-scope="scope" height="150">
                <!-- 在站内详情中，不是站内推广预算的都不用进度条显示 -->
                <div v-if="scope.row.channel_type !==5&&BudgetType==='inside'" class="offset-bugget ">
                  <div class="flex_between_center">
                    <span >已投放占比</span>
                    <span>
                      <!-- {{ number_format(scope.row[item.name + "_budget"], 0) }} -->
                    </span>
                  </div>
                  <el-row class="flex_between_center">
                    <el-col :span="13">
                      <el-progress
                        :show-text="false"
                        :percentage="
                          scope.row[item.name + '_use_rate'] * 100 > 100
                            ? 100
                            : scope.row[item.name + '_use_rate'] * 100
                        "
                        color="#67C23A"/>
                    </el-col>
                    <el-col :span="11" align="right">
                      <span>{{ (scope.row[item.name + "_use_rate"] * 100).toFixed(1) }} %
                      </span>
                    </el-col>
                  </el-row>
                  <div class="flex_between_center">
                    <span>已投放</span>
                    <span>
                      <span>
                        <span v-if="scope.row.channel_type==2" style="margin-left:16px">
                          {{ number_format( scope.row[item.name + "_publish_cost"], 0 ) }}
                        </span>
                        <span v-else style="margin-left:16px">
                          {{ number_format( scope.row[item.name + "_cost"], 0 ) }}
                        </span>
                      </span>
                    </span>
                  </div>

                </div>
                <div v-else class="offset-bugget ">
                  <div class="flex_between_center">
                    <span v-if="currentMonth == item.id">可用预算</span>
                    <span v-if="currentMonth == item.id">
                      {{ number_format( scope.row[item.name + "_budget"] + scope.row[item.name + "_add_budget"], 0 ) }}
                    </span>
                    <span v-if="currentMonth != item.id">预算</span>
                    <span v-if="currentMonth != item.id">
                      {{ number_format(scope.row[item.name + "_budget"], 0) }}
                    </span>
                  </div>
                  <el-row class="flex_between_center">
                    <el-col :span="13">
                      <el-progress
                        :show-text="false"
                        :percentage="
                          scope.row[item.name + '_use_rate'] * 100 > 100
                            ? 100
                            : scope.row[item.name + '_use_rate'] * 100
                        "
                        color="#67C23A"/>
                    </el-col>
                    <el-col :span="11" align="right">
                      <span>{{ (scope.row[item.name + "_use_rate"] * 100).toFixed(1) }} %
                      </span>
                    </el-col>
                  </el-row>
                  <div v-if="scope.row.channel_type==2" class="flex_between_center">
                    <span>已审批</span>
                    <span>
                      <span>
                        <span style="margin-left:16px">
                          {{ number_format(scope.row[item.name + "_cost"], 0) }}
                        </span>
                      </span>
                    </span>
                  </div>
                  <el-row v-if="scope.row.channel_type==2" class="flex_between_center">
                    <el-col :span="13">
                      <el-progress
                        :show-text="false"
                        :percentage="
                          scope.row[item.name + '_publish_use_rate'] * 100 > 100
                            ? 100
                            : scope.row[item.name + '_publish_use_rate'] * 100
                        "
                        color="#67C23A"/>
                    </el-col>
                    <el-col :span="11" align="right">
                      <span>{{ ( scope.row[item.name + "_publish_use_rate"] * 100 ).toFixed(1) }} %
                      </span>
                    </el-col>
                  </el-row>
                  <div class="flex_between_center">
                    <span v-if="BudgetType==='outside'">已发布</span>
                    <span v-if="BudgetType==='inside'">已投放</span>
                    <span>
                      <span>
                        <span v-if="scope.row.channel_type==2" style="margin-left:16px">
                          {{ number_format( scope.row[item.name + "_publish_cost"], 0 ) }}
                        </span>
                        <span v-else style="margin-left:16px">
                          {{ number_format( scope.row[item.name + "_cost"], 0 ) }}
                        </span>
                      </span>
                    </span>
                  </div>
                  <div v-if="scope.row.channel_type == 4" class="flex_between_center">
                    <span>抖+</span>
                    <span>
                      <span>
                        <span style="margin-left:16px">
                          {{ number_format(scope.row["dou_cost"], 0) }}
                          <!-- {{ number_format(scope.row[item.name + "dou_cost"], 0) }} -->
                        </span>
                      </span>
                    </span>
                  </div>
                  <div v-if="scope.row.channel_type == 4" class="flex_between_center">
                    <span>其他</span>
                    <span>
                      <span>
                        <span style="margin-left:16px">
                          {{ number_format(scope.row["other_cost"], 0) }}
                          <!-- {{ number_format(scope.row[item.name + "other_cost"], 0) }} -->
                        </span>
                      </span>
                    </span>
                  </div>
                </div>

              </template>
            </el-table-column>
          </template>
        </el-table>
      </div>
    </el-drawer>

    <!-- 站内预算抽屉 -->

    <!-- 导入组件 -->
    <UploadTemplate ref="uploadTemplate" :template-code="type==1?'outside_import':'inside_import'" @submitFile="submitFile" />
    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 调整预算 -->
    <AdjustPromotionBudgets ref="PromotionBudgets" :buget-type="bugetType" :row-data="activeTableRow" :year="listQuery.year" :edit-type="'brandPromotionBudget'" :adjust-type="type" />
  </div>
</template>
<script>
// 接口数据
import {
  QueryeImportBrandbudgetData, // 导入
  ImportInBrandbudgetData, // 导入站内
  QueryeExportBrandbudgetData, // 导出
  QueryeGetBrandOutsideBudgetCosts, // 列表
  // QueryeGetBrandBudgetAdjustInfo, // 弹出框
  QueryeGetBrandAllChannelBudgetCosts, // 抽屉接口
  GetBrandAllInChannelBudgetCosts, // 站内预算
  ExportBrandbudgetData, // 站外想请导出
  ExportBrandbudgetInData // 站内详情导出
} from '@/api/brandTarget/promotionBudgetInterface'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdjustPromotionBudgets from '@/views/brandTarget/components/AdjustBrandBudget' // 弹出组件
import Pagination from '@/components/Pagination'
import Contextmenu from '@/components/Contextmenu'
import UploadTemplate from '@/components/UploadTemplate' // 导入
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves'
import { number_format } from '@/utils/index'
import { GetBaseData } from '@/api/common'
export default {
  name: 'PromotionBudget',
  directives: {
    waves
  },
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch,
    AdjustPromotionBudgets,
    UploadTemplate // 上传文件
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      months: [
        {
          id: 0,
          lable: '截止当月',
          name: 'this_month',
          fixed: 'left'
        },
        {
          id: 1,
          lable: '一月',
          name: 'january'
        },
        {
          id: 2,
          lable: '二月',
          name: 'february'
        },
        {
          id: 3,
          lable: '三月',
          name: 'march'
        },
        {
          id: 4,
          lable: '四月',
          name: 'april'
        },
        {
          id: 5,
          lable: '五月',
          name: 'may'
        },
        {
          id: 6,
          lable: '六月',
          name: 'june'
        },
        {
          id: 7,
          lable: '七月',
          name: 'july'
        },
        {
          id: 8,
          lable: '八月',
          name: 'august'
        },
        {
          id: 9,
          lable: '九月',
          name: 'september'
        },
        {
          id: 10,
          lable: '十月',
          name: 'october'
        },
        {
          id: 11,
          lable: '十一月',
          name: 'november'
        },
        {
          id: 12,
          lable: '十二月',
          name: 'december'
        },
        {
          id: 13,
          lable: '全年',
          name: 'this_year',
          fixed: 'left'
        }
      ],
      // 站外预算
      drawer: false,
      drawerListlodaing: true,
      drawerTitle: '',
      Insidevisible: false,
      BudgetType: 'outside', // 站外 outside  站内inside
      tableKey: 0,
      total: 1,
      tableKeys: 1,
      activeTableRow: {},
      listLoading: true, // 加载loading
      list: [], // 列表数据
      listQuery: {
        year: new Date().getFullYear() + '',
        page_size: 50,
        page_no: 1,
        compare_status: 0
      },
      drawerList: [], // 抽屉列表
      options: [],
      bugetType: 'create',
      rowData: '',
      loading: true,
      getYear: '', // 年份
      currentMonth: new Date().getMonth() + 1, // 当前月
      type: 1, // 1:站外 2：站内
      baseInfoData: {}
    }
  },
  created() {
    // 获取信息
    this.sortMonth()
    this.getInfo()
    this.getList()
  },
  methods: {
    number_format,
    checkPermissionByMeta,
    handleImportOpen(type) {
      this.type = type
      this.$refs.uploadTemplate.handleOpen()
    },
    // 抽屉
    channelBudget(row) {
      this.BudgetType = 'outside'
      this.drawer = true
      var drawerParameters = {
        // 获取当前行参数
        year: row.budget_year,
        brand_code: row.brand_code
      }
      this.getdrawerList(drawerParameters, row)
    },
    channelBudgetInside(row) {
      this.BudgetType = 'inside'
      this.drawer = true
      var drawerParameters = {
        // 获取当前行参数
        year: row.budget_year,
        brand_code: row.brand_code
      }
      this.getdrawerListInside(drawerParameters, row)
    },
    // 导出站内外详情
    handleExportDetil() {
      this.BudgetType === 'outside' && this.ExportBrandbudgetData()
      this.BudgetType === 'inside' && this.ExportBrandbudgetInData()
    },
    // 导出站外想请
    ExportBrandbudgetData() {
      // this.listQuery.is_out_export = 1
      const params = {
        year: this.listQuery.year,
        brand_codes: this.activeTableRow.brand_code,
        is_out_export: 1
      }
      ExportBrandbudgetData(params).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    ExportBrandbudgetInData() {
      // this.listQuery.is_out_export = 1
      const params = {
        year: this.listQuery.year,
        brand_codes: this.activeTableRow.brand_code
      }
      ExportBrandbudgetInData(params).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取季度月份 Current month
    sortMonth() {
      const monthList = [...this.months]
      const reverseMonthList = []
      const positiveMonthList = []
      const yearList = []
      monthList.forEach(item => {
        if (item.id > 0 && item.id < 13) {
          if (item.id <= this.currentMonth) {
            reverseMonthList.push(item)
          } else {
            positiveMonthList.push(item)
          }
        } else {
          yearList.push(item)
        }
      })
      this.months = [...reverseMonthList.reverse(), ...positiveMonthList, ...yearList]
    },
    getInfo() {
      GetBaseData({
        codetypes: 'brand_budget_order_by,brand_budget_tips'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfoData = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 主列表数据
    getList(csn) {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      this.listQuery['brand_codes'] &&
        (listQuery['brand_codes'] = this.listQuery['brand_codes'].join(','))
      QueryeGetBrandOutsideBudgetCosts(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 弹框
    handleEdit(row, type) {
      // this.listLoading = true;
      this.bugetType = 'create'
      this.type = type
      this.$refs.PromotionBudgets.handleVisible()
    },
    // 抽屉数据
    async getdrawerList(drawerParameters, row) {
      QueryeGetBrandAllChannelBudgetCosts(drawerParameters).then(res => {
        this.drawerListlodaing = false
        if (res.data.res_status_code == 0) {
          this.drawerList = res.data.res_content
          this.drawerTitle = row.brand_name
          this.totalss = res.data.res_content
          if (this.$refs.tabless) {
            this.$refs.tabless.doLayout()
            this.$refs.tabless.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 站内详情

    async getdrawerListInside(drawerParameters, row) {
      GetBrandAllInChannelBudgetCosts(drawerParameters).then(res => {
        this.drawerListlodaing = false
        if (res.data.res_status_code === '0') {
          this.drawerList = res.data.res_content
          this.drawerTitle = row.brand_name
          this.totalss = res.data.res_content
          if (this.$refs.tabless) {
            this.$refs.tabless.doLayout()
            this.$refs.tabless.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 搜索
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    // 搜索按钮
    handleFilter() {
      this.listLoading = true
      this.listQuery.page_no = 1
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleExport() {
      // 导出
      QueryeExportBrandbudgetData({
        ...this.listQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 刷新列表
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 导入确认
    submitFile(file_path) {
      if (this.type == 1) {
        QueryeImportBrandbudgetData({
          filePath: file_path
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$refs.uploadTemplate.handleClose()
            this.handleFilter()
          } else {
            this.$refs.uploadTemplate.handleChangeSubmitLoading()
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: '5000'
            })
          }
        })
      } else if (this.type == 2) {
        ImportInBrandbudgetData({
          filePath: file_path
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$refs.uploadTemplate.handleClose()
            this.handleFilter()
          } else {
            this.$refs.uploadTemplate.handleChangeSubmitLoading()
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: '5000'
            })
          }
        })
      }
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    }
  }
}
</script>
<style lang="scss" scoped>
.ph-gnl {
  width: 100%;
  height: 50px;
  line-height: 50px;
}
.sales-target {
  margin-top: 10px;
  margin-bottom: 5px;
}
.offset-bugget {
  margin-top: 10px;
  margin-bottom: 5px;
}
/deep/.el-drawer__header > :first-child {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  font-weight: bold;
  color: black;
}
.budget-yellow {
  color: #e6a23c;
}
/deep/ .el-drawer__header{
  margin-bottom: 10px;
}
.gray {
  color: #8f8f8f
}
</style>
