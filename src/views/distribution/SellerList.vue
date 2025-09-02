<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='客户主体' v-trim v-model='listQuery.company_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='店铺名称' v-trim v-model='listQuery.seller_shop' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='客户网名' v-trim v-model='listQuery.seller_nickname' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='nc编码' v-trim v-model='listQuery.nc_customer_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.fx_account_type' clearable filterable placeholder='个人/公司' style="width: 200px;" class="filter-item">
        <el-option v-for="item in fx_account_type" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.status' filterable placeholder='审核状态' style="width: 200px;" class="filter-item">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.chanel' clearable filterable placeholder='分销/平台' style="width: 200px;" class="filter-item">
        <el-option v-for="item in chanel" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.platform' clearable filterable placeholder='平台' style="width: 200px;" class="filter-item">
        <el-option v-for="item in optionsPt" :key="item.name" :label="item.name" :value="item.name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.credit_status' filterable placeholder='授信状态' style="width: 200px;" class="filter-item">
        <el-option v-for="item in credit_status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.enterprises_type' clearable filterable placeholder='境内外' style="width: 200px;" class="filter-item">
        <el-option v-for="item in enterprises_type" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.shop_level' clearable filterable placeholder='店铺等级' style="width: 200px;" class="filter-item">
        <el-option v-for="item in optionsLevel" :key="item.name" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.deleted' clearable filterable placeholder='是否删除' style="width: 200px;" class="filter-item">
        <el-option v-for="item in optionsSc" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <div class="dateStatus">
        <span class="filter-item" style="font-size:14px;">最近下单时间</span>
        <el-date-picker v-trim v-model="listQuery.trade_time_from" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="最近下单时间始" end-placeholder="最近下单时间止"> </el-date-picker>
      </div>
      <div class="dateStatus">
        <span class="filter-item" style="font-size:14px;">首次下单时间</span>
        <el-date-picker v-trim v-model="listQuery.min_trade_time_from" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="首次下单时间始" end-placeholder="首次下单时间止"> </el-date-picker>
      </div>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" @click="handleDownload">导出CSV</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
      <el-table class="sellerList" v-loading="listLoading" :key="tableKey" ref="table" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-50" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
        <template v-for="(item,index) in field_conf.field_list">
          <el-table-column v-if="item.field_code=='nc_customer_no'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.nc_customer_no}}</span>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='company_name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <div class="flex_between_center">
                <span>{{scope.row.company_name}}</span>
                <div style="min-width:60px" class="flex_end_center">
                  <el-tag type='success' v-if="scope.row.fx_account_type ==='01'">企业</el-tag>
                  <el-tag type='primary' v-if="scope.row.fx_account_type ==='02'">个人</el-tag>
                  <i v-if="scope.row.already_verify" class="el-icon-success minuscolor" title="已审核"></i>
                  <i v-if="scope.row.has_contract" class="el-icon-s-check minuscolor" title="签署中"></i>
                  <i v-if="!scope.row.has_contract" class="el-icon-s-promotion addcolor" title="发起签署" @click="handleLinkToSign"></i>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='contract_no'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <ContractFile :contractNo="scope.row.contract_no" />
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <el-tag type='primary' v-if="scope.row.status==1">待业务审核</el-tag>
              <el-tag type='primary' v-if="scope.row.status==0">待验证</el-tag>
              <el-tag type='primary' v-if="scope.row.status==2">待财务审核</el-tag>
              <el-tag type='success' v-if="scope.row.status==5">验证通过</el-tag>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='seller_nickname'" :fixed="item.freeze_type==''?false:item.freeze_type" :show-overflow-tooltip="true" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.seller_nickname }}</span>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='chanel'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span v-if="scope.row.chanel=='01'">分销</span>
              <span v-if="scope.row.chanel=='02'">平台</span>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='min_pay_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span v-if="scope.row.min_pay_time !=='0001-01-01T00:00:00'">{{ parseTime(scope.row.min_pay_time,'{y}-{m}-{d}')}}</span>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='trade_no'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span @click="handleTradeNo(scope.row.trade_no)" class="cp underline mg_0 minuscolor">{{ scope.row.trade_no }}</span>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='max_pay_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span v-if="scope.row.max_pay_time !=='0001-01-01T00:00:00'">{{ parseTime(scope.row.max_pay_time,'{y}-{m}-{d}')}}</span>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='area'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <el-tag v-for="(a,index) in scope.row.area" :key="index">{{ a }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='remark'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.remark }}</span>
            </template>
          </el-table-column>
          <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="false" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row[item.field_code]}}</span>
            </template>
          </el-table-column>
        </template>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEditBtn(activeTableRow)">
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleDetailBtn(activeTableRow)">
            <span>详情</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-check" @click.native="handleCheck(activeTableRow)">
            <span>审核(及推送NC)</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-s-promotion" @click.native="handleLinkToSign(activeTableRow)">
            <span>发起签署</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log title='操作日志' showType="text" type="fx_seller" :id="activeTableRow.id" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <!-- 编辑的模态框 -->
    <el-dialog :title="titleName" :visible.sync="dialogVisible" width="80%" :append-to-body="true">
      <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="180px">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="客户主体" prop="company_name">
              <el-input v-trim v-model="ruleForm.company_name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="账户类型" prop="fx_account_type">
              <el-select v-trim v-model="ruleForm.fx_account_type" clearable filterable placeholder="请选择" style="width:100%;">
                <el-option v-for="item in fx_account_type" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="联系人手机号" prop="phone" style="width:100%;">
              <el-input v-trim v-model="ruleForm.phone"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="客户网名" prop="seller_nickname" style="width:100%;">
              <el-input v-trim v-model="ruleForm.seller_nickname" @blur="handleBlur"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="店铺名称" prop="seller_shop" style="width:100%;">
              <el-input v-trim v-model="ruleForm.seller_shop"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="平台" prop="platform">
              <el-select v-trim v-model="ruleForm.platform" clearable filterable placeholder="请选择" style="width:100%;">
                <el-option v-for="item in optionsPt" :key="item.name" :label="item.name" :value="item.name">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="店铺等级" prop="shop_level">
              <el-select v-trim v-model="ruleForm.shop_level" clearable filterable placeholder="请选择" style="width:100%;">
                <el-option v-for="item in optionsLevel" :key="item.name" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="渠道" prop="chanel">
              <el-select v-trim v-model='ruleForm.chanel' clearable filterable placeholder='请选择' style="width:100%;">
                <el-option v-for="item in chanel" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
 
          </el-col>
 
        </el-row>
        <el-row :gutter="20">
          <el-col :span="16">
            <el-form-item label="营业执照">
              <div>
                <UploadFile :files="business_license" id="business_license" :acceptedFiles="'.jpg,.gif,.png,.pdf,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changeBusinessLicense"></UploadFile>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备注" prop="remark">
              <el-input type="textarea" :rows="4" v-trim v-model="ruleForm.remark"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-divider content-position="left">公司信息</el-divider>
        </el-row>
        <el-row :gutter="20">
          <!-- <el-col :span="8">
            <el-form-item label="公司名称" prop="company_name">
              <el-input v-trim v-model="ruleForm.company_name"></el-input>
            </el-form-item>
          </el-col> -->
          <el-col :span="8">
            <el-form-item label="公司简称" prop="name_short">
              <el-input v-trim v-model="ruleForm.name_short"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="公司类型" prop="enterprises_type">
              <el-select v-trim v-model='ruleForm.enterprises_type' clearable filterable placeholder='企业类型' style="width:100%">
                <el-option v-for="item in enterprises_type" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="法人名称" prop="legal_person_name">
              <el-input v-trim v-model="ruleForm.legal_person_name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="法人身份证号" prop="legal_person_id_card">
              <el-input v-trim v-model="ruleForm.legal_person_id_card"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="注册号/统一社会信用代码" prop="registration_no">
              <el-input v-trim v-model="ruleForm.registration_no"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <!-- <el-form-item label="上传合同">
              <div>
                <UploadFile :files="compact" :filenames="compact_name" id="compact" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changeCompact" @changeFileName="changeFileName"></UploadFile>
              </div>
            </el-form-item> -->
            <el-form-item label="合同号">
              <el-button type="primary" @click="addContract" icon="el-icon-plus" style="margin:0 0 5px 0">新增合同号</el-button>
              <div v-for="(a,i) in ruleForm_contract_list" style="margin:0 0 5px 0" :key="i">
                <div class="flex_between_center">
                  <el-input v-trim v-model="a.contract_no" @change="checkContract(a,i)"></el-input>
                  <i v-if="a.status==1" class="el-icon-success minuscolor" />
                  <i v-if="a.status==2" class="el-icon-error addcolor"></i>
                  <el-button type="danger" icon="el-icon-delete" style="margin:0 0 0 10px" @click="removeContract(i)"></el-button>
                </div>
                <span v-if="a.status==2" class="fz-s addcolor">合同编号有误，请核实</span>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleDiaClose">取 消</el-button>
        <el-button type="primary" @click="handleDiaSure">确 定</el-button>
      </span>
    </el-dialog>
 
    <!-- 详情的模态框 -->
    <el-dialog title="分销商信息" :visible.sync="dialogVisibleDetail" top="2vh" width="75%" :append-to-body="true">
      <div class="contentDetail">
        <div>
          <span>客户网名：</span>
          <el-input type="text" style="width: 400px;" class="filter-item" disabled v-trim v-model="cusNetName"></el-input>
        </div>
        <el-row>
          <p style="font-weight:700">联系方式</p>
          <el-table v-loading="listLoading1" :key="tableKey" ref="table" :data="listContact" border fit stripe highlight-current-row style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
            <el-table-column label='客户网名' width="220" prop='seller_nickname' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.seller_nickname }}</span>
              </template>
            </el-table-column>
            <el-table-column label='收件人' width="150" prop='receiver_name' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.receiver_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label='手机' width="180" prop='receiver_mobile' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.receiver_mobile | capitalPhone}}</span>
              </template>
            </el-table-column>
            <el-table-column label='收件地址' prop='receiver_address' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.receiver_address }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
        <el-row :gutter="10">
          <p style="font-weight:700">首次下单SKU</p>
          <el-table v-loading="listLoading2" :key="tableKey" ref="table" :data="listPurBrand" border fit stripe highlight-current-row style="width: 100%;" :height="300" header-cell-class-name="headerstyle">
            <el-table-column label='订单号' width="140" prop='trade_no' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.trade_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品名称' min-width="200" prop='goods_name' align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品编码' width="120" prop='goods_no' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label='首次下单日期' width="160" prop='min_pay_time' align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.min_pay_time != '0001-01-01T00:00:00'">{{ parseTime(scope.row.min_pay_time,'{y}-{m}-{d}')}}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品单价' width="120" prop='price' align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.price)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品数量' width="120" prop='actual_num' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.actual_num}}</span>
              </template>
            </el-table-column>
            <el-table-column label='商品总额' width="120" prop='paid' align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.paid)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='业务员' prop='salesman_name' width="120" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.salesman_name }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleDetail = false">关 闭</el-button>
      </span>
    </el-dialog>
    <!-- 审核 -->
    <el-dialog title="审核" :visible.sync="dialogAuditFormVisible" :append-to-body="true" width="500px">
      <el-form :model="auditFormdata" ref="auditRuleForm" label-width="100px">
        <el-form-item label='审核状态' prop='status'>
          <el-radio-group v-trim v-model="auditFormdata.status">
            <el-radio :label="1">审核通过</el-radio>
            <el-radio :label="-1">审核驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label='备注' prop='remark'>
          <el-input type="textarea" :rows="3" v-trim v-model="auditFormdata.remark" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAuditFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAuditApply('auditRuleForm')">保存</el-button>
      </div>
    </el-dialog>
    <!-- 首次下单订单号，查看详情 -->
    <el-dialog title="查看详情" :visible.sync="dialogVisibleOrderDetail" top="2vh" width="60%" :append-to-body="true">
      <el-table v-loading="listLoadingOrderDetail" :key="tableKey" ref="table" :data="listOrderDetail" border fit stripe highlight-current-row style="width: 100%;" :height="500" header-cell-class-name="headerstyle">
        <el-table-column label='商品名称' min-width="260" prop='goods_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label='数量' width="100" prop='actual_num' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.actual_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label='单价' width="100" prop='price' align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.price)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='总金额' prop='paid' width="100" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.paid) }}</span>
          </template>
        </el-table-column>
        <el-table-column label='业务员' prop='salesman_name' width="150" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.salesman_name }}</span>
          </template>
        </el-table-column>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleOrderDetail = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
 
<script>
import {
  GetOptionGroup,
  GetSellerListByCondition,
  GetEarliestGoodsListBySeller, // 首次下单sku
  ExportSeller,
  GetReceiverListBySeller,
  GetBuyBrandListBySeller,
  GetUnBuyBrandListBySeller,
  GetHistoryCountListByCondition,
  EditSeller,
  EditInvoiceMessage,
  GetInvoiceMessage,
  AuditFXMerchant,
  IsContractNoValid,
  GetGoodsListByTradeno // 查看详情
} from "@/api/distribution";
import { GetCustomerCompanyList } from "@/api/common";
import { parseTime, amountFormat } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import ContractFile from "@/components/ContractFile";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import Log from "@/components/Log";
import _ from "lodash";
export default {
  name: "sellerList",
  components: {
    Pagination,
    Contextmenu,
    UploadFile,
    ContractFile,
    HeaderContextmenu,
    Log
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.handleGetInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  data() {
    var checkenterprises_type = (rule, value, callback) => {
      setTimeout(() => {
        if (
          this.ruleForm.fx_account_type == "01" &&
          this.ruleForm.enterprises_type == ""
        ) {
          callback(new Error("请填写公司类型"));
        } else {
          callback();
        }
      }, 100);
    };
    // var checklegal_person_id_card = (rule, value, callback) => {
    //   setTimeout(() => {
    //     if (
    //       this.ruleForm.fx_account_type == "01" &&
    //       !this.ruleForm.legal_person_id_card
    //     ) {
    //       callback(new Error("请填写法人身份证号"));
    //     } else {
    //       callback();
    //     }
    //   }, 100);
    // };
    var checklegal_person_name = (rule, value, callback) => {
      setTimeout(() => {
        if (
          this.ruleForm.fx_account_type == "01" &&
          !this.ruleForm.legal_person_name
        ) {
          callback(new Error("请填写法人名称"));
        } else {
          callback();
        }
      }, 100);
    };
    var checkregistration_no = (rule, value, callback) => {
      setTimeout(() => {
        if (
          this.ruleForm.fx_account_type == "01" &&
          !this.ruleForm.registration_no
        ) {
          callback(new Error("请填写注册号/统一社会信用代码"));
        } else {
          callback();
        }
      }, 100);
    };
    var checkphone = (rule, value, callback) => {
      setTimeout(() => {
        if (this.ruleForm.fx_account_type == "02" && !this.ruleForm.phone) {
          callback(new Error("请填写手机号"));
        } else {
          callback();
        }
      }, 100);
    };
    return {
      fx_account_type: [
        { value: "01", label: "企业" },
        { value: "02", label: "个人" }
      ],
      chanel: [{ value: "01", label: "分销" }, { value: "02", label: "平台" }],
      status: [
        { value: -1, label: "审核状态(全部)" },
        { value: 0, label: "待验证" },
        { value: 1, label: "待业务审核" },
        { value: 2, label: "待财务审核" },
        { value: 5, label: "验证通过" }
      ],
      credit_status: [
        { value: -1, label: "授信状态(全部)" },
        { value: 0, label: "未授信" },
        { value: 4, label: "已授信" }
      ],
      enterprises_type: [
        { value: "0", label: "境内" },
        { value: "1", label: "境外" }
      ],
      activeTableRow: {},
      auditFormdata: {},
      optionsPt: [], // 平台
      optionsLevel: [], //等级
      companys: [], //公司list
      compact: "", //合同列表
      compact_name: "", //合同名称
      ruleForm_contract_list: [],
      business_license: "", //营业执照
      contract_list: "",
      contract_name: "",
      optionsSc: [
        {
          label: "已删除",
          value: "1"
        },
        {
          label: "未删除",
          value: "0"
        }
      ], // 已删除
      cusNetName: "", // 客户网名
      dialogVisibleDetail: false,
      dialogVisible: false,
      titleName: "", // 新增编辑显示名称
      titleVal: null, // 区分新增编辑
      rowIndex: null,
      nickNameFlag: false, // 控制启用禁用
      dialogAuditFormVisible: false, //审核弹窗
      canSave: true, //是否可以保存
      ruleForm: {
        invoice_list: []
      },
      rules: {
        company_name: [
          { required: true, message: "请填写客户主体", trigger: "blur" }
        ],
        fx_account_type: [
          { required: true, message: "请选择客户类型", trigger: "change" }
        ],
        seller_nickname: [
          { required: true, message: "请填写客户网名", trigger: "change" }
        ],
        seller_shop: [
          { required: true, message: "请填写店铺名称", trigger: "blur" }
        ],
        phone: [
          {
            validator: checkphone,
            trigger: "change"
          }
        ],
        enterprises_type: [
          {
            validator: checkenterprises_type,
            trigger: "change"
          }
        ],
        // legal_person_id_card: [
        //   {
        //     validator: checklegal_person_id_card,
        //     trigger: "change"
        //   }
        // ],
        legal_person_name: [
          {
            validator: checklegal_person_name,
            trigger: "change"
          }
        ],
        registration_no: [
          {
            validator: checkregistration_no,
            trigger: "change"
          }
        ]
        // legal_person_id_card: [
        //   { required: true, message: "请选择法人身份证号", trigger: "change" }
        // ],
        // legal_person_name: [
        //   { required: true, message: "请选择法人名称", trigger: "change" }
        // ],
        // registration_no: [
        //   {
        //     required: true,
        //     message: "请选择注册号/统一社会信用代码",
        //     trigger: "change"
        //   }
        // ]
      },
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listLoading1: false,
      listLoading2: false,
      listLoading3: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        deleted: "0",
        status: -1,
        credit_status: -1
      },
      list: [],
      listContact: [], // 联系方式
      listPurBrand: [], // 已购品牌
      dialogVisibleOrderDetail: false, // 首次下单订单号查看详情
      listLoadingOrderDetail: false,
      listOrderDetail: [], // 查看详情list
      field_conf: {},
      csvFlag: false // 导出csv按钮控制
    };
  },
  filters: {
    capitalVal(value) {
      if (!value) return "";
      return value.replace(/T/g, " ");
    },
    capitalPhone(value) {
      if (!value) return "";
      return value.substr(0, 3) + "********";
    }
  },
  methods: {
    parseTime,
    amountFormat,
    // 根据首次下单订单号查看详情
    handleTradeNo(trade_no) {
      this.dialogVisibleOrderDetail = true;
      this.listLoadingOrderDetail = true;
      GetGoodsListByTradeno({
        trade_no
      }).then(res => {
        this.listLoadingOrderDetail = false;
        if (res.data.res_status_code == 0) {
          this.listOrderDetail = res.data.res_content;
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
      this.rechargeformdata.file_url = i;
    },
    changeCompact(i) {
      this.compact = i;
    },
    changeFileName(i) {
      this.compact_name = i;
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    openInvoiceMenu(row, column, event) {
      this.$refs.InvoiceMenu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    tableRowClassName(row, rowIndex) {
      row.row.rowIndex = row.rowIndex; // 把每一行的索引放进row
    },
    // 请求全部下拉框的值
    handleGetInfo() {
      GetOptionGroup().then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          data.forEach(item => {
            if (item.name == "platform") {
              this.optionsPt = item.options;
            } else if (item.name == "category") {
              this.optionsLx = item.options;
            } else if (item.name == "sales_vol") {
              this.optionsXl = item.options;
            } else if (item.name == "place") {
              this.optionsFhd = item.options;
            } else if (item.name == "df_shop") {
              this.optionsDp = item.options;
            } else if (item.name == "area") {
              this.optionsBq = item.options;
            } else if (item.name == "shop_level") {
              this.optionsLevel = item.options;
            } else {
              return;
            }
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetCustomerCompanyList().then(res => {
        if (res.data.res_status_code == 0) {
          this.companys = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 搜索
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 导出CSV
    handleDownload() {
      let listQuery = Object.assign({}, this.listQuery);
      if (
        listQuery.min_trade_time_from &&
        listQuery.min_trade_time_from.length > 0
      ) {
        let s = listQuery.min_trade_time_from[0];
        let t = listQuery.min_trade_time_from[1];
        listQuery.min_trade_time_from = s;
        listQuery.min_trade_time_to = t;
      }
      if (listQuery.trade_time_from && listQuery.trade_time_from.length > 0) {
        let s = listQuery.trade_time_from[0];
        let t = listQuery.trade_time_from[1];
        listQuery.trade_time_from = s;
        listQuery.trade_time_to = t;
      }
      listQuery.export_excel = "1";
      this.csvFlag = true;
      GetSellerListByCondition(listQuery).then(res => {
        this.csvFlag = false;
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
    // 列表查询
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if (
        listQuery.min_trade_time_from &&
        listQuery.min_trade_time_from.length > 0
      ) {
        let s = listQuery.min_trade_time_from[0];
        let t = listQuery.min_trade_time_from[1];
        listQuery.min_trade_time_from = s;
        listQuery.min_trade_time_to = t;
      }
      if (listQuery.trade_time_from && listQuery.trade_time_from.length > 0) {
        let s = listQuery.trade_time_from[0];
        let t = listQuery.trade_time_from[1];
        listQuery.trade_time_from = s;
        listQuery.trade_time_to = t;
      }
      GetSellerListByCondition(listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          let list = res.data.res_content.data_list;
          list.forEach(item => {
            if (item.area) {
              item.area = item.area.split(",");
            } else {
              item.area = [];
            }
          });
          this.list = list;
          this.field_conf = res.data.res_content.field_conf;
          this.total = res.data.res_content.total_count;
          this.field_conf=res.data.res_content.field_conf;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 排序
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
    // 点击新增按钮
    handleAddBtn() {
      this.dialogVisible = true;
      this.titleName = "新增";
      this.titleVal = 0;
      this.nickNameFlag = false;
      this.ruleForm = Object.assign({}, {});
      this.ruleForm.invoice_list = [];
      this.business_license = "";
      this.ruleForm_contract_list = [];
      this.$nextTick(() => {
        this.$refs["ruleForm"].clearValidate();
      });
    },
    // 客户网名blur
    handleBlur() {
      // this.ruleForm.seller_shop = this.ruleForm.seller_nickname;
      // this.$set(this.ruleForm, "seller_shop", this.ruleForm.seller_nickname);
    },
    // 编辑按钮
    handleEditBtn(row) {
      this.dialogVisible = true;
      this.titleName = "编辑";
      this.titleVal = 1;
      this.nickNameFlag = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.ruleForm = Object.assign({}, row);
        var list = [];
        var list_names = [];
        let contract_list = this.ruleForm.contract_no.split(",");
        let contract_list_copy = [];
        contract_list.forEach(element => {
          contract_list_copy.push({ contract_no: element, status: 1 });
        });
        this.ruleForm_contract_list = contract_list_copy;
        this.canSave = true;
        // let contract_url_list = Object.assign([], row.contract_url_list);
        // if (contract_url_list) {
        //   contract_url_list.forEach(element => {
        //     list.push(element.file_url);
        //     list_names.push(element.file_name);
        //   });
        // }
        this.business_license = this.ruleForm.business_license;
        // this.compact_name = list_names.join(",");
        // this.compact = list.join(",");
      });
    },
    // 新增一条合同
    addContract() {
      let contract_list = this.ruleForm_contract_list;
      contract_list.push({
        contract_no: "",
        status: 0
      });
      this.ruleForm_contract_list = contract_list;
    },
    // 删除合同
    removeContract(i) {
      this.ruleForm_contract_list.splice(i, 1);
    },
    // 校验合同号是否存在
    checkContract(e, i) {
      IsContractNoValid({ contract_no: e.contract_no }).then(res => {
        if (res.data.res_status_code == 0) {
          this.ruleForm_contract_list[i].status = 1;
        } else {
          this.ruleForm_contract_list[i].status = 2;
        }
        this.canSave = true;
        // 判断合同号是否存在有问题的合同号
        this.ruleForm_contract_list.forEach(element => {
          if (element.status == 2) {
            this.canSave = false;
          }
        });
      });
    },
    // 新增取消
    handleDiaClose() {
      this.dialogVisible = false;
    },
    // 新增编辑确定
    handleDiaSure() {
      if (!this.canSave) {
        this.$message({
          type: "error",
          message: "合同编号有误，请核实"
        });
        return false;
      }
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let ruleForm_contract_list = [];
          this.ruleForm_contract_list.forEach(element => {
            if (element.contract_no)
              ruleForm_contract_list.push(element.contract_no);
          });
          this.ruleForm.contract_no = ruleForm_contract_list.join(",");
          this.ruleForm.business_license = this.business_license;
          let formdata = Object.assign({}, this.ruleForm);
          let realform = {};
          if (this.titleVal == 1) {
            realform.action_code = 1;
            realform.data_id = formdata.id;
          } else {
            realform.action_code = 0;
          }
          realform.data = formdata;
          EditSeller(realform).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功！"
              });
              this.dialogVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
 
    // 详情按钮
    handleDetailBtn(row) {
      this.cusNetName = row.seller_shop;
      this.dialogVisibleDetail = true;
      this.handleGetReceiver(this.cusNetName);
      this.handleGetBuyBrandListBySeller(this.cusNetName);
      // this.handleGetUnBuyBrandListBySeller(this.cusNetName);
    },
    // 联系方式的请求
    handleGetReceiver(seller_nickname) {
      this.listLoading1 = true;
      GetReceiverListBySeller({
        seller_nickname,
        seller_nickname_equal: seller_nickname,
        group_by_key: "brand"
      }).then(res => {
        this.listLoading1 = false;
        if (res.data.res_status_code == 0) {
          this.listContact = res.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 首次下单sku
    handleGetBuyBrandListBySeller(seller_nickname) {
      this.listLoading2 = true;
      GetEarliestGoodsListBySeller({
        seller_nickname,
        seller_nickname_equal: seller_nickname,
        group_by_key: "brand"
      }).then(res => {
        this.listLoading2 = false;
        if (res.data.res_status_code == 0) {
          this.listPurBrand = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 查看合同
    handleContract(contract_list) {
      if (!contract_list) return false;
      if (contract_list && contract_list.length === 0) return;
      var list = [];
      var list_names = [];
      contract_list.forEach(element => {
        list.push(element.file_url);
        list_names.push(element.file_name);
      });
      this.contract_name = list_names.join(",");
      this.contract_list = list.join(",");
    },
    handleCheck() {
      this.dialogAuditFormVisible = true;
      this.auditFormdata = Object.assign(this.activeTableRow, {});
    },
    submitAuditApply() {
      AuditFXMerchant({
        code: this.auditFormdata.company_code,
        status: this.auditFormdata.status,
        type: 1,
        remark: this.auditFormdata.remark,
        id: this.auditFormdata.id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.dialogAuditFormVisible = false;
          this.$message({
            type: "success",
            message: "审核成功"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    changeBusinessLicense(i) {
      this.business_license = i;
    },
    handleLinkToSign() {
      this.$router.push({
        name: "initiatingSignature"
      });
    },
    //自定义表头
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    }
  }
};
</script>
 
<style lang="scss" scoped>
.sellerList .cell .el-tag {
  margin-right: 5px;
}
.footer-wrapper {
  text-align: right;
}
.dateStatus {
  display: inline-block;
  vertical-align: middle;
}
</style>
