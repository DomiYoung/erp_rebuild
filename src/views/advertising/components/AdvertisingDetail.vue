<!--
 * @Descripttion: 广告详情
 * @Author: etong
 * @Date: 2022-04-15 17:30:18
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-20 15:25:55
-->
<template>
  <div v-loading="detailLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="closeCurrentPage">返回</el-button>
                  <el-button v-if="+flagType == 3" icon="el-icon-edit" size="mini" class="hasIcon-btn primary-btn" type="primary" @click="handleEdit">去编辑</el-button>
                </el-col>
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card class="pd10">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <CreatePromotion ref="CreatePromotion" :formdata="formdata" :flag-type="flagType" operation-type="2" @handleCloseDialog="getDetail(docModel, queryName, detailId, 'formdata')" />
              <el-divider content-position="left">订单详情</el-divider>
              <el-row v-if="flagType!=3" class="mg_bom_10 flex_between_center">
                <el-col :span="14">
                  <el-button v-waves :disabled="!multipleSelection1.length" class="filter-item" round type="default" icon="el-icon-close" @click="handleDelete(1,'batch')">删除
                    <span v-if="multipleSelection1.length">( {{ multipleSelection1.length }} )</span>
                  </el-button>
                </el-col>
                <el-col :span="10" class="text-right">
                  <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddIncome({})">新增明细</el-button>
                </el-col>
              </el-row>
              <CommonTable
                :list="formdata.income_list"
                :summary-method="summaryMethod1"
                :total="total"
                :field-conf-method="detail_function_method"
                :table-key="'1'"
                :selection="flagType!=3"
                :select-init="selectInit1"
                @rightMenuOperation="rightMenuOperation1"
                @getSelectionData="getSelectionData1"
                @handleSelectionChangeAll="handleSelectionChangeAll"
              />
              <el-divider content-position="left">支出详情</el-divider>
              <el-row v-if="flagType!=3" class="mg_bom_10 flex_between_center">
                <el-col :span="14">
                  <el-button v-waves :disabled="!multipleSelection2.length" class="filter-item" round type="default" icon="el-icon-close" @click="handleDelete(2,'batch')">删除
                    <span v-if="multipleSelection2.length">( {{ multipleSelection2.length }} )</span>
                  </el-button>
                </el-col>
                <el-col v-if="flagType!=3" :span="10" class="text-right">
                  <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddExpend({})">新增无头支出项</el-button>
                </el-col>
              </el-row>
              <CommonTable
                :list="formdata.expend_list"
                :summary-method="summaryMethod2"
                :total="total"
                :field-conf-method="expend_function_method"
                :table-key="'2'"
                :selection="flagType!=3"
                :select-init="selectInit2"
                @rightMenuOperation="rightMenuOperation2"
                @getSelectionData="getSelectionData2"
                @handleSelectionChangeAll="handleSelectionChangeAll"
              />
              <!-- 底部金额计算 -->
              <div class="flex_end_center mt_20">
                <div class="text-right">
                  <div>本单总收入：</div>
                  <div>本单总支出：</div>
                  <div>本单总收益：</div>
                  <div>本单总返利：</div>
                  <div>
                    <el-tooltip :content="profitTipMsg" placement="left" effect="dark">
                      <i class="el-icon-info"></i>
                    </el-tooltip>
                    <span>本单红人收益：</span>
                  </div>
                  <div>
                    <el-tooltip :content="serviceTipMsg" placement="left" effect="dark">
                      <i class="el-icon-info"></i>
                    </el-tooltip>
                    <span>本单红人服务费：</span>
                  </div>
                </div>
                <div class="text-right">
                  <div>{{ number_format(formdata.total_income_amount) }}</div>
                  <div>{{ number_format(formdata.total_expend_amount) }}</div>
                  <div>{{ number_format(formdata.total_profit_amount) }}</div>
                  <div>{{ number_format(formdata.total_rebate_amount) }}</div>
                  <div>{{ number_format(formdata.hr_profit_amount) }}</div>
                  <div>{{ number_format(formdata.hr_service_amount) }}</div>
                </div>
              </div>
            </el-col>
            <el-col v-if="+flagType === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :need-show-tab-name="needShowTabName"
                parent-component-name="AdvertisingDetail"
              />
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <Contextmenu ref="menu1">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleOpenDetail(activeTableRow1,1)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="!activeTableRow1.can_create_related" size="mini" icon="el-icon-plus" @click.native="handleAddExpend(activeTableRow1,'relationExpend')">
          <span>新建关联支出</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="!activeTableRow1.can_edit" size="mini" icon="el-icon-delete" @click.native="handleDelete(1,'')">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <Contextmenu ref="menu2">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleOpenDetail(activeTableRow2,2)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="!activeTableRow2.can_create_related" size="mini" icon="el-icon-plus" @click.native="handleAddIncome(activeTableRow2)">
          <span>新建关联明细</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="!activeTableRow2.can_edit || ['TaxAmount','Rebate'].includes(activeTableRow2.ad_cost_type)" size="mini" icon="el-icon-delete" @click.native="handleDelete(2,'')">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 订单明细弹框 -->
    <el-dialog :visible.sync="dialogVisibleIncome" :append-to-body="true" :close-on-click-modal="false" :title="incomeTitle" width="80%" >
      <el-form ref="incomeForm" :model="incomeFormData" :rules="rules1" label-width="120px">
        <el-row :gutter="10">
          <el-col :span="6">
            <el-form-item label="费用项" prop="ad_cost_type">
              <el-select v-model.trim="incomeFormData.ad_cost_type" :disabled="incomeTitle == '编辑明细'" class="w100" clearable filterable placeholder="费用项" @change="handleChangeIncomeCostType">
                <el-option v-for="item in baseInfo.ad_cost_type" :key="item.value + item.name" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="incomeFormData.ad_cost_type=='Promote'" :span="6">
            <el-form-item label="刊例价" prop="example_amount">
              <el-input-number v-model.trim="incomeFormData.example_amount" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" :controls="false" :min="0" :precision="2" class="w100 text-left" clearable placeholder="刊例价" @change="handleChangeExampleAmount" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item class="rateData2" label="折扣" prop="discount">
              <el-input-number
                v-model.trim="incomeFormData.discount"
                :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1"
                :controls="false"
                :min="0"
                :max="100"
                :precision="2"
                style="width:85%"
                class="inputRate text-left"
                clearable
                placeholder="折扣"
                @change="handleChangeDiscount" />
              <span class="rateAppend">%</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="红人报价" prop="hr_offers_amount">
              <el-input-number v-model.trim="incomeFormData.hr_offers_amount" :disabled="incomeTitle == '编辑明细'&&[5,10].includes(AdPromoteIncomeDetailIndex)" :controls="false" :min="0" :precision="2" class="w100 text-left" clearable placeholder="红人报价"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="6">
            <el-form-item label="合同金额" prop="contract_amount">
              <el-input-number v-model.trim="incomeFormData.contract_amount" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" :controls="false" :min="0" :precision="2" class="w100 text-left" clearable placeholder="合同金额" @change="handleChangeContractAmount" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="线上金额" prop="on_line_amount">
              <el-input-number v-model.trim="incomeFormData.on_line_amount" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" :controls="false" :min="0" :precision="2" class="w100 text-left" clearable placeholder="线上金额" @change="getOffLineAmount" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="线下金额" prop="off_line_amount">
              <el-input-number v-model.trim="incomeFormData.off_line_amount" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" :controls="false" :min="0" :precision="2" class="w100 text-left" clearable placeholder="线下金额" @change="getOnLineAmount" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="合同号" prop="contract_no">
              <el-input v-model.trim="incomeFormData.contract_no" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" placeholder="合同号" clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="6">
            <el-form-item label="返率" class="rateData2" prop="rebate_rate">
              <el-input-number v-model.trim="incomeFormData.rebate_rate" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" :controls="false" :min="0" :precision="2" style="width:85%" class="inputRate text-left" clearable placeholder="返率" @change="getRebateAmount" />
              <span class="rateAppend">%</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="返利金额" prop="rebate_amount">
              <el-input-number v-model.trim="incomeFormData.rebate_amount" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" :controls="false" :min="0" :precision="2" class="w100 text-left" clearable placeholder="返利金额" @change="handleChangeRebateAmount" />
            </el-form-item>
          </el-col>
          <el-col v-if="incomeFormData.rebate_amount&&(Number(incomeFormData.rebate_amount.toFixed(2)))!=0.00" :span="6">
            <el-form-item label="返利类型" prop="rebate_type">
              <el-select v-model.trim="incomeFormData.rebate_type" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" class="w100" clearable filterable placeholder="返利类型" >
                <el-option v-for="item in baseInfo.ad_rebate_type" :key="item.value + item.name" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="6">
            <el-form-item label="发生时间" prop="happen_time">
              <el-date-picker v-model.trim="incomeFormData.happen_time" :disabled="incomeTitle == '编辑明细'&&[10].includes(AdPromoteIncomeDetailIndex)" type="date" placeholder="发生时间" style="100%" clearable value-format="yyyy-MM-dd"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="税率" class="rateData2" prop="tax_rate">
              <el-input-number v-model.trim="incomeFormData.tax_rate" :disabled="incomeTitle == '编辑明细'&&[1,6].indexOf(AdPromoteIncomeDetailIndex)===-1" :controls="false" :min="0" :precision="2" style="width:85%" class="inputRate text-left" clearable placeholder="税率" @change="handleChangeTaxRate" />
              <span class="rateAppend">%</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注">
              <el-input v-model.trim="incomeFormData.remark" :disabled="incomeTitle == '编辑明细'&&[10].includes(AdPromoteIncomeDetailIndex)" :rows="3" type="textarea" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="text-right">
        <el-button @click="dialogVisibleIncome=false">取 消</el-button>
        <el-button v-waves :loading="saveLoading1" size="mini" class="primary-btn" type="primary" @click="handleSave1(1)">保存并生成关联支出</el-button>
        <el-button v-waves :loading="saveLoading1" size="mini" class="primary-btn" type="primary" @click="handleSave1(2)">保存</el-button>
      </div>
    </el-dialog>
    <!-- 支出明细弹框 -->
    <el-dialog :visible.sync="dialogVisibleExpend" :append-to-body="true" :close-on-click-modal="false" :title="expendTitle" width="80%" >
      <el-form ref="expendForm" :model="expendFormData" :rules="rules2" label-width="120px">
        <el-row :gutter="10">
          <el-col :span="6">
            <el-form-item label="费用项" prop="ad_cost_type">
              <el-select v-model.trim="expendFormData.ad_cost_type" :disabled="expendTitle == '编辑支出'" class="w100" clearable filterable placeholder="费用项" @change="handleChangeExpendCostType($event)">
                <el-option v-for="item in baseInfo.ad_cost_type" :key="item.value + item.name" :disabled="item.style_label==='disabled: true'" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="供应商" prop="supplier_value">
              <el-select v-model.trim="expendFormData.supplier_value" :disabled="expendTitle == '编辑支出'&&[5,10].includes(AdPromoteExpendDetailIndex)" class="w100" filterable clearable placeholder="供应商" @change="handleChangeSupplier($event)">
                <el-option v-for="item in expendSupplierList" :key="item.value + item.name" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="金额" prop="amount">
              <el-input-number
                v-model.trim="expendFormData.amount"
                :disabled="(expendTitle == '编辑支出'&&[5,10].includes(AdPromoteExpendDetailIndex)) || ['TaxAmount','Rebate'].includes(expendFormData.ad_cost_type)"
                :controls="false"
                :precision="2"
                class="w100 text-left"
                clearable
                placeholder="金额"
                @change="getActualAmount()"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item class="rateData2" label="折扣" prop="discount">
              <el-input-number
                v-model.trim="expendFormData.discount"
                :disabled="(expendTitle == '编辑支出'&&[5,10].includes(AdPromoteExpendDetailIndex)) ||['TaxAmount','Rebate'].includes(expendFormData.ad_cost_type)"
                :controls="false"
                :min="0"
                :max="100"
                :precision="2"
                style="width:85%"
                class="inputRate text-left"
                clearable
                placeholder="折扣"
                @change="getActualAmount()"/>
              <span class="rateAppend">%</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="6">
            <el-form-item label="实际金额" prop="actual_amount">
              <el-input-number
                v-model.trim="expendFormData.actual_amount"
                :disabled="(expendTitle == '编辑支出'&&[5,10].includes(AdPromoteExpendDetailIndex)) || ['TaxAmount','Rebate'].includes(expendFormData.ad_cost_type)"
                :controls="false"
                :precision="2"
                class="w100 text-left"
                clearable
                placeholder="实际金额"
                @change="getExpendDiscount()" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="合同号" prop="contract_no">
              <el-input v-model.trim="expendFormData.contract_no" :disabled="expendTitle == '编辑支出'&&[5,10].includes(AdPromoteExpendDetailIndex)" placeholder="合同号" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="发生时间" prop="happen_time">
              <el-date-picker v-model.trim="expendFormData.happen_time" :disabled="expendTitle == '编辑支出'&&[5,10].includes(AdPromoteExpendDetailIndex)" type="date" placeholder="发生时间" style="width:100%" clearable value-format="yyyy-MM-dd"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label=" " prop="share_promote_expend_no">
              <el-checkbox v-trim v-model="expendFormData.is_share_amount" :disabled="expendTitle == '编辑支出'&&[5,10].includes(AdPromoteExpendDetailIndex)" :true-label="1" :false-label="0">与红人分摊</el-checkbox>
              <el-select v-if="expendFormData.is_share_amount===1" v-model.trim="expendFormData.share_promote_expend_no" style="width: calc(100% - 100px)" filterable clearable placeholder="分摊单号" >
                <el-option v-for="item in expendnoList" :key="item.value + item.name" :label="item.name" :value="item.name"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="凭证" prop="certificate_url">
              <UploadFile
                id="logo2"
                :files="expendFormData.certificate_url"
                :max-files="9999"
                :is-allow="expendTitle == '新增支出' || expendTitle == '编辑支出'&&[5,10].indexOf(AdPromoteExpendDetailIndex)===-1"
                @changeFile="uploadFile"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注">
              <el-input v-model.trim="expendFormData.remark" :disabled="expendTitle == '编辑支出'&&[10].includes(AdPromoteExpendDetailIndex)" :rows="3" type="textarea" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="text-right">
        <el-button @click="dialogVisibleExpend=false">取 消</el-button>
        <el-button :loading="saveLoading2" :disabled="addIncomeFlag" size="mini" class="primary-btn" type="primary" @click="handleSave2(1)">保存并生成关联明细</el-button>
        <el-button v-waves :loading="saveLoading2" size="mini" class="primary-btn" type="primary" @click="handleSave2(2)">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import waves from '@/directive/waves'
import CreatePromotion from '@/views/advertising/components/CreatePromotion'
import lowCodeApis from '@/api/commonPage/commonForm'
import detailApis from '@/api/advertising/adProject'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import { number_format, deepClone, parseTime, addClac } from '@/utils/index'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import { GetBaseData } from '@/api/common'

export default {
  name: 'AdvertisingDetail',
  directives: {
    waves
  },
  components: {
    CreatePromotion,
    CommonTable,
    Contextmenu,
    UploadFile,
    DetailMultiTabsContainer
  },
  data() {
    var validatecontract1 = (rule, value, callback) => {
      if (value) {
        detailApis.CheckContractNoStatus({
          contract_no: value,
          ad_promote_id: this.detailId,
          off_line_amount: this.incomeFormData.off_line_amount,
          on_line_amount: this.incomeFormData.on_line_amount,
          ad_project_id: this.formdata.ad_project_id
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
        callback(new Error('请输入合同号'))
      }
    }
    var validateRebateType = (rule, value, callback) => {
      if (this.incomeFormData.rebate_amount > 0 && !value) {
        callback(new Error('请选择返利类型'))
      } else {
        callback()
      }
    }
    var validateurl = (rule, value, callback) => {
      if (this.expendFormData.supplier_value == 'Personal_0' && !this.expendFormData.contract_no && !value) {
        callback(new Error('请上传凭证'))
      } else {
        callback()
      }
    }
    var validateExpendNo = (rule, value, callback) => {
      if (this.expendFormData.is_share_amount === 1 && !value) {
        callback(new Error('请选择分摊单号'))
      } else {
        callback()
      }
    }
    return {
      detailId: this.$route.query.id,
      backPath: this.$route.query.backPath,
      flagType: this.$route.query.type, // 1 新增 2 编辑 3 详情
      total: 0,
      docModel: 'AdPromoteModule',
      queryName: 'GetAdPromoteById',
      module: 'hr',
      detailLoading: false,
      formdata: {
        income_list: [],
        expend_list: []
      },
      detail_function_method: 'Jinjia.HR.API.Promote.GetAdPromoteIncomeList',
      expend_function_method: 'Jinjia.HR.API.Promote.GetAdPromoteExpendList',
      incomeDetailModel: 'AdPromoteIncomeDetailModule',
      expendDetailModel: 'AdPromoteExpendDetailModule',
      incomeQueryName: 'GetAdPromoteIncomeById',
      expendQueryName: 'GetAdPromoteExpendById',
      activeTableRow1: {},
      activeTableRow2: {},
      multipleSelection1: [],
      multipleSelection2: [],
      incomeTitle: '',
      expendTitle: '',
      dialogVisibleIncome: false,
      dialogVisibleExpend: false,
      saveLoading1: false,
      saveLoading2: false,
      incomeFormData: {},
      expendFormData: {},
      baseInfo: {},
      expendSupplierList: [],
      needShowTabName: ['operationLog'],
      logData: {},
      addIncomeFlag: true,
      incomeExampleAmount: 0, // 虚拟刊例价
      profitTipMsg: '', // 本单红人收益批注
      serviceTipMsg: '', // 本单红人服务费批注
      expendnoList: [],
      AdPromoteIncomeDetailIndex: null, // 广告明细项禁用类型
      AdPromoteExpendDetailIndex: null, // 广告支出项禁用类型
      rules1: {
        ad_cost_type: [{ required: true, message: '请选择支出项', trigger: 'change' }],
        example_amount: [{ required: true, message: '请输入刊例价', trigger: 'blur' }],
        discount: [{ required: true, message: '请输入折扣', trigger: 'blur' }],
        hr_offers_amount: [{ required: true, message: '请输入红人报价', trigger: 'blur' }],
        contract_amount: [{ required: true, message: '请输入合同金额', trigger: 'blur' }],
        on_line_amount: [{ required: true, message: '请输入线上金额', trigger: 'blur' }],
        off_line_amount: [{ required: true, message: '请输入线下金额', trigger: 'blur' }],
        contract_no: [
          { required: true, validator: validatecontract1, trigger: 'blur' }
        ],
        rebate_rate: [{ required: true, message: '请输入返率', trigger: 'blur' }],
        rebate_amount: [{ required: true, message: '请输入返利金额', trigger: 'blur' }],
        rebate_type: [{ required: true, validator: validateRebateType, trigger: 'change' }],
        happen_time: [{ required: true, message: '请选择发生时间', trigger: 'change' }],
        tax_rate: [{ required: true, message: '请输入税率', trigger: 'blur' }]
      },
      rules2: {
        ad_cost_type: [{ required: true, message: '请选择支出项', trigger: 'change' }],
        supplier_value: [{ required: true, message: '请选择供应商', trigger: 'change' }],
        amount: [{ required: true, message: '请输入金额', trigger: 'blur' }],
        discount: [{ required: true, message: '请输入折扣', trigger: 'blur' }],
        actual_amount: [{ required: true, message: '请输入实际金额', trigger: 'blur' }],
        contract_no: [
          { required: true, message: '请输入合同号', trigger: 'blur' }
        ],
        certificate_url: [{ required: this.isRequiredUrl, validator: validateurl, trigger: 'change' }],
        happen_time: [{ required: true, message: '请选择发生时间', trigger: 'change' }],
        share_promote_expend_no: [{ validator: validateExpendNo, trigger: ['change', 'blur'] }]
      }
    }
  },
  computed: {
    isRequiredUrl() {
      const { supplier_value, contract_no } = this.expendFormData
      return supplier_value === 'Personal_0' && !contract_no
    }
  },
  created() {
    this.getInfo()
    this.detailId && this.getDetail(this.docModel, this.queryName, this.detailId, 'formdata')
  },
  methods: {
    number_format,
    deepClone,
    parseTime,
    addClac,
    getInfo() {
      GetBaseData({
        codetypes:
          'ad_cost_type,ad_rebate_type,ad_promote_mark_type,ad_type_taxrate'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'baseInfo', response.data.res_content)
          this.getTipData()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取分摊单号下拉列表
    getExpendnoList() {
      detailApis.GetShareExpendNoList({
        ad_promote_id: this.detailId,
        ad_expend_id: this.expendFormData.ad_promote_income_detail_id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.expendnoList = res.data.res_content
          if (this.expendnoList.length === 1) {
            this.$set(this.expendFormData, 'share_promote_expend_no', this.expendnoList[0].name)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取底部提示语
    getTipData() {
      const tipList = this.baseInfo.ad_promote_mark_type
      tipList && tipList.forEach(element => {
        if (element.value === '本单红人收益') {
          this.$set(this, 'profitTipMsg', element.name)
        } else if (element.value === '本单红人服务费') {
          this.$set(this, 'serviceTipMsg', element.name)
        }
      })
    },
    // 获取底部金额合计
    getAmountTotal(id) {
      detailApis.GetPromoteTotalAmount({
        ad_promote_id: id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          this.$set(this.formdata, 'hr_profit_amount', data.hr_profit_amount)
          this.$set(this.formdata, 'hr_service_amount', data.hr_service_amount)
          this.$set(this.formdata, 'total_expend_amount', data.total_expend_amount)
          this.$set(this.formdata, 'total_income_amount', data.total_income_amount)
          this.$set(this.formdata, 'total_profit_amount', data.total_profit_amount)
          this.$set(this.formdata, 'total_rebate_amount', data.total_rebate_amount)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取供应商下拉列表
    getExpendSupplierList(costType) {
      detailApis.GetExpendSupplierList({
        ad_cost_type: costType,
        ad_project_id: this.formdata.ad_project_id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.expendSupplierList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 广告详情
    getDetail(docModels, queryName, detailId, data) {
      const formData = {
        docModel: docModels,
        queryName: queryName,
        id: detailId
      }
      const params = {
        module: this.module,
        params: { ...formData }
      }
      this.detailLoading = true
      lowCodeApis.GetDocumentById({
        ...params
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          const info = response.data.res_content.info
          if (data === 'formdata') {
            this[data] = info
            this.logData = {
              listQuery: {
                key: +this.detailId,
                table: 'ad_promote_tbl',
                serviceCode: this.module
              }
            }
            this.getAmountTotal(info.id)
          } else {
            this.formatData(info, data)
            this.$set(this, 'incomeExampleAmount', 0) // 初始化虚拟刊例价为0
            if (data === 'expendFormData') {
              this.getIsCanAddIncome()
              this.getExpendnoList()
            }
            this.$nextTick(() => {
              this.$refs.expendForm && this.$refs.expendForm.clearValidate()
              this.$refs.incomeForm && this.$refs.incomeForm.clearValidate()
            })
          }
          this.$nextTick(() => {
            if (+this.flagType === 2) {
              const type = data === 'formdata' ? 'AdPromote' : data === 'expendFormData' ? 'AdPromoteExpendDetail' : 'AdPromoteIncomeDetail'
              this.getAdDisabledFieldType(type, info.id)
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.detailLoading = false
      })
    },
    getAdDisabledFieldType(type, Id) {
      /*
        isDisableIndex分类规则：
        1：执行中、未开票、未收款
        2：执行中、已开票、未收款
        3：执行中、未开票、已收款
        4：执行中、已开票、已收款
        5：当天>入账月份次月6号
        6：待验收、未开票、未收款、无入账月份或当天<=入账月份次月6号
        7：待验收、已开票、未收款、无入账月份或当天<=入账月份次月6号
        8：待验收、未开票、已收款、无入账月份或当天<=入账月份次月6号
        9：待验收、已开票、已收款、无入账月份或当天<=入账月份次月6号
        9：待验收、已开票、已收款、无入账月份或当天<=入账月份次月6号
        10：已验收
      */
      detailApis.GetAdDisabledFieldType({
        adBusinessType: type,
        id: Id
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const res_content = response.data.res_content
          if (type === 'AdPromote') {
            this.$set(this.formdata, ['isDisableIndex'], res_content)
          } else {
            this.$set(this, [type + 'Index'], res_content)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 明细/支出弹框 格式化折扣、税率、返率
    formatData(info, data) {
      const formdata = deepClone(info)
      formdata.discount = Number((info.discount * 100).toFixed(2))
      if (data === 'incomeFormData') {
        formdata.rebate_rate = Number((info.rebate_rate * 100).toFixed(2))
        formdata.tax_rate = Number((info.tax_rate * 100).toFixed(2))
      } else {
        this.getExpendSupplierList(info.ad_cost_type) // 支出弹框获取供应商下拉列表
      }
      this[data] = deepClone(formdata)
    },
    // 打开明细弹框
    handleAddIncome(expendFormData) {
      this.dialogVisibleIncome = true
      const taxTateBase = this.baseInfo.ad_type_taxrate.find(data => data.value === this.formdata.ads_type_value)
      const tax_rate = taxTateBase === undefined ? 0 : (taxTateBase.name * 100)// 税率配置的百分比小数，需要乘以100
      this.$set(this, 'incomeExampleAmount', 0)
      this.incomeTitle = '新增明细'
      this.incomeFormData = {
        ad_promote_expend_detail_id: expendFormData.id || 0, // 关联的明细支出id
        ad_cost_type: expendFormData.ad_cost_type || '',
        example_amount: undefined,
        discount: 100,
        hr_offers_amount: undefined,
        contract_amount: undefined,
        on_line_amount: 0,
        off_line_amount: undefined,
        contract_no: '',
        rebate_rate: 0,
        rebate_amount: 0,
        rebate_type: '',
        happen_time: this.parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}'), // 默认当天
        tax_rate: tax_rate,
        remark: '',
        is_amount_change: 0
      }
      this.$nextTick(() => {
        this.$refs.incomeForm && this.$refs.incomeForm.clearValidate()
      })
    },
    // 打开支出明细弹框
    handleAddExpend(incomeFormData) {
      this.dialogVisibleExpend = true
      this.expendTitle = '新增支出'
      this.expendFormData = {
        ad_promote_income_detail_id: incomeFormData.id || 0, // 广告明细id
        ad_cost_type: incomeFormData.ad_cost_type || '',
        supplier_value: '', // 供应商
        amount: undefined,
        discount: 100,
        actual_amount: undefined,
        contract_no: '',
        happen_time: this.parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}'), // 默认当天
        is_share_amount: 0, // 与红人分摊，默认否
        certificate_url: '',
        remark: ''
      }
      if (this.expendFormData.ad_cost_type) this.getExpendSupplierList(this.expendFormData.ad_cost_type)
      if (this.expendFormData.ad_cost_type == 'Promote' || this.expendFormData.ad_cost_type == 'SaleService') this.getAmount()
      this.getIsCanAddIncome()
      this.getExpendnoList()
      this.$nextTick(() => {
        this.$refs.expendForm && this.$refs.expendForm.clearValidate()
      })
    },

    handleOpenDetail(row, type) {
      if (type == 1) {
        this.dialogVisibleIncome = true
        this.incomeTitle = '编辑明细'
        this.getDetail(this.incomeDetailModel, this.incomeQueryName, row.id, 'incomeFormData')
      } else {
        this.dialogVisibleExpend = true
        this.expendTitle = '编辑支出'
        this.getDetail(this.expendDetailModel, this.expendQueryName, row.id, 'expendFormData')
      }
    },
    // 删除明细
    handleDelete(orderType, orderDelType) {
      this.$confirm('删除此单会同时删除此单关联单据，确认删除？', '确认删除？', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          let del_list = []
          if (orderDelType === 'batch') {
            del_list = this['multipleSelection' + orderType].map(item => item.id)
          } else {
            del_list = [this['activeTableRow' + orderType].id]
          }
          detailApis[orderType === 1 ? 'DelPromoteIncomeById' : 'DelPromoteExpendById']({
            del_ids: del_list
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.getDetail(this.docModel, this.queryName, this.detailId, 'formdata')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
    },
    /**
     * @description: 明细金额联动计算
     * @param {type}
     * @return {type}
     */
    // 获取线下金额 = 合同金额-线上金额
    getOffLineAmount() {
      if (this.incomeFormData.contract_amount) { this.$set(this.incomeFormData, 'off_line_amount', this.incomeFormData.contract_amount - this.incomeFormData.on_line_amount) }
    },
    // 获取线上金额 = 合同金额-线下金额
    getOnLineAmount() {
      if (this.incomeFormData.contract_amount) { this.$set(this.incomeFormData, 'on_line_amount', this.incomeFormData.contract_amount - this.incomeFormData.off_line_amount) }
    },
    // 计算税费
    getTaxAmount() {
      if (this.incomeFormData.example_amount) {
        // 税费= 刊例价*折扣*税率
        return this.incomeFormData.example_amount * (this.incomeFormData.discount / 100) * (this.incomeFormData.tax_rate / 100)
      } else if (this.incomeFormData.contract_amount) {
        // 税费 = 合同金额-(合同金额/(1+税率))
        return this.incomeFormData.contract_amount - (this.incomeFormData.contract_amount / (1 + (this.incomeFormData.tax_rate / 100)))
      }
    },
    // 获取返率 = 返利金额/（合同金额-税费)
    getRebateRate() {
      const tax_amount = this.getTaxAmount()
      if (this.incomeFormData.contract_amount) {
        this.$set(this.incomeFormData, 'rebate_rate', (this.incomeFormData.rebate_amount / (this.incomeFormData.contract_amount - tax_amount)) * 100)
      }
    },
    // 获取返利金额 = (合同金额-税费)*返率
    getRebateAmount() {
      const tax_amount = this.getTaxAmount()
      this.$set(this.incomeFormData, 'rebate_amount', (this.incomeFormData.contract_amount - tax_amount) * (this.incomeFormData.rebate_rate / 100))
    },
    // 获取折扣 = 合同金额/（1+税率）/刊例价
    getDiscount() {
      if (this.incomeFormData.example_amount) {
        const tax_rate = 1 + (this.incomeFormData.tax_rate / 100)
        this.$set(this.incomeFormData, 'discount', (this.incomeFormData.contract_amount / tax_rate / this.incomeFormData.example_amount) * 100)
      }
    },
    // 获取红人报价 = 刊例价*折扣-返利金额
    getHrOffersAmount() {
      if (this.incomeFormData.example_amount) {
        this.$set(this.incomeFormData, 'hr_offers_amount', (this.incomeFormData.example_amount * (this.incomeFormData.discount / 100) - this.incomeFormData.rebate_amount) || 0)
      }
    },
    // 获取合同金额 = 刊例价*折扣*（1+税率）
    getcontractAmount() {
      const example_amount = this.incomeFormData.example_amount || this.incomeExampleAmount
      const tax_rate = 1 + (this.incomeFormData.tax_rate / 100)
      if (example_amount && this.incomeFormData.discount) {
        this.$set(this.incomeFormData, 'contract_amount', (example_amount * (this.incomeFormData.discount / 100) * tax_rate) || 0)
      }
      this.getOffLineAmount()
      this.getRebateRate()
    },
    // 刊例价变化时，影响红人报价、合同金额
    handleChangeExampleAmount() {
      this.getHrOffersAmount()
      this.getcontractAmount()
    },
    // 折扣变化时，影响红人报价、合同金额
    handleChangeDiscount() {
      this.getHrOffersAmount()
      this.getcontractAmount()
    },
    // 合同金额变化时，影响线下金额、返率、折扣
    handleChangeContractAmount() {
      this.getOffLineAmount()
      this.getRebateRate()
      this.getDiscount()
      if (this.incomeFormData.ad_cost_type !== 'Promote') {
        this.getIncomeExampleAmount()
      }
    },
    // 返利金额变化时，影响返率和红人报价
    handleChangeRebateAmount() {
      this.getRebateRate()
      this.getHrOffersAmount()
    },
    // 税率变化时，影响合同金额、返率
    handleChangeTaxRate() {
      // 当费用项是推广费时，通过刊例价计算合同金额，不需要通过虚拟刊例价合同金额
      if (this.incomeFormData.ad_cost_type == 'Promote') {
        this.getcontractAmount()
      } else {
        this.getIncomeExampleAmount() // 影响虚拟刊例价
      }
      this.getRebateRate()
    },
    // 当无刊例价时，计算虚拟刊例价
    getIncomeExampleAmount() {
      const { contract_amount, discount, tax_rate } = this.incomeFormData
      let incomeExampleAmount = 0
      if (contract_amount && tax_rate && discount) {
        const tax_rates = 1 + this.incomeFormData.tax_rate / 100
        incomeExampleAmount = this.incomeFormData.contract_amount / tax_rates / (discount / 100)// 刊例价 = 合同金额 /(1+税率)/折扣
        this.$set(this, 'incomeExampleAmount', Number(incomeExampleAmount.toFixed(2)))
      }
    },
    /**
     * @description: 费用项金额联动计算
     * @param {type}
     * @return {type}
     */
    getActualAmount() {
      if (this.expendFormData.amount && this.expendFormData.discount) {
        this.$set(this.expendFormData, 'actual_amount', (this.expendFormData.amount * this.expendFormData.discount) / 100)
      }
    },
    getExpendDiscount() {
      if (this.expendFormData.amount && this.expendFormData.actual_amount) {
        this.$set(this.expendFormData, 'discount', (this.expendFormData.actual_amount / this.expendFormData.amount) * 100)
      }
    },
    getAmount() {
      detailApis.ExpendNumerationAmount({
        ad_promote_id: this.formdata.id,
        ad_promote_income_detail_id: this.expendFormData.ad_promote_income_detail_id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(this.expendFormData, 'amount', res.data.res_content.amount)
          this.getActualAmount()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 明细弹框费用项非推广费类型时，清空刊例价
    handleChangeIncomeCostType(costType) {
      if (costType && costType != 'Promote') {
        this.$set(this.incomeFormData, 'example_amount', undefined)
      }
    },
    // 费用项变化时
    handleChangeExpendCostType(costType) {
      this.expendSupplierList = []
      if (costType) {
        this.getExpendSupplierList(costType) // 获取供应商
        if (costType === 'Promote' || costType === 'SaleService') this.getAmount() // 费用项为推广费时，金额=红人报价和红人参数配置计算
      }
    },
    // 供应商变化时
    handleChangeSupplier(supplier_value) {
      const organFlag = supplier_value.indexOf('Organ') > -1
      if (organFlag && !this.expendFormData.contract_no) {
        detailApis.GetHrKOlContractNo({
          hr_id: this.formdata.hr_id,
          ad_project_id: this.formdata.ad_project_id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            const contract_no = res.data.res_content
            contract_no && this.$set(this.expendFormData, 'contract_no', contract_no)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 判断是否可以生成关联明细
    getIsCanAddIncome() {
      if (this.expendFormData.ad_promote_income_detail_id == 0) {
        this.$set(this, 'addIncomeFlag', false)
      } else {
        this.$set(this, 'addIncomeFlag', true)
      }
    },
    uploadFile(i) {
      this.$set(this.expendFormData, 'certificate_url', i)
    },
    // 保存明细
    handleSave1(type) {
      this.$refs.incomeForm.validate((valid) => {
        if (valid) {
          const incomeFormData = deepClone(this.incomeFormData)
          const { on_line_amount, contract_amount, off_line_amount, rebate_amount, discount, rebate_rate, tax_rate } = incomeFormData
          if (on_line_amount > contract_amount) {
            return this.$message.warning('线上金额不能大于合同金额')
          }
          if (off_line_amount > contract_amount) {
            return this.$message.warning('线下金额不能大于合同金额')
          }
          if (rebate_amount > contract_amount && incomeFormData.ad_cost_type !== 'Repair') {
            return this.$message.warning('返利金额不能大于合同金额')
          }
          incomeFormData.discount = Number((discount / 100).toFixed(2))
          incomeFormData.rebate_rate = Number((rebate_rate / 100).toFixed(2))
          incomeFormData.tax_rate = Number((tax_rate / 100).toFixed(2))
          incomeFormData.ad_promote_id = this.detailId
          const formData = {
            docModel: this.incomeDetailModel,
            'formData': JSON.stringify({ ...incomeFormData })
          }
          const params = {
            module: this.module,
            params: { ...formData }
          }
          this.saveLoading1 = true
          lowCodeApis.SaveDocument(params).then(res => {
            this.saveLoading1 = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.dialogVisibleIncome = false
              this.getDetail(this.docModel, this.queryName, this.detailId, 'formdata')
              if (type === 1) {
                this.dialogVisibleExpend = true
                this.expendTitle = '新增支出'
                incomeFormData.id = res.data.res_content
                this.handleAddExpend(incomeFormData)
              }
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    // 保存支出
    handleSave2(type) {
      this.$refs.expendForm.validate((valid) => {
        if (valid) {
          let flag = false
          const { supplier_value, is_share_amount, ad_promote_income_detail_id } = this.expendFormData
          const organFlag = supplier_value.indexOf('Organ') > -1
          if (ad_promote_income_detail_id === 0 && organFlag) {
            return this.$message.error('供应商为红人结算公司，请关联明细创建支出！')
          }
          if (organFlag && is_share_amount === 1) {
            flag = true
          }
          if (flag) {
            return this.$message.error('供应商为红人结算公司，与红人分摊不可选')
          }
          const expendFormData = deepClone(this.expendFormData)
          if (organFlag) {
            expendFormData.share_promote_expend_no = ''
          }
          expendFormData.discount = Number((expendFormData.discount / 100).toFixed(2))
          expendFormData.ad_promote_id = this.detailId
          const formData = {
            docModel: this.expendDetailModel,
            'formData': JSON.stringify({ ...expendFormData })
          }
          const params = {
            module: this.module,
            params: { ...formData }
          }
          this.saveLoading2 = true
          lowCodeApis.SaveDocument(params).then(res => {
            this.saveLoading2 = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.dialogVisibleExpend = false
              this.getDetail(this.docModel, this.queryName, this.detailId, 'formdata')
              if (type === 1) {
                this.dialogVisibleIncome = true
                this.expendTitle = '新增明细'
                expendFormData.id = res.data.res_content
                this.handleAddIncome(expendFormData)
              }
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    summaryMethod1(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      let on_line_amounts = 0
      let off_line_amounts = 0
      values['example_amount'] = data.map(item =>
        Number(item['example_amount'])
      )
      values['hr_offers_amount'] = data.map(item =>
        Number(item['hr_offers_amount'])
      )
      values['contract_amount'] = data.map(item =>
        Number(item['contract_amount'])
      )
      values['on_line_amount'] = data.map(item =>
        Number(item['on_line_amount'])
      )
      values['off_line_amount'] = data.map(item =>
        Number(item['off_line_amount'])
      )
      values['rebate_amount'] = data.map(item =>
        Number(item['rebate_amount'])
      )
      values['com_not_income_amount'] = data.map(item =>
        Number(item['com_not_income_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'example_amount':
            sums[index] = this.sum(values['example_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_offers_amount':
            sums[index] = this.sum(values['hr_offers_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'contract_amount':
            sums[index] = this.sum(values['contract_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'on_line_amount':
            on_line_amounts = this.sum(values['on_line_amount'])
            sums[index] = this.number_format(on_line_amounts)
            break
          case 'off_line_amount':
            off_line_amounts = this.sum(values['off_line_amount'])
            sums[index] = this.number_format(off_line_amounts)
            break
          case 'rebate_amount':
            sums[index] = this.sum(values['rebate_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'com_not_income_amount':
            sums[index] = this.sum(values['com_not_income_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    summaryMethod2(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['amount'] = data.map(item =>
        Number(item['amount'])
      )
      values['actual_amount'] = data.map(item =>
        Number(item['actual_amount'])
      )
      values['hr_not_income_amount'] = data.map(item =>
        Number(item['hr_not_income_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'amount':
            sums[index] = this.sum(values['amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'actual_amount':
            sums[index] = this.sum(values['actual_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_not_income_amount':
            sums[index] = this.sum(values['hr_not_income_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    selectInit1(row) {
      return row.can_edit == 1
    },
    selectInit2(row) {
      return ['TaxAmount', 'Rebate'].indexOf(row.ad_cost_type) === -1 && row.can_edit == 1
    },
    getSelectionData1(data) {
      this.multipleSelection1 = data
    },
    getSelectionData2(data) {
      this.multipleSelection2 = data
    },
    handleSelectionChangeAll(data) {
      let isAllTrue = false
      const cpdata = deepClone(data)
      cpdata.forEach(element => {
        if (element.promote_income_no) {
          if (element.ad_status == 'Accepted') { isAllTrue = true }
        }
      })
      if (isAllTrue) {
        return this.$message({
          type: 'warning',
          message: '关联的明细广告状态为已验收不可删除'
        })
      }
    },
    rightMenuOperation1(childProps) {
      const { row, column, event } = childProps
      if (this.flagType < 3) this.$refs.menu1.openMenu(row, column, event)
      this.activeTableRow1 = row
    },
    rightMenuOperation2(childProps) {
      const { row, column, event } = childProps
      if (this.flagType < 3) this.$refs.menu2.openMenu(row, column, event)
      this.activeTableRow2 = row
    },
    // 去编辑
    handleEdit() {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '2',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.backPath,
        query: {
          t: +new Date()
        }
      })
    }
  }
}
</script>
