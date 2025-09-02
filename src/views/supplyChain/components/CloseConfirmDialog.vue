<template>
  <el-dialog
    title="关闭"
    :visible.sync="dialogVisible"
    width="400px"
    :append-to-body="true"
    :close-on-click-modal="false"
  >
    <div class="dialog-content">
      <el-input
        v-model="remark"
        type="textarea"
        :rows="3"
        placeholder="请输入关闭原因"
        maxlength="200"
        show-word-limit
      />
      <div class="tip-text">
        注：若因停止组装或拆卸需要关闭，请先完成组装拆卸退料之后再关闭，否则将影响成本计算
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确认</el-button>
    </span>
  </el-dialog>
</template>

<script>
export default {
  name: 'CloseConfirmDialog',
  data() {
    return {
      dialogVisible: false,
      remark: ''
    }
  },
  methods: {
    // 打开弹框
    handleOpen() {
      this.dialogVisible = true
      this.remark = ''
    },
    // 关闭弹框
    handleClose() {
      this.dialogVisible = false
      this.remark = ''
    },
    // 取消
    handleCancel() {
      this.handleClose()
    },
    // 确认
    handleConfirm() {
      if (!this.remark) {
        return this.$message.error('请输入关闭原因')
      }
      this.$emit('confirm', this.remark)
      this.handleClose()
    }
  }
}
</script>

<style lang="scss" scoped>
.dialog-content {
  padding: 0 20px;
  .tip-text {
    color: #999;
    font-size: 12px;
    margin-top: 10px;
    line-height: 1.5;
  }
}
</style>
