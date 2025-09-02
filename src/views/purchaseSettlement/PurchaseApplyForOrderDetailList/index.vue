<!--
 * @Descripttion: 采购申请单明细列表
 * @Author: etong
 * @Date: 2022-02-25 14:04:01
 * @LastEditors: your name
 * @LastEditTime: 2022-11-07 19:50:07
-->
<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="false"
        doc-model-prop="PlannedOrderDetail"
        @rightMenuOperation="rightMenuOperation">
        <template slot-scope="slotProps" slot="contextMenuListSlots">
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log :in-dialog="true" :is-custom="true" :custom-data="customData" :is-low-code-type="true" :id="slotProps.id" title="操作日志" show-type="text" />
          </el-dropdown-item>
        </template>
        <template slot="oprMultipleTopBtns">
          <el-button v-waves round class="filter-item hasIcon-btn" @click="handleCancel()">作废</el-button>
        </template>
      </CommonList>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import Api from '@/api/purchaseSettlement/purchaseApplyForOrderList'

export default {
  name: 'PurchaseApplyForOrderList',
  components: {
    CommonList,
    CommonTable,
    Log
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'PlannedOrder',
      customData: {}
    }
  },
  mounted() {},
  methods: {
    getList() {
      this.$refs['commonList'].getList()
    },
    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.customData = {
        key: row.id,
        serviceCode: 'erp',
        table: 'cg_planned_order_details_tbl'
      }
    },
    // 作废
    handleCancel() {
      const multipleSelection = this.$refs['commonList'].multipleData
      Api.CanCellAtionDocument(multipleSelection).then(res => {
        if (res.data.res_status_code === '0') {
          this.getList()
          this.$message({
            type: 'success',
            message: '作废成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
