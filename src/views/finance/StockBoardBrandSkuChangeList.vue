<!--
 * @Descripttion: 出入库汇总数据
 * @Author:
 * @Date: 2022-10-10 09:56:09
 * @LastEditors: WangQi
 * @LastEditTime: 2023-11-16 18:36:11
-->
<template>
  <CommonList ref="commonList" :module-prop="module" model-code="StockBoardBrandSkuChangeList" @GetQueryInfoCb="GetQueryInfoCb" @rightMenuOperation="rightMenuOperation">
    <template slot="contextMenuItemSlots" slot-scope="slotProps">
      <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleLookDetail(slotProps)">
        <span>查看明细</span>
      </el-dropdown-item>
    </template>
  </CommonList>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'

export default {
  name: 'StockBoardBrandSkuChangeList',
  components: {
    CommonList
  },
  props: {},
  data() {
    return {
      module: 'nc',
      activeTableRow: {}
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
      const { isFromOtherDetail, statisticDate, wdtBrandId, fieldCode, goods_no,
        goods_name } = this.$route.query
      if (isFromOtherDetail) {
        const listQuery = {
          statisticDate,
          wdtBrandId,
          fieldCode,
          goods_no,
          goods_name
        }
        const data = {
          tableListQuery: listQuery
        }
        this.$refs.commonList && this.$refs.commonList.getList(data)
      }
    },

    /**
     * @description: 右键打开菜单
     * @param {*} data
     * @return {*}
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 查看明细
     * @param {*}
     * @return {*}
     */
    handleLookDetail() {
      const { warehouse_no: warehouseNo, src_order_type_name: srcOrderTypeName } = this.activeTableRow
      const { statisticDate, wdtBrandId, fieldCode, goods_no } = this.$refs.commonList.listQuery
      this.$router.push({
        path: '/finance/StockBoardBrandSkuChangeDetailList',
        query: {
          statisticDate,
          wdtBrandId,
          srcOrderTypeName,
          warehouseNo,
          fieldCode,
          goods_no,
          isFromOtherDetail: true,
          t: +new Date()
        }
      })
    }
  }
}
</script>

