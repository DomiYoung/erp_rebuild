<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :doc-model-prop="docModel"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="contextMenuItemSlots">
        <!--send_status:20 推送失败，40 取消推送失败    status：70 已取消-->
        <el-dropdown-item
          :disabled="isButtonDisabled(activeTableRow)"
          size="mini"
          icon="el-icon-s-promotion"
          @click.native="pushHandle(activeTableRow)"
        >
          <span>重新推送</span>
        </el-dropdown-item>
      </template>
      <!-- 已付金额 -->
      <template slot="paid_amount" slot-scope="slotProps">
        <el-popover
          placement="top-start"
          trigger="hover"
          :disabled="!slotProps.row.py_nos && !slotProps.row.pay_date"
          :open-delay="500"
        >
          <p>付款单号：<a :href="hrefUrl" target="_blank" class="linkcolor pointer">{{ slotProps.row.py_nos }}</a></p>
          <p>付款时间：{{ slotProps.row.pay_date }}</p>
          <p slot="reference">{{ slotProps.row.paid_amount }}</p>
        </el-popover>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { ReSendOrderSrm } from '@/api/kolPurchase/PromotionplanDetail'
export default {
  name: 'CelebPromoteRecordModule',
  components: {
    CommonList
  },
  props: {},
  data() {
    return {
      activeTableRow: {},
      module: 'celeb',
      docModel: 'CelebPromoteRecordModule',
      hrefUrl: window.location.origin + '/#/finance/paymentElectronicReceipt'
    }
  },
  computed: {
    isButtonDisabled() {
      return row => {
        const { send_status, status } = row
        const isSendStatusValid = [20, 40].includes(send_status)
        const isStatusInvalid = status === 70 || status === 2
        return !(isSendStatusValid && !isStatusInvalid)
      }
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 进入方案推广明细
    pushHandle(row) {
      const params = {
        id: row.id
      }
      ReSendOrderSrm(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '重新推送成功'
          })
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
