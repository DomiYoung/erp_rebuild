<!-- 查看文件 -->
<template>
  <div v-if="showMessage" class="file-wrapper">
    <div><i class="el-icon-warning warning-icon"></i></div>
    <span class="msg-wrapper">{{ errMessage }}</span>
  </div>
</template>

<script>
import { fileshare } from '@/api/underlyingService'
export default {
  name: 'GetFile',
  data() {
    return {
      fileId: null,
      showMessage: false,
      errMessage: ''
    }
  },
  mounted() {
    this.fileId = this.$route.query.id
    console.log(this.fileId)
    if (!this.fileId) return
    this.getFileInfo()
  },
  methods: {
    getFileInfo() {
      console.log(this.fileId)
      fileshare({ id: this.fileId }).then(res => {
        if (res.data.res_status_code === '0') {
          if (res.data.res_content.code === 0) {
            this.showMessage = false
            const url = res.data.res_content.fileUrl
            if (!url) return
            window.location = url
          } else {
            this.showMessage = true
            this.errMessage = res.data.res_content.message
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.file-wrapper {
  text-align: center;
  margin-top: 10%;
  .warning-icon {
    font-size: 130px;
    color: red;
  }
  .msg-wrapper {
    font-size: 45px;
    font-weight: 800;
  }
}
</style>
