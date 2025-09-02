<template>
  <div>
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.account_no" placeholder="账户编号" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.account_name" placeholder="账户名称" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.payment_account" placeholder="付款账户" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.amount" placeholder="可用余额小于" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-button v-waves v-if="checkPermissionByMeta('notice',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" icon="el-icon-s-platform" @click="handleAnnounce">发布公告</el-button>
          <el-dropdown trigger="click">
            <el-button class="filter-item" style="margin-left:10px;" icon="el-icon-download" type="primary">导出</el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item @click.native="handleDownload(1)">导出列表</el-dropdown-item>
              <el-dropdown-item @click.native="handleDownload(2)">导出明细</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="结算类型" prop="clearing_types">
                  <el-select v-trim v-model="listQuery.clearing_types" clearable multiple placeholder="结算类型" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in base_list" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="结算方式" prop="settlement_method">
                  <el-select v-trim v-model="listQuery.settlement_method" clearable placeholder="结算方式" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in settlement_methodList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="收款账户" prop="account_company">
                  <el-select v-trim v-model="listQuery.account_company" clearable multiple placeholder="收款账户" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in account_company_list" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="开票类型" prop="invoice_type">
                  <el-select v-trim v-model="listQuery.invoice_type" clearable filterable placeholder="开票类型" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in invoice_type" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="是否含有到期合同" prop="if_maturity_contract">
                  <el-select v-trim v-model="listQuery.if_maturity_contract" clearable filterable placeholder="是否含有到期合同" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in if_maturity_contractList" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否暂停发货" prop="if_suspend_delivery">
                  <el-select v-trim v-model="listQuery.if_suspend_delivery" clearable filterable placeholder="是否暂停发货" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in if_suspend_deliveryList" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="状态" prop="disable_flag">
                  <el-select v-trim v-model="listQuery.disable_flag" clearable filterable placeholder="状态" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in disable_flag_list" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>

    <!-- <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="account_list"
      :height="height-summaryHeight"
      :show-summary="summary"
      :summary-method="getSummaries"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">

      <el-table-column label="账户编号" width="130" prop="account_no" align="center" fixed="left">
        <template slot-scope="scope">
          <span>{{ scope.row.account_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户名称" width="200" prop="account_name" align="center" show-overflow-tooltip fixed="left">
        <template slot-scope="scope">
          <div class="flex_between_center">
            <div>
              {{ scope.row.account_name }}
            </div>
            <div class="flex_end_center">
              <i v-if="scope.row.is_sign_contract=='1'" class="el-icon-s-check minuscolor" title="签署中"></i>
              <i v-if="scope.row.is_sign_contract=='0'" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="客户主体" prop="biz_customer_name" align="center" width="120" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.biz_customer_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="付款账户" prop="payment_account" align="center" width="100" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.payment_account }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收款账户" prop="account_company_name" align="center" width="100" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.account_company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="虚拟打款账号" prop="pay_account_no" align="center" width="150" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.pay_account_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算类型" prop="clearing_type_name" align="center" width="120" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.clearing_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算方式" prop="settlement_method_name" align="center" width="120" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.settlement_method_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="代发等级" prop="customer_level_name" align="center" width="85">
        <template slot-scope="scope">
          <span>{{ scope.row.customer_level_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否独立仓" prop="is_independent_warehouse" align="center" width="100">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_independent_warehouse ==1">芳星独立仓</el-tag>
          <el-tag v-if="scope.row.is_independent_warehouse ==2">自采独立仓</el-tag>
          <el-tag v-if="scope.row.is_independent_warehouse ==0">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="授信金额" sortable="custom" prop="credit_amount " align="right" width="90" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.credit_amount) }}</span>

        </template>
      </el-table-column>
      <el-table-column label="授信到期日" sortable="custom" prop="credit_expiry_date" align="center" width="140">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.credit_expiry_date) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预存款累计" sortable="custom" prop="deposit_balance" align="right" width="130">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.deposit_balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="冻结金额" sortable="custom" prop="freezing_amount" align="right" width="105">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.freezing_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="冻结备注" prop="freezing_amount_remark" align="left" width="105">
        <template slot-scope="scope">
          <span>{{ scope.row.freezing_amount_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="手动冻结余额" sortable="custom" prop="manual_freezing_amount" align="right" width="120">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.manual_freezing_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户余额" sortable="custom" prop="available_balance" align="right" width="105">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.available_balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="可用余额" sortable="custom" prop="balance" align="right" width="105">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="次月还款日" sortable="custom" prop="next_month_pay_day" align="center" width="140">
        <template slot-scope="scope">
          <span>{{ scope.row.next_month_pay_day }}</span>
        </template>
      </el-table-column>
      <el-table-column label="临时延长次月还款日" sortable="custom" prop="temp_delay_date" align="center" width="160">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.temp_delay_date) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账期内应还金额" sortable="custom" prop="period_arrears" align="right" width="140">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.period_arrears) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否暂停发货" prop="if_suspend_settlement" align="center" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.if_suspend_settlement }}</span>
        </template>
      </el-table-column>
      <el-table-column label="余额预警金额" sortable="custom" prop="alert_amount" align="right" width="115">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.alert_amount) }}</span>

        </template>
      </el-table-column>
      <el-table-column label="最后充值金额" sortable="custom" prop="last_deposit" align="right" width="115">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.last_deposit) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="30天发货金额" sortable="custom" prop="thirty_days_delivery_amount" align="right" width="120">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.thirty_days_delivery_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="可用积分" sortable="custom" prop="reward_points" align="center" width="90">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.reward_points) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="自动升级" prop="customer_level_auto_upgrade_name" align="center" width="85">
        <template slot-scope="scope">
          <span>{{ scope.row.customer_level_auto_upgrade_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算折扣" sortable="custom" prop="discount" align="center" width="95">
        <template slot-scope="scope">
          <span>{{ scope.row.discount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="最后充值时间" show-overflow-tooltip sortable="custom" prop="last_deposit_time" align="center" width="115">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.last_deposit_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="运营人员" show-overflow-tooltip prop="alert_users_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.alert_users_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" show-overflow-tooltip sortable="custom" prop="create_time" align="left" width="115">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="开票类型" prop="invoice_type" align="center" width="85">
        <template slot-scope="scope">
          <span v-if="scope.row.invoice_type=='10'">专票</span>
          <span v-if="scope.row.invoice_type=='20'">普票</span>
        </template>
      </el-table-column>
      <el-table-column label="开票税率" prop="invoice_ratio" align="center" width="95">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_ratio }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺编号" prop="shops" align="center" width="140" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.shops }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同有效日期" prop="contract_list" align="left" width="200" show-overflow-tooltip>
        <template slot-scope="scope">
          <div v-for="item in scope.row.contract_list" :key="item.id" class="flex_between_center">
            <div>
              {{ parseTime(item.start_sign_time,'{y}-{m}-{d}') }}至{{ parseTime(item.expire_time,'{y}-{m}-{d}') }}
            </div>
            <div class="flex_end_center">
              <el-tag v-if="item.country_type == 1">境内</el-tag>
              <el-tag v-if="item.country_type == 2" type="success">境外</el-tag>
              <el-tag v-if="item.country_type == 3" type="warning">补充协议</el-tag>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="最后合同到期剩余天数" prop="remaining_days" align="center" width="200" show-overflow-tooltip>
        <template slot-scope="scope">
          <div v-for="item in scope.row.contract_list" :key="item.id">{{ item.remaining_days }}</div>
        </template>
      </el-table-column>
      <el-table-column label="是否含有到期合同" prop="maturity_contract" align="center" width="200" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.maturity_contract }}<br/></span>
        </template>
      </el-table-column>
    </el-table> -->

    <!-- 2022-06-08 修改动态表头,产品雷定宜 -->
    <CommonTable
      ref="table"
      :list="account_list"
      :list-query="listQuery"
      :total="total"
      :list-loading="listLoading"
      :show-summary="summary"
      :summary-method="getSummaries"
      field-conf-method="GetAccountList"
      height="72vh"
      header-cell-class-name="headerstyle"
      @rightMenuOperation="openMenu"
      @refresh="getList"
    >
      <!-- 账户名称 -->
      <template slot="account_name" slot-scope="scope">
        <div class="flex_between_center">
          <div>
            {{ scope.row.account_name }}
          </div>
          <div class="flex_end_center">
            <i v-if="scope.row.is_sign_contract=='1'" class="el-icon-s-check minuscolor" title="签署中"></i>
            <i v-if="scope.row.is_sign_contract=='0'" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
          </div>
        </div>
      </template>

      <!-- 是否独立仓 -->
      <template slot="is_independent_warehouse" slot-scope="scope">
        <el-tag v-if="scope.row.is_independent_warehouse ==1">芳星独立仓</el-tag>
        <el-tag v-if="scope.row.is_independent_warehouse ==2">自采独立仓</el-tag>
        <el-tag v-if="scope.row.is_independent_warehouse ==0">否</el-tag>
      </template>

      <!-- 授信金额 -->
      <template slot="credit_amount" slot-scope="scope">
        <span>{{ amountFormat(scope.row.credit_amount) }}</span>
      </template>

      <!-- 授信到期日 -->
      <template slot="credit_expiry_date" slot-scope="scope">
        <span>{{ parseTime(scope.row.credit_expiry_date) }}</span>
      </template>

      <!-- 预存款累计 -->
      <template slot="deposit_balance" slot-scope="scope">
        <span>{{ amountFormat(scope.row.deposit_balance) }}</span>
      </template>

      <!-- 冻结金额 -->
      <template slot="freezing_amount" slot-scope="scope">
        <span>{{ amountFormat(scope.row.freezing_amount) }}</span>
      </template>

      <!-- 手动冻结余额 -->
      <template slot="manual_freezing_amount" slot-scope="scope">
        <span>{{ amountFormat(scope.row.manual_freezing_amount) }}</span>
      </template>

      <!-- 账户余额 -->
      <template slot="available_balance" slot-scope="scope">
        <span>{{ amountFormat(scope.row.available_balance) }}</span>
      </template>

      <!-- 可用余额 -->
      <template slot="balance" slot-scope="scope">
        <span>{{ amountFormat(scope.row.balance) }}</span>
      </template>

      <!-- 临时延长次月还款日 -->
      <template slot="temp_delay_date" slot-scope="scope">
        <span>{{ parseTime(scope.row.temp_delay_date) }}</span>
      </template>

      <!-- 账期内应还金额 -->
      <template slot="period_arrears" slot-scope="scope">
        <span>{{ amountFormat(scope.row.period_arrears) }}</span>
      </template>

      <!-- 余额预警金额 -->
      <template slot="alert_amount" slot-scope="scope">
        <span>{{ amountFormat(scope.row.alert_amount) }}</span>
      </template>

      <!-- 最后充值金额 -->
      <template slot="last_deposit" slot-scope="scope">
        <span>{{ amountFormat(scope.row.last_deposit) }}</span>
      </template>

      <!-- 30天发货金额 -->
      <template slot="thirty_days_delivery_amount" slot-scope="scope">
        <span>{{ amountFormat(scope.row.thirty_days_delivery_amount) }}</span>
      </template>

      <!-- 可用积分 -->
      <template slot="reward_points" slot-scope="scope">
        <span>{{ amountFormat(scope.row.reward_points) }}</span>
      </template>

      <!-- 最后充值时间 -->
      <template slot="last_deposit_time" slot-scope="scope">
        <span>{{ parseTime(scope.row.last_deposit_time) }}</span>
      </template>

      <!-- 创建时间 -->
      <template slot="create_time" slot-scope="scope">
        <span>{{ parseTime(scope.row.create_time) }}</span>
      </template>

      <!-- 开票类型 -->
      <template slot="invoice_type" slot-scope="scope">
        <span v-if="scope.row.invoice_type=='10'">专票</span>
        <span v-if="scope.row.invoice_type=='20'">普票</span>
      </template>

      <!-- 合同有效日期 -->
      <template slot="contract_list" slot-scope="scope">
        <div v-for="item in scope.row.contract_list" :key="item.id" class="flex_between_center">
          <div>
            {{ parseTime(item.start_sign_time,'{y}-{m}-{d}') }}至{{ parseTime(item.expire_time,'{y}-{m}-{d}') }}
          </div>
          <div class="flex_end_center">
            <el-tag v-if="item.country_type == 1">境内</el-tag>
            <el-tag v-if="item.country_type == 2" type="success">境外</el-tag>
            <el-tag v-if="item.country_type == 3" type="warning">补充协议</el-tag>
          </div>
        </div>
      </template>

      <!-- 最后合同到期剩余天数 -->
      <template slot="remaining_days" slot-scope="scope">
        <div v-for="item in scope.row.contract_list" :key="item.id">{{ item.remaining_days }}</div>
      </template>

    </CommonTable>

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-money" @click.native="handleOpenRechargForm(activeTableRow)">
          <span>充值</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-coordinate" @click.native="handleOpenCreditForm(activeTableRow)">
          <span>授信</span>
        </el-dropdown-item>
        <!-- 如果是先货后款的方式则才有临时还款日 -->
        <el-dropdown-item v-if="activeTableRow.settlement_method == 1" size="mini" icon="el-icon-user" @click.native="handleOpenExtend(activeTableRow)">
          <span>临时延长还款日</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-tickets" @click.native="handleOpenList(activeTableRow)">
          <span>充值记录</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-bank-card" @click.native="handleOpenAccount(activeTableRow)">
          <span>付款/打款账号</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-folder" @click.native="handleOpenCompact(activeTableRow)">
          <el-tooltip :content="activeTableRow.is_upload_contract==1?'已上传':'未上传'" class="item" effect="dark" placement="bottom">
            <span>合同</span>
          </el-tooltip>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenSellDetail(activeTableRow)">
          <span>品牌销售详情</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="!(activeTableRow.is_independent_warehouse == 0 && activeTableRow.can_edit_freezing_amount == 1)" size="mini" icon="el-icon-edit" @click.native="handleFreezing(activeTableRow)">
          <span>修改冻结金额</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleOpenManualFreez(activeTableRow)">
          <span>手动冻结金额</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenManualFreezLog(activeTableRow)">
          <span>手动冻结金额记录</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="update_agency_account" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
    <el-dialog :visible.sync="dialogFormRechargeVisible" :append-to-body="true" title="账户充值申请">
      <el-tabs v-trim v-model="activeName" type="card">
        <el-tab-pane label="金额充值" name="first">
          <el-form v-if="activeName=='first'" ref="rechargesend" :rules="rechargerules" :model="rechargeformdata" label-position="left" label-width="180px">
            <el-form-item label="账户编号" prop="account_no">
              <el-input v-trim v-model="rechargeformdata.account_no" type="text" placeholder="账户编号" disabled/>
            </el-form-item>
            <el-form-item label="账户名称" prop="account_name">
              <el-input v-trim v-model="rechargeformdata.account_name" type="text" placeholder="账户名称" disabled/>
            </el-form-item>
            <el-form-item label="付款账户名" prop="pay_account_name">
              <el-select v-trim v-model="rechargeformdata.id" :disabled="rechargeformdata.is_add==0?false:true" placeholder="请选择付款账户名" style="width:80%" @change="paymentChange">
                <el-option v-for="item in agencyPaymentList" :key="item.id" :label="item.account_holder!==null?item.payment_account+'('+ item.account_holder +')' :item.payment_account" :value="item.id"/>
              </el-select>
              <el-button v-waves v-if="rechargeformdata.is_add==0" size="mini" @click="rechargeformdata.is_add=1">
                新增付款账户
              </el-button>
              <el-button v-waves v-if="rechargeformdata.is_add==1" size="mini" @click="rechargeformdata.is_add=0">
                选择已有账户
              </el-button>
            </el-form-item>
            <el-form-item v-if="rechargeformdata.is_add==1" label="付款账户名" prop="pay_account_name">
              <el-input v-trim key="pay_account_name-input" v-model="rechargeformdata.pay_account_name" type="text" placeholder="付款账户名" style="width:100%;"/>
            </el-form-item>
            <el-form-item label="支付类型" prop="pay_type">
              <el-select v-trim v-model="rechargeformdata.pay_type" placeholder="请选择支付类型" style="width:100%">
                <el-option v-for="item in pay_type_list" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item v-if="rechargeformdata.is_add==1" label="开户人" prop="account_holder">
              <el-input v-trim key="account_holder-input" v-model="rechargeformdata.account_holder" type="text" placeholder="开户人" style="width:100%;"/>
            </el-form-item>
            <el-form-item v-if="rechargeformdata.is_add==1" label="付款账号" prop="payment_account_no">
              <el-input v-trim key="payment_account_no-input" v-model="rechargeformdata.payment_account_no" type="text" placeholder="付款账号（银行打款账号/支付宝账号）" style="width:100%;"/>
            </el-form-item>
            <el-form-item label="上传充值凭证" prop="file_url">
              <UploadFileAccount v-show="activeName=='first'" id="logo" :files="rechargeformdata.file_url" :accepted-files="'.jpg,.gif,.png,'" :max-files="1" :disabled="true" @CheckPhoto="CheckPhoto" @changeFile="changeFile"/>
            </el-form-item>
            <el-form-item v-if="rechargeformdata.pay_type == '01'" label="支付宝订单号" prop="pay_trade_no">
              <el-input v-trim key="pay_account_name-input" v-model="rechargeformdata.pay_trade_no" type="text" placeholder="支付宝订单号" style="width:100%;"/>
            </el-form-item>
            <el-form-item v-if="rechargeformdata.pay_type == '01'" label="充值时间" prop="pay_time">
              <el-date-picker v-trim v-model="rechargeformdata.pay_time" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="充值时间" class="filter-item" style="width: 100%;"/>
            </el-form-item>
            <el-form-item label="充值金额" prop="amount">
              <el-input v-trim v-model="rechargeformdata.amount" type="number" placeholder="充值金额" style="width:100%;"/>
            </el-form-item>

          </el-form>
        </el-tab-pane>
        <el-tab-pane label="积分充值" name="second">
          <el-form v-if="activeName=='second'" ref="rechargesend" :rules="rechargerules" :model="rechargeformdata" label-position="left" label-width="180px">
            <el-form-item label="账户编号" prop="account_no">
              <el-input v-trim v-model="rechargeformdata.account_no" type="text" placeholder="账户编号" disabled/>
            </el-form-item>
            <el-form-item label="账户名称" prop="account_name">
              <el-input v-trim v-model="rechargeformdata.account_name" type="text" placeholder="账户名称" disabled/>
            </el-form-item>
            <el-form-item label="充值积分" prop="amount">
              <el-input v-trim v-model="rechargeformdata.amount" type="number" placeholder="充值积分" style="width:100%;"/>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="rechargeformdata.remark" type="textarea" placeholder="备注" style="width:100%;"/>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormRechargeVisible = false">关闭</el-button>
        <el-button type="primary" @click="isClick?'':submitRechargeApply()">提交申请</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormCreditVisible" :append-to-body="true" title="账户授信申请">
      <el-form ref="creditsend" :rules="creditrules" :model="creditformdata" label-position="right" label-width="130px">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="账户编号" prop="account_no">
              <el-input v-trim v-model="creditformdata.account_no" type="text" placeholder="账户编号" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客户主体" prop="biz_customer_name">
              <el-input v-trim v-model="creditformdata.biz_customer_name" type="text" placeholder="客户主体" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="账户名称" prop="account_name">
              <el-input v-trim v-model="creditformdata.account_name" type="text" placeholder="账户名称" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算类型" prop="clearing_type_name">
              <el-input v-trim v-model="creditformdata.clearing_type_name" type="text" placeholder="结算类型" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算方式" prop="settlement_method_name">
              <el-input v-trim v-model="creditformdata.settlement_method_name" type="text" placeholder="结算方式" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="次月还款日" prop="next_month_pay_day">
              <el-input v-trim v-model="creditformdata.next_month_pay_day" type="text" placeholder="次月还款日" disabled/>
            </el-form-item>
          </el-col>
          <!-- 法定代表人 -->
          <el-col :span="12">
            <el-form-item label="法定代表人" prop="legal_representative_name">
              <el-input v-trim v-model="creditformdata.legal_representative_name" type="text" placeholder="法定代表人" disabled/>
            </el-form-item>
          </el-col>
          <!-- 实际控制人 -->
          <el-col :span="12">
            <el-form-item label="实际控制人" prop="actual_controller_name">
              <el-input v-trim v-model="creditformdata.actual_controller_name" type="text" placeholder="实际控制人" disabled/>
            </el-form-item>
          </el-col>
          <!-- 注册资本 -->
          <el-col :span="12">
            <el-form-item label="注册资本" prop="registered_capital">
              <el-input v-trim v-model="creditformdata.registered_capital" type="text" placeholder="注册资本" disabled/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-form-item label="授信金额" prop="credit_type">
            <el-select v-trim v-model="creditformdata.credit_type" placeholder="选择授信类型" style="width:60%" @change="handerCreditChange(creditformdata.credit_type)">
              <el-option label="指定授信金额" value="0" />
              <el-option label="指定销量天数" value="1" />
            </el-select>
            <el-input v-trim v-if="creditformdata.credit_type=='0'" v-model="creditformdata.credit_amount" type="text" placeholder="授信金额" style="width:35%" @keyup.native="handleKeyUpZs($event)"/>
            <el-input v-trim v-if="creditformdata.credit_type=='1'" v-model="creditformdata.credit_sales_days" type="text" placeholder="授信天数" style="width:35%" @keyup.native="handleKeyUpZs($event)"/>
          </el-form-item>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="截止日期" prop="end_date">
              <el-date-picker v-trim :picker-options="pickerOptions" v-model="creditformdata.end_date" type="date" placeholder="截止日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 100%;"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="填写理由" prop="credit_remark">
              <el-input v-trim v-model="creditformdata.credit_remark" type="textarea" placeholder="请填写理由"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormCreditVisible = false">关闭</el-button>
        <el-button type="primary" @click="submitCreditApply()">提交申请</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="充值记录" width="75%">
      <el-table
        v-loading="listLoading2"
        :key="tableKey"
        :data="historylist"
        border
        fit
        stripe
        highlight-current-row
        height="500"
        style="width: 100%;"
        header-cell-class-name="headerstyle"
        @sort-change="sortChange2">
        <el-table-column label="序号" type="index" align="center" width="50"/>
        <el-table-column label="充值编号" sortable="custom" prop="record_no" align="center" width="180">
          <template slot-scope="scope">
            <span>{{ scope.row.record_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="账户编号" sortable="custom" prop="account_no" align="center" width="160">
          <template slot-scope="scope">
            <span>{{ scope.row.account_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="账户名称" sortable="custom" prop="account_name" align="center" width="160">
          <template slot-scope="scope">
            <span>{{ scope.row.account_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="付款账户" sortable="custom" prop="payment_account" show-overflow-tooltip align="left" width="160">
          <template slot-scope="scope">
            <span>{{ scope.row.payment_account }}</span>
          </template>
        </el-table-column>
        <el-table-column label="充值金额" sortable="custom" prop="amount" align="center" width="120">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="积分" sortable="custom" prop="points" align="center" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.points }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作用户" sortable="custom" prop="create_user_name" align="center" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" sortable="custom" prop="remark" align="center" width="320">
          <template slot-scope="scope">
            <span>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
        <el-table-column label="充值时间" sortable="custom" prop="create_time" align="center" width="180">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="historytotal>0" :total="historytotal" :page.sync="listQuery2.page_no" :limit.sync="listQuery2.page_size" @pagination="getHistoryList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
        <el-button type="primary" @click="dialogTableVisible = false">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogAccountVisible" :append-to-body="true" title="付款/打款账号" width="55%">
      <p>付款账号</p>
      <el-table :key="tableKey" :data="agencyPaymentList" :height="200" border fit stripe highlight-current-row style="width: 100%;">
        <el-table-column label="序号" type="index" align="center" width="50"/>
        <el-table-column label="付款账户名" sortable="custom" prop="payment_account" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.payment_account }}</span>
          </template>
        </el-table-column>
        <el-table-column label="开户人" sortable="custom" prop="account_holder" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.account_holder }}</span>
          </template>
        </el-table-column>
      </el-table>
      <!-- 打款账号 -->
      <p>打款账号</p>
      <el-table :key="2" :data="agencyPlayList" :height="200" border fit stripe highlight-current-row style="width: 100%;">
        <el-table-column label="序号" type="index" align="center" width="50"/>
        <el-table-column label="打款帐户名" sortable="custom" prop="beneficiary_account_name" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.beneficiary_account_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="打款帐户" sortable="custom" prop="beneficiary_account_no" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.beneficiary_account_no }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <el-dialog :visible.sync="dialogCompactVisible" :append-to-body="true" title="合同" width="55%">
      <div style="min-height:120px">
        <UploadFile v-if="dialogCompactVisible" id="compact" :files="compact" :filenames="compact_name" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" @changeFile="changeCompact" @changeFileName="changeFileName"/>
      </div>
      <div v-if="compactEnd" style="margin-top:10px;">
        <p>已终止合同</p>
        <UploadFile :files="compactEnd" :filenames="compact_nameEnd" :is-allow="false" :accepted-files="'.jpg,.gif,.png,.pdf,.doc'" :max-files="9999" :disabled="true"/>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCompactVisible = false">关闭</el-button>
        <el-button type="primary" @click="submitCompact()">保存</el-button>
      </div>
    </el-dialog>
    <!-- //!修改冻结金额 -->
    <el-dialog :visible.sync="dialogFreezingvisible" :append-to-body="true" title="修改冻结金额" width="600px">
      <el-form ref="ruleFormFreezing" :rules="ruleFree" :model="ruleFormFreezing" label-position="left" label-width="110px">
        <el-form-item label="账户编号" prop="account_no">
          <el-input v-trim v-model="ruleFormFreezing.account_no" type="text" disabled placeholder="账户编号"/>
        </el-form-item>
        <el-form-item label="账户名称" prop="account_no">
          <el-input v-trim v-model="ruleFormFreezing.account_name" type="text" disabled placeholder="账户名称"/>
        </el-form-item>
        <el-form-item label="冻结金额" prop="freezing_amount">
          <el-input v-trim v-model="ruleFormFreezing.freezing_amount" type="text" placeholder="冻结金额"/>
        </el-form-item>
        <el-form-item label="冻结备注" prop="freezing_amount_remark">
          <el-input v-trim :rows="3" v-model="ruleFormFreezing.freezing_amount_remark" type="textarea" placeholder="冻结备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFreezingvisible = false">关闭</el-button>
        <el-button type="primary" @click="handleUpSaveFreezing">确定</el-button>
      </div>
    </el-dialog>
    <!-- 公告弹窗 -->
    <el-dialog :visible.sync="dialogNotice" :append-to-body="true" title="公告" width="80%">
      <wangeditor ref="editor" :editor-content.sync="notice" style="height:500px" />

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogNotice = false">关闭</el-button>
        <el-button type="primary" @click="handleSaveNotice">保存</el-button>
      </div>
    </el-dialog>
    <!-- 还款日临时延长申请 -->
    <el-dialog :visible.sync="dialogvisibleExtend" :append-to-body="true" title="账户还款日临时延长申请" width="1000px">
      <el-form ref="ruleFormExtend" :model="ruleFormExtend" label-position="right" label-width="130px">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="账户编号" prop="account_no">
              <el-input v-trim v-model="ruleFormExtend.account_no" type="text" placeholder="账户编号" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客户主体" prop="biz_customer_name">
              <el-input v-trim v-model="ruleFormExtend.biz_customer_name" type="text" placeholder="客户主体" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="账户名称" prop="account_name">
              <el-input v-trim v-model="ruleFormExtend.account_name" type="text" placeholder="账户名称" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算类型" prop="clearing_type_name">
              <el-input v-trim v-model="ruleFormExtend.clearing_type_name" type="text" placeholder="结算类型" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="法定代表人" prop="legal_representative_name">
              <el-input v-trim v-model="ruleFormExtend.legal_representative_name" type="text" placeholder="法定代表人" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="实际控制人" prop="actual_controller_name">
              <el-input v-trim v-model="ruleFormExtend.actual_controller_name" type="text" placeholder="实际控制人" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算方式" prop="settlement_method_name">
              <el-input v-trim v-model="ruleFormExtend.settlement_method_name" type="text" placeholder="结算方式" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="注册资本" prop="registered_capital">
              <el-input v-trim v-model="ruleFormExtend.registered_capital" type="text" placeholder="注册资本" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原次月还款日" prop="next_month_pay_day">
              <el-input v-trim v-model="ruleFormExtend.next_month_pay_day" type="text" placeholder="原次月还款日" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="本年度累计申请次数" prop="dingtalk_apply_count">
              <el-input v-trim v-model="ruleFormExtend.dingtalk_apply_count" type="text" placeholder="本年度累计申请次数" disabled>
                <template slot="append">次</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :rules="[{ required: true, message: '请选择次月还款日临时延长日期', trigger: 'change' }]" label="次月还款日临时延长日期" prop="temp_delay_date">
              <el-date-picker v-trim :picker-options="pickerOptions" v-model="ruleFormExtend.temp_delay_date" type="date" placeholder="临时延长日期截止日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 100%;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="查看历史记录">
              <el-button type="primary" @click="handleOpenExtendLog">点击查看</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item :rules="[{ required: true, message: '请输入理由', trigger: 'blur' }]" label="填写理由" prop="temp_delay_remark">
              <el-input v-trim :rows="3" v-model="ruleFormExtend.temp_delay_remark" type="textarea" placeholder="填写理由"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogvisibleExtend = false">关闭</el-button>
        <el-button :loading="saveExtendFlag" type="primary" @click="handleSaveExtend">提交申请</el-button>
      </div>
    </el-dialog>
    <!-- 临时延长日申请记录 -->
    <el-dialog :visible.sync="dialogvisibleExtendLog" :append-to-body="true" title="临时延长日申请记录" width="900px">
      <el-table v-loading="loadingExtend" :data="extendList" :height="500" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column type="index" width="80" label="序号"/>
        <el-table-column label="账户编号" width="140" prop="account_no" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.account_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作员" width="100" prop="create_user_name" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" prop="operating" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.operating }}</span>
          </template>
        </el-table-column>
        <el-table-column label="钉钉/飞书最终审批时间" width="140" prop="create_time" align="center">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-if="totalExtend>0" :total="totalExtend" :page.sync="listQueryExtend.page_no" :limit.sync="listQueryExtend.page_size" @pagination="getListExtend" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogvisibleExtendLog = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 手动冻结金额 -->
    <el-dialog :visible.sync="dialogvisibleManualFreez" :append-to-body="true" title="手动冻结金额" width="700px">
      <el-form ref="ruleFormManualFreez" :model="ruleFormManualFreez" label-position="right" label-width="130px">
        <el-form-item :rules="[{ required: true, message: '请输入冻结金额', trigger: 'blur' }]" label="手动冻结金额" prop="manual_freezing_amount">
          <el-input v-trim v-model="ruleFormManualFreez.manual_freezing_amount" type="text" placeholder="输入正数为冻结金额，负数为释放金额，保留小数点后两位" @keyup.native="handleKeyUp($event)"/>
        </el-form-item>
        <el-form-item label="上传附件" prop="annex_url">
          <UploadFile v-if="dialogvisibleManualFreez" :files="ruleFormManualFreez.annex_url" :max-files="9999" :disabled="true" @changeFile="changeManualFreez"/>
        </el-form-item>
        <el-form-item :rules="[{ required: true, message: '请输入理由', trigger: 'blur' }]" label="填写理由" prop="freezing_remark">
          <el-input v-trim v-model="ruleFormManualFreez.freezing_remark" type="text" placeholder="填写理由"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogvisibleManualFreez = false">关闭</el-button>
        <el-button :loading="saveManualFreezFlag" type="primary" @click="handleManualFreez">确定</el-button>
      </div>
    </el-dialog>
    <!-- 手动冻结金额记录 -->
    <el-dialog :visible.sync="dialogvisibleManualFreezLog" :append-to-body="true" title="手动冻结金额记录" width="1100px">
      <el-table v-loading="loadingManualFreezLog" :data="listManualFreezLog" :height="500" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column type="index" width="60" label="序号" align="center"/>
        <el-table-column label="账户编号" width="140" show-overflow-tooltip prop="account_no" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.account_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="账户名称" width="140" show-overflow-tooltip prop="account_name" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.account_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="手动冻结金额" width="100" prop="manual_freezing_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.manual_freezing_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" show-overflow-tooltip prop="freezing_remark" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.freezing_remark }}</span>
          </template>
        </el-table-column>
        <el-table-column label="查看附件" width="110" prop="annex_url" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.annex_url" style="text-decoration:underline;cursor: pointer;color:#67c23a" @click="handleLookUpLoad(scope.row.annex_url)">查看</span>
          </template>
        </el-table-column>
        <el-table-column label="操作人" width="110" prop="create_user_name" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作时间" show-overflow-tooltip width="140" prop="create_time" align="center">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-if="totalManualFreezLog>0" :total="totalManualFreezLog" :page.sync="listQueryManualFreezLog.page_no" :limit.sync="listQueryManualFreezLog.page_size" @pagination="getListManualFreezLog" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogvisibleManualFreezLog = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 查看附件 -->
    <el-dialog :visible.sync="dialogFormVisibleUpload" :append-to-body="true" title="查看" width="700px">
      <div class="dia-content">
        <UploadFile :files="file_pathUpload" :max-files="9999" :disabled="true" :is-allow="false"/>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleUpload = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetBaseDataByCodetype, GetUserList } from '@/api/common'
import {
  GetAccountListByCondition,
  GetAccountHistoryForCharging,
  QueryAgencyPaymentAccount,
  AccountRechargeApply,
  AccountCreditGrant,
  QueryAgencyContractList,
  SaveAgencyContractFile,
  ExportAccountListByCondition,
  GetAccountListSubTotalByCondition,
  CheckAliPayPhoto, // 解析支付宝
  UpdateFreezingAmount, // 修改冻结金额
  GetSystemAnnouncementList,
  AddSystemAnnouncement,
  GetAccountList, // 结算账户查询接口
  SubmitApplyTempDelayDate, // 账户还款日临时延长申请提交申请
  AddManuallyFreezeAmount, // 手动冻结金额确定
  GetManuallyFreezeAmount, // 手动冻结金额记录
  GetApplyTempDelayDate // 获取延长申请日志
} from '@/api/account'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import UploadFileAccount from './UploadFileAccount'
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import wangeditor from './wangeditor'
import Log from '@/components/Log'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'

export default {
  name: 'AccountList',
  components: {
    Pagination,
    UploadFile,
    Contextmenu,
    UploadFileAccount,
    wangeditor,
    Log,
    AdvancedSearch,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    disable_flag_list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogvisibleManualFreezLog: false, // 手动冻结金额记录
      loadingManualFreezLog: false, // 手动冻结金额loading
      listManualFreezLog: [], // 手动冻结金额记录数组
      totalManualFreezLog: 0, // 手动冻结金额总条数
      listQueryManualFreezLog: {
        page_size: 50,
        page_no: 1
      },
      file_pathUpload: '', // 冻结记录查看附件
      dialogFormVisibleUpload: false, // 查看附件
      dialogvisibleManualFreez: false, // 手动冻结金额
      saveManualFreezFlag: false, // 手动冻结确定loading
      ruleFormManualFreez: {}, // 手动冻结
      dialogvisibleExtendLog: false, // 账户还款日临时申请日志
      loadingExtend: false,
      extendList: [], // 日志表格
      totalExtend: 0,
      listQueryExtend: {
        page_size: 50,
        page_no: 1
      },
      dialogvisibleExtend: false, // 账户还款日延长申请
      saveExtendFlag: false, // flag
      ruleFormExtend: {},
      tableKey: 0,
      total: 0,
      sum_data: [],
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        disable_flag: '0',
        clearing_types: [], // 结算类型
        account_company: [] // 收款账户
      }, // 搜索条件
      account_list: [],
      settlement_methodList: [],
      if_maturity_contractList: [
        {
          label: '是',
          value: 1
        },
        {
          label: '否',
          value: 0
        }
      ], // 是否含有到期合同
      if_suspend_deliveryList: [
        {
          label: '是',
          value: 1
        },
        {
          label: '否',
          value: 0
        }
      ],
      // 合同状态
      contractStatusList: [
        {
          label: '待签',
          value: '00'
        },
        {
          label: '新合同待签',
          value: '01'
        },
        {
          label: '续存',
          value: '10'
        }
      ],
      base_list: [],
      user_list: [],
      rechargeformdata: {
        is_add: 0,
        file_url: ''
      }, // 充值申请
      historylist: [], // 充值记录
      historytotal: 0,
      listLoading2: false,
      listQuery2: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      agencyPaymentList: [], // 账户号
      agencyPlayList: [], // 打款账号
      creditformdata: {}, // 授信
      invoice_type: [
        { label: '专票', value: '10' },
        { label: '普票', value: '20' }
      ],
      dialogFormRechargeVisible: false, // 充值申请弹窗
      dialogFormCreditVisible: false, // 授信申请弹窗
      dialogTableVisible: false, // 充值记录弹窗
      dialogAccountVisible: false, // 付款账号弹窗
      dialogCompactVisible: false, // 合同弹窗
      compact: '', // 合同列表
      compact_name: '', // 合同名称
      compactEnd: '', // 已终止合同
      compact_nameEnd: '', // 已终止合同名称
      activeName: 'first',
      isClick: false,
      activeTableRow: {},
      account_company_list: [
        { label: '上海缙嘉', value: '1' },
        { label: '香港芳星', value: '2' },
        { label: '缙嘉和芳星', value: '3' }
      ],
      pay_type_list: [
        { label: '线下汇款', value: '00' },
        { label: '支付宝', value: '01' }
      ],
      analysis: {
        amount: '', // 解析得金额
        trade_no: '', // 解析得订单号
        trade_time: '' // 解析得时间
      },
      dialogFreezingvisible: false, // 修改冻结金额
      ruleFormFreezing: {
        id: null,
        account_no: '', // 账户
        account_name: '', // 账户名
        freezing_amount: '', // 冻结金额
        freezing_amount_remark: '' // 冻结备注
      },
      ruleFree: {},
      notice: '', // 公告内容
      dialogNotice: false,
      summary: false,
      summaryHeight: 0,
      pickerOptions: {
        disabledDate(time) {
          // 如果没有后面的-8.64e7就是不可以选择今天的
          return time.getTime() < Date.now() - 8.64e7
        }
      }
    }
  },
  computed: {
    rechargerules: function() {
      const rules = {
        amount: [
          {
            required: true,
            message: '请输入充值金额',
            trigger: 'blur'
          }
        ],
        pay_account_name: [
          {
            required: true,
            message: '请输入付款账户名',
            trigger: 'blur'
          }
        ],
        account_holder: [
          {
            required: true,
            message: '请输入开户人',
            trigger: 'blur'
          }
        ],
        payment_account_no: [
          {
            required: true,
            message: '请输入付款账号',
            trigger: 'blur'
          }
        ],
        file_url: [
          {
            required: true,
            message: '请上传充值凭证',
            trigger: 'change'
          }
        ],
        pay_type: [
          {
            required: true,
            message: '请选择支付类型',
            trigger: 'change'
          }
        ],
        pay_trade_no: [
          {
            required: true,
            message: '请输入支付宝订单号',
            trigger: 'blur'
          }
        ],
        pay_time: [
          {
            required: true,
            message: '请输入充值时间',
            trigger: 'blur'
          }
        ]
      }
      return rules
    },

    creditrules: function() {
      var checkCreditType = (rule, value, callback) => {
        setTimeout(() => {
          if (this.creditformdata.credit_type == '') {
            callback(new Error('请选择授信类型'))
          } else if (
            this.creditformdata.credit_type == '0' &&
            this.creditformdata.credit_amount == 0
          ) {
            callback(new Error('请输入授信金额'))
          } else if (
            this.creditformdata.credit_type == '1' &&
            this.creditformdata.credit_sales_days == 1
          ) {
            callback(new Error('请输入授信天数'))
          } else {
            callback()
          }
        }, 100)
      }
      const rules = {
        credit_type: [
          {
            validator: checkCreditType,
            trigger: 'blur'
          }
        ],
        end_date: [
          {
            required: true,
            message: '请输入截止日期',
            trigger: 'blur'
          }
        ],
        credit_remark: [
          {
            required: true,
            message: '请填写理由',
            trigger: 'blur'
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
    // 获取信息
    this.getInfo()
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name))
    }
    this.getList()
    this.getSum()
  },
  methods: {
    parseTime,
    // 查看附件
    handleLookUpLoad(url) {
      this.dialogFormVisibleUpload = true
      this.$nextTick(() => {
        this.file_pathUpload = url
      })
    },
    // 打开手动冻结金额
    handleOpenManualFreez() {
      this.dialogvisibleManualFreez = true
      this.$nextTick(() => {
        this.$refs['ruleFormManualFreez'].resetFields()
        this.ruleFormManualFreez = {
          manual_freezing_amount: '', // 冻结金额
          annex_url: '', // 冻结附件
          freezing_remark: '' // 冻结备注
        }
      })
    },
    // 打开手动冻结金额记录
    handleOpenManualFreezLog() {
      this.dialogvisibleManualFreezLog = true
      this.getListManualFreezLog()
    },
    // 请求手动冻结金额记录
    getListManualFreezLog() {
      this.loadingManualFreezLog = true
      GetManuallyFreezeAmount({
        account_no: this.activeTableRow.account_no,
        ...this.listQueryManualFreezLog
      }).then(res => {
        this.loadingManualFreezLog = false
        if (res.data.res_status_code == 0) {
          this.listManualFreezLog = res.data.res_content.data_list
          this.totalManualFreezLog = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 手动冻结金额上传附件
    changeManualFreez(i) {
      this.ruleFormManualFreez.annex_url = i
    },
    // 手动冻结金额确定按钮
    handleManualFreez() {
      this.$refs['ruleFormManualFreez'].validate(valid => {
        if (valid) {
          this.saveManualFreezFlag = true
          AddManuallyFreezeAmount({
            ...this.ruleFormManualFreez,
            id: this.activeTableRow.id
          }).then(res => {
            this.saveManualFreezFlag = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '冻结成功!'
              })
              this.dialogvisibleManualFreez = false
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
    //
    // 打开查看延长申请日志
    handleOpenExtendLog() {
      this.dialogvisibleExtendLog = true
      this.getListExtend()
    },
    // 获取延长申请日志信息
    getListExtend() {
      this.loadingExtend = true
      GetApplyTempDelayDate({
        ...this.listQueryExtend,
        account_no: this.activeTableRow.account_no
      }).then(res => {
        this.loadingExtend = false
        if (res.data.res_status_code == 0) {
          this.extendList = res.data.res_content.data_list
          this.totalExtend = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 打开临时延长申请
    handleOpenExtend(row) {
      this.dialogvisibleExtend = true
      this.$nextTick(() => {
        this.$refs['ruleFormExtend'].clearValidate()
      })
      this.ruleFormExtend.account_no = row.account_no // 账户编号
      this.ruleFormExtend.biz_customer_name = row.biz_customer_name // 客户主体
      this.ruleFormExtend.account_name = row.account_name // 账户名称
      this.ruleFormExtend.clearing_type_name = row.clearing_type_name // 结算类型
      this.ruleFormExtend.legal_representative_name =
        row.legal_representative_name // 法定代表人
      this.ruleFormExtend.actual_controller_name = row.actual_controller_name // 实际控制人
      this.ruleFormExtend.settlement_method_name = row.settlement_method_name // 结算方式
      this.ruleFormExtend.registered_capital = row.registered_capital // 注册资本
      this.ruleFormExtend.next_month_pay_day = row.next_month_pay_day // 原次月还款日
      this.ruleFormExtend.dingtalk_apply_count = row.dingtalk_apply_count // 本年度累计申请次数
      this.$set(this.ruleFormExtend, 'temp_delay_remark', '') // 理由
      this.$set(this.ruleFormExtend, 'temp_delay_date', '') // 延长日期
    },
    // 账户还款日临时延长申请提交申请
    handleSaveExtend() {
      this.$refs['ruleFormExtend'].validate(valid => {
        if (valid) {
          this.saveExtendFlag = true
          SubmitApplyTempDelayDate(this.ruleFormExtend).then(res => {
            this.saveExtendFlag = false
            if (res.data.res_status_code == 0) {
              this.dialogvisibleExtend = false
              this.$message({
                type: 'success',
                message: '申请成功！'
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
    // 修改冻结金额
    handleFreezing(obj) {
      this.dialogFreezingvisible = true
      this.$nextTick(() => {
        this.ruleFormFreezing.id = obj.id
        this.ruleFormFreezing.account_no = obj.account_no
        this.ruleFormFreezing.account_name = obj.account_name
        this.ruleFormFreezing.freezing_amount = obj.freezing_amount
        this.ruleFormFreezing.freezing_amount_remark =
          obj.freezing_amount_remark
      })
    },
    // 修改冻结金额确定按钮
    handleUpSaveFreezing() {
      UpdateFreezingAmount({
        ...this.ruleFormFreezing
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '修改成功！'
          })
          this.dialogFreezingvisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 解析图片
    CheckPhoto(photo_url) {
      this.analysis.trade_no = ''
      this.analysis.trade_time = ''
      this.analysis.amount = ''
      if (this.rechargeformdata.pay_type != '01') {
        return
      }
      const loading = this.$loading({
        lock: true,
        text: '解析中',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      CheckAliPayPhoto({
        photo_url
      }).then(res => {
        loading.close()
        if (res.data.res_status_code == 0) {
          this.analysis.trade_no = res.data.res_content.trade_no // 订单号
          this.analysis.trade_time = res.data.res_content.trade_time // 时间
          this.analysis.amount = res.data.res_content.amount // 金额
          if (
            this.analysis.trade_no ||
            this.analysis.trade_time ||
            this.analysis.amount
          ) {
            // 三个值都返回说明解析成功
            // 传给后端的 充值金额 支付宝单号号 充值时间
            this.$set(this.rechargeformdata, 'amount', this.analysis.amount)
            this.$set(
              this.rechargeformdata,
              'pay_trade_no',
              this.analysis.trade_no
            )
            this.$set(
              this.rechargeformdata,
              'pay_time',
              this.analysis.trade_time
            )
          } else {
            this.$message({
              type: 'error',
              message: '订单号解析失败；图片格式有误，请重新上传！'
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取列表
    getList() {
      this.listLoading = true
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery))
      const listQuery = JSON.parse(JSON.stringify(this.listQuery))
      if (listQuery.clearing_types.length > 0) {
        listQuery.clearing_types = listQuery.clearing_types.join(',')
      } else {
        listQuery.clearing_types = ''
      }
      if (listQuery.account_company.length > 0) {
        listQuery.account_company = listQuery.account_company.join(',')
      } else {
        listQuery.account_company = ''
      }
      GetAccountList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.account_list = response.data.res_content.data_list
          // this.sum_data = response.data.res_content.sum_data;
          this.total = response.data.res_content.total_count
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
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
      // 结算方式
      GetBaseDataByCodetype({ codetype: 'settlement_method' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.settlement_methodList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({
        codetype: 'agency_clearing_type,disable_flag'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.base_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.user_list = response.data.res_content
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
    sortChange2(data) {
      const { prop, order } = data
      if (order === 'descending') {
        this.listQuery2.direction = 'desc'
      } else if (order === 'ascending') {
        this.listQuery2.direction = 'asc'
      } else {
        this.listQuery2.direction = ''
      }
      this.listQuery2.order_by = prop
      this.getHistoryList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
      this.getSum()
    },
    // 合计
    getSummaries(param) {
      this.$nextTick(() => {
        this.$refs.table.doLayout()
      })
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'deposit_balance') {
          sums[index] = this.amountFormat(this.sum_data.sum_deposit_balance) // 预存款累计
        } else if (column.property == 'freezing_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_freezing_amount) // 冻结金额
        } else if (column.property == 'available_balance') {
          sums[index] = this.amountFormat(this.sum_data.sum_available_balance) // 账户余额
        } else if (column.property == 'balance') {
          sums[index] = this.amountFormat(this.sum_data.sum_balance) // 可用余额
        } else if (column.property == 'alert_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_alert_amount) // 余额预警金额
        } else if (column.property == 'thirty_days_delivery_amount') {
          sums[index] = this.amountFormat(
            this.sum_data.sum_thirty_days_delivery_amount
          ) // 30天发货金额
        } else if (column.property == 'last_deposit') {
          sums[index] = this.amountFormat(this.sum_data.sum_last_deposit) // 最后充值金额
        } else if (column.property == 'reward_points') {
          sums[index] = this.amountFormat(this.sum_data.sum_reward_points) // 可用积分
        }
      })

      return sums
    },
    // detail
    handleLink(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'accountDetail',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          activeName: 'undertakesBilling',
          bfFlag: 'PendingBusinessReview', // 区分业务和财务的页面
          status: row.status,
          if_detail: true, // 凭证是否为空true为空
          detail_type: 2 // 是代发账务过来
        }
      })
    },
    // 打开账户充值弹窗
    handleOpenRechargForm(row) {
      this.dialogFormRechargeVisible = true
      this.rechargeformdata = {
        is_add: 0,
        file_url: ''
      }
      this.rechargeformdata.account_no = row.account_no
      this.rechargeformdata.account_name = row.account_name
      this.$set(this.rechargeformdata, 'amount', '')
      this.$set(this.rechargeformdata, 'id', '')
      this.getAgencyPaymentList()
    },
    // 打开授信弹窗
    handleOpenCreditForm(row) {
      this.dialogFormCreditVisible = true
      this.creditformdata.account_no = row.account_no // 账户编号
      this.creditformdata.biz_customer_name = row.biz_customer_name // 客户主体
      this.creditformdata.account_name = row.account_name // 账户名称
      this.creditformdata.clearing_type_name = row.clearing_type_name // 结算类型
      this.creditformdata.settlement_method_name = row.settlement_method_name // 结算方式
      this.creditformdata.next_month_pay_day = row.next_month_pay_day // 次月还款日
      this.creditformdata.legal_representative_name =
        row.legal_representative_name // 法定代表人
      this.creditformdata.actual_controller_name = row.actual_controller_name // 实际控制人
      this.creditformdata.registered_capital = row.registered_capital // 注册资本
      this.$set(this.creditformdata, 'credit_type', '')
      this.$set(this.creditformdata, 'credit_amount', '')
      this.$set(this.creditformdata, 'credit_sales_days', '')
    },
    // 打开充值记录弹窗
    handleOpenList(row) {
      this.dialogTableVisible = true
      this.listQuery2.account_no = row.account_no
      this.listLoading2 = true
      this.getHistoryList()
    },
    // 打开账户弹窗
    handleOpenAccount(row) {
      this.dialogAccountVisible = true
      this.rechargeformdata = row
      this.agencyPlayList = []
      this.getAgencyPaymentList()
    },
    // 打开合同弹窗
    handleOpenCompact(row) {
      this.dialogCompactVisible = true
      this.rechargeformdata = row
      this.getCompact()
    },
    // 销售详情
    handleOpenSellDetail(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'sellDetail',
        query: {
          id: row.id,
          account_no: row.account_no,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    // 上传文件
    changeFile(i) {
      this.rechargeformdata.file_url = i
    },
    changeCompact(i) {
      this.compact = i
    },
    changeFileName(i) {
      this.compact_name = i
    },
    // 提交充值
    submitRechargeApply() {
      if (this.activeName == 'second') {
        this.rechargeformdata.recharge_type = 'points'
      } else {
        this.rechargeformdata.recharge_type = ''
      }
      this.$refs['rechargesend'].validate(valid => {
        if (valid) {
          if (this.rechargeformdata.is_add == 1) {
            if (
              !this.rechargeformdata.pay_account_name &&
              !this.rechargeformdata.account_holder &&
              !this.rechargeformdata.payment_account_no
            ) {
              this.$message({
                type: 'error',
                message: '请填写完整信息'
              })
              return false
            }
          }
          //! 如果支付方式支付宝和解析得金额不一致就提示
          if (this.rechargeformdata.pay_type == '01') {
            // if (
            //   Number(this.rechargeformdata.amount) !=
            //   Number(this.analysis.amount)
            // ) {
            //   return this.$message({
            //     type: "error",
            //     message:
            //       "支付宝解析金额与输入的充值金额不匹配，请确认正确的充值金额"
            //   });
            // }
          }
          this.isClick = true
          AccountRechargeApply(this.rechargeformdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormRechargeVisible = false
              this.$refs['rechargesend'].resetFields()
              this.rechargeformdata.is_add = 0
              this.isClick = false
              this.$message({
                type: 'success',
                message: '充值成功'
              })
            } else {
              this.isClick = false
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    // 提交授信
    submitCreditApply() {
      this.$refs['creditsend'].validate(valid => {
        if (valid) {
          AccountCreditGrant(this.creditformdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormCreditVisible = false
              this.$refs['creditsend'].resetFields()
              this.$message({
                type: 'success',
                message: '授信成功'
              })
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
    // 提交保存合同
    submitCompact() {
      this.$confirm('确认提交保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          var form = {}
          form.account_no = this.rechargeformdata.account_no
          var list = this.compact.split(',')
          var namelist = this.compact_name.split(',')
          var contract_files = []
          list.forEach((element, i) => {
            contract_files.push({
              file_url: element,
              file_name: namelist[i]
            })
          })
          form.contract_files = contract_files
          SaveAgencyContractFile(form).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogCompactVisible = false
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 选择充值账户号
    paymentChange(value) {
      this.rechargeformdata.is_add = 0
      this.agencyPaymentList.forEach(element => {
        if (element.id == value) {
          this.$set(
            this.rechargeformdata,
            'pay_account_name',
            element.payment_account
          )
          this.$set(
            this.rechargeformdata,
            'account_holder',
            element.account_holder
          )
        }
      })
    },

    handerCreditChange(value) {
      if (value == '0') {
        this.creditformdata.credit_sales_days = 1
      } else if (value == '1') {
        this.creditformdata.credit_amount = 0
      }
    },
    // 获取账户列表
    getAgencyPaymentList() {
      QueryAgencyPaymentAccount({
        account_no: this.rechargeformdata.account_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.agencyPaymentList = response.data.res_content.list
          this.agencyPlayList = response.data.res_content.account_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取合同
    getCompact() {
      QueryAgencyContractList({
        account_no: this.rechargeformdata.account_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          var list = [] // 有效
          var list_names = [] // 有效
          const listEnd = [] // 无效
          const list_namesEnd = [] // 无效
          const valid_file_list = response.data.res_content.valid_file_list // 有效
          const invalid_file_list = response.data.res_content.invalid_file_list // 已终止
          valid_file_list.forEach(element => {
            list.push(element.file_url)
            list_names.push(element.file_name)
          })
          invalid_file_list.forEach(item => {
            listEnd.push(item.file_url)
            list_namesEnd.push(item.file_name)
          })
          this.compact_name = list_names.join(',')
          this.compact = list.join(',')
          this.compact_nameEnd = list_namesEnd.join(',')
          this.compactEnd = listEnd.join(',')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取历史列表
    getHistoryList() {
      GetAccountHistoryForCharging(this.listQuery2).then(response => {
        if (response.data.res_status_code == 0) {
          this.historylist = response.data.res_content.data_list
          this.historytotal = response.data.res_content.total_count
          this.listLoading2 = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 账户导出
    handleDownload(type) {
      const listQuery = JSON.parse(JSON.stringify(this.listQuery))
      if (type === 1) {
        listQuery.if_export = 1
      } else {
        listQuery.if_export = 2
      }
      if (listQuery.clearing_types.length > 0) {
        listQuery.clearing_types = listQuery.clearing_types.join(',')
      } else {
        listQuery.clearing_types = ''
      }
      if (listQuery.account_company.length > 0) {
        listQuery.account_company = listQuery.account_company.join(',')
      } else {
        listQuery.account_company = ''
      }
      GetAccountList(listQuery).then(res => {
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
    getSum() {
      const listQuery = JSON.parse(JSON.stringify(this.listQuery))
      if (listQuery.clearing_types.length > 0) {
        listQuery.clearing_types = listQuery.clearing_types.join(',')
      } else {
        listQuery.clearing_types = ''
      }
      if (listQuery.account_company.length > 0) {
        listQuery.account_company = listQuery.account_company.join(',')
      } else {
        listQuery.account_company = ''
      }
      GetAccountListSubTotalByCondition(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.sum_data = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 打开公告弹窗
    handleAnnounce() {
      this.dialogNotice = true
      GetSystemAnnouncementList().then(response => {
        if (response.data.res_status_code == 0) {
          this.notice = response.data.res_content.announcement_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 保存公告
    handleSaveNotice() {
      const notice = this.$refs.editor.getWords()
      AddSystemAnnouncement({ announcement_content: notice }).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogNotice = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // openMenu(row, column, event) {
    //   this.$refs.menu.openMenu(row, column, event)
    //   this.activeTableRow = row
    // },
    // 右键点击打开菜单
    openMenu(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    handleLinkToSign() {
      this.$router.push({
        name: 'initiatingSignature'
      })
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\-?\d*)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    handleKeyUpZs(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    amountFormat,
    checkPermissionByMeta
  }
}
</script>
<style lang="scss" scoped>
/deep/.el-table__footer-wrapper {
  font-weight: bold;
}
/deep/.el-table__footer-wrapper .cell {
  font-size: 14px;
}
</style>

