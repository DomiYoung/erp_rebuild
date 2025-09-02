<!-- 销项发票 -->
<!-- eslint-disable --> <!-- 放在文件最顶部 -->
<template>
  <div class="app-tab-container invoice-container">
    <div v-if="multipleSelection.length===0" class="filter-container ">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="true"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <span style="color:#000;">申请时间</span>
          <span class="filter-item">
            <el-date-picker
              v-model="listQuery.datetime"
              v-trim
              :picker-options="pickerOptions"
              style="width: 220px;"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="——"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              @change="handleFilter"
            />
          </span>
          <el-select
            v-model="listQuery.invoice_status"
            v-trim
            class="filter-item"
            clearable
            style="width: 120px;"
            filterable
            placeholder="开票状态"
            @keyup.enter.native="handleFilter"
            @change="handleFilter"
          >
            <el-option
              v-for="item in invoice_status_list"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.invoice_type"
            v-trim
            class="filter-item"
            clearable
            style="width: 140px;"
            filterable
            placeholder="发票类型"
            @keyup.enter.native="handleFilter"
            @change="handleFilter"
          >
            <el-option
              v-for="item in invoice_type_list"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.invoice_company"
            v-trim
            class="filter-item "
            style="width: 160px;"
            filterable
            clearable
            placeholder="请选择开票组织"
            @keyup.enter.native="handleFilter"
            @change="handleFilter"
          >
            <el-option
              v-for="item in invoice_company_list"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.shop_no"
            v-trim
            clearable
            filterable
            placeholder="选择店铺"

            class="filter-item"
            @change="handleFilter"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in shopList"
              :key="item.shop_no"
              :label="item.shop_name"
              :value="item.shop_no"
            />
          </el-select>
          <el-input
            v-model="listQuery.head_name"
            v-trim
            placeholder="请输入购买方名称"
            clearable
            filterable
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.trade_no"
            v-trim
            placeholder="请输入单号"
            clearable
            filterable
            style="width: 160px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <span class="filter-item">

          </span>
          <el-input
            v-model="listQuery.src_tids"
            v-trim
            placeholder="请输入原始单号"
            class="filter-item"
            style="width: 130px;"
            clearable
            filterable
            @change="handleFilter"
          />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            icon="el-icon-search"
            type="primary"
            class="filter-item primary-btn hasIcon-btn"
            @click="handleFilter"
          />
          <div>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-download"
              @click="handleExport"
            >导出</el-button>
            <el-button
              v-waves
              class="filter-item primary-btn hasIcon-btn"
              round
              type="primary"
              icon="el-icon-upload2"
              @click="handleUpload"
            >导入</el-button>
          </div>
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
                <el-form-item label="申请单号" prop="bill_No">
                  <el-input
                    v-model="listQuery.bill_No"
                    v-trim
                    placeholder="请输入申请单号"
                    clearable
                    filterable
                    @change="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="纳税人识别号" prop="duty_paragraph">
                  <el-input
                    v-model="listQuery.duty_paragraph"
                    v-trim
                    placeholder="请输入纳税人识别号"
                    clearable
                    filterable
                    @change="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="源单类型" prop="invoice_from">
                  <el-select
                    v-model="listQuery.invoice_from"
                    v-trim
                    class="filter-item "
                    style="width: 100%;"
                    filterable
                    placeholder="请选择源单类型"
                    @keyup.enter.native="handleFilter"
                    @change="handleFilter"
                  >
                    <el-option
                      v-for="item in invoice_from_list"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备 注" prop="remark">
                  <el-input
                    v-model="listQuery.remark"
                    v-trim
                    placeholder="请输入备注"
                    clearable
                    filterable
                    @change="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="开票时间" prop="open_time">
                  <el-date-picker
                    v-model="listQuery.open_time"
                    v-trim
                    :picker-options="pickerOptions"
                    style="width: 100%; "
                    type="daterange"
                    value-format="yyyy-MM-dd"
                    range-separator="——"
                    start-placeholder="开票开始日期"
                    end-placeholder="开票结束日期"
                    @change="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="申请平台" prop="account_from">
                  <el-select
                    v-model="listQuery.account_from"
                    v-trim
                    class="filter-item"
                    clearable
                    style="width: 100%;"
                    filterable
                    placeholder="请选择申请平台"
                    @keyup.enter.native="handleFilter"
                    @change="handleFilter"
                  >
                    <el-option
                      v-for="item in account_from_list"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="发票代码" prop="invoice_code">
                  <el-input
                    v-model="listQuery.invoice_code"
                    v-trim
                    placeholder="请输入发票代码"
                    clearable
                    filterable
                    @change="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="发票号码" prop="invoice_no">
                  <el-input
                    v-model="listQuery.invoice_no"
                    v-trim
                    placeholder="请输入发票号码"
                    clearable
                    filterable
                    @change="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="审批状态" prop="output_audit_status">
                  <el-select
                    v-model="listQuery.output_audit_status"
                    v-trim
                    class="filter-item "
                    style="width: 100%;"
                    filterable
                    clearable
                    placeholder="请选择审批状态"
                    @keyup.enter.native="handleFilter"
                    @change="handleFilter"
                  >
                    <el-option
                      v-for="item in output_audit_status_list"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="开票失败备注" prop="faild_remark">
                  <el-input
                    v-model="listQuery.faild_remark"
                    v-trim
                    placeholder="请输入"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-row v-else type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>

        <div class="opr-button-container">
          <el-button
            v-if="checkPermissionByMeta('BusinessBlueinvoice',$route.meta.page_functions)==='9'"
            v-preventReClick
            v-waves
            class="filter-item hasIcon-btn"
            round
            @click="handleBusinessMultipleHaveTaken"
          >设置已取</el-button>
          <el-button
            v-if="checkPermissionByMeta('FinanceBlueinvoice',$route.meta.page_functions)==='9'"
            v-preventReClick
            v-waves
            class="filter-item hasIcon-btn"
            round
            @click="handleFinanceMultipleHaveTaken"
          >设置已取</el-button>
          <el-button
            v-if="checkPermissionByMeta('BusinessBlueinvoice',$route.meta.page_functions)==='9'"
            v-preventReClick
            v-waves
            class="filter-item hasIcon-btn"
            round
            @click="handleMultipleFillinExpressnum"
          >填写单号</el-button>
        </div>
      </el-col>
    </el-row>
    <el-table
      ref="table"
      :key="tableKey"
      v-loading="listLoading"
      :data="list"
      :height="tableHeight"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      header-cell-class-name="headerstyle2"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @row-contextmenu="openMenu"
      @select-all="handleSelectionAllChange"
      @selection-change="handleSelectionChange"
      @row-click="openMenu"
    >
      <el-table-column
        type="selection"
        width="35"
      />
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column
          v-if="item.field_code==='bill_No'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <span v-if="scope.row[item.field_code]" class="blue-invoice"></span>
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>

        <el-table-column
          v-else-if="item.field_code==='invoice_company'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.InvoiceOrg }}</span>
          </template>
        </el-table-column>

        <el-table-column
          v-else-if="item.field_code==='trade_no'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <el-popover :width="filterBoolObj(scope.row.trade_no).length>4?'270':'135'" placement="left" trigger="hover">
              <el-row :gutter="8">
                <el-col
                  v-for="(temp,index) in filterBoolObj(scope.row.trade_no)"
                  :key="index"
                  :span="scope.row.trade_no&&filterBoolObj(scope.row.trade_no).length>4?12:24"
                >
                  {{ temp }}
                </el-col>
              </el-row>
              <span
                v-show="filterBoolObj(scope.row.trade_no)&&filterBoolObj(scope.row.trade_no).length>1"
                slot="reference"
                :class="['primarycolor', 'cp']"
              >
                ({{ filterBoolObj(scope.row.trade_no).length }}){{ filterBoolObj(scope.row.trade_no)[0] }}</span>
            </el-popover>
            <span
              v-show="scope.row.trade_no&&filterBoolObj(scope.row.trade_no).length==1"
              class="primarycolor cp"
            >{{ filterBoolObj(scope.row.trade_no)[0] }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='invoice_code'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='invoice_no'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='invoice_type'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.invoice_type_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='remark'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          show-overflow-tooltip
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='operation_type'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <span v-if="scope.row.operation_type==1">作废</span>
            <span v-else-if="scope.row.operation_type==2">红冲</span>
          </template>
        </el-table-column>
        <!-- 附件 蓝票无 -->
        <el-table-column
          v-else-if="item.field_code==='red_application_form_url'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <el-link
              v-if="scope.row.red_application_form_url"
              :href="cdnUrl+scope.row.red_application_form_url"
              type="primary"
              target="_blank"
            >查看</el-link>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='src_tids'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <div>
              <ContractFile v-if="scope.row.contract_no" :contract-no="scope.row.contract_no" />
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='invoice_status'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <tag v-if="scope.row.invoice_status_name && scope.row.invoice_status !== '08'" :scene="formatInvoiceStatusStyle(scope.row.invoice_status)" size="mini">{{ scope.row.invoice_status_name }}</tag>
            <el-popover trigger="hover" placement="top">
              <p>驳回原因: {{ scope.row.reject_remark }}</p>
              <div slot="reference" class="name-wrapper">
                <tag v-if="scope.row.invoice_status == '08'" :scene="formatInvoiceStatusStyle(scope.row.invoice_status)" size="mini">{{ scope.row.invoice_status_name }}</tag>
              </div>
            </el-popover>
          </template>
        </el-table-column>
        <!-- 开票金额 -->
        <el-table-column
          v-else-if="item.field_code==='trade_amount'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <div>{{ amountFormat(scope.row.trade_amount) }}</div>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code==='open_time'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          :formatter="parseDateTime"
        />
        <el-table-column
          v-else-if="item.field_code==='create_user_name'"
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <div>{{ scope.row.create_user_name }}</div>
            <div>{{ parseTime(scope.row.create_time) }}</div>
          </template>
        </el-table-column>
        <el-table-column
          v-else
          :key="index"
          :label="item.field_name"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item
          v-if="isHaveBusinessBlueinvoicePermission && activeTableRow.ticket_status=='11'"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleHaveTaken(activeTableRow)"
        >
          <span>设置已取</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="isHaveBusinessBlueinvoicePermission && activeTableRow.ticket_status=='12'"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleFillinExpressnum(activeTableRow)"
        >
          <span>填写单号</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="isHaveBusinessBlueinvoicePermission && activeTableRow.ticket_status=='03' && activeTableRow.invoice_type!=0"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleAlterExpressnum(activeTableRow)"
        >
          <span>修改单号</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="isHaveFinanceBlueinvoicePermission && activeTableRow.ticket_status=='10'"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleHaveTaken(activeTableRow)"
        >
          <span>设置已取</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="['01', '07'].includes(activeTableRow.invoice_status)&&[0, 20].includes(activeTableRow.status)"
          size="mini"
          icon="el-icon-refresh-right"
          @click.native="handleGetInvoiceStatus(activeTableRow)"
        >
          <span>获取开票状态</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-tickets">
          <Log
            :id="activeTableRow.id"
            title="操作日志"
            show-type="text"
            type="erpa_customer_invoice_info_tbl"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu
      ref="headerMenu"
      :method="field_conf.function_method"
      :offset-y="80"
      @refresh="getList"
    />
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <!-- 详情 -->
    <Recombination
      :id="detailId"
      ref="Recombination"
      :width="1400"
      :icon-flag="actionType === 'detail'"
      :btn-prev="btnPrev"
      :btn-next="btnNext"
      :is-show-log="false"
      :title="titleName"
      top="2vh"
      @handleArrowUp="handleArrowUp"
      @handleArrowDown="handleArrowDown"
      @handleArrowReresh="handleArrowReresh"
    >
      <span slot="title-wrapper">
        <tag :scene="formatInvoiceStatusStyle(formdata.invoice_status)" size="mini" style="font-size:13px;">{{ formdata.invoice_status_name }}</tag>
      </span>
      <div slot="body" v-loading="detailLoading">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <OutputInvoiceDetail
            :formdata="formdata"
            :action-type="actionType"
            :type-to-invoice="typeToInvoice"
            @handleCloseDialog="handleCloseDialog"
            @handleGetList="handleGetList"
            @handleArrowReresh="handleArrowReresh"
          />
        </transition>
      </div>
    </Recombination>
    <!-- 填写/修改单号 -->
    <InvoiceSend
      ref="InvoiceSend"
      :invoice-id="invoiceId"
      :expressage-rule-form="expressageRuleForm"
      :expressage-type="expressageType"
      @handleGetList="handleGetList"
      @handleArrowReresh="handleArrowReresh"
    />
    <!-- 驳回 -->
    <InvoiceReject ref="InvoiceReject" :invoice-id="invoiceId" @handleGetList="handleGetList" />
    <!-- 开票 -->
    <InvoicingCode ref="InvoicingCode" :invoice-id="invoiceId" @handleGetList="handleGetList" />
    <!-- 作废 -->
    <InvoiceDestroy
      ref="InvoiceDestroy"
      :invoice-id="invoiceId"
      :invoice-no="invoiceNo"
      @handleGetList="handleGetList"
    />
    <!-- 导入 -->
    <UploadTemplate
      ref="uploadTemplate"
      :example-file-url="exampleFile"
      :example-file-name="exampleFileName"
      :max-files="1"
      @submitFile="submitFile"
    />
  </div>
</template>
<script>
/* eslint-disable */
import {
  GetSalesInvoice,
  GetSourceOrderType,
  GetInvoiceDetails,
  SetAlreadyGetRedInvoice,
  RequestInvoice,
  CancelInvoice,
  SetCancelInvoice,
  ApproveFXInvoice,
  GetEInvoiceInfo

} from '@/api/invoiceManagement'
import { GetShopByUser, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import ContractFile from '@/components/ContractFile'
import Log from '@/components/Log'
import OutputInvoiceDetail from './OutputInvoiceDetail'
import Recombination from '@/components/Recombination'
import InvoiceSend from './InvoiceSend'
import InvoiceReject from './InvoiceReject'
import InvoicingCode from './InvoicingCode'
import InvoiceDestroy from './InvoiceDestroy'
import { ImportSalesInvoice } from '@/api/invoiceManagement'
import UploadTemplate from '@/components/UploadTemplate'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'OutputInvoice',
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, Log, ContractFile, OutputInvoiceDetail, Recombination, InvoiceSend, InvoiceReject, InvoicingCode, InvoiceDestroy, UploadTemplate },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    var newdate = parseTime(new Date(), '{y}-{m}-{d}')
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        invoice_type: '',
        invoice_status: '',
        datetime: [newdate, newdate],
        export_excel: 0,
        bill_No: '',
        open_time: [],
        invoice_from: null,
        src_tids: '',
        account_from: '',
        invoice_code: '',
        invoice_no: '',
        remark: '',
        duty_paragraph: '',
        operation_type: null
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      formdata: {},
      rules: {},
      btnNext: null,
      btnPrev: null,
      detailId: null,
      bill_No: null,
      titleName: '',
      invoiceId: null,
      invoiceNo: '',
      expressageRuleForm: {},
      detailLoading: false,
      actionType: 'detail',
      typeToInvoice: 'blueinvoice',
      expressageType: 'create',
      pickerOptions: {
        shortcuts: [
          {
            text: '今天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近3天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 3)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近7天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近30天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            }
          }
        ]
      },
      invoice_type_list: [],
      invoice_status_style: Object.freeze([ // 开票状态对应class
        { value: '01', label: '待处理', scene: 'primary' },
        { value: '04', label: '已完成', scene: 'success' },
        { value: '10', label: '待取票', scene: 'wait' },
        { value: '08', label: '待取票', scene: 'danger' },
        { value: '11', label: '取票待确认', scene: 'wait' },
        { value: '12', label: '待邮寄', scene: 'wait' },
        { value: '13', label: '已取消', scene: 'finish' }
      ]),
      invoice_status_list: [], // 开票状态
      invoice_company_list: Object.freeze([]), // 开票组织
      account_from_list: [], // 申请平台
      invoice_from_list: [], // 源单类型
      shopList: [],
      exampleFile:
        process.env.BASE_Download_API + 'Templates/销项发票导入模板.xlsx',
      exampleFileName: '销项发票导入模板', // 模板导入实例文件名称
      uploadFormdata: {
        path: ''
      },
      multipleSelection: [],
      output_audit_status_list: [] // 审批状态
    }
  },
  computed: {
    formatInvoiceStatusStyle() {
      return function(value) {
        let scene = ''
        for (let i = 0; i < this.invoice_status_style.length; i++) {
          const element = this.invoice_status_style[i]
          if (element.value == value) {
            scene = element.scene
          }
        }
        return scene !== '' ? scene : 'primary'
      }
    },
    isHaveBusinessBlueinvoicePermission() {
      return this.checkPermissionByMeta('BusinessBlueinvoice', this.$route.meta.page_functions) == '9'
    },
    isHaveFinanceBlueinvoicePermission() {
      return this.checkPermissionByMeta('FinanceBlueinvoice', this.$route.meta.page_functions) == '9'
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
    filterBoolObj(obj) {
      // 字符串用逗号分隔
      return obj ? obj.indexOf(',') > 0 ? obj.split(',') : [obj] : []
    },
    initListQuery() {
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.datetime && this.listQuery.datetime.length > 0) {
        listQuery.datetime_from = this.listQuery.datetime[0] + ' 00:00:00'
        listQuery.datetime_to = this.listQuery.datetime[1] + ' 23:59:59'
      } else {
        listQuery.datetime_from = ''
        listQuery.datetime_to = ''
      }
      if (this.listQuery.open_time && this.listQuery.open_time.length > 0) {
        listQuery.open_time_from = this.listQuery.open_time[0] + ' 00:00:00'
        listQuery.open_time_to = this.listQuery.open_time[1] + ' 23:59:59'
      } else {
        listQuery.open_time_from = ''
        listQuery.open_time_to = ''
      }
      return listQuery
    },
    // 获取列表
    getList() {
      this.listLoading = true
      const listQuery = this.initListQuery()
      GetSalesInvoice(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          this.$nextTick(() => {
            this.$refs.table && this.$refs.table.doLayout()
            this.$refs.table.bodyWrapper.scrollTop = 0
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetSourceOrderType({ code_type: 'source_order_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.invoice_from_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'platform_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.account_from_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'invoice_company' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.invoice_company_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'erpa_customer_invoice_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.invoice_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetSourceOrderType({ code_type: 'blue_operation_status' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.invoice_status_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataByCodetype({ codetype: 'output_audit_status' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.output_audit_status_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleSelectionAllChange(val) {
      this.multipleSelection = val
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    closeFloatHeader() {
      this.$refs['table'].clearSelection()
    },
    // 取消开票
    handleCancelInvoice(row) {
      this.$confirm('确认取消开票？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '我再想想',
        type: 'warning'
      }).then(() => {
        CancelInvoice({ id: row.id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '提交成功!'
            })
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
          message: '已取消操作'
        })
      })
    },
    // 提交开票
    handleSubInvoicing(row) {
      this.$confirm('确认提交开票？', '提示', {
        confirmButtonText: '确认',
        cancelButtonText: '我再想想',
        type: 'warning'
      }).then(() => {
        RequestInvoice({ id: row.id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '提交成功!'
            })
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
          message: '已取消操作'
        })
      })
    },
    // 开票
    handleAlreadyOpenInvoice() {
      this.$refs.InvoicingCode.handleOpen()
    },
    handleReject() { // 驳回
      this.$refs.InvoiceReject.handleOpen()
    },

    /**
     * @description: 审批通过
     * @return {*}
     */
    handleApprovalInvoice(row) {
      this.$confirm('确定审批通过吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        ApproveFXInvoice({ id: row.id }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '审批成功!'
            })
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
          message: '已取消操作'
        })
      })
    },
    // 撤回
    handleRollback(row) {
      this.$confirm('撤回后将会返回上一层状态，确定吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '我再想想',
        type: 'warning'
      }).then(() => {
        SetCancelInvoice({ id: row.id, red_rush: 0 }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '撤回成功!'
            })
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
          message: '已取消操作'
        })
      })
    },
    // 设置已取调用接口
    handleSetAlreadyGetRedInvoice(data) {
      SetAlreadyGetRedInvoice(data).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '设置成功!'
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
    // 设置已取
    handleHaveTaken(row) {
      this.$confirm('确认设置已取？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '我再想想',
        type: 'warning'
      }).then(() => {
        this.handleSetAlreadyGetRedInvoice({ id: row.id })
      }).catch(() => {})
    },
    // 业务批量设置已取
    handleBusinessMultipleHaveTaken() {
      // 必须为 -> 待取票状态
      let statusCheck = true
      for (let i = 0; i < this.multipleSelection.length; i++) {
        const element = this.multipleSelection[i]
        if (element.invoice_status !== '11') {
          statusCheck = false
          break
        }
      }
      if (!statusCheck) {
        return this.$message({
          type: 'error',
          message: '必须勾选取票待确认状态票据'
        })
      }

      const ids = this.multipleSelection.map(item => item.id)
      const data = { invoice_ids: ids.join(',') }
      this.handleSetAlreadyGetRedInvoice(data)
    },
    // 财务批量设置已取
    handleFinanceMultipleHaveTaken() {
      // 必须为 -> 待取票状态
      let statusCheck = true
      for (let i = 0; i < this.multipleSelection.length; i++) {
        const element = this.multipleSelection[i]
        if (element.invoice_status !== '10') {
          statusCheck = false
          break
        }
      }
      if (!statusCheck) {
        return this.$message({
          type: 'error',
          message: '必须勾选待取票状态票据'
        })
      }

      const ids = this.multipleSelection.map(item => item.id)
      const data = { invoice_ids: ids.join(',') }
      this.handleSetAlreadyGetRedInvoice(data)
    },
    // 填写快递单号
    handleFillinExpressnum(row) {
      this.expressageType = 'create'
      this.expressageRuleForm = {
        id: row.id,
        express_type: '',
        express_company_name: '',
        express_order_no: ''
      }
      this.$refs.InvoiceSend.handleOpen()
    },
    // 批量填写快递单号
    handleMultipleFillinExpressnum() {
      // 必须为 -> 待邮寄状态
      let statusCheck = true
      let invoiceCompanyCheck = true
      let headNameCheck = true
      for (let i = 0; i < this.multipleSelection.length; i++) {
        const element = this.multipleSelection[i]
        if (element.invoice_status !== '12') {
          statusCheck = false
          break
        } else if (element.invoice_company !== this.multipleSelection[0].invoice_company) {
          invoiceCompanyCheck = false
          break
        } else if (element.head_name !== this.multipleSelection[0].head_name) {
          headNameCheck = false
          break
        }
      }
      if (!statusCheck) {
        return this.$message({
          type: 'error',
          message: '必须勾选待邮寄状态票据'
        })
      } else if (!invoiceCompanyCheck) {
        return this.$message({
          type: 'error',
          message: '开票组织必须一致'
        })
      } else if (!headNameCheck) {
        return this.$message({
          type: 'error',
          message: '购买方必须一致'
        })
      }

      const ids = this.multipleSelection.map(item => item.id)
      this.expressageType = 'create'
      this.expressageRuleForm = {
        id: ids.join(','),
        express_type: '',
        express_company_name: '',
        express_order_no: ''
      }
      this.$refs.InvoiceSend.handleOpen()
    },
    // 修改单号
    handleAlterExpressnum(row) {
      this.expressageRuleForm.id = row.id
      this.$set(this.expressageRuleForm, 'express_company_name', row.express_company_name ? row.express_company_name : '')
      this.$set(this.expressageRuleForm, 'express_order_no', row.express_order_no ? row.express_order_no : '')
      this.$set(this.expressageRuleForm, 'express_type', row.express_type ? row.express_type : '')
      this.expressageType = 'edit'
      this.$refs.InvoiceSend.handleOpen()
    },
    // 作废发票
    handleDestroyInvoice(row) {
      this.invoiceNo = row.bill_No ? row.bill_No : ''
      this.$refs.InvoiceDestroy.handleOpen()
    },
    // 详情
    async handleDetail(row) {
      this.actionType = 'detail' // 传给子组件
      this.titleName = `发票详情 ID:${row.bill_No}`
      this.$refs.Recombination.handleOpenDialog()
      const listQuery = this.initListQuery()
      await this.$nextTick()
      await this.getDetail(row.id, 0, {
        next: this.btnNext,
        prev: this.btnPrev,
        ...listQuery
      })
      this.detailId = row.id
      this.bill_No = row.bill_No
    },

    // 获取开票状态
    handleGetInvoiceStatus(row) {
      const params = {
        id: row.id
      }
      GetEInvoiceInfo(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功!'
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

    // 上一条数据
    async handleArrowUp() {
      const listQuery = this.initListQuery()
      await this.getDetail(this.detailId, -1, listQuery)
      this.$nextTick(() => {
        this.titleName = `发票详情 ID:${this.bill_No}`
      })
    },
    // 下一条数据
    async handleArrowDown() {
      const listQuery = this.initListQuery()
      await this.getDetail(this.detailId, 1, listQuery)
      this.$nextTick(() => {
        this.titleName = `发票详情 ID:${this.bill_No}`
      })
    },
    // 刷新
    async handleArrowReresh() {
      const listQuery = this.initListQuery()
      await this.getDetail(this.detailId, 0, {
        ...listQuery,
        next: this.btnNext,
        prev: this.btnPrev
      })
      this.$nextTick(() => {
        this.titleName = `发票详情 ID:${this.bill_No}`
      })
    },
    handleGetList(value) {
      this.getList()
      if (value == 'close') {
        this.$refs.InvoiceSend.handleClose()
      }
    },
    handleCloseDialog(type) {
      this.$refs.Recombination.handleClose()
      if (type === 'doGetList') this.getList()
    },
    // 请求详情
    async getDetail(id, offset, listQuery = {}) {
      if (offset == 0) {
        delete listQuery.invoice_status
      }
      this.detailLoading = true
      await GetInvoiceDetails({
        id,
        offset,
        red_rush: 0,
        export_excel: 0,
        ...listQuery
      }).then(res => {
        this.detailLoading = false
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          this.formdata = data.data // 传入子组件
          if (this.formdata.invoice_status == '01') {
            this.formdata.code_list.push({ type: 'add' })
          }
          this.btnNext = data.next
          this.btnPrev = data.prev
          this.detailId = data.data.id
          this.bill_No = data.data.bill_No ? data.data.bill_No : ''
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleExport() {
      const listQuery = this.initListQuery()
      GetSalesInvoice({
        ...listQuery,
        export_excel: '1'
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.invoiceId = this.activeTableRow.id
      this.list.forEach((item, index) => {
        if (row.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(
        this.list.length,
        this.listQuery.page_no,
        this.listQuery.page_size,
        this.listindex,
        this.total
      );
      [this.btnPrev, this.btnNext] = arr
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    parseTime,
    amountFormat,
    parseDateTime(row, column) {
      if (column.property === 'open_time') return parseTime(row.open_time, '{y}-{m}-{d}')
    },
    checkPermissionByMeta,
    handleUpload() {
      this.uploadFormdata.path = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    changeFile(i) {
      this.uploadFormdata.path = i
    },
    submitFile(path) {
      this.uploadFormdata.path = path
      ImportSalesInvoice(this.uploadFormdata)
        .then(res => {
          if (+res.data.res_status_code === 0) {
            if (res.data.res_message) {
              this.$message({
                type: 'warning',
                message: res.data.res_message
              })
            } else {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
            }
            this.$refs.uploadTemplate.handleClose()
            const skulist = res.data.res_content
            this.$set(this.formdata, 'skuinfos', [])
            this.$set(this.formdata, 'skuinfos', skulist)
            this.skuListOpr([])
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    }
  }
}
</script>

<style lang="scss" scoped>
  .blue-invoice {
    display: inline-block;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #2E8FF4;
    vertical-align: text-bottom;
  }
  .text-ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: inline-block;
    width: 100%;
  }
  .invoice-container{
    padding-top: 10px;
  }
</style>
