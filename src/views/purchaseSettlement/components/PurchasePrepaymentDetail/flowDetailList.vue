<!--
 * @Descripttion: 预付详情-使用流水
 * @Author: etong
 * @Date: 2021-03-23 10:32:51
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-05 11:04:23
-->
<template>
  <div>
    <CommonTable
      :list="list"
      :height="height"
      :summary-method="summaryMethod"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      @refresh="getList"/>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchasePrepaymentOrder'
import { number_format, addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'FlowDetailList',
  components: {
    CommonTable
  },
  props: {
    id: {
      type: [String, Number],
      default: null
    },
    height: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      fieldConf: {},
      slotProps: {} // commonTable点击右键回传的当前条对应的所有数据
    }
  },
  watch: {
    id: {
      handler: function(newVal, oldVal) {
        newVal && this.getList()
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
      Api.PrepayRecord({ id: this.id }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.fieldConf = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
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
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['wdt_amount'] = data.map(item => Number(item['wdt_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'wdt_amount':
            sums[index] = this.sum(values['wdt_amount'])
            sums[index] = this.number_format(sums[index])
            break
        }
      })
      return sums
    }
  }
}
</script>
