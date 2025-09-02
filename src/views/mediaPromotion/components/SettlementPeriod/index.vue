<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-09-28 10:29:39
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-21 10:33:49
-->
<template>
  <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="修改结算周期" width="450px">
    <el-form ref="coupon_info" :model="coupon_info" :rules="rules" class="coupon" label-width="10px">
      <el-form-item prop="modify_data" label=" ">
        <el-input v-trim v-model="coupon_info.modify_data" type="number" placeholder="请输入结算周期" style="width:95%;"/>
      </el-form-item>
      <el-form-item>
        <el-input v-trim :rows="3" v-model="coupon_info.remark" type="textarea" placeholder="备注(选填)" style="width:95%;"/>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="submitApply()">确认</el-button>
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
      rules: {
        modify_data: [
          { required: true, message: '请输入结算周期', trigger: 'change' }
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
        this.$set(this.coupon_info, 'modify_data', this.coupon_data.settlement_period)
        this.$set(this.coupon_info, 'remark', this.coupon_data.remark)
        this.$set(this.coupon_info, 'id', this.coupon_data.id)
        this.$set(this.coupon_info, 'action_name', 'modify_period')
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
              this.$emit('savePeriodInfo')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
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
