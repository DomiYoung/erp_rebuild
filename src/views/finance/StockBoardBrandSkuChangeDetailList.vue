<!--
 * @Descripttion: 出入库明细数据
 * @Author:
 * @Date: 2022-10-10 09:56:09
 * @LastEditors: WangQi
 * @LastEditTime: 2023-11-16 18:37:35
-->
<template>
  <CommonList ref="commonList" :module-prop="module" model-code="StockBoardBrandSkuChangeDetailList" @GetQueryInfoCb="GetQueryInfoCb" />
</template>
<script>
import CommonList from '@/views/commonPage/commonList'

export default {
  name: 'StockBoardBrandSkuChangeDetailList',
  components: {
    CommonList
  },
  props: {},
  data() {
    return {
      module: 'nc'
    }
  },
  methods: {
    /**
     * @description: 获取查询参数并调用commonList组件查询方法
     * @param {*}
     * @return {*}
     */
    GetQueryInfoCb() {
      // 从路由地址内获取上游单据传值过来的查询参数
      const { isFromOtherDetail, statisticDate, wdtBrandId, srcOrderTypeName, warehouseNo, fieldCode,goods_no } = this.$route.query
      if (isFromOtherDetail) {
        const listQuery = {
          statisticDate,
          wdtBrandId,
          srcOrderTypeName,
          warehouseNo,
          goods_no,
          fieldCode
        }
        const data = {
          tableListQuery: listQuery
        }
        const { commonList } = this.$refs
        commonList && commonList.docModel && commonList.getList(data)
      }
    }
  }
}
</script>

