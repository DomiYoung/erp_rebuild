<template>
  <el-tabs class="erpgoodsdetail" style="margin:10px 0 0 0">
    <el-tab-pane label="出库单详情">
      <DeliveryOrderDetail :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="出库货位明细">
      <WarehouseClearanceDetails :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="库存明细">
      <InventoryDetail :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="序列号详情">
      <SerialNumberDetails :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="订单详情">
      <OrderDetails :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="多物流单号">
      <MultipleLogisticsTrackingNumber :list-query="listQuery" />
    </el-tab-pane>
  </el-tabs>

</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import DeliveryOrderDetail from './DeliveryOrderDetail'
import WarehouseClearanceDetails from './WarehouseClearanceDetails'
import InventoryDetail from './InventoryDetail'
import SerialNumberDetails from './SerialNumberDetails'
import OrderDetails from './OrderDetails'
import MultipleLogisticsTrackingNumber from './MultipleLogisticsTrackingNumber'
import Developing from '@/components/Developing'
export default {
  name: 'ErpSalesStorehouseDetail',
  components: { DeliveryOrderDetail, WarehouseClearanceDetails, InventoryDetail, SerialNumberDetails, OrderDetails, MultipleLogisticsTrackingNumber, Developing },
  directives: { waves },
  props: {
    listQuery: {
      type: Object,
      default: () => {
        return {
          spec_no: 'QC573'
        }
      }
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: []
    }
  },
  watch: {},
  created() {
    // 获取信息
    // this.getList();
  },
  methods: {}
}
</script>
<style>
.erpgoodsdetail .el-tabs__header{
    margin:0;
}
.tablestyle .headerstyle {
  padding: 0;
}
.tablestyle .headerstyle .caret-wrapper {
  height: 20px;
}
.tablestyle .sort-caret {
  border: solid 4px transparent;
}
.tablestyle .sort-caret.ascending {
  top: -2px;
}
.tablestyle .sort-caret.descending {
  bottom: 2px;
}
.tablestyle th,
.el-table--mini td {
  padding: 2px 0;
}
</style>
