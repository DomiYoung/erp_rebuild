<!--
 * @Descripttion: 引用单据列表
 * @Author: etong
 * @Date: 2021-03-16 14:57:04
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-26 11:21:33
-->
<template>
  <div>
    <Recombination ref="Recombination" :icon-flag="false" top="2vh" width="1200" height="700">
      <div slot="title-wrapper">
        <span class="titleName">{{ '选择'+titleName }}</span>
      </div>
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div class="flex_between_start table-container">
            <el-tabs v-trim v-if="modular==='PaymentOrder'" v-model="activeName" tab-position="left" class="leftTab" @tab-click="reGetList">
              <el-tab-pane label="采购对账单" name="PurchaseCheckOrderPageList"/>
              <el-tab-pane label="预付申请单" name="GetPurchasePrepaymentList"/>
              <el-tab-pane label="Credit Note" name="CreditNoteList"/>
              <el-tab-pane label="采购费用订单" name="GetPurchaseLading"/>
            </el-tabs>
            <el-tabs v-trim v-else v-model="activeName" tab-position="left" class="leftTab" @tab-click="reGetList">
              <el-tab-pane label="电商对账单" name="MonthlyAccountingList"/>
              <el-tab-pane label="直播对账单" name="LiveBilling"/>
            </el-tabs>
            <div class="right">
              <div class="filter-container">
                <!-- 付款单引用单据查询条件 -->
                <span v-if="modular=='PaymentOrder'">
                  <el-select v-trim v-model="listQuery[companyField]" class="filter-item wth_150" clearable filterable disabled placeholder="选择公司">
                    <el-option v-for="item in organizationList" :key="item.org_code" :label="item.org_short_name" :value="item.org_code"/>
                  </el-select>
                  <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable disabled class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                  <div v-if="activeName=='GetPurchaseLading'" class="inline-block">
                    <el-input v-trim v-model="listQuery.lading_bill_no" placeholder="请输入运单提单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                    <el-input v-trim v-model="listQuery.related_purchase_no" placeholder="请输入关联单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                    <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入建单人" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                  </div>
                  <div v-else class="inline-block">
                    <span v-if="activeName=='CreditNoteList'">
                      <el-input v-trim v-model="listQuery.credit_note_no" placeholder="请输入信用票单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                      <el-input v-trim v-model="listQuery.provider_ref_no" placeholder="请输入供应商参考号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                    </span>
                    <span v-else>
                      <el-input v-trim v-model="listQuery.wdt_purchase_no" placeholder="请输入旺店通采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                      <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入货品编号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                    </span>
                    <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入货品名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
                  </div>
                </span>
                <!-- 红人账单发起付款单、新建红人结算发票 引用单据查询条件 -->
                <span v-else>
                  <span class="spanbg fl" style="width:30%">{{ listQuery.provider_name }}</span>
                  <el-select v-trim v-model="listQuery.shop_no" class="filter-item wth_150 fl mg_0_5" clearable filterable placeholder="店铺">
                    <el-option v-for="item in shopList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </span>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
              </div>
              <!-- 采购对账单 -->
              <CommonTable
                v-if="activeName=='PurchaseCheckOrderPageList'"
                ref="commonTable"
                :list="list"
                :total="total"
                :height="400"
                :field-conf="fieldConf"
                :list-loading="listLoading"
                :selection="true"
                :row-key="'id'"
                @getSelectionData="getSelectionData"
                @refresh="getList">
                <template slot="order_status" slot-scope="slotProps">
                  <tag :scene="changeType1(slotProps.row)[1]">{{ changeType1(slotProps.row)[0] }}</tag>
                </template>
              </CommonTable>
              <!-- 采购预付申请单 -->
              <CommonTable
                v-else-if="activeName=='GetPurchasePrepaymentList'"
                ref="commonTable"
                :list="list"
                :total="total"
                :height="400"
                :field-conf="fieldConf"
                :list-loading="listLoading"
                :selection="true"
                :row-key="'id'"
                @getSelectionData="getSelectionData"
                @refresh="getList">
                <template slot="request_no" slot-scope="slotProps">
                  <span>{{ slotProps.row.request_no }}</span>
                </template>
                <template slot="commission_account_nos" slot-scope="slotProps">
                  <div v-if="slotProps.row.commission_account_nos">
                    <el-popover :width="slotProps.row.commission_account_nos.split(',').length>4?'270':'135'" placement="right" trigger="hover">
                      <el-row :gutter="8">
                        <el-col v-for="(item,index) in slotProps.row.commission_account_nos.split(',')" :key="index" :span="slotProps.row.commission_account_nos.split(',').length>4?12:24">{{ item }}</el-col>
                      </el-row>
                      <span v-show="slotProps.row.commission_account_nos&&slotProps.row.commission_account_nos.split(',').length>1" slot="reference" class="primarycolor cp">
                        ({{ slotProps.row.commission_account_nos.split(',').length }}){{ slotProps.row.commission_account_nos.split(',')[0] }}
                      </span>
                    </el-popover>
                    <span v-show="slotProps.row.commission_account_nos&&slotProps.row.commission_account_nos.split(',').length==1" class="primarycolor cp">{{ slotProps.row.commission_account_nos.split(',')[0] }}</span>
                  </div>
                </template>
                <template slot="apply_status" slot-scope="slotProps">
                  <tag :scene="changeType2(slotProps.row)[1]">{{ changeType2(slotProps.row)[0] }}</tag>
                </template>
              </CommonTable>
              <!-- Credit Note单 -->
              <CommonTable
                v-else-if="activeName=='CreditNoteList'"
                ref="commonTable"
                :list="list"
                :total="total"
                :height="400"
                :field-conf="fieldConf"
                :list-loading="listLoading"
                :selection="true"
                :row-key="'id'"
                @getSelectionData="getSelectionData"
                @refresh="getList">
                <template slot="credit_note_no" slot-scope="slotProps">
                  <span>{{ slotProps.row.credit_note_no }}</span>
                </template>
                <template slot="status" slot-scope="slotProps">
                  <tag :scene="changeType3(slotProps.row)[1]">{{ changeType3(slotProps.row)[0] }}</tag>
                </template>
              </CommonTable>
              <!-- 采购费用单 -->
              <CommonTable
                v-else-if="activeName=='GetPurchaseLading'"
                ref="commonTable"
                :list="list"
                :total="total"
                :height="400"
                :field-conf="fieldConf"
                :list-loading="listLoading"
                :selection="true"
                :row-key="'id'"
                @getSelectionData="getSelectionData"
                @refresh="getList">
                <template slot="related_purchase_no" slot-scope="slotProps">
                  <div v-if="slotProps.row.related_purchase_no">
                    <el-popover :width="slotProps.row.related_purchase_no.split(',').length>4?'270':'135'" placement="right" trigger="hover">
                      <el-row :gutter="8">
                        <el-col v-for="(item,index) in slotProps.row.related_purchase_no.split(',')" :key="index" :span="slotProps.row.related_purchase_no.split(',').length>4?12:24">{{ item }}</el-col>
                      </el-row>
                      <span v-show="slotProps.row.related_purchase_no&&slotProps.row.related_purchase_no.split(',').length>1" slot="reference" class="primarycolor cp">
                        ({{ slotProps.row.related_purchase_no.split(',').length }}){{ slotProps.row.related_purchase_no.split(',')[0] }}
                      </span>
                    </el-popover>
                    <span v-show="slotProps.row.related_purchase_no&&slotProps.row.related_purchase_no.split(',').length==1" class="primarycolor cp">{{ slotProps.row.related_purchase_no.split(',')[0] }}</span>
                  </div>
                </template>
              </CommonTable>
              <!-- 红人结算 -->
              <CommonTable
                v-else-if="modular=='RedManSettlement' || modular=='RedManInvoice'"
                ref="commonTable"
                :list="list"
                :total="total"
                :height="400"
                :field-conf="fieldConf"
                :list-loading="listLoading"
                :selection="true"
                :row-key="'id'"
                @getSelectionData="getSelectionData"
                @refresh="getList"/>
              <div slot="footer" class="dialog-footer flex_between_center">
                <el-checkbox v-trim v-model="isKeep" :true-label="1" :false-label="0">确定后继续</el-checkbox>
                <div>
                  <el-button @click="handleCloseThat">取消</el-button>
                  <el-button size="mini" type="primary" @click="handlerSave">确定</el-button>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </Recombination>
  </div>

</template>

<script>

import prepaymentApi from '@/api/purchaseSettlement/purchasePrepaymentOrder'
import creditApi from '@/api/purchaseSettlement/creditNoteInfo'
import { GetCheckOrderQuotePage, GetPurchaseLadingPageList, GetShopByProvider, GetMonthlySettlementTrackingList4Cshop, ReferenceMonthlyDocumentsInvoice } from '@/api/finance'
import Recombination from '@/components/Recombination'

import {
  getCreatePaymentOrgList,
  getBaseData
} from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { deepClone } from '@/utils/index'
export default {
  name: 'PurchaseReturn',
  components: {
    CommonTable,
    Recombination
  },
  directives: {
    waves
  },
  props: {
    detailQuery: {
      type: Object
    },
    modular: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        is_prepayment: 1 // 是否是引用列表：1是
      }, // 搜索条件
      list: [],
      organizationList: [],
      fieldConf: {},
      titleName: '',
      activeName: 'PurchaseCheckOrderPageList',
      apiList: {
        'GetPurchasePrepaymentList': prepaymentApi.GetPurchasePrepaymentList,
        'PurchaseCheckOrderPageList': GetCheckOrderQuotePage,
        'CreditNoteList': creditApi.GetCreditNoteList,
        'GetPurchaseLading': GetPurchaseLadingPageList,
        'MonthlyAccountingList': GetMonthlySettlementTrackingList4Cshop,
        'LiveBilling': GetMonthlySettlementTrackingList4Cshop
      },
      companyField: '',
      multipleSelection: [],
      isKeep: false,
      shopList: []
    }
  },
  computed: {

  },
  methods: {
    deepClone,
    open() {
      this.$refs.Recombination.handleOpenDialog()
      this.$set(this, 'isKeep', false)
      this.$nextTick(() => {
        this.getInfo()
        this.reGetList()
      })
    },
    getInfo() {
      if (this.modular === 'PaymentOrder') {
        this.activeName = 'PurchaseCheckOrderPageList'
        getCreatePaymentOrgList({ code_type: 'paid_account' }).then((data) => {
          this.organizationList = data
        })
        getBaseData().then((data) => {
          this.baseInfo = data
        })
      } else {
        this.activeName = 'MonthlyAccountingList'
        GetShopByProvider({
          provider_id: this.detailQuery.provider_id
        }).then(response => {
          if (response.data.res_status_code === '0') {
            this.shopList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      this.list = []
      this.total = 0
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.listQuery.provider_name = this.detailQuery.provider_name // 供应商名称
      const listQuery = deepClone(this.listQuery)
      if (this.modular === 'PaymentOrder') {
        if (this.activeName == 'PurchaseCheckOrderPageList') {
          this.titleName = '采购对账单'
          this.companyField = 'prepay_nc_org_no'
          listQuery.check_nos = this.detailQuery.check_nos
          listQuery.correlation_nos = this.detailQuery.PK_correlation_nos
          listQuery[this.companyField] = this.detailQuery.paid_account // 公司编码
        } else if (this.activeName == 'GetPurchasePrepaymentList') {
          this.titleName = '预付申请单'
          this.companyField = 'prepay_nc_org_no'
          listQuery.check_nos = this.detailQuery.prepayment_nos
          listQuery.correlation_nos = this.detailQuery.YF_correlation_nos
          listQuery[this.companyField] = this.detailQuery.paid_account // 公司编码
        } else if (this.activeName == 'CreditNoteList') {
          this.titleName = 'Credit Note'
          this.companyField = 'org_code'
          listQuery.credit_note_nos = this.detailQuery.credit_note_nos // 明细列表信用票号
          listQuery[this.companyField] = this.detailQuery.paid_account // 公司编码
          listQuery.credit_status = '20,30' // 状态为使用中才可引用
          listQuery.surplus_amount_begin = 0.00001 // 剩余金额大于0
        } else if (this.activeName == 'GetPurchaseLading') {
          this.titleName = '费用单'
          listQuery.duplicate_id = this.detailQuery.duplicate_id
          delete listQuery.check_nos
          delete listQuery.is_prepayment
          delete listQuery.credit_note_no
          delete listQuery.provider_ref_no
          delete listQuery.wdt_purchase_no
          delete listQuery.goods_no
          delete listQuery.goods_name
        }
        if (this.activeName == 'CreditNoteList' || this.activeName == 'GetPurchaseLading') {
          delete listQuery.prepay_nc_org_no
          delete listQuery.correlation_nos
          delete listQuery.check_nos
          delete listQuery.is_prepayment
        }
        this.$set(this.listQuery, 'provider_name', this.detailQuery.provider_name) // 供应商名称
        this.$set(this.listQuery, [this.companyField], this.detailQuery.paid_account) // 公司
        listQuery.provider_no = this.detailQuery.provider_no // 供应商编码
        listQuery.currency_code = this.detailQuery.currency_code // 币种
      } else {
        if (this.modular === 'RedManSettlement') {
          // 红人发起付款引用单据类型
          listQuery.type = 'payment'
        } else if (this.modular === 'RedManInvoice') {
          // 红人结算发票引用单据类型
          listQuery.type = 'invoice'
        }
        listQuery.provider_id = this.detailQuery.provider_id
        listQuery.ids = this.detailQuery.ids
        delete listQuery.is_prepayment
        if (this.activeName === 'MonthlyAccountingList') {
          this.titleName = '电商对账单'
          listQuery.payment_type = 1
        } else if (this.activeName === 'LiveBilling') {
          this.titleName = '直播对账单'
          listQuery.payment_type = 2
        }
      }
      const activeName = this.activeName
      delete listQuery.provider_name
      this.listLoading = true
      this.apiList[activeName](listQuery, tableListQuery).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          this.$nextTick(() => {
            this.$refs.commonTable.doLayout()
            this.$refs.commonTable.$emit('tableclearSelection', '')
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 清空查询条件
    reGetList() {
      if (this.modular === 'PaymentOrder') {
        this.$set(this.listQuery, 'credit_note_no', '')
        this.$set(this.listQuery, 'provider_ref_no', '')
        this.$set(this.listQuery, 'wdt_purchase_no', '')
        this.$set(this.listQuery, 'goods_no', '')
        this.$set(this.listQuery, 'goods_name', '')
      } else {
        this.$set(this.listQuery, 'shop_no', '')
      }
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    changeType1(row) {
      const returnVal = []
      this.baseInfo.check_order_status &&
        this.baseInfo.check_order_status.forEach(element => {
          if (element.value == row.order_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    changeType2(row) {
      const returnVal = []
      this.baseInfo.purchase_prepay_apply_status &&
        this.baseInfo.purchase_prepay_apply_status.forEach(element => {
          if (element.value == row.apply_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    changeType3(row) {
      const returnVal = []
      this.baseInfo.provider_credit_status &&
        this.baseInfo.provider_credit_status.forEach(element => {
          if (element.value == row.status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat() {
      this.$refs.Recombination.handleClose()
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 选中后的结果
     * @param {*}
     * @return {*}
     */
    handlerSave() {
      this.$emit('getOrderData', this.multipleSelection, this.activeName)
      if (this.isKeep) {
        if (this.modular === 'PaymentOrder') {
          const checkList = this.detailQuery.check_nos && this.detailQuery.check_nos.split(',') || []
          const prepaymentList = this.detailQuery.prepayment_nos && this.detailQuery.prepayment_nos.split(',') || []
          const creditNoteList = this.detailQuery.credit_note_nos && this.detailQuery.credit_note_nos.split(',') || []
          const duplicateList = this.detailQuery.duplicate_id && this.detailQuery.duplicate_id.split(',') || []
          this.multipleSelection && this.multipleSelection.forEach(item => {
            if (item.check_no) { checkList.push(item.check_no); this.detailQuery.check_nos = [...new Set(checkList)].join(',') }
            if (item.request_no) prepaymentList.push(item.request_no); this.detailQuery.prepayment_nos = [...new Set(prepaymentList)].join(',')
            if (item.credit_note_no) creditNoteList.push(item.credit_note_no); this.detailQuery.credit_note_nos = [...new Set(creditNoteList)].join(',')
            if (item.id) duplicateList.push(item.id); this.detailQuery.duplicate_id = [...new Set(duplicateList)].join(',')
          })
        } else {
          const idList = this.detailQuery.ids && this.detailQuery.ids.split(',') || []
          this.multipleSelection && this.multipleSelection.forEach(item => {
            if (item.id) { idList.push(item.id); this.detailQuery.ids = [...new Set(idList)].join(',') }
          })
        }
        this.getList()
      } else {
        this.handleCloseThat()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.titleName{
  margin-left: 115px;
}
.leftTab{
  flex-grow: 1;
  height: 450px;
  /deep/.el-tabs__item.is-active{
    color: #fff;
    background: #4D939F;
  }
  /deep/.el-tabs__item{
    border: 1px solid #ccc;
    height: 30px;
    line-height: 30px;
    padding: 0 10px;
  }
  /deep/.el-tabs__item:not(:last-child){
    border-bottom: 0;
  }
  /deep/.el-tabs__nav-wrap.is-left::after{
    width: 0 !important;
  }
  /deep/.el-tabs__active-bar{
    background-color: transparent
  }
}
.right{
  width: 1040px;
}
</style>

