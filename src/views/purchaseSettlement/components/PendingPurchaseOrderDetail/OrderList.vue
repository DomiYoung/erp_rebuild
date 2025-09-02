<!--
 * @Descripttion: 退货出库单详情
 * @Author: etong
 * @Date: 2021-03-23 10:32:51
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-24 11:01:56
-->
<template>
  <div>
    <CommonTable
      :list="list"
      :summary-method="summaryMethod"
      :total="total"
      :field-conf-method="function_method"
      :list-loading="listLoading"
      @refresh="getList"/>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import { number_format, addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'OrderList',
  components: {
    CommonTable
  },
  props: {
    activeName: {
      type: String,
      default: ''
    },
    id: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      function_method: '',
      apiGetList: {
        'stockIn_order_detail': Api.GetStockInDetails,
        'stockOut_order_detail': Api.GetStockOutDetails,
        'sales_order_detail': Api.GetSalesOrderDetails
      },
      fieldList: {
        'stockIn_order_detail': 'Jinjia.ERP.API.Controllers.PurchaseOrderController.GetStockInDetailsAsync',
        'stockOut_order_detail': 'Jinjia.ERP.API.Controllers.PurchaseOrderController.GetStockOutDetailsAsync',
        'sales_order_detail': 'Jinjia.ERP.API.Controllers.PurchaseOrderController.GetSalesOrderDetailsAsync'
      }
    }
  },
  watch: {
    activeName: {
      handler: function(newVal, oldVal) {
        if (newVal && this.id) {
          this.getList()
          this.$set(this, 'function_method', this.fieldList[newVal])
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    number_format,
    addClac,
    getList() {
      this.listLoading = true
      this.apiGetList[this.activeName]({ id: this.id }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['paid'] = data.map(item =>
        Number(item['paid'])
      )
      values['actual_num'] = data.map(item =>
        Number(item['actual_num'])
      )
      values['goods_count'] = data.map(item =>
        Number(item['goods_count'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        if (this.activeName === 'sales_order_detail') {
          switch (column.property) {
            case 'paid':
              sums[index] = this.sum(values['paid'])
              sums[index] = this.number_format(sums[index])
              break
            case 'actual_num':
              sums[index] = this.sum(values['actual_num'])
              sums[index] = this.number_format(sums[index], 0)
              break
            default:
              break
          }
        } else {
          switch (column.property) {
            case 'goods_count':
              sums[index] = this.sum(values['goods_count'])
              sums[index] = this.number_format(sums[index], 0)
              break
            default:
              break
          }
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
    }
  }
}
</script>
