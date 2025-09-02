<template>
  <div class="advSystem">
    <div class="filter-container">
      <el-input
        v-trim
        v-model="listQuery.record_no"
        placeholder="推广号"
        clearable
        filterable
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-trim
        v-model="listQuery.id"
        placeholder="推广id"
        clearable
        filterable
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-trim
        v-model="listQuery.ad_brand"
        placeholder="广告名称"
        clearable
        filterable
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-select
        v-trim
        v-model="listQuery.agency_id"
        clearable
        filterable
        placeholder="广告商"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in advList" :key="item.id" :label="item.company_name" :value="item.id" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.organization_id"
        clearable
        filterable
        placeholder="红人结算公司"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in redMansellList" :key="item.id" :label="item.name" :value="item.id" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.hr_id"
        clearable
        filterable
        placeholder="红人"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id" />
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.contract_no"
        placeholder="合同号"
        clearable
        filterable
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-select
        v-trim
        v-model="listQuery.ads_type"
        clearable
        filterable
        placeholder="广告类型"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in ads_typeList" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.is_lock"
        clearable
        filterable
        placeholder="广告状态"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in lockList" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.ad_owner_ispay"
        clearable
        filterable
        placeholder="收款状态"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in collList" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.customer_invoice_status"
        clearable
        filterable
        placeholder="广告商开票状态"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in billingstatusList" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.customer_invoice_type"
        clearable
        filterable
        placeholder="广告商发票类型"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in invoice_type" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.is_pay_hr"
        clearable
        filterable
        placeholder="付款状态"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in payList" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.hr_invoice_status"
        clearable
        filterable
        placeholder="红人开票状态"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in invoiceStatusList" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
      <div class="dateStatus">
        <el-select
          v-trim
          v-model="listQuery.dateStatus"
          style="width:120px;font-size:14px;font-weight:700;"
          class="filter-item"
          @change="handleSwitch">
          <el-option v-for="item in dateStatusList" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </div>
      <!-- 实际投放日期和投放日期 -->
      <div v-if="listQuery.dateStatus === '00'" class="dateStatus">
        <el-date-picker
          v-trim
          v-model="listQuery.ad_put_time_from"
          type="date"
          placeholder="开始日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
        <el-date-picker
          v-trim
          v-model="listQuery.ad_put_time_to"
          type="date"
          placeholder="结束日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
      </div>
      <div v-if="listQuery.dateStatus === '01'" class="dateStatus">
        <el-date-picker
          v-trim
          v-model="listQuery.actual_put_date_from"
          type="date"
          placeholder="开始日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
        <el-date-picker
          v-trim
          v-model="listQuery.actual_put_date_to"
          type="date"
          placeholder="结束日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
      </div>
      <div class="dateClass">
        <span class="filter-item" style="font-size:14px;">收款日期</span>
        <el-date-picker
          v-trim
          v-model="listQuery.pay_date_from"
          type="date"
          placeholder="开始日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
        <el-date-picker
          v-trim
          v-model="listQuery.pay_date_to"
          type="date"
          placeholder="结束日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
      </div>
      <el-select
        v-trim
        v-model="listQuery.ad_accessor"
        clearable
        filterable
        placeholder="对接人"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in pickList" :key="item.id" :label="item.user_name" :value="item.id" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.ad_transactor"
        clearable
        filterable
        placeholder="执行人"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in executorList" :key="item.id" :label="item.user_name" :value="item.id" />
      </el-select>
      <div class="dateClass">
        <span class="filter-item" style="font-size:14px;">付款时间</span>
        <el-date-picker
          v-trim
          v-model="listQuery.pay_hr_date_from"
          type="date"
          placeholder="开始时间"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
        <el-date-picker
          v-trim
          v-model="listQuery.pay_hr_date_to"
          type="date"
          placeholder="结束时间"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 135px;" />
      </div>
      <el-select
        v-trim
        v-model="listQuery.sales_account"
        clearable
        filterable
        placeholder="请选择销售方"
        style="width: 178px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in paidAccountKolList" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-checkbox
        v-trim
        v-model="listQuery.is_filtration_company"
        label="不显示付款方为上海缙嘉"
        true-label="Y"
        false-label="N"
        @change="handleFilter"
        @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button> -->
      <!-- <el-button style="margin-bottom:0" v-waves class="filter-item" type="primary" icon="el-icon-bank-card" @click="handleClaimBtn">收款认领</el-button> -->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleFinceBtn">导出</el-button>
      <!-- <el-button
        v-waves
        :disabled="multipleSelection.length==0"
        class="filter-item"
        type="danger"
        icon="el-icon-wallet"
        @click="handlePayApplyBtn">钉钉/飞书付款申请</el-button>
      <el-button
        v-waves
        :disabled="multipleSelection.length==0"
        class="filter-item"
        type="success"
        icon="el-icon-circle-plus-outline"
        @click="handleApplyInvoice">
        申请广告商发票
        <el-tooltip class="item" content="输入开票信息后可在线申请广告商发票" placement="top">
          <span class="el-icon-info" ></span>
        </el-tooltip>
      </el-button>
      <el-button
        v-waves
        :disabled="multipleSelection.length==0"
        class="filter-item"
        type="success"
        icon="el-icon-circle-plus-outline"
        @click="handleRedskinsApplyInvoice">
        提交红人发票
        <el-tooltip class="item" content="根据推广号可在线提交红人发票" placement="top">
          <span class="el-icon-info" ></span>
        </el-tooltip>
      </el-button>
      <el-button :disabled="!(checkPermissionByMeta('cancelaccept',this.$route.meta.page_functions) ==='9') || multipleSelection.length===0" class="filter-item" type="primary" @click="handleMultipleCencelEaccept">取消验收</el-button>
       -->
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :show-summary="summary"
      :summary-method="getSummaries"
      :data="list"
      :height="height-80-summaryHeight"
      class="tablestyleadv"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @selection-change="handleSelectionChange"
      @sort-change="sortChange">
      <el-table-column fixed label="选择" type="selection" width="65" />
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column
          v-if="item.field_code=='record_no'"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.record_no }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='contract_no'"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <ContractFile :contract-no="scope.row.contract_no" :can-edit="true" />
            <el-tag v-if="scope.row.contract_status">{{ scope.row.contract_status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='nick_name'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.nick_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='ad_brand'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.ad_brand }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='organization_name'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.organization_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='agency_name'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.agency_name }}</span>
            <span v-if="scope.row.ad_agency">|
              <span style="color:#4D939F">{{ scope.row.ad_agency }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='agency_short_name'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.agency_short_name }}</span>
          </template>
        </el-table-column>
        <!-- 推广总金额 -->
        <el-table-column
          v-else-if="item.field_code=='contract_amount'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span class="size18 conCps">
              <i
                v-if="scope.row.commission_flag === 'Y'"
                class="cps">c</i>{{ amountFormat(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='quotation_amount'||item.field_code=='com_total_amount'||item.field_code=='unreceived_amount'||item.field_code=='unpaid_amount'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span class="size18">{{ amountFormat(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <!-- 红人收益 -->
        <el-table-column
          v-else-if="item.field_code=='hr_share_amount'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-popover placement="top-start" title="调整备注" width="220" trigger="hover">
              <div>
                {{ scope.row.adjust_remark }}
              </div>
              <span v-if="scope.row.adjust_amount > 0" slot="reference">
                <i class="el-icon-chat-line-round" style="color:#d82424" ></i>
              </span>
            </el-popover>
            <span class="size18">{{ amountFormat(scope.row[item.field_code]) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='ad_put_plat_name'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.ad_put_plat_img">
              <a
                v-for="(item,index) in scope.row.ad_put_plat_img.split(',')"
                :href="scope.row.ad_href?scope.row.ad_href.split(',')[index]:'javascript:;'"
                :key="item+index"
                :target="scope.row.ad_href?(scope.row.ad_href.split(',')[index]?'_blank':''):''">
                <img
                  :src="BASE_CDN_API+item"
                  :alt="scope.row.ad_put_plat_name.split(',')[index]"
                  :title="scope.row.ad_put_plat_name.split(',')[index]"
                  style="width:20px;vertical-align: middle;"/>
              </a>
            </span>
            <span v-if="scope.row.cooperate_type">
              <el-tag v-for="(a,index) in scope.row.cooperate_type.split(',')" :key="index+a">{{ a }}</el-tag>
            </span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='ad_put_time'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.ad_put_time != '0001-01-01T00:00:00'">
              {{ parseTime(scope.row.ad_put_time,'{y}-{m}-{d}') }}
            </span>
            <span v-if="scope.row.actual_put_date">| {{ scope.row.actual_put_date }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='screen_shot'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span
              v-if="scope.row.screen_shot"
              style="color: #4D939F;text-decoration:underline;cursor:pointer"
              @click="handleLookPic(scope.row.screen_shot)">查看截图</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='ad_owner_ispay'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.ad_owner_ispay">
              <el-tag v-if="scope.row.ad_owner_ispay === 'Y'" type="success">已收款</el-tag>
              <el-tag v-if="scope.row.ad_owner_ispay === 'N'" type="danger">未收款</el-tag>
              <el-tag v-if="scope.row.ad_owner_ispay === 'P'" type="primary">部分收款</el-tag>
            </span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='is_pay_hr'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.is_pay_hr">
              <el-tag v-if="scope.row.is_pay_hr === 'Y'" type="success">已付款</el-tag>
              <el-tag v-if="scope.row.is_pay_hr === 'N'" type="danger">未付款</el-tag>
              <el-tag v-if="scope.row.is_pay_hr === 'P'" type="primary">部分付款</el-tag>
              <el-tag v-if="scope.row.is_pay_hr === 'A'" type="warning">付款审核中</el-tag>
              <span>{{ scope.row.pay_hr_date }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='customer_invoice_status'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.customer_invoice_status === '09'" type="danger">
              {{ scope.row.customer_invoice_status | parseInvoiceStatus }}</el-tag>
            <el-tag v-else type="primary">{{ scope.row.customer_invoice_status | parseInvoiceStatus }}</el-tag>
            <span v-if="scope.row.customer_invoice_id!=0">|</span>
            <a
              v-if="scope.row.customer_invoice_id!=0"
              href="javascript:void(0)"
              style="color: #4D939F;text-decoration:underline;"
              @click="downLoadinvoice(scope.row.customer_invoice_type, scope.row.customer_invoice_id)">开票明细下载</a>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='customer_invoice_type'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.customer_invoice_type==1" type="success">增值税专用发票(纸质)</el-tag>
            <el-tag v-if="scope.row.customer_invoice_type==2" type="success">普通发票(纸质)</el-tag>
            <el-tag v-if="scope.row.customer_invoice_type==3" type="success">INVOICE形式发票(电子)</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='hr_invoice_status'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.hr_invoice_status=='01'" type="primary">待确认</el-tag>
            <el-tag v-if="scope.row.hr_invoice_status=='02'" type="success">已归档</el-tag>
            <el-tag v-if="scope.row.hr_invoice_status=='10'" type="success">部分归档</el-tag>
            <el-tag v-if="scope.row.hr_invoice_status=='08'" type="danger">已驳回</el-tag>
            <el-popover v-if="scope.row.invoice_status === '08'" placement="right" width="600" trigger="click">
              <div style="max-height:600px;overflow-y:auto">
                <span>{{ scope.row.reject_remark }}</span>
                <div v-if="scope.row.reject_remark === 0">
                  <span style="min-height:300px;text-algin:center;">暂无数据</span>
                </div>
              </div>
              <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
              <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" ></i>查看原因</span>
            </el-popover>
            <el-tag v-if="scope.row.hr_invoice_type==1" type="success">增值税专用发票(纸质)</el-tag>
            <el-tag v-if="scope.row.hr_invoice_type==2" type="success">普通发票(纸质)</el-tag>
            <el-tag v-if="scope.row.hr_invoice_type==3" type="success">INVOICE形式发票(电子)</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='is_lock'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.is_lock">
              <el-tag v-if="scope.row.is_lock === 'N'" type="primary">执行中</el-tag>
              <el-tag v-if="scope.row.is_lock === 'Y'" type="success">已完成</el-tag>
              <el-tag v-if="scope.row.is_lock === 'C'" type="info">已取消</el-tag>
              <el-tag v-if="scope.row.is_lock === 'S'" type="success">已验收</el-tag>
            </span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='is_after_close_bill'"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.is_after_close_bill }}</span>
          </template>
        </el-table-column>
        <!-- 备注 -->
        <el-table-column
          v-else-if="item.field_code=='remark'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
        <!-- 品牌 -->
        <el-table-column
          v-else-if="item.field_code=='brand_name'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name }}</span>
          </template>
        </el-table-column>
        <!-- 销售方 -->
        <el-table-column
          v-else-if="item.field_code=='sales_account'"
          :show-overflow-tooltip="true"
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="false"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.sales_account }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else
          :fixed="item.freeze_type==''?false:item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="25">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>编辑/详情</span>
        </el-dropdown-item>
        <!-- 预计投放日期年份 < 2020 放开按钮 -->
        <!-- <el-dropdown-item
          :disabled="activeTableRow.is_lock != 'N'"
          size="mini"
          icon="el-icon-folder-checked"
          @click.native="handleAdvEacceptance(activeTableRow)">
          <span>广告验收</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('cancelaccept',this.$route.meta.page_functions) === '9'?true:false"
          :disabled="activeTableRow.is_lock != 'S'"
          size="mini"
          icon="el-icon-circle-close"
          @click.native="handleCencelEaccept(activeTableRow)">
          <span>取消验收</span>
        </el-dropdown-item> -->
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleCollectionDetail(activeTableRow)">
          <span>收款详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handlePaymentDetail(activeTableRow)">
          <span>付款详情</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item
          :disabled="activeTableRow.is_lock != 'S'"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleContractNo(activeTableRow)">
          <span>上传合同号</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="checkPermissionByMeta('delete',this.$route.meta.page_functions) === '9'?true:false"
          :disabled="activeTableRow.is_lock === 'Y'"
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item> -->
        <!-- 操作日志 -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :in-dialog="true"
            :id="activeTableRow.record_no"
            :height="500"
            title="操作日志"
            show-type="text"
            type="ad_hr_account_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :offset-y="20" :method="field_conf.function_method" @refresh="getList" />
    <!-- 查看截图 -->
    <el-dialog :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" title="查看" width="700px">
      <div class="dia-content">
        <UploadFile
          :files="file_path"
          :accepted-files="'.jpg,.gif,.png,.pdf'"
          :max-files="100"
          :disabled="true"
          :is-allow="false" />
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 新增编辑页面 -->
    <el-dialog
      :title="titleName"
      :close-on-click-modal="false"
      :visible.sync="dialogFormVisible"
      :append-to-body="true"
      top="5vh"
      width="1200px">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="right" label-width="160px">
        <p class="pp">广告信息</p>
        <el-row>
          <el-col :span="12">
            <el-form-item label="红人" prop="hr_id">
              <el-select
                v-trim
                :disabled="detailFlag"
                v-model="formdata.hr_id"
                filterable
                placeholder="请选择红人"
                style="width: 100%;"
                @change="handleGetOrganization">
                <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="红人结算公司" prop="organization_id">
              <el-select
                v-trim
                v-model="formdata.organization_id"
                :disabled="detailFlag"
                filterable
                placeholder="请选择红人结算公司"
                style="width: 100%;">
                <el-option v-for="item in organizationList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="品牌" prop="brand_code">
              <el-select
                v-trim
                v-model="formdata.brand_code"
                :disabled="detailFlag"
                filterable
                placeholder="请选择品牌"
                style="width: 100%;">
                <el-option
                  v-for="item in brandList"
                  :key="item.brand_code"
                  :label="item.brand_name"
                  :value="item.brand_code" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="广告名称" prop="ad_brand">
              <el-input
                v-trim
                :disabled="detailFlag"
                v-model="formdata.ad_brand"
                type="text"
                filterable
                placeholder="请输入广告名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="广告来源" prop="ad_source">
              <el-select
                v-trim
                :disabled="detailFlag"
                v-model="formdata.ad_source"
                filterable
                placeholder="请选择广告来源"
                style="width: 100%;"
                @change="handleCalculateHrBalance">
                <el-option v-for="item in adsourceList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="广告类型" prop="ads_type">
              <el-select
                v-trim
                v-model="formdata.ads_type"
                :disabled="disabledFlag"
                filterable
                placeholder="请选择广告类型"
                style="width: 100%;">
                <el-option v-for="item in ads_typeList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="广告商" prop="agency_id">
              <el-select
                v-trim
                v-model="formdata.agency_id"
                :disabled="disabledFlag"
                filterable
                placeholder="请选择广告商"
                style="width: 100%;">
                <el-option v-for="item in advList" :key="item.id" :label="item.company_name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合作形式" prop="cooperate_type">
              <el-select
                v-trim
                :disabled="detailFlag"
                v-model="formdata.cooperate_type"
                multiple
                filterable
                placeholder="请选择合作形式"
                style="width: 100%;"
                @change="handleCooperate">
                <el-option v-for="item in cooperationList" :key="item.name" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="投放平台" prop="ad_put_plat">
              <el-select
                v-trim
                v-model="formdata.ad_put_plat"
                :disabled="detailFlag"
                multiple
                filterable
                placeholder="请选择投放平台"
                style="width: 100%;">
                <el-option v-for="item in ad_put_platList" :key="item.name" :label="item.name" :value="item.name" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="对接人" prop="ad_accessor">
              <el-select
                v-trim
                v-model="formdata.ad_accessor"
                :disabled="detailFlag"
                filterable
                placeholder="请选择对接人"
                style="width: 100%;">
                <el-option v-for="item in pickList" :key="item.id" :label="item.user_name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="执行人" prop="ad_transactor">
              <el-select
                v-trim
                v-model="formdata.ad_transactor"
                :disabled="detailFlag"
                filterable
                placeholder="请选择执行人"
                style="width: 100%;">
                <el-option v-for="item in executorList" :key="item.id" :label="item.user_name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计投放日期" prop="ad_put_time">
              <el-date-picker
                v-trim
                :disabled="detailFlag"
                v-model="formdata.ad_put_time"
                type="date"
                placeholder="预计投放日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="-T标记" prop="T_flag">
              <el-checkbox v-trim :disabled="detailFlag" v-model="formdata.T_flag" true-label="Y" false-label="N" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="销售方" prop="sales_account">
              <el-select
                v-trim
                v-model="formdata.sales_account"
                :disabled="disabledFlag"
                filterable
                placeholder="请选择销售方"
                style="width: 100%;">
                <el-option
                  v-for="item in paidAccountKolList"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-trim
                v-model="formdata.remark"
                :disabled="detailFlag"
                :rows="3"
                placeholder="请输入备注"
                type="textarea"
                style="width:100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <p class="pp">合同信息</p>
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同编号" prop="contract_no">
              <el-input
                v-trim
                v-model="formdata.contract_no"
                :disabled="detailFlag"
                placeholder="请输入合同编号"
                type="text"
                style="width:100%;" />
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label="是否有CPS佣金" prop="commission_flag">
              <el-checkbox
                v-trim
                :disabled="detailFlag"
                v-model="formdata.commission_flag"
                true-label="Y"
                false-label="N" />
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.commission_flag === 'Y'" :span="9">
            <el-form-item label="佣金比例" prop="commission_rate">
              <el-input
                v-trim
                :disabled="detailFlag||!formdata.can_change"
                v-model="formdata.commission_rate"
                placeholder="请填写佣金比例"
                type="text"
                style="width:100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 合同币种，合同原币金额 -->
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同币种" prop="contract_currency">
              <el-select
                v-trim
                v-model="formdata.contract_currency"
                :disabled="detailFlag"
                clearable
                filterable
                placeholder="请选择合同币种"
                style="width: 100%;">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同原币金额" prop="original_contract_amount">
              <el-input
                v-trim
                v-model="formdata.original_contract_amount"
                :disabled="disabledFlag||!formdata.can_change"
                placeholder="请输入合同原币金额"
                type="text"
                style="width:100%;"
                @keyup.native="handleKeyUp($event)"
                @change="changeOriginalAmount" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="红人报价" prop="quotation_amount">
              <el-input
                v-trim
                :disabled="detailFlag || formdata.is_pay_hr!=='N' ||!formdata.can_change"
                v-model="formdata.quotation_amount"
                placeholder="请输入红人报价"
                type="text"
                style="width:100%;"
                @change="handleCalculateHrBalance"
                @keyup.native="handleKeyUp($event)" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同RMB金额" prop="contract_amount">
              <el-input
                v-trim
                :disabled="disabledFlag||!formdata.can_change"
                v-model="formdata.contract_amount"
                placeholder="请输入合同RMB金额"
                type="text"
                style="width:100%;"
                @change="handleCalculateHrBalance"
                @keyup.native="handleKeyUp($event)" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="微任务金额" prop="we_task_amount">
              <el-input
                v-trim
                :disabled="detailFlag||!formdata.can_change"
                v-model="formdata.we_task_amount"
                placeholder="请输入微任务金额"
                type="text"
                style="width:100%;"
                @change="handleCalculateHrBalance"
                @keyup.native="handleKeyUp($event)" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="粉丝头条金额" prop="fans_title_amount">
              <el-input
                v-trim
                :disabled="detailFlag||!formdata.can_change"
                v-model="formdata.fans_title_amount"
                placeholder="请输入粉丝头条金额"
                type="text"
                style="width:100%;"
                @change="handleCalculateHrBalance"
                @keyup.native="handleKeyUp($event)" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="返点" prop="rebate_amount">
              <el-input
                v-trim
                v-model="formdata.rebate_amount"
                :disabled="detailFlag||!formdata.can_change"
                placeholder="请输入返点金额"
                type="text"
                style="width:100%;"
                @keyup.native="handleKeyUp($event)"
                @change="handleCalculateHrBalance" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="红人调整收益" prop="adjust_amount">
              <el-input
                v-trim
                :disabled="detailFlag||!formdata.can_change"
                v-model="formdata.adjust_amount"
                placeholder="请输入红人调整收益"
                type="text"
                style="width:100%;"
                @change="handleAdjustInput"
                @keyup.native="handleKeyUp($event)" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="公司总收益" prop="com_total_amount">
              <el-input
                v-trim
                v-model="formdata.com_total_amount"
                disabled
                placeholder="请输入公司总收益"
                type="text"
                style="width:100%;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="红人收益" prop="hr_share_amount">
              <el-input
                v-trim
                v-model="formdata.hr_share_amount"
                disabled
                placeholder="请输入红人收益"
                type="text"
                style="width:100%;" />
            </el-form-item>

          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="推广总金额" prop="record_amount">
              <el-tooltip content="推广总金额=合同RMB金额+佣金" placement="top" effect="dark" style="width:4%;">
                <i class="el-icon-info" ></i>
              </el-tooltip>
              <el-input
                v-trim
                v-model="formdata.record_amount"
                disabled
                placeholder="请输入推广总金额"
                type="text"
                style="width:95%;" />
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.commission_flag === 'Y'" :span="12">
            <el-form-item label="CPS佣金" prop="commission_amount">
              <el-input
                v-trim
                :disabled="detailFlag||!formdata.can_change"
                v-model="formdata.commission_amount"
                placeholder="请填写CPS佣金"
                type="text"
                style="width:100%;"
                @change="handleCalculateHrBalance"
                @keyup.native="handleKeyUp($event)" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="调整备注" prop="adjust_remark">
              <el-input
                v-trim
                :disabled="detailFlag"
                v-model="formdata.adjust_remark"
                :rows="3"
                placeholder="请填写调整备注"
                type="textarea"
                style="width:100%;" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
      </div>
    </el-dialog>
    <!-- 广告验收 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleAdvCheck"
      :append-to-body="true"
      title="广告验收"
      width="600px">
      <el-form ref="sendAdvCheck" :model="formdataAdvCheck" label-position="right" label-width="120px">
        <el-row>
          <el-col v-for="(item,index) in formdataAdvCheck.list" :key="item+index" :span="24">
            <el-form-item
              :label="item.ad_name"
              :prop="'list.' + index + '.ad_href'"
              :rules="{required: true, message: '请输入广告链接', trigger: 'blur'}">
              <el-input v-trim v-model="item.ad_href" placeholder="请输入广告链接" type="text" style="width:100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              :rules="{required: true, message: '请选择实际投放日期', trigger: 'change'}"
              label="实际投放日期"
              prop="actual_put_date">
              <el-date-picker
                v-trim
                v-model="formdataAdvCheck.actual_put_date"
                :picker-options="pickerOptions"
                :disabled="!formdataAdvCheck.can_change"
                type="date"
                placeholder="请选择实际投放日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="activeTableRow.commission_flag === 'Y'">
          <el-col :span="24">
            <el-form-item label="CPS金额" prop="commission_amount">
              <el-input
                v-trim
                v-model="formdataAdvCheck.commission_amount"
                placeholder="请输入CPS金额"
                type="text"
                style="width:100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="activeTableRow.commission_flag === 'Y'">
          <el-col :span="24">
            <el-form-item label="佣金比例" prop="commission_rate">
              <el-input
                v-trim
                v-model="formdataAdvCheck.commission_rate"
                disabled
                placeholder="请输入佣金比例"
                type="text"
                style="width:100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-trim
                v-model="formdataAdvCheck.remark"
                placeholder="请输入备注"
                type="textarea"
                style="width:100%;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              :rules="{required: true, message: '请上传截图', trigger: 'change'}"
              label="上传截图"
              prop="screen_shot">
              <UploadFile
                id="logo"
                :files="formdataAdvCheck.screen_shot"
                :accepted-files="'.jpg,.gif,.png,.pdf'"
                :max-files="9999"
                :disabled="true"
                @changeFile="changeCompact" />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 增加备注 -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleAdvCheck = false">取消</el-button>
        <el-button type="primary" @click="handleAdvCheck">确定</el-button>
      </div>
    </el-dialog>
    <!-- 生成付款申请弹框 -->
    <PayRequest
      :open-pay-request="openPayRequest"
      :payment_type="'5'"
      :business_nos="business_nos"
      :hr_id="hr_id"
      @closePayRequest="closePayRequest" />
    <!-- 开票信息 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleInvoice"
      :append-to-body="true"
      title="申请开票"
      width="700px">
      <el-alert title="注：请仔细核对发票信息的准确性，以免发票红冲！" style="margin:0 0 20px 0" type="warning" show-icon />
      <el-tabs v-trim v-model="activeName" type="card">
        <el-tab-pane
          v-if="multipleSelection.length!==0 && multipleSelection[0].vendor_type === 'domestic'"
          label="增值税专用发票(纸质)"
          name="paper">
          <el-form
            ref="paperInvoiceForm"
            :model="paperInvoiceFormData"
            :rules="paperInvoiceRules"
            label-position="right"
            label-width="120px">
            <el-form-item label="发票明细" prop="ads_type">
              <el-select
                v-trim
                v-model="paperInvoiceFormData.ads_type"
                disabled
                clearable
                filterable
                placeholder="请选择广告类型"
                style="width: 100%;">
                <el-option v-for="item in ads_typeList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="推广号总金额" prop="original_contract_amount">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.original_contract_amount"
                placeholder="推广号总金额"
                disabled
                clearable />
            </el-form-item>
            <el-form-item label="发票抬头" prop="head_name">
              <el-input v-trim v-model="paperInvoiceFormData.head_name" disabled placeholder="请输入发票抬头" clearable />
            </el-form-item>
            <el-form-item label="税号" prop="duty_paragraph">
              <el-input v-trim v-model="paperInvoiceFormData.duty_paragraph" placeholder="请输入纳税人识别号" clearable />
            </el-form-item>
            <el-form-item label="开户银行" prop="deposit_bank">
              <el-input v-trim v-model="paperInvoiceFormData.deposit_bank" placeholder="请输入开户银行" clearable />
            </el-form-item>
            <el-form-item label="银行帐号" prop="bank_account">
              <el-input v-trim v-model="paperInvoiceFormData.bank_account" placeholder="请输入银行帐号" clearable />
            </el-form-item>
            <el-form-item label="企业地址" prop="company_address">
              <el-input v-trim v-model="paperInvoiceFormData.company_address" placeholder="请输入企业地址" clearable />
            </el-form-item>
            <el-form-item label="企业电话" prop="company_phone">
              <el-input v-trim v-model="paperInvoiceFormData.company_phone" placeholder="请输入企业电话" clearable />
            </el-form-item>
            <el-form-item label="开票资料" prop="image_url">
              <UploadFile
                :files="paperInvoiceFormData.image_url"
                :accepted-files="'.jpg,.gif,.png'"
                :max-files="100"
                :is-allow="true"
                :disabled="true"
                @changeFile="changePaperImage" />
              <el-popover placement="top-start" width="500" trigger="click">
                <img
                  :src="BASE_CDN_API+'/erpapi/Uploads/20200325/开票资料图示_d84afb56-5c89-448d-9792-fc8fc0d11140.png'"
                  style="width:100%"
                  alt=""/>
                <div slot="reference" style="color:red;" class="underline cp">请上传客户申请开票资料，便于财务验证开票信息，图示</div>
              </el-popover>
            </el-form-item>
            <el-form-item label="收件人姓名" prop="receiver_name">
              <el-input v-trim v-model="paperInvoiceFormData.receiver_name" placeholder="请输入收件人姓名" clearable />
            </el-form-item>
            <el-form-item label="收件人地址" prop="receiver_address">
              <el-input v-trim v-model="paperInvoiceFormData.receiver_address" placeholder="请输入收件人地址" clearable />
            </el-form-item>
            <el-form-item label="收件人电话" prop="receiver_mobile">
              <el-input v-trim v-model="paperInvoiceFormData.receiver_mobile" placeholder="请输入收件人电话" clearable />
            </el-form-item>
            <el-form-item label="一般纳税人证明" prop="prove_image_url">
              <UploadFile
                :files="paperInvoiceFormData.prove_image_url"
                :accepted-files="'.jpg,.gif,.png'"
                :max-files="100"
                :is-allow="true"
                :disabled="true"
                @changeFile="changeProveImageUrl" />
              <el-popover placement="top-start" width="700" trigger="click">
                <img
                  :src="BASE_CDN_API+'/erpapi/Uploads/20191228/微信图片_20191228173305_989d9abf-3e2a-42a9-87a2-37887deaca13.png'"
                  style="width:100%"
                  alt=""/>
                <div slot="reference" style="color:red;" class="underline cp">请上传一般纳税人的证明，图示</div>
              </el-popover>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input
                v-trim
                :rows="4"
                v-model="paperInvoiceFormData.remark"
                type="textarea"
                placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)"
                maxlength="100"
                show-word-limit />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane
          v-if="multipleSelection.length!==0 && multipleSelection[0].vendor_type === 'domestic'"
          label="普通发票(纸质)"
          name="regular">
          <el-form
            ref="regularInvoiceForm"
            :model="regularInvoiceFormData"
            :rules="regularInvoiceRules"
            label-position="right"
            label-width="120px">
            <el-form-item label="发票明细" prop="ads_type">
              <el-select
                v-trim
                v-model="regularInvoiceFormData.ads_type"
                disabled
                clearable
                filterable
                placeholder="请选择广告类型"
                style="width: 100%;">
                <el-option v-for="item in ads_typeList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="推广号总金额" prop="original_contract_amount">
              <el-input
                v-trim
                v-model="regularInvoiceFormData.original_contract_amount"
                placeholder="推广号总金额"
                disabled
                clearable />
            </el-form-item>
            <!-- <el-form-item label="抬头类型" prop="head_type">
              <el-select v-trim v-model="regularInvoiceFormData.head_type" filterable placeholder="请选择" style="width:100%;" @change="changeHeadType">
                <el-option v-for="item in company_list" :key="item.name" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item> -->
            <el-form-item label="发票抬头" prop="head_name">
              <el-input v-trim v-model="regularInvoiceFormData.head_name" disabled placeholder="请输入发票抬头" clearable />
            </el-form-item>
            <el-form-item v-if="regularInvoiceFormData.head_type === '1'" label="税号" prop="duty_paragraph">
              <el-input v-trim v-model="regularInvoiceFormData.duty_paragraph" placeholder="请输入纳税人识别号" clearable />
            </el-form-item>
            <el-form-item v-if="regularInvoiceFormData.head_type === '1'" label="开户银行" prop="deposit_bank">
              <el-input v-trim v-model="regularInvoiceFormData.deposit_bank" placeholder="请输入开户银行" clearable />
            </el-form-item>
            <el-form-item v-if="regularInvoiceFormData.head_type === '1'" label="银行帐号" prop="bank_account">
              <el-input v-trim v-model="regularInvoiceFormData.bank_account" placeholder="请输入银行帐号" clearable />
            </el-form-item>
            <el-form-item v-if="regularInvoiceFormData.head_type === '1'" label="企业地址" prop="company_address">
              <el-input v-trim v-model="regularInvoiceFormData.company_address" placeholder="请输入企业地址" clearable />
            </el-form-item>
            <el-form-item v-if="regularInvoiceFormData.head_type === '1'" label="企业电话" prop="company_phone">
              <el-input v-trim v-model="regularInvoiceFormData.company_phone" placeholder="请输入企业电话" clearable />
            </el-form-item>
            <el-form-item label="开票资料" prop="image_url">
              <UploadFile
                :files="regularInvoiceFormData.image_url"
                :accepted-files="'.jpg,.gif,.png'"
                :max-files="100"
                :is-allow="true"
                :disabled="true"
                @changeFile="changeRegularImage" />
              <el-popover placement="top-start" width="500" trigger="click">
                <img
                  :src="BASE_CDN_API+'erpapi/Uploads/20200325/开票资料图示_d84afb56-5c89-448d-9792-fc8fc0d11140.png'"
                  style="width:100%"
                  alt=""/>
                <div slot="reference" style="color:red;" class="underline cp">请上传客户申请开票资料，便于财务验证开票信息，图示</div>
              </el-popover>
            </el-form-item>
            <el-form-item label="收件人姓名" prop="receiver_name">
              <el-input v-trim v-model="regularInvoiceFormData.receiver_name" placeholder="请输入收件人姓名" clearable />
            </el-form-item>
            <el-form-item label="收件人地址" prop="receiver_address">
              <el-input v-trim v-model="regularInvoiceFormData.receiver_address" placeholder="请输入收件人地址" clearable />
            </el-form-item>
            <el-form-item label="收件人电话" prop="receiver_mobile">
              <el-input v-trim v-model="regularInvoiceFormData.receiver_mobile" placeholder="请输入收件人电话" clearable />
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input
                v-trim
                :rows="4"
                v-model="regularInvoiceFormData.remark"
                type="textarea"
                placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)"
                maxlength="100"
                show-word-limit />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane
          v-if="multipleSelection.length!==0 && multipleSelection[0].vendor_type === 'oversea'"
          label="INVOICE形式发票(电子)"
          name="invoice">
          <el-form
            ref="InvoiceForm"
            :model="invoiceFormData"
            :rules="InvoiceRules"
            label-position="right"
            label-width="130px">
            <el-form-item label="INVOICE模板" prop="invoice_template">
              <el-select
                v-trim
                v-model="invoiceFormData.invoice_template"
                clearable
                filterable
                placeholder="请选择INVOICE模板"
                style="width: 100%;">
                <el-option v-for="item in invoice_template" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item v-if="invoiceFormData.invoice_template==1" label="币种" prop="contract_currency">
              <el-input v-trim v-model="invoiceFormData.contract_currency" placeholder="币种" disabled clearable />
            </el-form-item>
            <el-form-item label="推广号原币总金额" prop="original_contract_amount">
              <el-input
                v-trim
                v-model="invoiceFormData.original_contract_amount"
                placeholder="推广号原币总金额"
                disabled
                clearable />
            </el-form-item>
            <el-form-item label="发票明细金额" prop="ads_type">
              <div v-for="(item,i) in invoiceFormData.detail_list" :key="i" style="display: inline-block;width: 100%;">
                <el-row :gutter="5">
                  <el-col :span="8">
                    <el-form-item :prop="'detail_list.' + i +'.goods_name'" :rules="InvoiceRules.goods_name" label="">
                      <el-input v-trim v-model="item.goods_name" placeholder="请输入发票明细" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item :prop="'detail_list.' + i +'.paid'" :rules="InvoiceRules.paid" label="">
                      <el-input v-trim v-model="item.paid" placeholder="请输入发票金额" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-button size="mini" type="primary" @click="addDetail(item,i)">+</el-button>
                    <el-button
                      v-if="invoiceFormData.detail_list.length>1"
                      size="mini"
                      type="danger"
                      @click="subDetail(item,i)">-</el-button>
                  </el-col>
                </el-row>
                <span style="color:red;">发票明细金额需与广告推广金额一致</span>
              </div>
            </el-form-item>
            <el-form-item v-if="invoiceFormData.invoice_template==1" label="发票抬头" prop="head_name">
              <el-input v-trim v-model="invoiceFormData.head_name" placeholder="请输入发票抬头" clearable />
            </el-form-item>
            <el-form-item v-if="invoiceFormData.invoice_template==1" label="发票地址" prop="receiver_address">
              <el-input v-trim v-model="invoiceFormData.receiver_address" placeholder="请输入发票地址" clearable />
            </el-form-item>
            <el-form-item v-if="invoiceFormData.invoice_template==1" label="客户电话" prop="receiver_mobile">
              <el-input v-trim v-model="invoiceFormData.receiver_mobile" placeholder="请输入客户电话" clearable />
            </el-form-item>
            <el-form-item v-if="invoiceFormData.invoice_template==1" label="客户邮箱" prop="mailbox">
              <el-input v-trim v-model="invoiceFormData.mailbox" placeholder="请输入接收电子发票的邮箱" clearable />
            </el-form-item>
            <el-form-item v-if="invoiceFormData.invoice_template==1" label="业务员联系电话" prop="bussiness_mobile">
              <el-input v-trim v-model="invoiceFormData.bussiness_mobile" placeholder="请输入业务员联系电话" clearable />
            </el-form-item>
            <el-form-item v-if="invoiceFormData.invoice_template==1" label="业务员邮箱" prop="bussiness_mailbox">
              <el-input v-trim v-model="invoiceFormData.bussiness_mailbox" placeholder="请输入接收业务员邮箱" clearable />
            </el-form-item>
            <el-form-item label="开票资料" prop="image_url">
              <UploadFile
                :files="invoiceFormData.image_url"
                :accepted-files="'.jpg,.gif,.png'"
                :max-files="100"
                :is-allow="true"
                :disabled="true"
                @changeFile="changeInvoiceImage" />
              <el-popover placement="top-start" width="500" trigger="click">
                <img
                  :src="BASE_CDN_API+'erpapi/Uploads/20200325/开票资料图示_d84afb56-5c89-448d-9792-fc8fc0d11140.png'"
                  style="width:100%"
                  alt=""/>
                <div slot="reference" style="color:red;" class="underline cp">请上传客户申请开票资料，便于财务验证开票信息，图示</div>
              </el-popover>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoice = false">取消</el-button>
        <el-button :disabled="!canApply" type="primary" @click="submitInvoiceApply()">申请开票</el-button>
      </div>
    </el-dialog>
    <!-- 红人发票（进项） -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleRedskinsInvoice"
      :append-to-body="true"
      title="申请开票"
      width="800px">
      <el-alert title="注：请仔细核对提交红人发票的金额，避免发票退回！" style="margin:0 0 20px 0" type="warning" show-icon />
      <el-form
        ref="redskinsInvoiceForm"
        :model="redskinsInvoiceFormData"
        :rules="redskinsInvoiceRules"
        label-position="right"
        label-width="120px">
        <el-form-item label="推广号" prop="trade_no">
          <el-row>
            <el-col :span="18">
              <el-input v-trim v-model="redskinsInvoiceFormData.trade_no" placeholder="请输入推广号" disabled />
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item v-if="enterprises_type === '0'" label="红人收益" prop="hr_share_amount">
          <el-row>
            <el-col :span="18">
              <el-input v-trim v-model="redskinsInvoiceFormData.hr_share_amount" placeholder="请输入红人收益" disabled />
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item v-if="enterprises_type === '1'" label="红人收益RMB" prop="hr_share_amount">
          <el-row>
            <el-col :span="18">
              <el-input v-trim v-model="redskinsInvoiceFormData.hr_share_amount" placeholder="请输入红人收益" disabled />
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label="开票单位" prop="organization_name">
          <el-row>
            <el-col :span="18">
              <el-input v-trim v-model="redskinsInvoiceFormData.organization_name" placeholder="开票单位" disabled />
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item v-if="enterprises_type === '1'" label="币种" prop="invoice_curreny">
          <el-row>
            <el-col :span="18">
              <el-input v-trim v-model="redskinsInvoiceFormData.invoice_curreny" placeholder="请输入币种" disabled />
            </el-col>
          </el-row>
        </el-form-item>
        <!-- 境内专票 -->
        <div v-if="enterprises_type === '0'">
          <div v-for="(item, index) in redskinsInvoiceFormData.code_list" :key="index">
            <el-form-item
              :prop="'code_list.' + index +'.invoice_amount'"
              :rules="redskinsInvoiceRules.invoice_amount"
              label="发票金额">
              <el-row>
                <el-col :span="18">
                  <el-input v-trim v-model="item.invoice_amount" placeholder="请输入发票金额" />
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item
              :prop="'code_list.' + index +'.invoice_date'"
              :rules="redskinsInvoiceRules.invoice_date"
              label="发票日期">
              <el-row>
                <el-col :span="18">
                  <el-date-picker
                    v-trim
                    v-model="item.invoice_date"
                    type="date"
                    style="width:100%;"
                    placeholder="请选择发票日期"
                    value-format="yyyy-MM-dd" />
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item
              :prop="'code_list.' + index +'.invoice_code'"
              :rules="redskinsInvoiceRules.invoice_code"
              label="发票代码">
              <el-row>
                <el-col :span="18">
                  <el-input
                    v-trim
                    v-model="item.invoice_code"
                    placeholder="请输入10~12位数字发票代码"
                    onkeyup="this.value = this.value.replace(/[^\d.]/g,'');"
                    max-length="12" />
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item
              :prop="'code_list.' + index +'.invoice_no'"
              :rules="redskinsInvoiceRules.invoice_no"
              label="发票号码">
              <el-row>
                <el-col :span="18">
                  <el-input
                    v-trim
                    v-model="item.invoice_no"
                    placeholder="请输入8~10位数字发票号码"
                    onkeyup="this.value = this.value.replace(/[^\d.]/g,'');"
                    max-length="10" />
                </el-col>
                <el-col :span="4" style="float:right">
                  <el-button size="mini" type="primary" @click="handleAddRowInvoice()">+</el-button>
                  <el-button v-if="index!==0" size="mini" type="danger" @click="handleDelRowInvoice(item, index)">-
                  </el-button>
                </el-col>
              </el-row>
            </el-form-item>
          </div>
        </div>
        <el-form-item v-if="enterprises_type === '0'" label="发票附件" prop="image_url">
          <UploadFile
            :files="redskinsInvoiceFormData.image_url"
            :accepted-files="'.jpg,.gif,.png,.pdf'"
            :max-files="100"
            :is-allow="true"
            :disabled="true"
            @changeFile="changeRedskinsInvoiceImage" />
          <div style="color:red;">上传已开发票的图片或pdf，可传多张</div>
        </el-form-item>
        <!-- 境外invoice -->
        <div v-if="enterprises_type === '1'">
          <div v-for="(item, index) in redskinsInvoiceFormData.form_code_list" :key="index">
            <el-form-item
              :prop="'form_code_list.' + index +'.invoice_rate'"
              :rules="redskinsInvoiceRules.invoice_rate"
              label="汇率">
              <el-row>
                <el-col :span="18">
                  <el-input v-trim v-model="item.invoice_rate" placeholder="请输入汇率" />
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item
              :prop="'form_code_list.' + index +'.invoice_origin_amount'"
              :rules="redskinsInvoiceRules.invoice_origin_amount"
              label="发票金额(外币)">
              <el-row>
                <el-col :span="18">
                  <el-input v-trim v-model="item.invoice_origin_amount" placeholder="请输入发票金额" />
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item
              :prop="'form_code_list.' + index +'.invoice_date'"
              :rules="redskinsInvoiceRules.invoice_date"
              label="发票日期">
              <el-row>
                <el-col :span="18">
                  <el-date-picker
                    v-trim
                    v-model="item.invoice_date"
                    type="date"
                    style="width:100%;"
                    placeholder="请选择发票日期"
                    value-format="yyyy-MM-dd" />
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item
              :prop="'form_code_list.' + index +'.invoice_image_url'"
              :rules="redskinsInvoiceRules.invoice_image_url"
              label="发票附件">
              <el-row>
                <el-col :span="18">
                  <UploadFile
                    :files="item.invoice_image_url"
                    :accepted-files="'.jpg,.gif,.png'"
                    :max-files="100"
                    :is-allow="true"
                    :disabled="true"
                    @changeFile="changeRedskinsOutInvoiceImage($event, index)" />
                </el-col>
                <el-col :span="4" style="float:right">
                  <el-button size="mini" type="primary" @click="handleAddRowOutInvoice()">+</el-button>
                  <el-button v-if="index!==0" size="mini" type="danger" @click="handleDelRowOutInvoice(item, index)">-
                  </el-button>
                </el-col>
              </el-row>
            </el-form-item>
          </div>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRedskinsInvoice = false">取消</el-button>
        <el-button :disabled="!canApply" type="primary" @click="submitRedskinsInvoiceApply('redskinsInvoiceForm')">申请开票
        </el-button>
      </div>
    </el-dialog>
    <!-- 付款详情模态框 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleCollectionDetail"
      :append-to-body="true"
      title="收款详情"
      width="800px">
      <p>
        <span style="font-weight:700"> 实收金额：</span>
        <span class="redF">{{ totalCollectionAmount }}</span>
      </p>
      <el-table
        ref="tablePaneR"
        :loading="listLoadingPaneR"
        :data="listPaneR"
        :height="300"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column label="应收" prop="receivable" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.receivable) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="实收" prop="recipts" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.recipts) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="收款时间" prop="recipts_time" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.recipts_time != '0001-01-01T00:00:00'">{{ parseTime(scope.row.recipts_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="打款人" prop="pay_man" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_man }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCollectionDetail = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 收款详情模态框 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisiblePaymentDetail"
      :append-to-body="true"
      title="付款详情"
      width="800px">
      <p>
        <span style="font-weight:700"> 实付金额：</span>
        <span class="redF">{{ totalPaymentAmount }}</span>
      </p>
      <el-table
        ref="tablePaneRRCol"
        :loading="listLoadingPaneRRCol"
        :data="listPaneRRCol"
        :height="300"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column label="应付" prop="payable" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.payable) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="实付" prop="payment" align="center">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.payment) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="付款时间" prop="payment_time" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.payment_time != '0001-01-01T00:00:00'">{{ parseTime(scope.row.payment_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="收款人" prop="payment_man" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.payment_man }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisiblePaymentDetail = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 上传合同号 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleContractNo"
      :append-to-body="true"
      title="上传合同号"
      width="600px">
      <el-form
        ref="ruleContractNo"
        :model="ruleContractNo"
        :rules="ruleContractNoRules"
        label-position="right"
        label-width="120px">
        <el-form-item label="合同号" prop="contract_no">
          <el-input v-trim v-model="ruleContractNo.contract_no" placeholder="请输入合同号" type="text" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleContractNo = false">关闭</el-button>
        <el-button type="primary" @click="submitContractNo">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetAdsAccountList, // 列表
  CalculateHrBalance, // 计算公用接口
  GetAdsAccountDetail, // 编辑回显
  SaveAdsAccount, // 保存
  GetHrOrganList, // 红人单位
  GetReciptsAndPaymentDetails, // 详情付款和收款
  DeleteAdsAccount, // 删除（只能yiko）
  ReleaseAdsAccount, // 广告验收
  ExportAdsInfo, // 导出
  CancleReleaseAdsAccount, // 取消验收
  CheckContractNo,
  UpdateContractNo, // 上传合同号
  GetBrandInfo // 获取品牌
} from '@/api/media'
import {
  GetCelebrityByCondition, // 红人远程模糊搜索
  GetBaseDataByCodetype, // 合作形式，广告方，广告来源
  GetAdsTransactor, // 对接人
  GetAdsAgency, // 代理商
  GetHongrenOrgListByHrid, // 红人机构
  GetHongrenOrgList // 红人结算公司
} from '@/api/common'
import {
  GetPaperInvoiceToCustomer,
  CheckHrTradeStatus,
  AddInvoiceToHrOwner,
  GetInvoiceForm,
  CheckHrInfo,
  AddInvoiceToHr,
  GetInvoiceCustomerInfoByHeadName
} from '@/api/invoiceManagement'
import waves from '@/directive/waves' // Waves directive
import splitPane from 'vue-splitpane'
import {
  parseTime,
  amountFormat
} from '@/utils/index'
import Pagination from '@/components/Pagination'
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import PayRequest from '@/components/PayRequest'
import ContractFile from '@/components/ContractFile'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'AdvSystem',
  components: {
    Pagination,
    splitPane,
    Contextmenu,
    UploadFile,
    PayRequest,
    Log,
    HeaderContextmenu,
    ContractFile
  },
  directives: {
    waves
  },
  filters: {
    parseInvoiceStatus(val) {
      switch (val) {
        case '01':
          return '待开票'
          break
        case '02':
          return '已开票'
          break
        case '03':
          return '已取票'
          break
        case '04':
          return '已完成'
          break
        case '08':
          return '已驳回'
          break
        case '09':
          return '已红冲'
          break
        case '16':
          return '草稿'
          break
        case '13':
          return '已取消'
          break
        case '14':
          return '已作废'
          break
        default:
          return '未申请'
          break
      }
    }
  },
  data() {
    var validatecontract = (rule, value, callback) => {
      if (this.formdata.contract_no) {
        CheckContractNo({
          contract_no: this.formdata.contract_no
        }).then(
          response => {
            if (response.data.res_status_code === '0') {
              callback()
            } else {
              callback(new Error(response.data.res_message))
            }
          }
        )
      } else {
        callback()
      }
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      brandList: [], // 品牌
      dialogVisibleContractNo: false, // 上传合同号
      ruleContractNo: {
        contract_no: '' // 合同号
      },
      ruleContractNoRules: {
        contract_no: [{
          required: true,
          message: '请填写合同号',
          trigger: 'blur'
        }]
      },
      redMansellList: [], // 红人结算公司
      dialogVisibleCollectionDetail: false, // 收款详情
      dialogVisiblePaymentDetail: false, // 付款详情
      dialogVisibleAdvCheck: false, //! 广告验收
      formdataAdvCheck: {
        list: [],
        screen_shot: '', // 截图
        actual_put_date: '', // 实际投放日期
        remark: '', // 备注
        commission_amount: '', // CPS金额
        commission_rate: '' // 佣金比例
      },
      detailFlag: false, //! 当广告状态是已完成时候禁用
      disabledFlag: false,
      activeNamePaneR: 'first', // 下半部分
      record_noTop: '', // 推广号
      totalCollectionAmount: '0', // 实收金额
      totalPaymentAmount: '0', // 实付金额
      totalRedmanAmount: '0', // 公司收益
      listLoadingPaneR: false,
      listPaneR: [],
      listLoadingPaneRRCol: false,
      listPaneRRCol: [],
      dialogFormVisibleLookPic: false, // 查看截图
      file_path: '',
      contract_noLook: '', // 记录合同号
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      sum_data: {},
      listLoading: false, // 加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        is_filtration_company: 'Y',
        dateStatus: '00' // 预计投放日期
      },
      field_conf: {},
      dateStatusList: [{
        label: '预计投放日期',
        value: '00'
      },
      {
        label: '实际投放日期',
        value: '01'
      }
      ],
      redList: [], // 红人list
      organizationList: [], // 红人机构
      advList: [], // 广告商（付款方）
      pickList: [], // 对接人
      executorList: [], // 执行人
      titleName: '', // 新增编辑
      cooperationList: [], // 合作形式
      adagencyList: [], // 代理方
      adsourceList: [], // 广告来源
      ad_put_platList: [], // 投放平台
      currencyList: [], // 合同币种
      thirdValueFlag: true, // 调整第三方收益
      payList: [{
        name: '已付款',
        value: 'Y'
      },
      {
        name: '未付款',
        value: 'N'
      },
      {
        name: '部分付款',
        value: 'P'
      },
      {
        name: '付款审核中',
        value: 'A'
      }
      ], // 付款状态
      collList: [{
        name: '已收款',
        value: 'Y'
      },
      {
        name: '未收款',
        value: 'N'
      },
      {
        name: '部分收款',
        value: 'P'
      }
      ], // 收款状态
      // 开票状态
      billingstatusList: [{
        name: '草稿',
        value: '16'
      },
      {
        name: '待开票',
        value: '01'
      },
      {
        name: '已开票',
        value: '02'
      },
      {
        name: '已取票',
        value: '03'
      },
      {
        name: '已完成',
        value: '04'
      },
      {
        name: '已驳回',
        value: '08'
      },
      {
        name: '已红冲',
        value: '09'
      },
      {
        name: '未申请',
        value: '00'
      },
      {
        name: '已取消',
        value: '13'
      },
      {
        name: '已作废',
        value: '14'
      }
      ],
      // 广告类型
      ads_typeList: [],
      lockList: [{
        name: '执行中',
        value: 'N'
      },
      {
        name: '已验收',
        value: 'S'
      },
      {
        name: '已完成',
        value: 'Y'
      },
      {
        name: '已取消',
        value: 'C'
      }
      ],
      multipleSelection: [], // 多选
      dialogFormVisible: false, // 新增编辑模态框
      formdata: {
        id: null, // 行id
        hr_id: '', // 红人
        organization_id: '', // 红人机构
        ad_brand: '', // 广告名称
        ad_source: '', // 广告来源
        brand_code: '', // 品牌
        ads_type: '', // 广告类型
        agency_id: '', // 广告商(付款方)
        cooperate_type: [], // 合作形式
        ad_put_plat: [], // 投放平台
        ad_put_time: '', // 投放日期
        ad_accessor: '', // 对接人
        ad_transactor: '', // 执行人
        remark: '', // 备注
        contract_no: '', // 合同编号
        quotation_amount: 0, // 红人报价
        contract_amount: 0, // 合同金额
        we_task_amount: 0, // 微任务金额
        contract_is_tax: '', // 是否含税
        commission_flag: 'N',
        commission_amount: '', // CPS金额
        commission_rate: '', // 佣金比例
        contract_currency: 'CNY', // 合同币种
        original_contract_amount: '', // 合同原币金额
        hr_share_amount: 0, // 红人收益
        com_share_amount: 0, // 公司收益(不含微任务)
        third_share_amount: 0, // 第三方收益
        is_adjust_third_share: 'N', // 调整第三方收益
        wetask_operate_amount: 0, // 微任务公司运营费
        com_total_amount: 0, // 公司总收益
        regular_amount: 0, // 固定分润(红人+机构)
        adjust_amount: 0, // 红人调整收益
        goods_return_amount: 0, // 公司货返收益
        actual_amount: 0, // todos活动收益
        record_amount: 0, // 推广号总金额
        fans_title_amount: 0, // 粉丝头条金额
        rebate_amount: 0, // 返点金额
        adjust_remark: '', // 调整备注
        sales_account: '', // 付款方
        T_flag: 'N' // -T标记
      },
      rules: {
        // brand_code:[
        //   { required: true, message: "请选择品牌", trigger: "change" }
        // ],
        hr_id: [{
          required: true,
          message: '请选择红人',
          trigger: 'change'
        }],
        ad_brand: [{
          required: true,
          message: '请输入广告名称',
          trigger: 'blur'
        }],
        ad_source: [{
          required: true,
          message: '请选择广告来源',
          trigger: 'change'
        }],
        ads_type: [{
          required: true,
          message: '请选择广告来源',
          trigger: 'change'
        }],
        agency_id: [{
          required: true,
          message: '请选择广告商',
          trigger: 'change'
        }],
        cooperate_type: [{
          required: true,
          message: '请选择合作形式',
          trigger: 'change'
        }],
        ad_put_plat: [{
          required: true,
          message: '请选择投放平台',
          trigger: 'change'
        }],
        ad_put_time: [{
          required: true,
          message: '请选择投放日期',
          trigger: 'change'
        }],
        ad_accessor: [{
          required: true,
          message: '请选择对接人',
          trigger: 'change'
        }],
        ad_transactor: [{
          required: true,
          message: '请选择执行人',
          trigger: 'change'
        }],
        contract_currency: [{
          required: true,
          message: '请选择合同币种',
          trigger: 'change'
        }],
        original_contract_amount: [{
          required: true,
          message: '请输入合同原币金额',
          trigger: 'blur'
        }],
        contract_amount: [{
          required: true,
          message: '请输入推广号金额',
          trigger: 'blur'
        }],
        contract_no: [{
          validator: validatecontract,
          trigger: 'blur'
        }],
        sales_account: [{
          required: true,
          message: '请选择销售方',
          trigger: 'change'
        }]
      },
      compact: '', // 上传文件
      openPayRequest: false, // 打开付款申请
      business_nos: '', // 选择后生成申请得业务单号
      hr_id: null, // 收款方
      isTrandeStatus: false, // 是否可以申请开票flag
      isHrInfo: false, // 是否可以开红人发票 进项
      dialogVisibleInvoice: false,
      activeName: 'paper', // 发票类型 0普通发票（电子） 1增值税专用发票（纸质）
      elecInvoiceRules: {
        head_name: [{
          required: true,
          message: '请输入发票抬头',
          trigger: 'blur'
        }],
        duty_paragraph: [{
          required: true,
          message: '请输入纳税人识别号',
          trigger: 'blur'
        }],
        image_url: [{
          required: true,
          message: '请上传客户申请开票截图',
          trigger: 'change'
        }]
      },
      paperInvoiceRules: {
        head_name: [{
          required: true,
          message: '请输入发票抬头',
          trigger: 'blur'
        }],
        duty_paragraph: [{
          required: true,
          message: '请输入纳税人识别号',
          trigger: 'blur'
        }],
        deposit_bank: [{
          required: true,
          message: '请输入开户银行',
          trigger: 'blur'
        }],
        bank_account: [{
          required: true,
          message: '请输入银行账号',
          trigger: 'blur'
        }],
        company_address: [{
          required: true,
          message: '请输入企业地址',
          trigger: 'blur'
        }],
        company_phone: [{
          required: true,
          message: '请输入企业电话',
          trigger: 'blur'
        }],
        receiver_name: [{
          required: true,
          message: '请输入收件人姓名',
          trigger: 'blur'
        }],
        receiver_address: [{
          required: true,
          message: '请输入收件人地址',
          trigger: 'blur'
        }],
        receiver_mobile: [{
          required: true,
          message: '请输入收件人电话',
          trigger: 'blur'
        }],
        image_url: [{
          required: true,
          message: '请上传客户申请开票资料',
          trigger: 'change'
        }],
        prove_image_url: [{
          required: true,
          message: '请上传一般纳税人证明',
          trigger: 'change'
        }]
      },
      regularInvoiceRules: {
        head_name: [{
          required: true,
          message: '请输入发票抬头',
          trigger: 'blur'
        }],
        duty_paragraph: [{
          required: true,
          message: '请输入纳税人识别号',
          trigger: 'blur'
        }],
        receiver_name: [{
          required: true,
          message: '请输入收件人姓名',
          trigger: 'blur'
        }],
        receiver_address: [{
          required: true,
          message: '请输入收件人地址',
          trigger: 'blur'
        }],
        receiver_mobile: [{
          required: true,
          message: '请输入收件人电话',
          trigger: 'blur'
        }],
        image_url: [{
          required: true,
          message: '请上传客户申请开票资料',
          trigger: 'change'
        }]
      },
      InvoiceRules: {
        invoice_template: [{
          required: true,
          message: '请选择INVOICE模板',
          trigger: 'blur'
        }],
        rate: [{
          required: true,
          message: '请输入汇率',
          trigger: 'blur'
        }],
        head_name: [{
          required: true,
          message: '请输入发票抬头',
          trigger: 'blur'
        }],
        receiver_name: [{
          required: true,
          message: '请输入收件人姓名',
          trigger: 'blur'
        }],
        receiver_address: [{
          required: true,
          message: '请输入发票地址',
          trigger: 'blur'
        }],
        receiver_mobile: [{
          required: true,
          message: '请输入客户电话',
          trigger: 'blur'
        }],
        mailbox: [{
          required: true,
          message: '请输入客户邮箱',
          trigger: 'blur'
        }],
        bussiness_mobile: [{
          required: true,
          message: '请输入业务员联系电话',
          trigger: 'blur'
        }],
        bussiness_mailbox: [{
          required: true,
          message: '请输入业务员邮箱',
          trigger: 'blur'
        }],
        goods_name: [{
          required: true,
          message: '请输入发票明细',
          trigger: 'blur'
        }],
        paid: [{
          required: true,
          message: '请输入发票金额',
          trigger: 'blur'
        }],
        image_url: [{
          required: true,
          message: '请上传客户申请开票资料',
          trigger: 'change'
        }],
        prove_image_url: [{
          required: true,
          message: '请上传一般纳税人证明',
          trigger: 'change'
        }]
      },
      company_list: [
        // 帐户类型
        {
          name: '个人',
          value: '0'
        },
        {
          name: '企业',
          value: '1'
        }
      ],
      invoice_template: [{
        name: '缙添模板',
        value: 1
      },
      {
        name: '客户模板',
        value: 2
      }
      ],
      invoice_type: [{
        name: '增值税专用发票(纸质)',
        value: 1
      },
      {
        name: '普通发票(纸质)',
        value: 2
      },
      {
        name: 'INVOICE形式发票(电子)',
        value: 3
      }
      ],
      invoiceStatusList: [{
        label: '全部',
        value: '00'
      },
      {
        label: '待确认',
        value: '01'
      },
      {
        label: '已归档',
        value: '02'
      },
      {
        label: '已驳回',
        value: '08'
      },
      {
        label: '部分归档',
        value: '10'
      }
      ],
      invoiceCompanyList: [],
      canApply: true,
      paperInvoiceFormData: {
        image_url: ''
      },
      regularInvoiceFormData: {},
      invoiceFormData: {},
      dialogVisibleRedskinsInvoice: false, // 红人发票modal
      dialogVisibleShowLog: false, // Log是否展示
      enterprises_type: '0', // 0 境内  1 境外
      redskinsInvoiceFormData: {
        // 红人发票data
        code_list: [
          // 境内code_list
          {
            invoice_amount: '',
            invoice_code: '',
            invoice_no: '',
            invoice_date: ''
          }
        ],
        form_code_list: [
          // 境外code_list
          {
            invoice_rate: '',
            invoice_origin_amount: '',
            image_url: '',
            invoice_date: ''
          }
        ]
      },
      redskinsInvoiceRules: {
        // 红人发票rules
        biz_customer_id: [{
          required: true,
          message: '请输入开票单位',
          trigger: 'change'
        }],
        invoice_curreny: [{
          required: true,
          message: '请输入币种',
          trigger: 'blur'
        }],
        invoice_amount: [{
          required: true,
          message: '请输入发票金额',
          trigger: 'blur'
        }],
        invoice_code: [{
          required: true,
          message: '请输入发票代码',
          trigger: 'blur'
        }],
        invoice_no: [{
          required: true,
          message: '请输入发票号码',
          trigger: 'blur'
        }],
        invoice_rate: [{
          required: true,
          message: '请输入汇率',
          trigger: 'blur'
        }],
        invoice_origin_amount: [{
          required: true,
          message: '请输入发票金额',
          trigger: 'blur'
        }],
        invoice_image_url: [{
          required: true,
          message: '请上传发票附件',
          trigger: 'blur'
        }],
        invoice_date: [{
          required: true,
          message: '请选择发票日期',
          trigger: 'change'
        }]
      },
      summary: false,
      height: 700,
      summaryHeight: 0,
      paidAccountKolList: [],
      adv_system_ignore_agency_id: '',
      adv_system_ignore_hr_id: '',
      check_time: '',
      pickerOptions: {
        disabledDate: time => {
          return time.getTime() < this.getBeginTime() || time.getTime() > Date.now()
        }
      }
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    parseTime,
    amountFormat,
    checkPermissionByMeta, // 权限管理
    getBeginTime() {
      var nowdays = new Date()
      let returnDate = null
      // 判断当前日是否超过每月配置的关账时间
      if (new Date().getDate() > this.check_time) {
        // 超出时，可选开始时间为当月1号
        returnDate = nowdays.setDate(1) - 24 * 60 * 60 * 1000 // 获取这月1号
      } else {
        // 未超出时，可选开始时间为上月1号
        var year = nowdays.getFullYear()
        var month = nowdays.getMonth()
        if (month === 0) {
          month = 12
          year = year - 1
        }
        if (month < 10) {
          month = '0' + month
        }
        var startDate = year + '-' + month + '-01'
        returnDate = new Date(startDate).getTime() - 24 * 60 * 60 * 1000 // 获取上月1号
      }
      return returnDate
    },
    // 上传合同号
    handleContractNo(row) {
      this.dialogVisibleContractNo = true
      this.$nextTick(() => {
        this.ruleContractNo.contract_no = row.contract_no
      })
    },
    submitContractNo() {
      this.$refs['ruleContractNo'].validate(valid => {
        if (valid) {
          CheckContractNo({
            contract_no: this.ruleContractNo.contract_no
          }).then(response => {
            if (response.data.res_status_code === '0') {
              UpdateContractNo({
                id: this.activeTableRow.id,
                contract_no: this.ruleContractNo.contract_no
              }).then(res => {
                if (res.data.res_status_code === '0') {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.getList()
                  this.dialogVisibleContractNo = false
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
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 上传文件
    changeCompact(i) {
      this.formdataAdvCheck.screen_shot = i
    },
    // 取消验收
    handleCencelEaccept(row) {
      this.$confirm('确定取消验收?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CancleReleaseAdsAccount({
            ids: row.id
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '取消验收成功!'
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
            message: '已取消操作'
          })
        })
    },
    // 取消验收multiple
    handleMultipleCencelEaccept() {
      const unfulfilledAr = []
      this.multipleSelection.map(item => {
        if (item.is_lock !== 'S') {
          unfulfilledAr.push(item)
        }
      })
      if (unfulfilledAr.length > 0) {
        let promptStr = ''
        unfulfilledAr.forEach(item => {
          promptStr += `${item.record_no}，`
        })
        this.$alert(`${promptStr} 非已验收状态，无法取消验收，请取消勾选后重试`, '提示', {
          confirmButtonText: '确定',
          callback: action => {
          }
        })
        return
      }
      let ids = []
      this.multipleSelection.map(item => {
        ids.push(item.id)
      })
      ids = ids.join(',')
      this.$confirm('确定取消验收?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CancleReleaseAdsAccount({
            ids
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '取消验收成功!'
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
        })
    },
    // 右击收款详情
    handleCollectionDetail(row) {
      this.record_noTop = row.record_no
      this.dialogVisibleCollectionDetail = true
      this.handleGetReciptsAndPaymentDetails()
    },
    // 右击付款详情
    handlePaymentDetail(row) {
      this.record_noTop = row.record_no
      this.dialogVisiblePaymentDetail = true
      this.handleGetReciptsAndPaymentDetails()
    },
    // 右击广告验收按钮
    handleAdvEacceptance(row) {
      if (row.organization_id === 0) {
        return this.$message({
          type: 'error',
          message: '红人结算公司还未维护，不能验收'
        })
      }
      this.dialogVisibleAdvCheck = true
      this.$nextTick(() => {
        this.$refs['sendAdvCheck'].resetFields()
        const list = row.ad_put_plat_name.split(',')
        this.formdataAdvCheck.list = list.map((item, index) => {
          const obj = {}
          obj.ad_name = item
          obj.ad_href = row.ad_href ? row.ad_href.split(',')[index] : ''
          return obj
        })
        this.formdataAdvCheck.actual_put_date = row.actual_put_date || '' // 实际投放日期
        this.formdataAdvCheck.screen_shot = row.screen_shot || ''
        this.formdataAdvCheck.commission_amount = row.commission_amount
        this.formdataAdvCheck.commission_rate = row.commission_rate
        this.formdataAdvCheck.remark = row.remark
        this.formdataAdvCheck.can_change = row.can_change
      })
    },
    //! 广告验收确定按钮
    handleAdvCheck() {
      this.$refs['sendAdvCheck'].validate(valid => {
        if (valid) {
          const obj = Object.assign({}, this.formdataAdvCheck)
          // 不能提前修改实际投放日期
          if (new Date(obj.actual_put_date).getTime() > new Date().getTime()) {
            return this.$message({
              type: 'error',
              message: '不能提前修改实际投放日期！'
            })
          }
          const listMap = obj.list.map(item => {
            return item.ad_href
          })
          const ad_href = listMap.join(',')
          const {
            screen_shot,
            actual_put_date,
            remark,
            commission_amount,
            commission_rate
          } = obj
          const params = {
            id: this.activeTableRow.id,
            ad_href,
            screen_shot,
            actual_put_date,
            remark,
            commission_amount,
            commission_rate
          }
          ReleaseAdsAccount(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '验收成功！'
              })
              this.getList()
              this.dialogVisibleAdvCheck = false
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 预计时间和实际时间互斥
    handleSwitch() {
      this.$set(this.listQuery, 'ad_put_time_from', '')
      this.$set(this.listQuery, 'ad_put_time_to', '')
      this.$set(this.listQuery, 'actual_put_date_from', '')
      this.$set(this.listQuery, 'actual_put_date_to', '')
    },
    // 查看截图
    handleLookPic(url) {
      this.dialogFormVisibleLookPic = true
      this.file_path = url
    },
    // 左右请求
    handleGetReciptsAndPaymentDetails() {
      this.listLoadingPaneR = true
      this.listLoadingPaneRRCol = true
      GetReciptsAndPaymentDetails({
        record_no: this.record_noTop
      }).then(res => {
        this.listLoadingPaneR = false
        this.listLoadingPaneRRCol = false
        if (res.data.res_status_code === '0') {
          this.listPaneR = res.data.res_content.recipts_list
          this.listPaneRRCol = res.data.res_content.payment_list
          // 计算收付款总金额
          let sumColl = 0
          let payColl = 0
          this.listPaneR.forEach(item => {
            sumColl += Number(item.recipts)
          })
          this.listPaneRRCol.forEach(item => {
            payColl += Number(item.payment)
          })
          this.totalCollectionAmount = this.amountFormat(sumColl)
          this.totalPaymentAmount = this.amountFormat(payColl)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getInfo() {
      // 合作形式
      GetBaseDataByCodetype({
        codetype: 'cele_work_type'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.cooperationList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 广告方
      GetBaseDataByCodetype({
        codetype: 'ad_agency'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.adagencyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 广告来源
      GetBaseDataByCodetype({
        codetype: 'ad_source'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.adsourceList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 广告类型
      GetBaseDataByCodetype({
        codetype: 'ads_type'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.ads_typeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 投放平台
      GetBaseDataByCodetype({
        codetype: 'cele_plateform_code'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.ad_put_platList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 币种
      GetBaseDataByCodetype({
        codetype: 'currency'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.currencyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 销售方
      GetBaseDataByCodetype({
        codetype: 'paid_account_kol'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.paidAccountKolList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'adv_system_ignore_agency_id'
      }).then(
        res => {
          if (res.data.res_status_code === '0') {
            this.adv_system_ignore_agency_id = res.data.res_content[0] ? res.data.res_content[0].name : ''
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({
        codetype: 'adv_system_ignore_hr_id'
      }).then(
        res => {
          if (res.data.res_status_code === '0') {
            this.adv_system_ignore_hr_id = res.data.res_content[0] ? res.data.res_content[0].name : ''
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
      // 红人
      GetCelebrityByCondition({
        is_hr_account: 'Y'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.redList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 广告商
      GetAdsAgency().then(res => {
        if (res.data.res_status_code === '0') {
          this.advList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 对接人/执行人
      GetAdsTransactor().then(res => {
        if (res.data.res_status_code === '0') {
          this.pickList = res.data.res_content
          this.executorList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 红人结算公司
      GetHongrenOrgList().then(res => {
        if (res.data.res_status_code === '0') {
          this.redMansellList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取广告品牌
      GetBrandInfo().then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取配置的每月关账时间
      GetBaseDataByCodetype({
        codetype: 'ad_hr_account_time'
      }).then(
        res => {
          if (res.data.res_status_code === '0') {
            this.check_time = res.data.res_content[0] ? res.data.res_content[0].name : ''
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    getList() {
      this.listLoading = true
      GetAdsAccountList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          this.sum_data = res.data.res_content.sum_data
          this.$nextTick(() => {
            this.$refs['table']&&this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs['table'] && this.$refs['table'].doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 列表删除
    handleDelete(row) {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteAdsAccount({
            id: row.id
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功！'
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
    //! 请求红人机构
    handleGetOrganization(val, organization_id, type) {
      this.organizationList = []
      this.$set(this.formdata, 'organization_id', '')
      GetHongrenOrgListByHrid({
        hr_id: val
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.organizationList = res.data.res_content || []
          if (this.organizationList.length !== 0) {
            const obj = this.organizationList.find(item => item.organ_status && item.organ_status == 1)
            if (obj) {
              this.$set(
                this.formdata,
                'organization_id',
                obj.id
              )
            } else {
              this.$set(
                this.formdata,
                'organization_id',
                ''
              )
            }
          }
          if (organization_id) {
            this.$set(this.formdata, 'organization_id', organization_id)
          }
          if (type !== 1) {
            this.handleCalculateHrBalance() // 调用计算接口
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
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
    //! 红人调整收益输入
    handleAdjustInput(val) {
      this.formdata.regular_amount = val
      this.formdata.hr_share_amount = val
      const amount = Number(
        Number(this.formdata.contract_amount) -
          Number(this.formdata.adjust_amount) -
          Number(this.formdata.fans_title_amount) -
          Number(this.formdata.rebate_amount) -
          Number(this.formdata.we_task_amount) +
          Number(this.formdata.wetask_operate_amount)
      ).toFixed(2)
      this.formdata.com_share_amount = amount
      this.formdata.com_total_amount = amount
    },
    //! 第三方收益
    handleThirdInput(val) {
      const amount =
          Number(this.formdata.contract_amount) -
          Number(this.formdata.hr_share_amount) -
          Number(this.formdata.fans_title_amount) -
          Number(this.formdata.we_task_amount) +
          Number(this.formdata.wetask_operate_amount) -
          Number(this.formdata.third_share_amount)
      this.formdata.com_share_amount = amount
      this.formdata.com_total_amount = amount
    },
    //! 合作形式如果有货补就全部置为0
    handleCooperate(data) {
      if (data.includes('店铺上架-货补')) {
        this.formdata.actual_amount = 0
        this.formdata.hr_share_amount = 0
        this.formdata.com_share_amount = 0
        this.formdata.third_share_amount = 0
        this.formdata.com_total_amount = 0
        this.formdata.regular_amount = 0
        this.formdata.goods_return_amount = this.formdata.contract_amount
      }
    },
    // 调用接口计算
    handleCalculateHrBalance() {
      const quotation_amount = Number(this.formdata.quotation_amount) // 红人报价
      const contract_amount = Number(this.formdata.contract_amount) // 合同RMB金额
      const we_task_amount = Number(this.formdata.we_task_amount) // 微任务金额
      const wetask_operate_amount = Number(this.formdata.wetask_operate_amount) // 微任务公司运营费
      const actual_amount = contract_amount - we_task_amount
      const original_contract_amount = Number(
        this.formdata.original_contract_amount
      )
      const hr_id = this.formdata.hr_id // 红人id
      const ad_source = this.formdata.ad_source // 广告来源
      const agency_id = this.formdata.agency_id // 广告商
      const ad_put_time = this.formdata.ad_put_time // 预计投放日期
      const commission_amount = this.formdata.commission_amount // 佣金金额
      const commission_flag = this.formdata.commission_flag // 是否cps佣金
      const fans_title_amount = Number(this.formdata.fans_title_amount) // 粉丝头条金额
      const rebate_amount = Number(this.formdata.rebate_amount) // 返点金额
      let record_no = null
      if (this.titleName === '新增') {
        record_no = null
      } else {
        record_no = this.activeTableRow.record_no
      }
      if (!hr_id || !ad_source || !agency_id) return
      if (
        isNaN(quotation_amount) ||
          isNaN(contract_amount) ||
          isNaN(we_task_amount) ||
          isNaN(wetask_operate_amount) ||
          isNaN(fans_title_amount) ||
          isNaN(rebate_amount)
      ) {
        return
      }
      if (contract_amount === 0 || original_contract_amount === 0) {
        return
      }
      const params = {
        hr_id,
        ad_source, // 广告来源
        agency_id, // 广告商
        quotation_amount, // 红人报价
        contract_amount, // 推广号金额
        we_task_amount, // 微任务金额
        wetask_operate_amount, // 微任务公司运营费
        actual_amount, // 活动收益
        original_contract_amount,
        ad_put_time, // 预计投放日期
        record_no, // 推广号
        commission_amount, //  佣金金额
        commission_flag, // 是否cps佣金
        fans_title_amount, // 粉丝头条金额
        rebate_amount // 返点金额
      }
      CalculateHrBalance(params).then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          this.formdata.com_share_amount = data.com_share_amount
          this.formdata.com_total_amount = data.com_total_amount
          this.formdata.hr_share_amount = data.hr_share_amount
          this.formdata.regular_amount = data.regular_amount
          this.formdata.third_share_amount = data.third_share_amount
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击新增按钮
    handleAddBtn() {
      this.detailFlag = false
      this.disabledFlag = false
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.thirdValueFlag = true
        this.formdata = {
          id: null, // 行id
          hr_id: '', // 红人
          organization_id: '', // 请选择红人机构
          ad_brand: '', // 广告名称
          ad_source: this.adsourceList[0].value, // 广告来源
          ads_type: this.ads_typeList[0].value, // 广告类型
          agency_id: '', // 广告商(付款方)
          cooperate_type: [this.cooperationList[0].name], // 合作形式
          ad_put_plat: [this.ad_put_platList[0].name], // 投放平台
          ad_put_time: '', // 投放日期
          ad_accessor: '', // 对接人
          ad_transactor: '', // 执行人
          remark: '', // 备注
          contract_no: '', // 合同编号
          quotation_amount: 0, // 红人报价
          contract_amount: 0, // 合同金额
          we_task_amount: 0, // 微任务金额
          contract_is_tax: '', // 是否含税
          commission_flag: 'N', // 是否CPS佣金
          commission_amount: '', // CPS金额
          commission_rate: '', // 佣金比例
          contract_currency: 'CNY', // 合同币种
          original_contract_amount: 0, // 合同原币金额
          hr_share_amount: 0, // 红人收益
          com_share_amount: 0, // 公司收益(不含微任务)
          third_share_amount: 0, // 第三方收益
          is_adjust_third_share: 'N', // 调整第三方收益
          wetask_operate_amount: 0, // 微任务公司运营费
          com_total_amount: 0, // 公司总收益
          regular_amount: 0, // 固定分润(红人+机构)
          adjust_amount: 0, // 红人调整收益
          goods_return_amount: 0, // 公司货返收益
          actual_amount: 0, // 活动收益
          record_amount: 0, // 推广号总金额
          fans_title_amount: 0, // 粉丝头条金额
          rebate_amount: 0, // 返点
          adjust_remark: '', // 调整备注
          T_flag: 'N', // -T标记
          is_pay_hr: 'N', // 红人报价可编辑
          can_change: true
        }
      })
    },
    // 右击编辑按钮
    handleEdit(row) {
      if (row.is_lock === 'Y' || row.is_lock === 'S') {
        this.detailFlag = true
      } else {
        this.detailFlag = false
      }
      // 广告商已申请开票后，不允许修改销售方/广告商/合同原币金额/合同RMB金额/广告类型(待开票 01 已开票 02  已取票 03 已完成04)
      if (row.is_lock === 'Y' || row.is_lock === 'S' || row.invoice_to_ad_owner === 'Y' || (row.invoice_to_ad_owner === 'N' && row.customer_invoice_status === '01')) {
        this.disabledFlag = true
      } else if (row.invoice_to_ad_owner === 'N') {
        // 可取消开票/作废发票/红冲发票 允许修改销售方/广告商/合同原币金额/合同RMB金额/广告类型
        this.disabledFlag = false
      }

      this.titleName = '编辑'
      this.dialogFormVisible = true
      this.thirdValueFlag = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        GetAdsAccountDetail({
          id: row.id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            const data = Object.assign({}, res.data.res_content)
            this.formdata = Object.assign({}, res.data.res_content)
            this.formdata.cooperate_type = data.cooperate_type.split(',')
            this.formdata.ad_put_plat = data.ad_put_plat.split(',')
            this.handleGetOrganization(data.hr_id, data.organization_id, 1) // 请求红人机构处理
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 新增编辑保存按钮
    handleSure() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          const params = Object.assign({}, this.formdata)
          // 判断红人调整收益如果不为0则需要必填
          if (Number(params.adjust_amount) !== 0 && !params.adjust_remark) {
            return this.$message({
              type: 'error',
              message: '红人调整收益不为0，需要填写调整备注！'
            })
          }
          params.cooperate_type = params.cooperate_type.join(',')
          params.ad_put_plat = params.ad_put_plat.join(',')
          params.actual_amount =
              Number(params.contract_amount) - Number(params.we_task_amount)
          SaveAdsAccount(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.dialogFormVisible = false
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
    // 收款认领按钮
    handleClaimBtn() {},
    // 生成付款申请按钮
    handlePayApplyBtn() {
      const data = this.multipleSelection
      const hr_id = data[0].hr_id
      const credit_amount = data[0].credit_amount
      let sum = 0
      let flag0 = false
      let flag1 = false
      let flag2 = false
      let flag3 = false
      let flag4 = false
      let flag5 = false // 授信判断
      let flag6 = false // is_pay_hr 付款状态只能是未付款
      let flag7 = false // 合同号
      let flag8 = false //  agency_id = 86
      data.forEach(item => {
        if (item.actual_put_date === '' || item.actual_put_date === null) {
          flag0 = true
        }
        if (item.hr_id !== hr_id) {
          flag1 = true
        }
        // 不等于86或者250 并且已收款，不进来 251 已收款
        if (
          this.adv_system_ignore_agency_id.indexOf(item.agency_id) < 0 &&
            item.ad_owner_ispay !== 'Y'
        ) {
          flag2 = true
        }
        if (item.hr_invoice_status === '08') {
          flag3 = true
        }
        if (
          this.adv_system_ignore_agency_id.indexOf(item.agency_id) < 0 &&
            Number(item.unreceived_amount) !== 0
        ) {
          flag4 = true
        }
        // !授信
        if (item.credit_flag !== 'Y') {
          flag5 = true
        }
        if (item.is_pay_hr === 'Y' || item.is_pay_hr === 'A') {
          flag6 = true
        }
        if (item.contract_no === '' || item.contract_no === null) {
          flag7 = true
        }
        if (this.adv_system_ignore_agency_id.indexOf(item.agency_id) < 0) {
          flag8 = true
        }
        sum += Number(item.hr_share_amount)
      })
      if (flag0) {
        return this.$message({
          type: 'error',
          message: '所选项中含广告还未发布验收，不能申请付款'
        })
      }
      if (flag6) {
        return this.$message({
          type: 'error',
          message: '付款审核中或已付款状态，不能申请付款'
        })
      }
      if (flag7) {
        return this.$message({
          type: 'error',
          message: '合同号不能为空'
        })
      }
      // 如果有一项不通过时候进行判断
      if (flag1 || flag2 || flag3 || flag4) {
        // 判断授信
        if (flag5 || Number(credit_amount) < Number(sum)) {
          if (flag1) {
            return this.$message({
              type: 'error',
              message: '请确定所选红人必须一致'
            })
          }
          //  todo此前业务数据比较乱，特殊处理一下，以后改了授信 要把这个干掉@yolanda@阿慧
          if (flag8) {
            if (this.adv_system_ignore_hr_id.indexOf(hr_id) < 0) {
              if (flag2) {
                return this.$message({
                  type: 'error',
                  message: '请确认收款状态为“已收款”'
                })
              }
            }
          }
          if (flag3) {
            return this.$message({
              type: 'error',
              message: '请确认红人开票状态不能是“已驳回”'
            })
          }
          if (flag8) {
            if (this.adv_system_ignore_hr_id.indexOf(hr_id) < 0) {
              if (flag4) {
                return this.$message({
                  type: 'error',
                  message: '请确认未收金额等于0'
                })
              }
            }
          }
        }
      }
      this.hr_id = data[0].hr_id
      this.openPayRequest = true
    },
    // 关闭付款申请
    closePayRequest(val, flag) {
      if (flag) {
        this.getList()
      }
      this.openPayRequest = false
    },
    // 财务导出
    handleFinceBtn() {
      ExportAdsInfo(this.listQuery).then(res => {
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 调增第三方收益
    handleThirdValue(val) {
      if (val === 'Y') {
        this.thirdValueFlag = false
      } else {
        this.thirdValueFlag = true
      }
    },
    // 多选
    handleSelectionChange(val) {
      this.multipleSelection = val
      const arr = []
      this.multipleSelection.forEach(item => {
        arr.push(item.record_no)
      })
      this.business_nos = arr.join(',')
    },
    downLoadinvoice(invoice_type, id) {
      if (invoice_type === 3) {
        GetInvoiceForm({
          id: id,
          export_excel: 2
        }).then(response => {
          if (response.data.res_status_code === '0') {
            window.open(response.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        GetPaperInvoiceToCustomer({
          id: id,
          export_excel: 2
        }).then(
          response => {
            if (response.data.res_status_code === '0') {
              window.open(response.data.res_content)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }
        )
      }
    },
    // 排序
    sortChange(data) {
      const {
        prop,
        order
      } = data
      if (order === 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order === 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    getSummaries(param) {
      const {
        columns
      } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property === 'contract_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_contract_amount) // 合同金额
        } else if (column.property === 'hr_share_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_hr_share_amount) // 红人总收益
        } else if (column.property === 'com_total_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_com_total_amount) // 公司总收益
        } else if (column.property === 'unreceived_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_unreceived_amount) // 未收
        } else if (column.property === 'unpaid_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_unpaid_amount) // 未付
        } else if (column.property === 'quotation_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_quotation_amount) // 红人总报价
        }
      })
      return sums
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 申请广告发票
    async handleApplyInvoice() {
      // 判断所选金额之和是否大于十万
      let original_contract_amount = 0
      let isHaveContract = true
      this.multipleSelection.forEach(element => {
        original_contract_amount =
            original_contract_amount +
            Number(element.original_contract_amount) +
            Number(element.commission_amount)
        if (!element.contract_no) {
          isHaveContract = false
        }
      })
      original_contract_amount = original_contract_amount.toFixed(2)
      if (
        this.multipleSelection.length >= 2 &&
          original_contract_amount > 100000
      ) {
        return this.$message({
          type: 'error',
          message: '开票总金额不能大于100000,请分多笔开票申请'
        })
      }
      if (!isHaveContract) {
        return this.$message({
          type: 'error',
          message: '请先填写合同号，再申请开票'
        })
      }
      this._type = 'multi'
      await this.handleCheckTradeStatus()
      if (!this.isTrandeStatus) return
      this.dialogVisibleInvoice = true
      if (this.multipleSelection[0].agency_type === 'oversea') {
        this.activeName = 'invoice'
      } else {
        if (this.multipleSelection[0].name_type === 0) {
          this.activeName = 'paper'
        } else {
          this.activeName = 'regular'
        }
      }
      this.paperInvoiceFormData = {
        image_url: ''
      }
      this.regularInvoiceFormData = {
        image_url: ''
      }
      this.invoiceFormData = {
        image_url: ''
      }
      if (this.multipleSelection[0].vendor_type === 'oversea') {
        this.activeName = 'invoice'
      }
      // 填充发票抬头 随便取一个广告商名字
      this.$set(
        this.paperInvoiceFormData,
        'head_name',
        this.multipleSelection[0].agency_name
      )
      this.$set(
        this.regularInvoiceFormData,
        'head_name',
        this.multipleSelection[0].agency_name
      )
      this.$set(
        this.invoiceFormData,
        'head_name',
        this.multipleSelection[0].agency_name
      )
      // 用第一个选中的name_type判断增票/普票/invoice发票是否显示 取抬头类型 与之前head_type字段相反(不让选抬头类型)
      let name_type = 0
      if (this.multipleSelection[0].name_type === 0) {
        name_type = 1
      } else {
        name_type = 0
      }
      this.$set(this.regularInvoiceFormData, 'head_type', name_type)

      this.$set(
        this.paperInvoiceFormData,
        'ads_type',
        this.multipleSelection[0].ads_type
      )
      this.$set(
        this.paperInvoiceFormData,
        'sales_account',
        this.multipleSelection[0].sales_account
      )
      this.$set(
        this.regularInvoiceFormData,
        'sales_account',
        this.multipleSelection[0].sales_account
      )
      this.$set(
        this.invoiceFormData,
        'sales_account',
        this.multipleSelection[0].sales_account
      )
      this.$set(
        this.paperInvoiceFormData,
        'original_contract_amount',
        original_contract_amount
      )
      this.$set(
        this.regularInvoiceFormData,
        'ads_type',
        this.multipleSelection[0].ads_type
      )
      this.$set(
        this.regularInvoiceFormData,
        'original_contract_amount',
        original_contract_amount
      )
      this.$set(
        this.invoiceFormData,
        'ads_type',
        this.multipleSelection[0].ads_type
      )
      this.$set(this.invoiceFormData, 'detail_list', [{
        goods_name: '',
        paid: ''
      }])
      this.$set(
        this.invoiceFormData,
        'original_contract_amount',
        original_contract_amount
      )
      this.$set(
        this.invoiceFormData,
        'contract_currency',
        this.multipleSelection[0].contract_currency
      )
      this.$set(this.invoiceFormData, 'invoice_template', 1)
      // 回显必填项
      GetInvoiceCustomerInfoByHeadName({
        head_name: this.multipleSelection[0].agency_name
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const data = response.data.res_content || {}
          // 增值税发票
          this.$set(
            this.paperInvoiceFormData,
            'duty_paragraph',
            data.duty_paragraph || ''
          ) // 税号
          this.$set(
            this.paperInvoiceFormData,
            'deposit_bank',
            data.deposit_bank || ''
          ) // 开户银行
          this.$set(
            this.paperInvoiceFormData,
            'bank_account',
            data.bank_account || ''
          ) // 银行帐号
          this.$set(
            this.paperInvoiceFormData,
            'company_address',
            data.company_address || ''
          ) // 企业地址
          this.$set(
            this.paperInvoiceFormData,
            'company_phone',
            data.company_phone || ''
          ) // 企业电话
          this.$set(
            this.paperInvoiceFormData,
            'image_url',
            data.image_url || ''
          ) // 上传截图
          this.$set(
            this.paperInvoiceFormData,
            'receiver_name',
            data.receiver_name || ''
          ) // 收件人姓名
          this.$set(
            this.paperInvoiceFormData,
            'receiver_address',
            data.receiver_address || ''
          ) // 收件人地址
          this.$set(
            this.paperInvoiceFormData,
            'receiver_mobile',
            data.receiver_mobile || ''
          ) // 收件人电话
          this.$set(
            this.paperInvoiceFormData,
            'prove_image_url',
            data.prove_image_url || ''
          ) // 一般纳税人证明
          // 普通发票
          this.$set(
            this.regularInvoiceFormData,
            'duty_paragraph',
            data.duty_paragraph || ''
          ) // 税号
          this.$set(
            this.regularInvoiceFormData,
            'image_url',
            data.image_url || ''
          ) // 上传截图
          this.$set(
            this.regularInvoiceFormData,
            'receiver_name',
            data.receiver_name || ''
          ) // 收件人姓名
          this.$set(
            this.regularInvoiceFormData,
            'receiver_address',
            data.receiver_address || ''
          ) // 收件人地址
          this.$set(
            this.regularInvoiceFormData,
            'receiver_mobile',
            data.receiver_mobile || ''
          ) // 收件人电话
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.$nextTick(() => {
        if (this.$refs['paperInvoiceForm']) {
          this.$refs['paperInvoiceForm'].clearValidate()
        }
        if (this.$refs['regularInvoiceForm']) {
          this.$refs['regularInvoiceForm'].clearValidate()
        }
        if (this.$refs['InvoiceForm']) {
          this.$refs['InvoiceForm'].clearValidate()
        }
      })
    },
    // 校验是否可以开票
    async handleCheckTradeStatus() {
      let trade_no = ''
      if (this._type === 'one') {
        trade_no = this.activeTableRow.record_no
      } else {
        trade_no = this.getTradeNos()
      }
      await CheckHrTradeStatus({
        trade_no: trade_no
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.isTrandeStatus = true
          return true
        } else {
          this.isTrandeStatus = false
          const checkTradeStatusmsg = `${response.data.res_message}`
          this.$alert(
            `<div style="text-algin:center;word-wrap: break-word;">${checkTradeStatusmsg}</div>`,
            '提示', {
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
    /* 境内 */
    handleAddRowInvoice() {
      this.redskinsInvoiceFormData.code_list.push({
        invoice_amount: '',
        invoice_code: '',
        invoice_no: '',
        invoice_date: ''
      })
    },
    /* 境内 */
    handleDelRowInvoice(item) {
      const index = this.redskinsInvoiceFormData.code_list.indexOf(item)
      if (index !== -1) {
        this.redskinsInvoiceFormData.code_list.splice(index, 1)
      }
    },
    /* 境外 */
    handleAddRowOutInvoice() {
      this.redskinsInvoiceFormData.form_code_list.push({
        invoice_rate: '',
        invoice_origin_amount: '',
        invoice_image_url: '',
        invoice_date: ''
      })
    },
    /* 境外 */
    handleDelRowOutInvoice(item) {
      const index = this.redskinsInvoiceFormData.form_code_list.indexOf(item)
      if (index !== -1) {
        this.redskinsInvoiceFormData.form_code_list.splice(index, 1)
      }
    },
    // 申请红人发票
    async handleRedskinsApplyInvoice() {
      await this.handleCheckHrInfo()
      if (!this.isHrInfo) return;
      // 初始化formdata
      (this.enterprises_type = '0'), // 0 境内  1 境外
      (this.redskinsInvoiceFormData = {
        image_url: '',
        code_list: [{
          invoice_amount: '',
          invoice_code: '',
          invoice_no: '',
          invoice_date: ''
        }],
        form_code_list: [
          // 境外code_list
          {
            invoice_rate: '',
            invoice_origin_amount: '',
            invoice_image_url: '',
            invoice_date: ''
          }
        ]
      })
      this.dialogVisibleRedskinsInvoice = true
      let hr_share_amount = 0
      const trade_no = []
      this.multipleSelection.forEach(element => {
        hr_share_amount += element.hr_share_amount
        trade_no.push(element.record_no)
      })
      this.$set(
        this.redskinsInvoiceFormData,
        'organization_id',
        this.multipleSelection[0].organization_id
      ) // 开票单位
      this.$set(
        this.redskinsInvoiceFormData,
        'organization_name',
        this.multipleSelection[0].organization_name
      ) // 开票单位
      this.$set(
        this.redskinsInvoiceFormData,
        'hr_share_amount',
        hr_share_amount.toFixed(2)
      ) // 填充红人收益
      this.$set(this.redskinsInvoiceFormData, 'trade_no', trade_no.join(',')) // 填充推广号
      const hr_ids = this.multipleSelection[0].hr_id
      this.$nextTick(() => {
        this.$refs['redskinsInvoiceForm'].clearValidate()
      })
      GetHrOrganList({
        hr_ids: hr_ids
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.invoiceCompanyList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleEnterprisesType() {
      const msg =
          "公司类型为空，若需提交发票，请至 '红人结算公司页面'将信息补充完整"
      this.$alert(msg, '提示', {
        cancelButtonText: '关闭'
      })
    },
    changeInvoiceCompany(val) {
      let obj = {}
      obj = this.invoiceCompanyList.find(item => {
        return item.biz_customer_id === val
      })
      this.enterprises_type = obj.enterprises_type
      this.$set(this.redskinsInvoiceFormData, 'invoice_curreny', obj.currency) // 填充币种
      // 如果没有公司类型，提示
      if (this.enterprises_type === null) {
        this.handleEnterprisesType()
      }
    },
    // 检验红人信息
    async handleCheckHrInfo() {
      let trade_no = ''
      if (this._type === 'one') {
        trade_no = this.activeTableRow.record_no
      } else {
        trade_no = this.getTradeNos()
      }
      await CheckHrInfo({
        trade_no: trade_no
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.isHrInfo = true
          return true
        } else {
          this.isHrInfo = false
          const checkTradeStatusmsg = `${response.data.res_message}`
          this.$alert(
            `<div style="text-algin:center;word-wrap: break-word;">${checkTradeStatusmsg}</div>`,
            '提示', {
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
    // 提交红人发票
    submitRedskinsInvoiceApply(ref) {
      // 纸质发票
      this.$refs[ref].validate(valid => {
        if (valid) {
          // 如果没有境内外信息，不能申请发票
          if (this.enterprises_type === null) {
            this.handleEnterprisesType()
            return false
          }

          this.canApply = false
          let formdata = {}
          formdata = this.redskinsInvoiceFormData
          if (this.enterprises_type === '0') {
            // 如果是境内
            formdata.invoice_type = 1
          } else {
            formdata.invoice_type = 3
          }
          AddInvoiceToHr(formdata).then(response => {
            if (response.data.res_status_code === '0') {
              this.dialogVisibleRedskinsInvoice = false
              this.canApply = true
              this.$message({
                type: 'success',
                message: '发票已申请，若需要修改/删除开票信息，请至发票管理内操作'
              })
              this.getList()
            } else {
              this.canApply = true
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    addDetail() {
      const formdata = {
        goods_name: '',
        paid: ''
      }
      this.invoiceFormData.detail_list.push(formdata)
    },
    subDetail(item, i) {
      this.invoiceFormData.detail_list.splice(i, 1)
    },
    getTradeNos() {
      const trade_nos = []
      this.multipleSelection.forEach(element => {
        trade_nos.push(element.record_no)
      })
      return trade_nos.join(',')
    },
    changeHeadType() {
      this.$refs['paperInvoiceForm'].clearValidate()
    },
    changePaperImage(i) {
      this.paperInvoiceFormData.image_url = i
    },
    changeProveImageUrl(i) {
      this.paperInvoiceFormData.prove_image_url = i
    },
    changeInvoiceImage(i) {
      this.invoiceFormData.image_url = i
    },
    changeRedskinsInvoiceImage(i) {
      this.redskinsInvoiceFormData.image_url = i
    },
    changeRedskinsOutInvoiceImage(val, index) {
      this.redskinsInvoiceFormData.form_code_list[
        index
      ].invoice_image_url = val
    },
    changeRegularImage(i) {
      this.regularInvoiceFormData.image_url = i
    },
    changeOriginalAmount(i) {
      if (this.formdata.contract_currency === 'CNY') {
        this.$set(
          this.formdata,
          'contract_amount',
          this.formdata.original_contract_amount
        )
        this.handleCalculateHrBalance()
      }
    },
    // 提交发票申请
    submitInvoiceApply() {
      let ref = ''
      let formdata = {}
      if (this.activeName === 'paper') {
        ref = 'paperInvoiceForm'
        formdata = this.paperInvoiceFormData
        formdata.invoice_type = 1
      } else if (this.activeName === 'regular') {
        ref = 'regularInvoiceForm'
        formdata = this.regularInvoiceFormData
        formdata.invoice_type = 2
      } else if (this.activeName === 'invoice') {
        ref = 'InvoiceForm'
        formdata = this.invoiceFormData
        let amount = 0
        // let isGoodsName = true;
        // let isPaid = true;
        formdata.detail_list.forEach(element => {
          amount = amount + Number(element.paid)
          // if (element.paid === "") {
          //   isPaid = false;
          // }
          // if (element.goods_name === "") {
          //   isGoodsName = false;
          // }
        })
        //  if(!isGoodsName){
        //    this.$message({
        //     type: "error",
        //     message: "请填写发票明细"
        //   });
        //   return false;
        // }
        // if(!isPaid){
        //    this.$message({
        //     type: "error",
        //     message: "请填写发票金额"
        //   });
        //   return false;
        // }
        if (amount !== Number(formdata.original_contract_amount)) {
          this.$message({
            type: 'error',
            message: '发票明细金额应与推广号总金额一致'
          })
          return false
        }
        formdata.invoice_type = 3
      }
      // 纸质发票
      this.$refs[ref].validate(valid => {
        if (valid) {
          if (this._type === 'one') {
            formdata.trade_no = this.activeTableRow.record_no
          } else {
            formdata.trade_no = this.getTradeNos()
          }
          formdata.contract_amount = formdata.original_contract_amount
          this.canApply = false
          AddInvoiceToHrOwner(formdata).then(response => {
            if (response.data.res_status_code === '0') {
              this.dialogVisibleInvoice = false
              this.canApply = true
              this.$message({
                type: 'success',
                message: '发票已申请，若需要修改/删除开票信息，请至发票管理内操作'
              })
              this.getList()
            } else {
              this.canApply = true
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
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

<style scoped>
  .message_box_alert {
    word-break: break-all !important;
  }
  .app-container {
    padding: 20px;
    position: absolute;
    height: 100%;
    width: 100%;
    overflow: auto;
  }

  .components-container {
    position: relative;
    height: 100vh;
  }

  .left-container {
    background-color: #f38181;
    height: 100%;
  }

  .right-container {
    background-color: #fce38a;
    height: 200px;
  }

  .top-container {
    background-color: #fce38a;
    width: 100%;
    height: 100%;
  }

  .bottom-container {
    width: 100%;
    background-color: #95e1d3;
    height: 100%;
  }

  .msgBox {
    background: red;
    width: 80% !important;
    height: auto !important;
  }
  .advSystem {
    padding: 20px;
    position: absolute;
    height: 100%;
    width: 100%;
    overflow: auto;
  }

  .components-container {
    position: relative;
    height: 100vh;
  }

  .left-container {
    background-color: #f38181;
    height: 100%;
  }

  .right-container {
    background-color: #fce38a;
    height: 200px;
  }

  .top-container {
    background-color: #fce38a;
    width: 100%;
    height: 100%;
  }

  .bottom-container {
    width: 100%;
    background-color: #95e1d3;
    height: 100%;
  }

  .pp {
    font-weight: 700;
    border-bottom: 1px solid #dcdfe6;
    padding-bottom: 8px;
  }

  .spanLine {
    line-height: 20px;
  }

  .dateStatus {
    display: inline-block;
    vertical-align: middle;
  }

  .dateClass {
    display: inline-block;
    vertical-align: middle;
    width: 340px;
  }

  .dateClass span {
    vertical-align: middle;
    width: 60px;
  }

  .dateClass>>>.el-input__inner {
    vertical-align: middle;
    line-height: 28px;
  }

  .size18 {
    font-size: 16px;
    font-weight: 700;
  }

  .redF {
    font-weight: 700;
    color: red;
    font-size: 18px;
  }

  .conCps {
    position: relative;
  }

  .cps {
    position: absolute;
    left: -20px;
    top: 0;
    font-size: 12px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid red;
    color: red;
    text-align: center;
    line-height: 12px;
  }

</style>
