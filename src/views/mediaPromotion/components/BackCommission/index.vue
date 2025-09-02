<template>
  <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="修改返佣金额" width="450px">
    <el-form ref="coupon_info" :model="coupon_info" :rules="rule1" class="coupon" label-width="10px">
      <el-form-item prop="modify_data" label=" ">
        <el-input v-trim v-model="coupon_info.modify_data" type="number" placeholder="请输入金额" style="width:95%;"/>
      </el-form-item>
      <el-form-item>
        <el-input v-trim :rows="3" v-model="coupon_info.remark" type="textarea" placeholder="备注(选填)" style="width:95%;"/>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer" style="display: flex;justify-content: space-between;align-items: center;">
      <span class="red fz-s">修改后将自动确认优惠券返佣</span>
      <el-button type="primary" @click="submitApply('coupon_info')">确认</el-button>
    </div>
  </el-dialog>
</template>
<script>
import refundConfirmApi from '@/api/mediaPromotion/refundConfirm'
import celebSmartPallApi from '@/api/mediaPromotion/celebSmartPall'
export default {
  name: 'BackCommission',
  props: {
    coupon_data: {
      type: Object
    }
  },
  data() {
    return {
      dialogVisible: false,
      coupon_info: {},
      rule1: {
        modify_data: [
          { required: true, message: '请输入金额', trigger: 'blur' }
        ]
      },
      apiList: [
        refundConfirmApi.ModifyCommission,
        celebSmartPallApi.ModifyCommission
      ]
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['coupon_info'].clearValidate()
        if (this.coupon_data.action_type === 'refundConfirm') {
          this.$set(this.coupon_info, 'modify_data', this.coupon_data.back_commission_money)
        } else {
          this.$set(this.coupon_info, 'modify_data', this.coupon_data.back_commission_amount)
        }
        this.$set(this.coupon_info, 'remark', this.coupon_data.remark)
        this.$set(this.coupon_info, 'id', this.coupon_data.id)
        this.$set(this.coupon_info, 'action_name', 'modify_money')
      })
    },
    handleClose() {
      this.dialogVisible = false
    },
    submitApply() {
      this.$refs['coupon_info'].validate((valid) => {
        if (valid) {
          const coupon_info = Object.assign({}, this.coupon_info)
          coupon_info.modify_data = Number(coupon_info.modify_data)
          this.apiList[this.coupon_data.action_type === 'refundConfirm' ? 0 : 1](coupon_info).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '修改成功'
              })
              this.dialogVisible = false
              this.$emit('saveCommissionInfo')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
</style>
