<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="InnerTradePaymentApply" @rightMenuOperation="rightMenuOperation">
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button class="filter-item" round type="primary" icon="el-icon-plus" @click="handleAddPay(multipleData.scopeData)">付款申请</el-button>
        <el-button :loading="ncLoading" round type="primary" class="filter-item" @click="handleSubmitTONC(multipleData.scopeData)">推送NC付款单</el-button>
      </template>
      <template v-if="activeTableRow.apply_status !== -1" slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看付款单</span>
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
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { PushNcPaymentBill } from '@/api/finance/InternalTransaction'
export default {
  name: 'InnerTradePaymentApply',
  components: {
    CommonList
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
    },
    // 执行匹配
    handleMatch() {
      this.$message({
        message: '执行匹配',
        type: 'success'
      })
    },
    // 付款申请
    handleAddPay(list) {
      const ids = list.map(el => el.id)
      // 1.必须是同一个公司主体company_code 、同一个内部供应商provider_code 的结算单才能合并申请
      // 2.申请单状态=未申请、已驳回 [-1,3]的结算单才能发起申请
      const company_code = list[0].company_code
      const provider_code = list[0].provider_code
      const allSameCompany = list.every(item => item.company_code === company_code)
      const allSameProvider = list.every(item => item.provider_code === provider_code)
      const allCanApply = list.every(item => [-1, 3].includes(item.apply_status))
      if (!allSameCompany || !allSameProvider) {
        this.$message.error('不同主体、不同供应商的结算单不能合并申请!请重新选择')
        return
      }
      if (!allCanApply) {
        this.$message.error('该结算单已申请，请勿重新提交！')
        return
      }

      this.$router.push({
        path: '/finance/InnerTradePaymentApply',
        query: {
          id: '0',
          settlement_id_list: ids.join(','),
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          businessType: 9,
          backPath: '/nc/commonList/finance/InnerTradePaymentApply'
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
      const allApproved = selectedData.every(item => [0, 2].includes(item.nc_push_status) && item.apply_status === 2)
      if (allApproved) {
        this.ncLoading = true
        PushNcPaymentBill(ids).then(res => {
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
        this.$message.error('有付款单NC状态不符合')
      }
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$router.push({
        path: '/finance/InnerTradePaymentApply',
        query: {
          id: row.apply_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看
          backPath: '/nc/commonList/finance/InnerTradePaymentApply'
        }
      })
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
