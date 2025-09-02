<template>
  <div class="app-tab-container">
    <!-- 资金认领列表 -->
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.order_type" class="filter-item" style="width: 120px;" placeholder="业务类型" filterable @change="handleAccountByType(1)" @keyup.enter.native="handleFilter">
            <el-option v-for="item in order_typeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.claim_status" class="filter-item" clearable style="width: 120px;" placeholder="认领状态" filterable @keyup.enter.native="handleFilter" @change="handleFilter">
            <el-option v-for="item in claim_statusList" :key="item.code" :label="item.name" :value="item.code"/>
          </el-select>
          <el-date-picker v-trim v-model="listQuery.time1" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="打款日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="handleFilter"/>
          <el-input v-trim v-model="listQuery.order_no" placeholder="请输入订单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
          <el-input v-trim v-model="listQuery.remiter_name" placeholder="请输入打款人" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" @change="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">导入流水</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新建</el-button>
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
            <el-row v-if="listQuery.order_type == 1">
              <el-form-item label="无需认领" prop="not_need_claim">
                <el-col :span="12">
                  <el-checkbox v-trim v-model="listQuery.not_need_claim" :true-label="'1'" :false-label="''" @change="handleFilter" @keyup.enter.native="handleFilter"/>
                </el-col>
              </el-form-item>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="收款公司" prop="receivables_company">
                  <el-select v-trim v-model="listQuery.receivables_company" style="width:100%;" clearable filterable placeholder="收款公司" @keyup.enter.native="handleFilter" @change="handleFilter">
                    <el-option v-for="item in collectionCompanyList" :key="item.code" :label="item.name" :value="item.code"/>
                  </el-select>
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
        <!-- 打款日期 -->
        <el-table-column v-if="item.field_code=='receivables_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.receivables_time) }}</span>
          </template>
        </el-table-column>
        <!-- 打款金额 -->
        <el-table-column v-else-if="item.field_code=='total_amount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.total_amount) }}</span>
          </template>
        </el-table-column>
        <!-- 到账金额 -->
        <el-table-column v-else-if="item.field_code=='amount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.amount) }}</span>
            <span v-if="scope.row.not_need_claim === '1'" title="无需认领">
              <i class="el-icon-s-flag" style="color:#70c4f0"></i>
            </i class="el-icon-s-flag" style="color:#70c4f0"></span>
          </template>
        </el-table-column>
        <!-- 打款人/打款账号 -->
        <el-table-column v-else-if="item.field_code=='payer'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.payer }} / {{ scope.row.payer_no }}</span>
          </template>
        </el-table-column>
        <!-- 认领状态 -->
        <el-table-column v-else-if="item.field_code=='status_code'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.status_code == 'ready'" @click="handleGoClaim(scope.row.id)"><Mkstag :type="'primary'">可认领</Mkstag></div>
            <div v-else-if="scope.row.status_code == 'noclaim'"><Mkstag :type="'info'">未认领</Mkstag></div>
            <div v-else-if="scope.row.status_code == 'refused'"><Mkstag :type="'danger'">认领驳回</Mkstag></div>
            <div v-else-if="scope.row.status_code == 'tocheck'"><Mkstag :type="'ready'">待审核入账</Mkstag></div>
            <div v-else-if="scope.row.status_code == 'checked'"><Mkstag :type="'success'">已入账</Mkstag></div>
            <div v-else-if="scope.row.status_code == 'part'"><Mkstag :type="'ready'">部分认领</Mkstag></div>
            <div v-else-if="scope.row.status_code == 'manual'"><Mkstag :type="'ready'">手工认领</Mkstag></div>
            <div v-else></div>
          </template>
        </el-table-column>
        <!-- 上传日期 -->
        <el-table-column v-else-if="item.field_code=='create_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='update_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time) }}</span>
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
        <el-dropdown-item v-if="checkPermissionByMeta('goClaim',this.$route.meta.page_functions)=='9' && (activeTableRow.order_type === '0' ? (activeTableRow.status_code == 'ready' || activeTableRow.status_code == 'noclaim' || activeTableRow.status_code == 'refused') : false)" size="mini" icon="el-icon-edit-outline" @click.native="handleGoClaim(activeTableRow.id)">
          <span>去认领</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('lookFund',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-view" @click.native="handleLookClaim(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('editFund',this.$route.meta.page_functions)=='9'" :disabled="activeTableRow.order_type === '0' ? (activeTableRow.status_code != 'ready' && activeTableRow.status_code != 'noclaim' && activeTableRow.status_code != 'refused'):(activeTableRow.status_code != 'noclaim' && activeTableRow.status_code != 'ready')" size="mini" icon="el-icon-edit" @click.native="handleEditClaim(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('deleteFund',this.$route.meta.page_functions)=='9'" :disabled="activeTableRow.order_type === '0' ? (activeTableRow.status_code != 'ready' && activeTableRow.status_code != 'noclaim' && activeTableRow.status_code != 'refused'):(activeTableRow.status_code != 'noclaim' && activeTableRow.status_code != 'ready')" size="mini" icon="el-icon-delete" @click.native="handleDeleteClaim(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" :height="500" title="操作日志" show-type="text" type="fund_publish_modify" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 导入流水 -->
    <el-dialog :visible.sync="dialogFormVisible1" :append-to-body="true" :close-on-click-modal="false" title="上传" width="1300px">
      <el-form ref="send" label-position="left" label-width="90px" class="flex_start_start">
        <div class="upload-wrapper">
          <el-form-item label="下载模板：">
            <a :href="exampleFile" target="view_window">
            <i class="el-icon-document"></i>点击下载</a>
          </el-form-item>
          <el-form-item label="上传文件：">
            <UploadFile v-if="dialogFormVisible1" id="logo" :files="file_url" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="false" @changeFile="changeFile"/>
          </el-form-item>
        </div>
        <div class="analysis-detail-wrapper">
          <el-form-item label="解析明细：">
            <div class="infinite-list-wrapper">
              <div style="height:200px;margin-bottom: 20px;overflow:auto">
                <ul
                  v-infinite-scroll="getAnalysisDetail"
                  class="infinite-list"
                  infinite-scroll-disabled="analysisDetailDisabled">
                  <li v-for="item in analysisDetailList" :key="item.item" class="list-item">{{ item.item }}{{ item.error_text }}</li>
                </ul>
                <p v-if="analysisDetailLoading">加载中...</p>
                <p v-if="noMore">没有更多</p>
              </div>
              <el-progress :text-inside="true" :stroke-width="20" :percentage="percentage" :format="percentageFormat"/>
            </div>
            <p v-if="analysisDetailCount">
              <span>共处理{{ analysisDetailCount }}条</span>
              <span>已处理{{ analysisDetailSuccess }}</span>
              <span style="color:red;">错误{{ analysisDetailError }}  </span>
            </p>
          </el-form-item>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="analysisDisabled" @click="canCelSave()">取消</el-button>
        <el-button :disabled="analysisDisabled" type="primary" @click="submitSave()">确认上传</el-button>
      </div>
    </el-dialog>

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
        <el-table-column label="打款时间" width="130" prop="pay_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.pay_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="打款人/打款账号" width="160" prop="pay_man" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_man }}</span> /
            <span>{{ scope.row.pay_account }}</span>
          </template>
        </el-table-column>
        <el-table-column label="币种" width="100" prop="pay_currency" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_currency }}</span>
          </template>
        </el-table-column>
        <el-table-column label="打款金额" width="100" prop="pay_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.pay_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="客户网名" width="120" prop="nickname" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.nickname }}</span>
          </template>
        </el-table-column>
        <el-table-column label="收款银行名称" width="120" prop="pay_company_account" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_company_account }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="相关订单号" width="150" prop="src_order_no" align="left">
          <template slot-scope="scope">
            <span v-if="scope.row.src_order_no.length > 0">{{ scope.row.src_order_no.join(',') }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="客商主体" width="120" prop="customer_company_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.customer_company_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="等待时间" width="100" prop="waited_time" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.waited_time }}</span>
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
    <!-- 新增修改 -->
    <Recombination
      ref="Recombination"
      :width="1300"
      :icon-flag="titleId === 3"
      :btn-prev="btnPrev"
      :btn-next="btnNext"
      :is-show-log="false"
      :title="titleRelease"
      top="2vh"
      @handleArrowUp="handleArrowUp"
      @handleArrowDown="handleArrowDown"
      @handleArrowReresh="handleArrowReresh"
      @handleBeforeClose="handleBeforeClose">
      <div v-loading="RecombinationLoading" slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div v-if="show">
            <div v-if="(listQuery.order_type=='1'&&(JSON.stringify(objData)!== '{}'))||titleId === 1 || remit_claim_status_code==='ready' || remit_claim_status_code==='noclaim' || (remit_claim_status_code==='refused' && titleId === 2)" >
              <Aefundrelease
                ref="aefundrelease"
                :order_type="listQuery.order_type"
                :flag="titleId"
                :obj-data="objData"
                :id="detailId"
                @handleCloseByAefund="handleCloseByAefund"
                @handleGoEditAe="handleGoEditAe"
                @handleCheckAEClose="handleCheckAEClose"
                @handleGoClaimAe="handleGoClaimAe"
              />
            </div>
            <!-- 查看 -->
            <div v-if="listQuery.order_type=='0'&&((titleId === 3 && remit_claim_status_code==='refused') || remit_claim_status_code==='tocheck' || remit_claim_status_code==='checked')">
              <LookFundrelease
                ref="lookFundrelease"
                :obj-data="objData"
                @handleSkip="handleSkip"
                @handleCheckClose="handleCheckClose"
                @handleReferList="handleReferList"
              />
            </div>
          </div>

        </transition>
      </div>
    </Recombination>
  </div>
</template>

<script>
import {
  GetReceiveCompanyDDL, // 收款账户
  GetMoneyPublishList, // 资金发布列表
  ImportReceivablesInfoFromFinance, //! 导入流水解析
  GetErroList, //! 导入流水解析
  ConfirmReceivablesStatus, //! 导入流水解析
  UpdateReceivablesStatus, //! 导入流水解析
  GetCustomerRemit, // 去认领弹出框
  ConfirmClaim, // 确认认领
  GetUSBankDDLByType, // 根据业务类型获取收款账号
  GetFinancePublishDetail, // 根据id获取详情
  ChangeFinancePublishStatus, // 删除以及取消认领
  GetRemitStatusDDL // 根据业务类型请求认领状态
} from '@/api/finance'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Mkstag from '@/components/Mkstag'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Aefundrelease from './Aefundrelease'
import LookFundrelease from './LookFundrelease'
import UploadFile from '@/components/UploadFile'
import Recombination from '@/components/Recombination'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'PaymentSource',
  components: {
    Mkstag,
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    Aefundrelease, // 新增编辑组件
    LookFundrelease, // 查看
    UploadFile,
    Recombination, // 包装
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
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      order_typeList: [], //! 业务类型
      claim_statusList: [], //! 收款状态
      collectionList: [], //! 收款账号
      currencyList: [], //! 币种
      list: [],
      activeTableRow: {},
      summaryHeight: 0,
      field_conf: {},
      sum_data: 0,
      dialogFormVisibleClaim: false, // 认领收款
      listLoadingCliam: '', // 认领收款loading
      listClaim: [], // list
      titleRelease: '', // 新增，编辑
      titleId: 1, // 区分新增，修改，查看
      btnPrev: false, // 上一页是否可以点击
      btnNext: false, // 下一页是否可以点击
      detailId: null, // 修改和查看时需使用得id
      objData: {}, // 编辑查看需要的数据
      pre_node: null, // 记录上一条的id
      next_node: null, // 记录下一条的id
      remit_claim_status_code: '', // 状态
      show: false, // 展示
      RecombinationLoading: false, // londing
      //! 导入流水的数据
      dialogFormVisible1: false,
      analysisDetailLoading: false, // 解析明细滚动加载loading
      file_url: '',
      exampleFile:
               process.env.BASE_CDN_API + '/erpapi/Uploads/20200702/%E8%B5%84%E9%87%91%E8%AE%A4%E9%A2%86%E6%A8%A1%E6%9D%BF_c4394ccf-c3b5-4204-b314-3ee82d928957.xls',
      analysisDetailList: [], // 解析明细list
      percentage: 0,
      analysisDetailCount: null,
      analysisDetailError: null,
      analysisDetailSuccess: null,
      total_count: 0,
      guid: '',
      page_size: 20,
      page_no: 1,
      timer: null,
      analysisDisabled: false,
      collectionCompanyList: [] // 收款公司
    }
  },
  computed: {
    noMore() {
      return this.analysisDetailList.length >= this.total_count
    },
    analysisDetailDisabled() {
      return this.analysisDetailLoading || this.noMore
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
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 根据业务类型，请求认领状态的接口
    handleStatusByType() {
      GetRemitStatusDDL({
        type: this.listQuery.order_type
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.claim_statusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 根据业务类型请求账号
    handleAccountByType(type) {
      this.listQuery.claim_status = '' // 切换业务类型置空认领状态
      this.listQuery.not_need_claim = ''
      if (type === 1) {
        this.getList()
      }
      this.handleStatusByType() //! 根据业务类型请求认领状态
      GetUSBankDDLByType({
        type: this.listQuery.order_type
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
      // 收款公司
      GetReceiveCompanyDDL().then(res => {
        if (res.data.res_status_code == 0) {
          this.collectionCompanyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 业务类型
      await GetBaseDataByCodetype({ codetype: 'order_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.order_typeList = response.data.res_content
          this.$set(this.listQuery, 'order_type', this.order_typeList[0].value)
          // this.handleStatusByType() //! 根据业务类型请求认领状态
          this.handleAccountByType(2)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // // 认领状态
      // this.requestCommon('remit_claim_status','claim_statusList');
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
      GetMoneyPublishList(listQuery).then(res => {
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
      GetCustomerRemit({
        publish_id: id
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
          cust_remit_id: id,
          publish_id: this.activeTableRow.id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '确认成功！'
            })
            // 确认完成关闭所有的弹出框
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
    //! 经过查看后刷新列表
    handleReferList() {
      this.getList()
    },
    // 新建
    handleAdd() {
      this.titleId = 1
      this.$set(this, 'remit_claim_status_code', '')
      const objData = {
        receivables_bank_no: ''
      }
      this.objData = objData
      this.titleRelease = '新增资金认领'
      this.show = true
      this.detailId = 0 // 里面保存需要用到的id
      this.RecombinationLoading = false
      this.$refs.Recombination.handleOpenDialog()
    },
    // 修改
    handleEditClaim(row) {
      this.titleId = 2
      this.titleRelease = `编辑资金认领 ID：${row.id}`
      this.detailId = row.id
      this.$refs.Recombination.handleOpenDialog()
      this.getDetail(this.detailId)
    },
    // 关闭新增修改弹出框
    handleCloseByAefund(type) {
      this.$refs.Recombination.handleClose()
      this.show = false
      if (type === 1) {
        this.getList()
      }
    },
    // 关闭
    handleCheckClose() {
      this.$refs.Recombination.handleClose()
    },
    handleCheckAEClose() {
      this.getList()
      this.$refs.Recombination.handleClose()
    },
    // 去修改
    handleGoEditAe() {
      this.titleId = 2
      this.titleRelease = `编辑资金认领 ID：${this.detailId}`
    },
    // 去认领
    handleGoClaimAe() {
      this.handleGoClaim(this.detailId)
    },
    //! 上一条
    handleArrowUp() {
      this.detailId = this.pre_node
      this.getDetail(this.detailId)
      if (this.$refs.lookFundrelease) {
        this.$refs.lookFundrelease.visibleBackAudit = false
        this.$refs.lookFundrelease.visibleAudit = false
      }
    },
    //! 下一条
    handleArrowDown() {
      this.detailId = this.next_node
      this.getDetail(this.detailId)
      if (this.$refs.lookFundrelease) {
        this.$refs.lookFundrelease.visibleBackAudit = false
        this.$refs.lookFundrelease.visibleAudit = false
      }
    },
    //! 刷新
    handleArrowReresh() {
      this.getDetail(this.detailId)
      if (this.$refs.lookFundrelease) {
        this.$refs.lookFundrelease.visibleBackAudit = false
        this.$refs.lookFundrelease.visibleAudit = false
      }
    },
    //! 关闭弹框前
    handleBeforeClose() {
      this.show = false
      // 需要关闭里面的框
      if (this.$refs.lookFundrelease) {
        this.$refs.lookFundrelease.visibleBackAudit = false
        this.$refs.lookFundrelease.visibleAudit = false
      }
    },
    // 跳过直接下一条
    handleSkip() {
      if (this.btnNext) {
        this.detailId = this.next_node
        this.getDetail(this.detailId)
      } else {
        this.$refs.Recombination.handleClose()
      }
    },
    // 查看
    handleLookClaim(row) {
      // 分状态可认领，未认领进行展示
      this.detailId = row.id
      this.titleId = 3
      this.$refs.Recombination.handleOpenDialog()
      this.titleRelease = `资金认领详情 ID：${row.id}`
      this.getDetail(this.detailId)
    },

    // 删除
    handleDeleteClaim(row) {
      this.$confirm('确定删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        ChangeFinancePublishStatus({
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
      this.show = false
      this.RecombinationLoading = true
      GetFinancePublishDetail({
        id,
        ...listQuery
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.show = true
          this.RecombinationLoading = false
          this.objData = res.data.res_content
          const pre_and_next = this.objData.pre_and_next
          const pre_node = pre_and_next.prev_node // 上一条
          const next_node = pre_and_next.next_node // 下一条
          this.$set(this, 'remit_claim_status_code', this.objData.finance_detail.remit_claim_status_code)
          // 标题得实时更改
          if (this.titleId === 2) {
            this.titleRelease = `编辑资金认领 ID：${this.objData.id}`
          } else if (this.titleId === 3) {
            this.titleRelease = `资金认领详情 ID：${this.objData.id}`
          } else {
            this.titleRelease = '新增资金认领'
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
    //! 导入流水
    // 初始化解析数据
    handleClearAnalysisData() {
      this.analysisDetailLoading = false
      this.analysisDetailList = [] // 解析明细list
      this.percentage = 0
      this.analysisDetailCount = null
      this.analysisDetailError = null
      this.analysisDetailSuccess = null
      this.total_count = 0
      this.guid = ''
      this.page_size = 20
      this.page_no = 1
      this.analysisDisabled = false
      clearInterval(this.timer) // 清空计数器
    },
    // 批量发布
    handleUpload() {
      this.dialogFormVisible1 = true
      this.file_url = ''
      this.handleClearAnalysisData()
    },
    // 上传文件
    changeFile(i) {
      this.file_url = i
      if (this.file_url !== '') {
        this.handleImportFile()
      } else {
        this.handleClearAnalysisData()
      }
    },
    percentageFormat(percentage) {
      return `解析进度${percentage}%`
    },
    // 上传解析
    handleImportFile() {
      this.setPercentage()
      this.analysisDetailLoading = true
      this.analysisDisabled = true
      ImportReceivablesInfoFromFinance({ file_path: this.file_url }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.analysisDetailCount = response.data.res_content.count
            this.analysisDetailError = response.data.res_content.error
            this.analysisDetailSuccess = response.data.res_content.success
            this.guid = response.data.res_content.guid
            this.getErroList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 获取解析结果
    getErroList() {
      GetErroList({ batch_number: this.guid, page_size: this.page_size, page_no: this.page_no }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.analysisDisabled = false
            clearInterval(this.timer) // 清空计数器
            this.percentage = 100
            const list = response.data.res_content.data_list
            this.total_count = response.data.res_content.total_count
            this.analysisDetailList = this.analysisDetailList.concat(...list)
            this.analysisDetailLoading = false
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    setPercentage() {
      const that = this
      this.timer = setInterval(function() {
        if (that.percentage <= 90) {
          that.percentage += 2
        }
      }, 500)
    },
    submitSave() {
      ConfirmReceivablesStatus({ show_id: this.guid }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.dialogFormVisible1 = false
            this.$message({
              type: 'success',
              message: '保存成功',
              showClose: true
            })
            this.file_url = ''
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    canCelSave() {
      this.dialogFormVisible1 = false
    },
    // 解析下拉加载
    async getAnalysisDetail() {
      if (this.file_url == '') return
      this.analysisDetailLoading = true
      this.page_no = this.page_no + 1
      await this.getErroList()
    }
  }
  // watch: {
  //     listQuery: {
  //         handler: function(newValue, oldValue) {
  //             this.handleFilter();
  //         },
  //         deep: true
  //     }
  // }
}
</script>

<style lang="scss" scoped>
.analysis-detail-wrapper{
  flex: 1;
}
.analysis-detail-wrapper{
  .infinite-list-wrapper{
    padding: 10px;
    border: 1px solid #EBEEF5;
    .infinite-list{
      width: 100%;
      padding: 0;
      margin: 0;
      list-style: none;
      li{
        color: red;
        width: 100%;
      }
    }
  }
}
</style>
