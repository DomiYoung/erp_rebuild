<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.customerNo" placeholder="请输入财务编码/供应商编码" clearable filterable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.provider_name" placeholder="供应商简称" clearable filterable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.merchant_name" placeholder="主体" clearable filterable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.brand_type" clearable filterable placeholder="归属品牌类型" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" >
        <el-option v-for="item in brand_typeList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.cooperation_status" clearable filterable placeholder="合作类别" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in cooperation_statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.payment_type" clearable filterable placeholder="结算方式" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in settlementMethod" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.invoice_way" clearable filterable placeholder="开票方式" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in invoiceWayList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.status" filterable placeholder="状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>

      <!-- <el-select v-trim v-model="listQuery.is_installment" clearable filterable placeholder="是否分期" style="width:150px" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_installment" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.account_period" clearable filterable placeholder="到账天数" class="filter-item" style="width:150px" @keyup.enter.native="handleFilter">
        <el-option v-for="item in account_period" :key="item.value" :label="item.name+'天'" :value="item.value"/>
      </el-select> -->
      <!--<el-checkbox label='只看计入考核' v-trim v-model='listQuery.assess_flag' true-label='Y' false-label='N' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>-->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
    </div>

    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-class-name="tableRowClassName"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="财务编码" fixed width="100" sortable="custom" prop="nc_customer_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.nc_customer_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客户主体" width="300" sortable="custom" prop="provider_name" fixed align="left">
        <template slot-scope="scope">
          <div class="flex_between_center">
            <div>
              <el-tag v-if="scope.row.name_type==1" type="success">个人</el-tag>
              <el-tag v-if="scope.row.name_type==0" type="primary">公司</el-tag>
              <span>{{ scope.row.merchant_name }}</span>
            </div>
            <i v-if="scope.row.nc_customer_no" class="el-icon-success minuscolor" title="验证通过"></i>
            <i v-else-if="scope.row.status==2" class="el-icon-more addcolor" title="待验证"></i>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="合同" width="170" sortable="custom" prop="contracts" align="left">
        <template slot-scope="scope">
          <div class="flex_between_center">
            <div>
              <el-popover v-if="scope.row.comtractDatas && scope.row.comtractDatas.length > 1" placement="bottom" trigger="hover">
                <div v-for="temp in scope.row.comtractDatas" :key="temp.contract_no">
                  <div>
                    <span v-if="temp.merchant_name_us" class="minuscolor">({{ temp.merchant_name_us }})</span>
                    <ContractFile :contract-no="`${temp.contract_no},`" />
                  </div>
                </div>
                <span slot="reference" class="minuscolor pointer">
                  ({{ scope.row.comtractDatas.length }}){{ scope.row.comtractDatas[0].contract_no }}
                </span>
              </el-popover>
              <div v-if="scope.row.comtractDatas && scope.row.comtractDatas.length === 1">
                <ContractFile :contract-no="`${scope.row.comtractDatas[0].contract_no},`" />
              </div>
            </div>
            <div class="flex_end_center">
              <i v-if="scope.row.has_contract=='1'" class="el-icon-s-check minuscolor" title="签署中"></i>
              <i v-if="scope.row.has_contract=='0'" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="合同有效期" width="170" sortable="custom" prop="contracts" align="left">
        <template slot-scope="scope">
          <span v-if="+scope.row.is_expire === 1" class="inline-block text-center" style="width: 100%;">合同已终止</span>
          <span v-if="scope.row.start_sign_time && scope.row.expire_time && scope.row.is_expire != 1" class="text-center block">
            <span>{{ parseTime(scope.row.start_sign_time,'{y}-{m}-{d}') }}</span>
            <span>至</span>
            <span>{{ parseTime(scope.row.expire_time,'{y}-{m}-{d}') }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="企业类型" width="100" sortable="custom" prop="enterprises_type" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.enterprises_type==0" type="primary">境内</el-tag>
          <el-tag v-if="scope.row.enterprises_type==1" type="success">境外</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" sortable="custom" prop="status" width="100" align="center">
        <template slot-scope="scope">
          <!-- <el-tag type='primary' v-if="scope.row.status==0">待业务审核</el-tag> -->
          <el-tag v-if="scope.row.status==2" type="success">待财务审核</el-tag>
          <el-tag v-if="scope.row.status==5" type="success">验证通过</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="供应商编码" sortable="custom" prop="provider_no" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.provider_no }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="供应商简称" sortable="custom" prop="provider_name" width="210" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.provider_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="供应商类型" sortable="custom" prop="is_purchase" width="120" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.is_purchase">采购供应商</span>
          <span v-if="scope.row.is_forwarder">货代供应商</span>
          <span v-if="scope.row.is_outsource">委外供应商</span>
        </template>
      </el-table-column>
      <el-table-column label="归属品牌类型" sortable="custom" prop="is_purchase" width="140" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合作类别" sortable="custom" prop="is_purchase" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.cooperation_status_name }}</span>

        </template>
      </el-table-column>
      <el-table-column label="结算方式" sortable="custom" prop="payment_type_name" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.payment_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="开票方式" sortable="custom" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_way_name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="是否分期" width="120" sortable="custom" prop="is_installment" align="center" >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_installment=='1'" type="primary">分期</el-tag>
          <el-tag v-if="scope.row.is_installment=='2'" type="success ">不分期</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="账期" width="85" sortable="custom" prop="account_period" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.account_period">{{ scope.row.account_period }}天</span>
        </template>
      </el-table-column> -->
      <el-table-column :show-overflow-tooltip="true" label="备注" width="120" sortable="custom" prop="remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" width="150" sortable="custom" prop="create_user_name" align="center">
        <template slot-scope="scope">
          <div class="flex_center_center flex_column">
            <span>{{ scope.row.create_user_name }}</span>
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="更新人" width="150" sortable="custom" prop="update_user_name" align="center">
        <template slot-scope="scope">
          <div class="flex_center_center flex_column">
            <span>{{ scope.row.update_user_name }}</span>
            <span>{{ parseTime(scope.row.update_time) }}</span>
          </div>
        </template>
      </el-table-column>

    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="checkPermissionByMeta('edit',this.$route.meta.page_functions)=='9'?false:true" size="mini" icon="el-icon-edit-outline" @click.native="handleDetail(activeTableRow,2)">
          <span> 编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow,3)">
          <span> 查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="(checkPermission(['admin','developer'])||checkPermission(['finance']))&&activeTableRow.status==2?false:true" size="mini" icon="el-icon-check" @click.native="handleCheck(activeTableRow)">
          <span> 财务审核</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="checkPermissionByMeta('CategorySet',this.$route.meta.page_functions)=='9'?false:true" size="mini" icon="el-icon-setting" @click.native="handleCategorySetting(activeTableRow)">
          <span> 类别设置</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.provider_no" title="操作日志" show-type="text" type="provider_edit" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    <el-dialog :visible.sync="categoryVisable" :close-on-click-modal="false" :append-to-body="true" title="类别设置" width="500px">
      <el-form ref="form" :model="categoryForm" label-position="right" label-width="110px">
        <el-form-item label="归属品牌类型" prop="brand_type">
          <el-select v-trim v-model="categoryForm.brand_type" clearable filterable placeholder="归属品牌类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" >
            <el-option v-for="item in brand_typeList" :key="item.value" :label="item.name" :value="parseInt(item.value)"/>
          </el-select>
        </el-form-item>
        <el-form-item label="合作类别" prop="biz_customer_id">
          <el-select v-trim v-model="categoryForm.cooperation_status" clearable filterable placeholder="合作类别" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in cooperation_statusList" :key="item.value" :label="item.name" :value="parseInt(item.value)"/>
          </el-select>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="categoryVisable = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitCategory()">确定</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="dialogFormVisible" :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" top="2vh" width="1300px">
      <div v-loading="detailLoading" style="max-height:730px;overflow:auto">
        <el-form ref="send" :rules="formdata.is_disabled=='0'?rules:rules1" :model="formdata" label-position="right" label-width="110px" class="rateFormData">
          <el-row>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="客户主体" prop="biz_customer_id">
                <ChooseMain :nc-id.sync="formdata.biz_customer_id" :nc-name.sync="formdata.merchant_name" :enterprises-type.sync="formdata.enterprises_type" :is-can-edit="type==1||(type==2 && !formdata.biz_customer_id)" @select="selectHandle" />
              </el-form-item>
            </el-col>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="供应商简称" prop="provider_name">
                <el-input v-trim v-model="formdata.provider_name" type="text" placeholder="供应商简称"/>
              </el-form-item>
            </el-col>
            <!--  字段下拉 -->
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="收款币种" prop="currency">
                <el-select v-trim v-model="formdata.currency" placeholder="请选择收款币种" style="width:100%;">
                  <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="停用状态" prop="is_disabled">
                <el-switch v-trim v-model="formdata.is_disabled" active-text="可用" inactive-text="停用" active-value="0" inactive-value="1" @change="changeDisabled"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12" style="padding:0 10px 0 0 ">
              <el-form-item label="供应商类型" prop="is_forwarder">
                <div class="flex_start_center">
                  <el-checkbox v-trim v-model="formdata.is_purchase" :true-label="1" :false-label="0">采购供应商</el-checkbox>
                  <el-checkbox v-trim v-model="formdata.is_forwarder" :true-label="1" :false-label="0">货代公司</el-checkbox>
                  <el-checkbox v-trim v-model="formdata.is_outsource" :true-label="1" :false-label="0">委外公司</el-checkbox>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="归属品牌类型" prop="brand_type">
                <el-select v-trim v-model="formdata.brand_type" clearable filterable placeholder="归属品牌类型" class="w100">
                  <el-option v-for="item in brand_typeList" :key="item.value" :label="item.name" :value="parseInt(item.value)"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24" style="padding:0 10px 0 0 ">
              <el-form-item label="备注" prop="remark">
                <el-input v-trim v-model="formdata.remark" type="text" placeholder="备注"/>
              </el-form-item>
            </el-col>
          </el-row>
          <ChooseContact ref="chooseContact" :height="height" :contract-ids.sync="formdata.contract_ids" :contract-nos.sync="formdata.contracts" :merchant_name.sync="formdata.merchant_name" />
          <!-- 结算配置 -->
          <el-divider content-position="left">
            <!-- 结算配置 -->
          </el-divider>
          <el-row style="margin:10px 0 0 0">
            <el-col :span="24">
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="settle_way" label-width="110px" label="结算方式" prop="settle_way">
                    <!-- 修改版 -->
                    <el-radio v-trim v-for="(item,index) in settlementMethod" :key="index" v-model="settle_config.settle_way" :label="item.value">{{ item.name }}</el-radio>
                  </el-form-item>
                </el-col>
                <el-col v-show="settle_config.settle_way==1" :span="8" style="margin-top：10px">
                  <el-form-item label-width="110px" label="预付比例" prop="pre_pay_rate">
                    <el-select v-trim v-model="settle_config.pre_pay_rate_type" placeholder="请选择" @change="handleChangePrePayRateType($event,'customComparisonColumn','pre_pay_rate')">
                      <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                    </el-select>
                    <el-input-number v-trim v-model="settle_config.pre_pay_rate" :precision="0" :min="0" :controls="false" :max="100" :disabled="customComparisonColumn" placeholder="请输入比例" class="inputNum inputRate" @change="handleChangePrePayRate" />
                    <span class="rateAppend">%</span>
                  </el-form-item>
                </el-col>
                <el-col v-show="settle_config.settle_way==1" :span="6">
                  <el-form-item label-width="110px" label="尾款比例">
                    <el-input v-trim v-model="settle_config.balance_pay_rate" disabled class="wth_120px" type="number" >
                      <template slot="append">%</template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col v-show="settle_config.settle_way==2" :span="8">
                  <el-form-item label-width="110px" label="超收比例">
                    <el-select v-trim v-model="settle_config.excess_rate_type" placeholder="请选择" @change="handleChangePrePayRateType($event,'excessColumn','excess_rate')">
                      <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                    </el-select>
                    <el-input-number v-trim v-model="settle_config.excess_rate" :precision="0" :min="0" :controls="false" :max="100" :disabled="excessColumn" placeholder="请输入比例" class="inputNum inputRate"/>
                    <span class="rateAppend">%</span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row v-show="settle_config.settle_way==1" >
                <el-col :span="8">
                  <el-form-item label-width="110px" label="预付结算比例">
                    <el-select v-trim v-model="settle_config.prepayment_pay_rate_type" placeholder="请选择" @change="handleChangePrePayRateType($event,'prepaymentColumn','prepayment_pay_rate')">
                      <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                    </el-select>
                    <el-input-number v-trim v-model="settle_config.prepayment_pay_rate" :precision="0" :min="0" :controls="false" :max="100" :disabled="prepaymentColumn" placeholder="请输入比例" class="inputNum inputRate"/>
                    <span class="rateAppend">%</span>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label-width="110px" label="超收比例">
                    <el-select v-trim v-model="settle_config.excess_rate_type" placeholder="请选择" @change="handleChangePrePayRateType($event,'excessColumn','excess_rate')">
                      <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                    </el-select>
                    <el-input-number v-trim v-model="settle_config.excess_rate" :precision="0" :min="0" :controls="false" :max="100" :disabled="excessColumn" placeholder="请输入比例" class="inputNum inputRate"/>
                    <span class="rateAppend">%</span>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-col>
          </el-row>
          <el-row>
            <el-col>
              <el-form-item label-width="110px" label="开票方式" prop="invoice_way">
                <el-radio v-trim v-for="(item,index) in invoiceWayList" :key="index" v-model="formdata.invoice_way" :label="item.value">{{ item.name }}</el-radio>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 对账配置 -->
          <CheckingConfig ref="checkingConfig" :height="height" :checking_config.sync="formdata.checking_config" :deleted_checking_list.sync="formdata.deleted_checking_list" />
          <el-divider content-position="left">收款账户信息</el-divider>
          <CommonTable
            ref="commonTable"
            :list-loading="CommonListLoading"
            :list="formdata.bank_account_list"
            :total="0"
            field-conf-method="NoPlatformAccount"/>
          <el-divider content-position="left">联系信息</el-divider>
          <CommonTable
            ref="commonTable"
            :list-loading="CommonListLoading"
            :list="formdata.contact_list"
            :total="0"
            field-conf-method="ContactsList"/>
            <!-- <el-row v-for="(a,index) in formdata.contact_list" :key="'contact_list_'+index" style="margin:10px 0 0 0">
            <el-col :span="22">
              <el-row>
                <el-col :span="6">
                  <el-form-item label-width="110px" label="联系人">
                    <el-input v-trim v-model="a.contact" type="text" placeholder="请输入联系人" clearable/>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label-width="110px" label="电话">
                    <el-input v-trim v-model="a.mobile" type="text" placeholder="请输入联系人手机号/座机号" clearable/>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label-width="110px" label="联系地址">
                    <el-input v-trim v-model="a.address" type="text" placeholder="请输入联系地址" clearable/>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label-width="110px" label="邮箱">
                    <el-input v-trim v-model="a.email" type="text" placeholder="请输入联系邮箱" clearable/>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label-width="110px" label="微信号">
                    <el-input v-trim v-model="a.wechat" type="text" placeholder="请输入联系微信号" clearable/>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-col>
            <el-col :span="2">
              <el-button v-waves style="margin-left:20px;" class="filter-item" type="danger" @click="handleDeleteContact(a)">X</el-button>
            </el-col>
          </el-row> -->
        </el-form>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>

    <el-dialog v-if="dialogFormVisible1" :title="'详情'" :visible.sync="dialogFormVisible1" :close-on-click-modal="false" :append-to-body="true" top="2vh" width="1300px">
      <div style="max-height:730px;overflow:auto">
        <el-form ref="send" :rules="rules" :model="formdata" disabled label-position="right" label-width="110px">
          <el-row>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="客户主体" prop="biz_customer_id">
                <ChooseMain :nc-id.sync="formdata.biz_customer_id" :nc-name.sync="formdata.merchant_name" :enterprises-type.sync="formdata.enterprises_type" :is-can-edit="false" />
              </el-form-item>
            </el-col>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="供应商简称" prop="provider_name">
                <el-input v-trim v-model="formdata.provider_name" type="text" placeholder="供应商简称" disabled/>
              </el-form-item>
            </el-col>
            <!--  字段下拉 -->
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="收款币种" prop="currency">
                <el-select v-trim v-model="formdata.currency" placeholder="请选择收款币种" style="width:100%;" disabled>
                  <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="停用状态" prop="is_disabled">
                <el-switch v-trim v-model="formdata.is_disabled" disabled active-text="可用" inactive-text="停用" active-value="0" inactive-value="1"/>
              </el-form-item>
            </el-col>
            <!--  字段下拉 -->
            <!-- <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="付款方式" prop="payment_type">
                <el-select v-trim v-model="formdata.payment_type" clearable filterable placeholder="付款方式" disabled>
                  <el-option v-for="item in payment_type" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col> -->
          </el-row>
          <el-row>
            <!-- <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="是否分期付款" prop="is_installment">
                <el-switch v-trim v-model="formdata.is_installment" :active-value="1" :inactive-value="2" disabled active-text="分期" inactive-text="不分期"/>
              </el-form-item>
            </el-col>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="账期" prop="account_period">
                <el-select v-trim v-model="formdata.account_period" clearable filterable placeholder="账期" disabled>
                  <el-option v-for="item in account_period" :key="item.value" :label="item.name+'天'" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            -->
            <el-col :span="12" style="padding:0 10px 0 0 ">
              <el-form-item label="供应商类型" prop="is_forwarder">
                <div class="flex_start_center">
                  <el-checkbox v-trim v-model="formdata.is_purchase" :true-label="1" :false-label="0">采购供应商</el-checkbox>
                  <el-checkbox v-trim v-model="formdata.is_forwarder" :true-label="1" :false-label="0">货代公司</el-checkbox>
                  <el-checkbox v-trim v-model="formdata.is_outsource" :true-label="1" :false-label="0">委外公司</el-checkbox>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="归属品牌类型" prop="brand_type">
                <el-select v-trim v-model="formdata.brand_type" clearable filterable placeholder="归属品牌类型" disabled >
                  <el-option v-for="item in brand_typeList" :key="item.value" :label="item.name" :value="parseInt(item.value)"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <!-- <el-col v-if="formdata.is_purchase" :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="最小采购量" prop="min_purchase_num">
                <el-input v-trim v-model="formdata.min_purchase_num" disabled type="text" placeholder="最小采购量"/>
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.is_purchase" :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="采购周期" prop="purchase_cycle_days">
                <el-input v-trim v-model="formdata.purchase_cycle_days" disabled type="text" placeholder="采购周期"/>
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.is_purchase" :span="6" style="padding:0 10px 0 0 ">
              <el-form-item label="到货周期" prop="arrive_cycle_days">
                <el-input v-trim v-model="formdata.arrive_cycle_days" disabled type="text" placeholder="到货周期"/>
              </el-form-item>
            </el-col>-->
          </el-row>

          <el-row>
            <el-col :span="24" style="padding:0 10px 0 0 ">
              <el-form-item label="备注" prop="remark">
                <el-input v-trim v-model="formdata.remark" disabled type="text" placeholder="备注"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-tabs v-trim v-model="activeName">
            <el-tab-pane label="结算方式" name="one">
              <el-row style="margin:10px 0 0 0" class="rateFormData">
                <el-col :span="24">
                  <el-row>
                    <el-col :span="8">
                      <el-form-item label-width="110px" label="结算方式" prop="settle_way">
                        <el-radio v-trim v-for="(item,index) in settlementMethod" :key="index" v-model="settle_config.settle_way" :label="item.value">{{ item.name }}</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col v-show="settle_config.settle_way==1" :span="8" style="margin-top：10px">
                      <el-form-item label-width="110px" label="预付比例">
                        <el-select v-trim v-model="settle_config.pre_pay_rate_type" placeholder="请选择">
                          <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                        </el-select>
                        <el-input-number v-trim v-model="settle_config.pre_pay_rate" :min="0" :controls="false" :max="100" disabled class="inputNum inputRate"/>
                        <span class="rateAppend">%</span>
                      </el-form-item>
                    </el-col>
                    <el-col v-show="settle_config.settle_way==1" :span="6">
                      <el-form-item label-width="110px" label="尾款比例">
                        <el-input v-trim v-model="settle_config.balance_pay_rate" disabled type="number" class="wth_120px">
                          <template slot="append">%</template>
                        </el-input>
                      </el-form-item>
                    </el-col>
                    <el-col v-show="settle_config.settle_way==2" :span="8">
                      <el-form-item label-width="110px" label="超收比例">
                        <el-select v-trim v-model="settle_config.excess_rate_type" placeholder="请选择" @change="handleChangePrePayRateType($event,'excessColumn','excess_rate')">
                          <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                        </el-select>
                        <el-input-number v-trim v-model="settle_config.excess_rate" :min="0" :controls="false" :max="100" :disabled="excessColumn" placeholder="请输入比例" class="inputNum inputRate"/>
                        <span class="rateAppend">%</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row v-if="settle_config.settle_way==1">
                    <el-col :span="8">
                      <el-form-item label-width="110px" label="预付结算比例">
                        <el-select v-trim v-model="settle_config.prepayment_pay_rate_type" placeholder="请选择">
                          <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                        </el-select>
                        <el-input-number v-trim v-model="settle_config.prepayment_pay_rate" :min="0" :controls="false" :max="100" disabled class="inputNum inputRate"/>
                        <span class="rateAppend">%</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label-width="110px" label="超收比例">
                        <el-select v-trim v-model="settle_config.excess_rate_type" placeholder="请选择">
                          <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"/>
                        </el-select>
                        <el-input-number v-trim v-model="settle_config.excess_rate" :min="0" :controls="false" :max="100" disabled class="inputNum inputRate"/>
                        <span class="rateAppend">%</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="8">
                      <el-form-item label-width="110px" label="开票方式" prop="invoice_way">
                        <el-radio v-trim v-for="(item,index) in invoiceWayList" :key="index" v-model="formdata.invoice_way" :label="item.value">{{ item.name }}</el-radio>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-col>

              </el-row>
            </el-tab-pane>

            <el-tab-pane label="合同号" name="first">
              <ChooseContact ref="chooseContact" :is-show-title="false" :is-can-edit="false" :height="height" :contract-ids.sync="formdata.contractIds" :contract-nos.sync="formdata.contracts" />
            </el-tab-pane>
            <el-tab-pane label="对账配置" name="second">
              <CheckingConfig ref="checkingConfig" :is-show-title="false" :is-can-edit="false" :height="height" :checking_config.sync="formdata.checking_config" />
            </el-tab-pane>
            <el-tab-pane label="收款账号" name="third">
              <CommonTable
                ref="commonTable"
                :list="formdata.bank_account_list"
                :total="0"
                field-conf-method="NoPlatformAccount"/>
            </el-tab-pane>
            <el-tab-pane label="联系方式" name="fourth">
              <el-table ref="table" :key="1" :data="formdata.contact_list" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
                <el-table-column label="联系人" prop="contact" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.contact }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="电话" prop="mobile" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.mobile }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="联系地址" prop="address" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.address }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="邮箱" prop="email" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.email }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="微信号" prop="wechat" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.wechat }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="客户主体" name="fifth">
              <el-table ref="tablemerchant" :data="merchantlist" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
                <el-table-column label="客户主体" width="250" prop="name" align="left">
                  <template slot-scope="scope">
                    <div class="flex_between_center">
                      <div>
                        <el-tag v-if="scope.row.name_type==1" type="success">个人</el-tag>
                        <el-tag v-if="scope.row.name_type==0" type="primary">公司</el-tag>
                        <span>{{ scope.row.name }}</span>
                      </div>
                      <i v-if="scope.row.status==2" class="el-icon-more addcolor" title="待财务审核"></i>
                      <i v-if="scope.row.status==5" class="el-icon-success minuscolor" title="验证通过并推送NC"></i>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="财务编码" width="65" prop="nc_customer_no" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.nc_customer_no }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="是否境外" width="65" prop="enterprises_type" align="center">
                  <template slot-scope="scope">
                    <el-tag v-if="scope.row.enterprises_type=='0'" type="primary">境内</el-tag>
                    <el-tag v-if="scope.row.enterprises_type=='1'" type="primary">境外</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="法人姓名" width="65" prop="legal_person_name" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.legal_person_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="注册号/统一社会信用代码" width="150" prop="registration_no" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.registration_no }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="注册地" prop="registration" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.registration }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="营业期限" width="80" prop="period_start" align="left">
                  <template slot-scope="scope">
                    <p class="mg_0">{{ parseTime(scope.row.period_start,'{y}-{m}-{d}') }}</p>
                    <p class="mg_0">{{ parseTime(scope.row.period_end,'{y}-{m}-{d}') }}</p>
                  </template>
                </el-table-column>
                <el-table-column label="公司类型" width="70" prop="type_dscrb" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.type_dscrb }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="营业执照" width="75" prop="business_license" align="left">
                  <template slot-scope="scope">
                    <a v-if="scope.row.business_license" :href="baseurl+scope.row.business_license" target="view_window">
                    <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
                  </template>
                </el-table-column>
                <el-table-column label="是否一般纳税人" width="140" prop="is_general_tax" align="center">
                  <template slot-scope="scope">
                    <el-tag v-if="scope.row.is_general_tax==1" type="primary">是</el-tag>
                    <el-tag v-if="scope.row.is_general_tax==2" type="primary">否</el-tag>
                    <a v-if="scope.row.qualification" :href="baseurl+scope.row.qualification" target="view_window">
                    <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
          </el-tabs>
        </el-form>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">关闭</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import {
  GetProviderListByCondition,
  SaveProvider,
  DeleteProvider,
  GetBankAccountByProviderNo,
  DeteleBankAccountById,
  AuditProvider,
  DeteleContactById,
  GetProviderDetail,
  SetProviderBrandAndCooperation
} from '@/api/stockcontrol'
import { GetBaseDataByCodetype, GetBaseDataByCodetypeInt } from '@/api/common'
import checkPermission from '@/utils/permission' // 权限判断函数
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination\
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'
import {
  EexcuteDataSource
} from '@/api/system'
import ChooseMain from '@/components/ChooseMain' // 客户主体
import ChooseContact from './components/ChooseContact'
import CheckingConfig from './components/CheckingConfig'
import ContractFile from '@/components/ContractFile'
import {
  GetCompanyArchiveDetails// 保存
} from '@/api/media'
export default {
  name: 'SuppliersList',
  components: {
    Pagination,
    Contextmenu,
    Log,
    ChooseMain,
    ChooseContact,
    CheckingConfig,
    ContractFile,
    CommonTable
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
    var validateIsForwarder = (rule, value, callback) => {
      if (!this.formdata.is_purchase && !this.formdata.is_forwarder && !this.formdata.is_outsource) {
        callback(new Error('请至少选择一个供应商类型'))
      } else {
        callback()
      }
    }
    var validateIsSettle_way = (rule, value, callback) => {
      if (!this.settle_config.settle_way) {
        callback(new Error('请至少选择一个结算方式'))
      } else {
        callback()
      }
    }
    var validateISet_account_way = (rule, value, callback) => {
      if (!this.settle_config.set_account_way) {
        callback(new Error('请选择立账方式'))
      } else {
        callback()
      }
    }
    return {
      baseInfo: {},
      balance: '',
      name: [
        { required: true, message: '请输入活动名称' }, // 'blur'是鼠标失去焦点的时候会触发验证
        { min: 3, max: 5, message: '长度在 3 到 5 个字符' }
      ],
      detailedSettlement: [], // 详情
      customComparisonColumn: true, // 自定义预付比列开启状态
      prepaymentColumn: true, // 自定义预付结算比列开启状态
      excessColumn: true, // 自定义超收比列开启状态
      customPrepaymentRatio: '', // 自定义预付比列
      settlementMethod: [], // 结算方式
      invoiceWayList: [], // 开票方式
      theWayOfMakingMoney: [], // 立款方式
      basisOfAccountEstablishment: [], // 立账基准
      settle_config: {},
      CommonListLoading: false,
      radio: '', // 付款前/付款后
      // 比例
      options: [
        { value: '0.1', label: '10%' },
        { value: '0.2', label: '20%' },
        { value: '0.3', label: '30%' },
        { value: '0.4', label: '40%' },
        { value: '0.5', label: '50%' },
        { value: '0.6', label: '60%' },
        { value: '0.7', label: '70%' },
        { value: '0.8', label: '80%' },
        { value: '0.9', label: '90%' },
        { value: '1', label: '100%' },
        { value: ' ', label: '自定义预付比例' }
      ],
      baseurl: process.env.BASE_CDN_API,
      activeTableRow: {},
      categoryForm: {
        brand_type: '',
        cooperation_status: ''
      },
      activeIndex: 0,
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        // assess_flag: "Y",
        status: -1

      }, // 搜索条件
      list: [],
      payment_type: [],
      currencyList: [], // 币种optionlist
      account_period: [], // 账期的option
      dialogFormVisible: false,
      dialogFormVisible1: false,
      categoryVisable: false,
      formdata: {},
      type: 1, // 1是新增，2是编辑，3是查看
      value: '',
      userinfo: {},
      name_type: [{ value: 0, label: '公司' }, { value: 1, label: '个人' }],
      enterprises_type: [
        { value: '0', label: '境内' },
        { value: '1', label: '境外' }
      ],
      status: [
        { value: -1, label: '状态(全部)' },
        { value: 2, label: '待财务审核' },
        { value: 5, label: '验证通过' }
      ],
      is_installment: [
        { value: '1', label: '分期' },
        { value: '2', label: '不分期' }
      ],
      rules: {
        biz_customer_id: [
          { required: true, message: '请选择客户主体', trigger: 'change' }
        ],
        provider_name: [
          { required: true, message: '请选择供应商名称', trigger: 'change' }
        ],
        currency: [
          { required: true, message: '请选择收款币种', trigger: 'change' }
        ],
        payment_type: [
          { required: true, message: '请选择付款方式', trigger: 'change' }
        ],
        account_period: [
          { required: true, message: '请选择账期', trigger: 'change' }
        ],
        is_forwarder: [
          { required: true, validator: validateIsForwarder, trigger: 'change' }
        ],
        min_purchase_num: [
          { required: true, message: '请填写最小采购量', trigger: 'change' }
        ],
        purchase_cycle_days: [
          { required: true, message: '请填写采购周期', trigger: 'change' }
        ],
        arrive_cycle_days: [
          { required: true, message: '请填写到货周期', trigger: 'change' }
        ],
        settle_way: [
          { required: true, validator: validateIsSettle_way, trigger: 'change' }
        ],
        brand_type: [
          { required: true, message: '前选择归属品牌类型', trigger: 'change' }
        ],
        set_account_way: [
          {
            required: true,
            validator: validateISet_account_way,
            trigger: 'change'
          }
        ],
        invoice_way: [
          { required: true, message: '请至少选择一个开票方式', trigger: 'change' }
        ]
      },
      rules1: {
        biz_customer_id: [
          { required: true, message: '请选择客户主体', trigger: 'change' }
        ],
        provider_name: [
          { required: true, message: '请选择供应商名称', trigger: 'change' }
        ],
        is_forwarder: [
          { required: true, validator: validateIsForwarder, trigger: 'change' }
        ],
        // set_account_way: [
        //   { required: true, message: '请填写立账方式', trigger: 'change' }
        // ],
        settle_way: [
          { required: true, validator: validateIsSettle_way, trigger: 'change' }
        ],
        set_account_way: [
          {
            required: true,
            validator: validateISet_account_way,
            trigger: 'change'
          }
        ],
        invoice_way: [
          { required: true, message: '请至少选择一个开票方式', trigger: 'change' }
        ]
      },
      activeName: 'one',
      customerNo: '',
      contact_list: [],
      bank_account_list: [],
      brand_typeList: [],
      cooperation_statusList: [],
      merchantlist: [],
      loading: false,
      submitLoading: false,
      detailLoading: false
    }
  },
  watch: {
    // 监听结算方式，如果有值，就清掉校验
    'settle_config.settle_way': {
      handler: function(val, oldval) {
        if (val) {
          this.$refs['send'] && this.$refs['send'].clearValidate(['settle_way'])
        }
      },
      deep: true
    }
  },
  created() {
    // 获取信息
    this.userinfo = this.$store.getters.userinfo
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    checkPermission,
    checkPermissionByMeta,
    // 预付比例输入框
    handleChangePrePayRateType($event, rateColumn, changeRate) {
      // 当输入框为自定义预付比例时候  将后面输入框开启
      this.$nextTick(() => {
        if ($event == ' ') {
          this[rateColumn] = false
        } else {
          this[rateColumn] = true
        }
        this.$set(this.settle_config, [changeRate], Number($event * 100))
        // 预付比例 需计算尾款比例
        if (changeRate === 'pre_pay_rate') {
          this.handleChangePrePayRate()
        }
      })
    },
    handleChangePrePayRate() {
      this.$set(
        this.settle_config,
        'balance_pay_rate',
        100 - Number(this.settle_config.pre_pay_rate)
      )
      this.$forceUpdate()
    },
    // 客商选择
    selectHandle(val) {
      console.log('111111111111111')
      this.getCompanyArchiveDetails(val)
    },
    // 获取银行信息接口
    getCompanyArchiveDetails(val) {
      this.CommonListLoading = true
      GetCompanyArchiveDetails({
        biz_customer_id: val
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.formdata.bank_account_list = response.data.res_content.bank_account_list
          this.formdata.contact_list = response.data.res_content.contact_list
        }
      }).finally(() => {
        this.CommonListLoading = false
      })
    },
    // 获取列表
    getList() {
      this.listLoading = true
      if (this.listQuery.customerNo) {
        if (this.listQuery.customerNo.indexOf('Q') > -1) {
          this.listQuery.nc_customer_no = this.listQuery.customerNo
          this.listQuery.provider_no = ''
        } else {
          this.listQuery.provider_no = this.listQuery.customerNo
          this.listQuery.nc_customer_no = ''
        }
      } else {
        this.listQuery.nc_customer_no = ''
        this.listQuery.provider_no = ''
      }
      GetProviderListByCondition(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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
      /* GetBaseDataByCodetype({
        codetype: 'provider_config_settle_way'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.provider_config_settle_way = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }) */

      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.currencyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'account_period'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.account_period = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 立款方式 theWayOfMakingMoney
      GetBaseDataByCodetype({
        codetype: 'provider_set_account_way'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.theWayOfMakingMoney = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 立账基准 basisOfAccountEstablishment
      GetBaseDataByCodetype({
        codetype: 'provider_settle_dim'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.basisOfAccountEstablishment = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 结算方式 provider_config_settle_way
      GetBaseDataByCodetype({
        codetype: 'provider_config_settle_way'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.settlementMethod = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 开票方式
      GetBaseDataByCodetypeInt({
        codetype: 'invoice_way'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.invoiceWayList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 归属品牌累心
      GetBaseDataByCodetype({
        codetype: 'provider_set_brand_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.brand_typeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 合作类别

      GetBaseDataByCodetype({
        codetype: 'provider_set_cooperation_status'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.cooperation_statusList = response.data.res_content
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
    handleDetail(row, type) {
      this.type = type
      this.getBankInfoList()
      this.getSupplierDetail('all')
    },
    getSupplierDetail(i) {
      this.detailLoading = true
      GetProviderDetail({
        provider_no: this.activeTableRow.provider_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          if (i == 'all') {
            this.detailedSettlement = res_content.settle_config
            res_content.settle_config.pre_pay_rate =
             res_content.settle_config.pre_pay_rate * 100 // 预付比例
            res_content.settle_config.balance_pay_rate =
              100 - res_content.settle_config.pre_pay_rate // 尾款比例
            res_content.settle_config.prepayment_pay_rate = res_content.settle_config.prepayment_pay_rate * 100 // 预付结算比例
            res_content.settle_config.excess_rate = res_content.settle_config.excess_rate * 100 // 超收比例
            this.settle_config = res_content.settle_config
            this.formdata = res_content.provider
            this.$set(
              this.formdata,
              'bank_account_list',
              res_content.bank_account_list
            )

            this.$set(
              this.formdata,
              'contact_list',
              res_content.contact_list
            ) // 合同列表
            this.formdata.deleted_contact_list = []

            this.$set(this.formdata, 'checking_config', res_content.checking_config)
            this.$set(this.formdata, 'deleted_checking_list', [])

            this.bank_account_list =
              res_content.bank_account_list // 收款账号列表
            this.formdata.deleted_account_list = []

            this.formdata.contract_ids = this.activeTableRow.contract_ids
            this.formdata.contracts = this.activeTableRow.contracts
            this.merchantlist = []
            if (res_content.merchant) {
              this.merchantlist.push(res_content.merchant)
              this.$set(
                this.formdata,
                'enterprises_type',
                res_content.merchant.enterprises_type
              )
            }
          }
          if (i == 'contact_list') {
            this.detailedSettlement = res_content.settle_config
            this.$set(
              this.formdata,
              'contact_list',
              res_content.contact_list
            )
          }
          this.formdata.deleted_contact_list = []
          if (this.type === 3) {
            this.dialogFormVisible1 = true
          } else {
            this.dialogFormVisible = true
          }
          this.$nextTick(() => {
            this.$refs.checkingConfig && this.$refs.checkingConfig.initial()
            this.$refs['send'] && this.$refs['send'].clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_messagepaymentSource
          })
        }
        this.detailLoading = false
      })
    },

    getBankInfoList() {
      GetBankAccountByProviderNo({
        provider_no: this.activeTableRow.provider_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.formdata,
            'bank_account_list',
            response.data.res_content
          )
          this.formdata.deleted_account_list = []
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 删除账户信息
    handleDeleteAccount(a) {
      var index = this.formdata.bank_account_list.indexOf(a)
      if (index !== -1) {
        this.formdata.deleted_account_list.push(this.formdata.bank_account_list[index])
        this.formdata.bank_account_list.splice(index, 1)
      }
    },

    // handleDeleteAccount(a, index) {
    //   this.$confirm('确认删除此条记录吗?', '提示', {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning'
    //   })
    //     .then(() => {
    //       if (a.id) {
    //         a.provider_no = this.formdata.provider_no
    //         DeteleBankAccountById(a).then(response => {
    //           if (response.data.res_status_code == 0) {
    //             this.formdata.deleted_account_list.push(this.formdata.bank_account_list[index])
    //             this.getBankInfoList()
    //           } else {
    //             this.$message({
    //               type: 'error',
    //               message: response.data.res_message
    //             })
    //           }
    //         })
    //       } else {
    //         this.formdata.deleted_account_list.push(this.formdata.bank_account_list[index])
    //         this.formdata.bank_account_list.splice(index, 1)
    //       }
    //     })
    //     .catch(() => {
    //       this.$message({
    //         type: 'info',
    //         message: '已取消删除'
    //       })
    //     })
    // },

    //  删除联系方式
    handleDeleteContact(a) {
      var index = this.formdata.contact_list.indexOf(a)
      if (index !== -1) {
        this.formdata.deleted_contact_list.push(this.formdata.contact_list[index])
        this.formdata.contact_list.splice(index, 1)
      }
    },

    // handleDeleteContact(a, index) {
    //   this.$confirm('确认删除此条记录吗?', '提示', {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning'
    //   })
    //     .then(() => {
    //       if (a.id) {
    //         a.provider_no = this.formdata.provider_no
    //         DeteleContactById(a).then(response => {
    //           if (response.data.res_status_code == 0) {
    //             this.getSupplierDetail('contact_list')
    //             this.formdata.deleted_contact_list.push(this.formdata.contact_list[index])
    //           } else {
    //             this.$message({
    //               type: 'error',
    //               message: response.data.res_message
    //             })
    //           }
    //         })
    //       } else {
    //         this.formdata.contact_list.splice(index, 1)
    //       }
    //     })
    //     .catch(() => {
    //       this.$message({
    //         type: 'info',
    //         message: '已取消删除'
    //       })
    //     })
    // },
    // 新增账户信息按钮按钮
    handleAddAccount() {
      const list = this.formdata.bank_account_list
      list.push({
        id: 0,
        account_name: '', // 收款方
        bank_name: '', // 开户行
        account_no: '', // 账号
        bank_addr: '', // 公司骶椎
        company_addr: '', // 银行地址
        swift_code: '' // swift_code

      })
      this.$set(this.formdata, 'bank_account_list', list)
      this.formdata.deleted_account_list = []
    },
    //  新增联系人
    handleAddContact() {
      const list = this.formdata.contact_list
      list.push({
        id: 0,
        contact: '',
        mobile: '',
        address: '',
        email: '',
        wechat: ''
        // deleted_contact_list: []
      })
      this.$set(this.formdata, 'contact_list', list)
      this.formdata.deleted_contact_list = []
    },
    // 新增
    linkTo() {
      this.type = 1
      this.formdata = Object.assign({}, {}) // copy obj
      this.$set(this.formdata, 'enterprises_type', '0')
      this.$set(this.formdata, 'payment_type', '1')
      this.$set(this.formdata, 'invoice_way', 0) // 开票方式默认先票后款
      this.$set(this.formdata, 'name_type', 0)
      this.$set(this.formdata, 'bank_account_list', [])
      this.$set(this, 'settle_config', {}) // 结算
      this.$set(this.formdata, 'contact_list', []) // 合同列表
      this.$set(this.formdata, 'is_installment', 2)
      this.$set(this.formdata, 'is_disabled', '0')
      // this.$set(this.formdata, "assess_flag", "Y");
      this.$set(this.formdata, 'min_purchase_num', '1')
      this.$set(this.formdata, 'purchase_cycle_days', '1')
      this.$set(this.formdata, 'arrive_cycle_days', '1')
      this.$set(this.formdata, 'is_purchase', 1)
      this.$set(this.formdata, 'contract_ids', '')
      this.$set(this.formdata, 'contracts', '')
      this.$set(this.formdata, 'checking_config', [])
      this.$set(this.settle_config, 'prepayment_pay_rate', 100)
      this.dialogFormVisible = true
      this.detailLoading = false
      this.$nextTick(() => {
        this.$refs.checkingConfig && this.$refs.checkingConfig.initial()
        this.$refs['send'] && this.$refs['send'].clearValidate()
      })
    },
    parseTime,

    // 保存
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          this.submitLoading = true
          this.formdata.type = this.type
          const formdata = {}
          formdata.provider = this.formdata
          formdata.contact_list = this.formdata.contact_list
          formdata.bank_account_list = this.formdata.bank_account_list
          formdata.checking_config = this.formdata.checking_config
          formdata.deleted_account_list = this.formdata.deleted_account_list
          formdata.deleted_contact_list = this.formdata.deleted_contact_list
          formdata.deleted_checking_list = this.formdata.deleted_checking_list
          formdata.provider.del_contract_ids = this.$refs.chooseContact ? this.$refs.chooseContact.del_contract_ids.join(',') : ''
          //  处理百分比
          const settle_config = JSON.parse(JSON.stringify(this.settle_config))
          if (settle_config.settle_way == 1) {
            settle_config.pre_pay_rate = settle_config.pre_pay_rate / 100
            settle_config.prepayment_pay_rate = settle_config.prepayment_pay_rate / 100
          } else {
            settle_config.pre_pay_rate = 0
            settle_config.prepayment_pay_rate = 0
          }
          settle_config.excess_rate = settle_config.excess_rate / 100

          formdata.settle_config = settle_config // 结算
          SaveProvider(formdata).then(response => {
            this.submitLoading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getRefresh(response.data.res_content)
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
    // 修改类别设置
    submitCategory() {
      this.loading = true
      this.$refs['form'].validate(valid => {
        if (valid) {
          SetProviderBrandAndCooperation(this.categoryForm).then(response => {
            this.loading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.categoryVisable = false
              this.getList()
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
    // 刷新list
    getRefresh(i) {
      GetProviderListByCondition({
        page_size: 1,
        page_no: 1,
        provider_no: i,
        status: -1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          if (this.type == 1) {
            this.list.unshift(response.data.res_content.data_list[0])
          } else {
            this.$set(
              this.list,
              this.activeIndex,
              response.data.res_content.data_list[0]
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleCheck() {
      this.formdata = this.activeTableRow
      this.$confirm('确认审核通过吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          AuditProvider(this.formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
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
    // 类别设置
    handleCategorySetting(activeTableRow) {
      this.categoryForm.provider_no = activeTableRow.provider_no
      this.categoryForm.brand_type = activeTableRow.brand_type
      this.categoryForm.cooperation_status = activeTableRow.cooperation_status
      this.categoryVisable = true
    },
    //
    changeDisabled() {
      this.$nextTick(() => {
        this.$refs['send'] && this.$refs['send'].clearValidate()
      })
    },
    // 审核确认按钮
    submitApplyCheck() {},
    // handleDelete(item) {
    //   this.$confirm("确认删除?", "提示", {
    //     confirmButtonText: "确定",
    //     cancelButtonText: "取消",
    //     type: "warning"
    //   })
    //     .then(() => {
    //       DeleteProvider(item).then(response => {
    //         if (response.data.res_status_code == 0) {
    //           this.$message({
    //             type: "success",
    //             message: "删除成功"
    //           });
    //           this.getList();
    //         } else {
    //           this.$message({
    //             type: "error",
    //             message: response.data.res_message
    //           });
    //         }
    //       });
    //     })
    //     .catch(() => {
    //       this.$message({
    //         type: "info",
    //         message: "已取消"
    //       });
    //     });
    // },
    handleLinkToSign() {
      this.$router.push({
        name: 'initiatingSignature'
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.activeIndex = row.index
    },
    tableRowClassName({ row, rowIndex }) {
      row.index = rowIndex
    },
    /**
     * @description: 获取下拉或者复选框组数据源
     * @param {*}
     * @return {*}
     */
    getAjaxOptions(query, item) {
      EexcuteDataSource({ data_source_code: 'company_fund_bank_tbl', keyword_value: query || '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          const listData = response.data.res_content
          this.$set(this.baseInfo, 'company_fund_bank_tbl', [...listData])
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    }
  }
}
// {"search":[{"type":"input","placeholder":"商品名称","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"datepicker","model":"month","placeholder":"月份"},{"type":"select","placeholder":"小组","model":"team","func":"GetBaseDataByCondition","data":"teamList","label":"name","value":"name"}],"add":{"show":true,"link":""},"table":[{"label":"月份","type":"text","prop":"month","content":"month"},{"prop":"team","label":"小组","type":"text","content":"team"},{"prop":"spec_no","label":"商家编码","content":"spec_no","type":"text"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"创建人","type":"text","prop":"create_user_name","content":"create_user_name"},{"label":"创建时间","type":"time","prop":"create_time","content":"create_time"},{"label":"更新人","type":"text","prop":"update_user_name","content":"update_user_name"},{"label":"更新时间","type":"time","prop":"update_time","content":"update_time"}],"name":"newProductList","file":"performance","pagesize":"50","port":"GetProductListByCondition"}
</script>
<style lang="scss" scoped>
.everyDay {
  width: 30px;
  height: 20px;
  margin-top: 10px;
}
.monthly {
  width: 35px;
  height: 20px;
  margin-top: 10px;
}
.everyDay_bill {
  width: 66px;
  height: 20px;
  margin-top: 10px;
}
.monthly_bill {
  width: 290px;
  height: 20px;
  margin-top: 10px;
}
.rateFormData {
  /deep/.el-form-item__content{
    display: flex;
  }
  .inputNum{
    width: 100px;
    margin-left: 10px;
  }
}

</style>
