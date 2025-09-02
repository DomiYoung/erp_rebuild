<!--
 * @Descripttion: 引用单据
 * @Author: etong
 * @Date: 2022-04-28 17:36:22
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-22 18:19:34
-->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" :title="titleName" width="1300px">
    <div class="filter-container">
      <span v-if="orderType=='AdCustomPaymentRecordDetail'">
        <el-input v-model.trim="listQuery.vendor_name" clearable disabled class="filter-item wth_200" />
        <el-input v-model.trim="listQuery.company_body" clearable disabled class="filter-item wth_200" />
        <el-input v-model.trim="listQuery.finance_income_no" placeholder="推广号" clearable class="filter-item wth_150" />
        <el-input v-model.trim="listQuery.contract_no" placeholder="合同号" clearable class="filter-item wth_150" />
        <el-input v-model.trim="listQuery.project_name" placeholder="广告名称" clearable class="filter-item wth_150" />
        <el-input v-model.trim="listQuery.nick_name" placeholder="红人昵称" clearable class="filter-item wth_150" />
        <el-select
          v-model.trim="listQuery.ad_status"
          clearable
          filterable
          placeholder="广告状态"
          style="width: 150px;"
          class="filter-item"
          @keyup.enter.native="handleFilter">
          <el-option v-for="item in baseInfo.ad_status_type" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
      </span>
      <span v-if="orderType=='AdPublishDetail'">
        <span class="filter-item">红人昵称</span><el-input v-model.trim="listQuery.celebrity_name" clearable disabled class="filter-item wth_150" />
        <span class="filter-item">推广平台</span><el-input v-model.trim="listQuery.cele_plateform_code_name" clearable disabled class="filter-item wth_150" />
        <span class="filter-item">合作方式</span><el-input v-model.trim="listQuery.cele_work_type_name" disabled clearable class="filter-item wth_150" />
        <span class="filter-item">广告状态</span>
      </span>
      <span v-if="orderType=='AdSettlementDetail'">
        <el-input v-model.trim="listQuery.hr_name" clearable disabled class="filter-item wth_150" />
        <el-input v-model.trim="listQuery.hr_organ_name" clearable disabled class="filter-item wth_150" />
      </span>
      <span v-if="orderType=='AdPublishDetail'||orderType=='AdSettlementDetail'">
        <el-select
          v-model.trim="listQuery.ad_status"
          :disabled="orderType == 'AdPublishDetail'"
          clearable
          filterable
          placeholder="广告状态"
          style="width: 150px;"
          class="filter-item"
          @keyup.enter.native="handleFilter">
          <el-option v-for="item in baseInfo.ad_status_type" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <el-input v-model.trim="listQuery.promote_no" placeholder="推广号" clearable class="filter-item wth_150" />
      </span>
      <span v-if="orderType=='AdvertisingInvoiceDetail'">
        <el-input v-model.trim="listQuery.sales_name" placeholder="销售方" clearable class="filter-item wth_200" />
        <el-input v-model.trim="listQuery.invoice_no" placeholder="发票号码" clearable class="filter-item wth_150" />
      </span>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <CommonTable
      ref="table"
      :list-query="listQuery"
      :selection="true"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :list-loading="listLoading"
      height="500px"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"/>
    <div slot="footer" class="flex_between_center">
      <el-checkbox v-model.trim="isKeep" :true-label="1" :false-label="0">确定后继续</el-checkbox>
      <div>
        <el-button @click="dialogVisable=false">取消</el-button>
        <el-button size="mini" type="primary" @click="handlerSave">确定</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import commonApi from '@/api/commonPage/commonList'
import Pagination from '@/components/Pagination'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import { GetBaseData } from '@/api/common'
import { deepClone } from '@/utils/index'
export default {
  name: 'AddOrder',
  components: {
    Pagination,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 父组件
    orderType: {
      type: String,
      default: ''
    },
    // 查询参数
    filter_query: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      titleName: '',
      multipleSelection: Object.freeze([]),
      field_conf: {},
      total: 0,
      list: Object.freeze([]),
      listLoading: false,
      baseInfo: {},
      dialogVisable: false,
      isKeep: false,
      module: 'hr',
      docModel: '',
      queryName: '',
      check_ids: '', // 已引用单据ids参数
      current_id: '' // 引用明细列表ids
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    deepClone,
    handleOpen() {
      if (this.orderType === 'AdCustomPaymentRecordDetail') {
        this.titleName = '选择推广单'
        this.docModel = 'AdCustomPaymentRecordModule'
        this.queryName = 'GetAdPaymentQuoteFinanceList'
        this.check_ids = 'not_id'
        this.current_id = 'ad_finance_id'
      } else if (this.orderType === 'AdPublishDetail') {
        this.titleName = '选择广告单'
        this.docModel = 'AdPublishModule'
        this.queryName = 'GetAdPromoteListFromPublish'
        this.check_ids = 'checked_ids'
        this.current_id = 'id'
      } else if (this.orderType === 'AdSettlementDetail') {
        this.titleName = '选择广告单'
        this.docModel = 'AdSettlementModule'
        this.queryName = 'GetAdSettlementQuoteDetailList'
        this.check_ids = 'checked_ids'
        this.current_id = 'id'
      } else if (this.orderType === 'AdvertisingInvoiceDetail') {
        this.titleName = '选择发票'
        this.docModel = 'AdSettlementHrInvoiceModule'
        this.queryName = 'GetAdSettlementInvoiceQuoteDetailList'
        this.check_ids = 'not_id'
        this.current_id = 'id'
      }
      this.dialogVisable = true
      this.listQuery = {
        page_no: 1,
        page_size: 50
      }
      this.$nextTick(() => {
        const listQuery = Object.assign(this.listQuery, this.filter_query)
        this.$set(this, 'listQuery', deepClone(listQuery))
        this.getList()
      })
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'ad_status_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList(data) {
      this.list = []
      this.total = 0
      if (data && data.tableListQuery) var tableListQuery = data.tableListQuery
      const listQuery = Object.assign(this.listQuery, tableListQuery)
      const Query = Object.assign({}, deepClone(this.listQuery))
      delete Query.page_no
      delete Query.page_size
      const listQueryData = {
        DocModel: this.docModel,
        queryName: this.queryName,
        Query: Query,
        page_size: listQuery.page_size,
        page_no: listQuery.page_no
      }
      const params = {
        module: this.module,
        params: { ...listQueryData }
      }
      this.listLoading = true
      commonApi.GetDocumentPageList({ ...params }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getSelectionData(val) { this.multipleSelection = val },
    handleSelectionChangeAll(val) { this.multipleSelection = val },
    handlerSave() {
      this.$emit('getOrderData', this.multipleSelection)
      if (this.isKeep) {
        const idList = this.listQuery[this.check_ids] && this.listQuery[this.check_ids].split(',') || []
        this.multipleSelection && this.multipleSelection.forEach(item => {
          if (item[this.current_id]) { idList.push(item[this.current_id]); this.listQuery[this.check_ids] = [...new Set(idList)].join(',') }
        })
        this.getList()
      } else {
        this.dialogVisable = false
      }
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
</style>
