<!-- 分销下单|订单列表 -->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <!-- <el-switch
                  v-trim v-model="listQuery.IsExamine"
                  active-color="#13ce66"
                  inactive-text="查看待办"
                  :active-value="1"
                  :inactive-value="0"
                  inactive-color="#ff4949">
                </el-switch> -->
          <el-checkbox v-trim v-if="$route.query.from" :true-label="1" :false-label="0" v-model="listQuery.IsExamine" class="filter-item">查看待办</el-checkbox>
          <span style="font-size:12px;vertical-align: text-top;">建单时间</span>
          <!-- <el-select v-trim v-model='days' class="filter-item" placeholder='天数' style="width:100px;">
                    <el-option v-for="item in daysList" :key="item.value" :label="item.name" :value="item.value">
                    </el-option>
                </el-select> -->
          <span class="filter-item date-picker-smaller">
            <el-date-picker
              v-trim
              v-model="time1"
              :picker-options="pickerOptions"
              type="daterange"
              size="mini"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              range-separator="至"
              style="width:210px"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              @keyup.enter.native="handleFilter"
              @change="changeCreateTime" />
          </span>
          <!-- <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="time1" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" @change="changeCreateTime" @keyup.enter.native="handleFilter" range-separator="——" start-placeholder="打款日期" end-placeholder="结束日期">
                </el-date-picker> -->
          <el-select v-trim v-model="listQuery.trade_status" class="filter-item" style="width: 130px;" clearable placeholder="请选择订单状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in order_status_list" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.invoice_status" class="filter-item" style="width: 130px;" clearable placeholder="请选择开票状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in invoiceStatusList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input v-trim v-model="listQuery.trade_no" placeholder="请输入订单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.buyer_nick" placeholder="请输入客户网名" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入商品编码，多个请用，隔开" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
          </div>
          <div>
            <el-button
              v-waves
              v-if="checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions)=='9'"
              class="filter-item"
              type="primary"
              style="width:93px"
              icon="el-icon-plus"
              @click="handleCreateOrder">创建订单</el-button>
            <el-button
              v-waves
              v-if="checkPermissionByMeta('multipleImportCheck',this.$route.meta.page_functions)=='9'"
              class="filter-item"
              type="primary"
              style="width:93px"
              icon="el-icon-upload"
              @click="handleMultipleImportOrder">批量导单</el-button>
            <el-button
              v-waves
              v-if="checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions)=='9'"
              :disabled="multipleSelection.length==0"
              class="filter-item"
              type="primary"
              style="width:93px"
              icon="el-icon-finished"
              @click="handleMakeCollections">申请收款</el-button>
            <el-button
              v-waves
              :disabled="!isDisabledMultipleSubmitReview"
              class="filter-item"
              type="primary"
              style="width:120px"
              icon="el-icon-s-custom"
              @click="handleMultipleSubmitReview">批量提交审核</el-button>
            <el-button
              v-waves
              v-if="checkPermissionByMeta('ApplyForInvocePermission',this.$route.meta.page_functions)=='9'"
              :disabled="!isDisabledApplyForInvoce"
              :loading="ApplyForInvoceLoading"
              class="filter-item"
              type="primary"
              style="width:85px"
              @click="handleBatchApplyForInvoce">申请开票</el-button>
            <el-dropdown trigger="click" style="vertical-align:text-top;font-size:12px;margin-left:10px;">
              <span class="el-dropdown-link">
                更多操作
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel(1)">导出EXCEL</el-dropdown-item>
                <el-dropdown-item icon="el-icon-s-finance" @click.native="handleAddPay">预充值</el-dropdown-item>
                <el-dropdown-item :disabled="exportFinaceCheckExcelFlag" :icon="exportFinaceCheckExcelFlag? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel(2)">强制财审下载</el-dropdown-item>
                <el-dropdown-item :disabled="statusType" @click.native="suspendProcessing">暂不处理</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="结算类型" prop="settlement_type">
                  <el-select v-trim v-model="listQuery.settlement_type" class="w100" clearable filterable placeholder="请选择结算类型" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in settlement_type_list" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="店铺名称" prop="shop_no">
                  <el-select v-trim v-model="listQuery.shop_no" class="w100" clearable multiple filterable collapse-tags placeholder="请选择店铺名称" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in shop_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" class="w100" clearable filterable placeholder="请选择发货仓库" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in wareHouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="客户主体" prop="company_id">
                  <ChooseMain :nc-name.sync="listQuery.company_name" :nc-code.sync="listQuery.company_code" :nc-id.sync="listQuery.company_id" :is-check-link="false" :is-filter="true" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="合同号" prop="contract_no">
                  <el-input v-trim v-model="listQuery.contract_no" placeholder="请输入合同号" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="收款状态" prop="receipt_confirm_status">
                  <el-select v-trim v-model="listQuery.receipt_confirm_status" multiple class="w100" clearable filterable placeholder="请选择收款状态（多选）" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in paymentList" :key="item.id" :label="item.value" :value="item.id" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable placeholder="币种" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="建单人" prop="create_user_id">
                  <el-select v-trim v-model="listQuery.create_user_id" class="w100" clearable filterable placeholder="请选择建单人" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in create_user_list" :key="item.user_id" :label="item.user_name" :value="item.user_id" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12" style="display:none;">
                <el-form-item label="开票状态" prop="receive_account">
                  <el-select v-trim v-model="listQuery.receive_account" class="w100" clearable filterable placeholder="请选择开票状态（多选）" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in receiveAccountList" :key="item.code" :label="item.name" :value="item.code" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="姓名" prop="receiver_name">
                  <el-input v-trim v-model="listQuery.receiver_name" placeholder="请输入收件人姓名" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="收件地址" prop="receiver_address">
                  <el-input v-trim v-model="listQuery.receiver_address" placeholder="请输入收件地址" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="收件电话" prop="receiver_mobile">
                  <el-input v-trim v-model="listQuery.receiver_mobile" placeholder="请输入收件人电话" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="物流公司" prop="logistics_code">
                  <el-select v-trim v-model="listQuery.logistics_code" class="w100" clearable filterable placeholder="请选择物流公司" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in logisticCompanysList" :key="item.logistics_no" :label="item.logistics_name" :value="item.logistics_no" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="物流单号" prop="logistics_no">
                  <el-input v-trim v-model="listQuery.logistics_no" placeholder="请输入物流单号" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="业务员" prop="salesman_user_id">
                  <el-select v-trim v-model="listQuery.salesman_user_id" class="w100" clearable filterable placeholder="请选择业务员" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in salesman_user_id_list" :key="item.id" :label="item.user_name" :value="item.id" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="更新人" prop="update_user_id">
                  <el-select v-trim v-model="listQuery.update_user_id" class="w100" clearable filterable placeholder="请选择最近更新人" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in updateUserList" :key="item.user_id" :label="item.user_name" :value="item.user_id" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="更新日期" prop="update_time">
                  <el-date-picker v-trim v-model="update_time" value-format="yyyy-MM-dd" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="客户订单号" prop="client_order">
                  <el-input v-trim v-model="listQuery.client_order" placeholder="请输入客户订单号" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col>
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请输入备注" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col>
                <el-form-item label="" prop="is_compel">
                  <el-checkbox v-trim :true-label="1" :false-label="0" v-model="listQuery.is_compel" class="filter-item">强制财审</el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table :key="2" :data="headerTableData" :show-header="false" :row-style="{height: '50px'}" fit border>
      <el-table-column label="订单号" prop="refund_amount_total" align="right" width="280">
        <template slot-scope="scope">
          <span class="table-tota-info">
            <span>应收款</span>
          <b class="ft18">{{ amountFormat(scope.row.origin_paid_total) }}</b> 元</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" prop="refund_amount_total" align="right" width="280">
        <template slot-scope="scope">
          <span class="table-tota-info">
            <span>已收款</span>
          <b class="ft18">{{ amountFormat(scope.row.received_amount_total) }}</b> 元</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" prop="refund_amount_total" align="right" width="280">
        <template slot-scope="scope">
          <span class="table-tota-info">
            <span>未收款</span>
          <b class="ft18">{{ amountFormat(scope.row.un_received_amount_total) }}</b> 元</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" prop="refund_amount_total" align="right" width="280">
        <template slot-scope="scope">
          <span class="table-tota-info">
            <span>应退款</span>
          <b class="ft18">{{ amountFormat(scope.row.refund_amount_total) }}</b> 元</span>
        </template>
      </el-table-column>
    </el-table>
    <!-- 列表合计功能 -->
    <!-- :summary-method="summaries" show-summary  -->

    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @header-contextmenu="openHeaderMenu"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="45" />
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='trade_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>
              <span ref="list-copy" title="点击复制" style="cursor:pointer;" @click="handleCopy($event)">{{ scope.row.trade_no }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='wdt_trade_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-popover :width="scope.row.wdt_trade_no.split(',').length>4?'270':'135'" placement="left" trigger="hover">
              <el-row :gutter="8">
                <el-col v-for="(item,index) in scope.row.wdt_trade_no.split(',')" :key="index" :span="scope.row.wdt_trade_no.split(',').length>4?12:24">{{ item }}</el-col>
              </el-row>
              <span v-show="scope.row.wdt_trade_no&&scope.row.wdt_trade_no.split(',').length>1" slot="reference" class="primarycolor cp"> ({{ scope.row.wdt_trade_no.split(',').length }}){{ scope.row.wdt_trade_no.split(',')[0] }}</span>
            </el-popover>
            <span v-show="scope.row.wdt_trade_no&&scope.row.wdt_trade_no.split(',').length==1" class="primarycolor cp">{{ scope.row.wdt_trade_no.split(',')[0] }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='buyer_nick'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span :title="scope.row.buyer_nick" class="omit">{{ scope.row.buyer_nick }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='trade_status'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.notdispose == 1 && scope.row.trade_status == 0">暂不处理</el-tag>
            <el-tag v-if="scope.row.trade_status == 0 && scope.row.notdispose != 1">草稿</el-tag>
            <!-- 预定 虚拟单使用 -->
            <!-- <el-tag v-if="scope.row.trade_status == 1">预定</el-tag> -->
            <el-tag v-if="scope.row.trade_status == 5" type="info">已作废</el-tag>
            <!-- 审核中 -->
            <el-tag v-if="scope.row.trade_status == 10">待一级客审</el-tag>
            <el-tag v-if="scope.row.trade_status == 15" :title="scope.row.review_comments" type="danger">
              一级客审驳回
            </el-tag>
            <el-tag v-if="scope.row.trade_status == 20" :title="scope.row.review_comments">
              待二级客审
            </el-tag>
            <el-tag v-if="scope.row.trade_status == 22" type="danger">二级客审驳回</el-tag>
            <el-tag v-if="scope.row.trade_status == 25&&+scope.row.is_automatic_scanning!==1">待财审</el-tag>
            <el-popover v-if="scope.row.trade_status == 25&&+scope.row.is_automatic_scanning===1" :width="300" popper-class="trade_status-tooltip-container" placement="right" trigger="hover" @show="getUnpassMessageDetail(scope.row)">
              <div v-loading="unpassMessageLoading">
                <el-row>
                  <el-col :span="24">自动财审未通过，{{ parseTime(finace_unpass_execute_time) }}</el-col>
                </el-row>
                <el-row v-for="item in unpassMessage" :key="item.id">
                  <el-col :span="8">{{ item.error_type_name }}</el-col>
                  <el-col :span="16">{{ item.error_msg }}</el-col>
                </el-row>
              </div>
              <el-tag slot="reference" :title="scope.row.review_comments" type="danger">
                待财审
                <i class="el-icon-warning addcolor" style="margin-left: 2px;vertical-align: middle;font-size: 13px;"></i>
              </el-tag>
            </el-popover>
            <el-tag v-if="scope.row.trade_status == 30">已审核</el-tag>
            <el-tag v-if="scope.row.trade_status == 35" :title="scope.row.push_message" type="danger">推单失败</el-tag>
            <el-tag v-if="scope.row.trade_status == 40">待发货</el-tag>
            <el-tag v-if="scope.row.trade_status == 50">已发货</el-tag>
            <el-tag v-if="scope.row.trade_status == 60" type="success">已完成</el-tag>
            <div></div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='settlement_type'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>
              <span v-if="scope.row.settlement_type == 0">先款后货</span>
              <span v-if="scope.row.settlement_type == 1" :style="scope.row.credit_alert_flag == 1? 'color:red' : ''">先货后款</span>
              <i v-if="scope.row.credit_alert_flag == 1 && scope.row.settlement_type == 1" class="el-icon-warning addcolor" :title="scope.row.credit_alert_flag_message" style="vertical-align: middle;font-size:13px;"></i>
              <i v-if="scope.row.credit_alert_flag == 0 && scope.row.settlement_type == 1" class="el-icon-success minuscolor" :title="scope.row.credit_alert_flag_message"  style="vertical-align: middle;font-size:13px;"></i>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='shop_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" width="200px">
          <!-- :min-width="item.field_width?item.field_width:''" -->
          <template slot-scope="scope">
            <div class="flex_between_center">
              <span class="omit">{{ scope.row.shop_name }}</span>
              <a @click="handleCopyContent(scope.row)"> 复制配货单</a>
            </div>

          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='warehouse_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span class="omit">{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='contract_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div class="flex_between_center">
              <div>
                <div>{{ scope.row.company_name }}</div>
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
        <el-table-column v-if="item.field_code=='receipt_confirm_status'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.receipt_confirm_status == 0" type="danger">未收款</el-tag>
            <el-tag v-if="scope.row.receipt_confirm_status == 10" type="primary">部分收款待确认</el-tag>
            <el-tag v-if="scope.row.receipt_confirm_status == 20" type="primary">收款待确认</el-tag>
            <el-tag v-if="scope.row.receipt_confirm_status == 30" type="warning">部分收款</el-tag>
            <el-tag v-if="scope.row.receipt_confirm_status == 40" type="success">全部收款</el-tag>
          </template>
        </el-table-column>
        <!-- 开票状态 -->
        <el-table-column v-if="item.field_code=='invoice_status_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.invoice_status_name }}</span>
          </template>
        </el-table-column>
        <!-- 票据号 -->
        <el-table-column v-if="item.field_code=='invoice_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.invoice_no }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='currency_code'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.currency_code }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='goods_cost'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div :title="'¥ '+amountFormat(scope.row.goods_cost)">{{ amountFormat(scope.row.origin_goods_cost) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='post_cost'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div :title="'¥ '+amountFormat(scope.row.post_cost)">{{ amountFormat(scope.row.origin_post_cost) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='discount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div :title="'¥ '+amountFormat(scope.row.discount)">{{ amountFormat(scope.row.origin_discount) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='paid'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div :title="'¥ '+amountFormat(scope.row.paid)">{{ amountFormat(scope.row.origin_paid) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='un_received_amount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>{{ amountFormat(scope.row.un_received_amount) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='receiver_area'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_name }}</span>
            <span>{{ scope.row.receiver_province }}{{ scope.row.receiver_city }}{{ scope.row.receiver_district }}{{ scope.row.receiver_address }}</span>
            <span>{{ scope.row.receiver_mobile }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='trade_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <a target="_blank" rel="noopener noreferrer" @click="handleDownLoadDetail(scope.row.trade_no)">下载明细</a>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='remark'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='salesman'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.salesman }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='create_user_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
            <div>{{ parseTime(scope.row.trade_time) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='update_user_id'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.update_user_name }}</span>
            <div>{{ parseTime(scope.row.update_time) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='client_order'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.client_order }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList" />
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <!-- a、订单状态“已发货”、“已完成”
        b、开票状态“未开票”、“已红冲”、“已驳回”
        c、店铺：FX|缙嘉（一般贸易）、FX|缙嘉线下渠道、FX|缙嘉（国际）、FX|上海芳莘（出口）
        d、交易币种：CNY -->
        <!--   -->
        <el-dropdown-item v-if="(checkPermissionByMeta('ApplyForInvocePermission',this.$route.meta.page_functions)=='9')&&(activeTableRow.trade_status === '50' || activeTableRow.trade_status === '60')&&(activeTableRow.invoice_status === '01'||activeTableRow.invoice_status === '07' ||activeTableRow.invoice_status === '05') &&(activeTableRow.shop_no === '143'||activeTableRow.shop_no === '709' || activeTableRow.shop_no === '713' && activeTableRow.shop_no === '735')&& activeTableRow.currency_code === 'CNY'" size="mini" icon="el-icon-edit" @click.native="handleApplyForInvoce(activeTableRow)">
          <span>申请开票</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.invoice_status === '04'" size="mini" icon="el-icon-edit" @click.native="handleRedOffsetInvoice(activeTableRow)">
          <span>红冲发票</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.invoice_status === '02' || activeTableRow.invoice_status === '06'" size="mini" icon="el-icon-edit" @click.native="handleCancleForInvoce(activeTableRow)">
          <span>取消开票</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="(activeTableRow.trade_status == 0 || activeTableRow.trade_status == 15 || activeTableRow.trade_status == 22)" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="(activeTableRow.trade_status == 0 || activeTableRow.trade_status == 15 || activeTableRow.trade_status == 22) && activeTableRow.shop_no!='131'" size="mini" icon="el-icon-position" @click.native="handleSubmitCustomerCheck(activeTableRow)">
          <span>提交审核</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.HasPower>0&&(checkPermissionByMeta('financeCheck',this.$route.meta.page_functions)=='9' && activeTableRow.trade_status == 25)" size="mini" icon="el-icon-position" @click.native="handleForceFinanceCheck(activeTableRow)">
          <span>强制财审</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="(activeTableRow.trade_status == 0 || activeTableRow.trade_status == 10 || activeTableRow.trade_status == 15 || activeTableRow.trade_status == 20 || activeTableRow.trade_status == 25 || activeTableRow.trade_status == 30 || activeTableRow.trade_status == 35) && activeTableRow.shop_no!='131'&&checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-circle-close" @click.native="handleCancelOrder(activeTableRow)">
          <span>取消订单</span>
        </el-dropdown-item>
        <!-- 只可业务操作 -->
        <el-dropdown-item v-if="checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions)=='9'&& (+activeTableRow.trade_status === 40 || +activeTableRow.trade_status === 50 )" size="mini" icon="el-icon-tickets" @click.native="synWdtOrderStatus(activeTableRow)">
          <span>同步wdt状态</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-copy-document" @click.native="handleCopyDetail(activeTableRow)">
          <span>复制</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.shop_no!='131'" size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-tickets">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="ManualOrder" />
        </el-dropdown-item>
        <!-- 分销开票 -->
        <!-- 业务人员操作 -->
        <el-dropdown-item v-if="checkPermissionByMeta('0fflineInvoicing',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-edit" @click.native="OfflineDialogVisible = true">
          <span>申请线下开票</span>
        </el-dropdown-item>
        <!-- 财务人员操作 -->
        <el-dropdown-item v-if="checkPermissionByMeta('cancel0fflineInvoicing',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-edit" @click.native="handleOfflineInvoice(1)">
          <span>取消线下开票</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 订单取消dialog -->
    <el-dialog :visible.sync="cancelOrderVisible" :append-to-body="true" title="取消" width="600px">
      <el-form ref="rejectToCustomerAuditForm" :model="cancelOrderFormData" label-position="right" label-width="120px">
        <el-form-item label="请填写取消原因" prop="reason">
          <el-input v-trim :rows="2" v-model="cancelOrderFormData.reason" type="textarea" placeholder="请填写取消原因" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancelOrderVisible = false">取消</el-button>
        <el-button :loading="cancelAuditLoading" type="primary" @click="handleCancelOrder()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 针对qq浏览器复制配货单功能不能复制的功能 -->
    <el-dialog :visible.sync="copyContentVisible" :append-to-body="true" title="复制配货单" width="600px">
      <el-form ref="rejectToCustomerAuditForm" label-position="right">
        <el-form-item prop="reason">
          <el-input v-trim id="input" :rows="12" v-model="copyContent" type="textarea" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="success" @click="copyText">复制</el-button>
        <el-button @click="copyContentVisible = false">取消</el-button>
      </div>
    </el-dialog>
    <!-- 收款 -->
    <el-dialog :visible.sync="dialogMakeCollectionsVisible" :append-to-body="true" :close-on-click-modal="false" title="收款信息" top="2vh" width="80%">
      <el-form ref="makeCollectionsRuleForm" :model="makeCollectionsformdata" :rules="makeCollectionsFormRules" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="6">
            <el-form-item label="客户主体" prop="custom_payment_record_tbl.company_name">
              <span>{{ makeCollectionsformdata.custom_payment_record_tbl.company_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="客户网名" prop="custom_payment_record_tbl.buyer_nick">
              <span>{{ makeCollectionsformdata.custom_payment_record_tbl.buyer_nick }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="应收总金额" prop="custom_payment_record_tbl.origin_paid_amount">
              <span style="width:9%;">
                <el-tooltip content="提示：默认计算勾选订单金额之和" placement="top" effect="dark">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </span>
              <span>{{ makeCollectionsformdata.custom_payment_record_tbl.origin_paid_amount }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="结算类型" prop="custom_payment_record_tbl.settlement_type">
              <span v-if="makeCollectionsformdata.custom_payment_record_tbl.settlement_type == 0" type="success">先款后货</span>
              <span v-if="makeCollectionsformdata.custom_payment_record_tbl.settlement_type == 1" type="warning">先货后款</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="当前应收金额" prop="custom_payment_record_tbl.un_received_amount">
              <span style="width:9%;">
                <el-tooltip content="提示：当前应收金额=应收总金额-已收金额-待收金额" placement="top" effect="dark">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </span>
              <span>{{ makeCollectionsformdata.custom_payment_record_tbl.un_received_amount }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="账户余额" prop="custom_payment_record_tbl.customer_account_balance">
              <span>{{ amountFormat(makeCollectionsformdata.custom_payment_record_tbl.customer_account_balance) }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="是否使用余额" prop="value1">
              <el-switch v-trim v-model="makeCollectionsformdata.value1" active-text="是" inactive-text="否" @change="switchChange" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="打款人" prop="custom_payment_record_tbl.pay_man">
              <el-input v-trim v-model="makeCollectionsformdata.custom_payment_record_tbl.pay_man" placeholder="请输入打款人" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="打款账户" prop="custom_payment_record_tbl.pay_account">
              <el-input v-trim v-model="makeCollectionsformdata.custom_payment_record_tbl.pay_account" placeholder="请输入打款账户" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="打款时间" prop="custom_payment_record_tbl.pay_time">
              <el-date-picker v-trim v-model="makeCollectionsformdata.custom_payment_record_tbl.pay_time" style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="选择打款时间" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="打款币种" prop="custom_payment_record_tbl.pay_currency">
              <span style="width:9%;">
                <el-tooltip content="提示：默认显示订单内的币种，若打款币种与订单币种不一致，请修改订单币种" placement="top" effect="dark">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </span>
              <el-select v-trim v-model="makeCollectionsformdata.custom_payment_record_tbl.pay_currency" style="width:91%;" clearable filterable placeholder="币种" disabled>
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="打款金额" prop="custom_payment_record_tbl.pay_price">
              <span style="width:9%;">
                <el-tooltip content="提示：打款金额≠订单应收金额时，请录入收款金额明细，如手续费，返利，运费等" placement="top" effect="dark">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </span>
              <el-input v-trim v-model="makeCollectionsformdata.custom_payment_record_tbl.pay_price" placeholder="请输入打款金额" style="width:91%;" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收款方" prop="custom_payment_record_tbl.receive_code">
              <el-select v-trim v-model="makeCollectionsformdata.custom_payment_record_tbl.receive_code" style="width:100%;" clearable filterable placeholder="请选择收款方">
                <el-option v-for="item in receiveList" :key="item.receiver_code" :label="item.receiver_name" :value="item.receiver_code" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="我方银行账户" prop="custom_payment_record_tbl.pay_company_account">
              <el-select v-trim v-model="makeCollectionsformdata.custom_payment_record_tbl.pay_company_account" style="width:100%;" clearable filterable placeholder="我方银行账户">
                <el-option v-for="item in bankList" :key="item.account_no" :label="item.company_body+'【'+item.bank_name+'】('+item.account_no+')'" :value="item.account_no" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="custom_payment_record_tbl.remark">
              <el-input v-trim :rows="1" v-model="makeCollectionsformdata.custom_payment_record_tbl.remark" type="textarea" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="打款截图" prop="custom_payment_record_tbl.photo_list">
              <UploadFile id="logo" :files="makeCollectionsformdata.custom_payment_record_tbl.photo_list" :accepted-files="'.png,.jpg,.gif,.pdf'" :max-files="99" :disabled="true" @changeFile="changeFile" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <div class="filter-container" style="margin-left:120px">
              <el-button type="primary" icon="el-icon-plus" @click="handleAddRecord()">添加应收</el-button>
            </div>
            <el-form-item label="">
              <el-table :key="4" :data="makeCollectionsformdata.amounts_payable_trade_data" :summary-method="getMakeCollectionsSummaries" :show-summary="showSum" border fit highlight-current-row height="250" style="width: 100%;" header-cell-class-name="headerstyle">
                <el-table-column label="操作" align="center" width="80">
                  <template slot-scope="scope">
                    <el-button v-if="!scope.row.canDelete" type="text" size="medium" icon="el-icon-delete" style="color:red;" @click="deleteRecord(scope.row,scope.$index)" />
                  </template>
                </el-table-column>
                <el-table-column label="序号" width="50">
                  <template slot-scope="scope">
                    <span v-if="scope.row.type !== 'create'">{{ scope.$index + 1 }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="单号" prop="trade_no" align="center">
                  <template slot-scope="scope">
                    <span v-if="!scope.row.showInput">{{ scope.row.trade_no }}</span>
                    <el-input v-trim v-if="scope.row.showInput" v-model="scope.row.trade_no" placeholder="单号" clearable filterable />
                  </template>
                </el-table-column>
                <el-table-column :render-header="renderHeader" label="收款类型" prop="receive_amount_type" align="center">
                  <template slot-scope="scope">
                    <el-select v-trim :disabled="scope.row.selectDisabled" v-model="scope.row.receive_amount_type" style="width:180px;" clearable filterable placeholder="请选择款项类型" @change="handleReceiptChange(scope.row,scope.$index)">
                      <el-option v-for="item in receiptList" :key="item.value" :label="item.name" :value="item.value" :disabled="item.disabled" />
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column label="收款金额" prop="receive_amount" align="right">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.receive_amount" :disabled="scope.row.amountDisabled" placeholder="收款金额" clearable filterable />
                  </template>
                </el-table-column>
                <el-table-column label="未收金额" prop="original_unpaid" align="right">
                  <template slot-scope="scope">
                    <span>{{ scope.row.original_unpaid }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center;">
        <el-button @click="dialogMakeCollectionsVisible = false">取消</el-button>
        <el-button type="primary" style="margin-left:30px;" @click="handleMakeCollectionsSubmit()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 新增线下收款模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisibleNew" :append-to-body="true" title="创建线下收款" width="1300px">
      <OfflinePayDialog :flag="1" :id="0" :obj-data="objData" @handleCloseByAefund="handleCloseByAefund" />
    </el-dialog>
    <!-- 强制财审模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisibleFinanceCheck" :before-close="handleCloseFinanceCheck" :append-to-body="true" title="强制财审" width="800px">
      <ForceFinanceReview v-if="dialogTableVisibleFinanceCheck" ref="ForceFinanceReview" :flag="1" :id="0" :obj-data="activeTableRow" @handleCloseFinanceCheck="handleCloseFinanceCheck" />
    </el-dialog>
    <!-- 新增线下收款余额充值模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogTableVisiblePay" :before-close="handleClosePreload" :append-to-body="true" title="创建线下收款-余额充值" width="1300px">
      <OfflinePayPreload v-if="dialogTableVisiblePay" ref="OfflinePayPreload" :flag="1" :id="0" @handleClosePreload="handleClosePreload" />
    </el-dialog>
    <!-- 新增订单模态框 -->
    <el-dialog :title="orderDetailTitle" :close-on-click-modal="false" :visible.sync="showOrderDetail" :append-to-body="true" class="dialogContainer" top="2vh" width="1300px">
      <DistributionOrderDetail v-if="showOrderDetail" :flag="orderFlag" :obj-data="orderDetailData" @handleCloseOrderDetail="handleCloseOrderDetail" @childByValue="childByValue" />
    </el-dialog>
    <!-- 修改和查看采购费用单 -->
    <Recombination
      ref="Recombination"
      :type="'ManualOrder'"
      :id="detailId"
      :btn-prev="btnPrev"
      :btn-next="btnNext"
      :is-show-log="true"
      :title="titleName"
      top="2vh"
      width="1540"
      @handleArrowUp="handleArrowUp"
      @handleArrowDown="handleArrowDown"
      @handleArrowReresh="handleArrowReresh">
      <span slot="title-wrapper">
        <el-tag v-if="activeTableRow.trade_status == 0">草稿</el-tag>
        <!-- <el-tag type="info" v-if="activeTableRow.trade_status == 5">业务取消</el-tag>
        <el-tag v-if="activeTableRow.trade_status == 10">审核中</el-tag>
        <el-tag type="danger" v-if="activeTableRow.trade_status == 15" :title="activeTableRow.review_comments">
        已驳回
        </el-tag> -->
        <!-- 预定 虚拟单使用 -->
        <!-- <el-tag v-if="activeTableRow.trade_status == 1">预定</el-tag> -->
        <el-tag v-if="activeTableRow.trade_status == 5" type="info">已作废</el-tag>
        <!-- 审核中 -->
        <el-tag v-if="activeTableRow.trade_status == 10">待一级客审</el-tag>
        <el-tag v-if="activeTableRow.trade_status == 15" :title="activeTableRow.review_comments" type="danger">
          一级客审驳回
        </el-tag>
        <el-tag v-if="activeTableRow.trade_status == 20" :title="activeTableRow.review_comments" type="danger">
          待二级客审
        </el-tag>
        <el-tag v-if="activeTableRow.trade_status == 22">二级客审驳回</el-tag>
        <el-tag v-if="activeTableRow.trade_status == 25" :title="activeTableRow.review_comments" type="danger">
          待财审
        </el-tag>
        <!-- <el-tag v-if="activeTableRow.trade_status == 20">待财审</el-tag>
        <el-tag type="danger" v-if="activeTableRow.trade_status == 25" :title="activeTableRow.review_comments">
        财审驳回
        </el-tag> -->
        <el-tag v-if="activeTableRow.trade_status == 30">已审核</el-tag>
        <el-tag v-if="activeTableRow.trade_status == 35" :title="activeTableRow.push_message" type="danger">推单失败</el-tag>
        <el-tag v-if="activeTableRow.trade_status == 40">待发货</el-tag>
        <el-tag v-if="activeTableRow.trade_status == 50">已发货</el-tag>
        <el-tag v-if="activeTableRow.trade_status == 60" type="success">已完成</el-tag>
      </span>
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <OrderDetailInfo v-if="dialogDetailFormVisible" ref="orderDetailInfo" :obj-data="lookOrderDetailData" @handleCloseThat="handleCloseThat" @handleEditThat="handleEditThat" @handleFreshThat="handleFreshThat" />
        </transition>
      </div>
    </Recombination>
    <!-- 分销开票弹框 -->
    <el-dialog v-if="dialogVisible" :visible.sync="dialogVisible" :append-to-body="true" title="申请开票" width="1200px">
      <ApplyForInvoce ref="ApplyForInvoceCmt" :invoce-data="invoceData" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="applyInvoiceLoading" type="primary" @click="submitInvoiceApply()">申请开票</el-button>
      </div>
    </el-dialog>
    <!--  -->
    <!-- 申请线下开票 -->
    <el-dialog :visible.sync="OfflineDialogVisible" :append-to-body="true" title="申请线下开票" width="700px">
      <span>注意：该功能为系统打标，打标后请按照原业务流程发送邮件开票。</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="OfflineDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleOfflineInvoice(0)">确 定</el-button>
      </span>
    </el-dialog>

  </div>
</template>
<script>
import {
  GetFXOrderList,
  GetFXShopList,
  GetFXCreateUserList,
  GetFXUpdateUserList,
  CancelOrder,
  SubmitToCustomerAudit,
  GetOrderDetail,
  ExportForOrderBlank,
  PassForCustomerAudit,
  RejectToCustomerAudit,
  SubmitToFinanceAudit,
  PushToQianzhi,
  RejectToFinanceAudit,
  GetReceiptType,
  SaveCustomerPayment,
  BackToEdit,
  GetActivityProgramme, // 根据商品及数量 匹配活动优惠方案
  GetBPMSchedule, // BPM流程轨迹查询
  SubmitFXOrderApproval, // 分销订单提交申请
  GetFinanceErrorInfo, // 查看订单未通过财审原因
  CancelSend, // 撤销推单
  SynWdtOrderStatus, // 同步状态接口
  SetOrderToNotDispose, // 暂不处理
  SubmitReview,
  SubmitReviewList,
  GetExportDataByOrder // 复制接口
} from '@/api/order'
import {
  GetReceiverData,
  GetRemitDetail,
  CheckFXTradeStatus,
  RedFXInvoice,
  CancleFXInvoice,
  FXAddInvoiceToCustomer,
  ChangeInvoiceOptions
} from '@/api/finance'
import {
  GetBankAccountListByApplicationType,
  GetSalesmanUserList,
  GetBaseDataByCodetype,
  GetWarehouseList,
  GetLogisticsInfoList
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import DistributionOrderDetail from './components/DistributionOrderDetail'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import Log from '@/components/Log'
import ContractFile from '@/components/ContractFile'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import _ from 'lodash'
import AdvancedSearch from '@/components/AdvancedSearch'
import OrderDetailInfo from './components/OrderDetailInfo' // 查看订单详情
import OfflinePayDialog from '../finance/components/OfflinePayDialog' //! 引入线下收款接口
import Recombination from '@/components/Recombination'
import ChooseMain from '@/components/ChooseMain' // 客户主体
import HeaderContextmenu from '@/components/HeaderContextmenu'
import OfflinePayPreload from '../finance/components/OfflinePayPreload' // 预充值
import ForceFinanceReview from './components/ForceFinanceReview' // 强制财审
import ApplyForInvoce from '@/views/distribution/components/ApplyForInvoce' // 分销开票组件
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'DistributionOrderList',
  components: {
    Pagination,
    Contextmenu,
    UploadFile,
    Log,
    ContractFile,
    OfflinePayDialog,
    AdvancedSearch,
    ChooseMain,
    DistributionOrderDetail,
    OrderDetailInfo,
    Recombination,
    HeaderContextmenu,
    OfflinePayPreload,
    ForceFinanceReview, // 强制财审
    SubmitReview, // 提交财审
    ApplyForInvoce // 分销开票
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
      dialogTableVisiblePay: false, // 预充值
      OfflineDialogVisible: false, // 分销开票
      btnLoading: false,
      days: 0, // 建单日期 默认当天
      daysList: [
        // 建单日期 选择历史天数集合
        {
          name: '近15天',
          value: 15
        },
        {
          name: '近7天',
          value: 7
        },
        {
          name: '近3天',
          value: 3
        },
        {
          name: '当天',
          value: 0
        }
      ],
      dialogTableVisibleNew: false, //! 创建线下收款
      objData: {}, // !新增
      orderDetailData: {}, // 订单详情传递组件的数据
      tableKey: 0,
      tableKey1: 1,
      total: 0,
      total1: 0,
      listLoading: true, // 加载loading
      detailloading: true,
      titleType: 'create',
      dialogDetailFormVisible: false,
      dialogMakeCollectionsVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        IsExamine: 0,
        modular_key: 'fx_manual_order_apply',
        client_order: '',
        shop_no: []
      }, // 搜索条件
      time1: [],
      list: [],
      sum_data: {},
      activeTableRow: {},
      shop_type_list: [
        { label: '淘宝', value: '01' },
        { label: '天猫', value: '02' }
      ],
      shop_no_list: [], // 分销商平台list
      shop_list: [], // 店铺list
      create_user_list: [], // 下单人下拉
      order_status_list: [
        { label: '草稿', value: 0 },
        // { label: '预定', value: 1 },
        { label: '已作废', value: 5 },
        { label: '待一级客审', value: 10 },
        { label: '一级客审驳回', value: 15 },
        { label: '待二级客审', value: 20 },
        { label: '二级客审驳回', value: 22 },
        { label: '待财审', value: 25 },
        { label: '已审核', value: 30 },
        // { label: '推单失败', value: 35 },
        { label: '待发货', value: 40 },
        { label: '已发货', value: 50 },
        { label: '已完成', value: 60 },
        { label: '暂不处理', value: -1 }
      ], // 订单状态下拉
      settlement_type_list: [
        { label: '先款后货', value: 0 },
        { label: '先货后款', value: 1 }
      ], // 结算方式下拉
      ruleForm: {},
      rules: {
        warehouse_no: [
          { required: true, message: '请输入客户网名', trigger: 'change' }
        ]
      },
      formdata: {},
      cancelOrderVisible: false, // 订单取消窗口
      copyContentVisible: false, // 复制窗口
      copyContent: '',
      cancelOrderFormData: {
        reason: ''
      },
      multipleSelection: [],
      makeCollectionsformdata: {
        custom_payment_record_tbl: {
          upload_file_list: []
        },
        amounts_payable_trade_data: [],
        value1: true
      },
      makeCollectionsFormRules: {
        'custom_payment_record_tbl.pay_time': [
          { required: true, message: '请选择打款时间', trigger: 'blur' }
        ],
        'custom_payment_record_tbl.pay_currency': [
          { required: true, message: '请选择币种', trigger: 'change' }
        ],
        'custom_payment_record_tbl.pay_price': [
          { required: true, message: '请输入打款金额', trigger: 'blur' }
        ],
        'custom_payment_record_tbl.receive_code': [
          { required: true, message: '请选择收款方', trigger: 'change' }
        ],
        'custom_payment_record_tbl.pay_company_account': [
          { required: true, message: '请输选择我方银行账户', trigger: 'change' }
        ],
        'custom_payment_record_tbl.pay_man': [
          { required: true, message: '请输入打款人', trigger: 'blur' }
        ],
        'custom_payment_record_tbl.photo_list': [
          {
            required: true,
            message: '请上传打款截图',
            trigger: 'blur'
          }
        ]
      },
      receiveList: [],
      bankList: [],
      salesman_user_id_list: [], // 业务员
      receiptList: [], // 款项下拉接口
      customer_audit_type_list: [
        { label: '通过', value: 1 },
        { label: '驳回', value: 0 }
      ],
      // 收款状态
      paymentList: [
        { id: '0', value: '未收款' },
        { id: '10', value: '部分收款待确认' },
        { id: '20', value: '收款待确认' },
        { id: '30', value: '部分收款' },
        { id: '40', value: '全部收款' }
      ],
      showSum: false, // 收款明细合计显示flag
      goodsCostCheck: false, // 查看成本价权限
      claim_statusList: [], // 建单时间列表
      exportExcelFlag: false, // 导出excel时间慢
      exportFinaceCheckExcelFlag: false, // 强制财审导出
      wareHouseList: [], // 仓库
      currencyList: [], // 币种
      receiveAccountList: [], // 开票状态
      logisticCompanysList: [], // 物流公司
      updateUserList: [], // 更新人
      headerTableData: [], // 头部汇总数据
      showOrderDetail: false, // 点击详情的去修改以及点击创建订单时展示弹框
      ruleFormRemark: {
        note: '' // 备注
      }, // 添加备注
      orderDetailTitle: '创建订单', // 创建订单的title
      activityProgrammeList: [], // 活动列表
      BPMScheduleList: [], // bpm轨迹列表
      bpmLoading: false, // bpm轨迹图 loading
      // visibleBpm: false // bpm 弹框显示
      isSwitchShowTodo: true, // 是否显示待办数据
      cancelAuditLoading: false,
      submitCustomeLoading: false, // 提交审核
      orderFlag: false, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      dialogTableVisibleFinanceCheck: false, // 强制财审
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
            text: '最近15天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 15)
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
      detailId: null, // 记录查看时更改的id
      lookOrderDetailData: {}, // 传入子组件
      titleName: '', // 修改和查看模态框名称\
      btnPrev: false,
      btnNext: false,
      isShowLog: false,
      field_conf: {},
      unpassMessageLoading: false, // 未通过财审原因
      unpassMessage: [], // 未通过财审原因整理后数据
      finace_unpass_execute_time: '', // 未通过的财审 弹窗中显示的时间
      update_time: '', // 更新日期
      statusType: true, // 状态
      successfullyProcessed: '',
      modular_key: 'fx_manual_order_apply',
      invoceData: {},
      invoiceStatusList: [], // 开票状态
      ApplyForInvoceLoading: false,
      applyInvoiceLoading: false, // 申请开票dialog按钮loading
      dialogVisible: false
    }
  },
  computed: {
    // 默认时间
    timeDefault() {
      const date = new Date()
      // 通过时间戳计算
      let defalutStartTime = date.getTime() - +this.days * 24 * 3600 * 1000 // 转化为时间戳
      let defalutEndTime = date.getTime()
      const startDateNs = new Date(defalutStartTime)
      const endDateNs = new Date(defalutEndTime)
      // 月，日 不够10补0
      defalutStartTime =
        startDateNs.getFullYear() +
        '-' +
        (startDateNs.getMonth() + 1 >= 10
          ? startDateNs.getMonth() + 1
          : '0' + (startDateNs.getMonth() + 1)) +
        '-' +
        (startDateNs.getDate() >= 10
          ? startDateNs.getDate()
          : '0' + startDateNs.getDate())
      defalutEndTime =
        endDateNs.getFullYear() +
        '-' +
        (endDateNs.getMonth() + 1 >= 10
          ? endDateNs.getMonth() + 1
          : '0' + (endDateNs.getMonth() + 1)) +
        '-' +
        (endDateNs.getDate() >= 10
          ? endDateNs.getDate()
          : '0' + endDateNs.getDate())
      return [defalutStartTime, defalutEndTime]
    },
    // 是否禁用批量提交审核按钮
    isDisabledMultipleSubmitReview() {
      return (
        this.multipleSelection.length > 0 &&
        this.multipleSelection.every(
          (item) =>
            item.trade_status == 0 ||
            item.trade_status == 15 ||
            item.trade_status == 22
        )
      )
    },
    // 是否禁用申请开票
    isDisabledApplyForInvoce() {
      /**
       * a、订单状态“已发货”、“已完成”
       * b、开票状态“未开票”、“已红冲”、“已驳回”
       * c、店铺：FX|缙嘉（一般贸易）、FX|缙嘉线下渠道、FX|缙嘉（国际）、FX|上海芳莘（出口）
       * d、交易币种：CNY
       */
      const isCanApply =
        this.multipleSelection.length > 0 &&
        this.multipleSelection.every(
          (item) =>
            (item.trade_status == 50 || item.trade_status == 60) &&
            (item.invoice_status == '01' ||
              item.invoice_status == '07' ||
              item.invoice_status == '05') &&
            (item.shop_no == 143 ||
              item.shop_no == 709 ||
              (item.shop_no == 713 && item.shop_no == 735)) &&
            item.currency_code == 'CNY'
        )
      // 必须是同一个公司主体才可以开票
      return (
        this.multipleSelection.length > 0 &&
        [...new Set(this.multipleSelection.map((item) => item.company_id))]
          .length === 1 &&
        isCanApply
      )
    }
  },
  watch: {
    days: function(newVal, oldVal) {
      this.time1 = this.timeDefault // 页面展示用

    },
    timeDefault: function(newVal, oldVal) {
      this.$set(this.listQuery, 'create_time_begin', this.timeDefault[0])
      this.$set(this.listQuery, 'create_time_end', this.timeDefault[1])
      this.handleFilter()
    }
  },

  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
    // 查看成本价权限
    this.goodsCostCheck =
      checkPermissionByMeta(
        'goodsCostCheck',
        this.$route.meta.page_functions
      ) == '9'
    // 如果有财审查询权限，订单状态默认待财审
    // if(checkPermissionByMeta('financeFileterCheck',this.$route.meta.page_functions)=='9') {
    //   this.$set(this.listQuery, 'trade_status', 10);
    // }
    //
    // this.$set( this.listQuery, 'create_time_begin', this.timeDefault[0] );
    // this.$set( this.listQuery, 'create_time_end', this.timeDefault[1] );
    // this.getList();
  },
  created() {
    // 获取信息
    this.getInfo()
    this.$route.query['from'] && this.$set(this.listQuery, 'IsExamine', 1)
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(
        sessionStorage.getItem(this.$route.name)
      ).listQuery
      this.time1 = JSON.parse(sessionStorage.getItem(this.$route.name)).time1
    } else {
      this.time1 = this.timeDefault // 展示使用
      this.$set(this.listQuery, 'create_time_begin', this.time1[0])
      this.$set(this.listQuery, 'create_time_end', this.time1[1])
    }
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,
    checkPermissionByMeta,
    /**
     * @description: 右键打开弹框
     * @return {*}
     */
    handleApplyForInvoce() {
      // 校验是否可以开票
      this.invoceData = { ...this.activeTableRow }
      this.CheckFXTradeStatus(0, this.activeTableRow.trade_no)
    },

    // 批量申请开票
    handleBatchApplyForInvoce() {
      const invoceList = this.multipleSelection.map((item) => item.trade_no)
      const invoceString = invoceList.join(',')
      // 累加开票金额
      // eslint-disable-next-line no-return-assign
      const paid = this.multipleSelection.reduce(
        (amt, item) => (amt += item.paid),
        0
      )
      this.$set(this.invoceData, 'trade_no', invoceString)
      this.$set(
        this.invoceData,
        'company_name',
        this.multipleSelection[0].company_name
      )
      this.$set(
        this.invoceData,
        'duty_paragraph',
        this.multipleSelection[0].duty_paragraph
      )
      this.$set(
        this.invoceData,
        'head_type',
        this.multipleSelection[0].head_type
      )
      this.$set(this.invoceData, 'paid', paid)
      // 校验是否可以开票
      this.CheckFXTradeStatus(1, invoceString)
    },

    /**
     * @description: 校验是否可以开票
     * @return {*}
     */
    CheckFXTradeStatus(type, trade_no) {
      const params = {
        trade_no
      }
      // type = 1 批量开票按钮 loading
      if (type === 1) this.ApplyForInvoceLoading = true
      CheckFXTradeStatus(params).then((response) => {
        this.ApplyForInvoceLoading = false
        if (+response.data.res_status_code === 0) {
          this.dialogVisible = true
          this.$nextTick(() => {
            this.$refs.ApplyForInvoceCmt.handleOpen()
          })
          return true
        } else {
          this.isTrandeStatus = false
          const checkTradeStatusmsg = `${response.data.res_message}`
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
    /**
     * @description: 单次申请开票
     * @return {*}
     */
    submitInvoiceApply() {
      const params = this.$refs.ApplyForInvoceCmt.getInvoiceApplyParams()
      if (Object.keys(params).length !== 0) {
        this.applyInvoiceLoading = true
        FXAddInvoiceToCustomer(params).then((response) => {
          this.applyInvoiceLoading = false
          if (+response.data.res_status_code === 0) {
            this.dialogVisible = false
            this.$message({
              type: 'success',
              message: '电子发票开取中，请耐心等待'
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
    },
    /**
     * @description: 红冲发票
     * @param {*} activeTableRow
     * @return {*}
     */
    handleRedOffsetInvoice(activeTableRow) {
      RedFXInvoice({ trade_no: activeTableRow.trade_no }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 取消发票
     * @param {*}
     * @return {*}
     */
    handleCancleForInvoce(activeTableRow) {
      CancleFXInvoice({ trade_no: activeTableRow.trade_no }).then(
        (response) => {
          if (+response.data.res_status_code === 0) {
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    /**
     * @description: 申请线下开票（业务人员操作）/取消线下开票（财务人员操作）
     * @param {}type:0 代表 点击【申请线下开票】 1 代表点击【取消线下开票】
     * @param {}orderId:分销单的id
     * @return {*}
     */
    handleOfflineInvoice(type) {
      const message = type ? '取消线下开票成功' : '申请线下开票成功'
      const param = {
        type,
        orderId: this.activeTableRow.id
      }
      ChangeInvoiceOptions(param).then(response => {
        this.OfflineDialogVisible = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: message
          })
        } else {
          this.$alert(
            `<div style="text-algin:center;word-wrap: break-word;">${response.data.res_message}</div>`,
            '提示',
            {
              customClass: 'msgBox',
              dangerouslyUseHTMLString: true,
              showConfirmButton: false,
              showCancelButton: true,
              cancelButtonText: '关闭'
            }
          )
        }
      })
    },

    // 暂停处理
    suspendProcessing() {
      var data = []
      this.multipleSelection.forEach((item, index) => {
        data.push(item.id)
      })
      SetOrderToNotDispose({ order_id: data }).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          // this.successfullyProcessed=1;
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    //! 关闭弹框
    // 关闭保存弹出框
    handleCloseByAefund(type) {
      if (+type === 1) {
        this.dialogTableVisibleNew = false
        this.getList()
      }
      if (+type === 2) {
        this.dialogTableVisibleNew = false
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      if (this.time1) {
        this.$set(this.listQuery, 'create_time_begin', this.time1[0])
      }
      if (this.time1) {
        this.$set(this.listQuery, 'create_time_end', this.time1[1])
      }
      sessionStorage.setItem(
        this.$route.name,
        JSON.stringify({ listQuery: this.listQuery, time1: this.time1 })
      )
      const listQuery = Object.assign({}, this.listQuery)
      // 收款状态
      this.listQuery['receipt_confirm_status'] &&
        (listQuery['receipt_confirm_status'] =
          this.listQuery['receipt_confirm_status'].join(','))

      // 活动开始开始时间，活动开始结束时间
      if (this.update_time && this.update_time.length > 0) {
        listQuery.update_time_begin = this.update_time[0]
        listQuery.update_time_end = this.update_time[1]
      }
      const queryParams = { ...listQuery, shop_no: this.listQuery.shop_no.join(',') }
      GetFXOrderList(queryParams).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.sum_data = response.data.res_content.sum_data
          this.total = response.data.res_content.total_count
          this.field_conf = response.data.res_content.field_conf
          this.headerTableData = [this.sum_data]
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout()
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
      // 获取业务员
      GetSalesmanUserList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.salesman_user_id_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 店铺下拉
      GetFXShopList().then((response) => {
        if (response.data.res_status_code == 0) {
          const content = response.data.res_content
          this.shop_list = content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 下单人
      GetFXCreateUserList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.create_user_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 更新人
      GetFXUpdateUserList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.updateUserList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 币种
      GetBaseDataByCodetype({ codetype: 'currency' }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 开票状态
      GetBaseDataByCodetype({ codetype: 'fx_invoice_status' }).then(
        (response) => {
          if (+response.data.res_status_code === 0) {
            this.invoiceStatusList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )

      // 收款方
      GetReceiverData().then((res) => {
        if (res.data.res_status_code == 0) {
          this.receiveList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 收款账户
      GetBankAccountListByApplicationType({ application_type: 0 }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.bankList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      // 收款类型下拉
      GetReceiptType().then((res) => {
        if (res.data.res_status_code == 0) {
          this.receiptList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 仓库
      GetWarehouseList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.wareHouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 物流
      GetLogisticsInfoList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.logisticCompanysList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.table.setCurrentRow(row) // 选中当前行
      this.activeTableRow = row
    },
    // 手工建单
    handleCreateOrder() {
      this.$router.push({
        path: 'createFxOrder',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backUrl: 'distributionOrderList'
        }
      })
      // this.orderDetailData = {};
      // this.orderFlag = 1;
      // this.showOrderDetail = true;
      // this.orderDetailTitle = "创建订单";
    },
    /**
     * @description: 批量导单
     * @param {*}
     * @return {*}
     */
    handleMultipleImportOrder() {
      this.$router.push({
        path: 'multipleImportOrder',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backUrl: 'distributionOrderList'
        }
      })
    },
    /**
     * @description: 批量提交审核
     * @param {*}
     * @return {*}
     */
    handleMultipleSubmitReview() {
      const id_list = this.multipleSelection.map((item) => item.id)
      const h = this.$createElement
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否批量提交审核? ')]),
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            SubmitReviewList({
              id_list: id_list,
              modular_key: this.modular_key
            }).then((res) => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '提交成功！'
                })
                done()
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch((action) => {})
    },
    // 详情内复制订单号
    handleCopy(e) {
      const text = e.target.innerHTML
      const input = document.createElement('input')
      input.setAttribute('id', 'copyInput')
      input.setAttribute('value', text)
      document.getElementsByTagName('body')[0].appendChild(input)
      document.getElementById('copyInput').select()
      if (document.execCommand('Copy')) {
        this.$message({
          type: 'success',
          message: '复制成功'
        })
      }
      document.getElementById('copyInput').remove()
    },
    // 修改商品
    handleEdit(row) {
      // 如果有收款记录给出提示并且不能修改
      this.$nextTick(() => {
        if (
          (+row.trade_status === 0 || +row.trade_status === 15) &&
          row.paid != 0
        ) {
          if (row.receipt_confirm_status != 0) {
            this.$alert(
              '订单已存在收款记录，如需对商品信息进行修改，请先取消收款！',
              '提示',
              {
                confirmButtonText: '确定',
                callback: (action) => {}
              }
            )
          } else {
            // this.orderDetailData = this.activeTableRow;
            // this.showOrderDetail = true;
            // this.orderDetailTitle = "编辑订单";
            // this.orderFlag = 2;
            this.$router.push({
              path: 'createFxOrder',
              query: {
                id: row.id,
                t: +new Date(),
                parent_t: this.$route.query.t,
                type: 2, // 1 新增 2 修改 3 查看
                backUrl: 'distributionOrderList'
              }
            })
          }
        } else {
          // this.orderDetailData = this.activeTableRow;
          // this.showOrderDetail = true;
          // this.orderDetailTitle = "编辑订单";
          // this.orderFlag = 2;
          this.$router.push({
            path: 'createFxOrder',
            query: {
              id: row.id,
              t: +new Date(),
              parent_t: this.$route.query.t,
              type: 2, // 1 新增 2 修改 3 查看
              backUrl: 'distributionOrderList'
            }
          })
        }
      })
    },

    // 订单详情下载
    handleDownLoadDetail(trade_no) {
      ExportForOrderBlank({ trade_no: trade_no }).then((response) => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 导出
    handleDownload() {
      GetFXOrderList({ ...this.listQuery, export_excel: 1 }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            setTimeout(window.open(response.data.res_content), 500)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 订单详情
    handleOpenDetail(row) {
      this.$router.push({
        path: 'viewFxOrder',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看
          backUrl: 'distributionOrderList'
        }
      })
    },

    // 复制店铺调用接口返回信息
    handleCopyContent(row) {
      GetExportDataByOrder({ trade_no: row.trade_no }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const text = response.data.res_content
          const oInput = document.createElement('textarea') // 动态创建 textarea 元素
          oInput.value = text // 获得需要复制的内容
          document.body.appendChild(oInput) // 添加到 DOM 元素中
          // 执行选中
          // 注意: 只有 input 和 textarea 可以执行 select() 方法.
          oInput.select() // 选择对象
          document.execCommand('Copy') // 执行浏览器复制命令
          if (document.execCommand('Copy')) {
            this.$message({
              type: 'success',
              message: '复制成功'
            })
          } else {
            this.copyContentVisible = true
            this.copyContent = response.data.res_content
            // document.body.appendChild(oInput)// 添加到 DOM 元素中
          }
          document.body.removeChild(oInput) // 将 textarea 元素移除
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    copyText() {
      var input = document.getElementById('input')
      input.value = this.copyContent // 修改文本框的内容
      input.select() // 选中文本
      document.execCommand('copy') // 执行浏览器复制命令
      this.$message({
        type: 'success',
        message: '复制成功'
      })
    },
    /**
     * @description: 复制详情
     * @param {type}
     * @return {type}
     */
    handleCopyDetail(row) {
      this.$router.push({
        path: 'createFxOrder',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 4, // 1 新增 2 修改 3 查看 4复制
          backUrl: 'distributionOrderList'
        }
      })
    },
    getStatus(item) {
      let label = ''
      this.order_status_list.forEach((element) => {
        if (element.value == item) {
          label = element.label
        }
      })
      return label
    },

    // 多选
    handleSelectionChange(val) {
      this.multipleSelection = val
      var data = []
      this.multipleSelection.forEach((item, index) => {
        if (item.trade_status != 0) {
          data.push(item)
        }
      })
      if (data.length >= 1 || this.multipleSelection.length == 0) {
        this.statusType = true
      } else {
        this.statusType = false
      }
      console.log('this.multipleSelection', this.multipleSelection)
    },

    // 上传文件
    changeFile(i) {
      this.$set(
        this.makeCollectionsformdata.custom_payment_record_tbl,
        'photo_list',
        i
      )
    },
    // 批量收款
    handleMakeCollections() {
      // 收款待确认/全部收款，不可重复提交收款
      const flag = this.multipleSelection.some((item) => {
        return (
          item.receipt_confirm_status == 20 || item.receipt_confirm_status == 40
        )
      })
      if (flag) {
        return this.$message({
          type: 'error',
          message: '所选订单中有收款待确认/全部收款的订单，不可重复提交收款'
        })
      }
      // 选择的订单:主体、客户网名、币种，结算类型必须一致
      if (_.uniqBy(this.multipleSelection, 'company_name').length > 1) {
        // 客户主体不一致
        return this.$message({
          type: 'error',
          message: '所选订单客户主体不一致，不可批量提交收款'
        })
      } else if (_.uniqBy(this.multipleSelection, 'buyer_nick').length > 1) {
        // 客户网名不一致
        return this.$message({
          type: 'error',
          message: '所选订单客户网名不一致，不可批量提交收款'
        })
      } else if (_.uniqBy(this.multipleSelection, 'currency_code').length > 1) {
        // 币种不一致
        return this.$message({
          type: 'error',
          message: '所选订单币种不一致，不可批量提交收款'
        })
      } else if (
        _.uniqBy(this.multipleSelection, 'settlement_type').length > 1
      ) {
        // 结算类型不一致
        return this.$message({
          type: 'error',
          message: '所选订单结算类型不一致，不可批量提交收款'
        })
      }
      let order_no = []
      order_no = this.multipleSelection.map((item) => item.trade_no)
      GetRemitDetail({ order_no: order_no.join(','), check_or_edit: 2 }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.dialogTableVisibleNew = true
            this.$nextTick(() => {
              this.objData = response.data.res_content
            })
            console.log(this.objData)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },

    // 创建预充值
    handleAddPay() {
      this.dialogTableVisiblePay = true
    },
    /**
     * @description: 强制财审窗口关闭
     * @param {type}
     * @return {type}
     */
    handleCloseFinanceCheck() {
      this.dialogTableVisibleFinanceCheck = false // 强制财审关闭
      this.getList()
    },
    // 关闭前
    handleClosePreload() {
      this.dialogTableVisiblePay = false
      const info = this.$refs.OfflinePayPreload.payment_info
      for (const key in info) {
        info[key] = undefined
      }
    },
    // 是否使用余额
    switchChange(val) {
      if (!val) {
        this.receiptList.forEach((item) => {
          if (item.value === 'SAL10') this.$set(item, 'disabled', true)
        })
      } else {
        this.receiptList.forEach((item) => {
          if (item.value === 'SAL10') this.$set(item, 'disabled', false)
        })
      }
    },
    // 新增收款类型
    handleAddRecord() {
      this.makeCollectionsformdata.amounts_payable_trade_data.push({
        type: 'add'
      })
    },
    // 删除收款类型
    deleteRecord(item, index) {
      this.makeCollectionsformdata.amounts_payable_trade_data.splice(index, 1)
    },
    // 输入框编辑项
    handleReceiptChange(item, index) {
      if (item.type == 'add') {
        if (
          item.receive_amount_type == 'REF01' ||
          item.receive_amount_type == 'SAL00'
        ) {
          item.showInput = true
        } else {
          item.showInput = false
        }
      }
      this.$set(
        this.makeCollectionsformdata.amounts_payable_trade_data,
        index,
        item
      )
    },
    // 收款提交
    handleMakeCollectionsSubmit() {
      this.$refs['makeCollectionsRuleForm'].validate((valid) => {
        if (valid) {
          const file_list =
            this.makeCollectionsformdata.custom_payment_record_tbl.photo_list.split(
              ','
            )
          file_list.forEach((item) => {
            this.makeCollectionsformdata.custom_payment_record_tbl.upload_file_list.push(
              {
                file_url: item
              }
            )
          })
          SaveCustomerPayment(this.makeCollectionsformdata).then((res) => {
            if (res.data.res_status_code == 0) {
              this.dialogMakeCollectionsVisible = false
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.getList()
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
    // 提交客审
    handleSubmitCustomerCheck(row) {
      const h = this.$createElement
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否提交审核? ')]),
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            SubmitReview({
              id: row.id,
              modular_key: this.modular_key
            }).then((res) => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '提交成功！'
                })
                done()
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch((action) => {})
    },
    /**
     * @description: 同步旺店通状态
     * @param {type}
     * @return {type}
     */
    synWdtOrderStatus() {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否同步旺店通状态? ')]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            SynWdtOrderStatus({
              id: row.id,
              trade_no: row.trade_no
            }).then((res) => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '同步成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch((action) => {
        // this.$message({
        //   type: 'info',
        //   message: '已取消操作'
        // });
      })
    },
    /**
     * @description: 撤销已审核准备推向旺店通的单子
     * @param {type}
     * @return {type}
     */
    handleRevokeWdtOrder() {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否撤销推单? ')]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CancelSend({
              id: row.id,
              trade_no: row.trade_no,
              op_type: 2,
              reason: ''
            }).then((res) => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '撤销成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch((action) => {
        // this.$message({
        //   type: 'info',
        //   message: '已取消操作'
        // });
      })
    },
    /**
     * @description: 取消订单
     * @param {type}
     * @return {type}
     */
    handleCancelOrder() {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否取消订单? ')]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            this.cancelAuditLoading = true
            CancelOrder({
              id: row.id,
              trade_no: row.trade_no,
              op_type: 2,
              reason: this.cancelOrderFormData.reason
            }).then((res) => {
              done()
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
              instance.confirmButtonLoading = false
              this.cancelAuditLoading = false
            })
          } else {
            done()
          }
        }
      }).catch((action) => {
        // this.$message({
        //   type: 'info',
        //   message: '已取消操作'
        // });
      })
    },

    renderHeader(h, { column, $index }, index) {
      const message = [
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        {
          name: '收款类型',
          des: '收款类型：销售金额、运费、销售退款、手续费、返利、税费、预充值、营销费用、余额抵扣'
        },
        { name: '', des: '' },
        { name: '', des: '' }
      ]
      return h('span', {}, [
        h('span', {}, message[$index].name),
        h(
          'el-tooltip',
          {
            props: {
              placement: 'top-start',
              effect: 'dark',
              content: message[$index].des
            }
          },
          [h('i', { class: 'el-icon-info' }, '')]
        )
      ])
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
    // 收款明细合计金额
    getMakeCollectionsSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['receive_amount'] = data.map((item) =>
        Number(item['receive_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'receive_amount':
            sums[index] = this.sum(values['receive_amount'])
            sums[index] = this.amountFormat(sums[index])
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    /**
     * @description: 订单发货记录
     * @param {type}
     * @return {type}
     */
    getproductsSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['actual_num'] = data.map((item) => Number(item['actual_num']))
      values['order_price'] = data.map((item) => Number(item['order_price']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'actual_num':
          case 'order_price':
            // sums[index] = this.sum(values['num']);
            // sums[index] = this.amountFormat(sums[index]);
            this.sumColData(column.property, index, sums, values)
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    /**
     * @description: 合计当前列数据
     * @param {type}
     * @return {type}
     */
    sumColData(key, index, sums, values) {
      sums[index] = this.sum(values[key])
      if (+index !== 7) return
      sums[index] = this.amountFormat(sums[index])
    },
    // 订单列表合计
    summaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'goods_cost':
            sums[index] = `¥${this.amountFormat(
              this.sum_data.goods_cost_total
            )}`
            break
          case 'paid':
            sums[index] = `¥${this.amountFormat(this.sum_data.paid_total)}`
            break
          case 'post_cost':
            sums[index] = `¥${this.amountFormat(this.sum_data.post_cost_total)}`
            break
          case 'discount':
            sums[index] = `¥${this.amountFormat(this.sum_data.discount_total)}`
            break
          case 'un_received_amount':
            sums[index] = `¥${this.amountFormat(
              this.sum_data.un_received_amount_total
            )}`
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    handleLinkToSign() {
      this.$router.push({
        name: 'initiatingSignature'
      })
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.remit_amount_end = ''
      this.listQuery.receive_amount_end = ''
      this.listQuery.is_compel = 0
      this.handleFilter()
    },
    /**
     * @description: 点击导出excel
     * @param type {number} 1 导出 2 强制财审导出
     * @return {type}
     */
    handleExportExcel(type) {
      this[
        `${+type === 2 ? 'exportFinaceCheckExcelFlag' : 'exportExcelFlag'}`
      ] = true
      GetFXOrderList({ ...this.listQuery, export_excel: type }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            setTimeout(window.open(response.data.res_content), 500)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
          this[
            `${+type === 2 ? 'exportFinaceCheckExcelFlag' : 'exportExcelFlag'}`
          ] = false
        }
      )
    },
    /**
     * @description: 关闭订单详情的 创建订单的弹框
     * @param {type}
     * @return {type}
     */
    handleCloseOrderDetail(bol) {
      console.log('bol', bol)
      const isclose = bol.isclose
      const type = bol.type
      this.showOrderDetail = isclose
      if (+type === 2) {
        this.getList()
      }
      this.activeTableRow = {}
    },
    /**
     * @description: 更新remark
     * @param {type}
     * @return:
     */
    handleSaveRemark(row) {
      this.$set(row, 'note', this.ruleFormRemark.note)
      row.visibleRemark = false
    },
    /**
     * @description: 显示触发
     * @param {type}
     * @return:
     */
    handleShowRemark(note) {
      this.ruleFormRemark.note = note
    },
    /**
     * @description: 子组件传递给父组件的值
     * @param {type}
     * @return {type}
     */
    childByValue(data) {
      console.log(data)
    },

    /**
     * @description: 根据商品及数量 匹配活动优惠方案
     * @param {type}
     * @return {type}
     */
    getActivityProgramme() {
      const { goods_list } = this.formdata
      const buy_goods = goods_list
        .filter((item) => +item.is_gift !== 1)
        .map((item) => {
          return {
            goods_num: item.num,
            goods_no: item.goods_no
          }
        })
      if (buy_goods.length <= 0) {
        return
      }
      const params = {
        buy_goods: buy_goods,
        warehouse_no: this.formdata.warehouse_no,
        shop_no: this.formdata.shop_no,
        seller_id: this.formdata.customer_id,
        order_amount: this.formdata.paid
      }
      GetActivityProgramme(params).then((response) => {
        if (response.data.res_status_code == 0) {
          const _activityIdMap = new Map()
          const res_content = response.data.res_content
          const newActivityId = []
          if (res_content.length > 0) {
            const activityObj = res_content.slice(0).reduce((pre, cur) => {
              if (cur.activity_id <= 0) {
                return
              }
              if (!pre[cur.activity_id]) {
                pre[cur.activity_id] = [cur]
              } else {
                pre[cur.activity_id].push(cur)
              }
              return pre
            }, {})
            Object.keys(activityObj).forEach(function(key) {
              const _temp = activityObj[key]
              if (!_activityIdMap.has(key)) {
                const isHasSatisfy = _temp.some((el) => el.is_satisfy > 0)
                _activityIdMap.set(key, 1)
                console.log(
                  '_temp.filter(item=>item.is_satisfy>0)',
                  _temp.filter((item) => item.is_satisfy > 0)
                )
                newActivityId.push(
                  isHasSatisfy
                    ? _temp.filter((item) => item.is_satisfy > 0)[0]
                    : _temp[0]
                )
              }
            })
          }
          console.log('newActivityId', newActivityId)
          this.activityProgrammeList = newActivityId
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 更改建单时间
     * @param {type}
     * @return {type}
     */
    changeCreateTime() {
      console.log('123')
      this.$set(
        this.listQuery,
        'create_time_begin',
        (this.time1 && this.time1[0]) || ''
      )
      this.$set(
        this.listQuery,
        'create_time_end',
        (this.time1 && this.time1[1]) || ''
      )
      this.handleFilter()
    },
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      this.getDetail(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      this.getDetail(this.detailId, 1)
    },
    /**
     * @description: 刷新
     * @param {type}
     * @return {type}
     */
    handleArrowReresh() {
      this.getDetail(this.detailId, 0)
    },
    /**
     * @description: 请求详情
     * @param {type}
     * @return {type}
     */
    getDetail(id, offset) {
      GetOrderDetail({ id, offset }).then((response) => {
        this.$refs['orderDetailInfo'].closeLoading()
        if (response.data.res_status_code == 0) {
          const data = response.data.res_content
          console.log('data', data)
          this.lookOrderDetailData = data // 传入子组件
          this.btnNext = data.next
          this.btnPrev = data.prev
          this.detailId = data.id
          if (+this.orderFlag === 4) {
            return
          }
          this.titleName = `订单详情：ID${data.id}`
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.$refs.Recombination.handleClose()
      this.recombinationShow = false
      this.isShowLog = false
      if (val) {
        this.handleFilter()
      }
    },
    handleEditThat(el) {
      console.log(el)
      this.activeTableRow = el
      this.handleEdit(el)
    },
    handleFreshThat(row) {
      this.detailId = row.id
      this.handleArrowReresh()
    },
    /**
     * @description: 强制财审
     * @param {type}
     * @return {type}
     */
    handleForceFinanceCheck(row) {
      const temp = row
      this.dialogTableVisibleFinanceCheck = true
    },
    /**
     * @description: 查看 财审未通过原因
     * @param {type}
     * @return {type}
     */
    getUnpassMessageDetail(item) {
      this.unpassMessageLoading = true
      this.finace_unpass_execute_time = '' // 弹框内时间
      this.unpassMessage = []
      GetFinanceErrorInfo({
        trade_no: item.trade_no
      }).then((response) => {
        this.unpassMessageLoading = false
        if (response.data.res_status_code == 0) {
          const { error_list, execute_time } = response.data.res_content
          this.finace_unpass_execute_time = execute_time // 弹框内时间
          this.unpassMessage =
            error_list &&
            error_list.reduce((pre, cur, currentIndex) => {
              // 未通过原因列表
              const { error_type_name, error_msg, id } = cur
              pre.push({
                error_type_name,
                error_msg,
                id: currentIndex
              })
              return pre
            }, [])
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    }
  }
}
</script>

<style lang="scss" scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
.el-button + .el-button {
  margin-left: 0;
}
.omit {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/deep/.rule-form .el-form-item {
  margin-bottom: 0;
}
.rule-form {
  margin-top: -30px;
}

/* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row > td {
  background-color: #f0f9eb !important;
}

.fx-orderlist-wrapper /deep/ #pane-first [class*='el-col-'] {
  // padding: 6px 0;
}

.fx-orderlist-wrapper /deep/ .el-tabs__header {
  margin: 15px 0;
}
.fx-orderlist-wrapper /deep/ .el-form-item--mini.el-form-item {
  margin-bottom: 10px;
}

.orderDetailHeader {
  padding-bottom: 10px;
  box-sizing: border-box;
  span {
    margin-right: 20px;
  }
}

.ft18 {
  font-size: 18px;
}

.date-picker-smaller {
  /deep/ .el-range-editor.el-input__inner {
    width: 260px;
  }
  /deep/ .el-range-input {
    width: 50%;
  }
  /deep/ .el-date-editor .el-range-separator {
    width: 12%;
  }
}

.filter-container {
  /deep/ .selectgroup .el-select {
    width: 90%;
  }
}

.table-tota-info {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
  display: block;
  text-align: left;
  b {
    display: inline-block;
    text-align: right;
    width: 60%;
  }
}

.trade_status-tooltip-container {
  .el-row {
    border: 1px solid rgba(242, 242, 242, 1);
    color: rgb(246, 124, 124);
    margin: auto;
    overflow: hidden; /*隐藏起子元素超出的部分*/

    margin-bottom: -1px;
    display: flex;
    .el-col {
      padding: 4px 6px;
      box-sizing: border-box;
    }
    &:nth-child(n + 2) {
      .el-col {
        &:nth-child(1) {
          // align-items: stretch;
          margin-bottom: -99999px; /*这样足够大*/
          padding-bottom: 99999px;
          border-right: 1px solid rgba(242, 242, 242, 1);
        }
      }
    }
  }
}
</style>
