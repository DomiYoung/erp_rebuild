<template>
  <!-- 备注弹框 -->
  <el-dialog
    v-if="dialogVisible"
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :title="title"
    width="20%"
  >
    <el-input
      v-model="textarea"
      :placeholder="placeholder"
      :rows="5"
      type="textarea"
      show-word-limit
      :maxlength="maxlength"
    />
    <div slot="footer" class="dialog-footer">
      <el-button @click="closeHandle">取 消</el-button>
      <el-button :loading="btnLoading" type="primary" @click="handleSubmit">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  props: {
    maxlength: {
      type: Number,
      default: 500
    }
  },
  data() {
    return {
      dialogVisible: false,
      placeholder: '',
      title: '',
      textarea: '',
      btnLoading: false
    }
  },
  methods: {
    /**
   * @description: 打开弹框
   * @param {type}
   * @return {type}
   */
    openHandle(title) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.placeholder = `请填写单据${title}的原因`
        this.title = title
        this.textarea = ''
      })
    },

    /**
   * @description: 保存
   * @param {type}
   * @return {type}
   */
    handleSubmit() {
      if (!this.textarea) {
        this.$message({
          type: 'error',
          message: this.placeholder
        })
        return false
      }
      this.btnLoading = true
      this.$emit('submit', this.textarea)
    },

    /**
   * @description: 关闭弹框
   * @param {type}
   * @return {type}
   */
    closeHandle() {
      this.btnLoading = false
      this.dialogVisible = false
    },

    // 接口报错，关闭按钮loading
    closeBtnLoading() {
      this.btnLoading = false
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
