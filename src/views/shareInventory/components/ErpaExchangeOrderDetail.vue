<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-16 15:45:05
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-18 10:19:54
-->
<template>
  <div>
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      doc-model-prop="ErpaExchangeOrder"
      custom-back-path="/erp/commonList/stocktaking/ErpaExchangeOrder"
      @getDocumentPageListData = "getDocumentPageListData"
    >
      <template slot="tableItemsSlots">
        <CommonTable
          ref="commonTable2"
          :list="list"
          :is-show-index="true"
          :summary-method="summaryMethod"
          :total="total"
          :field-conf="fieldConf"
          :list-loading="listLoading"
          height="50vh"
        />
      </template>
    </CommonPage>

  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import { addClac } from '@/utils/index'
export default {
  name: 'ErpaExchangeOrderDetail',
  components: {
    CommonPage,
    CommonTable

  },
  props: {
  },
  data() {
    return {
      list: [],
      total: 0,
      fieldConf: {
        function_method: 'ErpaExchangeOrder.GetDetailList'
      },
      listLoading: false

    }
  },
  created() {
    this.listLoading = true
  },
  methods: {
    addClac,
    getDocumentPageListData(data) {
      if (data) {
        this.list = data.list
        this.listLoading = false
      }
    },
    summaryMethod(param) {
      const { columns, data } = param

      const sums = []
      const values = {}
      values['goods_num'] = data.map(item => Number(item['goods_num']))

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'goods_num':
            sums[index] = this.sum(values['goods_num'])
            break
          default:
            break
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

