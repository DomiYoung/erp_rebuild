<template>
  <!-- 订单新组件 -->
  <div>
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.order_source_type" class="filter-item" clearable style="width: 120px;" placeholder="订单来源" filterable>
            <el-option v-for="item in foList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.payment_status" class="filter-item" clearable style="width: 120px;" placeholder="收款状态" filterable>
            <el-option v-for="item in claim_statusList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-date-picker v-trim v-model="listQuery.time" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="下单日期" end-placeholder="结束日期" />
          <el-input v-trim v-model="listQuery.customer_name" placeholder="请输入客户网名" clearable filterable class="filter-item wth_150" />
          <el-input v-trim v-model="listQuery.company_name" placeholder="请输入客商主体" clearable filterable class="filter-item wth_150" />
          <el-input v-trim v-model="listQuery.order_no" placeholder="请输入订单号" clearable filterable class="filter-item wth_150" />
          <el-input v-trim v-model="listQuery.seller_shop" placeholder="请输入分销店铺名" clearable filterable class="filter-item wth_150" />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
          <div>
            <el-button v-waves :disabled="multipleSelection.length>0?false:true" class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddN">新建线下收款</el-button>
            <el-button v-waves :loading="downLoading" :disabled="downLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
          </div>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable filterable placeholder="币种">
                    <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="订单类型" prop="order_type">
                  <el-select v-trim v-model="listQuery.order_type" class="w100" clearable filterable placeholder="订单类型">
                    <el-option v-for="item in order_typeList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="旺店通金额" prop="wdt_amount_start">
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.wdt_amount_start" clearable filterable />
                  </el-col>
                  <el-col :span="2" style="text-align:center">—</el-col>
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.wdt_amount_end" clearable filterable />
                  </el-col>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="订单状态" prop="order_status">
                  <el-select v-trim v-model="listQuery.order_status" class="w100" clearable filterable placeholder="订单状态">
                    <el-option v-for="item in order_statusList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="原币金额" prop="origin_amount_start">
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.origin_amount_start" clearable filterable />
                  </el-col>
                  <el-col :span="2" style="text-align:center">—</el-col>
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.origin_amount_end" clearable filterable />
                  </el-col>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" class="w100" clearable filterable placeholder="仓库">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="退款金额" prop="refund_amount_start">
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.refund_amount_start" clearable filterable />
                  </el-col>
                  <el-col :span="2" style="text-align:center">—</el-col>
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.refund_amount_end" clearable filterable />
                  </el-col>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="店铺" prop="shop_no">
                  <el-select v-trim v-model="listQuery.shop_no" class="w100" clearable filterable placeholder="店铺">
                    <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="签收状态" prop="receipt_status">
                  <el-input v-trim v-model="listQuery.receipt_status" placeholder="签收状态" clearable filterable />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="签收日期" prop="time1">
                  <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="备注" clearable filterable />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预计收款日期" prop="time2">
                  <el-date-picker v-trim v-model="listQuery.time2" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="操作人" prop="create_user">
                  <el-input v-trim v-model="listQuery.create_user" placeholder="操作人" clearable filterable />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="操作日期" prop="time3">
                  <el-date-picker v-trim v-model="listQuery.time3" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table v-loading="listLoading" ref="table" :data="list" :summary-method="getSummaries" :show-summary="summary" :height="height-20-summaryHeight" class="tablestyleadv" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle" @header-contextmenu="openHeaderMenu" @row-contextmenu="openMenu" @row-click="openMenu" @header-dragend="handleDragent" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50" />
      <template v-for="(item,index) in field_conf.field_list">
        <!-- 仓库 -->
        <el-table-column v-if="item.field_code=='warehouse_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <!-- 店铺 -->
        <el-table-column v-else-if="item.field_code=='shop_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name }}</span>
          </template>
        </el-table-column>
        <!-- 客户网名 -->
        <el-table-column v-else-if="item.field_code=='customer_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.customer_name }}</span>
          </template>
        </el-table-column>
        <!-- 指定主体 -->
        <el-table-column v-else-if="item.field_code=='point_company'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.point_company }}</span>
          </template>
        </el-table-column>
        <!-- 主体与合同 -->
        <el-table-column v-else-if="item.field_code=='contract_subject'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div class="flex_between_center">
              <div>
                <div>{{ scope.row.contract_subject }}</div>
                <ContractFile v-if="scope.row.contract_no" :contract-no="scope.row.contract_no" />
              </div>
              <div>
                <i v-if="scope.row.already_verify" class="el-icon-success minuscolor" title="已审核"></i>
                <i v-if="scope.row.has_contract" class="el-icon-s-check minuscolor" title="签署中"></i>
                <i v-if="!scope.row.has_contract" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
              </div>
            </div>
          </template>
        </el-table-column>
        <!-- 旺店通金额 -->
        <el-table-column v-else-if="item.field_code=='wdt_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.wdt_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 原币金额 -->
        <el-table-column v-else-if="item.field_code=='origin_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.origin_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 已收金额 -->
        <el-table-column v-else-if="item.field_code=='received_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.received_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 未收金额 -->
        <el-table-column v-else-if="item.field_code=='not_received_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.not_received_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 退款金额 -->
        <el-table-column v-else-if="item.field_code=='refund_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.refund_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 订单类型 -->
        <el-table-column v-else-if="item.field_code=='order_type'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.order_type=='00'" type="primary">先款后货</el-tag>
            <el-tag v-if="scope.row.order_type=='10'" type="success ">先货后款</el-tag>
          </template>
        </el-table-column>
        <!-- 订单状态 -->
        <el-table-column v-else-if="item.field_code=='order_status'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.order_status=='5'" type="info">已取消</el-tag>
            <el-tag v-if="scope.row.order_status=='10'" type="primary">待付款</el-tag>
            <el-tag v-if="scope.row.order_status=='15'" type="primary">等未付</el-tag>
            <el-tag v-if="scope.row.order_status=='16'" type="primary">延时审核</el-tag>
            <el-tag v-if="scope.row.order_status=='30'" type="primary">待客审</el-tag>
            <el-tag v-if="scope.row.order_status=='35'" type="primary">待财审</el-tag>
            <el-tag v-if="scope.row.order_status=='55'" type="success">已审核</el-tag>
            <el-tag v-if="scope.row.order_status=='95'" type="success">已发货</el-tag>
            <el-tag v-if="scope.row.order_status=='100'" type="success">已签收</el-tag>
            <el-tag v-if="scope.row.order_status=='105'" type="primary">部分打款</el-tag>
            <el-tag v-if="scope.row.order_status=='110'" type="success">已完成</el-tag>
          </template>
        </el-table-column>
        <!-- 收款状态 -->
        <el-table-column v-else-if="item.field_code=='payment_status'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.payment_status == '00'">
              <Mkstag :type="'primary'">未收款</Mkstag>
            </div>
            <div v-else-if="scope.row.payment_status == '10'">
              <Mkstag :type="'ready'">部分收款</Mkstag>
            </div>
            <div v-else-if="scope.row.payment_status == '20'">
              <Mkstag :type="'success'">全部收款</Mkstag>
            </div>
            <div v-else></div>
          </template>
        </el-table-column>
        <!-- 下单日期 -->
        <el-table-column v-else-if="item.field_code=='trade_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.trade_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <!-- 预计收款日期 -->
        <el-table-column v-else-if="item.field_code=='expect_paytime'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.expect_paytime,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <!-- 签收时间 -->
        <el-table-column v-else-if="item.field_code=='receipt_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.receipt_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <!-- 发货时间 -->
        <el-table-column v-else-if="item.field_code=='sendout_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.sendout_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <!-- 操作时间 -->
        <el-table-column v-else-if="item.field_code=='update_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :show-overflow-tooltip="true" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList" />
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- 只有京东才可以申请开票 -->
        <el-dropdown-item v-if="activeTableRow.IsShowAddInvoice" size="mini" icon="el-icon-edit" @click.native="handleApplyForInvoice(activeTableRow)">
          <span>申请开票</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.order_source_type == 'FX'" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.receipt_status?true:false" size="mini" icon="el-icon-edit" @click.native="handleclaim(activeTableRow)">
          <span>签收</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 签收 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisiblePayer" :append-to-body="true" title="签收" width="50%">
      <el-form ref="sendPayer" :model="formdataPayer" :rules="sendPayer" label-width="120px">
        <el-form-item label="上传确认签收单" prop="file_url">
          <UploadFile :files="formdataPayer.file_url" :filenames="formdataPayer.file_name" :accepted-files="'.png,.jpg,.gif'" :max-files="9999" @changeFileName="changeFileName" @changeFile="changeFile2" />
        </el-form-item>
        <el-form-item label="签收时间" prop="date_receipt">
          <el-date-picker v-trim v-model="formdataPayer.date_receipt" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="签收时间" />
          <p class="addcolor mg_0">一旦签收不可修改，请确认后填写</p>
        </el-form-item>

      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisiblePayer = false">关 闭</el-button>
        <el-button type="primary" @click="handleSavePayer">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 编辑详情数据 -->

    <Recombination ref="Recombination" :width="1300" :icon-flag="titleId === 3" :btn-prev="btnPrev" :btn-next="btnNext" :is-show-log="false" :title="titleRelease" top="2vh" @handleArrowUp="handleArrowUp" @handleArrowDown="handleArrowDown" @handleArrowReresh="handleArrowReresh" @handleBeforeClose="handleBeforeClose">
      <div v-loading="recombinationLoading" slot="body" class="special-body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div v-show="show">
            <CurrencyConversionDetail :obj-data="objData" :flag="titleId" @handleGoEdit="handleGoEdit" @handleCloseCencel="handleCloseCencel" />
          </div>
        </transition>
      </div>
    </Recombination>
    <!-- 新增线下收款 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisibleNew" :append-to-body="true" title="创建线下收款" width="1300px">
      <OfflinePayDialog :flag="1" :id="0" :obj-data="objDataPay" @handleCloseByAefund="handleCloseByAefund" />
    </el-dialog>

  </div>
</template>

<script>
import {
  CheckTradeStatus,
  ConfirmReceipt, // 签收确定
  GetFXCurrencyWarehouseList, // 获取仓库得接口
  GetShopDataList, // 店铺
  GetOfflineOrderList, // 查询的接口
  GetOfflineOrderDetail, // 获取详情的接口
  GetRemitDetail, // 获取线下收款数据
  ExportOfflineOrderList, // 线下订单导出
  CheckPaymentOrder // 线下订单的校验
} from '@/api/finance'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import ContractFile from '@/components/ContractFile'
import Mkstag from '@/components/Mkstag'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import UploadFile from '@/components/UploadFile'
import Recombination from '@/components/Recombination'
import CurrencyConversionDetail from './CurrencyConversionDetail'
import OfflinePayDialog from './OfflinePayDialog'
export default {
  name: 'CurrencyConversion',
  components: {
    Mkstag,
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    UploadFile,
    ContractFile,
    Recombination, // 包装,
    CurrencyConversionDetail, // 编辑查看
    OfflinePayDialog // 线下收款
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
        time: [
          parseTime(
            new Date(new Date().getTime() - 3600 * 1000 * 24 * 30),
            '{y}-{m}-{d}'
          ),
          parseTime(new Date(), '{y}-{m}-{d}')
        ]
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      summary: false,
      summaryHeight: 0,
      field_conf: {},
      sum_data: 0,
      // 单子类型
      foList: [
        {
          name: '中台订单',
          value: 'ZT'
        },
        {
          name: '旺店通订单',
          value: 'WDT'
        }
      ],
      // 收款状态
      claim_statusList: [
        {
          name: '未收款',
          value: '00'
        },
        {
          name: '部分收款',
          value: '10'
        },
        {
          name: '全部收款',
          value: '20'
        },
        {
          name: '未全部收款',
          value: '30'
        }
      ],
      // 订单类型
      order_typeList: [
        {
          name: '先款后货',
          value: '00'
        },
        {
          name: '先货后款',
          value: '10'
        }
      ],
      // 订单状态
      order_statusList: [],
      currencyList: [], // 币种
      shopList: [], // 店铺
      warehouseList: [], // 仓库
      multipleSelection: [], // 多选
      // 签收
      dialogTableVisiblePayer: false,
      formdataPayer: {},
      //! 详情编辑的字段
      titleRelease: '', // 编辑查看的title
      titleId: null, // 2代表编辑，3代表查看
      btnPrev: null, // 上一页按钮
      btnNext: null, // 下一页按钮
      show: false, // 显示和隐藏
      recombinationLoading: false, // 是否需要加载效果
      pre_node: null, // 记录上一条的id
      next_node: null, // 记录下一条的id
      detailId: null, // 记录当前的id
      objData: {}, // 需要传入详情的数据
      dialogTableVisibleNew: false, //! 新增线下收款
      objDataPay: {}, // 线下收款
      downLoading: false,
      OpenOrderDialogVisible: false, //未完成订单开票提示
      loading: false,
      isTrandeStatus: false
    }
  },
  computed: {
    sendPayer: function () {
      const rules = {
        file_url: [
          {
            required: true,
            message: '请上传确认签收单',
            trigger: 'change'
          }
        ],
        date_receipt: [
          {
            required: true,
            message: '请选择签收时间',
            trigger: 'change'
          }
        ]
      }
      return rules
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    number_format,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 导出
    handleDownload() {
      this.downLoading = true
      ExportOfflineOrderList(this.formatQuery()).then((res) => {
        this.downLoading = false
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
    // 请求公用接口
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then((res) => {
        if (res.data.res_status_code == 0) {
          this[list] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getInfo() {
      this.requestCommon('currency', 'currencyList') // 币种
      this.requestCommon('wdt_trade_status', 'order_statusList') // 订单状态
      // 仓库
      GetFXCurrencyWarehouseList().then((res) => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 店铺
      GetShopDataList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      GetOfflineOrderList(this.formatQuery()).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          this.sum_data = res.data.res_content.sum_data
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    formatQuery() {
      const listQuery = Object.assign({}, this.listQuery)
      // 下单日期
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.trade_start_time = this.listQuery.time[0]
        listQuery.trade_end_time = this.listQuery.time[1]
      } else {
        listQuery.trade_start_time = ''
        listQuery.trade_end_time = ''
      }
      // 签收日期
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.receipt_time_start = this.listQuery.time1[0]
        listQuery.receipt_time_end = this.listQuery.time1[1]
      } else {
        listQuery.receipt_time_start = ''
        listQuery.receipt_time_end = ''
      }
      // 预计付款日期
      if (this.listQuery.time2 && this.listQuery.time2.length > 0) {
        listQuery.expect_paytime_start = this.listQuery.time2[0]
        listQuery.expect_paytime_end = this.listQuery.time2[1]
      } else {
        listQuery.expect_paytime_start = ''
        listQuery.expect_paytime_end = ''
      }
      // 操作日期
      if (this.listQuery.time3 && this.listQuery.time3.length > 0) {
        listQuery.update_time_start = this.listQuery.time3[0]
        listQuery.update_time_end = this.listQuery.time3[1]
      } else {
        listQuery.update_time_start = ''
        listQuery.update_time_end = ''
      }
      delete listQuery.time
      delete listQuery.time1
      delete listQuery.time2
      delete listQuery.time3
      return listQuery
    },
    // 清空查询条件
    clearQuery() {
      this.listQuery.wdt_amount_end = '' // 旺店通金额结束
      this.listQuery.origin_amount_end = '' // 原币金额结束
      this.listQuery.refund_amount_end = '' // 退款金额结束
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 关闭保存弹出框
    handleCloseByAefund(type) {
      this.dialogTableVisibleNew = false
      if (type == 1) {
        this.getList()
      }
    },
    // 多选操作
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    //申请开票
    handleApplyForInvoice(activeTableRow) {
      this.activeTableRow.head_type = 0
      this.handleCheckTradeStatus()
    },
    // 校验是否可以开票
    async handleCheckTradeStatus() {
      let trade_no = this.activeTableRow.trade_no
      await CheckTradeStatus({ trade_no: trade_no }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.isTrandeStatus = true
          this.$router.push({
            path: '/finance/applyInvoiceFinance',
            query: {
              trade_no: this.activeTableRow.trade_no,
              t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
            }
          })
          return true
        } else {
          this.isTrandeStatus = false
          let checkTradeStatusmsg = `${response.data.res_message}`
          this.$alert(
            `<div style="text-algin:center;word-wrap: break-word;">${checkTradeStatusmsg}</div>`,
            '提示',
            {
              customClass: 'msgBox',
              dangerouslyUseHTMLString: true,
              showConfirmButton: false,
              showCancelButton: true,
              cancelButtonText: '关闭'
            }
          )
          return false
        }
      })
    },
    // 新增线下收款
    handleAddN() {
      let order_no = ''
      const arr = this.multipleSelection.map((item) => item.trade_no)
      order_no = arr.join(',')
      CheckPaymentOrder({ order_no }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.dialogTableVisibleNew = true
          GetRemitDetail({ order_no, check_or_edit: 2 }).then((response) => {
            if (response.data.res_status_code == 0) {
              this.objDataPay = response.data.res_content
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 编辑
    handleEdit(row) {
      this.titleId = 2
      this.detailId = row.trade_no
      this.titleRelease = `编辑订单详情ID：${this.detailId}`
      this.$refs.Recombination.handleOpenDialog()
      this.getDetail(this.detailId)
    },
    // 查看详情
    handleLook(row) {
      this.titleId = 3
      this.detailId = row.trade_no
      this.titleRelease = `查看订单详情ID：${this.detailId}`
      this.$refs.Recombination.handleOpenDialog()
      this.getDetail(this.detailId)
    },
    // 去修改
    handleGoEdit() {
      this.titleId = 2
      this.titleRelease = `编辑订单详情ID：${this.detailId}`
    },
    // 关闭弹框
    handleCloseCencel(type) {
      if (type === 1) {
        this.getList()
      }
      this.$refs.Recombination.handleClose()
    },
    //! 向左箭头
    handleArrowUp() {
      this.detailId = this.pre_node // 上一条
      this.getDetail(this.detailId)
    },
    //! 向右箭头
    handleArrowDown() {
      this.detailId = this.next_node // 下一条
      this.getDetail(this.detailId)
    },
    //! 刷新页面
    handleArrowReresh() {
      this.getDetail(this.detailId) // 当前条数据刷新
    },
    //! 关闭之前
    handleBeforeClose() {},
    // 根据id请求数据
    getDetail(this_order_no) {
      this.show = false
      this.recombinationLoading = true
      GetOfflineOrderDetail({
        this_order_no,
        ...this.formatQuery()
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.show = true
          this.recombinationLoading = false
          this.objData = res.data.res_content
          const pre_and_next = this.objData.pre_and_next
          const pre_node = pre_and_next.prev_node // 上一条
          const next_node = pre_and_next.next_node // 下一条
          // 标题得实时更改
          if (this.titleId === 2) {
            this.titleRelease = `编辑订单详情ID：${this.objData.trade_no}`
          } else if (this.titleId === 3) {
            this.titleRelease = `查看订单详情ID：${this.objData.trade_no}`
          }
          if (pre_node === -1) {
            this.btnPrev = false
          } else {
            this.btnPrev = true
            this.pre_node = pre_node
          }
          if (next_node === -1) {
            this.btnNext = false
          } else {
            this.btnNext = true
            this.next_node = next_node
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 签收
    handleclaim() {
      this.dialogTableVisiblePayer = true
      this.$set(this.formdataPayer, 'file_name', '')
      this.$set(this.formdataPayer, 'file_url', '')
    },
    changeFileName(i) {
      this.$set(this.formdataPayer, 'file_name', i)
    },
    changeFile2(i) {
      this.$set(this.formdataPayer, 'file_url', i)
    },
    // 签收确定按钮
    handleSavePayer() {
      this.$refs['sendPayer'].validate((valid) => {
        if (valid) {
          const file_name = this.formdataPayer.file_name.split(',')
          const file_url = this.formdataPayer.file_url.split(',')
          const item = {}
          const upload_file_list = []
          file_name.forEach((element, index) => {
            item.file_name = element
            item.file_url = file_url[index]
            upload_file_list.push(item)
          })
          ConfirmReceipt({
            date_receipt: this.formdataPayer.date_receipt,
            trade_no: this.activeTableRow.trade_no,
            upload_file_list: upload_file_list
          }).then((response) => {
            if (response.data.res_status_code == 0) {
              this.dialogTableVisiblePayer = false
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
    },
    // 发起签属
    handleLinkToSign() {
      this.$router.push({
        name: 'initiatingSignature'
      })
    },
    // todos 输入数字和小数点
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 汇率得输入限制
    handleKeyUprate(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,6}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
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
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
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
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['wdt_amount'] = data.map((item) => Number(item['wdt_amount']))
      values['origin_amount'] = data.map((item) =>
        Number(item['origin_amount'])
      )
      values['received_amount'] = data.map((item) =>
        Number(item['received_amount'])
      )
      values['not_received_amount'] = data.map((item) =>
        Number(item['not_received_amount'])
      )
      values['refund_amount'] = data.map((item) =>
        Number(item['refund_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'wdt_amount':
            sums[index] = this.sum(values['wdt_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'origin_amount':
            sums[index] = this.sum(values['origin_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'received_amount':
            sums[index] = this.sum(values['received_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'not_received_amount':
            sums[index] = this.sum(values['not_received_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'refund_amount':
            sums[index] = this.sum(values['refund_amount'])
            sums[index] = this.number_format(sums[index])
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

<style scoped>
</style>
