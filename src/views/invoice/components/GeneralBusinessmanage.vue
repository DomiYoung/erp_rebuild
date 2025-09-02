<template>
  <div>
    <div class="filter-container">
      <el-select
        v-trim v-model="listQuery.invoice_from"
        filterable
        clearable
        placeholder="开票来源"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceFormList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.invoice_company"
        filterable
        clearable
        placeholder="开票单位"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceCompanyList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-input
        placeholder="原始订单号/红人合同号"
        v-trim v-model="listQuery.src_tids"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder="订单号/推广号"
        v-trim v-model="listQuery.trade_no"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim v-model="listQuery.platform_id"
        clearable
        filterable
        placeholder="平台类型"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in platform_id_list"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.shop_no"
        clearable
        filterable
        placeholder="选择店铺"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in shopList"
          :key="item.shop_no"
          :label="item.shop_name"
          :value="item.shop_no"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.invoice_status"
        filterable
        placeholder="开票状态"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceStatusList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.red_rush"
        filterable
        placeholder="发票类别"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <div class="dateStatus">
        <el-select v-trim v-model='listQuery.dateStatus' @change="handleSwitch" style="width:120px;font-size:14px;font-weight:700;" class="filter-item">
          <el-option v-for="item in dateStatusList" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </div>
      <div class="dateStatus" v-if="listQuery.dateStatus == '00'">
        <el-date-picker
          type="date"
          placeholder="申请时间始"
          v-trim v-model="listQuery.datetime_from"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          type="date"
          placeholder="申请时间止"
          v-trim v-model="listQuery.datetime_to"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
      </div>
      <div class="dateStatus" v-if="listQuery.dateStatus == '01'">
        <el-date-picker
          type="date"
          placeholder="开票时间始"
          v-trim v-model="listQuery.open_time_from"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          type="date"
          placeholder="开票时间止"
          v-trim v-model="listQuery.open_time_to"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        ></el-date-picker>
      </div>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
        >搜索</el-button
      >
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleExport"
        >导出</el-button
      >
    </div>
          
      
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      border
      fit
      highlight-current-row
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      style="width: 100%;"
      :height="height"
      header-cell-class-name="headerstyle"
    >
    <el-table-column
      label=" "
      type="index"
      width="50">
    </el-table-column>
    <el-table-column
      label="开票来源"
      prop="invoice_from"
      align="left"
      width="160"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.invoice_from | initInvoiceForm }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="原始订单号/红人合同号"
      sortable="custom"
      prop="src_tids"
      align="left"
      width="160"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.src_tids }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="订单号/推广号"
      sortable="custom"
      prop="trade_no"
      align="left"
      width="150"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.trade_no }}</span>
      </template>
    </el-table-column>
    <!-- <el-table-column
      label="订单状态"
      sortable="custom"
      prop="trade_status"
      align="center"
      width="100"
    >
      <template slot-scope="scope">
        <el-tag type="warning" v-if="scope.row.trade_status == '5'">已取消</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '10'">待付款</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '15'">等未付</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '16'">延时审核</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '19'">预订单前处理</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '20'">前处理</el-tag >
        <el-tag type="primary" v-if="scope.row.trade_status == '21'">委外前处理</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '22'">抢单前处理</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '25'">预订单</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '27'">待抢单</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '30'">待客审</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '35'">待财审</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '40'">待递交仓库</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '45'">递交仓库中</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '50'">已递交仓库</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '53'">未确认</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '55'">已审核</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '95'">已发货</el-tag>
        <el-tag type="success" v-if="scope.row.trade_status == '100'">已签收</el-tag>
        <el-tag type="primary" v-if="scope.row.trade_status == '105'">部分打款</el-tag>
        <el-tag type="success" v-if="scope.row.trade_status == '110'">已完成</el-tag>
      </template>
    </el-table-column> -->
    <el-table-column
      label="平台类型"
      sortable="custom"
      prop="platform_name"
      align="left"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.platform_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="合同主体"
      sortable="custom"
      prop="shop_name"
      align="left"
      width="150"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.shop_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票金额（元）"
      sortable="custom"
      prop="trade_amount"
      align="right"
      width="120"
    >
      <template slot-scope="scope">
        <span>{{ amountFormat(scope.row.trade_amount) }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票状态"
      sortable="custom"
      prop="invoice_status"
      align="center"
      width="150"
    >
      <template slot-scope="scope">
        <el-tag type="warning" v-if="scope.row.invoice_status == '08'">{{ scope.row.invoice_status | parseInvoiceStatus }}</el-tag>
        <el-tag type="primary" v-else>{{ scope.row.invoice_status | parseInvoiceStatus }}</el-tag>
        <el-popover placement="right" width="600" trigger="click" v-if="scope.row.invoice_status == '08'">
            <div style="max-height:600px;overflow-y:auto">
              <span>{{ scope.row.reject_remark }}</span>
              <div v-if="scope.row.reject_remark == 0">
                <span style="min-height:300px;text-algin:center;">暂无数据</span>
              </div>
            </div>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看原因</span>
        </el-popover>
      </template>
    </el-table-column>
    <el-table-column
      label="发票类别"
      sortable="custom"
      prop="red_rush"
      align="center"
      width="100"
    >
      <template slot-scope="scope">
        <el-tag type="primary" v-if="scope.row.red_rush == '0'"
          >正常</el-tag
        >
        <el-tag type="danger" v-if="scope.row.red_rush == '1'"
          >红冲</el-tag
        >
      </template>
     </el-table-column>
    <el-table-column
      label="发票代码"
      sortable="custom"
      prop="invoice_code"
      align="left"
      width="100"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.invoice_code }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="发票号码"
      sortable="custom"
      prop="invoice_no"
      align="left"
      width="150"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.invoice_no }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票人"
      sortable="custom"
      prop="open_user_name"
      align="left"
      width="100"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.open_user_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="开票时间"
      sortable="custom"
      prop="open_time"
      align="left"
      :formatter="parseTime"
      width="100"
    >
    </el-table-column>
    <el-table-column
      label="驳回人"
      sortable="custom"
      prop="reject_user_name"
      align="left"
      width="100"
    >
      <template slot-scope="scope">
        <span>{{ scope.row.reject_user_name }}</span>
      </template>
    </el-table-column>
    <el-table-column
      label="驳回时间"
      sortable="custom"
      prop="reject_time"
      align="left"
      :formatter="parseTime"
      width="100"
    >
    </el-table-column>
      <el-table-column
        label="驳回原因"
        sortable="custom"
        prop="reject_remark"
        align="left"
        width="130"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.reject_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票抬头"
        sortable="custom"
        prop="head_name"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.head_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="税号"
        sortable="custom"
        prop="duty_paragraph"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.duty_paragraph }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="开户银行"
        sortable="custom"
        prop="deposit_bank"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.deposit_bank }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="银行账号"
        sortable="custom"
        prop="bank_account"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.bank_account }}</span>
        </template>
      </el-table-column>
      <el-table-column label='收件地址/电话' sortable="custom" align="center" :show-overflow-tooltip="true" width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_address }}/{{scope.row.receiver_mobile}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="企业地址"
        sortable="custom"
        prop="company_address"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.company_address }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="企业电话"
        sortable="custom"
        prop="company_phone"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.company_phone }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票内容"
        sortable="custom"
        prop="company_phone"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            style="color: #4D939F;text-decoration:underline;"
            @click="downLoadinvoice(scope.row.id)"
            >PDF及明细下载</a
          >
        </template>
      </el-table-column>
      <el-table-column
        label="申请发票截图"
        align="center"
        width="100"
      >
        <template slot-scope="scope">
          <a :href="cdnUrl + scope.row.image_url" target="_blank">
            <img
              width="64"
              height="64"
              :src="
                cdnUrl +
                scope.row.image_url
              "
            />
          </a>
        </template>
      </el-table-column>
      <el-table-column
        label="开票单位"
        prop="invoice_company"
        align="left"
        width="150"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_company | initInvoiceCompany }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票备注"
        sortable="custom"
        prop="remark"
        align="left"
        width="150"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="红冲备注"
        sortable="custom"
        prop="red_rush_remark"
        align="left"
        width="150"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <span>{{ scope.row.red_rush_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="申请人"
        sortable="custom"
        prop="create_user_name"
        align="left"
        width="100"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="申请时间"
        sortable="custom"
        prop="create_time"
        align="left"
        :formatter="parseTime"
        width="100"
      >
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="160">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-if="activeTableRow.show_rush_invoice"
          @click.native="handleExpBtn(activeTableRow)"
        >
          <span>催票</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-if="activeTableRow.show_edit"
          @click.native="handleEditBtn(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          v-if="activeTableRow.show_delete"
          :disabled="activeTableRow.invoice_status==='02'"
          @click.native="handleDelBtn(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          v-if="activeTableRow.show_send_invoice"
          @click.native="handleSendBtn(activeTableRow)"
        >
          <span>寄发票</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
           v-if="activeTableRow.show_edit_express"
          @click.native="handleEditExpressageBtn(activeTableRow)"
        >
          <span>修改快递信息</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <!-- 快递信息 -->
    <el-dialog title="快递信息" :visible.sync="dialogVisibleExpressage" width="600px" :append-to-body="true">
      <el-form class="expressage-ruleForm" :model="expressageRuleForm" ref="expressage-ruleForm" :rules="expressageRules" label-position="right" label-width="180px">
        <el-form-item label="配送方式" prop="express_type">
          <el-select v-trim v-model="expressageRuleForm.express_type" filterable placeholder="请选择配送方式" style="width:200px;">
            <el-option v-for="item in express_type_list" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="快递名称" prop="express_company_name" v-if="expressageRuleForm.express_type == '2'">
          <el-input
            placeholder="请输入快递名称"
            style="width:200px;"
            v-trim v-model="expressageRuleForm.express_company_name">
          </el-input>
        </el-form-item>
        <el-form-item label="快递单号" prop="express_order_no" v-if="expressageRuleForm.express_type == '2'">
          <el-input
            placeholder="请输入快递单号"
            style="width:200px;"
            v-trim v-model="expressageRuleForm.express_order_no">
          </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleExpressage = false">取 消</el-button>
        <el-button type="primary" @click="handleSendSubmit">提 交</el-button>
      </span>
    </el-dialog>
    <!-- 开票信息 -->
    <el-dialog  title="编辑开票信息" :visible.sync="dialogVisibleInvoice" width="700px" :append-to-body="true">
      <el-alert title="注：请仔细核对发票信息的准确性，以免发票红冲！" style="margin:0 0 20px 0" type="warning" show-icon></el-alert>
      <el-form  :model="regularInvoiceFormData" ref="regularInvoiceForm" :rules="regularInvoiceRules" label-position="right" label-width="120px">
        <el-form-item label="发票明细" prop="ads_type">
            <el-select v-trim v-model='regularInvoiceFormData.ads_type' disabled clearable filterable placeholder='请选择广告类型' style="width: 100%;">
                <el-option v-for="item in ads_typeList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="推广号总金额" prop="contract_amount">
            <el-input placeholder='推广号总金额' disabled v-trim v-model='regularInvoiceFormData.contract_amount' clearable />
        </el-form-item>
        <el-form-item label="抬头类型" prop="head_type">
            <el-select v-trim v-model="regularInvoiceFormData.head_type" filterable placeholder="请选择" style="width:100%;">
                <el-option v-for="item in company_list" :key="item.name" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="发票抬头" prop="head_name">
            <el-input placeholder='请输入发票抬头' v-trim v-model='regularInvoiceFormData.head_name' clearable />
        </el-form-item>
        <el-form-item label="税号" prop="duty_paragraph" v-if="regularInvoiceFormData.head_type == '1'">
            <el-input placeholder='请输入纳税人识别号' v-trim v-model='regularInvoiceFormData.duty_paragraph' clearable />
        </el-form-item>
        <el-form-item label="邮箱" prop="mailbox">
            <el-input placeholder='请输入接收电子发票的邮箱' v-trim v-model='regularInvoiceFormData.mailbox' clearable />
        </el-form-item>
        <el-form-item label="开户银行" prop="deposit_bank" v-if="regularInvoiceFormData.head_type == '1'">
            <el-input placeholder='请输入开户银行' v-trim v-model='regularInvoiceFormData.deposit_bank' clearable />
        </el-form-item>
        <el-form-item label="银行帐号" prop="bank_account" v-if="regularInvoiceFormData.head_type == '1'">
            <el-input placeholder='请输入银行帐号' v-trim v-model='regularInvoiceFormData.bank_account' clearable />
        </el-form-item>
        <el-form-item label="企业地址" prop="company_address" v-if="regularInvoiceFormData.head_type == '1'">
            <el-input placeholder='请输入企业地址' v-trim v-model='regularInvoiceFormData.company_address' clearable />
        </el-form-item>
        <el-form-item label="企业电话" prop="company_phone" v-if="regularInvoiceFormData.head_type == '1'">
            <el-input placeholder='请输入企业电话' v-trim v-model='regularInvoiceFormData.company_phone' clearable />
        </el-form-item>
        <el-form-item label="上传截图" prop="image_url">
            <UploadFile :files="regularInvoiceFormData.image_url" :acceptedFiles="'.jpg,.gif,.png'" :maxFiles="100" @changeFile="changeRegularImage" :isAllow="true" :disabled='true'></UploadFile>
            <div style="color:red;">请上传客户申请开票截图，便于财务验证开票信息</div>
        </el-form-item>
        <el-form-item label="收件人姓名" prop="receiver_name">
          <el-input placeholder='请输入收件人姓名' v-trim v-model='regularInvoiceFormData.receiver_name' clearable />
        </el-form-item>
        <el-form-item label="收件人地址" prop="receiver_address">
          <el-input placeholder='请输入收件人地址' v-trim v-model='regularInvoiceFormData.receiver_address' clearable />
        </el-form-item>
        <el-form-item label="收件人电话" prop="receiver_mobile">
          <el-input placeholder='请输入收件人电话' v-trim v-model='regularInvoiceFormData.receiver_mobile' clearable />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
            <el-input type="textarea" placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)" :rows="4" v-trim v-model="regularInvoiceFormData.remark" maxlength="100" show-word-limit>
            </el-input>
        </el-form-item>
    </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoice = false">取消</el-button>
        <el-button type="primary" @click="submitInvoiceApply()" :disabled="!canApply">申请开票</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetShopByUser, GetBaseDataByCodetype } from "@/api/common";
import * as invoiceManagement from "@/api/invoiceManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "Businessmanage",
  components: { Pagination, Contextmenu, UploadFile },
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
      listLoading: true, //加载loading
      dialogVisibleExpressage: false,
      dialogVisibleInvoice: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        red_rush: -1,
        head_type: -1,
        page_type: 1, // 业务,
        invoice_status: "-1", // 开票状态
        invoice_type: 2, // 专用发票
        dateStatus:'00', // 开票时间或者申请时间
        datetime_from:'', // 申请时间始
        datetime_to:'', // 申请时间止
        open_time_from:'', // 开票时间始
        open_time_to:'', // 开票时间止
      }, //搜索条件
      list: [],
      activeTableRow: {},
      platform_id_list: [],
      shopList: [],
      invoiceList: [
        { label: "全部发票类别", value: -1 },
        { label: "正常", value: 0 },
        { label: "红冲", value: 1 }
      ],
      invoiceStatusList: [
        { label: "全部开票状态", value: "-1" },
        { label: "待开票", value: "01" },
        { label: "已开票", value: "02" },
        { label: "已取票", value: "03" },
        { label: "已完成", value: "04" },
        { label: "已驳回", value: "08" },
      ],
      express_type_list: [
        {label: "自提", value: '1'},
        {label: "快递", value: '2'}
      ],
      invoiceFormList: [ // 开票来源
        {label: "订单", value: '0'},
        {label: "红人广告主", value: '1'}
      ],
      invoiceCompanyList: [ //开票单位
        {label: "全部开票单位", value: ''},
        {label: "上海缙嘉", value: '0'},
        {label: "上海缙添", value: '1'}
      ],
      // 广告类型
      ads_typeList: [
        {
          name: "广告",
          value: "ads"
        },
        {
          name: "策划服务",
          value: "service"
        }
      ],
       company_list: [
        // 帐户类型
        {
          name: "个人",
          value: "0"
        },
        {
          name: "企业",
          value: "1"
        }
      ],
      expressageRules: {
        express_type: [
          { required: true, message: "请输入配送方式", trigger: "blur" }
        ],
        express_company_name: [
          { required: true, message: "请输入快递名称", trigger: "blur" }
        ],
        express_order_no: [
          { required: true, message: "请输入快递单号", trigger: "blur" }
        ]
      },
      expressageRuleForm: {
        id: "",
        express_type: "",
        express_company_name: "",
        express_order_no: ""
      },
      expressageType: "edit",
      regularInvoiceFormData: {},
      regularInvoiceRules: {
        head_name: [
          { required: true, message: "请输入发票抬头", trigger: "blur" }
        ],
        duty_paragraph: [
          { required: true, message: "请输入纳税人识别号", trigger: "blur" }
        ],
        image_url: [
          {
            required: true,
            message: "请上传客户申请开票截图",
            trigger: "change"
          }
        ],
        receiver_name: [
          { required: true, message: "请输入收件人姓名", trigger: "blur" }
        ],
        receiver_address: [
          { required: true, message: "请输入收件人地址", trigger: "blur" }
        ],
        receiver_mobile: [
          { required: true, message: "请输入收件人电话", trigger: "blur" }
        ]
      },
      canApply: true,
      cdnUrl:process.env.BASE_CDN_API,
      dateStatusList: [
        {
          label: "申请时间",
          value: "00"
        },
        {
          label: "开票时间",
          value: "01"
        }
      ], // 选择互斥日期
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  filters: {
    parseInvoiceStatus(val) {
      switch(val){
        case "01":
          return "待开票"
          break;
        case "02":
          return "已开票"
          break;
        case "03":
          return "已取票"
          break;
        case "04":
          return "已完成"
          break;
        case "08":
          return "已驳回"
          break;
        case "09":
          return "已红冲"
          break;
      }
    },
    initInvoiceCompany(val) {
      switch(val) {
        case "0":
          return "上海缙嘉"
          break;
        case "1":
          return "上海缙添"
          break;
      }
    },
    initInvoiceForm(val) {
      switch(val) {
        case "0":
          return "订单"
          break;
        case "1":
          return "红人广告主"
          break;
      }
    }
  },
  methods: {
    // 申请时间与开票时间互斥
    handleSwitch(){
      this.listQuery.datetime_from = "";
      this.listQuery.datetime_to = "";
      this.listQuery.open_time_from = "";
      this.listQuery.open_time_to = "";
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      invoiceManagement.GetPaperInvoiceToCustomer(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: "platform_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platform_id_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
       // 广告类型
      GetBaseDataByCodetype({ codetype: "ads_type" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.ads_typeList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == "open_time") {
        if (row.open_time === "0001-01-01T00:00:00") {
          return "";
        } else {
          return parseTime(row.open_time, '{y}-{m}-{d}');
        }
      }
      if(column.property == "create_time") return parseTime(row.create_time, '{y}-{m}-{d}');
      if(column.property == 'reject_time') return parseTime(row.reject_time, '{y}-{m}-{d}');
    },
    amountFormat,
    changeInvoiceImage(i) {
      this.invoiceFormData.image_url = i;
    },
    changeRegularImage(i) {
      this.regularInvoiceFormData.image_url = i;
    },
    handleExport() {
      // 导出
      invoiceManagement.GetPaperInvoiceToCustomer({ ...this.listQuery, export_excel: 1 }).then(
        response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    downLoadinvoice(id) { // 下载开票内容
      invoiceManagement.GetPaperInvoiceToCustomer({ id: id, export_excel: 2 }).then(
        response => {
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    handleExpBtn(row) { // 催票
      this.$confirm("确定催票?", "提示", {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        invoiceManagement.RushInvoice({id: row.id}).then(res => {
          if (res.data.res_status_code == 0) {
            this.getList();
            this.$message({
              type: "success",
              message: "催票成功"
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {})
    },
    handleDelBtn(row) { // 删除
      this.$confirm('确定删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        invoiceManagement.DeleteInvoice({id: row.id}).then(res => {
          if (res.data.res_status_code == 0) {
            this.getList();
            this.$message({
              type: "success",
              message: "删除成功"
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {})
    },
    handleSendBtn(row) { // 寄发票
      this.dialogVisibleExpressage = true;
      this.expressageType = "add";
      this.expressageRuleForm = {
        id: row.id,
        express_type: "",
        express_company_name: "",
        express_order_no: ""
      }
      this.$nextTick(() => {
        this.$refs['expressage-ruleForm'].resetFields();
      })
    },
    handleSendSubmit() { // 确定寄发票
      this.$refs["expressage-ruleForm"].validate(valid => {
        if(valid) {
          if(this.expressageType === 'edit') {
            invoiceManagement.EditMailInvoice(this.expressageRuleForm).then(res => {
              if (res.data.res_status_code == 0) {
                this.dialogVisibleExpressage = false;
                this.getList();
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            })
          }else {
            invoiceManagement.MailInvoice(this.expressageRuleForm).then(res => {
              if (res.data.res_status_code == 0) {
                this.dialogVisibleExpressage = false;
                this.getList();
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            })
          }
        }else {
          return false
        }
      })
    },
    handleEditExpressageBtn(row) { // 编辑寄发票信息
      this.dialogVisibleExpressage = true;
      this.expressageType = "edit";
      this.$nextTick(() => {
        this.$refs['expressage-ruleForm'].resetFields();
        this.expressageRuleForm.id = row.id;
        this.expressageRuleForm.express_company_name = row.express_company_name;
        this.expressageRuleForm.express_order_no = row.express_order_no;
        this.expressageRuleForm.express_type = row.express_type;
      })
    },
    handleEditBtn() {
      this.dialogVisibleInvoice = true;
      this.regularInvoiceFormData = this.activeTableRow;
      this.regularInvoiceFormData.contract_amount = this.activeTableRow.trade_amount;
      this.regularInvoiceFormData.head_type =  this.activeTableRow.head_type.toString();
      this.$nextTick(() => {
        this.$refs["regularInvoiceForm"].clearValidate();
      })
    },
    // 提交发票申请
    submitInvoiceApply() {
      let formdata = {};
      formdata = this.regularInvoiceFormData;
      // 纸质发票
      this.$refs['regularInvoiceForm'].validate(valid => {
        if (valid) {
          this.canApply = false;
          invoiceManagement.EditInvoice(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogVisibleInvoice = false;
              this.canApply = true;
              this.$message({
                type: "success",
                message:
                  "发票已申请，若需要修改/删除开票信息，请至发票管理内操作"
              });
              this.getList();
            } else {
              this.canApply = true;
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    }
  }
};
</script>

<style scoped>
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
.dateClass >>> .el-input__inner {
  vertical-align: middle;
  line-height: 28px;
}
</style>
