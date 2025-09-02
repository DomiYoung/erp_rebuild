<template>
  <div class="app-container">
    <split-pane
      :style="{ height: height }"
      :default-percent="70"
      split="horizontal"
    >
      <template slot="paneL">
        <div class="filter-container">
          <el-input
            v-trim
            v-model="listQuery.goods_no"
            placeholder="商品编码"
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.warehouse_no"
            clearable
            filterable
            multiple
            placeholder="选择仓库"
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in warehouselist"
              :key="item.warehouse_no"
              :label="item.warehouse_name"
              :value="item.warehouse_no"
            />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.trade_no"
            placeholder="订单号"
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.src_tid"
            placeholder="原始订单号"
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.goods_count_from"
            placeholder="单sku数量>="
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.goods_count_to"
            placeholder="单sku数量<="
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.id_no"
            placeholder="身份证号"
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.receiver_mobile"
            placeholder="收件人手机号"
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.buyer_nick"
            placeholder="网名"
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.trade_status"
            clearable
            filterable
            placeholder="选择订单状态"
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in trade_status"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-date-picker
            v-model="listQuery.trade_time_from"
            type="datetime"
            placeholder="下单时间起"
            value-format="yyyy-MM-dd HH:mm:ss"
            class="filter-item"
            style="width: 200px"
          />
          <el-date-picker
            v-model="listQuery.trade_time_to"
            type="datetime"
            placeholder="下单时间止"
            value-format="yyyy-MM-dd HH:mm:ss"
            class="filter-item"
            style="width: 200px"
          />
          <el-date-picker
            v-model="listQuery.pay_time_from"
            type="datetime"
            placeholder="支付时间起"
            value-format="yyyy-MM-dd HH:mm:ss"
            class="filter-item"
            style="width: 200px"
          />
          <el-date-picker
            v-model="listQuery.pay_time_to"
            type="datetime"
            placeholder="支付时间止"
            value-format="yyyy-MM-dd HH:mm:ss"
            class="filter-item"
            style="width: 200px"
          />
          <el-date-picker
            v-model="listQuery.consign_time_from"
            type="datetime"
            placeholder="发货时间起"
            value-format="yyyy-MM-dd HH:mm:ss"
            class="filter-item"
            style="width: 200px"
          />
          <el-date-picker
            v-model="listQuery.consign_time_to"
            type="datetime"
            placeholder="发货时间止"
            value-format="yyyy-MM-dd HH:mm:ss"
            class="filter-item"
            style="width: 200px"
          />
          <el-input
            v-trim
            v-if="
              !(
                checkPermissionByMeta(
                  'table_hidden',
                  this.$route.meta.page_functions
                ) == '-1'
              )
            "
            v-model="listQuery.proxy_price_percentage"
            placeholder="代发价高于"
            clearable
            filterable
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.flag_name"
            clearable
            filterable
            placeholder="选择标记"
            style="width: 200px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in flagList"
              :key="item.value"
              :label="item.value"
              :value="item.value"
            />
          </el-select>
          <el-button
            v-waves
            type="primary"
            class="filter-item primary-btn hasIcon-btn"
            icon="el-icon-search"
            @click="handleFilter"
          />
          <el-button v-waves :loading="uploadLoading" class="filter-item primary-btn hasIcon-btn" 
          type="primary" round icon="el-icon-upload2" @click="handleUpload">批量申请</el-button>
          <el-button
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            round
            type="primary"
            :loading="applyInvoiceLoading"
            icon="el-icon-circle-plus-outline"
            @click="handleApplyInvoice"
          >
            申请发票
            <el-tooltip
              class="item"
              content="输入发票抬头等信息可直接开票"
              placement="top"
            >
              <span class="el-icon-info"></span>
            </el-tooltip>
          </el-button>
        </div>
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="tableKey"
          :data="list"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%"
          height="70%"
          class="tablestyle2"
          header-cell-class-name="headerstyle2"
          @sort-change="sortChange"
          @selection-change="handleSelectionChange"
          @row-contextmenu="openMenu"
          @row-click="openMenu"
        >
          <el-table-column type="selection" width="50" />
          <el-table-column
            :show-overflow-tooltip="true"
            label="订单编号"
            width="120"
            sortable="custom"
            prop="trade_no"
            align="left"
          >
            <template slot-scope="scope">
              <span
                style="text-decoration: underline; cursor: pointer"
                @click="handleDetail(scope.row)"
                >{{ scope.row.trade_no }}</span
              >
            </template>
          </el-table-column>
          <el-table-column
            label="开票状态/下载"
            prop="customer_invoice_status"
            align="center"
            width="150"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="
                  scope.row.customer_invoice_status == '09' ||
                  scope.row.customer_invoice_status == '07'
                "
                type="danger"
                >{{
                   parseInvoiceStatus(scope.row.customer_invoice_status)
                }}</el-tag
              >
              <el-tag v-else type="primary">{{
                  parseInvoiceStatus(scope.row.customer_invoice_status)
              }}</el-tag>
              <span v-if="scope.row.customer_invoice_id != 0">|</span>
              <a
                v-if="scope.row.customer_invoice_id != 0"
                href="javascript:void(0)"
                style="color: #4d939f; text-decoration: underline"
                @click="downLoadinvoice(scope.row.customer_invoice_id)"
                >开票明细下载</a
              >
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="发票类型"
            width="110"
            prop="invoice_type_name"
            align="center"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            label="订单状态"
            width="90"
            sortable="custom"
            prop="trade_status"
            align="center"
          >
            <template slot-scope="scope">
              <template>
                <el-tag :type="tradeStatusTag(scope.row).type">{{
                  tradeStatusTag(scope.row).text
                }}</el-tag>
              </template>
            </template></el-table-column
          >
          <el-table-column
            v-if="
              !(
                checkPermissionByMeta(
                  'table_hidden',
                  this.$route.meta.page_functions
                ) == '-1'
              )
            "
            :formatter="parseTime"
            label="发货状态"
            width="90"
            sortable="custom"
            prop="consign_status"
            align="center"
          />
          <el-table-column
            v-if="
              !(
                checkPermissionByMeta(
                  'table_hidden',
                  this.$route.meta.page_functions
                ) == '-1'
              )
            "
            :formatter="parseTime"
            label="订单类别"
            width="90"
            sortable="custom"
            prop="trade_type"
            align="center"
          />
          <el-table-column
            label="退款状态"
            width="90"
            sortable="custom"
            prop="refund_status"
            align="center"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.refund_status == '0'" type="info"
                >无退款</el-tag
              >
              <el-tag v-if="scope.row.refund_status == '1'" type="primary"
                >申请退款</el-tag
              >
              <el-tag v-if="scope.row.refund_status == '2'" type="primary"
                >部分退款</el-tag
              >
              <el-tag v-if="scope.row.refund_status == '3'" type="success"
                >全部退款</el-tag
              >
            </template>
          </el-table-column>
          <el-table-column
            v-if="
              !(
                checkPermissionByMeta(
                  'table_hidden',
                  this.$route.meta.page_functions
                ) == '-1'
              )
            "
            :show-overflow-tooltip="true"
            label="仓库名称"
            width="90"
            sortable="custom"
            prop="warehouse_name"
            align="left"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.warehouse_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            v-if="
              !(
                checkPermissionByMeta(
                  'table_hidden',
                  this.$route.meta.page_functions
                ) == '-1'
              )
            "
            :show-overflow-tooltip="true"
            label="原始单号"
            width="140"
            sortable="custom"
            prop="src_tids"
            align="center"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.src_tids }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :formatter="parseTime"
            label="下单时间"
            width="125"
            sortable="custom"
            prop="trade_time"
            align="center"
          />
          <el-table-column
            :formatter="parseTime"
            label="付款时间"
            width="125"
            sortable="custom"
            prop="pay_time"
            align="center"
          />
          <el-table-column
            :show-overflow-tooltip="true"
            label="用户网名"
            width="90"
            sortable="custom"
            prop="buyer_nick"
            align="left"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.buyer_nick }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="收件人"
            width="90"
            sortable="custom"
            prop="receiver_name"
            align="left"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="手机"
            width="90"
            sortable="custom"
            prop="receiver_mobile"
            align="left"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_mobile }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="省市区"
            width="90"
            sortable="custom"
            prop="receiver_area"
            align="left"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_area }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="地址"
            width="90"
            sortable="custom"
            prop="receiver_address"
            align="left"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_address }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="物流公司"
            width="90"
            sortable="custom"
            align="left"
            prop="logistics_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.logistics_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="物流单号"
            width="90"
            sortable="custom"
            prop="logistics_no"
            align="left"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.logistics_no }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="邮资"
            width="80"
            sortable="custom"
            prop="post_cost"
            align="right"
          >
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.post_cost) }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="应收金额"
            width="90"
            sortable="custom"
            prop="receivable"
            align="right"
          >
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.receivable) }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="已付金额"
            width="90"
            sortable="custom"
            prop="paid"
            align="right"
          >
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.paid) }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination
          v-show="total > 0"
          :total="total"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          @pagination="getList"
        />
      </template>
      <template slot="paneR">
        <div style="background: white">
          <div
            v-if="formdata.trade_no"
            class="flex_start_center fz-s"
            style="margin: 10px 0 0 0"
          >
            <p class="mg_0_10">
              <span class="bold">订单编号：</span>
              <span>{{ formdata.trade_no }}</span>
            </p>
            <p class="mg_0_10">
              <span class="bold">原始单号：</span>
              <span>{{ formdata.src_tids }}</span>
            </p>
            <p class="mg_0_10">
              <span class="bold">网名：</span>
              <span>{{ formdata.buyer_nick }}</span>
            </p>
            <p class="mg_0_10">
              <span class="bold">收货人：</span>
              <span>{{ formdata.receiver_name }}</span>
            </p>
            <p class="mg_0_10">
              <span class="bold">地址：</span>
              <span
                >{{ formdata.receiver_area
                }}{{ formdata.receiver_address }}</span
              >
            </p>
            <p class="mg_0_10">
              <span class="bold">物流信息：</span>
              <span
                >{{ formdata.logistics_name }}{{ formdata.logistics_no }}</span
              >
            </p>
          </div>
          <el-tabs style="margin: 10px 0 0 0">
            <el-tab-pane label="订单详情">
              <WdtOrderGoods :detaildata="formdata" />
            </el-tab-pane>
          </el-tabs>
        </div>
      </template>
    </split-pane>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      title="查看订单"
      width="85%"
    >
      <el-table
        v-loading="listLoading1"
        ref="table"
        :key="tableKey"
        :data="detaillist"
        :height="500"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%"
        class="tablestyle2"
        header-cell-class-name="headerstyle2"
        @sort-change="sortChange1"
      >
        <el-table-column
          label="平台ID"
          sortable="custom"
          prop="platform_id"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.platform_id }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="姓名"
          sortable="custom"
          prop="name"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="身份证号码"
          sortable="custom"
          prop="customer_id"
          align="center"
        >
          <template slot-scope="scope">
            <span v-if="checkPermission(['admin'])">{{
              scope.row.customer_id
            }}</span>
            <span v-else>{{ formatterID(scope.row) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="手机号"
          sortable="custom"
          prop="mobile_no"
          align="center"
        >
          <template slot-scope="scope">
            <span v-if="checkPermission(['admin'])">{{
              scope.row.mobile_no
            }}</span>
            <span v-else>{{ formatterPhone(scope.row) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="验证状态"
          sortable="custom"
          prop="status"
          align="center"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status == 'N'" type="primary"
              >待验证</el-tag
            >
            <el-tag v-if="scope.row.status == 'T'" type="success "
              >验证通过</el-tag
            >
            <el-tag v-if="scope.row.status == 'F'" type="danger"
              >验证失败</el-tag
            >
            <el-tag v-if="scope.row.status == 'D'" type="info">已删除</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          :formatter="parseTime"
          label="导入日期"
          sortable="custom"
          prop="add_date"
          align="center"
        />
        <el-table-column
          label="来源"
          sortable="custom"
          prop="add_by"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.add_by }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="备注"
          sortable="custom"
          prop="memo"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.memo }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="年使用次数"
          sortable="custom"
          prop="yearly_payment"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.yearly_payment }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="关联是否有效"
          sortable="custom"
          prop="valid_flag"
          align="center"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.valid_flag == 1" type="success "
              >有效</el-tag
            >
            <el-tag v-if="scope.row.valid_flag == 0" type="info">无效</el-tag>
            <el-tag v-if="scope.row.valid_flag == 2" type="danger"
              >身份证绑定超过五个手机</el-tag
            >
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total1 > 0"
        :total="total1"
        :page.sync="listQuery1.page_no"
        :limit.sync="listQuery1.page_size"
        @pagination="getDetailList"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
      </div>
    </el-dialog>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="
            activeTableRow.customer_invoice_status === '-1' &&
            checkPermissionByMeta(
              'cancelOfflineInvoice',
              this.$route.meta.page_functions
            ) == '9'
          "
          size="mini"
          icon="el-icon-edit"
          @click.native="handleCancelOfflineInvoice(activeTableRow)"
        >
          <span>取消线下开票</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleAddInvoice(activeTableRow)"
        >
          <span>申请发票</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleAddRedWashOut(activeTableRow)"
        >
          <span>申请发票红冲</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="
            checkPermissionByMeta(
              'offlineInvoicing',
              this.$route.meta.page_functions
            ) == '9'
          "
          size="mini"
          icon="el-icon-edit"
          @click.native="offlineInvoicing(activeTableRow)"
        >
          <span>申请线下开票</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 开票信息 -->
    <el-dialog
      :visible.sync="dialogVisibleInvoice"
      :append-to-body="true"
      title="申请开票"
      width="700px"
    >
      <el-alert
        title="注：请仔细核对发票信息的准确性，以免发票红冲！"
        style="margin: 0 0 20px 0"
        type="warning"
        show-icon
      />
      <el-tabs v-model="activeName" type="card">
        <el-tab-pane label="普通发票" name="electron">
          <el-form
            v-if="activeName === 'electron'"
            ref="elecInvoiceForm"
            :model="elecInvoiceFormData"
            :rules="elecInvoiceRules"
            label-position="right"
            label-width="100px"
          >
            <el-form-item label="发票类型" prop="invoice_type">
              <el-select
                v-model="elecInvoiceFormData.invoice_type"
                filterable
                placeholder="请选择"
                style="width: 100%"
                @change="changeHeadType"
              >
                <el-option
                  v-for="item in invoice_type_list1"
                  :key="item.invoice_type"
                  :label="item.invoice_type_name"
                  :value="item.invoice_type"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="抬头类型" prop="head_type">
              <el-select
                v-model="elecInvoiceFormData.head_type"
                filterable
                placeholder="请选择"
                style="width: 100%"
                @change="changeHeadType"
              >
                <el-option
                  v-for="item in company_list"
                  :key="item.name"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="发票抬头" prop="head_name">
              <el-input
                v-trim
                v-model="elecInvoiceFormData.head_name"
                placeholder="请输入发票抬头"
                clearable
              />
            </el-form-item>
            <el-form-item
              v-if="elecInvoiceFormData.head_type == '1'"
              label="税号"
              prop="duty_paragraph"
            >
              <el-input
                v-trim
                v-model="elecInvoiceFormData.duty_paragraph"
                placeholder="请输入纳税人识别号"
                clearable
              />
            </el-form-item>
            <el-form-item label="邮箱" prop="mailbox">
              <el-input
                v-trim
                v-model="elecInvoiceFormData.mailbox"
                placeholder="请输入接收电子发票的邮箱"
                clearable
              />
            </el-form-item>
            <el-form-item
              v-if="elecInvoiceFormData.head_type == '1'"
              label="开户银行"
              prop="deposit_bank"
            >
              <el-input
                v-trim
                v-model="elecInvoiceFormData.deposit_bank"
                placeholder="请输入开户银行"
                clearable
              />
            </el-form-item>
            <el-form-item
              v-if="elecInvoiceFormData.head_type == '1'"
              label="银行帐号"
              prop="bank_account"
            >
              <el-input
                v-trim
                v-model="elecInvoiceFormData.bank_account"
                placeholder="请输入银行帐号"
                clearable
              />
            </el-form-item>
            <el-form-item
              v-if="elecInvoiceFormData.head_type == '1'"
              label="企业地址"
              prop="company_address"
            >
              <el-input
                v-trim
                v-model="elecInvoiceFormData.company_address"
                placeholder="请输入企业地址"
                clearable
              />
            </el-form-item>
            <el-form-item
              v-if="elecInvoiceFormData.head_type == '1'"
              label="企业电话"
              prop="company_phone"
            >
              <el-input
                v-trim
                v-model="elecInvoiceFormData.company_phone"
                placeholder="请输入企业电话"
                clearable
              />
            </el-form-item>
            <el-form-item label="上传截图" prop="image_url">
              <UploadFile
                :files="elecInvoiceFormData.image_url"
                :accepted-files="'.jpg,.gif,.png'"
                :max-files="100"
                :is-allow="true"
                :disabled="true"
                @changeFile="changeImage"
              />
              <div style="color: red" >
                请上传客户申请开票截图，便于财务验证开票信息
              </div>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input
                v-trim
                :rows="4"
                v-model="elecInvoiceFormData.remark"
                type="textarea"
                placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="增值税专用发票" name="paper">
          <el-form
            v-if="activeName === 'paper'"
            ref="paperInvoiceForm"
            :model="paperInvoiceFormData"
            :rules="paperInvoiceRules"
            label-position="right"
            label-width="100px"
          >
            <el-form-item label="发票类型" prop="invoice_type">
              <el-select
                v-model="paperInvoiceFormData.invoice_type"
                filterable
                placeholder="请选择"
                style="width: 100%"
                @change="changeHeadType"
              >
                <el-option
                  v-for="item in invoice_type_list2"
                  :key="item.invoice_type"
                  :label="item.invoice_type_name"
                  :value="item.invoice_type"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="发票抬头" prop="head_name">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.head_name"
                placeholder="请输入发票抬头"
                clearable
              />
            </el-form-item>
            <el-form-item label="税号" prop="duty_paragraph">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.duty_paragraph"
                placeholder="请输入纳税人识别号"
                clearable
              />
            </el-form-item>
            <el-form-item label="开户银行" prop="deposit_bank">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.deposit_bank"
                placeholder="请输入开户银行"
                clearable
              />
            </el-form-item>
            <el-form-item label="银行帐号" prop="bank_account">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.bank_account"
                placeholder="请输入银行帐号"
                clearable
              />
            </el-form-item>
            <el-form-item label="企业地址" prop="company_address">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.company_address"
                placeholder="请输入企业地址"
                clearable
              />
            </el-form-item>
            <el-form-item label="企业电话" prop="company_phone">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.company_phone"
                placeholder="请输入企业电话"
                clearable
              />
            </el-form-item>
            <el-form-item
              label="上传截图"
              prop="image_url"
              :show-message="false"
            >
              <UploadFile
                :files="paperInvoiceFormData.image_url"
                :accepted-files="'.jpg,.gif,.png'"
                :max-files="100"
                :is-allow="true"
                :disabled="true"
                @changeFile="changePaperImage"
              />
              <div style="color: red" v-if="!paperInvoiceFormData.image_url">
                <!-- 请上传客户申请开票截图，便于财务验证开票信息 -->
                请上传客户一般纳税人证明截图
              </div>
            </el-form-item>
            <el-form-item label="收件人姓名" prop="receiver_name">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.receiver_name"
                placeholder="请输入收件人姓名"
                clearable
              />
            </el-form-item>
            <el-form-item label="邮箱" prop="mailbox">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.mailbox"
                placeholder="请输入收件人用于接收发票的邮箱"
                clearable
              />
            </el-form-item>
            <el-form-item label="收件人电话" prop="receiver_mobile">
              <el-input
                v-trim
                v-model="paperInvoiceFormData.receiver_mobile"
                placeholder="请输入收件人电话"
                clearable
              />
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input
                v-trim
                :rows="4"
                v-model="paperInvoiceFormData.remark"
                type="textarea"
                placeholder="请输入备注(备注将显示于发票页面上，字数限制100，请酌情填写)"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoice = false">取消</el-button>
        <el-button
          :disabled="!canApply"
          type="primary"
          :loading="applyLoading"
          @click="submitInvoiceApply()"
          >申请开票</el-button
        >
      </div>
    </el-dialog>
    <!-- 申请发票红冲 -->
    <el-dialog
      :visible.sync="dialogVisibleRedWashOut"
      :append-to-body="true"
      :title="titleDialog"
      width="600px"
    >
      <el-alert
        :title="alertTitle"
        style="margin: 0 0 20px 0"
        type="warning"
        show-icon
      />
      <el-form
        ref="redWashOutForm"
        :model="redWashOutFormData"
        :rules="redWashOutRules"
        label-position="right"
        label-width="120px"
      >
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="蓝票号码">
              <el-tooltip :content="activeTableRow.invoice_no" placement="top">
              <el-input
                v-model="activeTableRow.invoice_no"
                placeholder="请输入蓝票号码"
                clearable
                disabled
              />
              </el-tooltip>
            </el-form-item>
          </el-col>
          <el-col :span="12">
          <el-form-item label="蓝票日期">
            <el-tooltip :content="activeTableRow.open_time" placement="top">
            <el-input
              v-model="activeTableRow.open_time"
              placeholder="请输入蓝票日期"
              clearable
              disabled
            />
            </el-tooltip>
          </el-form-item>
        </el-col>
        </el-row>

        <el-form-item label="红冲原因" prop="red_rush_remark">
          <el-select
            v-model="redWashOutFormData.red_rush_remark"
            clearable
            placeholder="请选择红冲原因"
            filterable
            style="width: 100%"
          >
            <el-option
              v-for="item in baseInfo.invoice_red_rush_reason"
              :key="item.value"
              :label="item.name"
              :value="item.value + ''"
            />
          </el-select>
        </el-form-item>
        <!-- 专票操作框 -->
        <template v-if="activeTableRow.ticket_type === '2'">
          <el-form-item label="是否抵扣" prop="is_deduction">
            <el-select
              v-model="redWashOutFormData.is_deduction"
              clearable
              placeholder="请选择是否抵扣"
              filterable
              style="width: 100%"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="红字信息单号" prop="red_apply_no" :rules="redWashOutFormData.is_deduction ?redWashOutRules.red_apply_no : [{required:false}]">
            <el-input
              v-trim
              v-model="redWashOutFormData.red_apply_no"
              placeholder="请输入红字信息单号"
              clearable
              filterable
            />
          </el-form-item>
          <el-form-item label="红字通知单" prop="red_application_form_url" :rules="redWashOutFormData.is_deduction ?redWashOutRules.red_application_form_url : [{required:false}]">
            <UploadFile
              :files="redWashOutFormData.red_application_form_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="100"
              :is-allow="true"
              :disabled="true"
              @changeFile="changeFileHandle"
            />
          </el-form-item>
        </template>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRedWashOut = false">取消</el-button>
        <el-button type="primary" :loading="redWashOutLoading" @click="submitRedWashOutApply()"
          >申请发票红冲</el-button
        >
      </div>
    </el-dialog>
    <!-- 申请线下开票 -->
    <el-dialog
      :visible.sync="OfflineDialogVisible"
      :append-to-body="true"
      title="申请线下开票"
      width="700px"
    >
      <span>注意：该功能为系统打标，打标后请按照原业务流程发送邮件开票。</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="OfflineDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleAddOfflineInvoice" :loading="addOfflineInvoiceLoading"
          >确 定</el-button
        >
      </span>
    </el-dialog>
    <!-- 申请线下开票（已申请） -->
    <el-dialog
      :visible.sync="newOfflineDialogVisible"
      :append-to-body="true"
      title="申请线下开票"
      width="700px"
    >
      <span>该订单已申请线上开票，请先申请发票红冲</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="newOfflineDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="newOfflineDialogVisible = false" 
          >确 定</el-button
        >
      </span>
    </el-dialog>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
    <UploadTemplate ref="uploadTemplate" :max-files="1" 
    template-code="taobao_c_invoice_list" @submitFile="submitFile" />
  </div>
</template>
<script>
import {
  GetOrderListBySearchCondition,
  IndicateTradeDeclareIdNo,
  GetCrmInfoByTrade,
  ReMatchIdWithTradeByTradeNo,
} from "@/api/order";

import {
  TempGetWarehouseList,
  GetShopByUser,
  GetBaseDataByCodetype,
} from "@/api/common";

import {
  AddInvoiceToCustomer,
  RedPushInvoiceByArtificial,
  CheckTradeStatus,
  CheckCanRedRush,
  GetElectronInvoiceToCustomer,
  AddOfflineInvoice,
  CancelOfflineInvoice,
  GetInvocieTickets,
  ApplyInvocieList
} from "@/api/invoiceManagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import splitPane from "vue-splitpane";
import checkPermission from "@/utils/permission"; // 权限判断函数
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import MultipleCheckBox from "@/components/MultipleCheckBox";
import WdtOrderGoods from "./components/WdtOrderGoods";
import UploadFile from "@/components/UploadFile";
import Contextmenu from "@/components/Contextmenu";
import { GetBaseDataInt,GetBaseData } from "@/api/common";
import Approvedepartment from '@/components/Approvedepartment'
import UploadTemplate from '@/components/UploadTemplate'

export default {
  name: "WdtOrderList",
  components: {
    Pagination,
    WdtOrderGoods,
    splitPane,
    MultipleCheckBox,
    UploadFile,
    Contextmenu,
    Approvedepartment,
    UploadTemplate
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    var GetLength = (str) => {
      return str.replace(/[\u0391-\uFFE5]/g, "aa").length; // 先把中文替换成两个字节的英文，在计算长度
    };
    var validateEmail = (rule, value, callback) => {
      const reg =
        /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/g;
      if (value === "") {
        callback("请输入邮箱号");
      }
      if (!reg.test(value)) {
        callback(new Error("邮箱格式不正确，请修改"));
      } else {
        callback();
      }
    };
    return {
      OfflineDialogVisible: false,
      addOfflineInvoiceLoading:false,
      newOfflineLoading:false,
      newOfflineDialogVisible:false,
      tableKey: 0,
      total: 0,
      total1: 0,
      listLoading: false, // 加载loading
      listLoading1: false,
      applyLoading:false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        trade_time_from: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d} {h}:{i}:{s}"
        ),
      }, // 搜索条件
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      },
      list: [],

      detaillist: [],
      warehouselist: [],
      flagList: [],
      formdata: {},
      formdata1: {},
      consign_status: [
        { value: "1", label: "验货" },
        { value: "2", label: "称重" },
        { value: "4", label: "出库" },
        { value: "8", label: "物流同步" },
        { value: "16", label: "分拣" },
      ],
      trade_type: [
        { value: "1", label: "网店销售" },
        { value: "2", label: "线下零售" },
        { value: "3", label: "售后换货" },
        { value: "4", label: "批发业务" },
        { value: "5", label: "保修换新" },
        { value: "6", label: "保修完成" },
        { value: "7", label: "批发业务" },
        { value: "101", label: "自定义类型1" },
        { value: "102", label: "自定义类型2" },
        { value: "103", label: "自定义类型3" },
        { value: "104", label: "自定义类型4" },
        { value: "105", label: "自定义类型5" },
        { value: "106", label: "自定义类型6" },
      ],
      refund_status: [
        { value: "0", label: "无退款" },
        { value: "1", label: "申请退款" },
        { value: "2", label: "部分退款" },
        { value: "3", label: "全部退款" },
      ],
      trade_status: [
        { value: "5", label: "已取消" },
        { value: "10", label: "待付款" },
        { value: "30", label: "待客审" },
        { value: "35", label: "待财审" },
        { value: "55", label: "已审核" },
        { value: "95", label: "已发货" },
        { value: "100", label: "已签收" },
        { value: "105", label: "部分打款" },
        { value: "110", label: "已完成" },
      ],
      visible: false,
      tableindex: 0,
      dialogTableVisible: false,
      dialogVisibleInvoice: false,
      dialogVisibleRedWashOut: false,
      applyInvoiceLoading:false,
      dialogVisibleMsg: false,
      multipleSelection: [],
      company_list: [
        // 帐户类型
        {
          name: "个人",
          value: "0",
        },
        {
          name: "企业",
          value: "1",
        },
      ],
      invoice_type_list1: [],
      invoice_type_list2: [],
      activeName: "electron", // 发票类型 0普通发票（电子） 1增值税专用发票（纸质）
      elecInvoiceFormData: {
        head_type: "0",
        image_url: "",
      },
      elecInvoiceRules: {
        invoice_type: [
          { required: true, message: "请选择发票类型", trigger: "change" },
        ],
        head_name: [
          { required: true, message: "请输入发票抬头", trigger: "blur" },
          // { validator: checkHeadName, trigger: 'blur' }
        ],
        duty_paragraph: [
          { required: true, message: "请输入纳税人识别号", trigger: "blur" },
        ],
        mailbox: [
          { required: true, message: "邮箱不能为空", trigger: "change" },
          { required: true, validator: validateEmail, trigger: "blur" },
        ],
        image_url: [
          {
            required: true,
            message: "请上传客户申请开票截图",
            trigger: "change",
          },
        ],
      },
      paperInvoiceFormData: { image_url: "" },
      paperInvoiceRules: {
        invoice_type: [
          { required: true, message: "请选择发票类型", trigger: "change" },
        ],
        head_name: [
          { required: true, message: "请输入发票抬头", trigger: "blur" },
        ],
        duty_paragraph: [
          { required: true, message: "请输入纳税人识别号", trigger: "blur" },
        ],
        mailbox: [
          { required: true, message: "邮箱不能为空", trigger: "change" },
          { required: true, validator: validateEmail, trigger: "blur" },
        ],
        image_url: [
          {
            required: true,
            message: "",
            trigger: "change",
          },
        ],
      },
      redWashOutFormData: {},
      redWashOutRules: {
        red_rush_remark: [
          { required: true, message: "请输入红冲原因", trigger: "change" },
        ],
        is_deduction: [
          { required: true, message: "请选择是否抵扣", trigger: "change" },
        ],
        red_apply_no: [
          { required: true, message: "请输入红字信息单号", trigger: "blur" },
        ],
        red_application_form_url: [
          { required: true, message: "请选择红字通知单", trigger: "change" },
        ],
      },
      trade_no: "",
      activeTableRow: {},
      _type: "one",
      isTrandeStatus: false, // 是否可以申请开票flag
      isCanRedRush: false, // 是否可以申请红冲flag
      canApply: true,
      baseInfo: {},
      titleDialog: "",
      alertTitle: "",
      redWashOutLoading:false,
      customerInvoiceStatusList:[],
      department_id:'',
      uploadFormdata: {},
      uploadLoading: false,
    };
  },
  computed: {
    parseInvoiceStatus() {
      return function (val) {
        const list = this.customerInvoiceStatusList && this.customerInvoiceStatusList.find(v => v.value === val)
        return list&&list.name;
      }
    },
  },
  created() {
    // 获取信息
    this.getInfo();
  },
  methods: {
    amountFormat,
    checkPermission,
    checkPermissionByMeta,
    /**
     * @description: 多部门弹框
     * @param {string}data:部门id
     * @return {type}
     */
    DepIdFunc(data) {
      this.department_id = data
      // 当弹框是申请开票的弹框
      if (this.activeName === 'electron' || this.activeName === 'paper') {
        this.submitInvoiceApply()
      }else {
        // 当弹框是发起红冲弹框
        this.submitRedWashOutApply()
      }
    },

    /**
     * @description: 订单状态回显文本
     */
    tradeStatusTag(row) {
      const statusMap = {
        5: { text: "已取消", type: "info" },
        10: { text: "待付款", type: "primary" },
        15: { text: "等未付", type: "primary" },
        16: { text: "延时审核", type: "primary" },
        19: { text: "预订单前处理", type: "primary" },
        20: { text: "前处理", type: "primary" },
        21: { text: "委外前处理", type: "primary" },
        22: { text: "抢单前处理", type: "primary" },
        25: { text: "预订单", type: "primary" },
        27: { text: "待抢单", type: "primary" },
        30: { text: "待客审", type: "primary" },
        35: { text: "待财审", type: "primary" },
        40: { text: "待递交仓库", type: "primary" },
        45: { text: "递交仓库中", type: "primary" },
        50: { text: "已递交仓库", type: "primary" },
        53: { text: "未确认", type: "primary" },
        55: { text: "已审核", type: "primary" },
        95: { text: "已发货", type: "primary" },
        100: { text: "已签收", type: "success" },
        105: { text: "部分打款", type: "primary" },
        110: { text: "已完成", type: "success" },
      };
      return statusMap[row.trade_status] || { text: "", type: "" };
    },
    
    /**
     * @description: 获取列表
     */
    getList() {
      this.listLoading = true;
      var query = Object.assign({}, this.listQuery); // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(",");
      }
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(",");
      }
      GetOrderListBySearchCondition(query).then((response) => {
        if (+response.data.res_status_code === 0) {
          response.data.res_content.data_list.forEach((element) => {
            element.visible = false;
          });
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
            this.$refs.table.doLayout();
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      }).finally(() => {
        this.listLoading = false;
      })
    },

    /**
     * @description: 初始化数据
     */
    getInfo() {
      // 仓库数据源
      TempGetWarehouseList().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.warehouselist = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      // 标记数据源
      GetBaseDataByCodetype({ codetype: "flag_name" }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.flagList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });

      // 下拉 数据源--int类型
      GetBaseDataInt({
        codetypes: "invoice_red_rush_reason,common_bool",
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      // 下拉 数据源--string类型
      GetBaseData({
        codetypes: "customer_invoice_status",
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.customerInvoiceStatusList = response.data.res_content.customer_invoice_status;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      })
    },

    /**
     * @description: 主表排序
     */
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

    /**
     * @description: 明细排序
     */
    sortChange1(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery1.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery1.direction = "asc";
      } else {
        this.listQuery1.direction = "";
      }
      this.listQuery1.order_by = prop;
      this.getDetailList();
    },

    /**
     * @description: 搜索 v
     */
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },

    /**
     * @description: 日期处理
     */
    parseTime(row, column) {
      if (column.property == "trade_time") return parseTime(row.trade_time);
      if (column.property == "pay_time") return parseTime(row.pay_time);
      if (column.property == "consign_status") {
        return this.changeType(row.consign_status);
      }
      if (column.property == "trade_type") {
        return this.changeType1(row.trade_type);
      }
      if (column.property == "add_date") return parseTime(row.add_date);
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "calling_time") return parseTime(row.calling_time);
    },
    
    /**
     * @description: 发货状态
     */
    changeType(i) {
      var name = "";
      this.consign_status.forEach((element) => {
        if (element.value == i) {
          name = element.label;
        }
      });
      return name;
    },

    /**
     * @description: 订单类别
     */
    changeType1(i) {
      var name = "";
      this.trade_type.forEach((element) => {
        if (element.value == i) {
          name = element.label;
        }
      });
      return name;
    },

    /**
     * @description: 订单编号
     */
    handleDetail(item) {
      this.formdata = Object.assign({}, item); // copy obj
    },

    /**
     * @description: 分页
     */
    getDetailList() {
      this.listLoading1 = true;
      GetCrmInfoByTrade(this.listQuery1).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.listLoading1 = false;
          this.detaillist = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 身份证隐私处理
     */
    formatterID(row) {
      if (row.customer_id) {
        return (
          row.customer_id.substr(0, 6) +
          "********" +
          row.customer_id.substr(14, 4)
        );
      }
    },

    /**
     * @description: 手机号隐私处理
     */
    formatterPhone(row) {
      return row.mobile_no.substr(0, 3) + "****" + row.mobile_no.substr(7, 4);
    },
   
    /**
     * @description: 多选
     */
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    /**
     * @description: 发票类型
     */
    changeHeadType() {
      this.$set(this.elecInvoiceFormData, "head_name", "");
      this.$refs["elecInvoiceForm"].clearValidate();
    },

    /**
     * @description: 上传
     */
    changeImage(i) {
      this.elecInvoiceFormData.image_url = i;
    },

    /**
     * @description: 红字通知单
     */
    changeFileHandle(i) {
      this.redWashOutFormData.red_application_form_url = i;
    },

    /**
     * @description: 上传截图
     */
    changePaperImage(i) {
      this.paperInvoiceFormData.image_url = i;
    },

    /**
     * @description: 右键打开菜单
     */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },

    /**
     * @description: 校验是否可以开票
     */
    async handleCheckTradeStatus() {
      let trade_no = "";
      if (this._type === "one") {
        trade_no = this.activeTableRow.trade_no;
      } else {
        trade_no = this.getTradeNos();
      }
      await CheckTradeStatus({ trade_no }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.isTrandeStatus = true;
          this.getInvocieTicketList(trade_no, 1);
          this.getInvocieTicketList(trade_no, 2);
          return true;
        } else {
          this.isTrandeStatus = false;
          const checkTradeStatusmsg = `${response.data.res_message}`;
          this.$alert(
            `<div style="text-algin:center;word-wrap: break-word;">${checkTradeStatusmsg}</div>`,
            "提示",
            {
              customClass: "msgBox",
              dangerouslyUseHTMLString: true,
              showConfirmButton: false,
              showCancelButton: true,
              cancelButtonText: "关闭",
            }
          );
          return false;
        }
      }).finally(() => {
        this.applyInvoiceLoading = false
      })
    },
   
    /**
     * @description: 校验是否红冲
     */
    async handleCheckCanRedRush() {
      let trade_no = "";
      if (this._type === "one") {
        trade_no = this.activeTableRow.trade_no;
      } else {
        trade_no = this.getTradeNos();
      }
      await CheckCanRedRush({ trade_no: trade_no }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const {invoice_no,open_time,ticket_type} = response.data.res_content[0]
          this.activeTableRow.invoice_no = invoice_no
          this.activeTableRow.open_time = open_time && open_time.replace('T',' ' )
          this.activeTableRow.ticket_type = ticket_type
          this.isCanRedRush = true;
          return true;
        } else {
          this.isCanRedRush = false;
          const checkCanRedRushmsg = `${response.data.res_message}`;
          this.$alert(
            `<div style="text-algin:center;word-wrap: break-word;">${checkCanRedRushmsg}</div>`,
            "提示",
            {
              customClass: "msgBox",
              dangerouslyUseHTMLString: true,
              showConfirmButton: false,
              showCancelButton: true,
              cancelButtonText: "关闭",
            }
          );
          return false;
        }
      });
    },

    /**
     * @description: 申请发票
     */
    async handleApplyInvoice() {
      this._type = 'multi'
      this.applyInvoiceLoading = true
      await this.handleCheckTradeStatus()
      if (!this.isTrandeStatus) return
      
      this.dialogVisibleInvoice = true;
      this.activeName = 'electron'
      this.elecInvoiceFormData = {
        head_type: '0',
        image_url: ''
      }
      this.paperInvoiceFormData = { image_url: '' }
      this.$nextTick(() => {
        this.$refs['elecInvoiceForm'].clearValidate()
      })
    },
    
    /**
     * @description: 右键申请发票
     */
    async handleAddInvoice() {
      this._type = "one";
      await this.handleCheckTradeStatus();
      if (!this.isTrandeStatus) return;
      this.dialogVisibleInvoice = true;
      this.activeName = "electron";
      this.elecInvoiceFormData = {
        head_type: "0",
        image_url: "",
      };
      this.paperInvoiceFormData = { image_url: "" };
      this.$nextTick(() => {
        this.$refs["elecInvoiceForm"].clearValidate();
      });
    },

    /**
     * @description: 右键申请发票红冲
     */
    async handleAddRedWashOut(row) {
      this._type = 'one'
      await this.handleCheckCanRedRush()
      if (!this.isCanRedRush) return
      // 处理标题
      this.titleDialog = `申请发票红冲(${
        this.activeTableRow.ticket_type === '1' ? "普票" : "专票"
      })`;
      // 发票红冲（纸质/电子）
      this.alertTitle = `注：${
        this.activeTableRow.ticket_type === '1' ? "普调红冲无" : "专票红冲"
      }需财务审核，请谨慎操作！`;
      this.dialogVisibleRedWashOut = true;
      this.redWashOutFormData = {}
      this.$nextTick(() => {
        this.$refs['redWashOutForm'].clearValidate()
      })
    },

    /**
     * @description: 右键申请线下开票
     */
    offlineInvoicing() {
      if (
        this.activeTableRow.customer_invoice_status == "01" ||
        this.activeTableRow.customer_invoice_status == "04"
      ) {
        this.newOfflineDialogVisible = true;
      } else {
        this.OfflineDialogVisible = true;
      }
    },

    /**
     * @description: 申请线下开票--弹框保存
     */
    handleAddOfflineInvoice() {
      this.addOfflineInvoiceLoading = true
      AddOfflineInvoice({ trade_no: this.activeTableRow.trade_no }).then(
        (response) => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: "success",
              message: "申请成功",
            });
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      ).finally(() => {
        this.OfflineDialogVisible = false;
        this.addOfflineInvoiceLoading = false
      })
    },

    /**
     * @description: 取消线下开票
     */
    handleCancelOfflineInvoice() {
      CancelOfflineInvoice({ trade_no: this.activeTableRow.trade_no }).then(
        (response) => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: "success",
              message: "取消线下开票成功",
            });
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
    },

    /**
     * @description: 处理多选入参 trade_no
     */
    getTradeNos() {
      const trade_nos = [];
      this.multipleSelection.forEach((element) => {
        trade_nos.push(element.trade_no);
      });
      return trade_nos.join(",");
    },

    /**
     * @description: 提交发票申请
     */
    submitInvoiceApply() {
      if (this.activeName === "electron") {
        // 电子发票
        this.$refs["elecInvoiceForm"].validate((valid) => {
          if (valid) {
            if (this._type === "one") {
              this.elecInvoiceFormData.trade_no = this.activeTableRow.trade_no;
            } else {
              this.elecInvoiceFormData.trade_no = this.getTradeNos();
            }
            if (this.department_id) {
              this.elecInvoiceFormData.department_id = this.department_id
            }
            this.canApply = false;
            this.applyLoading = true;
            AddInvoiceToCustomer(this.elecInvoiceFormData).then((response) => {
              if (+response.data.res_status_code === 0) {
                this.canApply = true;
                this.dialogVisibleInvoice = false;
                this.$message({
                  type: "success",
                  message: "电子发票开取中，请耐心等待",
                });
                this.getList();
              } else if (+response.data.res_status_code === 99099) {
              // 找不到上级审批人，调用选择部门组件
                this.$refs.approvedepartment.getDepartmentList()
              }  else {
                this.canApply = true;
                this.$message({
                  type: "error",
                  message: response.data.res_message,
                });
              }
            }).finally(() => {
              this.applyLoading = false
            })
          } else {
            return false;
          }
        });
      } else {
        // 纸质发票
        this.$refs["paperInvoiceForm"].validate((valid) => {
          if (valid) {
            if (this._type === "one") {
              this.paperInvoiceFormData.trade_no = this.activeTableRow.trade_no;
            } else {
              this.paperInvoiceFormData.trade_no = this.getTradeNos();
            }
            if (this.department_id) {
              this.paperInvoiceFormData.department_id = this.department_id
            }
            this.canApply = false;
            this.applyLoading = true;
            AddInvoiceToCustomer(this.paperInvoiceFormData).then((response) => {
              if (+response.data.res_status_code === 0) {
                this.dialogVisibleInvoice = false;
                this.canApply = true;
                this.$message({
                  type: "success",
                  message:
                    "发票已申请，若需要修改/删除开票信息，请至发票管理内操作",
                });
                this.getList();
              }else if (+response.data.res_status_code === 99099) {
              // 找不到上级审批人，调用选择部门组件
                this.$refs.approvedepartment.getDepartmentList()
              } else {
                this.canApply = true;
                this.$message({
                  type: "error",
                  message: response.data.res_message,
                });
              }
            }).finally(() => {
              this.applyLoading = false
            })
          } else {
            return false;
          }
        });
      }
    },

    /**
     * @description: 提交发票红冲
     */
    submitRedWashOutApply() {
      this.$refs["redWashOutForm"].validate((valid) => {
        if (valid) {
          if (this._type === "one") {
            this.redWashOutFormData.trade_no = this.activeTableRow.trade_no;
          } else {
            this.redWashOutFormData.trade_no = this.getTradeNos();
          }
          if (this.department_id) {
              this.redWashOutFormData.department_id = this.department_id
            }
          this.redWashOutFormData.invoice_type = this.activeTableRow.invoice_type || ''
          this.redWashOutLoading = true
          RedPushInvoiceByArtificial(this.redWashOutFormData).then(
            (response) => {
              if (+response.data.res_status_code === 0) {
                this.$message({
                  type: "success",
                  message: "提交成功",
                });
                
              }else if (+response.data.res_status_code === 99099) {
              // 找不到上级审批人，调用选择部门组件
                this.$refs.approvedepartment.getDepartmentList()
              }  else {
                this.$message({
                  type: "error",
                  message: response.data.res_message,
                });
              }
            }
          ).finally(() => {
            this.dialogVisibleRedWashOut = false;
            this.redWashOutLoading = false
          })
        } else {
          return false;
        }
      });
    },

    /**
     * @description: 发票下载
     */
    downLoadinvoice(customer_invoice_id) {
      GetElectronInvoiceToCustomer({
        id: customer_invoice_id,
        export_excel: 2,
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 获取发票类型列表
     */
    getInvocieTicketList(trade_no, type) {
      GetInvocieTickets({ trade_no, type }).then((response) => {
        if (response.data.res_status_code === "0") {
          this.$set(
            this,
            [`invoice_type_list${type}`],
            response.data.res_content
          );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }

      });
    },

    /**
     * @description: 导入
     */
    handleUpload() {
      this.uploadFormdata.file_path = ''
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 导入
     * @param {String} path 文件路径
     */
    submitFile(path) {
      this.uploadFormdata.file_path = path
      this.uploadLoading = true
      ApplyInvocieList(this.uploadFormdata)
        .then(res => {
          this.uploadLoading = false
          const { res_status_code, res_message } = res.data
          if (Number(res_status_code) == 0) {
            if (res_message) {
              this.$message({
                type: 'warning',
                message: res_message
              })
            } else {
              this.getList()
              this.$message({
                type: 'success',
                message: '导入成功'
              })
            }
            this.$refs.uploadTemplate.handleClose()
          } else {
            this.$message({
              type: 'error',
              message: res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    },
  },
};
</script>
<style scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.msgBox {
  background: red;
  width: 80% !important;
  height: auto !important;
}
</style>
