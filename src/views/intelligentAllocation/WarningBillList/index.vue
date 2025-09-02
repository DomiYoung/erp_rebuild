<!-- 预警单 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="true"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.stockin_warehouse_no"
            class="filter-item "
            style="width: 96px;"
            filterable
            clearable
            placeholder="调入仓库"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in stockinWarehouseList"
              :key="item.big_warehouse_no"
              :label="item.warehouse_name"
              :value="item.big_warehouse_no"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.stockout_warehouse_no"
            class="filter-item "
            style="width: 96px;  "
            filterable
            clearable
            placeholder="调出仓库"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in stockoutWarehouseList"
              :key="item.big_warehouse_no"
              :label="item.warehouse_name"
              :value="item.big_warehouse_no"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.myclass_name"
            class="filter-item "
            style="width:162px; "
            filterable
            multiple
            collapse-tags
            clearable
            placeholder="分类"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in classNameList"
              :key="item.value"
              :label="item.name"
              :value="item.name"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.mybrand_name"
            :loading="selectLoading"
            :remote-method="handleRemoteMethod"
            class="filter-item "
            style="width: 200px"
            remote
            filterable
            multiple
            collapse-tags
            clearable
            placeholder="品牌"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in brandLsit"
              :key="item.brand_code"
              :label="item.brand_name"
              :value="item.brand_code"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.dept_id"
            class="filter-item "
            style="width: px; margin-right: 10px; "
            filterable
            clearable
            placeholder="所属部门"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in department"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <!-- <el-select
            v-trim v-model="listQuery.brand_type"
            class="filter-item "
            style="width: 100px;"
            @keyup.enter.native="handleFilter"
            filterable
            placeholder="是否总代"
          >
            <el-option
              v-for="item in isbrandList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select> -->

          <el-select
            v-trim
            v-model="listQuery.label"
            class="filter-item "
            style="width: 100px;"
            filterable
            placeholder="状态"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in statusList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.goods_no"
            placeholder="货品编码"
            clearable
            filterable
            class="filter-item"
            style="width: 100px;  "
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton">
          <el-button
            icon="el-icon-search"
            type="primary"
            class="filter-item"
            @click="handleFilter"
          />
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-download"
            @click="handleDownload"
          >导出</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection.length == 0 || status !== 'initialize'"
            class="filter-item"
            type="primary"
            @click="handleBatchConfirm('pending', '批量确认')"
          >批量确认</el-button
          >
          <el-button
            v-waves
            :disabled="
              multipleSelection.length == 0 ||
                (status !== 'initialize' && status !== 'skipped')
            "
            class="filter-item"
            type="primary"
            @click="handleBatchSubmit('purchase', '批量采购')"
          >批量采购</el-button
          >
          <el-button
            v-waves
            :disabled="
              multipleSelection.length == 0 ||
                (status !== 'initialize' && status !== 'purchase')
            "
            class="filter-item"
            type="primary"
            @click="handleBatchSubmit('skipped', '批量不处理')"
          >批量不处理</el-button
          >
          <el-button
            v-waves
            :disabled="
              multipleSelection.length == 0 ||
                (status !== 'purchase' &&
                status !== 'skipped' &&
                status !== 'pending')
            "
            class="filter-item"
            type="primary"
            @click="handleBatchConfirm('committed', '批量提交')"
          >批量提交</el-button
          >
          <el-button
            v-waves
            :disabled="
              multipleSelection.length == 0 ||
                (status !== 'purchase' &&
                status !== 'skipped' &&
                status !== 'pending')
            "
            class="filter-item"
            type="primary"
            @click="handleBatchSubmit('initialize', '批量撤回')"
          >批量撤回</el-button
          >
        </div>
        <div slot="searchList" class="searchList">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品名称" prop="goods_name">
                  <el-input
                    v-trim
                    v-model="listQuery.goods_name"
                    placeholder="货品名称"
                    clearable
                    filterable
                    class="filter-item"
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12" :push="1">
                是否总代：
                <el-select
                  v-trim
                  v-model="listQuery.brand_type"
                  class="filter-item "
                  style="width: 100px;"
                  filterable
                  placeholder="是否总代"
                  @keyup.enter.native="handleFilter"
                >
                  <el-option
                    v-for="item in isbrandList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item
                  label="调拨数量"
                  prop="goods_count_from"
                  style="display:inline-block;"
                >
                  <el-input
                    v-trim
                    v-model="listQuery.goods_count_from"
                    placeholder="调拨数量"
                    clearable
                    filterable
                    style="width: 100px;"
                    @keyup.enter.native="handleFilter"
                  />
                  <span>（不含）</span>
                  <span>－</span>
                  <el-form-item
                    label=""
                    prop="goods_count_to"
                    style="display:inline-block;"
                  >
                    <el-input
                      v-trim
                      v-model="listQuery.goods_count_to"
                      placeholder="调拨数量"
                      clearable
                      filterable
                      style="width: 100px;"
                      @keyup.enter.native="handleFilter"
                    />
                    <span>（含）</span>
                  </el-form-item>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="可出库数量"
                  prop="avaliable_stock_from"
                  style="display:inline-block;"
                >
                  <el-input
                    v-trim
                    v-model="listQuery.avaliable_stock_from"
                    placeholder="可出库数量"
                    clearable
                    filterable
                    style="width: 100px;"
                    @keyup.enter.native="handleFilter"
                  />
                  <span>（不含）</span>
                  <span>－</span>
                  <el-form-item
                    label=""
                    prop="avaliable_stock_to"
                    style="display:inline-block;"
                  >
                    <el-input
                      v-trim
                      v-model="listQuery.avaliable_stock_to"
                      placeholder="可出库数量"
                      clearable
                      filterable
                      style="width: 100px;"
                      @keyup.enter.native="handleFilter"
                    /><span>（含）</span>
                  </el-form-item>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-form-item label="创建日期" prop="create_date">
                <el-date-picker
                  v-trim
                  v-model="listQuery.create_date"
                  style="width: 100%"
                  type="daterange"
                  value-format="yyyy-MM-dd"
                  range-separator="——"
                  placeholder="选择创建日期"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期 "
                  @keyup.enter.native="handleFilter"
                />
              </el-form-item>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height - 50"
      :cell-class-name="addclass"
      :header-cell-class-name="addclass"
      class="tableStyle2"
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @cell-dblclick="celledit"
      @select="handleSelection"
      @select-all="handleSelectionChangeAll"
    >
      <el-table-column type="selection" width="45"/>
      <template v-for="(item, index) in field_conf.field_list">

        <el-table-column
          v-if="item.field_code == 'label_name'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <tag
              :scene="formatStatusStyle(scope.row[item.field_code])"
              size="mini"
            >{{ scope.row[item.field_code] }}</tag
            >
          </template>
        </el-table-column>
        <!-- 货品编码 -->
        <el-table-column
          v-else-if="item.field_code == 'oak_goods_no'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
        >
          <template slot-scope="scope">
            <div class="flex">
              <span>{{ scope.row.wdt_spec_no }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- 货品名称 -->
        <el-table-column
          v-else-if="item.field_code == 'goods_name'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
        >
          <template slot-scope="scope">
            <div class="flex">
              <div v-if="scope.row.cg_flag === 1" >
                <i class="el-icon-warning-outline pointer iconclass" @click="handleToBePurchased(scope.row)"></i>
              </div>
              <span>{{ scope.row.goods_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code == 'goods_count'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          width="90px"
        >
          <template slot-scope="scope">
            <!-- :max="scope.row.avaliable_stock" -->
            <el-input-number
              v-trim
              v-if="
                scope.row[scope.column.property].edit &&
                  scope.row.label === 'initialize'
              "
              :ref="item.field_code"
              :controls="false"
              :min="0"
              :precision="0"
              v-model="scope.row[scope.column.property].value"
              style="width: 100%"
              @blur="
                handleBlur(
                  scope.row,
                  scope.row[scope.column.property].value,
                  item.field_code
                )
              "
            />
            <span v-else-if="scope.row.quantity_flag" style="color:#DB077A;">{{
              scope.row[scope.column.property].value
            }}</span>
            <span v-else>{{ scope.row[scope.column.property].value }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code == 'stockin_seven_sales'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span
              v-if="scope.row.stockin_sales_flag"
              style="color: #67C23A;font-weight: 700;"
            >{{ scope.row[item.field_code] }}</span
            >
            <span v-else>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code == 'remainder_stock'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <el-popover :open-delay="500" trigger="hover" placement="left">
              <p style="margin:5px 0;">
                可发库存:{{ scope.row.stockin_avaliable_stock }}
              </p>
              <p style="margin:5px 0;">
                采购在途:{{ scope.row.stockin_purchase_count }}
              </p>
              <p style="margin:5px 0;">
                调拨在途:{{ scope.row.stockin_transfer_count }}
              </p>
              <p style="margin:5px 0;">
                锁定库存:{{ scope.row.pretransfer_count }}
              </p>
              <div slot="reference" class="name-wrapper">
                <span class="primarycolor cp">{{
                  scope.row[item.field_code]
                }}</span>
              </div>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code == 'stockout_seven_sales'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span
              v-if="scope.row.stockout_sales_flag"
              style="color: #67C23A;font-weight: 700;"
            >{{ scope.row[item.field_code] }}</span
            >
            <span v-else>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
      <el-table-column fixed="right" label="操作" min-width="200">
        <template slot-scope="scope">
          <el-button
            v-if="scope.row.label === 'initialize'"
            type="text"
            size="small"
            @click.native.prevent="handleSubmit(scope.row, 'pending', '确认')"
          >
            确认
          </el-button>
          <el-button
            v-if="
              scope.row.label === 'initialize' || scope.row.label === 'skipped'
            "
            type="text"
            size="small"
            @click.native.prevent="handleSubmit(scope.row, 'purchase', '采购')"
          >
            采购
          </el-button>
          <el-button
            v-if="
              scope.row.label === 'purchase' ||
                scope.row.label === 'skipped' ||
                scope.row.label === 'pending'
            "
            type="text"
            size="small"
            @click.native.prevent="handleSubmit(scope.row, 'committed', '提交')"
          >
            提交
          </el-button>
          <el-button
            v-if="
              scope.row.label === 'initialize' || scope.row.label === 'purchase'
            "
            type="text"
            size="small"
            @click.native.prevent="handleSubmit(scope.row, 'skipped', '不处理')"
          >
            不处理
          </el-button>
          <el-button
            v-if="
              scope.row.label === 'purchase' ||
                scope.row.label === 'skipped' ||
                scope.row.label === 'pending'
            "
            type="text"
            size="small"
            @click.native.prevent="
              handleSubmit(scope.row, 'initialize', '不处理')
            "
          >
            撤回
          </el-button>
          <el-button
            v-if="
              scope.row.label === 'cancelled' || scope.row.label === 'committed'
            "
            type="text"
            size="small"
            @click.native.prevent="handleGetRoute(scope.row)"
          >
            查看路由
          </el-button>
          <Log
            :id="scope.row.id"
            title="操作日志"
            show-type="text"
            type="pretransfer_warning_goods_tbl"
          />
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList"></div>
    </Contextmenu>
    <HeaderContextmenu
      ref="headerMenu"
      :method="field_conf.function_method"
      @refresh="getList"
    />
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <!-- 调拨路由 -->
    <el-dialog
      :loading="routelistLoading"
      :visible.sync="dialogRouteVisible"
      :append-to-body="true"
      title="调拨路由"
      width="800px"
    >
      <el-table
        key="2"
        :data="routelist"
        stripe
        border
        fit
        highlight-current-row
        style="width: 100%;"
        height="400"
      >
        <el-table-column label="序号" type="index" prop="id" align="center"/>
        <el-table-column
          label="更新时间"
          width="150"
          align="left"
          prop="update_time"
        >
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.str_event }}</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" align="left" width="80">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_count }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <!-- 采购申请单明细 -->
    <PurchasedDialog ref="PurchasedDialog" :active-row.sync="activeRow"/>
    <AddWarningBillList
      ref="AddWarningBillList"
      :title="title"
      :list="multipleSelection"
      :action-type="actionType"
      @handleGetList="handleGetList"
    />
    <!-- 批量 -->
    <AddWarningBillList
      ref="AddWarningBillList"
      :title="title"
      :list="multipleSelection"
      :action-type="actionType"
      @handleGetList="handleGetList"
    />
  </div>
</template>
<script>
import { GetBrandList, GetBaseDataByCodetype } from '@/api/common'
import {
  GetPreTransferWarningList,
  GetPreTransferWarningBigWarehouseList,
  ExportPreTransferWarning,
  UpdateWarning,
  GetPretransferRouteList,
  UpdateCommittedStatus
} from '@/api/intelligentAllocation/warningBillList'

// import { GetClassNameList } from "@/api/intelligentAllocation/transferWarningList";
import waves from '@/directive/waves' // Waves directive
import { parseTime, deepClone } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Log from '@/components/Log'
import AddWarningBillList from './AddWarningBillList'
import PurchasedDialog from './PurchasedDialog' // 待采购弹框

import _ from 'lodash'
export default {
  name: 'WarningBillList',
  components: {
    Pagination,
    AdvancedSearch,
    Contextmenu,
    HeaderContextmenu,
    Log,
    AddWarningBillList,
    PurchasedDialog
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      routelistLoading: true,
      selectLoading: false,
      dialogRouteVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        dept_id: '',
        create_date: [
          parseTime(Date.now(), '{y}-{m}-{d}'),
          parseTime(Date.now(), '{y}-{m}-{d}')
        ]
      }, // 搜索条件
      list: [],
      routeQuery: {
        page_size: 20,
        page_no: 1,
        order_by: '',
        direction: '',
        id: '',
        goods_count_from: '',
        goods_count_to: '',
        avaliable_stock_from: '',
        avaliable_stock_to: ''
      }, // 搜索条件
      routelist: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      stockinWarehouseList: [],
      stockoutWarehouseList: [],
      classNameList: [],
      brandLsit: [],
      isbrandList: [
        { label: '全部', value: '' },
        { label: '总代', value: 'D' },
        { label: '非总代', value: '2' }
      ],
      statusList: [],
      beforedays: null,
      afterdays: null,
      multipleSelection: [],
      status: -1,
      actionType: '',
      title: '',
      department: [],
      activeRow: {}
    }
  },
  computed: {
    formatStatusStyle(name) {
      return function(name) {
        let scene = ''
        for (let i = 0; i < this.statusList.length; i++) {
          const element = this.statusList[i]
          if (element.name == name) {
            scene = element.memo
          }
        }
        return scene !== '' ? scene : 'primary'
      }
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    /**
     * @description: 点击代采购按钮
     * @return {*}
     */
    handleToBePurchased(activeRow) {
      this.activeRow = deepClone(activeRow)
      console.log(this.activeRow)
      this.$refs.PurchasedDialog && this.$refs.PurchasedDialog.handleOpen()
    },
    initListQuery() {
      if (this.listQuery.create_date) {
        this.listQuery.create_date_from = this.listQuery.create_date[0]
        this.listQuery.create_date_to = this.listQuery.create_date[1]
      } else {
        this.listQuery.create_date_from = ''
        this.listQuery.create_date_to = ''
      }
      if (this.listQuery.mybrand_name) {
        this.listQuery.arr_brand_code = this.listQuery.mybrand_name.join(',')
      } else {
        this.listQuery.arr_brand_code = ''
      }
      if (this.listQuery.myclass_name) {
        this.listQuery.arr_class_name = this.listQuery.myclass_name.join(',')
      } else {
        this.listQuery.arr_class_name = ''
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetPreTransferWarningList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.initListData(this.list)
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          this.multipleSelection = []
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetPreTransferWarningBigWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.stockinWarehouseList = res.data.res_content
          this.stockoutWarehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'pretransfer_goods_group_qhyl' }).then(
        res => {
          if (res.data.res_status_code == 0) {
            this.classNameList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message,
              duration: '5000'
            })
          }
        }
      )
      GetBaseDataByCodetype({ codetype: 'TransferWarningLabel' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content
          this.statusList.unshift({ value: '', name: '全部状态' })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
      //  所属部门
      GetBaseDataByCodetype({ codetype: 'PreTransferWarningDept' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.department = response.data.res_content
            // console.log(this.department[0]);
            // this.department.unshift({ value: "", name: "全部状态" });
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    handleRemoteMethod(query) {
      if (query == '') return
      this.selectLoading = true
      const debounce = _.debounce(() => {
        GetBrandList({ brand_name: query }).then(res => {
          if (res.data.res_status_code == 0) {
            this.selectLoading = false
            this.brandLsit = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message,
              duration: '5000'
            })
          }
        })
      }, 500)
      debounce()
    },
    // 初始化table数据
    initListData(data) {
      data.forEach(row => {
        const goods_count = row.goods_count
        row.goods_count = {
          canEdit: true, // 是否可编辑
          edit: false, // 是否编辑状态
          value: goods_count
        }
      })
    },
    handleSelection(val, row) {
      if (val.length == 0) {
        this.multipleSelection = []
        return
      }
      if (row.label !== val[0].label) {
        this.$refs['table'].toggleRowSelection(row, false)
        return this.$message({
          type: 'error',
          message: '请选择状态一致数据进行批量操作',
          duration: '5000'
        })
      } else {
        this.multipleSelection = val
      }
      if (this.multipleSelection.length > 0) this.status = val[0].label
    },
    handleSelectionChangeAll(val) {
      let isAllTrue = true
      val.forEach(element => {
        if (element.label !== val[0].label) {
          isAllTrue = false
        }
      })
      if (isAllTrue) {
        this.multipleSelection = val
      } else {
        this.multipleSelection = []
        this.$refs['table'].clearSelection()
        return this.$message({
          type: 'error',
          message: '请选择状态一致数据进行批量操作',
          duration: '5000'
        })
      }
      if (this.multipleSelection.length > 0) this.status = val[0].label
    },
    handleSubmit(row, status, tiptool) {
      this.$confirm(`确定${tiptool}吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const goods_count = row.goods_count.value // 预警天数
          const myrow = { ...row }
          myrow.label = status
          myrow.goods_count = goods_count
          if (status === 'committed') {
            UpdateCommittedStatus([myrow]).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else {
            UpdateWarning([myrow]).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 批量采购/不处理/撤回
    handleBatchSubmit(status, tiptool) {
      const list = []
      this.multipleSelection.forEach(item => {
        const myrow = Object.assign({}, item)
        myrow.label = status
        list.push(myrow)
      })
      this.$confirm(`确定${tiptool}吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          if (status === 'committed') {
            UpdateCommittedStatus(list).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else {
            UpdateWarning(list).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        })
        .catch(err => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 批量确认/提交
    handleBatchConfirm(status, title) {
      this.actionType = status
      this.title = title
      this.$refs.AddWarningBillList.handleOpen()
    },
    handleGetList() {
      this.getList()
    },
    handleGetRouteList(row) {
      this.routeQuery.id = row.id
      GetPretransferRouteList(this.routeQuery).then(res => {
        this.routelistLoading = false
        if (res.data.res_status_code == 0) {
          this.routelist = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 查看路由
    handleGetRoute(row) {
      this.dialogRouteVisible = true
      this.routelistLoading = true
      this.handleGetRouteList(row)
    },
    // 双击修改
    celledit(row, column, cell, event) {
      if (row[column.property] && row[column.property].canEdit) {
        row[column.property].edit = true
        this.beforedays = row[column.property].value
        setTimeout(() => {
          if (this.$refs[column.property] instanceof Array) {
            this.$refs[column.property].forEach(item => {
              item.focus()
            })
          } else {
            if (this.$refs[column.property]) { this.$refs[column.property].focus() }
          }
        }, 20)
      }
    },
    handleBlur(row, days, price_type) {
      for (const key in row) {
        row.goods_count.edit = false
      }
      this.afterdays = days
      if (this.beforedays == this.afterdays) return false
      const goods_count = row.goods_count.value // 预警天数
      const myrow = { ...row }
      myrow.goods_count = goods_count
      UpdateWarning([myrow]).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.getList()
        } else {
          this.getList()
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    addclass(row) {
      if (
        row.column.property == 'stockin_warehouse_name' ||
        row.column.property == 'stockout_warehouse_name'
      ) {
        return 'addBorder '
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.create_date) {
        listQuery.create_date_from = this.listQuery.create_date[0]
        listQuery.create_date_to = this.listQuery.create_date[1]
      } else {
        listQuery.create_date_from = ''
        listQuery.create_date_to = ''
      }
      ExportPreTransferWarning({
        ...listQuery
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    renderHeader(h, { column, $index }, index) {
      const fieldCode = column.property
      const label = column.label
      const tip = (content, label) => {
        return (
          <el-tooltip
            class='item'
            effect='dark'
            content={content}
            placement='top-start'
          >
            <span>
              <span>{label}</span>
              <i class='el-icon-info' />
            </span>
          </el-tooltip>
        )
      }
      switch (fieldCode) {
        case 'demand_goods_count':
          return tip('安全库存*储货天数-剩余库存', label)
          break

        case 'remainder_stock':
          return tip('调入仓实际有效库存+预调拨库存+在途库存', label)
          break

        case 'stockin_seven_sales':
          return tip('近7天支付单商品数量', label)
          break

        case 'stockin_fourteen_sales':
          return tip('近14天支付单商品数量', label)
          break

        case 'avaliable_stock':
          return tip('调出仓实际有效库存-调出仓安全库存', label)
          break

        default:
          return <span>{label}</span>
          break
      }
    },
    openMenu(row, column, event) {
      // this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
/deep/.addBorder {
  border-left: 1px solid #c6c7c8;
}
.el-table__row .el-button + .el-button {
  margin: 0;
}
/deep/.Log_text {
  padding: 0 !important;
  margin-left: 35px;
}
.flex{
  display: flex
}
.iconclass{
  color: red;
  font-weight: bold;
  padding-right: 5px;
 }
</style>
