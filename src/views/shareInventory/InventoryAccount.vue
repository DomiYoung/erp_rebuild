<template>
  <!-- 库存台账 -->
  <div class="">
    <div>
      <div>
        <CommonList ref="commonList" :summary-method="summaryMethod" module-prop="erp" doc-model-prop="ShareInventoryStockLedger" @listRowClick="listRowClick" />
      </div>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Apis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import { deepClone, addClac } from '@/utils/index'
export default {
  name: 'InventoryAccount',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'ShareInventoryStockLedger',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      module: 'erp',
      activeTabRow: {},
      multipleSelection: [],
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailApiList: {
        'details': Apis.GetDocumentPageList
      },
      queryName: 'DetailList'
    }
  },
  computed: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    listRowClick(data) {},
    addClac,
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['stockout_num'] = data.map(item => Number(item['stockout_num'])) // 出库数量
      values['stockout_total_amount'] = data.map(item => Number(item['stockout_total_amount'])) // 出库总额
      values['stockin_num'] = data.map(item => Number(item['stockin_num'])) // 入库数量
      values['stockin_total_amount'] = data.map(item => Number(item['stockin_total_amount'])) // 入库总额
      values['old_stock'] = data.map(item => Number(item['old_stock'])) // 前库存
      values['new_stock'] = data.map(item => Number(item['new_stock'])) // 后库存
      values['old_total_amount'] = data.map(item => Number(item['old_total_amount'])) // 前货值
      values['new_total_amount'] = data.map(item => Number(item['new_total_amount'])) // 后货值

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'stockout_num':
            sums[index] = this.sum(values['stockout_num'])
            break
          case 'stockout_total_amount':
            sums[index] = this.sum(values['stockout_total_amount'])
            break
          case 'stockin_num':
            sums[index] = this.sum(values['stockin_num'])
            break
          case 'stockin_total_amount':
            sums[index] = this.sum(values['stockin_total_amount'])
            break
          case 'old_stock':
            sums[index] = this.sum(values['old_stock'])
            break
          case 'new_stock':
            sums[index] = this.sum(values['new_stock'])
            break
          case 'old_total_amount':
            sums[index] = this.sum(values['old_total_amount'])
            break
          case 'new_total_amount':
            sums[index] = this.sum(values['new_total_amount'])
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

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
</style>
