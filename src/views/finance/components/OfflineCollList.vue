<template>
  <div class="app-tab-container">
    <!-- 线下收款列表 -->
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.claim_dept" disabled class="filter-item" style="width: 120px;" placeholder="业务类型" filterable @keyup.enter.native="handleFilter" @change="handleFilter">
            <el-option v-for="item in order_typeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.claim_status" class="filter-item" style="width: 120px;" clearable placeholder="认领状态" filterable @keyup.enter.native="handleFilter" @change="handleFilter">
            <el-option v-for="item in claim_statusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="打款日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="handleFilter"/>
          <el-input v-trim v-model="listQuery.client_name" placeholder="请输入客户网名" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
          <el-input v-trim v-model="listQuery.order_no" placeholder="请输入订单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
          <el-input v-trim v-model="listQuery.remiter_name" placeholder="请输入打款人" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
          <el-input v-trim v-model="listQuery.company_archive_name" placeholder="请输入合同主体" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增线下收款</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="收款账户" prop="receive_account">
                  <el-select v-trim v-model="listQuery.receive_account" class="w100" clearable filterable placeholder="收款账户" @keyup.enter.native="handleFilter" @change="handleFilter">
                    <el-option v-for="item in collectionList" :key="item.code" :label="item.name" :value="item.code"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable filterable placeholder="币种" @keyup.enter.native="handleFilter" @change="handleFilter">
                    <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="打款账号" prop="remit_account">
                  <el-input v-trim v-model="listQuery.remit_account" placeholder="打款账号" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="打款金额" prop="remit_amount_start">
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.remit_amount_start" placeholder="打款金额起" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                  </el-col>
                  <el-col :span="2" style="text-align:center">—</el-col>
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.remit_amount_end" placeholder="打款金额止" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                  </el-col>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="流水号" prop="remit_serial_number">
                  <el-input v-trim v-model="listQuery.remit_serial_number" placeholder="流水号" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="到账金额" prop="receive_amount_start">
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.receive_amount_start" placeholder="到账金额起" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                  </el-col>
                  <el-col :span="2" style="text-align:center">—</el-col>
                  <el-col :span="11">
                    <el-input v-trim v-model="listQuery.receive_amount_end" placeholder="到账金额止" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                  </el-col>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="备注" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="到账日期" prop="time2">
                  <el-date-picker v-trim v-model="listQuery.time2" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @change="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="制单人" prop="create_user">
                  <el-input v-trim v-model="listQuery.create_user" placeholder="制单人" clearable filterable @keyup.enter.native="handleFilter" @change="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="制单日期" prop="time3">
                  <el-date-picker v-trim v-model="listQuery.time3" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @change="handleFilter"/>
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
      :data="list"
      :height="height-20-summaryHeight"
      class="tablestyleadv"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @header-contextmenu="openHeaderMenu"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @header-dragend="handleDragent">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='remit_amount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.remit_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 收款流水号 -->
        <!-- <el-table-column v-else-if="item.field_code=='rel_order_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.rel_order_no">{{ scope.row.rel_order_no.join(',') }}</span>
          </template>
        </el-table-column> -->
        <!-- 相关订单号 -->
        <el-table-column v-else-if="item.field_code=='rel_order_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.rel_order_no">{{ scope.row.rel_order_no.join(',') }}</span>
          </template>
        </el-table-column>

        <el-table-column v-else-if="item.field_code=='receive_amount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.receive_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='remit_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.remit_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <!-- 打款人/打款账号 -->
        <el-table-column v-else-if="item.field_code=='remit_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.remit_name }}</span><br/>
            <span>{{ scope.row.remit_account }}</span>
          </template>
        </el-table-column>
        <!-- 打款关系 -->
        <!-- <el-table-column v-else-if="item.field_code=='remit_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.remit_name }}</span><br/>
            <span>{{ scope.row.remit_account }}</span>
          </template>
        </el-table-column> -->
        <!-- 合同主体/合同编号 -->
        <el-table-column v-else-if="item.field_code=='contract_company'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div class="flex_between_center">
              <div>
                <div>{{ scope.row.contract_company }}</div>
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
        <!-- 打款合同 -->
        <el-table-column v-else-if="item.field_code=='contract_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <ContractFile v-if="scope.row.contract_no" :contract-no="scope.row.contract_no" />
          </template>
        </el-table-column>
        <!-- 打款截图 -->
        <el-table-column v-else-if="item.field_code=='remit_pic'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <!-- <span v-if="scope.row.remit_pic" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.remit_pic)">查看截图</span> -->
            <div class="encloseImg">
              <el-image :preview-src-list="[`${BASE_CDN_API}${scope.row.remit_pic}`]" :src="`${BASE_CDN_API}${scope.row.remit_pic}`" fit="scale-down"/>
            </div>
          </template>
        </el-table-column>
        <!-- 认领状态 -->
        <el-table-column v-else-if="item.field_code=='claim_status_code'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.claim_status_code == 'ready'" @click="handleGoClaim(scope.row.id)"><Mkstag :type="'primary'">可认领</Mkstag></div>
            <div v-else-if="scope.row.claim_status_code == 'noclaim'"><Mkstag :type="'info'">未认领</Mkstag></div>
            <div v-else-if="scope.row.claim_status_code == 'refused'"><Mkstag :type="'danger'">认领驳回</Mkstag></div>
            <div v-else-if="scope.row.claim_status_code == 'tocheck'"><Mkstag :type="'ready'">待审核入账</Mkstag></div>
            <div v-else-if="scope.row.claim_status_code == 'checked'"><Mkstag :type="'success'">已入账</Mkstag></div>
            <div v-else></div>
          </template>
        </el-table-column>
        <!-- 制单日期 -->
        <el-table-column v-else-if="item.field_code=='create_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='pay_account_contract_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <ContractFile :contract-no="scope.row.pay_account_contract_no" />
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :show-overflow-tooltip="true" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.claim_status_code == 'ready' || activeTableRow.claim_status_code == 'noclaim' || activeTableRow.claim_status_code == 'refused'" size="mini" icon="el-icon-edit-outline" @click.native="handleGoClaim(activeTableRow.id)">
          <span>去认领</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.claim_status_code == 'tocheck'" size="mini" icon="el-icon-circle-close" @click.native="handleCencelClaim(activeTableRow)">
          <span>取消认领</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLookClaim(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.claim_status_code != 'ready' && activeTableRow.claim_status_code != 'noclaim' && activeTableRow.claim_status_code != 'refused'" size="mini" icon="el-icon-edit" @click.native="handleEditClaim(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.claim_status_code != 'ready' && activeTableRow.claim_status_code != 'noclaim' && activeTableRow.claim_status_code != 'refused'" size="mini" icon="el-icon-delete" @click.native="handleDeleteClaim(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" :height="500" title="操作日志" show-type="text" type="payment_save" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 查看截图 -->
    <!-- <el-dialog title="查看" :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" width="700px">
            <div class="dia-content">
                <UploadFile :files="file_path" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="100" :disabled="true" :isAllow="false"></UploadFile>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
            </div>
        </el-dialog> -->
    <!-- 认领弹出框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleClaim" :append-to-body="true" title="认领收款" top="5vh" width="1250px">
      <el-table
        v-loading="listLoadingCliam"
        ref="tableClaim"
        :data="listClaim"
        :height="500"
        class="tablestyleClaim"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column :show-overflow-tooltip="true" label="收款日期" width="120" prop="receivables_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.receivables_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="收款银行" width="120" prop="receivables_bank" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.receivables_bank }}</span>
          </template>
        </el-table-column>
        <el-table-column label="币种" width="120" prop="currency_code" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.currency_code }}</span>
          </template>
        </el-table-column>
        <el-table-column label="打款金额" width="120" prop="total_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.total_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="到账金额" width="120" prop="amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="打款人" width="120" prop="payer" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.payer }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="打款账号" width="120" prop="payer_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.payer_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="流水号" width="120" prop="receipts_order_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.receipts_order_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="打款备注" width="120" prop="remark" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="100" align="center">
          <template slot-scope="scope">
            <el-button v-if="scope.row.status === '1'" type="primary" @click="handleSureClaim(scope.row.id)">确认认领</el-button>
            <el-button v-if="scope.row.status === '0'" disabled>不可认领</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <Recombination
      ref="Recombination"
      :width="1300"
      :icon-flag="titleId === 3"
      :btn-prev="btnPrev"
      :btn-next="btnNext"
      :title="titleName"
      top="3vh"
      @handleArrowUp="handleArrowUp"
      @handleArrowDown="handleArrowDown"
      @handleArrowReresh="handleArrowReresh"
      @handleBeforeClose="handleBeforeClose">
      <div v-loading="offlineLoading" slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div v-show="isShow">
            <OfflinePayDialog
              ref="OfflinePayDialog"
              :flag="titleId"
              :obj-data="objData"
              :id="detailId"
              @handleCloseByAefund="handleCloseByAefund"
              @handleGoEditAe="handleGoEditAe"
              @handleGoClaimAe="handleGoClaimAe"
              @handleCencelClaims="handleCencelClaims"
              @handleDeleteAe="handleDeleteAe"
            />
          </div>
        </transition>
      </div>
    </Recombination>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisibleNew" :before-close="handleByClosePreload" :append-to-body="true" title="创建线下收款-余额充值" width="1300px">
      <OfflinePayPreload ref="OfflinePayPreload" :flag="titleId" :id="detailId" @handleClosePreload="handleClosePreload"/>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetReceiveCompanyDDL, // 收款账号
  GetReceiveListPage, // 大列表
  ExportReceiveListPage, // 导出
  GetFinancialRemits, // 认领列表
  ConfirmClaim, // 确认认领
  GetUSBankDDLByType, // 根据业务类型获取收款账号
  GetRemitDetail, // 查看
  ChangePaymentStatus // 修改认领状态
} from '@/api/finance'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Mkstag from '@/components/Mkstag'
import UploadFile from '@/components/UploadFile'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import ContractFile from '@/components/ContractFile'
import Recombination from '@/components/Recombination'
import OfflinePayDialog from './OfflinePayDialog'
import OfflinePayPreload from './OfflinePayPreload'
import Log from '@/components/Log'
export default {
  name: 'PaymentSource',
  components: {
    Mkstag,
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    UploadFile,
    ContractFile,
    Recombination,
    OfflinePayDialog, // 查看组件
    OfflinePayPreload, // 创建组件
    Log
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
      BASE_CDN_API: process.env.BASE_CDN_API,
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        company_archive_name: ''
      }, // 搜索条件
      sum_data: 0,
      order_typeList: [], //! 业务类型
      claim_statusList: [], //! 收款状态
      collectionList: [], //! 收款账号
      currencyList: [], //! 币种
      list: [],
      activeTableRow: {},
      summaryHeight: 0,
      field_conf: {},
      dialogFormVisibleClaim: false, // 认领收款
      file_path: '', // 打款截图
      listLoadingCliam: '', // 认领收款loading
      listClaim: [], // list
      formdata: {}, // addList
      claList: [],
      isCanSave: true,
      customerCompanyNameList: [],
      loadingCla: false, // loading
      objData: {}, // 编辑查看需要的数据
      titleName: '',
      isShow: false, // 弹框是否显示
      btnPrev: false, // 上一页是否可以点击
      btnNext: false, // 下一页是否可以点击
      pre_node: null, // 记录上一条的id
      next_node: null, // 记录下一条的id
      remit_claim_status: '', // 状态
      titleId: null, // 区分新增，修改，查看
      detailId: null, // 修改和查看时需使用得id
      offlineLoading: false,
      dialogTableVisibleNew: false// 创建预充值
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  async created() {
    // 获取信息
    await this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 根据业务类型请求账号
    handleAccountByType() {
      GetUSBankDDLByType({
        type: this.listQuery.claim_dept
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.collectionList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 公用请求接口
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then(res => {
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
    async getInfo() {
      // 业务类型
      await GetBaseDataByCodetype({ codetype: 'order_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.order_typeList = response.data.res_content
          this.$set(this.listQuery, 'claim_dept', this.order_typeList[0].value)
          this.handleAccountByType()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 认领状态
      this.requestCommon('remit_claim_status', 'claim_statusList')
      // 币种
      this.requestCommon('currency', 'currencyList')
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.remit_start_time = this.listQuery.time1[0]
        listQuery.remit_end_time = this.listQuery.time1[1]
      } else {
        listQuery.remit_start_time = ''
        listQuery.remit_end_time = ''
      }
      if (this.listQuery.time2 && this.listQuery.time2.length > 0) {
        listQuery.receive_start_time = this.listQuery.time2[0]
        listQuery.receive_end_time = this.listQuery.time2[1]
      } else {
        listQuery.receive_start_time = ''
        listQuery.receive_end_time = ''
      }
      if (this.listQuery.time3 && this.listQuery.time3.length > 0) {
        listQuery.create_start_time = this.listQuery.time3[0]
        listQuery.create_end_time = this.listQuery.time3[1]
      } else {
        listQuery.create_start_time = ''
        listQuery.create_end_time = ''
      }
      GetReceiveListPage(listQuery).then(res => {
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

    //! 获取详情
    getDetail(id) {
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.remit_start_time = this.listQuery.time1[0]
        listQuery.remit_end_time = this.listQuery.time1[1]
      } else {
        listQuery.remit_start_time = ''
        listQuery.remit_end_time = ''
      }
      if (this.listQuery.time2 && this.listQuery.time2.length > 0) {
        listQuery.receive_start_time = this.listQuery.time2[0]
        listQuery.receive_end_time = this.listQuery.time2[1]
      } else {
        listQuery.receive_start_time = ''
        listQuery.receive_end_time = ''
      }
      if (this.listQuery.time3 && this.listQuery.time3.length > 0) {
        listQuery.create_start_time = this.listQuery.time3[0]
        listQuery.create_end_time = this.listQuery.time3[1]
      } else {
        listQuery.create_start_time = ''
        listQuery.create_end_time = ''
      }
      let check_or_edit = 1 // 1查看 2编辑
      this.titleId === 3 ? check_or_edit = 1 : check_or_edit = 2
      this.isShow = false
      this.offlineLoading = true
      GetRemitDetail({
        id,
        check_or_edit,
        ...listQuery
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.isShow = true
          this.offlineLoading = false
          this.objData = res.data.res_content
          const pre_and_next = this.objData.pre_and_next
          const pre_node = pre_and_next.prev_node // 上一条
          const next_node = pre_and_next.next_node // 下一条
          this.$set(this, 'remit_claim_status', this.objData.payment_info.remit_claim_status)
          // 标题得实时更改
          if (this.titleId === 2) {
            this.titleName = `修改线下收款：${this.objData.payment_info.pay_no}`
          } else if (this.titleId === 3) {
            this.titleName = `查看线下收款：${this.objData.payment_info.pay_no}`
          } else {
            this.titleName = '创建线下收款'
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
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.remit_amount_end = ''
      this.listQuery.receive_amount_end = ''
      this.handleFilter()
    },
    // todos 去认领
    handleGoClaim(id) {
      this.dialogFormVisibleClaim = true
      this.handleFinciaList(id)
    },
    // 请求认领列表
    handleFinciaList(id) {
      this.listLoadingCliam = true
      GetFinancialRemits({
        cust_remit_id: id
      }).then(res => {
        this.listLoadingCliam = false
        if (res.data.res_status_code == 0) {
          this.listClaim = res.data.res_content
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // todos 确认认领
    handleSureClaim(id) {
      this.$confirm('确认认领, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        ConfirmClaim({
          cust_remit_id: this.activeTableRow.id,
          publish_id: id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '确认成功！'
            })
            this.dialogFormVisibleClaim = false
            this.$refs.Recombination.handleClose()
            this.getList()
          } else {
            return this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },

    // 右键取消认领
    handleCencelClaim(row) {
      ChangePaymentStatus({
        id: row.id,
        action_name: 'claim_cancel'
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '取消成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 取消认领按钮
    handleCencelClaims(id) {
      ChangePaymentStatus({
        id: id,
        action_name: 'claim_cancel'
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '取消成功！'
          })
          this.getList()
          this.getDetail(id)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 去修改
    handleGoEditAe() {
      this.titleId = 2
      this.getDetail(this.detailId)
    },
    // 去认领
    handleGoClaimAe() {
      this.handleGoClaim(this.detailId)
    },
    // 关闭修改弹出框
    handleCloseByAefund(type) {
      this.$refs.Recombination.handleClose()
      if (type === 1) {
        this.getList()
      }
    },
    // 新增线下收款-预充值
    handleAdd() {
      this.dialogTableVisibleNew = true
      this.$set(this, 'remit_claim_status', '')
      this.titleId = 1
      this.detailId = 0 // 里面保存需要用到的id
    },
    handleClosePreload(type) {
      this.dialogTableVisibleNew = false
      if (type === 1) {
        this.getList()
      }
    },
    // 关闭前清空数据
    handleByClosePreload() {
      this.dialogTableVisibleNew = false
      const info = this.$refs.OfflinePayPreload.payment_info
      for (const key in info) {
        info[key] = ''
      }
    },
    //! 上一条
    handleArrowUp() {
      this.detailId = this.pre_node
      this.getDetail(this.detailId)
      if (this.$refs.OfflinePayDialog) {
        this.$refs.OfflinePayDialog.visibleBackAudit = false
      }
    },
    //! 下一条
    handleArrowDown() {
      this.detailId = this.next_node
      this.getDetail(this.detailId)
      if (this.$refs.OfflinePayDialog) {
        this.$refs.OfflinePayDialog.visibleBackAudit = false
      }
    },
    //! 刷新
    handleArrowReresh() {
      this.getDetail(this.detailId)
      if (this.$refs.OfflinePayDialog) {
        this.$refs.OfflinePayDialog.visibleBackAudit = false
      }
    },
    //! 关闭弹框前
    handleBeforeClose() {
      let payment_detail = []
      if (this.$refs.OfflinePayDialog) {
        this.$refs.OfflinePayDialog.visibleBackAudit = false
        payment_detail = this.$refs.OfflinePayDialog.payment_detail
      }
      payment_detail.forEach((item) => {
        if (item.visibleRemark == true) {
          item.visibleRemark = false
        }
      })
    },
    // 查看
    handleLookClaim(row) {
      this.titleId = 3
      this.detailId = row.id
      this.isShow = true
      this.getDetail(this.detailId)
      this.$nextTick(() => {
        this.$refs.Recombination.handleOpenDialog()
      })
    },
    // 修改
    handleEditClaim(row) {
      this.titleId = 2
      this.detailId = row.id
      this.isShow = true
      this.getDetail(this.detailId)
      this.$nextTick(() => {
        this.$refs.Recombination.handleOpenDialog()
      })
    },
    // 右键删除
    handleDeleteClaim(row) {
      this.$confirm('确定删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        ChangePaymentStatus({
          id: row.id,
          action_name: 'delete'
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            // 关闭弹框
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    // 弹框内删除
    handleDeleteAe() {
      this.$confirm('确定删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        ChangePaymentStatus({
          id: this.detailId,
          action_name: 'delete'
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            // 关闭弹框
            this.$refs.Recombination.handleClose()
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    // 导出
    handleExport() {
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.remit_start_time = this.listQuery.time1[0]
        listQuery.remit_end_time = this.listQuery.time1[1]
      } else {
        listQuery.remit_start_time = ''
        listQuery.remit_end_time = ''
      }
      if (this.listQuery.time2 && this.listQuery.time2.length > 0) {
        listQuery.receive_start_time = this.listQuery.time2[0]
        listQuery.receive_end_time = this.listQuery.time2[1]
      } else {
        listQuery.receive_start_time = ''
        listQuery.receive_end_time = ''
      }
      if (this.listQuery.time3 && this.listQuery.time3.length > 0) {
        listQuery.create_start_time = this.listQuery.time3[0]
        listQuery.create_end_time = this.listQuery.time3[1]
      } else {
        listQuery.create_start_time = ''
        listQuery.create_end_time = ''
      }
      ExportReceiveListPage(listQuery).then(res => {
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
    // 查看截图
    handleLookPic(arr) {
      this.file_path = arr
    },
    handleLinkToSign() {
      this.$router.push({
        name: 'initiatingSignature'
      })
    }
  }
}
</script>

<style scoped>
.encloseImg{
    text-align: center;
    width:50px;
    height:50px;
}
.encloseImg >>> .el-icon-circle-close{
    font-size:40px;
    color:#fff;
}
</style>
