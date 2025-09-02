<template>
  <div class="app-container">
    <split-pane :style="{height:height}" :default-percent="70" split="horizontal">
      <template slot="paneL" style="height:60%">
        <div class="filter-container">
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable multiple placeholder="选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouselist" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-input v-trim v-model="listQuery.trade_no" placeholder="订单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />

          <el-input v-trim v-model="listQuery.goods_count_from" placeholder="单sku数量>=" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_count_to" placeholder="单sku数量<=" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />

          <el-input v-trim v-model="listQuery.receiver_mobile" placeholder="收件人手机号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />

          <el-select v-trim v-model="listQuery.trade_status" clearable filterable placeholder="选择订单状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in trade_status" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-date-picker v-trim v-model="listQuery.trade_time_from" type="datetime" placeholder="下单时间起" value-format="yyyy-MM-dd HH:mm:ss" class="filter-item" style="width: 200px;"/>
          <el-date-picker v-trim v-model="listQuery.trade_time_to" type="datetime" placeholder="下单时间止" value-format="yyyy-MM-dd HH:mm:ss" class="filter-item" style="width: 200px;"/>
          <el-date-picker v-trim v-model="listQuery.pay_time_from" type="datetime" placeholder="支付时间起" value-format="yyyy-MM-dd HH:mm:ss" class="filter-item" style="width: 200px;"/>
          <el-date-picker v-trim v-model="listQuery.pay_time_to" type="datetime" placeholder="支付时间止" value-format="yyyy-MM-dd HH:mm:ss" class="filter-item" style="width: 200px;"/>
          <el-date-picker v-trim v-model="listQuery.consign_time_from" type="datetime" placeholder="发货时间起" value-format="yyyy-MM-dd HH:mm:ss" class="filter-item" style="width: 200px;"/>
          <el-date-picker v-trim v-model="listQuery.consign_time_to" type="datetime" placeholder="发货时间止" value-format="yyyy-MM-dd HH:mm:ss" class="filter-item" style="width: 200px;"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-button v-waves :disabled="multipleSelection.length==0" class="filter-item" type="success" icon="el-icon-circle-plus-outline" @click="handleApplyInvoice">
            申请发票
            <el-tooltip class="item" content="输入发票抬头等信息可直接开票" placement="top">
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
          style="width: 100%;"
          height="70%"
          class="tablestyle"
          header-cell-class-name="headerstyle"
          @sort-change="sortChange"
          @selection-change="handleSelectionChange"
          @row-contextmenu="openMenu"
          @row-click="openMenu">
          <el-table-column type="selection" width="50"/>
          <el-table-column :show-overflow-tooltip="true" label="订单编号" width="120" sortable="custom" prop="trade_no" align="left">
            <template slot-scope="scope">
              <span style="text-decoration: underline;cursor: pointer;" @click="handleDetail(scope.row)">{{ scope.row.trade_no.replace('JY','CY') }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="订单状态" width="100" sortable="custom" prop="trade_status" align="center">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.trade_status=='5'" type="info">已取消</el-tag>
              <el-tag v-if="scope.row.trade_status=='10'" type="primary">待付款</el-tag>
              <el-tag v-if="scope.row.trade_status=='15'" type="primary">等未付</el-tag>
              <el-tag v-if="scope.row.trade_status=='16'" type="primary">延时审核</el-tag>
              <el-tag v-if="scope.row.trade_status=='19'" type="primary">预订单前处理</el-tag>
              <el-tag v-if="scope.row.trade_status=='20'" type="primary">前处理</el-tag>
              <el-tag v-if="scope.row.trade_status=='21'" type="primary">委外前处理</el-tag>
              <el-tag v-if="scope.row.trade_status=='22'" type="primary">抢单前处理</el-tag>
              <el-tag v-if="scope.row.trade_status=='25'" type="primary">预订单 </el-tag>
              <el-tag v-if="scope.row.trade_status=='27'" type="primary">待抢单</el-tag>
              <el-tag v-if="scope.row.trade_status=='30'" type="primary">待客审</el-tag>
              <el-tag v-if="scope.row.trade_status=='35'" type="primary">待财审</el-tag>
              <el-tag v-if="scope.row.trade_status=='40'" type="primary">待递交仓库</el-tag>
              <el-tag v-if="scope.row.trade_status=='45'" type="primary">递交仓库中</el-tag>
              <el-tag v-if="scope.row.trade_status=='50'" type="primary">已递交仓库</el-tag>
              <el-tag v-if="scope.row.trade_status=='53'" type="primary">未确认</el-tag>
              <el-tag v-if="scope.row.trade_status=='55'" type="primary">已审核 </el-tag>
              <el-tag v-if="scope.row.trade_status=='95'" type="primary">已发货</el-tag>
              <el-tag v-if="scope.row.trade_status=='100'" type="success ">已签收</el-tag>
              <el-tag v-if="scope.row.trade_status=='105'" type="primary">部分打款</el-tag>
              <el-tag v-if="scope.row.trade_status=='110'" type="success ">已完成</el-tag>
            </template>
          </el-table-column>
          <el-table-column v-if="!(checkPermissionByMeta('table_hidden',this.$route.meta.page_functions)=='-1')" :formatter="parseTime" label="发货状态" width="100" sortable="custom" prop="consign_status" align="center"/>

          <el-table-column :formatter="parseTime" label="下单时间" width="125" sortable="custom" prop="trade_time" align="center"/>
          <el-table-column :formatter="parseTime" label="付款时间" width="125" sortable="custom" prop="pay_time" align="center"/>
          <el-table-column :show-overflow-tooltip="true" label="收件人" width="90" sortable="custom" prop="receiver_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="手机" width="90" sortable="custom" prop="receiver_mobile" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_mobile }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="省市区" width="90" sortable="custom" prop="receiver_area" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_area }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="地址" sortable="custom" prop="receiver_address" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_address }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="物流公司" sortable="custom" align="left" prop="logistics_name">
            <template slot-scope="scope">
              <span>{{ scope.row.logistics_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="物流单号" sortable="custom" prop="logistics_no" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.logistics_no }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="PT" sortable="custom" prop="shop_name" align="left">
            <template slot-scope="scope">
              <span>{{ ['076','074'].includes(scope.row.shop_no)?'美妆平台':scope.row.shop_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="邮资" width="80" sortable="custom" prop="post_cost" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.post_cost) }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="应收金额" width="100" sortable="custom" prop="receivable" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.receivable) }}</span>
            </template>
          </el-table-column>
          <el-table-column :show-overflow-tooltip="true" label="已付金额" width="100" sortable="custom" prop="paid" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.paid) }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

      </template>
      <template slot="paneR">
        <div style="background:white">
          <div v-if="formdata.trade_no" class="flex_start_center fz-s" style="margin:10px 0 0 0">
            <p class="mg_0_10">
              <span class="bold">订单编号：</span>
              <span>{{ formdata.trade_no.replace('JY','CY') }}</span>
            </p>
            <p class="mg_0_10">
              <span class="bold">原始单号：</span>
              <span>{{ formdata.src_tids }}</span>
            </p>
            <!-- <p class="mg_0_10">
              <span class="bold">网名：</span>
              <span>{{formdata.buyer_nick}}</span>
            </p> -->
            <p class="mg_0_10">
              <span class="bold">收货人：</span>
              <span>{{ formdata.receiver_name }}</span>
            </p>
            <p class="mg_0_10">
              <span class="bold">地址：</span>
              <span>{{ formdata.receiver_area }}{{ formdata.receiver_address }}</span>
            </p>
            <p class="mg_0_10">
              <span class="bold">物流信息：</span>
              <span>{{ formdata.logistics_name }}{{ formdata.logistics_no }}</span>
            </p>
          </div>
          <el-tabs type="border-card" style="margin:10px 0 0 0">
            <el-tab-pane label="订单详情">
              <WdtOrderGoods :detaildata="formdata" />
            </el-tab-pane>
          </el-tabs>
        </div>
      </template>
    </split-pane>
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="查看订单" width="85%">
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
        style="width: 100%;"
        header-cell-class-name="headerstyle"
        @sort-change="sortChange1">
        <el-table-column label="平台ID" sortable="custom" prop="platform_id" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.platform_id }}</span>
          </template>
        </el-table-column>
        <el-table-column label="姓名" sortable="custom" prop="name" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="身份证号码" sortable="custom" prop="customer_id" align="center">
          <template slot-scope="scope">
            <span v-if="checkPermission(['admin'])">{{ scope.row.customer_id }}</span>
            <span v-else>{{ formatterID(scope.row) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="手机号" sortable="custom" prop="mobile_no" align="center">
          <template slot-scope="scope">
            <span v-if="checkPermission(['admin'])">{{ scope.row.mobile_no }}</span>
            <span v-else>{{ formatterPhone(scope.row) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="验证状态" sortable="custom" prop="status" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status=='N'" type="primary">待验证</el-tag>
            <el-tag v-if="scope.row.status=='T'" type="success ">验证通过</el-tag>
            <el-tag v-if="scope.row.status=='F'" type="danger">验证失败</el-tag>
            <el-tag v-if="scope.row.status=='D'" type="info">已删除</el-tag>
          </template>
        </el-table-column>
        <el-table-column :formatter="parseTime" label="导入日期" sortable="custom" prop="add_date" align="center"/>
        <el-table-column label="来源" sortable="custom" prop="add_by" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.add_by }}</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" sortable="custom" prop="memo" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.memo }}</span>
          </template>
        </el-table-column>
        <el-table-column label="年使用次数" sortable="custom" prop="yearly_payment" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.yearly_payment }}</span>
          </template>
        </el-table-column>
        <el-table-column label="关联是否有效" sortable="custom" prop="valid_flag" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.valid_flag==1" type="success ">有效</el-tag>
            <el-tag v-if="scope.row.valid_flag==0" type="info">无效</el-tag>
            <el-tag v-if="scope.row.valid_flag==2" type="danger">身份证绑定超过五个手机</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getDetailList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
      </div>
    </el-dialog>
    <Contextmenu ref="menu">
      <div slot="menuList">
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
      </div>
    </Contextmenu>
    <!-- 开票信息 -->
    <el-dialog :visible.sync="dialogVisibleInvoice" :append-to-body="true" title="申请开票" width="700px">
      <el-alert title="注：请仔细核对发票信息的准确性，以免发票红冲！" style="margin:0 0 20px 0" type="warning" show-icon/>
      <el-tabs v-trim v-model="activeName" type="card">
        <el-tab-pane label="普通发票（电子）" name="electron">
          <el-form
            v-if="activeName === 'electron'"
            ref="elecInvoiceForm"
            :model="elecInvoiceFormData"
            :rules="elecInvoiceRules"
            label-position="right"
            label-width="100px"
          >
            <el-form-item label="抬头类型" prop="head_type">
              <el-select v-trim v-model="elecInvoiceFormData.head_type" filterable placeholder="请选择" style="width:100%;" @change="changeHeadType">
                <el-option v-for="item in company_list" :key="item.name" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="发票抬头" prop="head_name">
              <el-input v-trim v-model="elecInvoiceFormData.head_name" placeholder="请输入发票抬头" clearable />
            </el-form-item>
            <el-form-item v-if="elecInvoiceFormData.head_type == '1'" label="税号" prop="duty_paragraph">
              <el-input v-trim v-model="elecInvoiceFormData.duty_paragraph" placeholder="请输入纳税人识别号" clearable />
            </el-form-item>
            <el-form-item label="邮箱" prop="mailbox">
              <el-input v-trim v-model="elecInvoiceFormData.mailbox" placeholder="请输入接收电子发票的邮箱" clearable />
            </el-form-item>
            <el-form-item v-if="elecInvoiceFormData.head_type == '1'" label="开户银行" prop="deposit_bank">
              <el-input v-trim v-model="elecInvoiceFormData.deposit_bank" placeholder="请输入开户银行" clearable />
            </el-form-item>
            <el-form-item v-if="elecInvoiceFormData.head_type == '1'" label="银行帐号" prop="bank_account">
              <el-input v-trim v-model="elecInvoiceFormData.bank_account" placeholder="请输入银行帐号" clearable />
            </el-form-item>
            <el-form-item v-if="elecInvoiceFormData.head_type == '1'" label="企业地址" prop="company_address">
              <el-input v-trim v-model="elecInvoiceFormData.company_address" placeholder="请输入企业地址" clearable />
            </el-form-item>
            <el-form-item v-if="elecInvoiceFormData.head_type == '1'" label="企业电话" prop="company_phone">
              <el-input v-trim v-model="elecInvoiceFormData.company_phone" placeholder="请输入企业电话" clearable />
            </el-form-item>
            <el-form-item label="上传截图" prop="image_url">
              <UploadFile :files="elecInvoiceFormData.image_url" :accepted-files="'.jpg,.gif,.png'" :max-files="100" :is-allow="true" :disabled="true" @changeFile="changeImage"/>
              <div style="color:red;">请上传客户申请开票截图，便于财务验证开票信息</div>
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
        <el-tab-pane label="增值税专用发票（纸质）" name="paper">
          <el-form
            v-if="activeName === 'paper'"
            ref="paperInvoiceForm"
            :model="paperInvoiceFormData"
            :rules="paperInvoiceRules"
            label-position="right"
            label-width="100px"
          >
            <el-form-item label="发票抬头" prop="head_name">
              <el-input v-trim v-model="paperInvoiceFormData.head_name" placeholder="请输入发票抬头" clearable />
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
            <el-form-item label="上传截图" prop="image_url">
              <UploadFile :files="paperInvoiceFormData.image_url" :accepted-files="'.jpg,.gif,.png'" :max-files="100" :is-allow="true" :disabled="true" @changeFile="changePaperImage"/>
              <div style="color:red;">请上传客户申请开票截图，便于财务验证开票信息</div>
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
        <el-button :disabled="!canApply" type="primary" @click="submitInvoiceApply()">申请开票</el-button>
      </div>
    </el-dialog>
    <!-- 申请发票红冲 -->
    <el-dialog :visible.sync="dialogVisibleRedWashOut" :append-to-body="true" title="申请发票红冲" width="700px">
      <el-alert title="注：发票红冲（纸质/电子）需财务审核，请谨慎操作！" style="margin:0 0 20px 0" type="warning" show-icon/>
      <el-form
        ref="redWashOutForm"
        :model="redWashOutFormData"
        :rules="redWashOutRules"
        label-position="right"
        label-width="100px"
      >
        <el-form-item label="红冲原因" prop="red_rush_remark">
          <el-select v-model="redWashOutFormData.red_rush_remark" clearable placeholder="请选择红冲原因" filterable style="width:100%">
            <el-option v-for="item in baseInfo.invoice_red_rush_reason" :key="item.value" :label="item.name" :value="item.value+''"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRedWashOut = false">取消</el-button>
        <el-button type="primary" @click="submitRedWashOutApply()">申请发票红冲</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetOrderListBySearchCondition,
  IndicateTradeDeclareIdNo,
  GetCrmInfoByTrade,
  ReMatchIdWithTradeByTradeNo
} from '@/api/order'

import {
  TempGetWarehouseList,
  GetShopByUser,
  GetBaseDataByCodetype
} from '@/api/common'

import { AddInvoiceToCustomer, RedPushInvoiceByArtificial, CheckTradeStatus, CheckCanRedRush, GetElectronInvoiceToCustomer, GetPaperInvoiceToCustomer } from '@/api/invoiceManagement'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import splitPane from 'vue-splitpane'
import checkPermission from '@/utils/permission' // 权限判断函数
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import MultipleCheckBox from '@/components/MultipleCheckBox'
import WdtOrderGoods from './components/WdtOrderGoods'
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
import { GetBaseDataInt } from '@/api/common'

export default {
  name: 'WdtOrderList',
  components: { Pagination, WdtOrderGoods, splitPane, MultipleCheckBox, UploadFile, Contextmenu },
  directives: { waves },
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
        default:
          return '未申请'
          break
      }
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    var GetLength = str => {
      return str.replace(/[\u0391-\uFFE5]/g, 'aa').length // 先把中文替换成两个字节的英文，在计算长度
    }
    var checkHeadName = (rule, value, callback) => {
      if (!value || value === '') {
        return callback(new Error('请输入发票抬头'))
      }
      if (value !== '' && this.elecInvoiceFormData.head_type == '0' && GetLength(value) > 12) {
        return callback(new Error('个人发票，抬头不能超过6个汉字'))
      }
      callback()
    }
    return {
      tableKey: 0,
      total: 0,
      total1: 0,
      listLoading: false, // 加载loading
      listLoading1: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        trade_time_from: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
      }, // 搜索条件
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      list: [],

      detaillist: [],
      warehouselist: [],
      shopList: [],
      flagList: [],
      formdata: {},
      formdata1: {},
      consign_status: [
        { value: '1', label: '验货' },
        { value: '2', label: '称重' },
        { value: '4', label: '出库' },
        { value: '8', label: '物流同步' },
        { value: '16', label: '分拣' }
      ],
      trade_type: [
        { value: '1', label: '网店销售' },
        { value: '2', label: '线下零售' },
        { value: '3', label: '售后换货' },
        { value: '4', label: '批发业务' },
        { value: '5', label: '保修换新' },
        { value: '6', label: '保修完成' },
        { value: '7', label: '批发业务' },
        { value: '101', label: '自定义类型1' },
        { value: '102', label: '自定义类型2' },
        { value: '103', label: '自定义类型3' },
        { value: '104', label: '自定义类型4' },
        { value: '105', label: '自定义类型5' },
        { value: '106', label: '自定义类型6' }
      ],
      refund_status: [
        { value: '0', label: '无退款' },
        { value: '1', label: '申请退款' },
        { value: '2', label: '部分退款' },
        { value: '3', label: '全部退款' }
      ],
      trade_status: [
        { value: '5', label: '已取消' },
        { value: '10', label: '待付款' },
        { value: '30', label: '待客审' },
        { value: '35', label: '待财审' },
        { value: '55', label: '已审核' },
        { value: '95', label: '已发货' },
        { value: '100', label: '已签收' },
        { value: '105', label: '部分打款' },
        { value: '110', label: '已完成' }
      ],
      visible: false,
      tableindex: 0,
      dialogTableVisible: false,
      dialogVisibleInvoice: false,
      dialogVisibleRedWashOut: false,
      dialogVisibleMsg: false,
      multipleSelection: [],
      company_list: [ // 帐户类型
        {
          name: '个人',
          value: '0'
        },
        {
          name: '企业',
          value: '1'
        }
      ],
      activeName: 'electron', // 发票类型 0普通发票（电子） 1增值税专用发票（纸质）
      elecInvoiceFormData: {
        head_type: '0',
        image_url: ''
      },
      elecInvoiceRules: {
        head_name: [
          // { required: true, message: "请输入发票抬头", trigger: "blur" },
          { validator: checkHeadName, trigger: 'blur' }
        ],
        duty_paragraph: [
          { required: true, message: '请输入纳税人识别号', trigger: 'blur' }
        ],
        image_url: [
          { required: true, message: '请上传客户申请开票截图', trigger: 'change' }
        ]
      },
      paperInvoiceFormData: { image_url: '' },
      paperInvoiceRules: {
        head_name: [
          { required: true, message: '请输入发票抬头', trigger: 'blur' }
        ],
        duty_paragraph: [
          { required: true, message: '请输入纳税人识别号', trigger: 'blur' }
        ],
        deposit_bank: [
          { required: true, message: '请输入开户银行', trigger: 'blur' }
        ],
        bank_account: [
          { required: true, message: '请输入银行账号', trigger: 'blur' }
        ],
        company_address: [
          { required: true, message: '请输入企业地址', trigger: 'blur' }
        ],
        company_phone: [
          { required: true, message: '请输入企业电话', trigger: 'blur' }
        ],
        receiver_name: [
          { required: true, message: '请输入收件人姓名', trigger: 'blur' }
        ],
        receiver_address: [
          { required: true, message: '请输入收件人地址', trigger: 'blur' }
        ],
        receiver_mobile: [
          { required: true, message: '请输入收件人电话', trigger: 'blur' }
        ],
        image_url: [
          { required: true, message: '请上传客户申请开票截图', trigger: 'change' }
        ]
      },
      redWashOutFormData: {},
      redWashOutRules: {
        red_rush_remark: [
          { required: true, message: '请输入红冲原因', trigger: 'blur' }
        ]
      },
      trade_no: '',
      activeTableRow: {},
      _type: 'one',
      isTrandeStatus: false, // 是否可以申请开票flag
      isCanRedRush: false, // 是否可以申请红冲flag
      canApply: true
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {

    // 获取列表
    getList() {
      this.listLoading = true
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(',')
      }
      if (query.trade_no) {
        query.trade_no = query.trade_no.replace('CY', 'JY')
      }
      GetOrderListBySearchCondition(query).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          response.data.res_content.data_list.forEach(element => {
            element.visible = false
          })
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
            this.$refs.table.doLayout()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      TempGetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouselist = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'flag_name' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.flagList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataInt({
        codetypes:
          'invoice_red_rush_reason'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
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
    sortChange1(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery1.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery1.direction = 'asc'
      } else {
        this.listQuery1.direction = ''
      }
      this.listQuery1.order_by = prop
      this.getDetailList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    parseTime(row, column) {
      if (column.property == 'trade_time') return parseTime(row.trade_time)
      if (column.property == 'pay_time') return parseTime(row.pay_time)
      if (column.property == 'consign_status') { return this.changeType(row.consign_status) }
      if (column.property == 'trade_type') { return this.changeType1(row.trade_type) }
      if (column.property == 'add_date') return parseTime(row.add_date)
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'calling_time') return parseTime(row.calling_time)
    },
    amountFormat,
    changeType(i) {
      var name = ''
      this.consign_status.forEach(element => {
        if (element.value == i) {
          name = element.label
        }
      })
      return name
    },
    changeType1(i) {
      var name = ''
      this.trade_type.forEach(element => {
        if (element.value == i) {
          name = element.label
        }
      })
      return name
    },
    handleDetail(item) {
      this.formdata = Object.assign({}, item) // copy obj
    },
    changevisible(value) {
      this.visible = value
    },
    warehousefocus() {
      this.$refs['warehouse'].focus()
    },
    allcheck() {
      var list = []
      this.warehouselist.forEach(element => {
        list.push(element.warehouse_no)
      })
      this.listQuery.warehouse_no = list
    },
    invertcheck() {
      var list = []
      var list2 = []
      this.warehouselist.forEach(element => {
        this.listQuery.warehouse_no.forEach(item => {
          //   if(element)
        })
        list.push(element.warehouse_no)
      })

      this.listQuery.warehouse_no = list
    },
    resetcheck() {
      this.listQuery.warehouse_no = []
    },
    surecheck() {
      this.$refs['warehouse'].blur()
    },
    getTableInfo(item, i) {
      item.visible = true
      this.formdata1 = Object.assign({}, item) // copy obj
      this.tableindex = i
    },
    submitForm() {
      this.formdata1.visible = false
      IndicateTradeDeclareIdNo(this.formdata1).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.$set(this.list, this.tableindex, this.formdata1)
        } else {
          this.getList()
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpenIdList(i) {
      this.dialogTableVisible = true
      this.listQuery1.trade_no = i
      this.getDetailList()
    },
    handleOpenOrderList(i) {
      this.getOrderDetailList(i)
    },
    getDetailList() {
      this.listLoading1 = true
      GetCrmInfoByTrade(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading1 = false
          this.detaillist = response.data.res_content.data_list
          this.total1 = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getOrderDetailList(i) {
      ReMatchIdWithTradeByTradeNo({ trade_no: i }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '匹配成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    formatterID(row) {
      if (row.customer_id) {
        return (
          row.customer_id.substr(0, 6) +
          '********' +
          row.customer_id.substr(14, 4)
        )
      }
    },
    formatterPhone(row) {
      return row.mobile_no.substr(0, 3) + '****' + row.mobile_no.substr(7, 4)
    },
    checkPermission, checkPermissionByMeta,
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    changeHeadType() {
      this.$set(this.elecInvoiceFormData, 'head_name', '')
      this.$refs['elecInvoiceForm'].clearValidate()
    },
    changeImage(i) {
      this.elecInvoiceFormData.image_url = i
    },
    changeImageName(i) {
      this.elecInvoiceFormData.image_name = i
    },
    changePaperImage(i) {
      this.paperInvoiceFormData.image_url = i
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 校验是否可以开票
    async handleCheckTradeStatus() {
      let trade_no = ''
      if (this._type === 'one') {
        trade_no = this.activeTableRow.trade_no
      } else {
        trade_no = this.getTradeNos()
      }
      await CheckTradeStatus({ trade_no: trade_no }).then(response => {
        if (response.data.res_status_code == 0) {
          this.isTrandeStatus = true
          return true
        } else {
          this.isTrandeStatus = false
          const checkTradeStatusmsg = `${response.data.res_message}`
          this.$alert(`<div style="text-algin:center;word-wrap: break-word;">${checkTradeStatusmsg}</div>`, '提示', {
            customClass: 'msgBox',
            dangerouslyUseHTMLString: true,
            showConfirmButton: false,
            showCancelButton: true,
            cancelButtonText: '关闭'
          })
          return false
        }
      })
    },
    // 校验红冲
    async handleCheckCanRedRush() {
      let trade_no = ''
      if (this._type === 'one') {
        trade_no = this.activeTableRow.trade_no
      } else {
        trade_no = this.getTradeNos()
      }
      await CheckCanRedRush({ trade_no: trade_no }).then(response => {
        if (response.data.res_status_code == 0) {
          this.isCanRedRush = true
          return true
        } else {
          this.isCanRedRush = false
          const checkCanRedRushmsg = `${response.data.res_message}`
          this.$alert(`<div style="text-algin:center;word-wrap: break-word;">${checkCanRedRushmsg}</div>`, '提示', {
            customClass: 'msgBox',
            dangerouslyUseHTMLString: true,
            showConfirmButton: false,
            showCancelButton: true,
            cancelButtonText: '关闭'
          })
          return false
        }
      })
    },
    // 申请发票
    async handleApplyInvoice() {
      this._type = 'multi'
      await this.handleCheckTradeStatus()
      if (!this.isTrandeStatus) return
      this.dialogVisibleInvoice = true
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
    // 申请发票红冲
    async handleRedWashOut() {
      this._type = 'multi'
      await this.handleCheckCanRedRush()
      if (!this.isCanRedRush) return
      this.dialogVisibleRedWashOut = true
      this.redWashOutFormData = {}
      this.$nextTick(() => {
        this.$refs['redWashOutForm'].clearValidate()
      })
    },
    // 右键申请发票
    async handleAddInvoice() {
      this._type = 'one'
      await this.handleCheckTradeStatus()
      if (!this.isTrandeStatus) return
      this.dialogVisibleInvoice = true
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
    // 右键申请发票红冲
    async handleAddRedWashOut() {
      this._type = 'one'
      await this.handleCheckCanRedRush()
      if (!this.isCanRedRush) return
      this.dialogVisibleRedWashOut = true
      this.redWashOutFormData = {}
      this.$nextTick(() => {
        this.$refs['redWashOutForm'].clearValidate()
      })
    },
    getTradeNos() {
      const trade_nos = []
      this.multipleSelection.forEach(element => {
        trade_nos.push(element.trade_no)
      })
      return trade_nos.join(',')
    },
    // 提交发票申请
    submitInvoiceApply() {
      if (this.activeName === 'electron') { // 电子发票
        this.$refs['elecInvoiceForm'].validate(valid => {
          if (valid) {
            if (this._type === 'one') {
              this.elecInvoiceFormData.trade_no = this.activeTableRow.trade_no
            } else {
              this.elecInvoiceFormData.trade_no = this.getTradeNos()
            }
            this.elecInvoiceFormData.invoice_type = 0
            this.canApply = false
            AddInvoiceToCustomer(this.elecInvoiceFormData).then(response => {
              if (response.data.res_status_code == 0) {
                this.canApply = true
                this.dialogVisibleInvoice = false
                this.$message({
                  type: 'success',
                  message: '电子发票开取中，请耐心等待'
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
      } else { // 纸质发票
        this.$refs['paperInvoiceForm'].validate(valid => {
          if (valid) {
            if (this._type === 'one') {
              this.paperInvoiceFormData.trade_no = this.activeTableRow.trade_no
            } else {
              this.paperInvoiceFormData.trade_no = this.getTradeNos()
            }
            this.paperInvoiceFormData.invoice_type = 1
            this.canApply = false
            AddInvoiceToCustomer(this.paperInvoiceFormData).then(response => {
              if (response.data.res_status_code == 0) {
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
      }
    },
    // 提交发票红冲
    submitRedWashOutApply() {
      this.$refs['redWashOutForm'].validate(valid => {
        if (valid) {
          if (this._type === 'one') {
            this.redWashOutFormData.trade_no = this.activeTableRow.trade_no
          } else {
            this.redWashOutFormData.trade_no = this.getTradeNos()
          }
          RedPushInvoiceByArtificial(this.redWashOutFormData).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '提交成功'
              })
              this.dialogVisibleRedWashOut = false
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
    downLoadinvoice(invoice_type, id) {
      if (invoice_type === 0) {
        GetElectronInvoiceToCustomer({ id: id, export_excel: 2 }).then(
          response => {
            if (response.data.res_status_code == 0) {
              window.open(response.data.res_content)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }
        )
      } else {
        GetPaperInvoiceToCustomer({ id: id, export_excel: 2 }).then(
          response => {
            if (response.data.res_status_code == 0) {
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
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.tablestyle .headerstyle {
  padding: 0;
}
/deep/.tablestyle .headerstyle .caret-wrapper {
  height: 20px;
}
/deep/.tablestyle .sort-caret {
  border: solid 4px transparent;
}
/deep/.tablestyle .sort-caret.ascending {
  top: -2px;
}
/deep/.tablestyle .sort-caret.descending {
  bottom: 2px;
}
/deep/.tablestyle th,
.el-table--mini td {
  padding: 2px 0;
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
</style>
