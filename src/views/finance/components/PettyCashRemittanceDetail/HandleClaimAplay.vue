<!--
 * @Descripttion: 引用TK单
 * @Author: etong
 * @Date: 2022-08-04 15:42:46
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-15 10:58:50
-->
<template>
  <div>
    <el-dialog
      :title="sourceType==='PettyCashRemittanceList'?'手动认领流水金额':'手动认领历史打款流水金额'"
      :loading="listLoading"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="1200px"
    >
      <div class="filter-container">
        <span v-if="sourceType==='PettyCashRemittanceList'">
          <el-input
            v-trim
            v-model="listQuery.finance_num"
            placeholder="请输入账务流水"
            clearable
            class="wth_150 filter-item"
          />
          <el-input
            v-trim
            v-model="listQuery.business_num"
            placeholder="请输入业务流水号"
            clearable
            class="wth_150 filter-item"
          />
          <el-input
            v-trim
            v-model="listQuery.order_num"
            placeholder="请输入商户订单号"
            clearable
            class="wth_150 filter-item"
          />
          <el-date-picker
            v-trim
            v-model="listQuery.start_time"
            type="date"
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy - MM - dd "
            value-format="yyyy-MM-dd"
            placeholder="发生时间起"
          />
          <el-date-picker
            v-trim
            v-model="listQuery.end_time"
            type="date"
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy - MM - dd "
            value-format="yyyy-MM-dd"
            placeholder="发生时间止"
          />
          <el-input-number v-trim v-model="listQuery.amount" :controls="false" class="wth_100 filter-item" placeholder="金额" />
        </span>
        <span v-if="sourceType==='PettyCashRemittanceExport'">
          <el-input
            v-trim
            v-model="listQuery.business_num"
            placeholder="请输入支付宝交易号"
            clearable
            style="width:300px"
            class="filter-item"
          />
        </span>
        <el-button icon="el-icon-search" class="filter-item" type="primary" @click="getList"/>
      </div>
      <p v-if="sourceType === 'PettyCashRemittanceList'">合计{{ payment_type_name }}{{ number_format(Math.abs(totalAmount)) }}元</p>
      <CommonTable
        ref="commonTable"
        :selection="sourceType === 'PettyCashRemittanceList'?true:false"
        :list="detail_list"
        :total="total"
        :field-conf-method="function_method"
        :list-loading="listLoading"
        height="500"
        @getSelectionData="getSelectionData"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="btnLoading" :disabled="isDisableBtn" type="primary" @click="handlerSave()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Api from '@/api/pettyCashRemittance'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves'
import { number_format, addClac } from '@/utils/index'
export default {
  name: 'HandleClaimAplay',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 区分引用模块：备用金打款和备用金打款导出确认
    sourceType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      listLoading: false,
      detail_list: [],
      function_method: 'PettyCashRemittanceExport.alipay_csv_tbl.GetPageList',
      total: 0,
      dialogVisible: false,
      multipleSelection: [],
      formdata: {},
      totalAmount: 0,
      btnLoading: false,
      payment_type_name: '',
      listQuery: {
        finance_num: '',
        business_num: '',
        order_num: '',
        start_time: '',
        end_time: '',
        amount: undefined
      }
    }
  },
  computed: {
    isDisableBtn() {
      return (this.sourceType === 'PettyCashRemittanceList' &&
      Object.keys(this.formdata).length > 0 &&
      this.addClac(this.totalAmount, this.formdata.paid_amount) !== 0) ||
      (this.sourceType === 'PettyCashRemittanceExport' && this.detail_list.length < 1)
    }
  },
  methods: {
    number_format,
    addClac,
    handleOpen(data) {
      if (this.sourceType === 'PettyCashRemittanceList') {
        this.listQuery = {
          finance_num: '',
          business_num: '',
          order_num: '',
          start_time: '',
          end_time: '',
          amount: undefined
        }
      } else {
        this.listQuery = {
          business_num: ''
        }
      }
      this.$set(this, 'formdata', data)
      this.dialogVisible = true
      this.getList()
    },
    getList() {
      this.detail_list = []
      if (this.sourceType === 'PettyCashRemittanceExport' && !this.listQuery.business_num) return
      this.listLoading = true
      Api[this.sourceType === 'PettyCashRemittanceList' ? 'GetAlipayTransList' : 'GetAlipayHisTransList']({ id: this.formdata.id, ...this.listQuery }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.detail_list = response.data.res_content
          const commonTable = this.$refs.commonTable
          const table = commonTable.$refs.table
          this.$nextTick(() => {
            this.detail_list && this.detail_list.forEach(item => {
              if (item.select_item) {
                table.toggleRowSelection(item, true)
              } else {
                table.toggleRowSelection(item, false)
              }
            })
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handlerSave() {
      const params = {
        id: this.formdata.id
      }
      if (this.sourceType === 'PettyCashRemittanceList') {
        if (this.multipleSelection < 1) {
          return this.$message.warning('请至少选中一条数据！')
        } else {
          params.alipay_ids = this.multipleSelection.map(item => item.id).join(',')
        }
      } else {
        params.alipay_id = this.detail_list[0].id
        params.delete_ids = ''
      }

      this.btnLoading = true
      Api[this.sourceType === 'PettyCashRemittanceList' ? 'PettyCashRelateAlipay' : 'PettyCashBatchRelateAlipay'](params).then(response => {
        this.btnLoading = false
        if (+response.data.res_status_code === 0) {
          this.$emit('checkedOrderData', this.multipleSelection)
          this.dialogVisible = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
      let amount = 0
      this.multipleSelection && this.multipleSelection.forEach(item => {
        amount += item.sum_paid_amount
      })
      if (amount < 0) {
        this.$set(this, 'payment_type_name', '付款')
      } else {
        this.$set(this, 'payment_type_name', '收款')
      }
      this.$set(this, 'totalAmount', Number(amount.toFixed(2)))
    }
  }
}
</script>
