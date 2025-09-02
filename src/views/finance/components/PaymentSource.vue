<template>
  <div>
    <div class="filter-container">
      <el-select  v-trim v-model='listQuery.order_type' filterable placeholder='业务类型' style="width: 200px;" class="filter-item" @change="handleFilter">
        <el-option v-for="item in order_typeList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='客户名称' v-trim v-model='listQuery.pay_custom_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='收款号' v-trim v-model='listQuery.pay_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='订单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker type="date" placeholder='打款时间起' v-trim v-model='listQuery.pay_start_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='打款时间止' v-trim v-model='listQuery.pay_end_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <!-- <el-checkbox label='只看未确认' v-trim v-model='listQuery.pay_is_claimed' :true-label='0' :false-label='1' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox> -->
      <el-select v-trim v-model='listQuery.pay_is_claimed' clearable filterable placeholder='货款状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in pay_is_claimed" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.receive_code' clearable filterable placeholder='收款方' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in receiveList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='打款人' v-trim v-model='listQuery.pay_man' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.ismatching" :true-label="0" :false-label="1" @change="handleFilter">付款人和订单主体不一致</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <!--<el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>-->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height-summaryHeight-50" :summary-method="getSummaries" :show-summary="summary" header-cell-class-name="headerstyle">
      <el-table-column label='我方银行账号' sortable="custom" width="130" prop='pay_company_account' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_company_account}}</span>
        </template>
      </el-table-column>
      <el-table-column label='我方银行账户' sortable="custom" width="220" prop='pay_company_account_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_company_account_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='订单号' sortable="custom" width="140" prop='trades_no' align="left">
        <template slot-scope="scope">
          <span v-if="listQuery.order_type === '0'">
            <span v-for="(item,index) in scope.row.trades_no" :key="index" class="underline cp" style="display:block" @click="handleDetail(item)">{{item}}</span>
          </span>
          <span v-if="listQuery.order_type === '1'">
            <span v-for="(item,index) in scope.row.trades_no" :key="index" class="cp" style="display:block">{{item}}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column label='收款号' width="140" sortable="custom" prop='pay_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打款金额' width="100" sortable="custom" prop='pay_price' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.pay_price)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='到账金额' width="100" sortable="custom" prop='received_amount' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.received_amount)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打款人' sortable="custom" prop='pay_man' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_man}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打款时间' sortable="custom" width="90" prop='pay_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='打款币种' width="100" sortable="custom" prop='pay_currency' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_currency}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打款账户' width="140" sortable="custom" prop='pay_account' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_account}}</span>
        </template>
      </el-table-column>
      <el-table-column label='客户网名' :show-overflow-tooltip='true' width="140" sortable="custom" prop='customer_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.customer_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='合同主体|合同号' width="320" sortable="custom" prop='customer_company_name' align="left">
        <template slot-scope="scope">
          <div class="flex_between_center">
            <div>
              <div>{{ scope.row.customer_company_name}}</div>
              <ContractFile v-if="scope.row.contract_no" :contractNo="scope.row.contract_no" />
            </div>
            <div>
              <!-- <i v-if="!scope.row.contract_no" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i> -->
              <i v-if="scope.row.already_verify" class="el-icon-success minuscolor" title="已审核"></i>
              <i v-if="scope.row.has_contract" class="el-icon-s-check minuscolor" title="签署中"></i>
              <i v-if="!scope.row.has_contract" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column v-if="listQuery.order_type == 0" label='打款截图' width="100" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.upload_file_list.length > 0" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.upload_file_list)">查看截图</span>
        </template>
      </el-table-column>
      <el-table-column label='货款状态' width="100" sortable="custom" prop='pay_is_claimed' align="center">
        <template slot-scope="scope">
          <el-tag type='danger' v-if="scope.row.pay_is_claimed=='0'">未认领</el-tag>
          <el-tag type='success ' v-if="scope.row.pay_is_claimed=='1'">已认领</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='认领人' sortable="custom" width="80" prop='claim_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.claim_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='确认到账人' width="100" sortable="custom" prop='confirm_user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.confirm_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打款确认时间' sortable="custom" width="130" prop='received_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='创建时间' sortable="custom" width="130" prop='create_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='创建人' sortable="custom" width="80" prop='create_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" width="200" prop='remark' :show-overflow-tooltip="true" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="activeTableRow.pay_is_claimed == 1" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="listQuery.order_type === '0'" size="mini" icon="el-icon-edit-outline" @click.native="handleClaim(activeTableRow)">
          <span>匹配订单</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="listQuery.order_type === '0'" size="mini" icon="el-icon-edit-outline" @click.native="handleConfirm(activeTableRow)">
          <span>确认到账</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-circle-close" @click.native="handleCencelAccount(activeTableRow)">
          <span>取消到账</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document-delete" @click.native="handleDeleteAccount(activeTableRow)">
          <span>删除收款</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="确认到账" :visible.sync="dialogVisibleConfirm" width="500px" :append-to-body="true">
      <el-form class="ruleForm" :model="confirmForm" ref="ruleForm" :rules="confirmRules" label-position="right" label-width="150px">
        <el-form-item label="到账金额" prop="received_amount">
          <el-input v-trim v-model="confirmForm.received_amount" style="width:95%;"></el-input>
        </el-form-item>
        <el-form-item label="到账时间" prop="received_time">
          <el-date-picker v-trim v-model='confirmForm.received_time' style="width:95%;" type="date" value-format="yyyy-MM-dd" placeholder="选择到账时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="打款人" prop="pay_man">
          <el-input v-trim v-model="confirmForm.pay_man" placeholder="请输入打款人" style="width:95%;"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleConfirm = false">取 消</el-button>
        <el-button type="primary" @click="handleConfirmY">确 定</el-button>
      </span>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 新增编辑模态框 -->
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="实收金额" prop="pay_price">
          <el-input placeholder="请输入打款金额" v-trim v-model="formdata.pay_price">
          </el-input>
        </el-form-item>
        <el-form-item v-if="listQuery.order_type == 0" label="客户名称" prop="customer_id">
          <el-select v-trim v-model="formdata.customer_id" style="width:100%;" clearable filterable placeholder="请选择客户名称">
            <el-option v-for="item in payerList" :key="item.id" :label="item.seller_nickname" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="打款时间" prop="pay_time">
          <el-date-picker v-trim v-model='formdata.pay_time' style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="选择打款时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="打款币种" prop="pay_currency">
          <el-select v-trim v-model='formdata.pay_currency' style="width:100%;" clearable filterable placeholder='币种'>
            <el-option v-for="item in currencylist" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="打款人" prop="pay_man">
          <el-input placeholder="请输入打款人" v-trim v-model="formdata.pay_man">
          </el-input>
        </el-form-item>
        <!-- 业务类型是0做文本输入如果业务类型是1时，做下拉 -->
        <el-form-item label="打款账户" prop="pay_account">
          <el-input placeholder="请输入打款账户" v-trim v-model="formdata.pay_account">
          </el-input>
          <!--<el-select v-if="payAccountSelectFlag" v-trim v-model='formdata.pay_account' style="width:100%;" clearable filterable placeholder='打款账户'>
            <el-option v-for="item in pay_accountList" :key="item.account_no+item.bank_name" :label="item.bank_name" :value="item.account_no">
            </el-option>
          </el-select>-->
        </el-form-item>
        <!-- 业务类型是0必填项业务类型为1隐藏 -->
        <el-form-item v-if="listQuery.order_type == 0" label="打款截图" prop="photo_list">
          <UploadFile :files="formdata.photo_list" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.png,.jpg,.gif,.pdf'" :maxFiles="99" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
        <el-form-item label="我方银行账户" prop="pay_company_account">
          <el-select v-trim v-model='formdata.pay_company_account' style="width:100%;" clearable filterable placeholder='我方银行账户'>
            <el-option v-for="item in bankList" :key="item.id" :label="item.company_body+'【'+item.bank_name+'】('+item.account_no+')'" :value="item.account_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="收款方" prop="receive_code">
          <el-select v-trim v-model="formdata.receive_code" style="width:100%;" clearable filterable placeholder="请输入收款方">
            <el-option v-for="item in receiveList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input placeholder="请输入备注" v-trim v-model="formdata.remark">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :disabled="isCanSave?false:true" type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <!-- 认领模态框 -->
    <el-dialog title="认领" :visible.sync="dialogVisibleCla" width="900px" :append-to-body="true">
      <div class="topTitle">
        <el-row>
          <el-col :span="8">
            <span>实收金额：</span>
            <el-input disabled v-trim v-model="forClum.paid_in" style="width:150px;" class="filter-item" />
          </el-col>
          <el-col :span="8">
            <span>币种：</span>
            <el-input disabled v-trim v-model="forClum.pay_currency" style="width:150px;" class="filter-item" />
          </el-col>
          <el-col :span="8">
            <span>客户：</span>
            <el-select v-trim v-model="forClum.customer_id" clearable filterable placeholder="请选择客户">
              <el-option v-for="item in payerList" :key="item.id" :label="item.seller_nickname" :value="item.id">
              </el-option>
            </el-select>
          </el-col>
        </el-row>
      </div>
      <div class="bomCon mt-15">
        <el-row>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddReceive">添加应收</el-button>
        </el-row>
        <div class="listArr">
          <div class="itlist" v-for="(item,index) in domains" :key="item.key">
            <el-row class="mt-15">
              <el-col :span="18">
                <span>款项类型：</span>
                <el-select style="width:180px;" @change="(val)=>{handleChange(val, item)}" v-trim v-model="item.paymentType" clearable filterable placeholder='请选择款项类型'>
                  <el-option v-for="item in receiptList" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
                </el-select>
              </el-col>
              <el-col v-if="index != 0" :span="4" style="text-align:right;">
                <el-button v-waves class="filter-item" type="danger" @click.prevent="removeDomain(item)">删除</el-button>
              </el-col>
              <el-col :span="2"></el-col>
            </el-row>
            <el-row class="mt-15">
              <el-col v-if="item.flagAumount" :span="10">
                <span>单号：</span>
                <el-input v-trim v-model="item.oddNumber" style="width:150px;" @keyup.enter.native="handleSearch(item)" class="filter-item"></el-input>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleSearch(item)">查询</el-button>
              </el-col>
              <el-col :span="7">
                <span>收款金额：</span>
                <el-input v-trim v-model="item.paidInAmount" style="width:150px;" class="filter-item"></el-input>
              </el-col>
              <el-col :span="7" v-if="item.flagAumount">
                <div v-if="item.typeAumount == 1">
                  <span>未收金额：</span>
                  <el-input v-trim v-model="item.unpaidAmount" disabled style="width:150px;" class="filter-item"></el-input>
                </div>
                <div v-else>
                  <span>RMB金额：</span>
                  <el-input v-trim v-model="item.rmbAmount" disabled style="width:150px;" class="filter-item"></el-input>
                </div>
              </el-col>

            </el-row>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCla = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmitSure">提 交</el-button>
      </span>
    </el-dialog>
    <el-dialog title="查看认领" :visible.sync="dialogVisibleClaLook" width="700px" :append-to-body="true">
      <el-table v-loading="loadingClaLook" :key="3" :data="claListLook" border fit stripe highlight-current-row height="500" style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column label='支付单号' width="150" prop='src_trade_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.src_trade_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='单号' prop='src_tid' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.src_tid}}</span>
          </template>
        </el-table-column>
        <el-table-column label='金额' prop='amount' align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='付款类型' prop='pay_project_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_project_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='应收/实收' prop='pay_type' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pay_type?'实收':'应收'}}</span>
          </template>
        </el-table-column>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleClaLook = false">关 闭</el-button>
      </span>
    </el-dialog>
    <el-dialog title="查看订单详情" :visible.sync="dialogTableVisible" :append-to-body="true" width="75%">
      <el-form>
        <el-row>
          <el-col :span="6">
            <el-form-item label="订单号" prop="trade_no">
              <span>{{sku_detail.trade_no}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="店铺" prop="shop_name">
              <span>{{sku_detail.shop_name}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="订单金额" prop="share_amount">
              <span>{{number_format(sku_detail.receivable)}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="订单类型" prop="trade_type_name">
              <span>{{sku_detail.trade_type_name}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="客户" prop="customer_id">
              <span>{{sku_detail.customer_name}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="币种" prop="trade_init_currency">
              <span>{{sku_detail.trade_init_currency}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="汇率" prop="trade_day_rate">
              <span>{{sku_detail.trade_day_rate}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="原币金额" prop="trade_init_amount">
              <span>{{number_format(sku_detail.trade_init_amount)}}</span>
            </el-form-item>
          </el-col>

        </el-row>
      </el-form>
      <el-table v-loading="loading" :key="2" :data="sku_detail.detail_list" border fit stripe highlight-current-row height="500" style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column label="商品编码" prop="goods_no" align="left" width="100">
        </el-table-column>
        <el-table-column label="数量" prop="actual_num" align="left">
        </el-table-column>
        <el-table-column label="旺店通单价" prop="share_price" align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.share_price)}}</span>
          </template>
        </el-table-column>
        <el-table-column label="旺店通金额" prop="share_amount" align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.share_amount)}}</span>
          </template>
        </el-table-column>
        <el-table-column label="原币单价" prop="original_share_price" align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.original_share_price)}}</span>
          </template>
        </el-table-column>
        <el-table-column label="原币金额" prop="original_share_amount" align="right">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.original_share_amount)}}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 查看截图 -->
    <el-dialog title="查看" :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" width="700px">
      <div class="dia-content">
        <UploadFile :files="file_path" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="100" :disabled="true" :isAllow="false"></UploadFile>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import {
  GetPaymentRecord,
  SavePaymentRecord,
  GetReceiverData, // 收款方下拉
  GetPayerData, // 付款方下拉
  GetReceiptType, // 款项类型的下拉
  GetTradeData, // 根据单号查询
  GetRefundTradeData, // 根据退款单号查询
  SaveMatchData, // 认领确定的提交
  GetFXTradesPayDataByPayNo, // 查看认领
  ConfirmPaymentRecord,
  GetTradesRateAmountDetail,
  ExportPaymentRecord, // 导出
  CancelReceiptToAccount, // 取消到账
  DeleteReceipt // 删除收款
} from "@/api/finance";
import {
  GetBaseDataByCodetype,
  GetFxCustomerList,
  GetAdsAgency,
  GetOrgBankAccountList
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, number_format } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import Contextmenu from "@/components/Contextmenu";
import ContractFile from "@/components/ContractFile";
export default {
  name: "paymentSource",
  components: { Pagination, UploadFile, Contextmenu, ContractFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  computed: {
    rules: function() {
      const rules = {
        pay_price: [
          {
            required: true,
            message: "请填写打款金额",
            trigger: "blur"
          }
        ],
        // customer_id: [
        //   {
        //     required: true,
        //     message: "请填写客户名称",
        //     trigger: "blur"
        //   }
        // ],
        pay_time: [
          {
            required: true,
            message: "请填写打款时间",
            trigger: "blur"
          }
        ],
        pay_man: [
          {
            required: true,
            message: "请填写打款人",
            trigger: "blur"
          }
        ],
        photo_list: [
          {
            required: true,
            message: "请上传打款截图",
            trigger: "blur"
          }
        ],
        receive_code: [
          {
            required: true,
            message: "请选择收款方",
            trigger: "change"
          }
        ],
        pay_company_account: [
          {
            required: true,
            message: "请填写我方银行账户",
            trigger: "blur"
          }
        ],
        pay_currency: [
          {
            required: true,
            message: "请选择打款币种",
            trigger: "blur"
          }
        ]
      };
      return rules;
    }
  },
  data() {
    return {
      confirmForm: {
        received_amount: "",
        id: "",
        received_time: "",
        pay_man: ""
      },
      dialogVisibleConfirm: false,
      activeTableRow: {},
      dialogVisibleClaLook: false, // 查看认领
      loadingClaLook: false, // loading
      claListLook: [], // 查看认领
      receiveList: [], // 收款方的list
      payerList: [], // 付款方的list
      receiptList: [], // 款项下拉接口
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      loading: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        pay_is_claimed: 0,
        ismatching: 1, // 1不一致
      }, //搜索条件
      list: [],
      formdata: {},
      dialogFormVisible:false,
      type: 1,
      currencylist:[],
      // 认领
      dialogVisibleCla:false,
      dialogTableVisible: false,
      forClum: {
        paid_in: "", // 实收金额
        pay_currency: "", // 币种
        customer_id: 0 // 客户
      },
      domains: [
        {
          paymentType: "", // 款型类型
          oddNumber: "", // 单号
          paidInAmount: "", // 收款金额
          unpaidAmount: "", // 未受金额
          rmbAmount: "", // rmb金额
          flagAumount: false, // 显示当前的未收金额和人民币金额组
          typeAumount: null, // 具体显示
          key: Date.now()
        }
      ],
      // 认领列表存值
      claCurrency: "", // 币种
      claPay_no: "", // 支付单号
      claReceive_code: "", // 收款方编码
      id: "", // 列表行id
      confirmRules: {
        received_amount: [
          {
            required: true,
            message: "请填写到账金额",
            trigger: "blur"
          }
        ]
      },
      pay_is_claimed: [
        { value: 0, label: "货款待认领" },
        { value: 1, label: "货款已认领" },
        { value: 2, label: "货款确认到账" },
        { value: 3, label: "已确认到账未财审" }
      ],
      sku_detail: {},
      bankList: [],
      order_typeList: [], //!业务类型
      pay_accountList: [], //!打款账户
      // payAccountSelectFlag: false, //!业务类型为0 文本输入，如果是下拉框，select选择
      // payAccountInputFlag: false,
      // photoFlag: true //!打款截图业务类型为0时展示业务类型为1时候隐藏
      file_path: "", // 打款截图
      dialogFormVisibleLookPic: false,
      summary: false,
      summaryHeight: 0,
      isCanSave: true
    };
  },
  async created() {
    // 获取信息
    await this.getInfo();
    this.getList();
    this.getReceipt();
    let localdate = new Date();
    let dateTime = this.handleDayLastDay(
      new Date(localdate - 60 * 24 * 60 * 60 * 1000)
    );
    this.$set(this.listQuery, "pay_start_time", dateTime);
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  methods: {
    // 查看截图
    handleLookPic(arr) {
      this.dialogFormVisibleLookPic = true;
      let newArr = [];
      arr.forEach(item => {
        newArr.push(item.file_url);
      });
      this.file_path = newArr.join(",");
    },
    //!右击取消到账
    handleCencelAccount(row) {
      this.$confirm("是否确认取消到账？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          CancelReceiptToAccount({
            pay_no: row.pay_no
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "取消成功!"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    //!右击删除收款
    handleDeleteAccount(row) {
      this.$confirm("是否确认删除收款？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteReceipt({
            pay_no: row.pay_no
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功!"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    handleDownload() {
      ExportPaymentRecord(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 日期的处理
    handleDayLastDay(date) {
      let year = date.getFullYear();
      let month = date.getMonth() + 1;
      month = month < 10 ? "0" + month : month;
      let day = date.getDate();
      day = day < 10 ? "0" + day : day;
      return year + "-" + month + "-" + day;
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      GetPaymentRecord(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    async getInfo() {
      // 业务类型
      await GetBaseDataByCodetype({ codetype: "order_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.order_typeList = response.data.res_content;
          this.$set(this.listQuery, "order_type", this.order_typeList[0].value);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "currency" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencylist = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      //!收款方下拉
      GetBaseDataByCodetype({ codetype: "paid_account" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.receiveList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetOrgBankAccountList({ corporation_type: 0 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.bankList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getReceipt() {
      GetReceiptType().then(res => {
        if (res.data.res_status_code == 0) {
          this.receiptList = res.data.res_content;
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
    parseTime(row, column) {
      if (column.property == "pay_time")
        return parseTime(row.pay_time, "{y}-{m}-{d}");
      if (column.property == "received_time")
        return parseTime(row.received_time, "{y}-{m}-{d}");
      if (column.property == "update_time")
        return parseTime(row.update_time, "{y}-{m}-{d}");
      if (column.property == "create_time")
        return parseTime(row.create_time, "{y}-{m}-{d}");
    },
    //!根据客户名称请求打款账户
    // handleCustomer(id) {
    //   let order_type = this.listQuery.order_type;
    //   if (order_type === "1") {
    //     GetOrgBankAccountList({
    //       business_cust_id: id,
    //       corporation_type: 1
    //     }).then(res => {
    //       if (res.data.res_status_code == 0) {
    //         this.pay_accountList = res.data.res_content;
    //       } else {
    //         this.$message({
    //           type: "error",
    //           message: res.data.res_message
    //         });
    //       }
    //     });
    //   }
    // },
    async handleCreate() {
      this.dialogFormVisible = true;
      this.type = 1;
      let order_type = this.listQuery.order_type;
      if (order_type === "0") {
        //!业务类型是0 文本框,业务类型是1 选择框
        await this.getPayer();
      } else if (order_type === "1") {
        await this.handleCommonCusRequest();
      } else {
        this.payerList = [];
      }
      this.$nextTick(() => {
        this.formdata = Object.assign({}, {}); // copy obj
        // 下拉框默认填充第一项
        if (order_type === "0") {
          if (this.payerList.length > 0) {
            this.$set(this.formdata, "customer_id", this.payerList[0].id);
          }
        } else {
          this.$set(this.formdata, "customer_id", "");
        }
        if (this.currencylist.length > 0) {
          this.$set(this.formdata, "pay_currency", this.currencylist[0].value);
        }
        if (order_type === "0") {
          if (this.bankList.length > 0) {
            this.$set(
              this.formdata,
              "pay_company_account",
              this.bankList[0].account_no
            );
          }
          if (this.receiveList.length > 0) {
            this.$set(this.formdata, "receive_code", this.receiveList[0].value);
          }
        } else {
          this.$set(this.formdata, "pay_company_account", "433873845922");
          this.$set(this.formdata, "receive_code", "1");
        }

        this.$refs["send"].resetFields();
      });
    },
    async handleEdit(item) {
      this.dialogFormVisible = true;
      this.type = 2;
      let order_type = this.listQuery.order_type;
      if (order_type === "0") {
        //!业务类型是0 文本框,业务类型是1 选择框
        await this.getPayer();
      } else if (order_type === "1") {
        await this.handleCommonCusRequest();
      } else {
        this.payerList = [];
      }
      this.$nextTick(() => {
        this.$refs["send"].resetFields();
        if (order_type === "0") {
          let upload_file_list = item.upload_file_list;
          let photo_list = [];
          upload_file_list.forEach(element => {
            photo_list.push(element.file_url);
          });
          item.photo_list = photo_list.join(",");
        } else if (order_type === "1") {
          item.photo_list = "";
        }
        this.formdata = Object.assign({}, item); // copy obj
      });
    },
    //!根据业务类型1请求客户名称
    async handleCommonCusRequest() {
      await GetAdsAgency().then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          let arr = [];
          data.forEach(item => {
            let obj = {};
            obj.id = item.id;
            obj.seller_nickname = item.company_name;
            arr.push(obj);
          });
          this.payerList = Object.assign([], arr);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //
    //!业务类型为0付款方下拉
    async getPayer() {
      await GetFxCustomerList().then(res => {
        if (res.data.res_status_code == 0) {
          this.payerList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 上传文件
    changeFile(i) {
      this.$set(this.formdata, "photo_list", i);
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          if (this.listQuery.order_type === "0") {
            let photo_list = formdata.photo_list;
            photo_list = photo_list.split(",");
            let upload_file_list = [];
            photo_list.forEach(element => {
              upload_file_list.push({ file_url: element });
            });
            formdata.upload_file_list = upload_file_list;
          } else if (this.listQuery.order_type === "1") {
            formdata.upload_file_list = "";
          }
          formdata.order_type = this.listQuery.order_type;
          formdata.pay_custom_code = formdata.customer_id;
          this.isCanSave = false;
          SavePaymentRecord(formdata).then(response => {
            this.isCanSave=true;
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }
      });
    },
    // 点击认领按钮
    async handleClaim(item) {
      // this.formdata = Object.assign({}, item); // copy obj
      // this.formdata.is_claimed = 1;
      // this.formdata.pay_is_claimed = 1;
      // 认领得接口客户根据业务类型进行选择
      let order_type = this.listQuery.order_type;
      if (order_type === "0") {
        //!业务类型是0 文本框,业务类型是1 选择框
        await this.getPayer();
      } else if (order_type === "1") {
        await this.handleCommonCusRequest();
      } else {
        this.payerList = [];
      }
      this.dialogVisibleCla = true;
      // 初始化
      this.domains = [
        {
          paymentType: "", // 款型类型
          oddNumber: "", // 单号
          paidInAmount: "", // 收款金额
          unpaidAmount: "", // 未受金额
          rmbAmount: "", // rmb金额
          flagAumount: false, // 显示当前的未收金额和人民币金额组
          typeAumount: null, // 具体显示
          key: Date.now()
        }
      ];
      this.forClum.paid_in = item.pay_price; // 实收金额
      this.forClum.pay_currency = item.pay_currency; // 币种
      this.forClum.customer_id = item.customer_id; // 客户
      this.claCurrency = item.pay_currency; // 币种
      this.claPay_no = item.pay_no; // 支付单号
      this.claReceive_code = item.receive_code; // 收款方编码
      this.id = item.id; // 行id
    },
    // 确认到账
    handleConfirm(row) {
      this.dialogVisibleConfirm = true;
      this.confirmForm.received_amount = row.received_amount;
      this.confirmForm.id = row.id;
      this.confirmForm.pay_man = row.pay_man;
      this.confirmForm.received_time = "";
    },
    // 确认到账dialog 确定按钮
    handleConfirmY() {
      ConfirmPaymentRecord(this.confirmForm).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogVisibleConfirm = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 点击认领提交按钮
    handleSubmitSure() {
      // 判断所有必填项
      if (!this.forClum.customer_id) {
        return this.$message({
          type: "error",
          message: "请选择客户！"
        });
      }
      // 判断款项类型等必填项
      let flag = true;
      let list = [];
      this.domains.forEach(item => {
        if (!item.paymentType || !item.paidInAmount) {
          flag = false;
        }
        if (item.paymentType == "REF01" || item.paymentType == "SAL00") {
          if (!item.oddNumber) {
            flag = false;
          }
        }
        let obj = {};
        obj.trade_no = item.oddNumber; // 单号
        obj.receive_amount = Number(item.paidInAmount); // 收款金额
        if (item.paymentType == "SAL00") {
          obj.original_unpaid = Number(item.unpaidAmount);
        } else {
          obj.original_unpaid = 0;
        }
        obj.receive_amount_type = item.paymentType;
        list.push(obj);
      });
      if (!flag) {
        return this.$message({
          type: "error",
          message: "请完善所有要填写的信息！"
        });
      }

      let input = {
        custom_payment_record_tbl: {
          id: this.id,
          pay_no: this.claPay_no,
          pay_price: this.forClum.paid_in,
          customer_id: this.forClum.customer_id,
          receive_code: this.claReceive_code,
          pay_currency: this.claCurrency
        },
        amounts_payable_trade_data: list
      };
      // 调用接口
      SaveMatchData(input).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "认领成功!"
          });
          this.dialogVisibleCla = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 根据单号查询货款金额
    handleSearch(item) {
      // 根据单号和退款单号查询
      if (item.oddNumber) {
        // 退款单号查询
        if (item.paymentType == "REF01") {
          let refund_currency = this.claCurrency;
          GetRefundTradeData({
            refund_trade_no: item.oddNumber, // 单号
            refund_currency: refund_currency // 币种
          }).then(res => {
            if (res.data.res_status_code == 0) {
              let data = res.data.res_content[0];
              item.paidInAmount = data.actual_refund_amount; // 收款金额赋值
              item.rmbAmount = data.default_amount; // 人民币金额赋值
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          GetTradeData({
            trade_no: item.oddNumber //单号
          }).then(res => {
            if (res.data.res_status_code == 0) {
              let data = res.data.res_content;
              item.paidInAmount = data.trade_init_amount; // 实收金额
              item.unpaidAmount = data.original_unpaid; // 未受金额
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        }
      } else {
        return;
      }
    },
    // 添加应收按钮
    handleAddReceive() {
      let obj = {
        paymentType: "", // 款型类型
        oddNumber: "", // 单号
        paidInAmount: "", // 收款金额
        unpaidAmount: "", // 未受金额
        rmbAmount: "", // rmb金额
        key: Date.now()
      };
      this.domains.push(obj);
    },
    // 删除按钮
    removeDomain(a) {
      let index = this.domains.indexOf(a);
      if (index != -1) {
        this.domains.splice(index, 1);
      }
    },
    // 选择货款类型
    handleChange(val, a) {
      a.oddNumber = "";
      a.paidInAmount = "";
      a.unpaidAmount = "";
      a.rmbAmount = "";
      let index = this.domains.indexOf(a);
      this.domains.forEach((item, i) => {
        if (index == i) {
          if (val == "SAL00") {
            item.flagAumount = true;
            item.typeAumount = "1";
          } else if (val == "REF01") {
            item.flagAumount = true;
            item.typeAumount = "2";
          } else {
            item.flagAumount = false;
            item.typeAumount = null;
          }
        }
      });
    },
    // 查看认领
    handleLook(row) {
      let pay_no = row.pay_no;
      this.dialogVisibleClaLook = true;
      this.loadingClaLook = true;
      GetFXTradesPayDataByPayNo({
        pay_no
      }).then(res => {
        this.loadingClaLook = false;
        if (res.data.res_status_code == 0) {
          this.claListLook = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    handleDetail(item) {
      this.dialogTableVisible = true;
      GetTradesRateAmountDetail({ trade_no: item }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          this.sku_detail = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row;
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["pay_price"] = data.map(item => Number(item["pay_price"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "单页合计：";
          return;
        }
        switch (column.property) {
          case "pay_price":
            sums[index] = this.sum(values["pay_price"]);
            sums[index] = this.amountFormat(sums[index]);
            break;

          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    handleLinkToSign() {
      this.$router.push({
        name: "initiatingSignature"
      });
    },
    amountFormat,
    number_format
  }
};
</script>

<style scoped lang="scss">
.bomCon {
  padding-top: 25px;
  border-top: 1px solid #dcdfe6;
}
.mt-10 {
  margin-top: 10px;
}
.mt-15 {
  margin-top: 15px;
}
.itlist {
  border-bottom: 1px solid #dcdfe6;
  padding-bottom: 15px;
}
.listArr {
  max-height: 450px;
  overflow: auto;
}
 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
</style>