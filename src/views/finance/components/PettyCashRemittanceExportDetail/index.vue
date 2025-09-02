<!--
 * @Descripttion: 备用金打款批量确认详情
 * @Author: etong
 * @Date: 2022-04-28 10:48:24
 * @LastEditors: your name
 * @LastEditTime: 2023-01-12 13:29:03
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :module-prop="module"
      :doc-model-prop="docModel"
      custom-back-path="/nc/commonList/finance/PettyCashRemittanceExport"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formTopLeftBtnSlots">
        <tag v-if="+flagType == 3&&Object.keys(formdata).length > 0 " scene="primary"> {{ formdata.is_paid_name }}</tag>
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="handleCloseCurrentPage">返回</el-button>
        <el-button
          v-if="+flagType == 3 && formdata.is_paid===0"
          icon="el-icon-edit"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit">去编辑</el-button>
        <el-button
          v-if="+flagType !== 3"
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="saveSubmit">保存</el-button>
      </template>
      <template slot="tableItemsSlots">
        <el-tabs v-trim v-model="activeTab">
          <el-tab-pane label="导出明细" name="ExportDetailList">
            <div v-if="flagType!=3 && formdata.is_paid===0" class="mg_bom_10">
              <el-input v-trim v-model="listQuery1.trade_no" placeholder="请输入订单编号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
              <el-select v-trim v-model="listQuery1.shop_no" class="filter-item wth_150" clearable filterable placeholder="请选择店铺">
                <el-option v-for="item in pettyCashGetShopList" :key="item.value" :label="item.describe" :value="item.value"/>
              </el-select>
              <el-select v-trim v-model="listQuery1.warehouse_no" class="filter-item wth_150" clearable filterable placeholder="请选择仓库">
                <el-option v-for="item in pettyCashWarehouseList" :key="item.value" :label="item.describe" :value="item.value"/>
              </el-select>
              <el-select v-trim v-model="listQuery1.paid_company" class="filter-item wth_150" clearable filterable placeholder="请选择公司">
                <el-option v-for="item in baseInfo.petty_cash_remittance_company" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input v-trim v-model="listQuery1.wangwang_id" placeholder="请输入支付宝订单号/交易号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="listQuery1.alipay_no" placeholder="请输入支付宝账号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter(1)"/>
            </div>
            <p class="mg_10_0">合计付款<span>{{ formdata.is_paid===0 && +flagType==3 ? number_format(totalPayableAmount,2):number_format(totalPaymentAmount,2) }}</span>元</p>
            <CommonTable
              v-show="activeTab==='ExportDetailList'"
              ref="commonTable1"
              :list="detail_list1"
              :total="total"
              :field-conf="field_conf1"
              :select-init="selectInit"
              :list-loading="detailListLoading1"
              :selection="+flagType != 3"
              :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
              :cell-class-name="cellClassName"
              @getSelectionData="getSelectionData"
            />
            <div v-if="+flagType===3 && formdata.is_paid===1" class="amount_footer color7f fr">
              <el-row :gutter="10"> <el-col :span="isLongPaymentAmount?8:12">实付条数</el-col><el-col :span="isLongPaymentAmount?12:8">{{ successList.length }}</el-col></el-row>
              <el-row :gutter="10"> <el-col :span="isLongPaymentAmount?8:12">实付金额</el-col><el-col :span="isLongPaymentAmount?12:8" class="orangeColor fz-ll">{{ number_format(totalPaymentAmount) }}</el-col><el-col :span="4">CNY</el-col></el-row>
              <div class="amount_line"></div>
              <el-row :gutter="10"> <el-col :span="isLongPayableAmount?8:12">应付条数</el-col><el-col :span="isLongPayableAmount?12:8">{{ detail_list1.length }}</el-col></el-row>
              <el-row :gutter="10"> <el-col :span="isLongPayableAmount?8:12">应付金额</el-col><el-col :span="isLongPayableAmount?12:8" class="orangeColor fz-ll">{{ number_format(totalPayableAmount) }}</el-col><el-col :span="4">CNY</el-col></el-row>
            </div>
          </el-tab-pane>
          <el-tab-pane label="流水记录" name="AlipayTransList">
            <div v-if="flagType!=3 && formdata.is_paid===0" class="mg_bom_10">
              <el-input v-trim v-model="listQuery2.finance_num" placeholder="请输入财务流水号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="listQuery2.business_num" placeholder="请输入业务流水号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="listQuery2.outcome" placeholder="请输入金额" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter(2)"/>
            </div>
            <CommonTable
              v-show="activeTab==='AlipayTransList'"
              ref="commonTable2"
              :list="detail_list2"
              :total="total"
              :field-conf="field_conf2"
              :list-loading="detailListLoading2"
              table-class-name="tableStyle2"
            >
              <template v-if="formdata.is_paid===0" slot-scope="scope" slot="option">
                <el-button :disabled="+flagType===3" :type="scope.row.option===1?'success': 'warning'" round plain @click="handleChangeOption(scope)">{{ scope.row.option===1?'已认领':'认领' }}</el-button>
              </template>
            </CommonTable>
          </el-tab-pane>
        </el-tabs>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import { number_format, addClac } from '@/utils/index'
import Apis from '@/api/commonPage/commonList.js'
import { GetBaseData } from '@/api/common'
import infoApi from '@/api/pettyCashRemittance'

export default {
  name: 'PettyCashRemittanceExportDetail',
  components: {
    CommonPage,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      flagType: this.$route.query.type,
      module: 'nc',
      docModel: 'PettyCashRemittanceExport',
      loading: false,
      submitLoading: false,
      multipleSelection: [],
      formdata: {},
      filter_query: {},
      detail_list1: [],
      detail_list2: [],
      field_conf1: {
        function_method: 'PettyCashRemittanceExport.Petty_Export_Detaill.GetPageList'
      },
      field_conf2: {},
      detailListLoading1: false,
      detailListLoading2: false,
      total: 0,
      customList: [],
      activeTab: 'ExportDetailList',
      listQuery1: {},
      listQuery2: {},
      baseInfo: {},
      pettyCashGetShopList: [],
      pettyCashWarehouseList: [],
      totalPayableAmount: 0, // 应付合计
      totalPaymentAmount: 0, // 实付合计
      successList: []
    }
  },
  computed: {
    isLongPayableAmount() {
      return parseInt(this.totalPayableAmount).toString().length > 5
    },
    isLongPaymentAmount() {
      return parseInt(this.totalPaymentAmount).toString().length > 5
    }
  },
  methods: {
    number_format,
    addClac,
    getDocumentByIdData(data) {
      this.getInfo()
      if (this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formdata', data.formValue)
        this.$set(this, 'listQuery1', {})
        this.$set(this, 'listQuery2', {})
        this.closeLoading()
        this.getDetailList(1)
        this.getDetailList(2)
      }
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'petty_cash_remittance_company'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      infoApi.GetpettyCashGetShopList().then(response => {
        if (response.data.res_status_code === '0') {
          this.pettyCashGetShopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      infoApi.GetpettyCashWarehouseList().then(response => {
        if (response.data.res_status_code === '0') {
          this.pettyCashWarehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 查询流水记录列表
    getDetailList(source_type) {
      const queryName = source_type === 1 ? 'GetPettyCashExportLine' : (this.formdata.is_paid === 0 ? 'GetAlipayTransList' : 'GetPettyCashReferenceAlipayTransList')
      const queryData = {
        DocModel: this.docModel,
        Query: {
          id: this.formdata.id,
          ...this['listQuery' + source_type]
        },
        queryName: queryName,
        page_size: 99999,
        page_no: 1
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this['detailListLoading' + source_type] = true
      Apis.GetDocumentPageList({ ...params }).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf } = res.data.res_content
          if (queryName === 'GetAlipayTransList' && data_list) {
            data_list.forEach(item => {
              item['option'] = 0
            })
          }
          this['detail_list' + source_type] = data_list
          this['field_conf' + source_type] = field_conf
          if (+this.flagType === 3) {
            console.log('this.detail_list1', this.detail_list1)
            this.successList = this.detail_list1.filter(item => +item.confirm_type === 1)
            console.log('this.successList', this.successList)
            this.getPayAmountTotal(this.detail_list1, 'totalPayableAmount')
            this.getPayAmountTotal(this.successList, 'totalPaymentAmount')
          } else {
            this.$refs.commonTable1 && this.$refs.commonTable1.$refs.table.toggleAllSelection()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this['detailListLoading' + source_type] = false
      })
    },
    handleFilter(source_type) {
      this.getDetailList(source_type)
    },
    closeLoading() {
      this.$nextTick(() => {
        this.loading = !this.formdata.id
      })
    },
    getSelectionData(data) {
      this.multipleSelection = data
      this.getPayAmountTotal(this.multipleSelection, 'totalPaymentAmount')
    },
    // 获取合计金额
    getPayAmountTotal(detail_list, totalAmount) {
      let amount = 0
      detail_list.length > 0 && detail_list.forEach(item => {
        // 2023.2.6 产品提出应付不该过滤失败订单
        amount += item.paid_amount
      })
      this.$set(this, [totalAmount], amount)
    },
    handleChangeOption(scope) {
      this.$confirm('确定认领此流水？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const detail_list = [...this.detail_list2]
          if (detail_list.length > 0) {
            detail_list.forEach(item => {
              if (scope.row.id === item.id) {
                this.$set(item, 'option', 1)
              } else {
                this.$set(item, 'option', 0)
              }
            })
          }
          this.$nextTick(() => {
            this.$set(this, 'detail_list2', detail_list)
          })
        })
    },
    selectInit(row) {
      return +row.confirm_type !== 2
    },
    saveSubmit() {
      const delList = []
      const checkedList1 = this.multipleSelection.map(item => item.id)
      const optionList2 = this.detail_list2.filter(item => item.option === 1)

      if (optionList2.length < 1) {
        return this.$message.warning('请先选中支付流水！')
      }
      if (Math.abs(Number((optionList2[0].outcome).toFixed(2))) !== Number(this.totalPaymentAmount.toFixed(2))) {
        return this.$message.warning('提交金额与支付流水金额不一致，请查看！')
      }
      this.detail_list1.forEach(item => {
        if (checkedList1.indexOf(item.id) === -1) { // 选中数据里没有这个id，就被删除了
          delList.push(item.id)
        }
      })
      const delete_ids = delList.join(',') || ''
      const alipay_id = optionList2.map(item => item.id).join(',') || ''
      infoApi.PettyCashBatchRelateAlipay({
        id: this.formdata.id,
        delete_ids: delete_ids,
        alipay_id: alipay_id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.successCb()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 保存后刷新页面
    successCb() {
      const formInstance = this.$refs['commonPage']
      formInstance.handleOpenDetail({ id: this.formdata.id })
    },
    // 关闭页面
    handleCloseCurrentPage() {
      this.$refs['commonPage'].closeCurrentPage()
    },
    // 编辑
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (+row.confirm_type === 2) {
        return 'addcolor'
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
.redColor{
  color: red;
}
.amount_footer {
  width: 250px;
  margin-top: 20px;
  font-size: 16px;
  text-align: right;
  .el-col {
    height: 20px;
    line-height: 20px;
  }
}
.amount_line {
  float: right;
  width: 300px;
  margin: 0 0 5px 0;
  border-bottom: 1px solid #aaaaaa;
}
</style>
