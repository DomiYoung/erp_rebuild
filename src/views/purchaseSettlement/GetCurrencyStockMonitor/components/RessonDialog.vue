<template>
  <div>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="修改差异原因" width="500px">
      <el-form ref="send" :model="formdata" label-position="right" label-width="100px">
        <el-form-item label="差异原因" prop="reason">
          <el-input v-trim v-model="formdata.reason" placeholder="请输入差异原因" type="textarea"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="saveLoading" type="primary" @click="submitApply()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/getCurrencyStockMonitor'
export default {
  name: 'RessonDialog',
  data() {
    return {
      dialogFormVisible: false,
      formdata: {},
      saveLoading: false
    }
  },
  methods: {
    /**
     * @description: 打开备注弹框
     * @param {Object} currentRow - 当前行数据
     * @return {*}
     */
    openDialog(currentRow) {
      this.saveLoading = false
      this.dialogFormVisible = true
      const { id, reason } = currentRow
      this.$set(this.formdata, 'id', id)
      this.$set(this.formdata, 'reason', reason)
    },

    /**
     * @description: 保存备注
     */
    submitApply() {
      this.saveLoading = true
      Api.SetCurrencyArchiveReason({ ...this.formdata }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.dialogFormVisible = false
          this.$emit('refresh')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.saveLoading = false
      })
    }
  }
}
</script>
