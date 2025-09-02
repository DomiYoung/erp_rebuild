<template>
  <CommonList
    ref="commonList"
    module-prop="erp"
    doc-model-prop="ErpStockOutOrder"
    @rightMenuOperation="rightMenuOperation"
    @getTabDetailList="getTabDetailList"
  >
    <template slot="contextMenuItemSlots" slot-scope="slotProps">
      <el-dropdown-item
        v-if="[30].includes(Number(activeTableRow.push_status))"
        size="mini"
        siicon="el-icon-edit-outline"
        loading
        @click.native="handleSynchronizeAgain(slotProps)"
      >
        <span>再次同步</span>
      </el-dropdown-item>
    </template>
    <template slot="custom-tab">
      <CommonTable
        :key="tableKey"
        ref="detailCommonTable"
        :list="detailList"
        :total="0"
        :list-loading="detailListLoading"
        :field-conf-method="fieldConfMethod"
        height="500px"
      />
    </template>
  </CommonList>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { AgainSyncStockOutOrder } from '@/api/supplyChain'
import CommonTable from '@/components/CommonTable'
import { GetPushLogInfoByStock } from '@/api/businessInventoryManagement/qtStockoutApplyOrder'
import { GetUserListField } from '@/api/erpCommon'
export default {
  components: {
    CommonList,
    CommonTable
  },
  data() {
    return {
      activeTableRow: {},
      detailList: [],
      detailListLoading: false,
      tableKey: 0,
      fieldConfMethod: 'Jinjia.ERP.API.Controllers.QtStockinOrderController.GetPushLogInfo',
      fieldConf: {}
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    handleSynchronizeAgain() {
      this.$confirm('是否再次同步？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const params = {
          id: this.activeTableRow.id
        }
        AgainSyncStockOutOrder(params).then(response => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: response.data.res_message
            })
            this.$refs.commonList && this.$refs.commonList.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => { })
    },

    getFieldList() {
      GetUserListField({ function_method: this.fieldConfMethod }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'fieldConf', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 获取同步日志
    getTabDetailList(id) {
      this.detailListLoading = true
      this.tableKey = Date.now()
      GetPushLogInfoByStock({ id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.detailList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.detailListLoading = false
      })
    }
  }
}
</script>
