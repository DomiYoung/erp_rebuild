<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="InnerTradePurchaseSettlement" @rightMenuOperation="rightMenuOperation">
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button :loading="ncLoading" round type="primary" class="filter-item" @click="handleSubmitTONC(multipleData.scopeData)">推送NC采购发票</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleCheck()">
          <span>查看匹配详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleMatch(activeTableRow)">
          <span>执行匹配</span>
        </el-dropdown-item>
      </template>
      <template slot="nc_push_status_name" slot-scope="scope">
        <span>
          {{ scope.row.nc_push_status_name }}
          <el-tooltip
            v-if="scope.row.nc_push_result && scope.row.nc_push_status === 2"
            :content="scope.row.nc_push_result"
            class="item"
            effect="dark"
            placement="top-start"
          >
            <i class="el-icon-warning fz-m"></i>
          </el-tooltip>
        </span>
      </template>
      <template slot="payment_status_name" slot-scope="scope">
        <span>
          {{ scope.row.payment_status_name }}
          <el-tooltip
            v-if="scope.row.payment_result && scope.row.payment_status === 3"
            :content="scope.row.payment_result"
            class="item"
            effect="dark"
            placement="top-start"
          >
            <i class="el-icon-warning fz-m"></i>
          </el-tooltip>
        </span>
      </template>
    </CommonList>
    <PerformingMatchesCom ref="PerformingMatchesCom" />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import PerformingMatchesCom from './components/PerformingMatchesCom'
import { PushNcCrmInvoiceBill, SettlementMappingTrade } from '@/api/finance/InternalTransaction'
export default {
  name: 'InternalTransactionSettlement',
  components: {
    CommonList,
    PerformingMatchesCom
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'nc',
      ncLoading: false
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 查看匹配详情
    handleCheck() {
      this.$refs.PerformingMatchesCom.handleOpen(this.activeTableRow)
    },
    // 执行匹配
    handleMatch(row) {
      const params = {
        id: row.id
      }
      SettlementMappingTrade(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            message: '执行匹配成功',
            type: 'success'
          })
          this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 推送NC
     * @param {Array} selectedData - 选中列表数据
     * @return {*}
     */
    handleSubmitTONC(selectedData) {
      const ids = selectedData.map(el => el.id)
      const allApproved = selectedData.every(item => [0, 2].includes(item.nc_push_status) && item.purchase_match_status !== 2)
      if (allApproved) {
        this.ncLoading = true
        PushNcCrmInvoiceBill(ids).then(res => {
          if (res.data.res_status_code === '0') {
            const type = res.data.res_content.includes('失败') ? 'warning' : 'success'
            this.$message({
              message: res.data.res_content,
              type
            })
            this.$refs.commonList.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }).finally(() => {
          this.ncLoading = false
        })
      } else {
        this.$message.error('有结算单NC状态不符合')
      }
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
