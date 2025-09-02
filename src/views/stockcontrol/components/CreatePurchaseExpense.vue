<template>
  <div :class="{'CreatePurchaseExpense':true,'lookDetailActive' :flag === 3}">
    <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="150px" class="demo-ruleForm">
      <el-row class="feeRow">
        <el-col :span="8">
          <el-form-item label='费用类型' prop='lading_fee_type'>
            <el-select :disabled="flag === 3" v-trim v-model='formdata.lading_fee_type' :class="[selectFee,'selefa']" @change="handleFeeType" style="width:100%;" filterable placeholder='请选择费用类型'>
              <el-option v-for="(item,index) in lading_fee_typeList" :key="item.value" :label="item.name" :value="item.value">
                <div class="feeDiv">
                  <span class="feeSpan" :style="{...feeSpan,'backgroundColor':colors[index],'padding':'0px 10px'}">{{item.name}}</span>
                </div>
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='费用供应商' prop='logistics_company_cust_id'>
            <SupplierTemplate :flag="flag" :disabled="flag === 3" :ladingFee="formdata.lading_fee_type" :logisticsIdProp.sync="formdata.logistics_company_cust_id"></SupplierTemplate>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='运输方式' prop='transport_type'>
            <el-select :disabled="flag === 3" v-trim v-model='formdata.transport_type' style="width:100%;" clearable filterable placeholder='请选择运输方式'>
              <el-option v-for="item in transport_type" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label='运单号/提单号' prop='lading_bill_no'>
            <el-input :disabled="flag === 3" placeholder='请填写运单号/提单号' v-trim v-model='formdata.lading_bill_no'></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='承运商' prop='delivery_company_cust_id'>
            <el-select :disabled="flag === 3" v-trim v-model='formdata.delivery_company_cust_id' style="width:100%;" clearable filterable placeholder='请选择承运商'>
              <el-option v-for="item in delivery_company_cust_idList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='毛重(kg)' prop='weight'>
            <el-input ref="weightInput" :disabled="flag === 3" @keyup.native="handleKeyUp($event)" @change="handleCalcAmount" placeholder='请输入毛重' v-trim v-model='formdata.weight'></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label='出发地' prop='start_place'>
            <el-select :disabled="flag === 3" v-trim v-model='formdata.start_place' style="width:100%;" clearable filterable placeholder='请选择出发地'>
              <el-option v-for="item in start_placeList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='目的地' prop='arrival_place'>
            <el-select :disabled="flag === 3" v-trim v-model='formdata.arrival_place' style="width:100%;" clearable filterable placeholder='请选择目的地'>
              <el-option v-for="item in arrival_placeList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='业务发生日期' prop='business_date'>
            <el-date-picker :disabled="flag === 3" type="date" placeholder='请选择业务发生日期' v-trim v-model='formdata.business_date' value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label='出发日期' prop='start_date'>
            <el-date-picker :disabled="flag === 3" :picker-options="pickerOptionsStart" type="date" placeholder='请选择出发日期' v-trim v-model='formdata.start_date' value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='预计到达日期' prop='arrival_date'>
            <el-date-picker :disabled="flag === 3" type="date" :picker-options="pickerOptionsEnd" placeholder='请选择预计到达日期' v-trim v-model='formdata.arrival_date' value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='应付月份' prop='payable_month'>
            <el-date-picker :disabled="flag === 3" type="month" placeholder='请选择应付月份' v-trim v-model='formdata.payable_month' value-format="yyyy-MM" style="width: 100%;"></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label='币种' prop='currency_code'>
            <el-select :disabled="flag === 3" v-trim v-model='formdata.currency_code' style="width:100%;" clearable filterable placeholder='请选择币种' @change="getCurrencyRate">
              <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label='汇率' prop='currency_rate'>
            <div class="flex_between_center">
              <el-input :disabled="flag === 3 || formdata.currency_code === 'CNY' || !formdata.currency_code" placeholder='请输入汇率' class="flex_grow" @blur="handleTransportRateCalc(3)" @keyup.native="handleKeyUprate($event)" @change="handleCalcAmount" v-trim v-model='formdata.currency_rate' style="width:70%;"></el-input>
              <el-button class="el-icon-refresh" @click="getCurrencyRate" :disabled="!formdata.currency_code || flag === 3"></el-button>
            </div>
          </el-form-item>
        </el-col>
        <!--收货单号 style="font-size:18px;cursor:pointer;color:#409eff"-->
        <el-col :span="8" v-if="formdata.lading_fee_type === '3'">
          <el-form-item label='收货单号' prop='receiving_number'>
            <el-input :disabled="flag === 3" placeholder='请输入收获单号' v-trim v-model='formdata.receiving_number' style="width:100%;"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item :label="(formdata.lading_fee_type === '3' || formdata.lading_fee_type === '4') ? '预估含税金额(原币)' : '预估金额(原币)'" prop='rate_total_trans_fee'>
            <el-input :disabled="flag === 3" placeholder='请输入预估金额' @blur="handleTransportRateCalc(1)" @change="handleCalcAmount" @keyup.native="handleKeyUp($event)" v-trim v-model='formdata.rate_total_trans_fee' style="width:50%;"></el-input>
            <span style="font-size:14px;">￥{{formdata.cost_amount || '0.00'}}</span>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item :label="(formdata.lading_fee_type === '3' || formdata.lading_fee_type === '4') ? '实际含税金额(原币)' : '实际金额(原币)'" prop='actual_total_trans_fee'>
            <el-input :disabled="actualFlag || flag === 3" placeholder='请输入实际金额 ' @blur="handleTransportRateCalc(2)" @change="handleCalcAmount" @keyup.native="handleKeyUp($event)" v-trim v-model='formdata.actual_total_trans_fee' style="width:50%;"></el-input>
            <span style="font-size:14px;">￥{{formdata.cost_amount_actual || '0.00'}}</span>
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="formdata.lading_fee_type === '3' || formdata.lading_fee_type === '4'">
          <el-form-item label='税额' prop='tax_amount'>
            <el-input :disabled="flag === 3" placeholder='请输入税额' @keyup.native="handleKeyUpTax($event)" @change="handleCalcAmount" v-trim v-model='formdata.tax_amount' style="width:100%;"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label='备注' prop='remark'>
            <el-input :disabled="flag === 3" type="textarea" :rows="1" placeholder='请输入备注' v-trim v-model='formdata.remark' style="width:100%;"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label='附件' prop='resource_1'>
            <UploadFile :files="formdata.resource_1" :isAllow="flag !== 3" :filenames="formdata.resource_1_name" id="logo" :maxFiles="9999" @changeFileName="changeFileNameF" :disabled='true' @changeFile="changeCompact"></UploadFile>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 关联采购单 0是毛重1是数量-->
      <el-row>
        <div class="block" style="height: 20px;">
          <el-col :span="18">
            <el-divider content-position="center">{{feeDiff === 2 ? '关联销售单' : '关联采购单'}}</el-divider>
          </el-col>
          <el-col :offset="2" style="margin-top: -8px;" :span="4">
            <el-checkbox v-trim v-model="formdata.share_type" :disabled="flag === 3" @change="handleCalcAmount" :true-label="0" :false-label="1">分摊单位改为毛重</el-checkbox>
          </el-col>
        </div>
        <el-row>
          <el-table style="margin-bottom:20px;" :key="2" ref="list" :data="list" border :header-cell-class-name="must" @header-click="handleClickHeader" show-summary :summary-method="getSummaries" fit stripe highlight-current-row :height="300-summaryHeight">
            <el-table-column label=" " type="index" align="center" width="40"></el-table-column>
            <el-table-column width="40" align="center" v-if="flag !== 3">
              <template slot-scope="scope">
                <span v-if="scope.$index != list.length - 1" class="el-icon-delete" style="color:#f56c6c;cursor:pointer;" @click="handleDelete(scope.$index, scope.row)"></span>
              </template>
            </el-table-column>
            <el-table-column :label="feeDiff === 2 ? '销售/调拨单号' : '采购/调拨单号'" prop='wdt_purchase_no' width="180" align="left">
              <template slot-scope="scope">
                <div v-if="flag === 3 ? false : (scope.$index == list.length - 1)">
                  <!-- 限制如果是费用单进行精确搜索 -->
                  <div v-if="feeDiff !== 2">
                    <PurchaseTemplate :listArr="list" @updateData="handleUpdateData" @updateFromTable="handleUpdateFromTable" :shareType="formdata.share_type"></PurchaseTemplate>
                  </div>
                  <div v-else>
                    <el-input placeholder='请输入销售/调拨单号' v-trim v-model="purchaseNo" @blur="handleSaleNo"></el-input>
                  </div>
                </div>
                <div v-else>
                  <span>{{scope.row.wdt_purchase_no}}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column :label='feeDiff === 2 ? "店铺":"供应商简称"' prop='provider_name' :show-overflow-tooltip="true" width="140" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.provider_name}}</span>
              </template>
            </el-table-column>
            <el-table-column :label='feeDiff === 2 ? "出库仓库":"到货仓库"' prop='warehouse_name' :show-overflow-tooltip="true" width="80" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.warehouse_name}}</span>
              </template>
            </el-table-column>
            <el-table-column :label='feeDiff === 2 ? "销售总金额":"采购总金额"' prop='total_amount' width="120" align="right">
              <template slot-scope="scope">
                <span v-if="flag === 3 ? true : scope.$index != list.length-1">{{ amountFormat(scope.row.total_amount)}}
                  <el-tag v-if="scope.row.purchase_currency_code" type="primary">{{scope.row.purchase_currency_code}}</el-tag>
                </span>
              </template>
            </el-table-column>
            <el-table-column label='分摊总金额(￥)' prop='ori_total_share_amount_rmb' width="100" align="right">
              <template slot-scope="scope">
                <el-popover @show="handleShowGridData(scope.row.wdt_purchase_no)" :open-delay="500" :disabled="scope.row.ori_total_share_amount_rmb== 0" placement="right" width="650" trigger="hover">
                  <el-table :data="gridData">
                    <el-table-column width="100" prop="lading_bill_no" :show-overflow-tooltip="true" label="运单号">
                      <template slot-scope="scopeData">
                        <span>{{ scopeData.row.lading_bill_no}}</span>
                      </template>
                    </el-table-column>
                    <el-table-column width="100" prop="logistics_company" :show-overflow-tooltip="true" label="供应商简称">
                      <template slot-scope="scopeData">
                        <span>{{ scopeData.row.logistics_company}}</span>
                      </template>
                    </el-table-column>
                    <el-table-column width="90" prop="lading_fee_type_name" label="费用类型">
                      <template slot-scope="scopeData">
                        <span class="span1" v-if="scopeData.row.lading_fee_type_name === '国际运费'">{{ scopeData.row.lading_fee_type_name }}</span>
                        <span class="span2" v-if="scopeData.row.lading_fee_type_name === '国内运费'">{{ scopeData.row.lading_fee_type_name }}</span>
                        <span class="span3" v-if="scopeData.row.lading_fee_type_name === '国际其他费'">{{ scopeData.row.lading_fee_type_name }}</span>
                        <span class="span4" v-if="scopeData.row.lading_fee_type_name === '国内报关费'">{{ scopeData.row.lading_fee_type_name }}</span>
                        <span class="span5" v-if="scopeData.row.lading_fee_type_name === '国内其他费'">{{ scopeData.row.lading_fee_type_name }}</span>
                        <span class="span6" v-if="scopeData.row.lading_fee_type_name === '关税'">{{ scopeData.row.lading_fee_type_name }}</span>
                        <span class="span7" v-if="scopeData.row.lading_fee_type_name === '国内快递/物流费'">{{ scopeData.row.lading_fee_type_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column width="90" prop="actual_total_trans_fee" label="费用单金额" align="right">
                      <template slot-scope="scopeData">
                        <span>{{ amountFormat(scopeData.row.fee_share_type==0?scopeData.row.rate_total_trans_fee:scopeData.row.actual_total_trans_fee)}}</span>
                        <span class="grayGreen">{{scopeData.row.currency_code}}</span>
                      </template>
                    </el-table-column>
                    <el-table-column width="70" prop="ori_share_amount" label="分摊金额" align="right">
                      <template slot-scope="scopeData">
                        <span v-if="scopeData.row.ori_share_amount">{{ amountFormat(scopeData.row.ori_share_amount)}}</span>
                      </template>
                    </el-table-column>
                    <el-table-column width="70" prop="create_user" label="制单员">
                      <template slot-scope="scopeData">
                        <span>{{ scopeData.row.create_user}}</span>
                      </template>
                    </el-table-column>
                    <el-table-column width="100" prop="create_time" label="制单日期">
                      <template slot-scope="scopeData">
                        <span>{{ parseTime(scopeData.row.create_time,'{y}-{m}-{d}')}}</span>
                      </template>
                    </el-table-column>
                  </el-table>
                  <div v-show="flag === 3 ? true : (scope.$index != list.length-1)" slot="reference">
                    <span>{{ amountFormat(scope.row.ori_total_share_amount_rmb)}}</span>
                  </div>
                </el-popover>
              </template>
            </el-table-column>
            <el-table-column :label='feeDiff === 2 ? "已出库数量":"已入库数量"' prop='stockin_num' width="80" align="right">
              <template slot-scope="scope">
                <span v-if="flag === 3 ? true : (scope.$index != list.length-1)">{{ amountFormat(scope.row.stockin_num)}}</span>
              </template>
            </el-table-column>
            <el-table-column :label='feeDiff === 2 ? "出库总数":"采购总数"' prop='purchase_num' width="70" align="right">
              <template slot-scope="scope">
                <span @click="handleClickPurchase(scope.row)" v-if="flag === 3 ? true : (scope.$index != list.length-1)">{{ number_format(scope.row.purchase_num,0)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='分摊数量' v-if="formdata.share_type === 1" prop='share_count' width="90" align="right">
              <template slot-scope="scope">
                <el-input :disabled="flag === 3" v-if="flag === 3 ? true : scope.$index != list.length-1" @focus="handleCountFocus($event)" @change="handleCountChange" type="text" v-trim v-model="scope.row.share_count"></el-input>
              </template>
            </el-table-column>
            <el-table-column label='分摊毛重(kg)' v-if="formdata.share_type === 0" prop='share_weight' width="90" align="center">
              <template slot-scope="scope">
                <el-input :disabled="flag === 3" @keyup.native="handleKeyUp($event)" @focus="handleWeightFocus($event,scope.row)" v-if="flag === 3 ? true : scope.$index != list.length-1" type="text" @change="handleWeightChange" @blur="handleWeightBlur($event,scope.row)" v-trim v-model="scope.row.share_weight"></el-input>
              </template>
            </el-table-column>
            <el-table-column label='本次分摊金额' prop='ori_share_amount' width="100" align="right">
              <template slot-scope="scope">
                <span v-if="scope.row.ori_share_amount">{{ amountFormat(scope.row.ori_share_amount)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='本次分摊金额(￥)' prop='ori_share_amount_rmb' width="110" align="right">
              <template slot-scope="scope">
                <span v-if="scope.row.ori_share_amount_rmb">{{ amountFormat(scope.row.ori_share_amount_rmb)}}</span>
              </template>
            </el-table-column>
            <el-table-column label='分摊完成' v-if="flag !== 3" prop='tag' width="80" align="center">
              <template slot-scope="scope">
                <el-checkbox v-if="scope.$index != list.length-1" :disabled="scope.row.wdt_purchase_no.slice(0,2) === 'TF'" v-trim v-model="scope.row.tag" :true-label="2" :false-label="0"></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column v-if="formdata.lading_fee_type === '3'" label='分摊税额' prop='tax_amount' width="80" align="right">
              <template slot-scope="scope">
                <span v-if="scope.row.tax_amount">{{ amountFormat(scope.row.tax_amount)}}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="flag === 2" label='分摊状态' prop='share_status' width="100" align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.share_status==0">初始</span>
                <span v-if="scope.row.share_status==1">自然完成</span>
                <span v-if="scope.row.share_status==2">强制完成</span>
                <span v-if="scope.row.share_status==3">分摊中</span>
              </template>
            </el-table-column>
            <el-table-column label='备注' prop='share_remark' min-width="118" align="left">
              <template slot-scope="scope">
                <span v-if="flag === 3 ? true : (scope.$index != list.length-1)">
                  <span>{{ scope.row.share_remark }}</span>
                  <el-popover @show="handleShowRemark(scope.row.share_remark)" placement="right" v-trim v-model="scope.row.visibleRemark" width="400" trigger="click">
                    <div style="margin-bottom:10px;">请填写备注</div>
                    <el-form :model="ruleFormRemark" ref="ruleFormRemark" label-width="70px" class="demo-ruleForm">
                      <el-form-item label="备注" prop="remark">
                        <el-input type="textarea" :rows="3" v-trim v-model="ruleFormRemark.share_remark"></el-input>
                      </el-form-item>
                      <el-form-item>
                        <el-button size="mini" @click="scope.row.visibleRemark = false">取消</el-button>
                        <el-button type="primary" size="mini" @click="handleSaveRemark(scope.row)">确定</el-button>
                      </el-form-item>
                    </el-form>
                    <i class="el-icon-edit" v-if="flag !== 3" slot="reference"></i>
                  </el-popover>
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </el-row>
    </el-form>

    <el-row v-if="flag === 1" style="margin-bottom:10px;">
      <el-checkbox v-trim v-model="saveAfterCheck">保存后继续创建下一条</el-checkbox>
    </el-row>
    <el-row v-if="flag === 3">
      <el-col :span="12">
        <el-col :span="8">
          <span>建单人：</span>
          <span>{{create_user_name}}</span>
        </el-col>
        <el-col :span="16">
          <span>建单时间：</span>
          <span>{{parseTime(create_time)}}</span>
        </el-col>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24" class="flex_end_center">
        <el-button v-if="flag == 1||flag==2" @click="handleCencel">取 消</el-button>
        <el-button v-if="flag == 1||flag==2" type="primary" :disabled="disabledRepeatClick" @click="handleSure">保 存</el-button>
        <el-button type="primary" icon="el-icon-delete" :disabled="formdata.is_payed != 'N'" v-if="flag === 3&&isShowBtn" @click="handleDeleteAll">删除</el-button>
        <el-button type="primary" icon="el-icon-edit" v-if="flag === 3&&isShowBtn" @click="handleEdit">去修改</el-button>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import {
  GetOrderInfoSingle, // 根据销售单号请求
  ShareLogisticsFee2PurchaseCost, // 分摊计算
  GetCostOrderFromPurchaseOrder, // 显示费用单详情
  SaveLadingBillCost // 保存
} from "@/api/stockcontrol";
import {
  GetBaseDataByCodetype, // 公用接口
  GetCurrencyRateByCode // 根据币种获取汇率
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, number_format } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import SupplierTemplate from "./SupplierTemplate";
import PurchaseTemplate from "./PurchaseTemplate";
export default {
  name: "createPurchaseExpense",
  components: { UploadFile, SupplierTemplate, PurchaseTemplate },
  props: {
    feeDiff:{
      type: Number,
      default: 1 // 取值为1则代表采购费用单取值为2代表销售费用单，默认是采购费用单
    },
    flag: {
      type: Number,
      default: 1 // 区分新增修改查看
    },
    objData: {
      type: Object,
      default: function() {
        return {};
      } // 当编辑和查看时
    },
    multilpeList: {
      type: Array,
      default: function() {
        return [];
      }
    },
    // 是否显示保存按钮
    isShowBtn: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      purchaseNo:'', // 销售调拨单号
      currencyRateValue: "", // 缓存当前汇率值
      selectFee: "", // 费用类型class类名
      colors: [
        "#d08651",
        "#bc5d9d",
        "#6157c1",
        "#7691c9",
        "#a2cbcb",
        "#7e59b9",
        "#cc6666",
      ],
      feeSpan: {
        color: "#fff",
        display: "inline-block",
        height: "25px",
        lineHeight: "25px",
        fontSize: "12px",
        background: "#ccc",
        borderRadius: "10px"
      },
      // 限制预计到达日期不能小于出发日期
      pickerOptionsStart: {
        disabledDate: time => {
          let endDateVal = this.formdata.arrival_date;
          if (endDateVal) {
            return time.getTime() > new Date(endDateVal).getTime();
          }
        }
      },
      pickerOptionsEnd: {
        disabledDate: time => {
          let beginDateVal = this.formdata.start_date;
          if (beginDateVal) {
            return time.getTime() < new Date(beginDateVal).getTime();
          }
        }
      },
      lading_fee_typeList: [], // 费用类型options
      transport_type: [], // 运输方式options
      delivery_company_cust_idList: [], // 承运商options
      start_placeList: [], // 出发地options
      arrival_placeList: [], // 到达地options
      currencyList: [], // 币种options
      formdata: {
        lading_fee_type: "0", // 收货单号
        business_date: parseTime(new Date(), "{y}-{m}-{d}"),
        share_type: 1 // 按数量
      },
      rules: {
        lading_fee_type: [
          { required: true, message: "请选择费用类型", trigger: "blur" }
        ], // 费用类型
        logistics_company_cust_id: [
          { required: true, message: "请选择供应商", trigger: "change" }
        ], // 供应商
        transport_type: [
          { required: true, message: "请选择运输方式", trigger: "blur" }
        ], // 运输方式
        lading_bill_no: [
          { required: true, message: "请输入运单号/提单号", trigger: "blur" }
        ], // 运单号/提单号
        start_place: [
          { required: true, message: "请选择出发地", trigger: "blur" }
        ], // 出发地
        arrival_place: [
          { required: true, message: "请选择目的地", trigger: "blur" }
        ], // 目的地
        start_date: [
          { required: true, message: "请选择出发日期", trigger: "blur" }
        ], // 出发日期
        arrival_date: [
          { required: true, message: "请选择预计到达日期", trigger: "blur" }
        ], // 预计到达日期
        currency_code: [
          { required: true, message: "请选择币种", trigger: "blur" }
        ], // 币种
        currency_rate: [
          { required: true, message: "请输入汇率", trigger: ["blur"] }
        ], // 汇率
        rate_total_trans_fee: [
          { required: true, message: "请输入预估金额", trigger: "blur" }
        ] // 预估金额
      },
      list: [], // 表格list
      ruleFormRemark: {
        share_remark: "" // 备注
      }, // 添加备注
      gridData: [], // 鼠标移到已分摊金额上去显示
      actualFlag: false, // 实际金额禁用
      create_time: "", // 建单时间
      create_user_name: "", // 建单人
      saveAfterCheck: false,
      summaryHeight: 0,
      disabledRepeatClick: false // 禁止重复点击确定按钮
    };
  },
  created() {
    this.getInfo();

    this.$nextTick(() => {
      this.$refs["ruleForm"].clearValidate();
      this.$refs["list"].doLayout();
    });
  },
  methods: {
    // 费用单调用去掉缓存
    handleFeeDele(){
      this.list = [{purchase_no:''}];
      this.formdata = {
        lading_fee_type: "0", // 收货单号
        business_date: parseTime(new Date(), "{y}-{m}-{d}"),
        share_type: 1 // 按数量
      };
    },
    //!销售/调拨单号失去焦点
    handleSaleNo(){
      if(this.purchaseNo){
        GetOrderInfoSingle({
          order_no:this.purchaseNo
        }).then(res => {
          if(res.data.res_status_code == 0){
            let obj = res.data.res_content;
            if(obj){
              let len = this.list.length - 1;
              this.list.splice(len, 0, obj);
              this.purchaseNo = '';
            } 
          }else{
            this.$message({
              type:'error',
              message:res.data.res_message
            })
          }
        })
      }
      
    },
    // 取消按钮
    handleCencel() {
      if (this.flag === 1) {
        this.$emit("handleAddCencel", false);
      } else {
        this.$emit("handleCloseThat", false);
      }
    },
    // 编辑按钮
    handleEdit() {
      this.$emit("handleGoEdit", 2);
    },
    // 删除按钮
    handleDeleteAll() {
      this.$emit("handleDeleteAll", this.objData.lading_bill.id);
    },
    // 公用相同请求下拉
    handleGetBaseData(str, obj) {
      GetBaseDataByCodetype({ codetype: str }).then(res => {
        if (res.data.res_status_code == 0) {
          this[obj] = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getInfo() {
      // 费用类型
      this.handleGetBaseData("purchase_fee_type", "lading_fee_typeList");
      // 出发地
      this.handleGetBaseData("place_departure", "start_placeList");
      // 目的地
      this.handleGetBaseData("destination", "arrival_placeList");
      // 运输方式
      this.handleGetBaseData("delivery_type", "transport_type");
      //币种
      this.handleGetBaseData("currency", "currencyList");
      // 承运商
      this.handleGetBaseData("carrier", "delivery_company_cust_idList");
    },
    // 点击采购单总数，进行单行复制给分摊数量
    handleClickPurchase(row) {
      this.$set(row, "share_count", row.purchase_num);
      // 进行分摊
      this.handleCalcAmount();
    },
    // 点击的表头分摊数量复制
    handleClickHeader(column, event) {
      // 数量的处理
      if (
        (this.flag === 1 || this.flag === 2) &&
        column.property === "share_count"
      ) {
        this.list.forEach(item => {
          if (item.purchase_num !== undefined) {
            this.$set(item, "share_count", item.purchase_num);
          }
        });
        // 分摊
        this.handleCalcAmount();
      }
      //毛重的处理
      if (
        (this.flag === 1 || this.flag === 2) &&
        column.property === "share_weight"
      ) {
        if (this.list.length === 2 && this.formdata.weight) {
          this.$set(this.list[0], "share_weight", this.formdata.weight);
        }
        this.handleCalcAmount();
      }
    },
    // 分摊毛重失去焦点
    handleWeightBlur(e, row) {
      let length = this.list.length;
      let weight = this.formdata.weight; // 总毛重
      if (!weight) return;
      if (Number(e.target.value) > Number(weight)) {
        this.$set(row, "share_weight", "");
        return this.$message({
          type: "error",
          message: "单个分摊毛重不得大于总毛重！"
        });
      }
      // 如果只有两条数据
      // if(length === 3){
      //     let count = (Number(weight) - Number(e.target.value)).toFixed(2);
      //     this.list.forEach(item => {
      //         if(item.wdt_purchase_no){
      //             if(item.wdt_purchase_no != row.wdt_purchase_no){
      //                 this.$set(item,'share_weight',Number(count));
      //             }
      //         }
      //     })
      // }
      // 如果有多条数据
      if (length >= 3) {
        let sum = 0;
        this.list.forEach(item => {
          if (item.wdt_purchase_no && item.share_weight) {
            sum += Number(item.share_weight);
          }
        });
        let count = 0;
        // 记录未填写的项有几项
        this.list.forEach(obj => {
          if (obj.wdt_purchase_no) {
            if (!obj.share_weight) {
              count++;
            }
          }
        });
        if (count !== 0) {
          //如果全部填写不必判断，如果未全部填写完毕判断
          if (sum > weight) {
            this.$set(row, "share_weight", "");
            return this.$message({
              type: "error",
              message: "填入毛重之和已超过总毛重，请核对！"
            });
          }
        }
        if (count === 1) {
          // console.log((Number(weight)-Number(sum)).toFixed(2));
          this.list.forEach(obj => {
            if (obj.wdt_purchase_no) {
              if (!obj.share_weight) {
                this.$set(
                  obj,
                  "share_weight",
                  Number(Number(weight) - Number(sum).toFixed(2))
                );
              }
            }
          });
        }
      }
    },
    // 分摊毛重change调用分摊
    handleWeightChange() {
      this.handleCommonChange("share_weight");
    },
    // 按照数量
    handleCountChange() {
      this.handleCommonChange("share_count");
    },
    handleCommonChange(str) {
      // 判断是否所有的项都填写完毕
      let list = JSON.parse(JSON.stringify(this.list));
      list.splice(list.length - 1, 1);
      let flag = true;
      list.forEach(item => {
        if (!item[str]) {
          flag = false;
        }
      });
      if (flag) {
        this.handleCalcAmount();
      }
    },
    // 分摊数量获取焦点
    handleCountFocus(e) {
      e.currentTarget.select();
    },
    // 分摊毛重获取焦点,所有值都存在计算当前值
    handleWeightFocus(e, row) {
      e.currentTarget.select();
      let weight = this.formdata.weight; // 总毛重
      if (!weight) return;
      if (this.list.length > 2) {
        let flag = true;
        this.list.forEach(item => {
          if (item.wdt_purchase_no) {
            if (!item.share_weight) {
              flag = false;
            }
          }
        });
        if (flag) {
          let sum = 0;
          // 自动计算当前的值
          this.list.forEach(obj => {
            if (obj.wdt_purchase_no) {
              if (obj.wdt_purchase_no != row.wdt_purchase_no) {
                sum += Number(obj.share_weight);
              }
            }
          });
          if (Number((Number(weight) - Number(sum)).toFixed(2) >= 0)) {
            this.$set(
              row,
              "share_weight",
              Number((Number(weight) - Number(sum)).toFixed(2))
            );
          }
        }
      }
            this.handleCalcAmount();
    },
    //!进行分摊
    handleCalcAmount() {
      // 判断毛重，预估金额，币种，汇率，所有的填写完毕，才开始分摊
      let formdata = Object.assign({}, this.formdata);
      // 如果毛重是空 光标定位到毛重输入框
      if (formdata.share_type == 0 && !formdata.weight) {
        this.$refs["weightInput"].focus();
      }
      // 判断列表中所有的填写完毕进行
      let {
        weight,
        currency_code,
        currency_rate,
        rate_total_trans_fee
      } = formdata;
      if (!currency_code || !currency_rate || !rate_total_trans_fee) {
        return;
      }
      let list = JSON.parse(JSON.stringify(this.list));
      list.splice(list.length - 1, 1);
      if (list.length <= 0) return;
      let flag = true;
      // 判断所有毛重的项填写完毕
      if (formdata.share_type === 1) {
        list.forEach(item => {
          if (!item.share_count) {
            flag = false;
          }
        });
      } else {
        if (!weight)
          return this.$message({
            type: "error",
            message: "请填入总毛重，再进行分摊！"
          });
        let sumweight = 0;
        list.forEach(item => {
          if (!item.share_weight || item.share_weight < 0) {
            flag = false;
          }
          if(item.share_weight){
          sumweight = Number(sumweight)+Number(item.share_weight);

          }
        });
        if (sumweight !== Number(weight)) return;
      }
      if (!flag) return;
      let params = {
        ...formdata,
        lading_purchase_list: list
      };
      ShareLogisticsFee2PurchaseCost(params).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content.lading_purchase_list;
          data.push({
            purchase_no: ""
          });
          this.list = data;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 更新表格数据来自模糊搜索
    handleUpdateData(obj) {
      let len = this.list.length - 1;
      this.list.splice(len, 0, obj);
      //  新增数据，更新父组件
      if (this.flag === 1) {
        if (obj.wdt_purchase_no.slice(0, 2) == "CG")
          this.$emit("updateList", { type: "add", list: this.list });
      }
    },
    // 更新表格数据来自表格勾选
    handleUpdateFromTable(data) {
      if (data) {
        data.forEach(item => {
          let len = this.list.length - 1;
          this.list.splice(len, 0, item);
        });
      }
      //  新增数据，更新父组件
      if (this.flag === 1) {
        this.$emit("updateList", { type: "add", list: this.list });
      }
    },
    // 删除当前行数据
    handleDelete(index, row) {
      this.list.splice(index, 1);
      // 判断所有的填写完毕，然后分摊
      let list = JSON.parse(JSON.stringify(this.list));
      list.splice(list.length - 1, 1);
      // 删除数据，更新父组件
      if (this.flag === 1) {
        this.$emit("updateList", { type: "delete", list: this.list });
      }
      let share_type = this.formdata.share_type;
      if (list.length <= 0) return;
      let flag = true;
      if (share_type === 1) {
        list.forEach(item => {
          if (!item.share_count) {
            flag = false;
          }
        });
      } else {
        list.forEach(item => {
          if (!item.share_weight) {
            flag = false;
          }
        });
      }
      if (flag) {
        this.handleCalcAmount();
      }
    },
    // 选择币种引起汇率计算
    getCurrencyRate() {
      if (!this.formdata.currency_code) {
        return;
      }
      GetCurrencyRateByCode({
        currency_code: this.formdata.currency_code
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let rate = res.data.res_content;
          this.$set(this.formdata, "currency_rate", rate); // 汇率
          this.currencyRateValue = rate;
          this.handleTransportRateCalc(3); // 计算costAmount
          this.handleCalcAmount();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 显示hover框
    handleShowGridData(wdt_purchase_no) {
      GetCostOrderFromPurchaseOrder({
        purchase_order_list: [wdt_purchase_no]
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.gridData = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 更新remark
    handleSaveRemark(row) {
      this.$set(row, "share_remark", this.ruleFormRemark.share_remark);
      row.visibleRemark = false;
    },
    // 显示触发
    handleShowRemark(share_remark) {
      this.ruleFormRemark.share_remark = share_remark;
    },
    //!计算costAmount字段，根据汇率和预算金额和实际金额计算,还要计算运费占比，根据costAmount/采购单总额
    handleTransportRateCalc(type) {
      let currency_rate = this.formdata.currency_rate; // 汇率
      let rate_total_trans_fee = this.formdata.rate_total_trans_fee; // 预估金额
      let actual_total_trans_fee = this.formdata.actual_total_trans_fee; // 实际金额
      if (isNaN(Number(currency_rate))) {
        return;
      }
      // type1  代表预估 type2代表实际 type3 代表两个值
      let allcount = (
        Number(this.formdata.rate_total_trans_fee) *
        Number(this.formdata.currency_rate)
      ).toFixed(2);
      if (isNaN(allcount)) {
        allcount = 0.0;
      }
      let allcountActual = (
        Number(this.formdata.actual_total_trans_fee) *
        Number(this.formdata.currency_rate)
      ).toFixed(2);
      if (isNaN(allcountActual)) {
        allcountActual = 0.0;
      }
      if (type === 1) {
        // 判断汇率正负不可超过1
        this.$set(this.formdata, "cost_amount", allcount);
      } else if (type === 2) {
        this.$set(this.formdata, "cost_amount_actual", allcountActual);
      } else {
        let max = this.currencyRateValue + 1;
        let min = this.currencyRateValue - 1;
        if (min > currency_rate || max < currency_rate) {
          this.$set(this.formdata, "currency_rate", this.currencyRateValue);
          return this.$message({
            type: "error",
            message: "汇率修改上下浮动不能超过1"
          });
        }
        this.$set(this.formdata, "cost_amount", allcount);
        this.$set(this.formdata, "cost_amount_actual", allcountActual);
      }
    },
    //确定按钮
    handleSure() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
         
          // 如果是以毛重分摊计算毛重是否一致
          if (this.formdata.share_type === 0) {
            let sum = 0;
            this.list.forEach(element => {
              if (element.wdt_purchase_no) {
                sum += Number(element.share_weight);
              }
            });
            if (Number(sum.toFixed(2)) !== Number(this.formdata.weight)) {
              return this.$message({
                type: "error",
                message:
                  "单号分摊重量的总和需与提单总毛重一致，请修改分摊毛重！"
              });
            }
          } else {
            // 判断分摊数量必须填写
            let countFlag = false;
            this.list.forEach(element => {
              if (element.wdt_purchase_no) {
                if (element.share_count === "") {
                  countFlag = true;
                }
              }
            });
            if (countFlag) {
              return this.$message({
                type: "error",
                message: "分摊数量需全部必填！"
              });
            }
          }
          if (this.formdata.currency_rate == 0) {
            return this.$message({
              type: "error",
              message: "汇率不能为0"
            });
          }
          // 提交
          let formdata = Object.assign({}, this.formdata);
          let list = JSON.parse(JSON.stringify(this.list));
          list.splice(list.length - 1, 1);
          let order_type = '';
          if(this.feeDiff == 2){
            order_type = 'JY';
          }else{
            order_type = 'CG';
          }
          let params = {
            ...formdata,
            lading_purchase_list: list,
            order_type
          };
           this.disabledRepeatClick = true;
          // 确定的接口
          SaveLadingBillCost(params).then(res => {
            this.disabledRepeatClick = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功！"
              });

              if (this.flag === 1) {
                this.$set(this, "formdata", {
                  lading_fee_type: "0", // 收货单号
                  business_date: parseTime(new Date(), "{y}-{m}-{d}"),
                  share_type: 1 // 按数量
                });
                this.handleRules("0");
                // this.$set(this, "list", { purchase_no: "" });
                // 直接丢list出来
                this.$emit("handleUseList", res.data.res_content);
                // 清空所有值重新创建
                if (!this.saveAfterCheck) {
                  //关闭模态框
                  this.$emit("handleAddCencel", false,true);
                }
              } else {
                this.$emit("handleCloseThat", true);
              }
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
    //todos 输入数字和小数点
    handleKeyUp(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
    },
    // 汇率得输入限制
    handleKeyUprate(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,6}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
    },
    handleKeyUpTax(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,4}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
    },
    //上传附件
    changeCompact(i) {
      this.formdata.resource_1 = i;
    },
    changeFileNameF(i) {
      this.formdata.resource_1_name = i;
    },
    // 选择费用类型
    handleFeeType(val) {
      if (val === "0") {
        this.selectFee = "selectFee1";
      } else if (val === "1") {
        this.selectFee = "selectFee2";
      } else if (val === "2") {
        this.selectFee = "selectFee3";
      } else if (val === "3") {
        this.selectFee = "selectFee4";
      } else if (val === "4") {
        this.selectFee = "selectFee5";
      } else if (val === "5"){
        this.selectFee = "selectFee6";
      } else{
        this.selectFee = "selectFee7";
      }
      this.handleRules(val);
    },
    // rules的处理
    handleRules(lading_fee_type) {
      let getRules = {};
      this.$nextTick(() => {
        this.$refs["ruleForm"].clearValidate();
      });
      var checktax = (rule, value, callback) => {
        setTimeout(() => {
          if (
            Number(this.formdata.rate_total_trans_fee) <= Number(value) &&
            Number(this.formdata.actual_total_trans_fee) <= Number(value)
          ) {
            callback(new Error("含税金额不得小于税额"));
          } else {
            callback();
          }
        }, 100);
      };
      if (lading_fee_type === "0") {
        getRules = {
          lading_fee_type: [
            { required: true, message: "请选择费用类型", trigger: "change" }
          ], // 费用类型
          logistics_company_cust_id: [
            { required: true, message: "请选择供应商", trigger: "change" }
          ], // 供应商
          transport_type: [
            { required: true, message: "请选择运输方式", trigger: "change" }
          ], // 运输方式
          lading_bill_no: [
            { required: true, message: "请输入运单号/提单号", trigger: "blur" }
          ], // 运单号/提单号
          start_place: [
            { required: true, message: "请选择出发地", trigger: "change" }
          ], // 出发地
          arrival_place: [
            { required: true, message: "请选择目的地", trigger: "change" }
          ], // 目的地
          start_date: [
            { required: true, message: "请选择出发日期", trigger: "change" }
          ], // 出发日期
          arrival_date: [
            { required: true, message: "请选择预计到达日期", trigger: "change" }
          ], // 预计到达日期
          currency_code: [
            { required: true, message: "请选择币种", trigger: "change" }
          ], // 币种
          currency_rate: [
            {
              required: true,
              message: "请输入汇率",
              trigger: ["blur", "change"]
            }
          ], // 汇率
          rate_total_trans_fee: [
            { required: true, message: "请输入预估金额", trigger: "blur" }
          ] // 预估金额
        };
      } else if (
        lading_fee_type === "2" ||
        lading_fee_type === "1" ||
        lading_fee_type === "4" || 
        lading_fee_type === "6"
      ) {
        getRules = {
          lading_fee_type: [
            { required: true, message: "请选择费用类型", trigger: "change" }
          ], // 费用类型
          logistics_company_cust_id: [
            { required: true, message: "请选择供应商", trigger: "change" }
          ], // 供应商
          business_date: [
            { required: true, message: "请选择业务发生日期", trigger: "change" }
          ], // 业务发生日期
          currency_code: [
            { required: true, message: "请选择币种", trigger: "change" }
          ], // 币种
          currency_rate: [
            {
              required: true,
              message: "请输入汇率",
              trigger: ["blur", "change"]
            }
          ], // 汇率
          rate_total_trans_fee: [
            { required: true, message: "请输入预估金额", trigger: "blur" }
          ], // 预估金额
          tax_amount: [
            { required: true, message: "请输入税额", trigger: "blur" },
            {
              validator: checktax,
              trigger: "blur"
            }
          ] // 请输入税额
        };
      } else if (lading_fee_type === "3") {
        getRules = {
          lading_fee_type: [
            { required: true, message: "请选择费用类型", trigger: "change" }
          ], // 费用类型
          logistics_company_cust_id: [
            { required: true, message: "请选择供应商", trigger: "change" }
          ], // 供应商
          business_date: [
            { required: true, message: "请选择业务发生日期", trigger: "change" }
          ], // 业务发生日期
          currency_code: [
            { required: true, message: "请选择币种", trigger: "change" }
          ], // 币种
          currency_rate: [
            {
              required: true,
              message: "请输入汇率",
              trigger: ["blur", "change"]
            }
          ], // 汇率
          rate_total_trans_fee: [
            { required: true, message: "请输入预估金额", trigger: "blur" }
          ], // 预估金额
          receiving_number: [
            { required: true, message: "请输入收货单号", trigger: "blur" }
          ], // 请输入收货单号
          tax_amount: [
            { required: true, message: "请输入税额", trigger: "blur" },
            {
              validator: checktax,
              trigger: "blur"
            }
          ] // 请输入税额
        };
      } else {
        // 报关税
      }
      this.$set(this, "rules", getRules);
    },
    // 红色标记
    must(obj) {
      if (obj.columnIndex == 9) {
        return "must headerstyle";
      } else {
        return "headerstyle";
      }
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
    }, // 单页合计金额
    // 表格统计处理
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      let dataii = JSON.parse(JSON.stringify(data));
      // 新增才执行此操作
      if (this.flag === 1 || this.flag === 2) {
        let len = dataii.length - 1;
        dataii.splice(len, 1);
      }
      values["total_amount"] = dataii.map((item, index) => {
        return Number(item["total_amount"]);
      });
      values["ori_share_amount"] = dataii.map(item =>
        Number(item["ori_share_amount"])
      );
      values["ori_total_share_amount_rmb"] = dataii.map(item =>
        Number(item["ori_total_share_amount_rmb"])
      );
      values["stockin_num"] = dataii.map(item => Number(item["stockin_num"]));
      values["purchase_num"] = dataii.map(item => Number(item["purchase_num"]));
      values["share_count"] = dataii.map(item => Number(item["share_count"]));
      values["share_weight"] = dataii.map(item => Number(item["share_weight"]));
      values["ori_share_amount_rmb"] = dataii.map(item =>
        Number(item["ori_share_amount_rmb"])
      );
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计";
          return;
        }
        switch (column.property) {
          case "total_amount":
            sums[index] = this.sum(values["total_amount"]);
            sums[index] = this.amountFormat(sums[index].toFixed(2));
            break;
          case "ori_share_amount":
            sums[index] = this.sum(values["ori_share_amount"]);
            sums[index] = this.amountFormat(sums[index].toFixed(2));
            break;
          case "ori_total_share_amount_rmb":
            sums[index] = this.sum(values["ori_total_share_amount_rmb"]);
            sums[index] = this.amountFormat(sums[index].toFixed(2));
            break;
          case "stockin_num":
            sums[index] = this.sum(values["stockin_num"]);
            sums[index] = this.number_format(sums[index].toFixed(2), 0);
            break;
          case "purchase_num":
            sums[index] = this.sum(values["purchase_num"]);
            sums[index] = this.number_format(sums[index].toFixed(2), 0);
            break;
          case "share_count":
            sums[index] = this.sum(values["share_count"]);
            sums[index] = this.number_format(sums[index].toFixed(2), 0);
            break;
          case "share_weight":
            sums[index] = this.sum(values["share_weight"]);
            sums[index] = this.amountFormat(sums[index].toFixed(2));
            break;
          case "ori_share_amount_rmb":
            sums[index] = this.sum(values["ori_share_amount_rmb"]);
            sums[index] = this.amountFormat(sums[index].toFixed(2));
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    parseTime,
    amountFormat,
    number_format
  },
  watch: {
    // 'list':{
    //     handler:function(newValue,oldValue){
    //         if(this.flag === 1){
    //             this.$emit('updateList',newValue);
    //         }
    //     },
    //     deep:true,
    // },
    multilpeList: {
      handler: function(newValue, oldValue) {
        if (this.flag === 1) {
          this.list = [...newValue, { purchase_no: "" }];
        }
      },
      immediate: true,
      deep: true
    },
    objData: {
      handler: function(newValue, oldValue) {
        if (this.flag !== 1) {
          let lading_purchase_list = newValue.lading_purchase_list;
          this.formdata = newValue.lading_bill;
          this.create_time = this.formdata.create_time; // 建单时间
          this.create_user_name = this.formdata.create_user_name; // 建单人
          if (this.flag === 2) {
            lading_purchase_list.push({ purchase_no: "" });
          }
          this.summaryHeight = 1;
          // 处理缓存得汇率
          GetCurrencyRateByCode({
            currency_code: this.formdata.currency_code
          }).then(res => {
            if (res.data.res_status_code == 0) {
              let rate = res.data.res_content;
              this.currencyRateValue = rate; // 缓存汇率
              this.handleTransportRateCalc(3);
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
          if (this.formdata.actual_total_trans_fee) {
            this.actualFlag = true;
          } else {
            this.actualFlag = false;
          }
          this.handleFeeType(this.formdata.lading_fee_type); // 费用类型
          this.list = lading_purchase_list;
          this.$refs.list.doLayout();
        }
      }
    }
  }
};
</script>
<style scoped>
.el-divider--horizontal {
  margin: 0 0 14px 0;
}
.selefa >>> .el-input {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  cursor: pointer;
}
.selefa >>> .el-input__inner {
  caret-color: transparent;
  display: inline-block;
  margin-left: 10px;
  font-size: 12px;
  height: 25px;
  line-height: 25px;
  padding-right: 0px !important;
  padding-left: 0px !important;
  width: 100px;
  border: none;
  text-align: center;
  color: #fff;
  background: #d08651;
  border-radius: 10px;
}
.selectFee1 >>> .el-input__inner {
  color: #fff !important;
  background: #d08651;
}
.selectFee2 >>> .el-input__inner {
  color: #fff !important;
  background: #bc5d9d;
}
.selectFee3 >>> .el-input__inner {
  color: #fff !important;
  background: #6157c1;
}
.selectFee4 >>> .el-input__inner {
  color: #fff !important;
  background: #7691c9;
}
.selectFee5 >>> .el-input__inner {
  color: #fff !important;
  background: #a2cbcb;
}
.selectFee6 >>> .el-input__inner {
  color: #fff !important;
  background: #7e59b9;
}
.selectFee7 >>> .el-input__inner{
  color: #fff !important;
  background: #cc6666;
}
.feeSpan {
  padding: 0 10px;
}
.span1 {
  background: #d08651;
  border-radius: 10px;
  display: inline-block;
  color: #fff;
  padding: 0 10px;
}
.span2 {
  background: #bc5d9d;
  border-radius: 10px;
  display: inline-block;
  color: #fff;
  padding: 0 10px;
}
.span3 {
  background: #6157c1;
  border-radius: 10px;
  display: inline-block;
  color: #fff;
  padding: 0 10px;
}
.span4 {
  background: #7691c9;
  border-radius: 10px;
  display: inline-block;
  color: #fff;
  padding: 0 10px;
}
.span5 {
  background: #a2cbcb;
  border-radius: 10px;
  display: inline-block;
  color: #fff;
  padding: 0 10px;
}
.span6 {
  background: #7e59b9;
  border-radius: 10px;
  display: inline-block;
  color: #fff;
  padding: 0 10px;
}
.span7{
  background: #cc6666;
  border-radius: 10px;
  display: inline-block;
  color: #fff;
  padding: 0 10px;
}
.el-table {
  overflow: visible !important;
}
.lookDetailActive >>> .el-input.is-disabled .el-input__inner {
  color: #606266;
}
</style>