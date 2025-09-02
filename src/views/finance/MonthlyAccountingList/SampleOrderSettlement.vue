<!-- 样品订单结算 -->
<template>
  <div class="sample-order-settlement-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker
            v-trim v-model="listQuery.clearing_month"
            type="month"
            placeholder="账期"
            value-format="yyyy-MM"
            format="yyyy-MM"
            class="filter-item"
            style="width: 200px;"/>
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
          <el-input v-trim v-model="listQuery.trade_no_str" placeholder="旺店通单号" clearable filterable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <span class="filter-item">
            <el-date-picker v-trim v-model="listQuery.daterange" style="width: 250px;" type="daterange" unlink-panels range-separator="-" start-placeholder="下单月份" end-placeholder="结束月份" value-format="yyyy-MM-dd" @keyup.enter.native="handleFilter"/>
          </span>
          <el-select v-trim v-model="listQuery.clearing_status" clearable filterable placeholder="请选择结算状态" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in clearingStatusList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input v-trim v-model="listQuery.trade_memo" placeholder="备注" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable style="width: 150px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button class="filter-item" type="primary" @click="handleSyncData">同步数据</el-button>
          <!-- <el-button class="filter-item" type="primary" @click="handleSetFreight(multipleSelection)" :disabled="multipleSelection.length>0?false:true">设置运费</el-button> -->
          <el-button :disabled="multipleSelection.length>0?false:true" class="filter-item" type="primary" @click="handleSetSettlementShop(multipleSelection)">指定结算店铺</el-button>
          <el-button :disabled="multipleSelection.length>0?false:true" class="filter-item" type="primary" @click="handleNoJoinSetSettlement(multipleSelection)">不参与结算</el-button>
          <!-- <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
          </el-button>-->
          <el-button :loading="downloadLoading" class="filter-item" icon="el-icon-download" type="primary" @click="handleDownload()">导出</el-button>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height-50"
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
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="30"/>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='trade_no'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-link type="primary" @click="handleGetDetail(scope.row)">{{ scope.row[item.field_code] }}</el-link>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='freight_cost'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='goods_cost'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='trade_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='clearing_price'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='trade_time'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='clearing_month'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='clearing_status'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.clearing_status==0">未结算</span>
            <span v-if="scope.row.clearing_status==1">已结算</span>
            <span v-if="scope.row.clearing_status==2">不结算</span>
            <span v-if="scope.row.clearing_status==3">重算</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleSetFreight([activeTableRow])">
          <span>设置运费</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleNoJoinSetSettlement([activeTableRow])">
          <span>不参与结算</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleSetSettlementShop([activeTableRow])">
          <span>指定结算店铺</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleAfreshSetSettlement([activeTableRow])">
          <span>样品冲销</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.clearing_status!==2" size="mini" icon="el-icon-edit-outline" @click.native="handleResetStatus([activeTableRow])">
          <span>重置</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 同步数据 -->
    <el-dialog :visible.sync="dialogSyncDataVisible" :append-to-body="true" title="同步样品单数据" width="500px">
      <el-form ref="syncDataForm" :rules="syncDatarules" :model="syncDataFormdata" label-position="right" label-width="100px">
        <el-form-item label="结算月份" prop="now_time">
          <el-date-picker v-trim v-model="syncDataFormdata.now_time" value-format="yyyy-MM" type="month" placeholder="请选择月份"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSyncDataVisible = false">取消</el-button>
        <el-button :loading="syncDataBtnLoading" type="primary" @click="submitSyncData">确认</el-button>
      </div>
    </el-dialog>
    <!-- 设置运费 -->
    <el-dialog :visible.sync="dialogSetFreightVisible" :append-to-body="true" title="设置运费" width="500px">
      <el-form ref="setFreightForm" :rules="setFreightrules" :model="setFreightFormdata" label-position="right" label-width="100px">
        <el-form-item label="运费" prop="freight_cost">
          <el-input v-trim v-model="setFreightFormdata.freight_cost" placeholder="请输入运费" clearable type="number" style="width:250px;" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSetFreightVisible = false">取消</el-button>
        <el-button :loading="setFreightBtnLoading" type="primary" @click="submitSetFreight">确认</el-button>
      </div>
    </el-dialog>
    <!-- 指定结算店铺 -->
    <el-dialog :visible.sync="dialogSetSettlementShopVisible" :append-to-body="true" title="指定结算店铺" width="500px">
      <el-form ref="setSettlementShopForm" :rules="setSettlementShoprules" :model="setSettlementShopFormdata" label-position="right" label-width="100px">
        <el-form-item label="店铺" prop="clearing_shop">
          <el-select v-trim v-model="setSettlementShopFormdata.clearing_shop" clearable filterable placeholder="请选择店铺" style="width:250px;">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算月份" prop="clearing_month">
          <el-date-picker v-trim v-model="setSettlementShopFormdata.clearing_month" value-format="yyyy-MM" type="month" style="width:250px;" placeholder="请选择月份"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSetSettlementShopVisible = false">取消</el-button>
        <el-button :loading="setSettlementShopBtnLoading" type="primary" @click="submitSetSettlementShop">确认</el-button>
      </div>
    </el-dialog>
    <!-- 确认重算结算单 -->
    <el-dialog :visible.sync="dialogAfreshSetSettlementVisible" :append-to-body="true" title="确认样品冲销" width="500px">
      <el-form ref="afreshSetSettlementForm" :rules="afreshSetSettlementrules" :model="afreshSetSettlementFormdata" label-position="top">
        <el-form-item label="确认样品冲销？本单金额将转为负项计入此月结算账单" prop="clearing_month">
          <el-date-picker v-trim v-model="afreshSetSettlementFormdata.clearing_month" value-format="yyyy-MM" type="month" placeholder="请选择月份"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAfreshSetSettlementVisible = false">取消</el-button>
        <el-button :loading="afreshSetSettlementBtnLoading" type="primary" @click="submitAfreshSetSettlement">确认</el-button>
      </div>
    </el-dialog>
    <!-- 订单详情 -->
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="订单详情" width="800px">
      <el-form v-loading="detailLoading" ref="detailForm" :rules="detailrules" :model="detailFormdata" label-position="left" label-width="100px">
        <el-form-item label="原始订单号:" prop="trade_no">
          <span>{{ detailFormdata.trade_no }}</span>
        </el-form-item>
        <el-table
          key="2"
          ref="table2"
          :data="detailList"
          :show-summary="summary"
          :summary-method="getSummaries"
          class="tableStyle2"
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          height="400"
          header-cell-class-name="headerstyle2"
          @selection-change="handleDetailSelectionChange">
          <el-table-column type="selection" width="30"/>
          <el-table-column label="商品编码" prop="wdt_spec_no" align="left" width="130">
            <template slot-scope="scope">
              <span>{{ scope.row.wdt_spec_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" prop="goods_name" align="left" width="290">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品数量" prop="num" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="单价" prop="clearing_price" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.clearing_price }}</span>
            </template>
          </el-table-column>
          <el-table-column label="合计" prop="clearing_amount" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.clearing_amount }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDetailVisible = false">取消</el-button>
        <el-button :loading="detailBtnLoading" :disabled="!detailSelectionList.length" type="primary" @click="submitDetail">指定商品结算（{{ this.amount }}）</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetSpecimenSettlement,
  SpecimenSettlementSync,
  UpdateSpecimenSettlement,
  QueryCloseState,
  QuerySpecimenSettlement,
  UpdateSettleAccounts,
  Recalculation,
  ExportSpecimenSettlement
} from '@/api/onlineCelebrity/monthlyAccountingList'
import { GetShopByUser, GetShopByClearingShop } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
const nowDate = new Date()
const prevMonth = nowDate.getMonth() - 1 // 前一个月
const prevDate = parseTime(nowDate.setMonth(prevMonth), '{y}-{m}')
export default {
  name: 'SampleOrderSettlement',
  components: {
    Pagination,
    AdvancedSearch,
    Contextmenu,
    HeaderContextmenu,
    UploadFile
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        daterange: [],
        clearing_month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        )
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      action_flag: [
        { label: '全部状态', value: '' },
        { label: '停用', value: '0' },
        { label: '正常', value: '1' }
      ],
      type: 'create',
      exampleFile: '',
      multipleSelection: [],
      shopList: [],
      clearingStatusList: [],
      syncDataBtnLoading: false, // 同步
      downloadLoading: false, // 导出 loading
      dialogSyncDataVisible: false,
      syncDataFormdata: { now_time: prevDate },
      syncDatarules: {
        now_time: [
          { required: true, message: '请选择结算月份', trigger: 'change' }
        ]
      },
      setFreightBtnLoading: false, // 设置运费
      dialogSetFreightVisible: false,
      setFreightFormdata: { freight_cost: '', update_type: 0 },
      setFreightrules: {
        freight_cost: [
          { required: true, message: '请输入运费', trigger: 'change' }
        ]
      },
      setSettlementShopBtnLoading: false, // 指定结算店铺
      dialogSetSettlementShopVisible: false,
      setSettlementShopFormdata: {
        clearing_shop: '',
        clearing_month: prevDate,
        update_type: 1
      },
      setSettlementShoprules: {
        clearing_shop: [
          { required: true, message: '请选择结算店铺', trigger: 'change' }
        ],
        clearing_month: [
          { required: true, message: '请选择结算月份', trigger: 'change' }
        ]
      },
      afreshSetSettlementBtnLoading: false, // 重算结算单
      dialogAfreshSetSettlementVisible: false,
      afreshSetSettlementFormdata: { clearing_month: prevDate },
      afreshSetSettlementrules: {
        clearing_month: [
          { required: true, message: '请选择结算月份', trigger: 'change' }
        ]
      },
      detailLoading: false,
      detailBtnLoading: false, // 详情
      dialogDetailVisible: false, // 详情
      detailFormdata: { list: [] },
      detailrules: {},
      detailSelectionList: [],
      detailList: [],
      amount: 0,
      summary: false
    }
  },
  computed: {
    // 默认时间 默认显示上个月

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
    amountFormat,
    initListQuery() {
      // 下单日期
      if (this.listQuery.daterange) {
        this.listQuery.begin_time = this.listQuery.daterange[0]
        this.listQuery.end_time = this.listQuery.daterange[1]
      } else {
        this.listQuery.begin_time = ''
        this.listQuery.end_time = ''
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetSpecimenSettlement(this.listQuery).then(response => {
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
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetShopByClearingShop({
        shop_type: 'Cshop,Tmall,platform',
        realizable_method: -1,
        is_kol_clearing: 1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      QueryCloseState({ input: 'clearing_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.clearingStatusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 详情
    handleGetDetail(row) {
      this.detailFormdata.trade_id = row.trade_id
      this.detailFormdata.trade_no = row.trade_no
      this.dialogDetailVisible = true
      this.detailLoading = true
      this.summary = false
      this.wdt_trade_no = row.wdt_trade_no
      QuerySpecimenSettlement({
        trade_id: row.trade_id,
        wdt_trade_no: row.wdt_trade_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.detailLoading = false
          this.summary = true
          this.detailList = res.data.res_content
          this.$nextTick(() => {
            this.$refs.table2.doLayout()
            const detailArr = this.detailList.filter(
              item => item.clearing_status == 1 || item.clearing_status == 0
            )
            detailArr.forEach(row => {
              this.$refs.table2.toggleRowSelection(row)
            })
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    submitDetail() {
      this.dialogDetailVisible = true
      this.detailBtnLoading = true
      const id_str = this.getIdStr(this.detailSelectionList)
      UpdateSettleAccounts({
        id_str,
        trade_id: this.detailFormdata.trade_id,
        wdt_trade_no: this.wdt_trade_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.dialogDetailVisible = false
          this.detailBtnLoading = false
          this.getList()
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogDetailVisible = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleDetailSelectionChange(val) {
      this.amount = 0
      this.detailSelectionList = val
      this.detailSelectionList.map(item => {
        this.amount += Number(item.clearing_amount.toFixed(2))
      })
      this.amount = this.amount.toFixed(2)
    },
    // 同步数据
    handleSyncData() {
      this.dialogSyncDataVisible = true
      this.$nextTick(() => {
        this.$refs.syncDataForm.resetFields()
      })
    },
    // 同步数据提交
    submitSyncData() {
      this.$refs.syncDataForm.validate(valid => {
        if (valid) {
          this.syncDataBtnLoading = true
          SpecimenSettlementSync(this.syncDataFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.syncDataBtnLoading = false
              this.dialogSyncDataVisible = false
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.syncDataBtnLoading = false
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 设置运费
    handleSetFreight(row) {
      this.dialogSetFreightVisible = true
      this.$nextTick(() => {
        this.$refs.setFreightForm.resetFields()
        this.setFreightFormdata.id_str = this.getIdStr(row)
      })
    },
    // 设置运费提交
    submitSetFreight() {
      this.$refs.setFreightForm.validate(valid => {
        if (valid) {
          this.setFreightBtnLoading = true
          UpdateSpecimenSettlement(this.setFreightFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.setFreightBtnLoading = false
              this.dialogSetFreightVisible = false
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 指定结算店铺
    handleSetSettlementShop(row) {
      this.dialogSetSettlementShopVisible = true
      this.$nextTick(() => {
        this.$refs.setSettlementShopForm.resetFields()
        this.setSettlementShopFormdata.id_str = this.getIdStr(row)
      })
    },
    // 指定结算店铺提交
    submitSetSettlementShop() {
      this.$refs.setSettlementShopForm.validate(valid => {
        if (valid) {
          this.setSettlementShopBtnLoading = true
          UpdateSpecimenSettlement(this.setSettlementShopFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.setSettlementShopBtnLoading = false
              this.dialogSetSettlementShopVisible = false
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 不参与结算
    handleNoJoinSetSettlement(row) {
      this.$confirm(`确认不参与结算?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const data = {}
          data.id_str = this.getIdStr(row)
          data.update_type = 2
          data.clearing_status = 2
          UpdateSpecimenSettlement(data).then(res => {
            if (res.data.res_status_code == 0) {
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(e => {
          console.log(e)
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 重置状态
    handleResetStatus(row) {
      this.$confirm(`确认重置状态?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const data = {}
          data.id_str = this.getIdStr(row)
          data.update_type = 2
          data.clearing_status = 0
          UpdateSpecimenSettlement(data).then(res => {
            if (res.data.res_status_code === '0') {
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(e => {
          console.log(e)
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 重算结算单
    handleAfreshSetSettlement(row) {
      this.dialogAfreshSetSettlementVisible = true
      this.$nextTick(() => {
        this.$refs.afreshSetSettlementForm.resetFields()
        this.afreshSetSettlementFormdata.id = this.getIdStr(row)
      })
    },
    // 重算结算单
    submitAfreshSetSettlement() {
      this.$refs.afreshSetSettlementForm.validate(valid => {
        if (valid) {
          this.afreshSetSettlementBtnLoading = true
          Recalculation(this.afreshSetSettlementFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.afreshSetSettlementBtnLoading = false
              this.dialogAfreshSetSettlementVisible = false
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    handleDownload() {
      this.initListQuery()
      this.downloadLoading = true
      ExportSpecimenSettlement({ ...this.listQuery }).then(res => {
        this.downloadLoading = false
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getIdStr(row) {
      const idArr = []
      row.map(item => {
        idArr.push(item.id)
      })
      return idArr.join()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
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
    parseTime,
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    // 合计
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['num'] = data.map(item => Number(item['num']))
      values['clearing_amount'] = data.map(item =>
        Number(item['clearing_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '合计：'
          return
        }
        switch (column.property) {
          case 'num':
            sums[index] = this.sum(values['num']).toFixed(2)
            break
          case 'clearing_amount':
            sums[index] = this.sum(values['clearing_amount']).toFixed(2)
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    }
  }
}
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
</style>
