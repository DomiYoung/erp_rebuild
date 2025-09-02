<!--
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-10 09:38:19
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="FcstApplication">
      <template slot-scope="slotProps" slot="application_goods_no">
        <el-popover
          v-if="slotProps.row.application_goods_no"
          placement="right"
          trigger="click">
          <el-table v-loading="loading" v-if="tableData.length > 0" ref="analysisTable" :data="tableData" class="tableStyle2" header-cell-class-name="headerstyle" border fit stripe highlight-current-row >
            <el-table-column label="商品编码" prop="goodsNo" width="120" align="center" />
            <el-table-column show-overflow-tooltip label="商品名称" width="300" prop="goodsName" align="center" />
          </el-table>
          <span
            slot="reference"
            class="col"
            @click="handleViewStock(slotProps.row)">
            <span v-if="transformLIST(slotProps.row.application_goods_no).length > 1">({{ transformLIST(slotProps.row.application_goods_no).length }})</span>
            {{ transformLIST(slotProps.row.application_goods_no)[0] }}</span>
        </el-popover>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { GetDetails } from '@/api/stockcontrol'
export default {
  name: 'AdAcceptanceList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'erp',
      tableData: [],
      loading: false
    }
  },
  computed: {
    /**
     * @description:多值显示
     * @param {*} row
     * @return {*}
     */
    transformLIST() {
      return function(value) {
        return value.split(',')
      }
    }
  },
  methods: {
    /**
     * @description:获取显示内容
     * @param {*} row
     * @return {*}
     */
    handleViewStock(row) {
      this.loading = true
      const params = {
        masterId: row.id
      }
      GetDetails(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.tableData = response.data.res_content
        }
      }).finally(() => {
        this.loading = false
      })
    }
  }
}
</script>
<style lang='scss' scoped>
.col {
  color: #4D939F;
}
</style>
