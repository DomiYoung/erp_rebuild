<!--
 * @Descripttion: 风险库存转入转出明细数据
 * @Author:
 * @Date: 2022-10-10 09:56:09
 * @LastEditors: WangQi
 * @LastEditTime: 2023-11-16 18:19:34
-->
<template>
  <CommonList ref="commonList" :module-prop="module" model-code="StockBoardBrandSkuDetailList" @GetQueryInfoCb="GetQueryInfoCb" />
</template>
<script>
import CommonList from '@/views/commonPage/commonList'

export default {
  name: 'StockBoardBrandSkuDetailList',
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
      const { isFromOtherDetail, statisticDate, wdtBrandId, fieldCode, goods_no } = this.$route.query
      if (isFromOtherDetail) {
        const listQuery = {
          statisticDate,
          wdtBrandId,
          fieldCode,
          goods_no
        }
        const data = {
          tableListQuery: listQuery
        }
        this.$refs.commonList && this.$refs.commonList.getList(data)
      }
    }
  }
}
</script>

