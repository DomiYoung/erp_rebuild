<template>
  <!-- 店铺主数据组件 -->
  <el-form ref="ruleForm" :model="formData" :rules="rules" :disabled="operation_type === 'view' && type === '2'" label-width="180px">
    <el-row>
      <el-col><div class="colord9 pad_bottom10">#主数据信息</div></el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item
          :class="calssCom('shop_no')"
          label="店铺编码"
          prop="shop_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('shop_no')"
            @mouseleave="mouseleaveType('shop_no')"
          >
            <div v-if="showFn('shop_no')" class="tips">
              {{ changeObj["shop_no"] }}
            </div>
            <el-input
              :disabled="+formData.status === 40"
              v-model="formData.shop_no"
              placeholder="请输入店铺编码"
              clearable
              filterable
              @blur="handleShopNoBlur"
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('shop_name')" label="店铺名称" prop="shop_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('shop_name')"
            @mouseleave="mouseleaveType('shop_name')"
          >
            <div v-if="showFn('shop_name')" class="tips">
              {{ changeObj["shop_name"] }}
            </div>
            <el-input
              v-trim
              v-model="formData.shop_name"
              placeholder="请输入店铺名称"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('company_code')" label="公司主体" prop="company_code" >
          <div
            class="max-width"
            @mouseenter="mouseoverType('company_code')"
            @mouseleave="mouseleaveType('company_code')"
          >
            <div v-if="showFn('company_code')" class="tips">
              {{ changeObj["company_code"] }}
            </div>
            <el-select
              v-model="formData.company_code"
              :remote-method="remoteCompany"
              remote
              clearable
              placeholder="公司主体"
              filterable
            >
              <el-option v-for="item in subjectOrCustomersList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('brand_code')" label="品牌" prop="brand_code">
          <div
            class="max-width"
            @mouseenter="mouseoverType('brand_code')"
            @mouseleave="mouseleaveType('brand_code')"
          >
            <div v-if="showFn('brand_code')" class="tips">
              {{ changeObj["brand_code"] }}
            </div>
            <el-select
              v-model="formData.brand_code"
              :remote-method="remoteBrand"
              remote
              clearable
              filterable
              placeholder="请选择品牌"
            >
              <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('nc_shop_no')" label="NC编码" prop="nc_shop_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('nc_shop_no')"
            @mouseleave="mouseleaveType('nc_shop_no')"
          >
            <div v-if="showFn('nc_shop_no')" class="tips">
              {{ changeObj["nc_shop_no"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('nc_shop_no')"
              v-model="formData.nc_shop_no"
              placeholder="请输入NC编码"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('sales_channel')" label="销售渠道" prop="sales_channel">
          <div
            class="max-width"
            @mouseenter="mouseoverType('sales_channel')"
            @mouseleave="mouseleaveType('sales_channel')"
          >
            <div v-if="showFn('sales_channel')" class="tips">
              {{ changeObj["sales_channel"] }}
            </div>
            <el-select
              :disabled="Object.keys(changeObj).includes('sales_channel')"
              v-model="formData.sales_channel"
              clearable
              filterable
              placeholder="请选择销售渠道"
            >
              <el-option
                v-for="item in salesChannelList"
                :key="item.sales_channel"
                :label="item.sales_channel_name"
                :value="item.sales_channel"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('platform_type')" label="平台类型" prop="platform_type">
          <div
            class="max-width"
            @mouseenter="mouseoverType('platform_type')"
            @mouseleave="mouseleaveType('platform_type')"
          >
            <div v-if="showFn('platform_type')" class="tips">
              {{ changeObj["platform_type"] }}
            </div>
            <el-select
              :disabled="Object.keys(changeObj).includes('platform_type')"
              v-model="formData.platform_type"
              clearable
              filterable
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.platform_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('business_type')" label="业务类型" prop="business_type">
          <div
            class="max-width"
            @mouseenter="mouseoverType('business_type')"
            @mouseleave="mouseleaveType('business_type')"
          >
            <div v-if="showFn('business_type')" class="tips">
              {{ changeObj["business_type"] }}
            </div>
            <el-select
              :disabled="Object.keys(changeObj).includes('business_type')"
              v-model="formData.business_type"
              clearable
              filterable
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.ShopBusinessType"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('shop_type')" label="店铺类型" prop="shop_type">
          <div
            class="max-width"
            @mouseenter="mouseoverType('shop_type')"
            @mouseleave="mouseleaveType('shop_type')"
          >
            <div v-if="showFn('shop_type')" class="tips">
              {{ changeObj["shop_type"] }}
            </div>
            <el-select
              :disabled="Object.keys(changeObj).includes('shop_type')"
              v-model="formData.shop_type"
              clearable
              filterable
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.shop_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('shop_date')" label="开店时间" prop="shop_date">
          <div
            class="max-width"
            @mouseenter="mouseoverType('shop_date')"
            @mouseleave="mouseleaveType('shop_date')"
          >
            <div v-if="showFn('shop_date')" class="tips">
              {{ changeObj["shop_date"] }}
            </div>
            <el-date-picker v-model="formData.shop_date" type="date" placeholder="请选择开店时间" clearable value-format="yyyy-MM-dd" style="width: 250px;" />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('accounting_channel')" label="核算渠道" prop="accounting_channel">
          <div
            class="max-width"
            @mouseenter="mouseoverType('accounting_channel')"
            @mouseleave="mouseleaveType('accounting_channel')"
          >
            <div v-if="showFn('accounting_channel')" class="tips">
              {{ changeObj["accounting_channel"] }}
            </div>
            <el-select
              :disabled="+formData.status !== 20&&+type !== 1"
              v-model="formData.accounting_channel"
              clearable
              filterable
              placeholder="请选择核算渠道"
            >
              <el-option
                v-for="item in baseInfo.sales_channel"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('registered_company_code')" label="注册主体" prop="registered_company_code" >
          <div
            class="max-width"
            @mouseenter="mouseoverType('registered_company_code')"
            @mouseleave="mouseleaveType('registered_company_code')"
          >
            <div v-if="showFn('registered_company_code')" class="tips">
              {{ changeObj["registered_company_code"] }}
            </div>
            <el-select
              :disabled="+formData.status !== 20&&+type !== 1"
              v-model="formData.registered_company_code"
              :remote-method="registeredRemoteCompany"
              remote
              clearable
              placeholder="注册主体"
              filterable
            >
              <el-option v-for="item in registeredCustomersList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col><div class="colord9 pad_bottom10">#系统配置信息</div></el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('cainiao_logistic_sync')" label="菜鸟仓物流" prop="cainiao_logistic_sync">
          <div
            class="max-width"
            @mouseenter="mouseoverType('cainiao_logistic_sync')"
            @mouseleave="mouseleaveType('cainiao_logistic_sync')"
          >
            <div v-if="showFn('cainiao_logistic_sync')" class="tips">
              {{ changeObj["cainiao_logistic_sync"] }}
            </div>
            <el-select
              v-model="formData.cainiao_logistic_sync"
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.cainiao_logistic_sync"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('realizable_method')" label="收入确认方式" prop="realizable_method">
          <div
            class="max-width"
            @mouseenter="mouseoverType('realizable_method')"
            @mouseleave="mouseleaveType('realizable_method')"
          >
            <div v-if="showFn('realizable_method')" class="tips">
              {{ changeObj["realizable_method"] }}
            </div>
            <el-select
              v-model="formData.realizable_method"
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.realizable_method"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('is_kol_clearing')" label="是否红人结算店铺" prop="is_kol_clearing">
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_kol_clearing')"
            @mouseleave="mouseleaveType('is_kol_clearing')"
          >
            <div v-if="showFn('is_kol_clearing')" class="tips">
              {{ changeObj["is_kol_clearing"] }}
            </div>
            <el-select
              v-model="formData.is_kol_clearing"
              clearable
              filterable
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('plateform_push_pay_flag')" label="平台推送支付单标志" prop="plateform_push_pay_flag">
          <div
            class="max-width"
            @mouseenter="mouseoverType('plateform_push_pay_flag')"
            @mouseleave="mouseleaveType('plateform_push_pay_flag')"
          >
            <div v-if="showFn('plateform_push_pay_flag')" class="tips">
              {{ changeObj["plateform_push_pay_flag"] }}
            </div>
            <el-select
              v-model="formData.plateform_push_pay_flag"
              clearable
              filterable
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.plateform_push_flag"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('plateform_push_order_flag')" label="平台推送支付单标志" prop="plateform_push_order_flag">
          <div
            class="max-width"
            @mouseenter="mouseoverType('plateform_push_order_flag')"
            @mouseleave="mouseleaveType('plateform_push_order_flag')"
          >
            <div v-if="showFn('plateform_push_order_flag')" class="tips">
              {{ changeObj["plateform_push_order_flag"] }}
            </div>
            <el-select
              :disabled="Object.keys(changeObj).includes('plateform_push_order_flag')"
              v-model="formData.plateform_push_order_flag"
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.plateform_push_flag"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('ebp_code')" label="海关申报电商平台代码" prop="ebp_code">
          <div
            class="max-width"
            @mouseenter="mouseoverType('ebp_code')"
            @mouseleave="mouseleaveType('ebp_code')"
          >
            <div v-if="showFn('ebp_code')" class="tips">
              {{ changeObj["ebp_code"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('ebp_code')"
              v-model="formData.ebp_code"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('ebp_name')" label="海关申报电商平台名称" prop="ebp_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('ebp_name')"
            @mouseleave="mouseleaveType('ebp_name')"
          >
            <div v-if="showFn('ebp_name')" class="tips">
              {{ changeObj["ebp_name"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('ebp_name')"
              v-model="formData.ebp_name"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('ebc_code')" label="海关申报电商企业代码" prop="ebc_code">
          <div
            class="max-width"
            @mouseenter="mouseoverType('ebc_code')"
            @mouseleave="mouseleaveType('ebc_code')"
          >
            <div v-if="showFn('ebc_code')" class="tips">
              {{ changeObj["ebc_code"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('ebc_code')"
              v-model="formData.ebc_code"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('ebc_name')" label="海关申报电商企业名称" prop="ebc_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('ebc_name')"
            @mouseleave="mouseleaveType('ebc_name')"
          >
            <div v-if="showFn('ebc_name')" class="tips">
              {{ changeObj["ebc_name"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('ebc_name')"
              v-model="formData.ebc_name"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>

    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('bh_warehouse_shop_no')" label="保宏仓库特殊作业店铺代码" prop="bh_warehouse_shop_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('bh_warehouse_shop_no')"
            @mouseleave="mouseleaveType('bh_warehouse_shop_no')"
          >
            <div v-if="showFn('bh_warehouse_shop_no')" class="tips">
              {{ changeObj["bh_warehouse_shop_no"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('bh_warehouse_shop_no')"
              v-model="formData.bh_warehouse_shop_no"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="16">
        <el-form-item :class="calssCom('potrait_url')" label="店铺logo" prop="potrait_url">
          <div
            class="max-width"
            @mouseenter="mouseoverType('potrait_url')"
            @mouseleave="mouseleaveType('potrait_url')"
          >
            <div v-if="showFn('potrait_url')" class="tips">
              {{ changeObj["potrait_url"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('potrait_url')"
              v-model="formData.potrait_url"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>

    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('shop_account_no')" label="店铺平台账户号" prop="shop_account_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('shop_account_no')"
            @mouseleave="mouseleaveType('shop_account_no')"
          >
            <div v-if="showFn('shop_account_no')" class="tips">
              {{ changeObj["shop_account_no"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('shop_account_no')"
              v-model="formData.shop_account_no"
              placeholder="请输入"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('clearingType')" label="结算类型" prop="clearingType">
          <div
            class="max-width"
            @mouseenter="mouseoverType('clearingType')"
            @mouseleave="mouseleaveType('clearingType')"
          >
            <div v-if="showFn('clearingType')" class="tips">
              {{ changeObj["clearingType"] }}
            </div>
            <el-select
              :disabled="Object.keys(changeObj).includes('clearingType')"
              v-model="formData.clearingType"
              clearable
              filterable
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.shop_clearing_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('create_order_by_qz_flag')" label="订单是否需要推送OMS" prop="create_order_by_qz_flag">
          <div
            class="max-width"
            @mouseenter="mouseoverType('create_order_by_qz_flag')"
            @mouseleave="mouseleaveType('create_order_by_qz_flag')"
          >
            <div v-if="showFn('create_order_by_qz_flag')" class="tips">
              {{ changeObj["create_order_by_qz_flag"] }}
            </div>
            <el-select
              v-model="formData.create_order_by_qz_flag"
              placeholder="订单是否需要推送OMS"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import '@/styles/baseData/index.scss'
import { mouseoverType, mouseleaveType, filterObjKeys, getMasterBaseData, getChangeApplyCurrentFiled, getLockInfo } from '@/components/CommonMasterData/goodsFile.js'
import {
  GetCompanyList, // 远程搜索
  GetSalesChannelList // 销售渠道下拉数据源
} from '@/api/distributionStatement/distributionStatementTableList'
import { GetBaseDataInt, GetBrandList } from '@/api/common'
import { debounce } from 'lodash'
export default {
  name: 'ShopManagementMasterDataComponent',
  components: {
  },
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    operation_type: {
      type: [String],
      default: ''
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      redList: [], // 红色标识
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      baseInfo: {},
      formData: {
        nc_shop_no: ''
      },
      visible: {}, // 用于存储哪些字段应当显示
      subjectOrCustomersList: [],
      registeredCustomersList: [],
      brandList: [],
      salesChannelList: [],
      rules: {
        shop_no: [
          { required: true, message: '请输入店铺编码', trigger: 'blur' }
        ],
        shop_name: [
          { required: true, message: '请输入店铺名称', trigger: 'blur' }
        ],

        nc_shop_no: [
          { required: true, message: '请输入NC店铺编码', trigger: 'blur' }
        ],

        platform_type: [
          { required: true, message: '请选择平台类型', trigger: 'change' }
        ],

        business_type: [
          { required: true, message: '请选择业务类型', trigger: 'change' }
        ],
        shop_date: [
          { required: true, message: '请选择开店时间', trigger: 'blur' }
        ],
        brand_code: [
          { required: true, message: '请选择品牌', trigger: 'change' }
        ],
        company_code: [
          { required: true, message: '请选择公司主体', trigger: 'change' }
        ],
        sales_channel: [
          { required: true, message: '请选择销售渠道', trigger: 'change' }
        ],
        accounting_channel: [
          { required: true, message: '请选择核算渠道', trigger: 'change' }
        ],
        registered_company_code: [
          { required: true, message: '请选择注册主体', trigger: 'change' }
        ],
        create_order_by_qz_flag: [
          { required: true, message: '订单是否需要推送OMS', trigger: 'change' }
        ],
        realizable_method: [
          { required: true, message: '请选择收入确认方式', trigger: 'change' }
        ]
      },
      arrTransferInt: []

    }
  },
  computed: {
    calssCom() {
      return function(key) {
        const class1 = this.redList.includes(key) ? 'red' : ''
        const class2 = (this.operation_type !== 'view' && Object.keys(this.changeObj).includes(key)) ? 'yellow' : ''
        return [class1, class2]
      }
    }

  },

  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
        }
      },
      immediate: true,
      deep: true
    }

  },

  created() {
    this.initInfo()
  },
  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getMasterBaseData,
    getChangeApplyCurrentFiled,
    getLockInfo,
    showFn(type, status) {
      return this.visible[type] || false
    },

    /**
     * @description: 店铺编码输入事件
     * @return {*}
     */
    handleShopNoBlur() {
      // 当店铺编码输入完成，输入框失去焦点时，检查NC编码是否为空
      if (this.formData.nc_shop_no === '') {
        this.formData.nc_shop_no = this.formData.shop_no
      }
    },

    /**
     * @description: 初始化数据
     * @return {*}
     */
    initInfo() {
      const codeTypeStr = 'platform_type,shop_type,shop_clearing_type,cainiao_logistic_sync,plateform_push_flag,sales_channel'
      this.getMasterBaseData(codeTypeStr)
      this.GetBaseDataInt()
    },

    /**
     * @description: 初始化数据Int类型
     * @return {*}
     */
    GetBaseDataInt() {
      GetBaseDataInt({ codetypes: 'ShopBusinessType,realizable_method,common_bool' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = {
            ...this.baseInfo,
            ...response.data.res_content
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 销售渠道下拉列表
      GetSalesChannelList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.salesChannelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 客商远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query, 1)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    /**
     * @description: 核算主体远程搜索
     * @param {*} query
     * @return {*}
     */
    registeredRemoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query, 2)
      } else {
        this.registeredCustomersList = []
      }
    },

    GetCompanyCode: debounce(async function(query, type) {
      try {
        const res = await GetCompanyList({ name: query })
        if (+res.data.res_status_code === 0) {
          type === 1 ? this.subjectOrCustomersList = res.data.res_content : this.registeredCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandListDebounced(query)
      } else {
        this.brandList = []
      }
    },

    GetBrandListDebounced: debounce(async function(query) {
      try {
        const res = await GetBrandList({ brand_name: query, is_use: false })
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    async initFormData(formData) {
      const obj = {}
      getLockInfo(formData.id, 9).then(res => {
        const changeArr = res.data.res_content
        changeArr.forEach(item => {
          const key = item.value
          this.changeObjYellow[key] = item.title
        })
        if (this.applyId) {
        // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then(res => {
              this.redList = res.data.res_content.map(item => item.value)
              const changeArr = res.data.res_content
              changeArr.forEach(item => {
                const key = item.value
                obj[key] = item.current_value
                if (key === 'outsource_provider') {
                  obj.outsource_provider_name = item.current_value_text
                }
                if (key === 'business_type') {
                  obj.business_type = Number(item.current_value)
                }
                this.changeObjRed[key] = item.title
              })
              // 根据变更字段更新
              this.formData = { ...formData, ...obj }
              this.formatData()
            }).catch(function(err) {
              console.log(err)
            })
        } else {
          this.formData = formData
          this.formatData()
        }
      })
    },

    formatData() {
      this.arrTransferInt.forEach(key => {
        if (this.formData[key] && this.formData[key] !== null) {
          this.formData[key] = Number(this.formData[key])
        }
      })
      this.remoteCompany(this.formData.company_name)
      setTimeout(() => {
        this.registeredRemoteCompany(this.formData.registered_company_name)
      }, 500)

      this.remoteBrand(this.formData.brand_name)
      this.$emit('finish')
    },

    /**
     * @description: 保存
     * @return {*}
     */
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('saveCmtDetail', this.formData)
        } else {
          return false
        }
      })
    }

  }
}
</script>
<style lang="scss" scoped>
.yellow {
  ::v-deep .el-textarea.is-disabled .el-textarea__inner {
    border-color: #f59a23 !important;
    & .el-textarea.is-disabled .el-textarea__inner {
      border-color: #f59a23;
    }
  }
}
.max-width {
  width: 100%;
  /deep/ .el-select{
    width:100%
  }
    /deep/ .el-input-number{
       width:100%
    }
}
.tipsIcon{
   font-size:10px;
   color:#aaa
}
.pad_bottom10{
  margin-bottom: 10px;
}
</style>
