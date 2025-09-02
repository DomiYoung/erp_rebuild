<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.is_payed" class="filter-item" style="width: 120px;" filterable placeholder="状态" @change="handleFilter">
            <el-option v-for="item in is_payed" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-date-picker v-trim v-model="listQuery.time3" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="建单日期" end-placeholder="建单日期" @change="handleFilter"/>
          <el-input v-trim v-model="listQuery.lading_bill_no" placeholder="运单提单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter"/>
          <el-input v-trim v-model="listQuery.purchase_no" placeholder="关联单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter"/>
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddFee">新建采购费用</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddSaleFee">新建销售费用</el-button>
          <el-button :disabled="multilpeSelection.length?false:true" type="primary" icon="el-icon-plus" class="filter-item" @click="handleAdd">新建付款申请单

          </el-button>
          <el-popover placement="top" width="300" trigger="click">
            <div class="flex_start_center">
              <el-date-picker v-trim v-model="month" value-format="yyyy-MM" type="month" placeholder="选择月"/>
              <el-button type="primary" size="mini" @click="handleDownload">导出</el-button>
            </div>
            <el-button v-waves slot="reference" class="filter-item" type="primary" icon="el-icon-download">在途物资导出</el-button>
          </el-popover>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="费用类型" prop="lading_fee_type">
                  <el-select v-trim v-model="listQuery.lading_fee_type" class="w100" clearable filterable placeholder="费用类型" @change="handleFilter">
                    <el-option v-for="item in lading_fee_type" :key="item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="出发地" prop="start_place">
                  <el-select v-trim v-model="listQuery.start_place" class="w100" clearable filterable placeholder="出发地" @change="handleFilter">
                    <el-option v-for="item in start_place" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="费用供应商" prop="logistics_company_cust_id">
                  <SupplierTemplate :logistics-id-prop.sync="listQuery.logistics_company_cust_id" :ten-data-flag="false" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="目的地" prop="arrival_place">
                  <el-select v-trim v-model="listQuery.arrival_place" class="w100" clearable filterable placeholder="目的地" @change="handleFilter">
                    <el-option v-for="item in arrival_place" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="承运商" prop="delivery_company">
                  <el-select v-trim v-model="listQuery.delivery_company" class="w100" clearable filterable placeholder="承运商" @change="handleFilter">
                    <el-option v-for="item in delivery_company" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="收货单号" prop="receiving_number">
                  <el-input v-trim v-model="listQuery.receiving_number" placeholder="收货单号" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>

            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable filterable placeholder="币种" @change="handleFilter">
                    <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="出发日期" prop="time1">
                  <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @change="handleFilter"/>
                </el-form-item>
              </el-col>

            </el-row>
            <el-row>

              <el-col :span="12">
                <el-form-item label="费用建单员" prop="create_user_id">
                  <el-select v-trim v-model="listQuery.create_user_id" class="w100" clearable filterable placeholder="建单员" @change="handleFilter">
                    <el-option v-for="item in userList" :key="item.create_user_id" :label="item.create_user_name" :value="item.create_user_id"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="到达日期" prop="time2">
                  <el-date-picker v-trim v-model="listQuery.time2" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @change="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="费用单备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="费用单备注" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="应付月份" prop="time4">
                  <el-date-picker v-trim v-model="listQuery.time4" type="monthrange" align="right" style="width: 330px;vertical-align: middle;" range-separator="——" start-placeholder="开始月份" end-placeholder="结束月份" value-format="yyyy-MM" @change="handleFilter"/>
                </el-form-item>
              </el-col>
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
      :height="tableHeight"
      class="tableStyle2"
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="35"/>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='lading_fee_name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div class="feeDiv">
              <span :style="{...feeSpan,'backgroundColor':colors[scope.row.lading_fee_type],'padding':'0px 10px'}" class="feeSpan">{{ scope.row.lading_fee_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='logistics_company'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div style="line-height:16px;">{{ scope.row.logistics_company }}</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='is_payed'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.is_payed=='A'" type="warning">支付审核中</el-tag>
            <el-tag v-if="scope.row.is_payed=='N'" type="primary">未申请</el-tag>
            <el-tag v-if="scope.row.is_payed=='P'" type="primary">部分完成</el-tag>
            <el-tag v-if="scope.row.is_payed=='Y'" type="primary">已完成</el-tag>
            <el-tag v-if="scope.row.is_payed=='R'" type="danger">已拒绝</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='related_purchase_no'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-popover :width="scope.row.related_purchase_no.split(';').length>4?'270':'135'" placement="left" trigger="hover">

              <el-row :gutter="8">
                <el-col v-for="(item,index) in scope.row.related_purchase_no.split(';')" :key="index" :span="scope.row.related_purchase_no.split(';').length>4?12:24">{{ item }}</el-col>
              </el-row>
              <span v-show="scope.row.related_purchase_no&&scope.row.related_purchase_no.split(';').length>1" slot="reference" class="primarycolor cp"> ({{ scope.row.related_purchase_no.split(';').length }}){{ scope.row.related_purchase_no.split(';')[0] }}</span>
            </el-popover>
            <span v-show="scope.row.related_purchase_no&&scope.row.related_purchase_no.split(';').length==1" class="primarycolor cp">{{ scope.row.related_purchase_no.split(';')[0] }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='rate_total_trans_fee'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.rate_total_trans_fee) }}</span>
            <span class="grayGreen">{{ scope.row.currency_code }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='actual_total_trans_fee'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.actual_total_trans_fee) }}</span>
            <span class="grayGreen">{{ scope.row.currency_code }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='actual_total_trans_fee_rmb'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.actual_total_trans_fee_rmb) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='unpaid_amount'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.unpaid_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='create_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='start_place'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div class="startPlace" style="line-height: 18px;">
              <div>
                <span class="startDate">{{ scope.row.start_date }}</span><br/>
                <span class="startP">{{ scope.row.start_place }}</span>
              </div>
            </div>
            <!-- 图标 -->
            <div class="saImg" style="line-height: 18px;">
              <div>
                <div>
                  <el-tag v-if="scope.row.transport_type=='air'" type="primary">空运</el-tag>
                  <el-tag v-if="scope.row.transport_type=='ship'" type="primary">海运</el-tag>
                  <el-tag v-if="scope.row.transport_type=='land'" type="primary">快递</el-tag>
                  <div v-if="scope.row.start_place&&scope.row.arrival_place">
                    -------
                  </div>
                </div>

              </div>
            </div>
            <div class="endPlace" style="line-height: 18px;">
              <div>
                <span class="startDate">{{ scope.row.arrival_date }}</span><br/>
                <span class="startP">{{ scope.row.arrival_place }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.is_payed=='Y'&&activeTableRow.is_payed=='A'?true:false" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改费用单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleView(activeTableRow)">
          <span>查看费用单</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.is_payed=='N'?false:true" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
    <!-- 付款申请 -->
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" :before-close="handleBeforeClose1" title="创建付款申请单" top="2vh" width="1300px">
      <PaymentRequest ref="paymentRequest" :is-show="dialogFormVisible" :payment-list="multilpeSelection" operation-type="edit" @changeFlag="changeFlag" @closeDialog="closeDialog"/>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 修改和查看采购费用单 -->
    <Recombination
      ref="Recombination"
      :icon-flag="titleId === 3"
      :type="'lading_bill_tbl'"
      :id="detailId"
      :btn-prev="btnPrev"
      :btn-next="btnNext"
      :is-show-log="true"
      :title="titleName"
      top="2vh"
      width="1300"
      @handleArrowUp="handleArrowUp"
      @handleArrowDown="handleArrowDown"
      @handleArrowReresh="handleArrowReresh"
      @handleBeforeClose="handleBeforeClose">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <CreatePurchaseExpense :obj-data="objData" :fee-diff="feeDiff" :flag="titleId" @handleCloseThat="handleCloseThat" @handleGoEdit="handleGoEdit" @handleDeleteAll="handleDeleteAll" @handleUseList="handleUseList"/>
        </transition>
      </div>
    </Recombination>
    <!-- 费用单申请 -->
    <UnapportionedList v-if="isunapportionedListShow" ref="unapportionedList" :height="height" @handleUseList="handleUseList" />
    <!-- 创建销售费用单 用feeDiff:1代表采购费用单 2代表销售费用单 -->
    <el-dialog :visible.sync="dialogFormVisibleCreate" :append-to-body="true" :close-on-click-modal="false" class="unapportion_dialog" title="创建费用单" top="2vh" width="1300px">
      <CreatePurchaseExpense ref="CreatePurchaseExpenseFee" :flag="1" :fee-diff="2" @handleAddCencel="handleAddCencel"/>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetCreateNameList,
  GetLadingBillList,
  GetLadingBillById,
  DeleteLadingBillCost,
  ExportPurchaseOrderOnRouteMaterialsList
} from '@/api/stockcontrol'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import SupplierTemplate from './components/SupplierTemplate'
import PaymentRequest from './components/PaymentRequest'
import Recombination from '@/components/Recombination'
import CreatePurchaseExpense from './components/CreatePurchaseExpense'
import UnapportionedList from './components/UnapportionedList'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ExpensesList',
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    AdvancedSearch,
    SupplierTemplate,
    PaymentRequest,
    Recombination,
    CreatePurchaseExpense,
    UnapportionedList
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      feeDiff: null, // 区分采购费用
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        is_payed: '0',
        lading_fee_type: '',
        create_user_id: '',
        remark: '',
        receiving_number: ''
      }, // 搜索条件
      colors: [
        '#d08651',
        '#bc5d9d',
        '#6157c1',
        '#7691c9',
        '#a2cbcb',
        '#7e59b9',
        '#cc6666'
      ],
      feeSpan: {
        color: '#fff',
        display: 'inline-block',
        height: '20px',
        lineHeight: '20px',
        background: '#ccc',
        borderRadius: '100px'
      },
      list: [],
      activeTableRow: {},
      field_conf: {},
      userList: [],
      advancedSearchQuery: {},
      delivery_company: [],
      is_payed: [
        { label: '全部订单', value: '0' },
        { label: '未申请', value: 'N' },
        { label: '支付审核中', value: 'A' },
        { label: '部分完成', value: 'P' },
        { label: '已完成', value: 'Y' },
        { label: '全部未完成', value: '1' }
      ],
      lading_fee_type: [
        { label: '全部', value: '' },
        { label: '国际运费', value: 0 },
        { label: '国内运费', value: 1 },
        { label: '国际其他费', value: 2 },
        { label: '国内报关费', value: 3 },
        { label: '国内其他费', value: 4 },
        { label: '关税', value: 5 },
        { label: '国内快递费', value: 6 }
      ],
      start_place: [],
      arrival_place: [],
      currencyList: [],
      multilpeSelection: [],
      dialogFormVisible: false,
      isunapportionedListShow: false,
      objData: {}, // 传入子组件
      titleName: '', // 修改和查看模态框名称\
      titleId: null, // 区分修改和查看
      btnPrev: false,
      btnNext: false,
      detailId: null, // 记录查看时更改的id
      Flag: false,
      dialogFormVisibleCreate: false, // 新建销售费用单
      month: ''
    }
  },
  watch: {
    'listQuery.logistics_company_cust_id': {
      handler: function(newValue, oldValue) {
        if (newValue) { this.handleFilter() }
      },
      deep: true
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
    // 获取列表
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.start_date_start = this.listQuery.time1[0]
        listQuery.start_date_end = this.listQuery.time1[1]
      } else {
        listQuery.start_date_start = ''
        listQuery.start_date_end = ''
      }
      if (this.listQuery.time2 && this.listQuery.time2.length > 0) {
        listQuery.arrival_date_start = this.listQuery.time2[0]
        listQuery.arrival_date_end = this.listQuery.time2[1]
      } else {
        listQuery.arrival_date_start = ''
        listQuery.arrival_date_end = ''
      }
      if (this.listQuery.time3 && this.listQuery.time3.length > 0) {
        listQuery.create_time_start = this.listQuery.time3[0]
        listQuery.create_time_end = this.listQuery.time3[1]
      } else {
        listQuery.create_time_start = ''
        listQuery.create_time_end = ''
      }
      if (this.listQuery.time4 && this.listQuery.time4.length > 0) {
        listQuery.payable_month_start = this.listQuery.time4[0]
        listQuery.payable_month_end = this.listQuery.time4[1]
      } else {
        listQuery.payable_month_start = ''
        listQuery.payable_month_end = ''
      }
      if (listQuery.create_user_id == '') {
        listQuery.create_user_id = 0
      }
      GetLadingBillList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'carrier' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.delivery_company = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      GetCreateNameList().then(response => {
        if (response.data.res_status_code == 0) {
          this.userList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataByCodetype({ codetype: 'place_departure' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.start_place = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'destination' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.arrival_place = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'currency' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.currencyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 多选
    handleSelectionChange(val) {
      this.multilpeSelection = val
      // if (val.length) {
      //   val.forEach(row => {
      //     if (this.$refs.table) this.$refs.table.toggleRowSelection(row, true);
      //   });
      // } else {
      //   if (this.$refs.table) this.$refs.table.clearSelection();
      // }
    },
    // 新建取消按钮
    handleAddCencel(val1, val2) {
      this.dialogFormVisibleCreate = val1
      if (val2) {
        this.getList()
      }
    },
    //! 创建销售费用单
    handleAddSaleFee() {
      this.dialogFormVisibleCreate = true
      this.$nextTick(() => {
        this.$refs.CreatePurchaseExpenseFee.handleFeeDele()
      })
    },
    //  新建付款申请单 只有同样供应商和币种且实际金额不为0且有客商id才能打开弹窗
    handleAdd() {
      let isCanOpen = true
      for (var i = 0; i < this.multilpeSelection.length; i++) {
        if (this.multilpeSelection[i].actual_total_trans_fee == 0) {
          isCanOpen = false
          return this.$message({
            type: 'error',
            message: '实际金额不能为0'
          })
        } else {
          if (this.multilpeSelection[i].biz_customer_id == 0) {
            isCanOpen = false
            return this.$message({
              type: 'error',
              message: '没有匹配到财务客商'
            })
          } else {
            if (
              this.multilpeSelection[i].is_payed == 'A' ||
              this.multilpeSelection[i].is_payed == 'Y'
            ) {
              isCanOpen = false
              return this.$message({
                type: 'error',
                message: '存在采购费用单已申请付款，不能重复申请'
              })
            }
          }
        }
        if (i + 1 < this.multilpeSelection.length) {
          if (
            this.multilpeSelection[i].logistics_company !==
            this.multilpeSelection[i + 1].logistics_company
          ) {
            isCanOpen = false
            return this.$message({
              type: 'error',
              message: '供应商必须一致'
            })
          } else if (
            this.multilpeSelection[i].currency_code !==
            this.multilpeSelection[i + 1].currency_code
          ) {
            isCanOpen = false
            return this.$message({
              type: 'error',
              message: '币种必须一致'
            })
          }
        }
      }
      if (isCanOpen) {
        this.dialogFormVisible = true
        this.$nextTick(() => {
          this.$refs.paymentRequest.handleClearCheck()
        })
      }
    },
    //! 修改采购费用单
    handleEdit(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.titleName = '修改费用单'
      this.titleId = 2
      // order_type等于1 代表采购，2代表销售
      if (row.order_type == 'JY') {
        this.feeDiff = 2
      } else {
        this.feeDiff = 1
      }
      this.getDetail(row.id, 0)
      this.detailId = row.id
    },
    //! 查看采购费用单
    handleView(row) {
      this.$refs.Recombination.handleOpenDialog()
      this.titleName = '查看费用单'
      this.titleId = 3
      if (row.order_type == 'JY') {
        this.feeDiff = 2
      } else {
        this.feeDiff = 1
      }
      this.getDetail(row.id, 0)
      this.detailId = row.id
    },
    // 查看详情时去修改
    handleGoEdit(val) {
      this.titleId = val
      this.titleName = '修改费用单'
      this.getDetail(this.detailId, 0)
    },
    // 取消按钮关闭模态框
    handleCloseThat(val) {
      this.$refs.Recombination.handleClose()
      if (val) {
        this.getList()
      }
    },
    // 上一条数据
    handleArrowUp() {
      this.getDetail(this.detailId, -1)
    },
    // 下一条数据
    handleArrowDown() {
      this.getDetail(this.detailId, 1)
    },
    // 刷新
    handleArrowReresh() {
      this.getDetail(this.detailId, 0)
    },
    // 关闭
    handleBeforeClose() {},
    closeDialog() {
      this.dialogFormVisible = false
      this.getList()
    },
    // 关闭
    handleBeforeClose1() {
      if (this.Flag) {
        this.$confirm('此页面已做修改，还未提交, 确认离开?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '我再想想',
          type: 'warning'
        })
          .then(() => {
            this.dialogFormVisible = false
          })
          .catch(() => {})
      } else {
        this.dialogFormVisible = false
      }
    },
    handleDelete() {
      this.$confirm('是否删除当前数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteLadingBillCost({ id: this.activeTableRow.id }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功!'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    changeFlag(i) {
      this.Flag = i
    },
    // 删除当前数据的接口
    handleDeleteAll(id) {
      this.$confirm('是否删除当前数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteLadingBillCost({ id }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功!'
              })
              this.$refs.Recombination.handleClose()
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    // 请求详情
    getDetail(id, offset) {
      const loading = this.$loading({
        lock: true,
        text: '加载中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      GetLadingBillById({
        id,
        offset
      }).then(res => {
        loading.close()
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          this.objData = data // 传入子组件
          this.btnNext = data.next
          this.btnPrev = data.prev
          this.detailId = data.lading_bill.id
          // 详情order_type
          if (data.order_type == 'JY') {
            this.feeDiff = 2
          } else {
            this.feeDiff = 1
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 导出
    handleDownload() {
      if (this.month) {
        ExportPurchaseOrderOnRouteMaterialsList({
          month: this.month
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
      } else {
        this.$message({
          type: 'error',
          message: '月份不能为空'
        })
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    // getRowKeys(row) {
    //   return row.id;
    // },
    handleAddFee() {
      this.isunapportionedListShow = true
      this.$nextTick(() => {
        this.$refs['unapportionedList'].handleOpenDialog()
      })
    },
    handleCloseunapportioned() {
      this.isunapportionedListShow = false
    },
    handleUseList() {
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'time1', [])
      this.$set(this.listQuery, 'time2', [])
      this.$set(this.listQuery, 'time4', [])
      this.handleFilter()
    },
    parseTime,
    amountFormat
  }
}
// {"search":[{"type":"datepicker","placeholder":"建单日期","model":"create_time_start","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"运单号/采购单号/供应商/建单员","model":"pub_no"},{"type":"input","placeholder":"采购费用单号","model":"lading_bill_no"},{"type":"input","placeholder":"采购单号","model":"purchase_no"},{"type":"datepicker","placeholder":"应付月份","model":"payable_month_start"},{"type":"select","placeholder":"建单员","model":"create_user_id","data":"userList","func":"getUserList","label":"name","value":"value"},{"type":"input","placeholder":"费用单备注","model":"remark"}],"button":{"add":false,"delete":false,"edit":false},"table":[{"label":" 运费单号","prop":"lading_bill_no","type":"text","content":"lading_bill_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"供应商简称","prop":"logistics_company","type":"text","content":"logistics_company","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"费用类型","prop":"lading_fee_type","type":"tag","content":"lading_fee_type","is_edit":false,"enum":[{"status_code":"0","status":"国际运费","type":"primary"},{"type":"success","status_code":"1","status":"国内运费"},{"type":"primary","status_code":"2","status":"国际其他费"},{"type":"success","status_code":"3","status":"国内报关费"},{"type":"success","status_code":"4","status":"国内其他费"},{"type":"primary","status_code":"5","status":"关税"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"相关采购单号","prop":"related_purchase_no","type":"text","content":"related_purchase_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"预估金额","prop":"rate_total_trans_fee","type":"text","content":"rate_total_trans_fee","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"实际金额","prop":"actual_total_trans_fee","type":"text","content":"actual_total_trans_fee","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"运费占比","prop":"transport_rate","type":"text","content":"transport_rate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"汇率","prop":"currency_rate","type":"text","content":"currency_rate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"实际金额（￥）","prop":"actual_total_trans_fee_rmb","type":"text","content":"actual_total_trans_fee_rmb","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"未支付金额","prop":"","type":"","content":"","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"支付状态","prop":"is_payed","type":"tag","content":"is_payed","is_edit":false,"enum":[{"status_code":"A","status":"支付审核中","type":"warning"},{"type":"primary","status_code":"N","status":"未申请"},{"type":"primary","status_code":"P","status":"部分完成"},{"type":"primary","status_code":"Y","status":"已完成"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"未开票金额","prop":"","type":"text","content":"","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"应付月份","prop":"payable_month","type":"text","content":"payable_month","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"出发地->目的地","prop":"start_place","type":"text","content":"start_place","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"建单员","prop":"create_user_name","type":"text","content":"create_user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"建单日期","prop":"create_time","type":"time","content":"create_time","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[],"name":"expensesList","file":"stockcontrol","pagesize":"50","port":"GetLadingBillList","saveport":"","deleteport":"","iscontextmenu":true,"isCustomize":true}
</script>
<style scoped>
.startPlace,
.saImg,
.endPlace {
  display: inline-block;
  vertical-align: bottom;
}
.saImg {
  font-size: 16px;
  font-weight: normal;
}
.startPlace div {
  text-align: right;
}
.endPlace div {
  text-align: left;
}
.startDate {
  font-weight: 700;
  font-size: 12px;
}
.startP {
  font-size: 12px;
}
.selectFee1 >>> .el-input__inner {
  color: #fff;
  background: #d08651;
}
.selectFee2 >>> .el-input__inner {
  color: #fff;
  background: #bc5d9d;
}
.selectFee3 >>> .el-input__inner {
  color: #fff;
  background: #6157c1;
}
.selectFee4 >>> .el-input__inner {
  color: #fff;
  background: #7691c9;
}
.selectFee5 >>> .el-input__inner {
  color: #fff;
  background: #a2cbcb;
}
.selectFee6 >>> .el-input__inner {
  color: #fff;
  background: #7e59b9;
}
.selectFee6 >>> .el-input__inner {
  color: #fff;
  background: #cc6666;
}
.feeSpan {
  padding: 0 10px;
}
</style>

