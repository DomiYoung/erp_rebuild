<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogColorVisible"
      :visible.sync="dialogColorVisible"
      :append-to-body="true"
      :before-close="handleSubmitColor"
      title="背景颜色"
      width="12%">
      <ColorPicker ref="ColorPicker" :color="colorText" :color-remark-list="colorRemarkList" type="PSI"/>
      <div slot="footer" class="botton">
        <el-button @click="updataColor(false)">取消颜色标识</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import ColorPicker from './ColorPicker'
export default {
  components: {
    ColorPicker
  },
  props: {
    colorText: {
      type: String,
      default: ''
    },
    colorRemarkList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogColorVisible: false,
      color: null
    }
  },
  methods: {
    // 备注弹框
    openHandle() {
      // 拿到颜色列表接口
      this.dialogColorVisible = true
      this.color = this.colorText
    },
    // 保存处理
    handleSubmitColor() {
      this.color = this.$refs.ColorPicker.selectedColor
      this.$emit('submit', this.color, true)
    },
    updataColor() {
      this.color = null
      this.$emit('submit', this.color, false)
    },
    closeHandle() {
      this.color = null
      this.dialogColorVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.botton {
  text-align: center;
}
</style>
