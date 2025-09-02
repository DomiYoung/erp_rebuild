<!--
 * @Descripttion: 货品详情
 * @version: 
 * @Author: cc
 * @Date: 2020-10-27 11:33:20
 * @LastEditors: cc
 * @LastEditTime: 2020-10-27 15:03:12
-->
<template>
    <div>
        <el-table :key="0" ref="table" show-summary :data="formdata.skuinfos" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2" class="tableStyle2">
            <el-table-column label='原单单号' width="120" sortable prop='source_no' align="left">
                <template slot-scope="scope">
                    <span>{{scope.row.source_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='货品编码' width="90" sortable prop='wdt_spec_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.wdt_spec_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='备案编号' width="120" sortable prop='sku_no' align="left">
                <template slot-scope="scope">

                    <span class="redpre" v-if="scope.row.other_info.length===0">缺少备案编号</span>
                    <span v-else> {{ scope.row.sku_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='货品名称' prop='goods_name' sortable width="550" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='库存数' width="80" sortable prop='goods_stock_num' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_stock_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='数量' width="60" sortable prop='goods_num' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_num}}</span>

                </template>
            </el-table-column>
            <el-table-column label='批次号' width="180" sortable prop='batch_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.batch_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='备注' sortable prop='remark' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.remark}}</span>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script>
import Apis from "@/api/bhStockControl/reExitDetail";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
export default {
  name: "goodsDetailList",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    formdata: {
      type: Object,
      default: {}
    }
  },
  data() {
    return {};
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {},
  destroyed() {} //生命周期 - 销毁完成
};
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
</style>