<!--
 * @Descripttion: 引用列表公共列表
 * @Author: etong
 * @Date: 2021-03-16 14:57:04
 * @LastEditors: your name
 * @LastEditTime: 2022-03-17 20:17:21
-->
<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery[companyField]" class="filter-item wth_150" clearable filterable disabled placeholder="选择公司">
        <el-option v-for="item in companyList" :key="item.org_code" :label="item.org_short_name" :value="item.org_code"/>
      </el-select>
      <el-select v-if="companyField!='org_code' && refType != 'refPurchaseRefundOrderList'" v-trim v-model="listQuery.warehouse_no" class="filter-item wth_150" clearable filterable placeholder="选择仓库">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no + item.warehouse_name" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable disabled class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-if="refType == 'refCheckOrderForPrepaymentOrder'" v-trim v-model="listQuery.check_order" placeholder="请输入采购对账单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-if="refType == 'refPurchaseRefundOrderList'" v-trim v-model="listQuery.refund_no" placeholder="请输入旺店通退货单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.wdt_purchase_no" placeholder="请输入旺店通采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入货品编号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入货品名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :select-init="selectInit"
      :selection="true"
      height="42vh"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @refresh="getList">
      <template v-if="refType == 'refPurchaseRefundOrderList'" slot="wdt_refund_no" slot-scope="slotProps">
        <span>{{ slotProps.row.wdt_refund_no }}</span>
      </template>
      <template v-if="refType == 'refPurchaseRefundOrderList'" slot="order_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
    </CommonTable>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleCloseThat">取消</el-button>
      <el-button size="mini" type="primary" @click="handlerSave">确定</el-button>
    </div>
  </div>
</template>

<script>
import Api from '@/api/purchaseSettlement/purchasePrepaymentOrder'
import ApiDetail from '@/api/purchaseSettlement/purchaseCheckOrderList'
import { RefPurchaseOrderForInvoice, RefPurchaseCheckOrderForInvoice } from '@/api/finance'
import ApiRefund from '@/api/purchaseSettlement/purchaseRefundOrder'
import {
  getWarehouseList,
  getCreatePaymentOrgList
} from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { number_format } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'

export default {
  name: 'QuotePurchaseList',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    query: {
      type: Object
    },
    // 对账单明细删除的列表
    deletedPurchaseDetailList: {
      type: Array
    },
    // 对账单明细列表的数组
    PurchaseDetailList: {
      type: Array
    },
    companyField: {
      type: String
    },
    refType: {
      type: String
    },
    invoice_order_deteail_list: {
      type: Array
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
        is_prepayment: 1
      }, // 搜索条件
      list: [],
      companyList: [],
      warehouseList: [],
      statusList: [],
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      apiGetList: {
        'refPurchaseOrderForCheckOrder': ApiDetail.GetPurchaseDetailPageListByNo,
        'refPurchaseOrderForInvoice': RefPurchaseOrderForInvoice,
        'refCheckOrderForPrepaymentOrder': RefPurchaseCheckOrderForInvoice,
        'refPurchaseRefundOrderList': ApiRefund.GetPurchaseRefundOrderList,
        'refPurchaseDetaiForPrepaymentOrder': Api.GetPurchaseOrderListByPurchaseNos
      }
    }
  },
  watch: {},
  methods: {
    number_format,
    open() {
      // 清空查询条件
      this.$set(this.listQuery, 'check_order', '')
      this.$set(this.listQuery, 'refund_no', '')
      this.$set(this.listQuery, 'purchase_no', '')
      this.$set(this.listQuery, 'wdt_purchase_no', '')
      this.$set(this.listQuery, 'goods_no', '')
      this.$set(this.listQuery, 'goods_name', '')
      this.getInfo()
      this.getList()
    },
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      GetBaseDataByCodetype({ codetype: 'purchase_refund_order_status' }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      let code_type = ''
      this.companyField == 'org_code' ? code_type = 'paid_account_pay' : code_type = 'paid_account'
      getCreatePaymentOrgList({ code_type: code_type }).then((data) => {
        this.companyList = data
      })
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      // 采购对账单
      if (this.refType == 'refPurchaseOrderForCheckOrder') {
        this.query.deleted_purchase_detail_list = this.deletedPurchaseDetailList
        this.query.purchase_detail_list = this.PurchaseDetailList
      // 发票
      } else if (this.companyField == 'org_code') {
        delete this.listQuery.is_prepayment
        delete this.query.company_nc_org_no
      }
      this.$set(this.listQuery, [this.companyField], this.query[this.companyField])
      this.$set(this.listQuery, 'provider_name', this.query.provider_name)
      const listQuery = { ...this.listQuery, ...this.query }
      this.listLoading = true
      this.apiGetList[this.refType]({
        ...listQuery,
        ...tableListQuery
      }).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          this.$nextTick(() => {
            this.$refs.commonTable.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    changeType(row) {
      const returnVal = []
      this.statusList && this.statusList.forEach(element => {
        if (element.value == row.order_status) {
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
      this.$emit('handleCloseThat', true)
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      if (row.unused_goods_pre_pay_amount) {
        return row.unused_goods_pre_pay_amount > 0
      } else {
        return true
      }
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 全选
    handleSelectionChangeAll(data) {},
    /**
     * @description: 选中后的结果
     * @param {*}
     * @return {*}
     */
    handlerSave() {
      this.$emit('getGoodsData', this.multipleSelection)
      this.handleCloseThat()
    }
  }
}
</script>

<style lang='scss' scoped>

</style>
