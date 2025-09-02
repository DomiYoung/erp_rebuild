<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-05-18 16:45:40
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-19 10:57:46
-->
<template>
  <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="查看文件" width="800px">
    <div>
      <UploadFile :files="uploadFiles" :max-files="9999" :disabled="true" :is-allow="false"/>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogTableVisible = false">关 闭</el-button>
    </span>
  </el-dialog>
</template>
<script>
import UploadFile from '@/components/UploadFile'
export default {
  components: { UploadFile },
  props: {
    // 文件
    uploadFiles: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogTableVisible: false
    }
  },
  methods: {
    openDialog() {
      this.dialogTableVisible = true
    }
  }

}
</script>

