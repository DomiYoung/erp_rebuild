<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-12-31 16:27:48
 * @LastEditors: WangQi
 * @LastEditTime: 2022-01-04 14:17:15
-->
<template>
  <div>
    <CommonTable
      v-if="summary"
      :list="list"
      :total="total"
      :field-conf-method="function_method"
      :list-loading="listLoading"
      :summary-method="summaryMethod"
      height="100%"
      @refresh="getList"
    >
      <template slot="receive_qty" slot-scope="slotProps">
        <span
          :class="
            slotProps.row.push_qty != slotProps.row.receive_qty ? 'color2' : ''
          "
        >{{ slotProps.row.receive_qty }}</span
        >
      </template>
      <template slot="receive_good_qty" slot-scope="slotProps">
        <span
          :class="
            slotProps.row.push_good_qty != slotProps.row.receive_good_qty
              ? 'color2'
              : ''
          "
        >{{ slotProps.row.receive_good_qty }}</span
        >
      </template>
      <template slot="receive_bad_qty" slot-scope="slotProps">
        <span
          :class="
            slotProps.row.push_bad_qty !=
              slotProps.row.receive_sales_bad_qty + slotProps.row.receive_bad_qty
              ? 'color2'
              : ''
          "
        >{{ slotProps.row.receive_bad_qty }}</span
        >
      </template>
      <template slot="goods_no" slot-scope="slotProps">
        <span
          :class="
            slotProps.row.barcode_tag == 1 ? 'color2' : ''
          "
        >{{ slotProps.row.goods_no }}</span
        >
      </template>
      <template slot="stockin_batch_no" slot-scope="slotProps">
        <span
          :class="
            slotProps.row.batch_no_tag == 1 ? 'color2' : ''
          "
        >{{ slotProps.row.stockin_batch_no }}</span
        >
      </template>
    </CommonTable>
    <CommonTable
      v-if="!summary"
      :list="list"
      :total="total"
      :field-conf-method="function_method"
      :list-loading="listLoading"
      @refresh="getList"
    />
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import {
  GetRefundDetail,
  GetRefundReceiveDetail,
  GetWdtRefundStockInDetail,
  GetRefundApplyChangeRecord
} from '@/api/sqAffair/returnRequestList'
export default {
  name: 'DataDetails',
  components: { CommonTable },
  props: {
    dataObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      summary: true,
      listLoading: false,
      list: [],
      fieldFnNameList: {
        1: 'Jinjia.ERP.API.Controllers.Refund.RefundApplyController.GetRefundDetail',
        2: 'Jinjia.ERP.API.Controllers.Refund.RefundApplyController.GetRefundReceiveDetail',
        3: 'Jinjia.ERP.API.Controllers.Refund.RefundApplyController.GetWdtRefundStockInDetail',
        4: 'Jinjia.ERP.API.Controllers.Refund.RefundApplyController.GetRefundApplyChangeRecord'
      },
      function_method: '',
      total: 0,
      activeTableRow: {},
      slotProps: {} // commonTable点击右键回传的当前条对应的所有数据
    }
  },
  watch: {
    dataObj: {
      handler(val) {
        if (val.id && val.rowClick) {
          this.getList(val.id, val.type)
          this.$set(this, 'function_method', this.fieldFnNameList[val.type])
          if (val.type === 4) {
            this.summary = false
          } else {
            this.summary = true
          }
        } else if (!val.id) {
          this.list = []
        }
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    async getList(id, type) {
      let response
      this.listLoading = true
      if (type === 1) {
        // 退货详情
        response = await GetRefundDetail({ id })
      } else if (type === 2) {
        // 收货详情
        response = await GetRefundReceiveDetail({ id })
      } else if (type === 3) {
        // 旺店通退货入库详情
        response = await GetWdtRefundStockInDetail({
          id
        })
      } else if (type === 4) {
        // 日志
        response = await GetRefundApplyChangeRecord({ id })
      }
      this.listLoading = false
      if (response.data.res_status_code === '0') {
        this.list = response.data.res_content
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0
        }
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        const values = data.map(item => Number(item[column.property]))
        values['goods_no'] = data.map(item => item['goods_no'])
        if (column.property == 'goods_no') { sums[index] = [...new Set(values['goods_no'])].length }
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          sums[index]
        } else {
          sums[index]
        }
      })
      return sums
    }
  }
}
</script>

<style lang="scss" scoped>
.color2 {
  color: red;
}
/deep/ {
  .el-table__body-wrapper{
    height: 140px!important;
    overflow-y: auto !important;
  }
}
</style>
