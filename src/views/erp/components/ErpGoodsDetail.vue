<template>
  <el-tabs class="erpgoodsdetail" style="margin:10px 0 0 0">
    <el-tab-pane label="平台货品">
      <PlatformGoods :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="货品条码">
      <GoodsBarcode :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="出库仓库">
      <OutboundWarehouse :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="出库物流">
      <OutboundLogistics :list-query="listQuery" />
    </el-tab-pane>
    <el-tab-pane label="日志">
      <Developing show-type="img" />
    </el-tab-pane>
  </el-tabs>

</template>
<script>
import waves from '@/directive/waves' // Waves directive
import PlatformGoods from './PlatformGoods'
import GoodsBarcode from './GoodsBarcode'
import OutboundWarehouse from './OutboundWarehouse'
import OutboundLogistics from './OutboundLogistics'
import Developing from '@/components/Developing'
export default {
  name: 'ErpGoodsDetail',
  components: { PlatformGoods, GoodsBarcode, OutboundWarehouse, OutboundLogistics, Developing },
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
<style lang='scss' scoped>
/deep/.erpgoodsdetail .el-tabs__header{
    margin:0;
}
/deep/.tablestyle .headerstyle {
  padding: 0;
}
/deep/.tablestyle .headerstyle .caret-wrapper {
  height: 20px;
}
/deep/.tablestyle .sort-caret {
  border: solid 4px transparent;
}
/deep/.tablestyle .sort-caret.ascending {
  top: -2px;
}
/deep/.tablestyle .sort-caret.descending {
  bottom: 2px;
}
/deep/.tablestyle th,
.el-table--mini td {
  padding: 2px 0;
}
</style>
