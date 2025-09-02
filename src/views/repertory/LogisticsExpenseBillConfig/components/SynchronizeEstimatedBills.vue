<template>
  <!-- 弹框中包含日期选择期 -->
  <el-dialog
    title="同步预估账单"
    :visible.sync="visible"
    width="450px"
    :append-to-body="true"
    :before-close="handleClose"
  >
    <el-form ref="form" :model="form" label-width="150px" :rules="rules">
      <el-form-item label="选择预估账单期间" prop="bill_time">
        <el-date-picker
          :clearable="true"
          v-model="form.bill_time"
          type="month"
          placeholder="选择需要同步的预估账单期间"
          value-format="yyyy-MM"
          format="yyyy-MM"
          class="filter-item w100"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取 消</el-button>
      <el-button type="primary" @click="handleSaveStorgeLogisticsBillData" :loading="billLoading">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import Api from '@/api/repertory/logisticsExpenseBillConfig'
export default {
  name: 'SynchronizeEstimatedBills',
  data() {
    return {
      visible: false,
      billLoading: false,
      form: {
        bill_time: ''
      },
      rules: {
        bill_time: [
          { required: true, message: '选择需要同步的预估账单期间', trigger: 'change' }
        ]
      }
    }
  },
  methods:{
    // 打开弹框
    openDialog() {
      this.visible = true
    },
    // 关闭弹框
    handleClose() {
      this.$refs.form.resetFields()
      this.visible = false
    },
    // 保存
    handleSaveStorgeLogisticsBillData() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.billLoading = true
          console.log(this.form)
          Api.SyncLogisticsMonthlyEstimateBill(this.form).then(res => {
            this.billLoading = false
            if (res.data.res_status_code === '0') {
              this.$message.success('同步成功')
              this.$emit('save', this.form)
            }else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).finally(() => {
            this.handleClose()
          })
        }
      })
    },
  }
}
</script>

<style>

</style>