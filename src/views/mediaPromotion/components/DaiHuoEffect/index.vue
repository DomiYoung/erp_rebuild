<template>
  <!-- 带货效果弹窗 -->
  <el-dialog
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    width="80%">
    <InternetCelebrityDhEffect
      ref="InternetCelebrityDhEffect"
      :celebrity_id="celebrity_id"
      :work_id="work_id"
      :work_type="work_type"
  /></el-dialog>
</template>
<script>
import InternetCelebrityDhEffect from '@/views/internetCelebrityRoom/components/InternetCelebrityDhEffect'

export default {
  name: 'DaiHuoEffect',
  components: {
    InternetCelebrityDhEffect
  },
  props: {
    celebrity_id: {
      type: [String, Number],
      default: null
    },
    work_id: {
      type: [String, Number],
      default: null
    },
    work_type: {
      type: [Number],
      default: null
    }
  },
  data() {
    return {
      dialogVisible: false
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisible = true
    },
    handleClose() {
      this.dialogVisible = false
    }
  }
}
</script>
<style lang="scss" scoped>
</style>
