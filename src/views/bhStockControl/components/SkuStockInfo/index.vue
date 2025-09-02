<!--
 * @Author: your name
 * @Date: 2021-01-19 16:46:56
 * @LastEditTime: 2021-02-22 14:54:45
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\bhStockControl\components\SkuStockInfo\index.vue
-->
<template>
  <div class="show-detail_tab-container">
    <el-form ref="form" :model="formdata" label-position="right" label-width="100px" style="height:100%;">
      <el-tabs v-trim v-model="activeName">
        <el-tab-pane label="货品仓库库存" name="skuWarehouseStock" >
          <keep-alive>
            <SkuWarehouseStock ref="GetAsnStockInDetailByAsnId" :id="formdata.sku_no" v-if="activeName==='skuWarehouseStock'" />
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="货品库存详情" name="skuStockDetail" >
          <keep-alive>
            <SkuStockDetail ref="GetAsnStockInDetailByAsnId" :id="formdata.sku_no" v-if="activeName==='skuStockDetail'" />
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="货品批次库存" name="skuPatchStock" >
          <keep-alive>
            <SkuPatchStock ref="GetAsnStockInDetailByAsnId" :id="formdata.sku_no" v-if="activeName==='skuPatchStock'" />
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="货品库位库存" name="skuPositionStock" >
          <keep-alive>
            <SkuPositionStock ref="GetAsnStockInDetailByAsnId" :id="formdata.sku_no" v-if="activeName==='skuPositionStock'" />
          </keep-alive>
        </el-tab-pane>
      </el-tabs>
    </el-form>
  </div>
</template>

<script>

import { parseTime,amountFormat } from "@/utils/index";
import SkuPatchStock from "./SkuPatchStock"; // 货品批次库存
import SkuPositionStock from "./SkuPositionStock"; // 货品库位库存
import SkuStockDetail from "./SkuStockDetail"; // 货品库存详情
import SkuWarehouseStock from "./SkuWarehouseStock"; // 货品仓库库存

export default {
  name: "skuStockInfo",
  components: {
    SkuPatchStock,
    SkuPositionStock,
    SkuStockDetail,
    SkuWarehouseStock
  },
  props: {
    data: {
      type: Object,
      default: () => {}
    },
    details: {
      type: Array,
      default: () => []
    },
    formdata: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      listLoading: false,
      canAnalysis: false,
      activeName: 'skuWarehouseStock',
      blankDetail: [],
      finalDetail: [],
      materialDetail: []
    }
  },
  methods: {
    parseTime,
    amountFormat,
    getList() {
        
    },

  }
}
</script>

<style lang="scss" scoped>
.analysis{
  line-height: 28px;
  position: absolute;right:20px;top:10px;
  width: 100%;
  padding-left: 250px;
}
.show-detail_tab-container {
  .table-wrapper {
    height: 100%;
    /deep/ .common_table-container{
      height: calc(30vh - 90px);
    }
  }
}
</style>